import type { Theme, ThemeColor } from "@earendil-works/pi-coding-agent";
import { truncateToWidth, visibleWidth, wrapTextWithAnsi } from "@earendil-works/pi-tui";
import type { PlanningPlanTasks, PlanningState } from "../../application/ports/planning.ts";
import {
  displayClaim, groupedTaskOrder, groupTasks, shortExternalRef, taskSegments,
  type GroupedTask, type PlanFilter, type PlanStatus, type PlanningPlanSummary,
  type PlanningTaskSummary, type TaskGroups, type TaskPriority, type TaskSegment,
} from "../../domain/planning.ts";

export const SPINNER_FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"] as const;
export const WIDE_BROWSER_THRESHOLD = 92;

export type TextSanitizer = (value: string | null | undefined) => string;

export interface RenderContext {
  theme: Theme;
  text: TextSanitizer;
  spinner: string;
}

export type MouseAction =
  | { type: "toggleFilter" }
  | { type: "togglePicker" }
  | { type: "back" }
  | { type: "selectProject"; projectId: number }
  | { type: "selectPlan"; planId: number }
  | { type: "selectOrInspectTask"; taskId: number }
  | { type: "toggleDone" }
  | { type: "toggleNext" };

export interface HitRegion {
  row: number;
  colStart: number;
  colEnd: number;
  action: MouseAction;
}

export interface RenderedRow {
  text: string;
  taskId?: number;
  action?: MouseAction;
}

export interface BrowserListInput {
  state: PlanningState;
  width: number;
  inner: number;
  topRows: number;
  bodyRows: number;
  doneExpanded?: boolean;
  expandNext: boolean;
  ctx: RenderContext;
}

export interface BrowserListOutput {
  body: string[];
  hits: HitRegion[];
  doneExpanded: boolean;
  leftColEnd?: number;
}

const SEGMENT_STYLE: Record<TaskSegment, { char: string; color: ThemeColor }> = {
  done: { char: "━", color: "success" },
  doing: { char: "━", color: "accent" },
  waiting: { char: "━", color: "warning" },
  todo: { char: "─", color: "dim" },
};

const PRIORITY_COLOR: Record<TaskPriority, ThemeColor> = {
  P0: "error",
  P1: "warning",
  P2: "accent",
  P3: "muted",
};

const PLAN_STATUS_GLYPH: Record<PlanStatus, { glyph: string; color: ThemeColor }> = {
  active: { glyph: "●", color: "accent" },
  draft: { glyph: "◌", color: "muted" },
  completed: { glyph: "✓", color: "success" },
  archived: { glyph: "·", color: "dim" },
};

const MAX_CLAIM_WIDTH = 18;

export function timestamp(value?: number): string {
  return value === undefined ? "never" : new Date(value).toISOString().replace("T", " ")
    .replace(/\.\d+Z$/, " UTC");
}

export function plural(count: number, noun: string): string {
  return count === 1 ? noun : `${noun}s`;
}

export function taskLabel(task: PlanningTaskSummary, text: TextSanitizer): string {
  return `${text(task.state)}${task.blocked ? " · blocked" : ""}`;
}

export function availability(state: PlanningState): string {
  const label: Record<PlanningState["availability"], string> = {
    idle: "Waiting for planning", off: "Forgetful is off",
    "not-ready": "Connection not configured", loading: "Loading plans…", ready: "",
    "no-project": "No unique project mapping · Tab to choose",
    disabled: "Planning disabled on server", unavailable: "Planning unavailable",
    denied: "Planning access denied", error: "Planning read failed",
  };
  if (state.stale) return `Stale · last success ${timestamp(state.lastRefresh)}`;
  return state.loading ? "Loading plans…" : label[state.availability];
}

function hasInitialData(state: PlanningState): boolean {
  return state.lastRefresh !== undefined || state.plans.length > 0;
}

function headerAvailability(state: PlanningState): string {
  if (state.loading && !state.stale && hasInitialData(state)) return "";
  return availability(state);
}

export function countsSummary(state: PlanningState, id: number): string {
  const value = state.planTasks[id]?.counts;
  return value ? `${value.done}/${value.total} done · ${value.cancelled} cancelled` :
    "Counts unknown";
}

export function padToWidth(line: string, width: number): string {
  if (width <= 0) return "";
  const clipped = truncateToWidth(line, width);
  const pad = Math.max(0, width - visibleWidth(clipped));
  return clipped + " ".repeat(pad);
}

export function box(lines: string[], width: number, theme: Theme): string[] {
  if (width < 4) return lines.map((line) => truncateToWidth(line, Math.max(0, width)));
  const inner = width - 4;
  const edge = (value: string) => theme.fg("borderMuted", value);
  return [
    edge("┌" + "─".repeat(width - 2) + "┐"),
    ...lines.map((line) => `${edge("│")} ${padToWidth(line, inner)} ${edge("│")}`),
    edge("└" + "─".repeat(width - 2) + "┘"),
  ];
}

export function renderProgressBar(segments: TaskSegment[], theme: Theme): string {
  if (!segments.length) return "";
  const parts: string[] = [];
  let kind = segments[0];
  let count = 1;
  for (let i = 1; i <= segments.length; i++) {
    if (i < segments.length && segments[i] === kind) {
      count++;
      continue;
    }
    const style = SEGMENT_STYLE[kind];
    parts.push(theme.fg(style.color, style.char.repeat(count)));
    if (i < segments.length) {
      kind = segments[i];
      count = 1;
    }
  }
  return parts.join("");
}

function joinLeftRight(
  left: string, right: string, width: number,
): { line: string; rightStart: number } {
  const rightWidth = visibleWidth(right);
  if (rightWidth === 0 || width <= rightWidth + 2) {
    return { line: truncateToWidth(left, width), rightStart: width };
  }
  const leftBudget = Math.max(1, width - rightWidth - 1);
  const clippedLeft = truncateToWidth(left, leftBudget);
  const leftWidth = visibleWidth(clippedLeft);
  const gap = Math.max(1, width - leftWidth - rightWidth);
  return {
    line: clippedLeft + " ".repeat(gap) + right,
    rightStart: leftWidth + gap,
  };
}

function spinnerMessage(message: string, ctx: RenderContext): string {
  return ctx.theme.fg("accent", ctx.spinner) + " " + ctx.theme.fg("muted", message);
}

function emptyTaskList(
  state: PlanningState, hasPlan: boolean, group: PlanningPlanTasks | undefined, ctx: RenderContext,
): string {
  const filter: PlanFilter = state.planFilter ?? "active";
  if (!hasPlan) {
    if (state.availability !== "ready") return "";
    return filter === "all" ? "No plans" : "No active plans";
  }
  if (group?.error) return ctx.theme.fg("warning", "Task data unavailable");
  if (group?.counts) return ctx.theme.fg("muted", "No tasks");
  return spinnerMessage("Loading tasks…", ctx);
}

function panelPlanTitle(
  plan: PlanningPlanSummary, more: number, width: number, ctx: RenderContext,
): string {
  const ref = shortExternalRef(plan.external_ref);
  const refText = ref ? ` ${ctx.text(ref)}` : "";
  const moreText = more ? ` · +${more} more ${plural(more, "task")}` : "";
  const suffixWidth = visibleWidth(refText) + visibleWidth(moreText);
  const titleBudget = Math.max(1, width - 4 - suffixWidth);
  const title = truncateToWidth(ctx.text(plan.title), titleBudget);
  const styledRef = refText ? ctx.theme.fg("muted", refText) : "";
  const styledMore = moreText ? ctx.theme.fg("dim", moreText) : "";
  return ctx.theme.bold(title) + styledRef + styledMore;
}

function panelPlan(
  state: PlanningState, plan: PlanningPlanSummary, width: number, ctx: RenderContext,
): string[] {
  const data = state.planTasks[plan.id];
  const more = Math.max(0, (data?.activeTasks.length ?? 0) - 2);
  const segments = data?.counts ? taskSegments(data.tasks, 0, 8) : [];
  const bar = renderProgressBar(segments, ctx.theme);
  const countsText = ctx.theme.fg("dim", countsSummary(state, plan.id));
  const summaryLine = bar ? `${bar} ${countsText}` : countsText;
  const block = [panelPlanTitle(plan, more, width, ctx), summaryLine];
  if (data?.error) {
    block.push(ctx.theme.fg("warning", `Partial: ${ctx.text(data.error.message)}`));
  } else if (!data?.counts) {
    block.push(spinnerMessage("Loading tasks…", ctx));
  } else if (!data.activeTasks.length) {
    block.push(ctx.theme.fg("muted", "No doing or blocked tasks"));
  } else {
    for (const task of data.activeTasks.slice(0, 2)) {
      const glyph = task.blocked ? "▲" : "●";
      const color: ThemeColor = task.blocked ? "warning" : "accent";
      const label = taskLabel(task, ctx.text);
      block.push(ctx.theme.fg(color, `${glyph} ${label} · ${ctx.text(task.title)}`));
    }
  }
  return block;
}

export function renderCompactPanel(
  state: PlanningState, width: number, ctx: RenderContext,
): string[] {
  const project = state.projects.find((item) => item.id === state.selectedProjectId);
  const status = headerAvailability(state);
  const known = state.plans.length > 0 || state.availability === "ready" ||
    state.lastRefresh !== undefined;
  const label = known ?
    `${state.plans.length} active ${plural(state.plans.length, "plan")}` : "Plans";
  const spinSuffix = state.loading ? ` ${ctx.spinner}` : "";
  const lines = [
    ctx.theme.bold(ctx.theme.fg("accent", `◈ Forgetful · ${label}${spinSuffix}`)),
    ctx.theme.fg("muted", ctx.text(project?.name) || "Current project"),
  ];
  if (status) {
    const statusText = state.loading && !state.stale ? `${ctx.spinner} ${status}` : status;
    lines.push(ctx.theme.fg(state.stale ? "warning" : "muted", statusText));
  }
  if (state.error) lines.push(ctx.theme.fg("error", ctx.text(state.error.message)));
  let shown = 0;
  for (const plan of state.plans.slice(0, 2)) {
    const block = panelPlan(state, plan, width, ctx);
    if (lines.length + block.length > 11) break;
    lines.push(...block);
    shown++;
  }
  if (!state.plans.length && state.availability === "ready") lines.push("No active plans");
  const extra = Math.max(0, state.plans.length - shown);
  const overflow = extra ? `+${extra} more ${plural(extra, "plan")} · ` : "";
  return box([...lines, ctx.theme.fg("dim", `${overflow}Ctrl+Alt+P details`)], width, ctx.theme);
}

interface HeaderPills {
  right: string;
  spinOffset: number;
  backWidth: number;
  pillWidth: number;
}

function buildHeaderPills(
  state: PlanningState, showBack: boolean, ctx: RenderContext,
): HeaderPills {
  const filter: PlanFilter = state.planFilter ?? "active";
  const pillLabel = filter === "all" ? "[All]" : "[Active]";
  const filterPill = ctx.theme.bold(ctx.theme.fg("accent", pillLabel));
  const backPill = showBack ? ctx.theme.fg("muted", "[← Back]") : "";
  const spinGlyph = state.loading ? ctx.theme.fg("accent", ctx.spinner) : "";
  const right = [spinGlyph, backPill, filterPill].filter(Boolean).join(" ");
  return {
    right,
    spinOffset: spinGlyph ? visibleWidth(spinGlyph) + 1 : 0,
    backWidth: backPill ? visibleWidth(backPill) : 0,
    pillWidth: visibleWidth(filterPill),
  };
}

function buildHeaderHits(input: {
  rightStart: number; inner: number; pills: HeaderPills; projectLabel: string;
}): HitRegion[] {
  const { rightStart, inner, pills, projectLabel } = input;
  const hits: HitRegion[] = [];
  if (rightStart < inner) {
    let cursor = rightStart + pills.spinOffset;
    if (pills.backWidth > 0) {
      hits.push({
        row: 1, colStart: 2 + cursor, colEnd: 2 + cursor + pills.backWidth,
        action: { type: "back" },
      });
      cursor += pills.backWidth + 1;
    }
    hits.push({
      row: 1, colStart: 2 + cursor, colEnd: 2 + cursor + pills.pillWidth,
      action: { type: "toggleFilter" },
    });
  }
  const projectWidth = Math.min(inner, visibleWidth(projectLabel));
  hits.push({ row: 2, colStart: 2, colEnd: 2 + projectWidth, action: { type: "togglePicker" } });
  return hits;
}

function appendHeaderDiagnostics(lines: string[], state: PlanningState, ctx: RenderContext): void {
  const status = headerAvailability(state);
  if (status) {
    const statusColor: ThemeColor = state.stale ? "warning" : "muted";
    const line = state.loading && !state.stale ?
      spinnerMessage(status, ctx) :
      ctx.theme.fg(statusColor, status);
    lines.push(line);
  }
  if (state.error) lines.push(ctx.theme.fg("error", ctx.text(state.error.message)));
  if (state.detailError) {
    const detail = `Details unavailable: ${ctx.text(state.detailError.message)}`;
    lines.push(ctx.theme.fg("warning", detail));
  }
}

export function renderBrowserHeader(input: {
  state: PlanningState; inner: number; showBack: boolean; ctx: RenderContext;
}): { lines: string[]; hits: HitRegion[] } {
  const { state, inner, showBack, ctx } = input;
  const project = state.projects.find((item) => item.id === state.selectedProjectId);
  const heading = ctx.theme.bold(ctx.theme.fg("accent", "◈ Forgetful / Plans · read-only"));
  const pills = buildHeaderPills(state, showBack, ctx);
  const titleRow = joinLeftRight(heading, pills.right, inner);
  const projectLabel = project ? `${ctx.text(project.name)} · #${project.id}` :
    "No project selected";
  const hits = buildHeaderHits({ rightStart: titleRow.rightStart, inner, pills, projectLabel });
  const lines = [titleRow.line, ctx.theme.fg("muted", projectLabel)];
  appendHeaderDiagnostics(lines, state, ctx);
  return { lines, hits };
}

export function renderLoadingSkeleton(inner: number, ctx: RenderContext): string[] {
  const bar = "░".repeat(Math.max(8, Math.min(28, Math.floor(inner * 0.35))));
  const short = "░".repeat(Math.max(4, Math.min(12, Math.floor(inner * 0.14))));
  return [
    spinnerMessage("Loading plans…", ctx),
    "",
    ctx.theme.fg("dim", `  ${bar}  ${short}`),
    ctx.theme.fg("dim", `  ${bar.slice(0, Math.max(6, bar.length - 6))}  ${short}`),
    ctx.theme.fg("dim", `  ${bar.slice(0, Math.max(8, bar.length - 3))}  ${short}`),
  ];
}

function wrapMultiline(
  value: string | null | undefined, fallback: string, width: number, text: TextSanitizer,
): string[] {
  const raw = value ?? "";
  if (!raw.trim()) return wrapTextWithAnsi(fallback, width);
  return raw.split(/\r?\n/).flatMap((line) => {
    const clean = text(line);
    return clean ? wrapTextWithAnsi(clean, width) : [""];
  });
}

function formatDependencyLines(
  ids: number[], summaries: PlanningTaskSummary[], ctx: RenderContext,
): string[] {
  if (!ids.length) return ["None"];
  return ids.map((id) => {
    const dependency = summaries.find((item) => item.id === id);
    if (!dependency) return `#${id} Unknown task · state unknown`;
    return `#${id} ${ctx.text(dependency.title)} · ${taskLabel(dependency, ctx.text)}`;
  });
}

function formatCriteriaLines(
  criteria: { description: string; met: boolean }[], ctx: RenderContext,
): string[] {
  if (!criteria.length) return ["None"];
  return criteria.map((item) => {
    const mark = item.met ? ctx.theme.fg("success", "[x]") : ctx.theme.fg("muted", "[ ]");
    return `${mark} ${ctx.text(item.description)}`;
  });
}

export function renderTaskDetailLines(
  state: PlanningState, width: number, ctx: RenderContext,
): string[] {
  const task = state.taskDetail;
  if (!task || task.id !== state.selectedTaskId) {
    return [spinnerMessage("Loading task details…", ctx)];
  }
  const summaries = state.planTasks[task.plan_id]?.tasks ?? [];
  const summary = summaries.find((item) => item.id === task.id);
  const claim = displayClaim(task.assigned_agent);
  const owner = claim ? ctx.text(claim) : "unassigned";
  const statusText = summary ? taskLabel(summary, ctx.text) : ctx.text(task.state);
  const priorityText = ctx.theme.fg(PRIORITY_COLOR[task.priority], ctx.text(task.priority));
  const headLines = [
    ctx.theme.bold(`#${task.id} ${ctx.text(task.title)}`),
    `${statusText} · ${priorityText} · ${owner}`,
    "",
  ].flatMap((line) => wrapTextWithAnsi(line, width));
  const descriptionLines = wrapMultiline(task.description, "No description", width, ctx.text);
  const tailLines = [
    "",
    ctx.theme.bold("Dependencies"),
    ...formatDependencyLines(task.dependency_ids, summaries, ctx),
    "",
    ctx.theme.bold("Acceptance criteria"),
    ...formatCriteriaLines(task.criteria, ctx),
    "",
    ctx.theme.fg("dim", "Recorded status; not a live agent heartbeat."),
  ].flatMap((line) => wrapTextWithAnsi(line, width));
  return [...headLines, ...descriptionLines, ...tailLines];
}

export function renderPlanDetailLines(
  state: PlanningState, width: number, ctx: RenderContext,
): string[] {
  const plan = state.planDetail;
  if (!plan || plan.id !== state.selectedPlanId) {
    return [spinnerMessage("Loading plan details…", ctx)];
  }
  const ref = shortExternalRef(plan.external_ref);
  const badge = plan.status !== "active" ? `[${plan.status}]` : "";
  const title = [ctx.text(plan.title), ref ? ctx.text(ref) : "", badge].filter(Boolean).join(" ");
  const titleLines = wrapTextWithAnsi(ctx.theme.bold(title), width);
  const goalLines = wrapMultiline(plan.goal, "No goal", width, ctx.text);
  const contextLines = wrapMultiline(plan.context, "No context", width, ctx.text);
  return [
    ...titleLines,
    "",
    ctx.theme.bold("Goal"),
    ...goalLines,
    "",
    ctx.theme.bold("Context"),
    ...contextLines,
  ];
}

export function renderPickerView(input: {
  state: PlanningState; projectId?: number; topRows: number; room: number; inner: number;
  ctx: RenderContext;
}): { heading: string; body: string[]; footer: string; pageSize: number; hits: HitRegion[] } {
  const { state, projectId, topRows, room, inner, ctx } = input;
  const heading = ctx.theme.bold(`Choose project · ${state.projects.length} available`);
  const pageSize = Math.max(1, room - topRows - 3);
  const index = Math.max(0, state.projects.findIndex((item) => item.id === projectId));
  const start = Math.max(0, index - pageSize + 1);
  const visible = state.projects.slice(start, start + pageSize);
  const hits: HitRegion[] = [];
  const body = visible.map((item, offset) => {
    const selected = item.id === projectId;
    const marker = selected ? ctx.theme.bold(ctx.theme.fg("accent", "›")) : " ";
    const label = `${marker} ${ctx.text(item.name)} · #${item.id}`;
    hits.push({
      row: 1 + topRows + 1 + offset, colStart: 2, colEnd: 2 + inner,
      action: { type: "selectProject", projectId: item.id },
    });
    return selected ? ctx.theme.bold(label) : label;
  });
  if (!body.length) {
    const empty = state.loading ? spinnerMessage("Loading projects…", ctx) :
      "No accessible projects";
    body.push(empty);
  }
  const pos = state.projects.length ? index + 1 : 0;
  return {
    heading, body, pageSize, hits,
    footer: `↑↓ choose · Enter select · Esc back · ${pos}/${state.projects.length}`,
  };
}

export function resolveDoneExpanded(input: {
  plan: PlanningPlanSummary; groups: TaskGroups; selectedTaskId?: number; override?: boolean;
}): boolean {
  if (input.override !== undefined) return input.override;
  const { plan, groups, selectedTaskId } = input;
  if (plan.status !== "active") return true;
  if (groups.now.length === 0 && groups.next.length === 0) return true;
  return groups.done.some((task) => task.id === selectedTaskId);
}

function taskStatusBadge(task: GroupedTask, ctx: RenderContext): string {
  if (task.queued) return ctx.theme.fg("dim", "◌ queued");
  if (task.state === "doing") {
    const color: ThemeColor = task.blocked ? "warning" : "accent";
    const glyph = task.blocked ? "▲" : "●";
    return ctx.theme.fg(color, `${glyph} ${taskLabel(task, ctx.text)}`);
  }
  if (task.state === "waiting") {
    const glyph = task.blocked ? "▲" : "◐";
    return ctx.theme.fg("warning", `${glyph} ${taskLabel(task, ctx.text)}`);
  }
  if (task.state === "todo") return ctx.theme.fg("muted", "○ todo");
  if (task.state === "done") {
    return ctx.theme.fg("success", "✓") + " " + ctx.theme.fg("muted", "done");
  }
  return ctx.theme.fg("dim", "✕ cancelled");
}

function taskRightMeta(task: GroupedTask, ctx: RenderContext): string {
  const parts: string[] = [];
  if (task.criteria_total > 0) {
    const allMet = task.criteria_met === task.criteria_total;
    const countText = `${task.criteria_met}/${task.criteria_total}`;
    parts.push(ctx.theme.fg(allMet ? "success" : "dim", countText));
  }
  const claim = displayClaim(task.assigned_agent);
  if (claim) {
    const clipped = truncateToWidth(ctx.text(claim), MAX_CLAIM_WIDTH);
    parts.push(ctx.theme.fg("dim", clipped));
  }
  return parts.join(" ");
}

function styleTaskTitle(task: GroupedTask, title: string, selected: boolean, ctx: RenderContext) {
  if (selected) return ctx.theme.bold(title);
  if (task.state === "cancelled" || task.queued) return ctx.theme.fg("dim", title);
  if (task.state === "done") return ctx.theme.fg("muted", title);
  return title;
}

function renderTaskRow(
  task: GroupedTask, selected: boolean, width: number, ctx: RenderContext,
): string {
  const marker = selected ? ctx.theme.bold(ctx.theme.fg("accent", "›")) : " ";
  const status = taskStatusBadge(task, ctx);
  const priority = ctx.theme.fg(PRIORITY_COLOR[task.priority], task.priority);
  const idLabel = ctx.theme.fg("muted", `#${task.id}`);
  const prefix = `${marker} ${status} ${priority} ${idLabel} `;
  const meta = taskRightMeta(task, ctx);
  const metaWidth = meta ? visibleWidth(meta) + 1 : 0;
  const prefixWidth = visibleWidth(prefix);
  const showMeta = meta.length > 0 && width - prefixWidth - metaWidth >= 10;
  const titleBudget = Math.max(4, width - prefixWidth - (showMeta ? metaWidth : 0));
  const rawTitle = truncateToWidth(ctx.text(task.title), titleBudget);
  const left = prefix + styleTaskTitle(task, rawTitle, selected, ctx);
  return showMeta ? joinLeftRight(left, meta, width).line : truncateToWidth(left, width);
}

function doneSummaryLabel(doneTasks: GroupedTask[]): string {
  const doneCount = doneTasks.filter((task) => task.state === "done").length;
  const cancelledCount = doneTasks.length - doneCount;
  const parts: string[] = [];
  if (doneCount > 0) parts.push(`${doneCount} done`);
  if (cancelledCount > 0) parts.push(`${cancelledCount} cancelled`);
  return parts.join(", ");
}

function appendNextSection(input: {
  rows: RenderedRow[]; next: GroupedTask[]; selectedTaskId?: number;
  expandNext: boolean; width: number; ctx: RenderContext;
}): void {
  const { rows, next, selectedTaskId, expandNext, width, ctx } = input;
  if (!next.length) return;
  rows.push({ text: ctx.theme.bold(ctx.theme.fg("muted", `NEXT (${next.length})`)) });
  const selectedIndex = next.findIndex((item) => item.id === selectedTaskId);
  const collapsed = !expandNext && next.length > 5 && selectedIndex < 4;
  const visible = collapsed ? next.slice(0, 4) : next;
  for (const task of visible) {
    rows.push({
      text: renderTaskRow(task, task.id === selectedTaskId, width, ctx),
      taskId: task.id,
      action: { type: "selectOrInspectTask", taskId: task.id },
    });
  }
  if (collapsed) {
    const remaining = next.length - 4;
    rows.push({
      text: ctx.theme.fg("dim", `  + ${remaining} more next · [m] expand`),
      action: { type: "toggleNext" },
    });
  }
}

function appendDoneSection(input: {
  rows: RenderedRow[]; done: GroupedTask[]; expanded: boolean;
  selectedTaskId?: number; width: number; ctx: RenderContext;
}): void {
  const { rows, done, expanded, selectedTaskId, width, ctx } = input;
  if (!done.length) return;
  if (!expanded) {
    rows.push({
      text: ctx.theme.fg("dim", `▸ Done (${doneSummaryLabel(done)}) · [z] show`),
      action: { type: "toggleDone" },
    });
    return;
  }
  rows.push({
    text: ctx.theme.fg("dim", `▾ Done (${done.length}) · [z] hide`),
    action: { type: "toggleDone" },
  });
  for (const task of done) {
    rows.push({
      text: renderTaskRow(task, task.id === selectedTaskId, width, ctx),
      taskId: task.id,
      action: { type: "selectOrInspectTask", taskId: task.id },
    });
  }
}

function buildTaskSectionRows(input: {
  state: PlanningState; plan: PlanningPlanSummary; group?: PlanningPlanTasks;
  width: number; doneExpanded?: boolean; expandNext: boolean; ctx: RenderContext;
}): { rows: RenderedRow[]; doneExpanded: boolean } {
  const { state, plan, group, width, expandNext, ctx } = input;
  const tasks = group?.tasks ?? [];
  if (!tasks.length) {
    return { rows: [{ text: emptyTaskList(state, true, group, ctx) }], doneExpanded: false };
  }
  const groups = groupTasks(tasks);
  const expanded = resolveDoneExpanded({
    plan, groups, selectedTaskId: state.selectedTaskId, override: input.doneExpanded,
  });
  const rows: RenderedRow[] = [];
  if (groups.now.length) {
    rows.push({ text: ctx.theme.bold(ctx.theme.fg("accent", `NOW (${groups.now.length})`)) });
    for (const task of groups.now) {
      rows.push({
        text: renderTaskRow(task, task.id === state.selectedTaskId, width, ctx),
        taskId: task.id,
        action: { type: "selectOrInspectTask", taskId: task.id },
      });
    }
  }
  appendNextSection({
    rows, next: groups.next, selectedTaskId: state.selectedTaskId, expandNext, width, ctx,
  });
  appendDoneSection({
    rows, done: groups.done, expanded, selectedTaskId: state.selectedTaskId, width, ctx,
  });
  return { rows, doneExpanded: expanded };
}

function windowTaskRows(
  rows: RenderedRow[], selectedTaskId: number | undefined, room: number,
): RenderedRow[] {
  if (rows.length <= room) return rows;
  const selectedRow = rows.findIndex((row) => row.taskId === selectedTaskId);
  if (selectedRow < 0) return rows.slice(0, room);
  const idealStart = Math.max(0, selectedRow - Math.floor(room / 2));
  const start = Math.min(idealStart, Math.max(0, rows.length - room));
  return rows.slice(start, start + room);
}

function planCardStatusText(
  group: PlanningPlanTasks | undefined, taskCount: number, ctx: RenderContext,
): string {
  if (group?.error) return ctx.theme.fg("warning", "! partial");
  if (group?.counts) return ctx.theme.fg("dim", `${group.counts.done}/${group.counts.total}`);
  const fallback = taskCount > 0 ? `${taskCount} …` : "…";
  return ctx.theme.fg("dim", fallback);
}

function renderPlanCard(
  state: PlanningState, plan: PlanningPlanSummary, width: number, ctx: RenderContext,
): [string, string] {
  const selected = plan.id === state.selectedPlanId;
  const marker = selected ? ctx.theme.bold(ctx.theme.fg("accent", "›")) : " ";
  const glyphInfo = PLAN_STATUS_GLYPH[plan.status] ?? PLAN_STATUS_GLYPH.active;
  const glyph = ctx.theme.fg(glyphInfo.color, glyphInfo.glyph);
  const ref = shortExternalRef(plan.external_ref);
  const refText = ref ? ` ${ctx.text(ref)}` : "";
  const titleBudget = Math.max(4, width - 4 - visibleWidth(refText));
  const title = truncateToWidth(ctx.text(plan.title), titleBudget);
  const styledTitle = selected ? ctx.theme.bold(title) : title;
  const styledRef = refText ? ctx.theme.fg("muted", refText) : "";
  const topLine = `${marker} ${glyph} ${styledTitle}${styledRef}`;
  const group = state.planTasks[plan.id];
  const segments = group?.counts ? taskSegments(group.tasks, plan.task_count, 8) :
    taskSegments([], plan.task_count, 8);
  const bar = renderProgressBar(segments, ctx.theme);
  const statusText = planCardStatusText(group, plan.task_count, ctx);
  const summary = bar ? `${bar} ${statusText}` : statusText;
  return [topLine, `   ${summary}`];
}

function renderLeftPlanColumn(input: {
  state: PlanningState; width: number; bodyRows: number; ctx: RenderContext;
}): RenderedRow[] {
  const { state, width, bodyRows, ctx } = input;
  const rows: RenderedRow[] = [
    { text: ctx.theme.bold(ctx.theme.fg("muted", `PLANS (${state.plans.length})`)) },
  ];
  if (!state.plans.length) {
    const empty = emptyTaskList(state, false, undefined, ctx);
    if (empty) rows.push({ text: ctx.theme.fg("muted", empty) });
    return rows;
  }
  const cardsPerPage = Math.max(1, Math.floor((bodyRows - 1) / 2));
  const selectedIndex = Math.max(0, state.plans.findIndex((p) => p.id === state.selectedPlanId));
  const idealStart = Math.max(0, selectedIndex - Math.floor(cardsPerPage / 2));
  const start = Math.min(idealStart, Math.max(0, state.plans.length - cardsPerPage));
  for (const plan of state.plans.slice(start, start + cardsPerPage)) {
    const [topLine, bottomLine] = renderPlanCard(state, plan, width, ctx);
    const action: MouseAction = { type: "selectPlan", planId: plan.id };
    rows.push({ text: topLine, action }, { text: bottomLine, action });
  }
  return rows;
}

function renderPlanHeaderLines(input: {
  state: PlanningState; plan: PlanningPlanSummary; group?: PlanningPlanTasks;
  width: number; allowGoal: boolean; ctx: RenderContext;
}): string[] {
  const { state, plan, group, width, allowGoal, ctx } = input;
  const tasks = group?.tasks ?? [];
  const ordered = groupedTaskOrder(tasks);
  const planIndex = state.plans.indexOf(plan) + 1;
  const taskIndex = ordered.findIndex((item) => item.id === state.selectedTaskId);
  const ref = shortExternalRef(plan.external_ref);
  const badge = plan.status !== "active" ? ` [${plan.status}]` : "";
  const styledRef = ref ? ` ${ctx.theme.fg("muted", ctx.text(ref))}` : "";
  const styledBadge = badge ? ctx.theme.fg("muted", badge) : "";
  const titleLeft = ctx.theme.bold(ctx.text(plan.title)) + styledRef + styledBadge;
  const taskNum = ordered.length ? Math.max(0, taskIndex) + 1 : 0;
  const planPos = `Plan ${planIndex}/${state.plans.length}`;
  const posText = group?.counts ? `${planPos} · Task ${taskNum}/${ordered.length}` : planPos;
  const lines = [joinLeftRight(titleLeft, ctx.theme.fg("dim", posText), width).line];
  const segments = group?.counts ? taskSegments(tasks, 0, 16) : [];
  const bar = renderProgressBar(segments, ctx.theme);
  const counts = ctx.theme.fg("dim", countsSummary(state, plan.id));
  lines.push(bar ? `${bar} ${counts}` : counts);
  if (group?.error) {
    lines.push(ctx.theme.fg("warning", `Partial: ${ctx.text(group.error.message)}`));
  }
  if (allowGoal && state.planDetail?.id === plan.id && state.planDetail.goal) {
    const wrapped = wrapMultiline(state.planDetail.goal, "", width, ctx.text);
    const preview = wrapped.slice(0, 2);
    if (wrapped.length > 2) preview[1] = truncateToWidth(preview[1] + "…", width);
    for (const line of preview) lines.push(ctx.theme.fg("muted", line));
  }
  return lines;
}

function shouldShowInitialSkeleton(state: PlanningState): boolean {
  return state.loading && state.plans.length === 0 && state.lastRefresh === undefined;
}

export function renderWideListBody(input: BrowserListInput): BrowserListOutput {
  const { state, inner, topRows, bodyRows, expandNext, ctx } = input;
  if (shouldShowInitialSkeleton(state)) {
    return { body: renderLoadingSkeleton(inner, ctx), hits: [], doneExpanded: false };
  }
  const leftWidth = Math.max(26, Math.min(38, Math.floor(inner * 0.34)));
  const divider = ` ${ctx.theme.fg("borderMuted", "│")} `;
  const rightWidth = Math.max(20, inner - leftWidth - 3);
  const leftRows = renderLeftPlanColumn({ state, width: leftWidth, bodyRows, ctx });
  const plan = state.plans.find((item) => item.id === state.selectedPlanId);
  const rightRows: RenderedRow[] = [];
  let doneExpanded = false;
  if (!plan) {
    const empty = emptyTaskList(state, false, undefined, ctx);
    if (empty) rightRows.push({ text: ctx.theme.fg("muted", empty) });
  } else {
    const group = state.planTasks[plan.id];
    const headerLines = renderPlanHeaderLines({
      state, plan, group, width: rightWidth, allowGoal: bodyRows >= 10, ctx,
    });
    for (const line of headerLines) rightRows.push({ text: line });
    const taskRoom = Math.max(1, bodyRows - headerLines.length);
    const section = buildTaskSectionRows({
      state, plan, group, width: rightWidth, doneExpanded: input.doneExpanded, expandNext, ctx,
    });
    doneExpanded = section.doneExpanded;
    rightRows.push(...windowTaskRows(section.rows, state.selectedTaskId, taskRoom));
  }
  const body: string[] = [];
  const hits: HitRegion[] = [];
  const totalRows = Math.min(bodyRows, Math.max(leftRows.length, rightRows.length, 1));
  const leftColEnd = 2 + leftWidth;
  const rightColStart = leftColEnd + 3;
  for (let i = 0; i < totalRows; i++) {
    const left = leftRows[i];
    const right = rightRows[i];
    body.push(padToWidth(left?.text ?? "", leftWidth) + divider +
      padToWidth(right?.text ?? "", rightWidth));
    const row = 1 + topRows + i;
    if (left?.action) {
      hits.push({ row, colStart: 2, colEnd: leftColEnd, action: left.action });
    }
    if (right?.action) {
      hits.push({ row, colStart: rightColStart, colEnd: rightColStart + rightWidth,
        action: right.action });
    }
  }
  return { body, hits, doneExpanded, leftColEnd };
}

export function renderNarrowListBody(input: BrowserListInput): BrowserListOutput {
  const { state, inner, topRows, bodyRows, expandNext, ctx } = input;
  if (shouldShowInitialSkeleton(state)) {
    return { body: renderLoadingSkeleton(inner, ctx), hits: [], doneExpanded: false };
  }
  const plan = state.plans.find((item) => item.id === state.selectedPlanId);
  if (!plan) {
    const empty = emptyTaskList(state, false, undefined, ctx);
    return { body: empty ? [ctx.theme.fg("muted", empty)] : [], hits: [], doneExpanded: false };
  }
  const group = state.planTasks[plan.id];
  const headerLines = renderPlanHeaderLines({
    state, plan, group, width: inner, allowGoal: false, ctx,
  });
  const taskRoom = Math.max(1, bodyRows - headerLines.length);
  const section = buildTaskSectionRows({
    state, plan, group, width: inner, doneExpanded: input.doneExpanded, expandNext, ctx,
  });
  const windowed = windowTaskRows(section.rows, state.selectedTaskId, taskRoom);
  const body = [...headerLines, ...windowed.map((row) => row.text)];
  const hits: HitRegion[] = [];
  windowed.forEach((entry, index) => {
    if (entry.action) {
      hits.push({
        row: 1 + topRows + headerLines.length + index,
        colStart: 2, colEnd: 2 + inner, action: entry.action,
      });
    }
  });
  return { body, hits, doneExpanded: section.doneExpanded };
}

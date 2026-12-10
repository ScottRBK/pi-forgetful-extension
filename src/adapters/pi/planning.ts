import { stripVTControlCharacters } from "node:util";
import type { ExtensionContext, Theme } from "@earendil-works/pi-coding-agent";
import {
  Container, Key, matchesKey, wrapTextWithAnsi,
  type Component, type OverlayHandle, type TUI, type TuiMouseEvent, type TuiMouseEventResult,
} from "@earendil-works/pi-tui";
import type { PlanningState, PlanningWorkflow } from "../../application/ports/planning.ts";
import {
  groupedTaskOrder, groupTasks, type GroupedTask, type TaskGroups,
} from "../../domain/planning.ts";
import { sanitizeText } from "../../privacy.ts";
import {
  box, renderBrowserHeader, renderCompactPanel, renderNarrowListBody,
  renderPickerView, renderPlanDetailLines, renderTaskDetailLines, renderWideListBody,
  resolveDoneExpanded, SPINNER_FRAMES, timestamp, WIDE_BROWSER_THRESHOLD,
  type HitRegion, type MouseAction, type RenderContext,
} from "./planning-render.ts";

const STRIP_SINGLE_LINE =
  /[\u0000-\u001f\u007f-\u009f\u061c\u200b-\u200f\u2028-\u202e\u2060-\u2069\ufeff]/g;

/** Reader text is already redacted; also protect alternate readers and UI diagnostics. */
function text(value: string | null | undefined): string {
  return sanitizeText(stripVTControlCharacters(value ?? "").replace(STRIP_SINGLE_LINE, " "));
}

/** -1 for up or k, 1 for down or j, otherwise 0. */
function verticalStep(data: string): number {
  if (matchesKey(data, Key.down) || data === "j") return 1;
  return matchesKey(data, Key.up) || data === "k" ? -1 : 0;
}

/** Public rendering seam: business selection/counts arrive from the application unchanged. */
export function renderPlanningPanel(
  state: PlanningState, width: number, theme: Theme, spinner: string = SPINNER_FRAMES[0],
): string[] {
  return renderCompactPanel(state, width, { theme, text, spinner });
}

interface BrowserView { body: string[]; footer: string }

export interface PlanBrowserOptions {
  tui: TUI;
  theme: Theme;
  controller: PlanningWorkflow;
  close: () => void;
  run: (work: Promise<void>) => void;
  getSpinner?: () => string;
}

/** Keyboard, mouse and scroll state only; all record selection belongs to the workflow. */
export class PlanBrowser implements Component {
  private picker = false;
  private projectId?: number;
  private planText = false;
  private doneExpanded?: boolean;
  private expandNext = false;
  private scroll = 0;
  private scrollToEnd = false;
  private maxScroll = 0;
  private pageSize = 1;
  private identity = "";
  private hitRegions: HitRegion[] = [];
  private lastLeftColEnd?: number;
  private readonly tui: TUI;
  private readonly theme: Theme;
  private readonly controller: PlanningWorkflow;
  private readonly close: () => void;
  private readonly run: (work: Promise<void>) => void;
  private readonly getSpinner: () => string;

  constructor(options: PlanBrowserOptions) {
    this.tui = options.tui;
    this.theme = options.theme;
    this.controller = options.controller;
    this.close = options.close;
    this.run = options.run;
    this.getSpinner = options.getSpinner ?? (() => SPINNER_FRAMES[0]);
  }

  invalidate(): void {
    // Nothing is cached: every render reads the current workflow state.
  }

  handleInput(data: string): void {
    const state = this.controller.state;
    if (matchesKey(data, Key.ctrlAlt("p")) || matchesKey(data, Key.ctrl("c"))) {
      this.close();
      return;
    }
    if (matchesKey(data, Key.escape)) {
      this.handleEscape(state);
    } else if (data === "r") {
      this.run(this.controller.refresh());
    } else if (matchesKey(data, Key.tab)) {
      this.togglePicker(state);
    } else if (this.picker) {
      this.pickerInput(data, state);
    } else if (this.planText || state.inspectingTask) {
      this.scrollInput(data);
    } else {
      this.listInput(data, state);
    }
    this.tui.requestRender();
  }

  handleMouse(event: TuiMouseEvent): TuiMouseEventResult | undefined {
    const state = this.controller.state;
    if (event.type === "wheel") {
      return this.handleWheel(event, state);
    }
    if (event.type !== "click" || event.button !== "left") return undefined;
    const hit = this.hitRegions.find((region) =>
      event.y === region.row && event.x >= region.colStart && event.x < region.colEnd);
    if (!hit) return undefined;
    this.applyMouseAction(hit.action, state);
    this.tui.requestRender();
    return { handled: true, focus: true, render: true };
  }

  private handleWheel(event: TuiMouseEvent, state: PlanningState): TuiMouseEventResult {
    const delta = Math.trunc(event.wheelDelta ?? 3);
    if (delta === 0) return { handled: true, render: false };
    const direction = delta > 0 ? 1 : -1;
    if (this.planText || state.inspectingTask) {
      this.scrollToEnd = false;
      this.scroll = Math.max(0, Math.min(this.maxScroll, this.scroll + delta));
    } else if (this.picker) {
      this.stepProject(direction, state);
    } else if (this.lastLeftColEnd !== undefined && event.x < this.lastLeftColEnd) {
      this.cyclePlan(direction, state);
    } else {
      this.stepTask(direction, state);
    }
    this.tui.requestRender();
    return { handled: true, render: true };
  }

  private applyMouseAction(action: MouseAction, state: PlanningState): void {
    switch (action.type) {
      case "toggleFilter":
        this.resetPlanLocalToggles();
        if (this.controller.togglePlanFilter) this.run(this.controller.togglePlanFilter());
        break;
      case "togglePicker":
        this.togglePicker(state);
        break;
      case "back":
        this.handleEscape(state);
        break;
      case "selectProject":
        this.picker = false;
        this.planText = false;
        this.resetPlanLocalToggles();
        this.run(this.controller.selectProject(action.projectId));
        break;
      case "selectPlan":
        this.resetPlanLocalToggles();
        this.run(this.controller.selectPlan(action.planId));
        break;
      case "selectOrInspectTask":
        this.selectOrInspectTask(action.taskId, state);
        break;
      case "toggleDone":
        this.toggleDone(state);
        break;
      case "toggleNext":
        this.expandNext = !this.expandNext;
        break;
    }
  }

  private selectOrInspectTask(taskId: number, state: PlanningState): void {
    if (state.selectedTaskId === taskId) {
      this.scroll = 0;
      this.scrollToEnd = false;
      this.run(this.controller.inspectTask());
      return;
    }
    this.run(this.controller.selectTask(taskId));
  }

  private handleEscape(state: PlanningState): void {
    if (this.picker) this.picker = false;
    else if (this.planText) this.planText = false;
    else if (state.inspectingTask) this.run(this.controller.closeTask());
    else this.close();
    this.scroll = 0;
    this.scrollToEnd = false;
  }

  private togglePicker(state: PlanningState): void {
    this.picker = !this.picker;
    this.projectId = state.selectedProjectId ?? state.projects[0]?.id;
    this.scroll = 0;
    this.scrollToEnd = false;
  }

  private resetPlanLocalToggles(): void {
    this.doneExpanded = undefined;
    this.expandNext = false;
    this.scroll = 0;
    this.scrollToEnd = false;
  }

  private stepProject(step: number, state: PlanningState): void {
    if (!state.projects.length) return;
    const index = Math.max(0, state.projects.findIndex((item) => item.id === this.projectId));
    const nextIndex = Math.max(0, Math.min(state.projects.length - 1, index + step));
    this.projectId = state.projects[nextIndex]?.id;
  }

  private pickerInput(data: string, state: PlanningState): void {
    const step = verticalStep(data);
    if (step !== 0) this.stepProject(step, state);
    if (matchesKey(data, Key.enter) && this.projectId !== undefined) {
      this.picker = false;
      this.planText = false;
      this.resetPlanLocalToggles();
      this.run(this.controller.selectProject(this.projectId));
    }
  }

  private scrollInput(data: string): void {
    if (matchesKey(data, Key.end)) {
      this.scroll = this.maxScroll;
      this.scrollToEnd = true;
      return;
    }
    this.scrollToEnd = false;
    if (matchesKey(data, Key.down) || data === "j") this.scroll += 1;
    else if (matchesKey(data, Key.up) || data === "k") this.scroll -= 1;
    else if (matchesKey(data, Key.pageDown)) this.scroll += this.pageSize;
    else if (matchesKey(data, Key.pageUp)) this.scroll -= this.pageSize;
    else if (matchesKey(data, Key.home)) this.scroll = 0;
    this.scroll = Math.max(0, Math.min(this.maxScroll, this.scroll));
  }

  private stepTask(step: number, state: PlanningState): void {
    const tasks = state.planTasks[state.selectedPlanId ?? -1]?.tasks ?? [];
    const ordered = groupedTaskOrder(tasks);
    if (!ordered.length) return;
    const rawIndex = ordered.findIndex((task) => task.id === state.selectedTaskId);
    const nextIndex = rawIndex < 0 ? 0 : Math.max(0, Math.min(ordered.length - 1, rawIndex + step));
    const next = ordered[nextIndex];
    if (!next) return;
    if (next.state === "done" || next.state === "cancelled") this.doneExpanded = true;
    const groups = groupTasks(tasks);
    if (groups.next.findIndex((task) => task.id === next.id) >= 4) this.expandNext = true;
    this.run(this.controller.selectTask(next.id));
  }

  private lastVisibleOpenTask(groups: TaskGroups): GroupedTask | undefined {
    if (!this.expandNext && groups.next.length > 5) return groups.next[3];
    return [...groups.now, ...groups.next].at(-1);
  }

  private toggleDone(state: PlanningState): void {
    const plan = state.plans.find((item) => item.id === state.selectedPlanId);
    if (!plan) return;
    const tasks = state.planTasks[plan.id]?.tasks ?? [];
    const groups = groupTasks(tasks);
    if (!groups.done.length) return;
    const currentlyExpanded = resolveDoneExpanded({
      plan, groups, selectedTaskId: state.selectedTaskId, override: this.doneExpanded,
    });
    this.doneExpanded = !currentlyExpanded;
    if (!this.doneExpanded && groups.done.some((task) => task.id === state.selectedTaskId)) {
      const fallback = this.lastVisibleOpenTask(groups);
      if (fallback) this.run(this.controller.selectTask(fallback.id));
    }
  }

  private cyclePlan(step: number, state: PlanningState): void {
    if (!state.plans.length) return;
    const planIndex = Math.max(0, state.plans.findIndex((p) => p.id === state.selectedPlanId));
    const plan = state.plans[(planIndex + step + state.plans.length) % state.plans.length];
    if (!plan) return;
    this.resetPlanLocalToggles();
    this.run(this.controller.selectPlan(plan.id));
  }

  private horizontalStep(data: string): number {
    if (matchesKey(data, Key.left) || data === "h") return -1;
    return matchesKey(data, Key.right) || data === "l" ? 1 : 0;
  }

  private listInput(data: string, state: PlanningState): void {
    const hStep = this.horizontalStep(data);
    if (hStep !== 0) {
      this.cyclePlan(hStep, state);
      return;
    }
    const vStep = verticalStep(data);
    if (vStep !== 0) {
      this.stepTask(vStep, state);
      return;
    }
    if (matchesKey(data, Key.enter) && state.selectedTaskId !== undefined) {
      this.scroll = 0;
      this.scrollToEnd = false;
      this.run(this.controller.inspectTask());
    } else if (data === "g" && state.selectedPlanId !== undefined) {
      this.planText = true;
      this.scroll = 0;
      this.scrollToEnd = false;
    } else if (data === "a" && this.controller.togglePlanFilter) {
      this.resetPlanLocalToggles();
      this.run(this.controller.togglePlanFilter());
    } else if (data === "z") {
      this.toggleDone(state);
    } else if (data === "m") {
      this.expandNext = !this.expandNext;
    }
  }

  render(width: number): string[] {
    const state = this.controller.state;
    const inner = Math.max(1, width - 4);
    const height = Math.max(1, Math.min(34, this.tui.terminal.rows - 2));
    const room = Math.max(1, height - 2);
    const identity = `${state.selectedProjectId}/${state.selectedPlanId}/` +
      `${state.selectedTaskId}/${state.inspectingTask}/${this.planText}/${this.picker}`;
    if (identity !== this.identity) {
      this.identity = identity;
      this.scroll = 0;
    }
    if (!state.selectedPlanId) this.planText = false;
    const ctx: RenderContext = { theme: this.theme, text, spinner: this.getSpinner() };
    const showBack = this.picker || this.planText || state.inspectingTask;
    const header = renderBrowserHeader({ state, inner, showBack, ctx });
    const top = [...header.lines];
    if (room >= 12) top.push(this.theme.fg("borderMuted", "─".repeat(inner)));
    this.hitRegions = [...header.hits];
    this.lastLeftColEnd = undefined;
    let view: BrowserView;
    if (this.picker) {
      const rendered = renderPickerView({
        state, projectId: this.projectId, topRows: top.length, room, inner, ctx,
      });
      top.push(rendered.heading);
      this.pageSize = rendered.pageSize;
      this.hitRegions.push(...rendered.hits);
      view = { body: rendered.body, footer: rendered.footer };
    } else if (state.inspectingTask || this.planText) {
      view = this.textView(state, top, room, inner, ctx);
    } else {
      view = this.listView(state, width, inner, top, room, ctx);
    }
    const footerLines = wrapTextWithAnsi(this.theme.fg("muted", view.footer), inner).slice(0, 2);
    const budget = Math.max(0, room - footerLines.length);
    const content = [...top, ...view.body].slice(0, budget);
    this.hitRegions = this.hitRegions.filter((region) => region.row <= content.length);
    while (content.length < budget) content.push("");
    const visibleFooter = footerLines.slice(0, Math.max(0, room - content.length));
    return box(content.concat(visibleFooter), width, this.theme).slice(0, height);
  }

  /** Scrollable task inspection, or the plan goal and context. */
  private textView(
    state: PlanningState, top: string[], room: number, inner: number, ctx: RenderContext,
  ): BrowserView {
    this.pageSize = Math.max(1, room - top.length - 2);
    const lines = state.inspectingTask ?
      renderTaskDetailLines(state, inner, ctx) :
      renderPlanDetailLines(state, inner, ctx);
    this.maxScroll = Math.max(0, lines.length - this.pageSize);
    if (this.scrollToEnd) {
      this.scroll = this.maxScroll;
      this.scrollToEnd = false;
    } else {
      this.scroll = Math.min(this.scroll, this.maxScroll);
    }
    return {
      body: lines.slice(this.scroll, this.scroll + this.pageSize),
      footer: `↑↓/PgUp/PgDn scroll · Esc back · ${this.scroll + 1}/${lines.length}`,
    };
  }

  private listView(
    state: PlanningState, width: number, inner: number, top: string[], room: number,
    ctx: RenderContext,
  ): BrowserView {
    const footer = "←→ plans · ↑↓ tasks · Enter task · g goal · a all/active · " +
      "z done · Tab project · r refresh · Esc close";
    const footerRows = Math.min(2, wrapTextWithAnsi(this.theme.fg("muted", footer), inner).length);
    const bodyRows = Math.max(1, room - top.length - footerRows);
    this.pageSize = bodyRows;
    const renderInput = {
      state, width, inner, topRows: top.length, bodyRows,
      doneExpanded: this.doneExpanded, expandNext: this.expandNext, ctx,
    };
    const rendered = width >= WIDE_BROWSER_THRESHOLD ?
      renderWideListBody(renderInput) :
      renderNarrowListBody(renderInput);
    this.hitRegions.push(...rendered.hits);
    this.lastLeftColEnd = rendered.leftColEnd;
    return { body: rendered.body, footer };
  }
}

const HOST = "forgetful-planning-host";
const SPINNER_INTERVAL_MS = 90;

/** Owns only its widget and overlay handles. It never writes to the editor or session history. */
export class PiPlanningView {
  private ctx?: ExtensionContext;
  private tui?: TUI;
  private panel?: OverlayHandle;
  private panelComponent?: Component;
  private unsubscribe?: () => void;
  private promptActive = false;
  private browserOpen = false;
  private browser?: Promise<void>;
  private finishBrowser?: () => void;
  private disposed = false;
  private visibility?: boolean;
  private host?: Component;
  private measuring = false;
  private spinnerIndex = 0;
  private spinnerTimer?: ReturnType<typeof setInterval>;
  private spinnerTick = false;

  constructor(private readonly controller: PlanningWorkflow) {}

  mount(ctx: ExtensionContext): void {
    if (this.disposed || ctx.mode !== "tui") return;
    if (this.ctx) return;
    this.ctx = ctx;
    this.unsubscribe = this.controller.subscribe(() => this.sync());
  }

  private currentSpinner(): string {
    return SPINNER_FRAMES[this.spinnerIndex % SPINNER_FRAMES.length];
  }

  private syncSpinner(): void {
    const visible = !this.disposed && (this.browserOpen ||
      (this.panel !== undefined && this.visibility === true));
    const loading = visible && this.controller.state.loading;
    if (loading && !this.spinnerTimer) {
      this.spinnerTimer = setInterval(() => {
        this.spinnerIndex = (this.spinnerIndex + 1) % SPINNER_FRAMES.length;
        this.spinnerTick = true;
        this.tui?.requestRender();
      }, SPINNER_INTERVAL_MS);
      this.spinnerTimer.unref();
    } else if (!loading && this.spinnerTimer) {
      this.stopSpinner();
    }
  }

  private stopSpinner(): void {
    if (!this.spinnerTimer) return;
    clearInterval(this.spinnerTimer);
    this.spinnerTimer = undefined;
    this.spinnerTick = false;
  }

  private mountHost(): void {
    if (this.host || !this.ctx) return;
    this.ctx.ui.setWidget(HOST, (tui, theme) => {
      this.tui = tui;
      this.panelComponent = {
        invalidate() {},
        render: (width) => renderPlanningPanel(
          this.controller.state, width, theme, this.currentSpinner(),
        ),
      };
      const host = {
        invalidate() {},
        render: () => {
          if (this.spinnerTick) {
            this.spinnerTick = false;
            return [];
          }
          if (!this.measuring) { this.syncVisibility(); this.syncPanel(); this.syncSpinner(); }
          return [];
        },
        dispose: () => { this.panel?.hide(); this.panel = undefined; this.stopSpinner(); },
      };
      this.host = host;
      return host;
    });
  }

  private releaseHost(): void {
    if (!this.host) return;
    this.ctx?.ui.setWidget(HOST, undefined);
    this.host = undefined;
    this.panelComponent = undefined;
  }

  private run(work: Promise<void>): void {
    void work.catch((error: unknown) => {
      if (!this.disposed) this.ctx?.ui.notify(text(error instanceof Error ? error.message :
        String(error)), "warning");
    });
  }

  private hasPanelSpace(): boolean {
    const tui = this.tui;
    const host = this.host;
    if (!tui || !host || tui.terminal.columns < 100 || tui.terminal.rows < 26) return false;
    const contains = (component: Component): boolean => component === host ||
      (component instanceof Container && component.children.some(contains));
    const boundary = tui.children.findIndex(contains);
    // Public composition only: protect the entire root containing our widget and everything
    // below it. Unknown layouts fail closed. Never inspect Pi's editor or private renderer state.
    if (boundary < 0) return false;
    this.measuring = true;
    try {
      const heights = tui.children.map((component) =>
        component.render(tui.terminal.columns).length);
      const before = heights.slice(0, boundary).reduce((sum, height) => sum + height, 0);
      const after = heights.slice(boundary).reduce((sum, height) => sum + height, 0);
      const available = tui.mode === "fullscreen" ? tui.terminal.rows - after :
        Math.min(before, tui.terminal.rows - after);
      return available >= 15; // One top margin plus the bounded 14-row panel.
    } finally { this.measuring = false; }
  }

  private syncVisibility(): void {
    if (this.measuring) return;
    const visible = !this.promptActive && !this.disposed && this.hasPanelSpace() &&
      (this.panel !== undefined || !this.tui?.hasOverlay());
    if (visible === this.visibility) return;
    this.visibility = visible;
    this.run(this.controller.setPanelVisible(visible));
  }

  private syncPanel(): void {
    const state = this.controller.state;
    const show = !this.disposed && state.enabled && state.panelEnabled &&
      !state.detailsOpen && !this.browserOpen && !this.promptActive && this.visibility;
    if (!show) {
      this.panel?.hide();
      this.panel = undefined;
    } else if (!this.panel && this.tui && this.panelComponent && !this.tui.hasOverlay()) {
      // Pi cannot change terminal mode while even a hidden overlay entry exists. Release
      // inactive panels completely, and never remount above another extension's popup.
      this.panel = this.tui.showOverlay(this.panelComponent, {
        width: 48, maxHeight: 14, anchor: "top-right", margin: { top: 1, right: 2 },
        nonCapturing: true, visible: () => this.visibility === true,
      });
    }
  }

  private sync(): void {
    const state = this.controller.state;
    this.spinnerTick = false;
    if (!state.enabled && this.browserOpen) this.close();
    if (!this.disposed && state.enabled && state.panelEnabled) this.mountHost();
    else this.releaseHost();
    this.syncVisibility();
    this.syncPanel();
    this.syncSpinner();
    this.tui?.requestRender();
  }

  setPromptActive(active: boolean): void {
    if (this.disposed) return;
    this.promptActive = active;
    this.sync();
  }

  async command(action: string): Promise<void> {
    if (this.disposed) return;
    switch (action.trim()) {
      case "": case "open": await this.open(); break;
      case "on": await this.controller.setPanel(true); break;
      case "off": await this.controller.setPanel(false); break;
      case "toggle": await this.controller.togglePanel(); break;
      case "refresh": await this.controller.refresh(); break;
      case "close": this.close(); break;
      default: this.ctx?.ui.notify("/forgetful plans [on|off|toggle|refresh]", "info");
    }
  }

  async toggle(): Promise<void> {
    if (this.browserOpen) this.close();
    else await this.open();
  }

  async open(): Promise<void> {
    if (this.disposed || this.ctx?.mode !== "tui") return;
    if (this.browserOpen) return this.browser;
    // Do not replace another native prompt. This also avoids a nested prompt swallowing its end.
    if (this.promptActive) return;
    if (!this.controller.state.enabled) {
      this.ctx.ui.notify("Forgetful is off. Use /forgetful on first.", "info");
      return;
    }
    this.browserOpen = true;
    this.run(this.controller.openDetails());
    this.sync();
    const interaction = this.ctx.ui.custom<void>((tui, theme, _keys, done) => {
      this.tui = tui;
      this.finishBrowser = () => done();
      const browser = new PlanBrowser({
        tui, theme, controller: this.controller, close: () => this.close(),
        run: (work) => this.run(work), getSpinner: () => this.currentSpinner(),
      });
      this.syncSpinner();
      return browser;
    }, {
      overlay: true,
      overlayOptions: { width: "92%", minWidth: 56, maxHeight: "100%", margin: 1 },
      onHandle: () => { if (this.disposed || !this.browserOpen) this.finishBrowser?.(); },
    });
    this.browser = interaction.catch((error: unknown) => {
      if (!this.disposed) this.ctx?.ui.notify(`Planning view: ${text(String(error))}`, "warning");
    }).finally(() => {
      this.finishBrowser = undefined;
      this.browser = undefined;
      this.browserOpen = false;
      this.stopSpinner();
      if (!this.disposed) { this.run(this.controller.closeDetails()); this.sync(); }
    });
    return this.browser;
  }

  private close(): void {
    this.finishBrowser?.();
  }

  status(): string {
    const state = this.controller.state;
    const project = state.projects.find((item) => item.id === state.selectedProjectId);
    const errors = [state.error, state.detailError,
      ...Object.values(state.planTasks).map((group) => group.error)]
      .flatMap((error) => error ? [text(error.message)] : []);
    return `Planning panel: ${state.panelEnabled ? "on" : "off"}; ${state.availability}` +
      `${state.stale ? " (stale)" : ""}; view: ${this.display(state)}; ` +
      `project: ${text(project?.name) || "none"}; ` +
      `last success: ${timestamp(state.lastRefresh)}` +
      (errors.length ? `; ${[...new Set(errors)].join(" | ")}` : "");
  }

  private display(state: PlanningState): string {
    if (this.browserOpen) return "details";
    return state.panelEnabled && this.visibility && state.enabled ? "visible" : "hidden";
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.stopSpinner();
    this.unsubscribe?.();
    this.finishBrowser?.();
    this.panel?.hide();
    this.panel = undefined;
    this.releaseHost();
    this.run(this.controller.setPanelVisible(false));
    this.run(this.controller.closeDetails());
    this.tui = undefined;
  }
}

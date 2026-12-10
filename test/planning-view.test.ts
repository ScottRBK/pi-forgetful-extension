import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test, { type TestContext } from "node:test";
import { promisify, stripVTControlCharacters } from "node:util";
import type { Theme } from "@earendil-works/pi-coding-agent";
import { visibleWidth, type TUI, type TuiMouseEvent } from "@earendil-works/pi-tui";
import type { PlanningState, PlanningWorkflow } from "../src/application/ports/planning.ts";
import { groupedTaskOrder } from "../src/domain/planning.ts";
import { PlanBrowser, renderPlanningPanel } from "../src/adapters/pi/planning.ts";
import { SPINNER_FRAMES } from "../src/adapters/pi/planning-render.ts";

const exec = promisify(execFile);
const quote = (value: string) => `'${value.replaceAll("'", "'\\''")}'`;
const enabled = process.env.FORGETFUL_TEST_TMUX === "1";

async function terminal(t: TestContext, fixture: string, fullscreen = false) {
  const root = await mkdtemp(join(tmpdir(), "pi-smoke-planning-view-"));
  const socket = join(root, "tmux.sock");
  const session = `pi-smoke-planning-${process.pid}`;
  const tmux = async (...args: string[]) => (await exec("tmux", ["-S", socket, ...args],
    { timeout: 5000 })).stdout;
  const pane = () => tmux("capture-pane", "-p", "-t", session);
  t.after(async () => {
    await tmux("kill-server").catch(() => undefined);
    await rm(root, { recursive: true, force: true });
  });
  const agent = join(root, "agent");
  await mkdir(agent);
  await writeFile(join(agent, "settings.json"), JSON.stringify({
    packages: [], quietStartup: true, tuiMode: fullscreen ? "fullscreen" : "regular",
  }));
  await writeFile(join(root, "tmux.conf"), "set-option -g remain-on-exit on\n");
  const command = ["env", "-i", `PATH=${process.env.PATH}`, "TERM=xterm-256color",
    "LANG=C.UTF-8", "PI_OFFLINE=1", "PI_TELEMETRY=0", `PI_CODING_AGENT_DIR=${agent}`,
    process.execPath, resolve("node_modules/@earendil-works/pi-coding-agent/dist/cli.js"),
    "--offline", "--no-session", "--no-extensions", "--no-mcp",
    "--no-context-files", "--no-tools", "--approve", "--no-skills", "--no-prompt-templates",
    "--extension", resolve(fixture)]
    .map(quote).join(" ");
  await tmux("-f", join(root, "tmux.conf"), "new-session", "-d", "-s", session,
    "-x", "120", "-y", "36", "-c", root,
    "-e", `PI_CODING_AGENT_DIR=${agent}`, command);
  const until = async (pattern: RegExp, present = true) => {
    const deadline = Date.now() + 10000;
    let screen = "";
    while (Date.now() < deadline) {
      screen = await pane();
      if (pattern.test(screen) === present) return screen;
      await new Promise((done) => setTimeout(done, 40));
    }
    assert.fail(`Expected ${pattern} ${present ? "present" : "absent"}\n${screen}`);
  };
  return {
    pane, until,
    keys: (...keys: string[]) => tmux("send-keys", "-t", session, ...keys),
    text: (value: string) => tmux("send-keys", "-t", session, "-l", value),
    resize: (width: number, height: number) => tmux("resize-window", "-t", session,
      "-x", String(width), "-y", String(height)),
  };
}

test("public zero-row widget host keeps native Pi prompt events and editor focus",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-mount-probe.ts");
    await ui.until(/PASSIVE_PLANNING_PANEL/);
    await ui.text("KEEP_THIS_DRAFT");
    await ui.until(/KEEP_THIS_DRAFT/);
    await ui.keys("C-M-y");
    await ui.until(/NATIVE_PROMPT/);
    await ui.until(/PROMPTS 1\/0/);
    await ui.until(/PASSIVE_PLANNING_PANEL/, false);
    await ui.keys("Escape");
    await ui.until(/PROMPTS 1\/1/);
    await ui.until(/PASSIVE_PLANNING_PANEL/);
    assert.match(await ui.pane(), /KEEP_THIS_DRAFT/);
  });

test("compact view bounds rows, uses supplied counts and exposes partial data",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-view.ts");
    const screen = await ui.until(/VIEW_PROJECT/);
    assert.match(screen, /3 active plans/);
    assert.match(screen, /4\/9 done.*2 cancelled/);
    assert.match(screen, /doing.*blocked.*DOING_BLOCKED/);
    assert.match(screen, /\+1 more task(?!s)/);
    assert.match(screen, /\+1 more plan(?!s)/);
    assert.match(screen, /PARTIAL_FAILURE/);
    assert.doesNotMatch(screen, /OVERFLOW_TASK|PLAN_3|0\/0 done/);
    const lines = screen.split("\n");
    const first = lines.findIndex((line) => line.includes("┌"));
    const last = lines.findIndex((line) => line.includes("└"));
    assert.ok(last - first + 1 <= 14);
    const border = lines[first].slice(lines[first].indexOf("┌"), lines[first].indexOf("┐") + 1);
    assert.equal(border.length, 48);
  });

for (const fullscreen of [false, true]) {
  test(`adapter mounts synchronously and preserves typing through details (${fullscreen})`,
    { skip: !enabled }, async (t) => {
      const ui = await terminal(t, "test/fixtures/planning-adapter.ts", fullscreen);
      await ui.until(/ADAPTER_PROJECT/);
      await ui.text("DRAFT_STAYS");
      await ui.keys("C-M-p");
      await ui.until(/Forgetful \/ Plans/);
      await ui.until(/TASK_1_1/);
      await ui.keys("Down", "Enter");
      await ui.until(/TASK_DESCRIPTION/);
      await ui.keys("End");
      await ui.until(/CRITERION_12/);
      await ui.keys("Home");
      await ui.until(/#999.*Unknown/);
      await ui.keys("Escape");
      await ui.until(/Enter task/);
      await ui.keys("Right");
      await ui.until(/TASK_2_1/);
      await ui.keys("g");
      await ui.until(/GOAL_START/);
      await ui.keys("End");
      await ui.until(/CONTEXT_END/);
      await ui.keys("Escape");
      await ui.until(/Enter task/);
      await ui.keys("Tab");
      await ui.until(/Choose project/);
      await ui.keys("Down", "Enter");
      await ui.until(/OTHER_PLAN/);
      await ui.keys("Escape");
      await ui.until(/Forgetful \/ Plans/, false);
      await ui.until(/ADAPTER_PROJECT/);
      await ui.text("_CONTINUES");
      await ui.until(/DRAFT_STAYS_CONTINUES/);
      await ui.keys("C-M-y");
      await ui.until(/ADAPTER_NATIVE_PROMPT/);
      await ui.until(/ADAPTER_PROJECT/, false);
      await ui.keys("Escape");
      await ui.until(/ADAPTER_PROJECT/);
      await ui.resize(80, 24);
      await ui.until(/ADAPTER_PROJECT/, false);
      await ui.keys("C-M-p");
      await ui.until(/Forgetful \/ Plans/);
      await ui.keys("Escape");
      await ui.until(/Forgetful \/ Plans/, false);
      await ui.resize(120, 36);
      await ui.until(/ADAPTER_PROJECT/);
      assert.match(await ui.pane(), /DRAFT_STAYS_CONTINUES/);
    });
}

test("rendering separates availability, empty, stale and sanitized error states",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-view.ts");
    await ui.until(/VIEW_PROJECT/);
    for (const [state, expected] of [
      ["loading", "Loading plans"], ["no-project", "No unique project mapping"],
      ["disabled", "Planning disabled on server"], ["unavailable", "Planning unavailable"],
      ["denied", "Planning access denied"], ["error", "Planning read failed"],
      ["not-ready", "Connection not configured"], ["empty", "No active plans"],
      ["loading-tasks", "Loading tasks…"],
    ]) {
      await ui.text(`/view-state ${state}`);
      await ui.keys("Enter");
      const screen = await ui.until(new RegExp(expected));
      if (state !== "empty") assert.doesNotMatch(screen, /No active plans|0 active plans/);
    }
    await ui.text("/view-state stale");
    await ui.keys("Enter");
    const stale = await ui.until(/Stale.*2023-11-14/);
    assert.match(stale, /OUTAGE/);
    assert.match(stale, /\+2 more plans/);
    assert.doesNotMatch(stale, /PLAN_2/);
    await ui.text("/view-state unsafe");
    await ui.keys("Enter");
    const safe = await ui.until(/\[redacted\]/);
    assert.match(safe, /SAFE/);
    assert.doesNotMatch(safe, /SECRET_VALUE|INJECTED/);
  });

test("regular-mode panel waits for enough chat space to leave widgets and editor uncovered",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-adapter-short.ts");
    const short = await ui.until(/VIEW_READY/);
    assert.doesNotMatch(short, /Forgetful ·/);
    const draft = "DRAFT_START_" + "x".repeat(90) + "_DRAFT_END";
    await ui.text(draft);
    assert.match(await ui.until(/DRAFT_END/), new RegExp(draft));
    await ui.keys("C-M-l");
    const long = await ui.until(/ADAPTER_PROJECT/);
    assert.match(long, new RegExp(draft));
    const lines = long.split("\n");
    assert.ok(lines.findIndex((line) => line.includes("└")) <
      lines.findIndex((line) => line.includes("DRAFT_START")));
  });

for (const fullscreen of [false, true]) {
  test(`disposing details removes only its own overlay (${fullscreen})`,
    { skip: !enabled }, async (t) => {
      const ui = await terminal(t, "test/fixtures/planning-adapter.ts", fullscreen);
      await ui.until(/ADAPTER_PROJECT/);
      await ui.text("DRAFT_AFTER_DISPOSE");
      await ui.keys("C-M-p");
      await ui.until(/Forgetful \/ Plans/);
      await ui.keys("C-M-o");
      await ui.until(/OTHER_OVERLAY/);
      await ui.keys("C-M-d");
      await ui.until(/VIEW_DISPOSED/);
      const screen = await ui.until(/Forgetful \/ Plans/, false);
      assert.match(screen, /OTHER_OVERLAY/);
      await ui.keys("Escape");
      await ui.until(/OTHER_OVERLAY/, false);
      await ui.text("_OK");
      await ui.until(/DRAFT_AFTER_DISPOSE_OK/);
      assert.doesNotMatch(await ui.pane(), /Forgetful ·|ADAPTER_PROJECT/);
    });
}

test("status exposes partial errors while the panel is hidden",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-adapter.ts");
    await ui.until(/ADAPTER_PROJECT/);
    await ui.text("/view-error");
    await ui.keys("Enter");
    await ui.until(/Partial.*FIXTURE_TASK_READ_FAILED/);
    await ui.text("/view off");
    await ui.keys("Enter");
    await ui.until(/Forgetful ·/, false);
    await ui.text("/view-status");
    await ui.keys("Enter");
    const screen = await ui.until(/Planning panel: off/);
    assert.match(screen, /FIXTURE_TASK_READ_FAILED/);
    assert.match(screen, /last success: 2023-11-14/);
    assert.match(screen, /view:\s+hidden/);
  });

test("details distinguish failed, empty and loading task lists, and status names the open view",
  { skip: !enabled }, async (t) => {
    // Arrange: a visible panel; PLAN_1 task reads fail and PLAN_3 has no tasks.
    const ui = await terminal(t, "test/fixtures/planning-adapter.ts");
    await ui.until(/ADAPTER_PROJECT/);
    await ui.text("/view-status");
    await ui.keys("Enter");
    await ui.until(/Planning\s+panel:\s+on;\s+ready;\s+view:\s+visible/);
    await ui.text("/view-reader empty-tasks");
    await ui.keys("Enter");
    await ui.text("/view-error");
    await ui.keys("Enter");
    await ui.until(/Partial.*FIXTURE_TASK_READ_FAILED/);

    // Act/assert: a fresh failed read and an empty plan each explain the empty list.
    await ui.keys("C-M-p");
    await ui.until(/Forgetful \/ Plans/);
    await ui.keys("C-M-t");
    await ui.keys("Right");
    await ui.until(/TASK_2_1/);
    await ui.keys("Left");
    assert.match(await ui.until(/Task data unavailable/), /Partial: FIXTURE_TASK_READ_FAILED/);
    await ui.keys("Left");
    await ui.until(/PLAN_3[\s\S]*No tasks/);
    await ui.keys("Escape");
    await ui.until(/Forgetful \/ Plans/, false);
    await ui.text("/view-captured");
    await ui.keys("Enter");
    await ui.until(/CAPTURED Planning\s+panel:\s+on;\s+ready \(stale\);\s+view:\s+details/);

    // Act/assert: a pending task read shows progress rather than an empty plan.
    await ui.text("/view-reader slow-tasks");
    await ui.keys("Enter");
    await ui.keys("C-M-p");
    await ui.until(/Forgetful \/ Plans/);
    await ui.keys("Left");
    await ui.until(/PLAN_3[\s\S]*Loading tasks…/);
    await ui.keys("Escape");
    await ui.until(/Forgetful \/ Plans/, false);

    // Act/assert: a failed plan detail read is named, and goal/context view closes when the
    // plan disappears, leaving a list that says there are no active plans.
    await ui.text("/view-reader detail-error");
    await ui.keys("Enter");
    await ui.keys("C-M-p");
    await ui.until(/Forgetful \/ Plans/);
    await ui.keys("Left");
    await ui.until(/Details unavailable: FIXTURE_DETAIL_FAILED/);
    await ui.keys("g");
    await ui.until(/Loading plan details…/);
    await ui.keys("C-M-n");
    await ui.until(/Forgetful \/ Plans[\s\S]*No active plans/);
    await ui.keys("Escape");
    await ui.until(/Forgetful \/ Plans/, false);

    // Act/assert: the project picker says when no project is accessible.
    await ui.text("/view-reader no-projects");
    await ui.keys("Enter");
    await ui.keys("C-M-p");
    await ui.until(/Forgetful \/ Plans/);
    await ui.keys("Tab");
    await ui.until(/Choose project · 0 available[\s\S]*No accessible projects/);
  });

test("panel off releases its overlay so Pi can change terminal mode",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-adapter.ts");
    await ui.until(/ADAPTER_PROJECT/);
    await ui.text("/view off");
    await ui.keys("Enter");
    await ui.until(/Forgetful ·/, false);
    await ui.text("/settings");
    await ui.keys("Enter");
    await ui.text("tui mode");
    await ui.until(/TUI mode.*regular/);
    await ui.keys("Enter");
    await ui.until(/TUI mode.*fullscreen/);
    await ui.keys("Escape");
    await ui.until(/Type to search/, false);
    await ui.text("/view on");
    await ui.keys("Enter");
    await ui.until(/ADAPTER_PROJECT/);
  });

test("details work independently of the initial off preference",
  { skip: !enabled }, async (t) => {
    const ui = await terminal(t, "test/fixtures/planning-adapter-off.ts");
    const initial = await ui.until(/VIEW_READY/);
    assert.doesNotMatch(initial, /Forgetful ·/);
    await ui.text("OFF_DRAFT");
    await ui.keys("C-M-p");
    await ui.until(/TASK_1_1/);
    await ui.keys("Enter");
    await ui.until(/TASK_DESCRIPTION/);
    await ui.keys("Escape");
    await ui.until(/Enter task/);
    await ui.keys("Escape");
    await ui.until(/Forgetful \/ Plans/, false);
    await ui.text("_CONTINUES");
    assert.doesNotMatch(await ui.until(/OFF_DRAFT_CONTINUES/), /Forgetful ·/);
    await ui.keys("C-M-w");
    await ui.until(/ADAPTER_PROJECT/);
  });

const plainTheme = {
  fg: (_color: string, value: string) => value,
  bg: (_color: string, value: string) => value,
  bold: (value: string) => value,
  italic: (value: string) => value,
  underline: (value: string) => value,
  inverse: (value: string) => value,
  strikethrough: (value: string) => value,
} as unknown as Theme;

function makeMouseEvent(overrides: Partial<TuiMouseEvent>): TuiMouseEvent {
  return {
    type: "click", button: "left", x: 0, y: 0, screenX: 0, screenY: 0,
    width: 110, height: 34, shift: false, alt: false, ctrl: false,
    ...overrides,
  };
}

function createBrowserHarness(initial: PlanningState, rows = 36) {
  let state: PlanningState = initial;
  const calls: string[] = [];
  let renderRequests = 0;
  let closed = false;
  const terminal = { columns: 120, rows };
  const controller: PlanningWorkflow = {
    get state() { return state; },
    subscribe() { return () => {}; },
    async openDetails() { calls.push("openDetails"); },
    async closeDetails() { calls.push("closeDetails"); },
    async setPanel(enabled) { calls.push(`setPanel:${enabled}`); },
    async togglePanel() { calls.push("togglePanel"); },
    async setPanelVisible(visible) { calls.push(`setPanelVisible:${visible}`); },
    async selectProject(id) {
      calls.push(`selectProject:${id}`);
      state = { ...state, selectedProjectId: id };
    },
    async selectPlan(id) {
      calls.push(`selectPlan:${id}`);
      const tasks = state.planTasks[id]?.tasks ?? [];
      state = { ...state, selectedPlanId: id, selectedTaskId: groupedTaskOrder(tasks)[0]?.id };
    },
    async selectTask(id) {
      calls.push(`selectTask:${id}`);
      state = { ...state, selectedTaskId: id };
    },
    async togglePlanFilter() {
      const next = (state.planFilter ?? "active") === "active" ? "all" : "active";
      calls.push(`togglePlanFilter:${next}`);
      state = { ...state, planFilter: next };
    },
    async setPlanFilter(filter) {
      calls.push(`setPlanFilter:${filter}`);
      state = { ...state, planFilter: filter };
    },
    async inspectTask() {
      calls.push(`inspectTask:${state.selectedTaskId}`);
      state = { ...state, inspectingTask: true };
    },
    async closeTask() {
      calls.push("closeTask");
      state = { ...state, inspectingTask: false };
    },
    async refresh() { calls.push("refresh"); },
    async setConnection() { calls.push("setConnection"); },
    dispose() {},
  };
  const tui = {
    terminal,
    requestRender() { renderRequests++; },
  } as unknown as TUI;
  let spinner = SPINNER_FRAMES[0] as string;
  const browser = new PlanBrowser({
    tui, theme: plainTheme, controller,
    close: () => { closed = true; },
    run: (work) => { void work; },
    getSpinner: () => spinner,
  });
  return {
    browser, calls,
    setState(next: PlanningState) { state = next; },
    setRows(nextRows: number) { terminal.rows = nextRows; },
    setSpinner(frame: string) { spinner = frame; },
    get renderRequests() { return renderRequests; },
    get closed() { return closed; },
  };
}

test("renderPlanningPanel formats singular/plural counts, progress bar, external ref and spinner",
  () => {
    const state: PlanningState = {
      panelEnabled: true, panelVisible: true, detailsOpen: false, inspectingTask: false,
      enabled: true, ready: true, capability: "enabled", availability: "ready", loading: true,
      projects: [{ id: 1, name: "Herdr", repo_name: "owner/herdr" }],
      selectedProjectId: 1,
      plans: [{ id: 10, title: "Upgrade viewer", project_id: 1, status: "active", task_count: 3,
        external_ref: "github:owner/herdr#42" }],
      planTasks: {
        10: {
          tasks: [
            { id: 1, title: "Done item", plan_id: 10, state: "done", priority: "P1",
              assigned_agent: null, version: 1, criteria_met: 1, criteria_total: 1,
              blocked: false },
            { id: 2, title: "Active item", plan_id: 10, state: "doing", priority: "P1",
              assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 1, blocked: true },
            { id: 3, title: "Queued item", plan_id: 10, state: "todo", priority: "P2",
              assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0,
              blocked: false },
          ],
          activeTasks: [
            { id: 2, title: "Active item", plan_id: 10, state: "doing", priority: "P1",
              assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 1, blocked: true },
          ],
          counts: { done: 1, cancelled: 0, total: 3 },
        },
      },
      stale: false,
    };
    const lines = renderPlanningPanel(state, 48, plainTheme, SPINNER_FRAMES[2]);
    assert.ok(lines.length <= 14);
    for (const line of lines) assert.equal(visibleWidth(line), 48);
    const joined = lines.join("\n");
    assert.match(joined, /◈ Forgetful · 1 active plan/);
    assert.match(joined, /⠹/);
    assert.match(joined, /#42/);
    assert.match(joined, /━/);
    assert.match(joined, /1\/3 done · 0 cancelled/);
    assert.match(joined, /doing · blocked · Active item/);
  });

test("PlanBrowser renders wide 2-column and narrow single-column layouts with UUID hiding",
  () => {
    const uuid = "550e8400-e29b-41d4-a716-446655440000";
    const planTasksList = [
      { id: 11, title: "Build split view", plan_id: 1, state: "doing" as const,
        priority: "P0" as const, assigned_agent: uuid, version: 1, criteria_met: 1,
        criteria_total: 3, blocked: false },
      { id: 12, title: "Wait on review", plan_id: 1, state: "waiting" as const,
        priority: "P1" as const, assigned_agent: "alice", version: 1, criteria_met: 0,
        criteria_total: 1, blocked: false },
      { id: 13, title: "Ready next", plan_id: 1, state: "todo" as const, priority: "P2" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
      { id: 14, title: "Dep gated", plan_id: 1, state: "todo" as const, priority: "P1" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: true },
      { id: 15, title: "Next 3", plan_id: 1, state: "todo" as const, priority: "P2" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
      { id: 16, title: "Next 4", plan_id: 1, state: "todo" as const, priority: "P2" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
      { id: 17, title: "Next 5", plan_id: 1, state: "todo" as const, priority: "P3" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
      { id: 18, title: "Next 6", plan_id: 1, state: "todo" as const, priority: "P3" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
      { id: 19, title: "Shipped core", plan_id: 1, state: "done" as const, priority: "P1" as const,
        assigned_agent: null, version: 1, criteria_met: 2, criteria_total: 2, blocked: false },
    ];
    const baseState: PlanningState = {
      panelEnabled: true, panelVisible: false, detailsOpen: true, inspectingTask: false,
      enabled: true, ready: true, capability: "enabled", availability: "ready", loading: false,
      planFilter: "active",
      projects: [
        { id: 1, name: "Herdr", repo_name: "o/r" },
        { id: 2, name: "Other", repo_name: null },
      ],
      selectedProjectId: 1, selectedPlanId: 1, selectedTaskId: 11,
      plans: [
        { id: 1, title: "Master Detail", project_id: 1, status: "active", task_count: 9,
          external_ref: "github:o/r#7" },
        { id: 2, title: "Second Plan", project_id: 1, status: "active", task_count: 2 },
      ],
      planTasks: {
        1: { tasks: planTasksList, activeTasks: [planTasksList[0]],
          counts: { done: 1, cancelled: 0, total: 9 } },
        2: { tasks: [{ id: 21, title: "Plan 2 task", plan_id: 2, state: "todo", priority: "P2",
          assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false }],
          activeTasks: [], counts: { done: 0, cancelled: 0, total: 1 } },
      },
      planDetail: { id: 1, title: "Master Detail", project_id: 1, status: "active", task_count: 9,
        external_ref: "github:o/r#7", goal: "Deliver a clean split board",
        context: "Full context" },
      taskDetail: { id: 11, title: "Build split view", plan_id: 1, state: "doing", priority: "P0",
        assigned_agent: uuid, version: 1, description: "Split layout details",
        dependency_ids: [19], criteria: [{ id: 1, task_id: 11, description: "Clean layout",
          met: true, met_at: null }] },
      stale: false,
    };

    const harness = createBrowserHarness(baseState);
    const wide = harness.browser.render(110);
    for (const line of wide) assert.equal(visibleWidth(line), 110);
    const wideText = wide.map(stripVTControlCharacters).join("\n");
    assert.match(wideText, /PLANS \(2\)/);
    assert.match(wideText, /│.*Master Detail/);
    assert.match(wideText, /Deliver a clean split board/);
    assert.match(wideText, /NOW \(2\)/);
    assert.match(wideText, /NEXT \(6\)/);
    assert.doesNotMatch(wideText, /todo · blocked/);
    assert.match(wideText, /\+ 2 more next · \[m\] expand/);
    assert.match(wideText, /▸ Done \(1 done\) · \[z\] show/);
    assert.match(wideText, /claimed/);
    assert.match(wideText, /alice/);
    assert.doesNotMatch(wideText, new RegExp(uuid));

    // Toggle Next expansion ('m') and Done expansion ('z').
    harness.browser.handleInput("m");
    harness.browser.handleInput("z");
    const expanded = harness.browser.render(110).map(stripVTControlCharacters).join("\n");
    assert.match(expanded, /◌ queued.*Dep gated/);
    assert.match(expanded, /Next 6/);
    assert.match(expanded, /▾ Done \(1\) · \[z\] hide/);
    assert.match(expanded, /Shipped core/);

    // Collapsing Done while a done task is selected moves selection back to an open task.
    harness.setState({ ...baseState, selectedTaskId: 19 });
    harness.browser.handleInput("z");
    assert.ok(harness.calls.includes("selectTask:14"));

    // Toggle Active/All filter ('a').
    harness.browser.handleInput("a");
    assert.ok(harness.calls.includes("togglePlanFilter:all"));
    const allRendered = harness.browser.render(110).map(stripVTControlCharacters).join("\n");
    assert.match(allRendered, /\[All\]/);

    // Narrow mode (< 92 cols) falls back to single column with zero overflow.
    const narrow = harness.browser.render(76);
    for (const line of narrow) assert.equal(visibleWidth(line), 76);
    const narrowText = narrow.map(stripVTControlCharacters).join("\n");
    assert.doesNotMatch(narrowText, /PLANS \(2\)/);
    assert.match(narrowText, /NOW \(2\)/);

    // Task inspection also hides UUID claims as "claimed".
    harness.setState({ ...baseState, inspectingTask: true, selectedTaskId: 11 });
    const inspected = harness.browser.render(110).map(stripVTControlCharacters).join("\n");
    assert.match(inspected, /#11 Build split view/);
    assert.match(inspected, /claimed/);
    assert.doesNotMatch(inspected, new RegExp(uuid));
    assert.doesNotMatch(inspected, /Enter task/);
  });

test("PlanBrowser handles mouse clicks, wheel scrolling and initial loading skeleton", () => {
  const baseState: PlanningState = {
    panelEnabled: false, panelVisible: false, detailsOpen: true, inspectingTask: false,
    enabled: true, ready: true, capability: "enabled", availability: "ready", loading: false,
    planFilter: "active",
    projects: [
      { id: 1, name: "Alpha", repo_name: "o/a" },
      { id: 2, name: "Beta", repo_name: null },
    ],
    selectedProjectId: 1, selectedPlanId: 1, selectedTaskId: 11,
    plans: [
      { id: 1, title: "Plan One", project_id: 1, status: "active", task_count: 2 },
      { id: 2, title: "Plan Two", project_id: 1, status: "active", task_count: 1 },
    ],
    planTasks: {
      1: {
        tasks: [
          { id: 11, title: "Task Eleven", plan_id: 1, state: "doing", priority: "P1",
            assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
          { id: 12, title: "Task Twelve", plan_id: 1, state: "done", priority: "P2",
            assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
        ],
        activeTasks: [], counts: { done: 1, cancelled: 0, total: 2 },
      },
      2: {
        tasks: [{ id: 21, title: "Task TwentyOne", plan_id: 2, state: "todo", priority: "P2",
          assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false }],
        activeTasks: [], counts: { done: 0, cancelled: 0, total: 1 },
      },
    },
    taskDetail: {
      id: 11, title: "Task Eleven", plan_id: 1, state: "doing", priority: "P1",
      assigned_agent: null, version: 1,
      description: Array.from({ length: 40 }, (_, i) => `Line ${i + 1}`).join("\n"),
      dependency_ids: [], criteria: [],
    },
    stale: false,
  };

  const harness = createBrowserHarness(baseState);
  const lines = harness.browser.render(110).map(stripVTControlCharacters);

  // Click [Active] pill in header row 1 to toggle plan filter.
  const filterCol = lines[1].indexOf("[Active]");
  assert.ok(filterCol > 0);
  const filterResult = harness.browser.handleMouse(makeMouseEvent({ x: filterCol + 1, y: 1 }));
  assert.equal(filterResult?.handled, true);
  assert.ok(harness.calls.includes("togglePlanFilter:all"));

  // Click Plan Two card in left column to switch plans.
  const planTwoRow = lines.findIndex((line) => line.includes("Plan Two"));
  assert.ok(planTwoRow > 0);
  const planTwoCol = lines[planTwoRow].indexOf("Plan Two");
  harness.browser.handleMouse(makeMouseEvent({ x: planTwoCol, y: planTwoRow }));
  assert.ok(harness.calls.includes("selectPlan:2"));

  // Switch back to Plan One, click already-selected task row to inspect, then click [← Back].
  harness.setState(baseState);
  const planOneLines = harness.browser.render(110).map(stripVTControlCharacters);
  const taskRow = planOneLines.findIndex((line) => line.includes("Task Eleven"));
  const taskCol = planOneLines[taskRow].indexOf("Task Eleven");
  harness.browser.handleMouse(makeMouseEvent({ x: taskCol, y: taskRow }));
  assert.ok(harness.calls.includes("inspectTask:11"));

  // Mouse wheel scrolls multi-line task inspection (1/N -> 4/N); [← Back] closes inspection.
  const detailLines = harness.browser.render(110).map(stripVTControlCharacters);
  assert.match(detailLines.join("\n"), /Line 1/);
  assert.match(detailLines.join("\n"), /Esc back · 1\//);
  const wheelResult = harness.browser.handleMouse(makeMouseEvent({
    type: "wheel", button: "none", wheelDelta: 3,
  }));
  assert.equal(wheelResult?.handled, true);
  const scrolledLines = harness.browser.render(110).map(stripVTControlCharacters);
  assert.match(scrolledLines.join("\n"), /Esc back · 4\//);
  const zeroWheel = harness.browser.handleMouse(makeMouseEvent({
    type: "wheel", button: "none", wheelDelta: 0,
  }));
  assert.deepEqual(zeroWheel, { handled: true, render: false });
  const backCol = detailLines[1].indexOf("[← Back]");
  assert.ok(backCol > 0);
  harness.browser.handleMouse(makeMouseEvent({ x: backCol + 1, y: 1 }));
  assert.ok(harness.calls.includes("closeTask"));

  // Mouse wheel over right column steps tasks; over left column cycles plans.
  harness.setState(baseState);
  harness.browser.render(110);
  harness.calls.length = 0;
  harness.browser.handleMouse(makeMouseEvent({
    type: "wheel", button: "none", x: 60, wheelDelta: 1,
  }));
  assert.ok(harness.calls.includes("selectTask:12"));
  harness.browser.handleMouse(makeMouseEvent({
    type: "wheel", button: "none", x: 6, wheelDelta: 1,
  }));
  assert.ok(harness.calls.includes("selectPlan:2"));

  // Initial loading state renders animated spinner and calm skeleton rows.
  harness.setSpinner(SPINNER_FRAMES[4]);
  harness.setState({ ...baseState, loading: true, plans: [], planTasks: {},
    selectedPlanId: undefined, lastRefresh: undefined });
  const skeleton = harness.browser.render(110).map(stripVTControlCharacters).join("\n");
  assert.match(skeleton, /⠼ Loading plans…/);
  assert.match(skeleton, /░░░/);
  // Pressing Escape in list view closes the browser.
  harness.browser.handleInput("\x1b");
  assert.equal(harness.closed, true);
});

test("PlanBrowser avoids poll shift, fits short rows, clips hits, and keeps grouped numbering",
  () => {
    const tasks = [
      { id: 1, title: "Done first", plan_id: 1, state: "done" as const, priority: "P2" as const,
        assigned_agent: null, version: 1, criteria_met: 1, criteria_total: 1, blocked: false },
      { id: 2, title: "Next one", plan_id: 1, state: "todo" as const, priority: "P2" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 0, blocked: false },
      { id: 3, title: "Now top", plan_id: 1, state: "doing" as const, priority: "P1" as const,
        assigned_agent: null, version: 1, criteria_met: 0, criteria_total: 1, blocked: false },
    ];
    const readyState: PlanningState = {
      panelEnabled: false, panelVisible: false, detailsOpen: true, inspectingTask: false,
      enabled: true, ready: true, capability: "enabled", availability: "ready", loading: false,
      planFilter: "active", lastRefresh: 1700000000000,
      projects: [{ id: 1, name: "P", repo_name: "o/p" }],
      selectedProjectId: 1, selectedPlanId: 1, selectedTaskId: 3,
      plans: [{ id: 1, title: "Plan A", project_id: 1, status: "active", task_count: 3 }],
      planTasks: {
        1: { tasks, activeTasks: [tasks[2]], counts: { done: 1, cancelled: 0, total: 3 } },
      },
      stale: false,
    };

    const harness = createBrowserHarness(readyState, 36);
    const idleLines = harness.browser.render(110).map(stripVTControlCharacters);
    assert.equal(idleLines.length, 34);
    assert.match(idleLines.join("\n"), /Plan 1\/1 · Task 1\/3/);
    assert.match(idleLines.join("\n"), /▸ Done \(1 done\) · \[z\] show/);

    // Stepping down updates grouped Task counter monotonically (1/3 -> 2/3 -> 3/3).
    harness.browser.handleInput("j");
    assert.match(harness.browser.render(110).join("\n"), /Task 2\/3/);
    harness.browser.handleInput("j");
    assert.match(harness.browser.render(110).join("\n"), /Task 3\/3/);

    // Background poll (loading: true with lastRefresh set) must not shift row positions.
    harness.setState({ ...readyState, selectedTaskId: 3, loading: true });
    const pollingLines = harness.browser.render(110).map(stripVTControlCharacters);
    assert.equal(pollingLines.length, idleLines.length);
    assert.equal(
      pollingLines.findIndex((line) => line.includes("NOW (1)")),
      idleLines.findIndex((line) => line.includes("NOW (1)")),
    );
    // Empty refresh after initial load must not flash loading skeleton.
    harness.setState({ ...readyState, plans: [], planTasks: {}, selectedPlanId: undefined,
      loading: true });
    const emptyPoll = harness.browser.render(110).map(stripVTControlCharacters).join("\n");
    assert.doesNotMatch(emptyPoll, /░░░/);

    // Short terminal rows (10 and 24) keep footer + bottom border visible and clip hidden hits.
    harness.setState(readyState);
    for (const rows of [10, 24, 36]) {
      harness.setRows(rows);
      const rendered = harness.browser.render(110).map(stripVTControlCharacters);
      assert.equal(rendered.length, Math.min(34, rows - 2));
      assert.match(rendered.at(-1)!, /^└─+┘$/);
      assert.match(rendered.join("\n"), /Enter task/);
    }
    harness.setRows(8);
    harness.browser.render(110);
    harness.calls.length = 0;
    const clippedClick = harness.browser.handleMouse(makeMouseEvent({ x: 50, y: 7 }));
    assert.equal(clippedClick, undefined);
  });

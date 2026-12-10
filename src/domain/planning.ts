export type PlanningCapability = "unknown" | "enabled" | "disabled";
export type PlanStatus = "draft" | "active" | "completed" | "archived";
export type PlanFilter = "active" | "all";
export type TaskState = "todo" | "doing" | "waiting" | "done" | "cancelled";
export type TaskPriority = "P0" | "P1" | "P2" | "P3";
export type TaskSegment = "done" | "doing" | "waiting" | "todo";

export interface PlanningProject {
  id: number;
  name: string;
  repo_name: string | null;
}

export interface PlanningPlanSummary {
  id: number;
  title: string;
  project_id: number;
  status: PlanStatus;
  task_count: number;
  external_ref?: string | null;
}

export interface PlanningPlan extends PlanningPlanSummary {
  goal: string | null;
  context: string | null;
}

export interface PlanningTaskRecord {
  id: number;
  title: string;
  plan_id: number;
  state: TaskState;
  priority: TaskPriority;
  assigned_agent: string | null;
  version: number;
}

export interface PlanningTaskSummary extends PlanningTaskRecord {
  criteria_met: number;
  criteria_total: number;
  blocked: boolean;
}

export interface PlanningCriterion {
  id: number;
  task_id: number;
  description: string;
  met: boolean;
  met_at: string | null;
}

export interface PlanningTask extends PlanningTaskRecord {
  description: string | null;
  criteria: PlanningCriterion[];
  dependency_ids: number[];
}

export interface PlanningCounts { done: number; cancelled: number; total: number }

export interface GroupedTask extends PlanningTaskSummary {
  queued: boolean;
}

export interface TaskGroups {
  now: GroupedTask[];
  next: GroupedTask[];
  done: GroupedTask[];
}

const UUID_PATTERN = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i;
const GITHUB_REF_PATTERN = /^github:[^#\s]+#(\d{1,10})$/i;
const ISSUE_OR_PULL_PATTERN = /\/(?:issues|pull)\/(\d{1,10})(?:[/?#].*)?$/i;
const SEGMENT_ORDER: readonly TaskSegment[] = ["done", "doing", "waiting", "todo"];
const STATUS_RANK: Record<PlanStatus, number> = {
  active: 0,
  draft: 1,
  completed: 2,
  archived: 3,
};

export function shortExternalRef(ref?: string | null): string | undefined {
  const trimmed = ref?.trim();
  if (!trimmed) return undefined;
  const issueMatch = GITHUB_REF_PATTERN.exec(trimmed) ?? ISSUE_OR_PULL_PATTERN.exec(trimmed);
  if (issueMatch) return `#${issueMatch[1]}`;
  return trimmed.length <= 24 ? trimmed : undefined;
}

export function isUuidClaim(agent?: string | null): boolean {
  const trimmed = agent?.trim();
  return trimmed ? UUID_PATTERN.test(trimmed) : false;
}

export function displayClaim(agent?: string | null): string | undefined {
  const trimmed = agent?.trim();
  if (!trimmed) return undefined;
  return isUuidClaim(trimmed) ? "claimed" : trimmed;
}

export function taskCounts(tasks: PlanningTaskSummary[]): PlanningCounts {
  return {
    total: tasks.length,
    done: tasks.filter((task) => task.state === "done").length,
    cancelled: tasks.filter((task) => task.state === "cancelled").length,
  };
}

function countSegments(tasks: PlanningTaskSummary[]): Record<TaskSegment, number> {
  const counts: Record<TaskSegment, number> = { done: 0, doing: 0, waiting: 0, todo: 0 };
  for (const task of tasks) {
    if (task.state !== "cancelled") counts[task.state]++;
  }
  return counts;
}

function scaleSegmentCounts(
  counts: Record<TaskSegment, number>, total: number, maxSegments: number,
): Record<TaskSegment, number> {
  const nonZero = SEGMENT_ORDER.filter((kind) => counts[kind] > 0);
  const guaranteeOne = nonZero.length <= maxSegments;
  const exact: Record<TaskSegment, number> = { done: 0, doing: 0, waiting: 0, todo: 0 };
  const alloc: Record<TaskSegment, number> = { done: 0, doing: 0, waiting: 0, todo: 0 };
  let sum = 0;
  for (const kind of nonZero) {
    exact[kind] = (counts[kind] / total) * maxSegments;
    const base = Math.floor(exact[kind]);
    alloc[kind] = guaranteeOne ? Math.max(1, base) : base;
    sum += alloc[kind];
  }
  while (sum > maxSegments) {
    const minVal = guaranteeOne ? 1 : 0;
    const reducible = nonZero.filter((kind) => alloc[kind] > minVal);
    reducible.sort((a, b) => (exact[a] - alloc[a]) - (exact[b] - alloc[b]));
    alloc[reducible[0]]--;
    sum--;
  }
  while (sum < maxSegments) {
    const expandable = [...nonZero].sort(
      (a, b) => (exact[b] - alloc[b]) - (exact[a] - alloc[a]),
    );
    alloc[expandable[0]]++;
    sum++;
  }
  return alloc;
}

export function taskSegments(
  tasks: PlanningTaskSummary[], fallbackCount = 0, maxSegments = 20,
): TaskSegment[] {
  if (maxSegments <= 0) return [];
  const counts = countSegments(tasks);
  const total = counts.done + counts.doing + counts.waiting + counts.todo;
  if (total === 0) {
    if (tasks.length === 0 && fallbackCount > 0) {
      return Array.from({ length: Math.min(maxSegments, fallbackCount) }, () => "todo");
    }
    return [];
  }
  const alloc = total <= maxSegments ? counts : scaleSegmentCounts(counts, total, maxSegments);
  const segments: TaskSegment[] = [];
  for (const kind of SEGMENT_ORDER) {
    for (let i = 0; i < alloc[kind]; i++) segments.push(kind);
  }
  return segments;
}

export function groupTasks(tasks: PlanningTaskSummary[]): TaskGroups {
  const now: GroupedTask[] = [];
  const next: GroupedTask[] = [];
  const done: GroupedTask[] = [];
  for (const task of tasks) {
    if (task.state === "doing" || task.state === "waiting") {
      now.push({ ...task, queued: false });
    } else if (task.state === "todo") {
      next.push({ ...task, queued: task.blocked });
    } else {
      done.push({ ...task, queued: false });
    }
  }
  now.sort((a, b) => Number(a.state !== "doing") - Number(b.state !== "doing") ||
    a.priority.localeCompare(b.priority) || a.id - b.id);
  next.sort((a, b) => Number(a.blocked) - Number(b.blocked) ||
    a.priority.localeCompare(b.priority) || a.id - b.id);
  done.sort((a, b) => Number(a.state !== "done") - Number(b.state !== "done") || a.id - b.id);
  return { now, next, done };
}

export function groupedTaskOrder(tasks: PlanningTaskSummary[]): GroupedTask[] {
  const groups = groupTasks(tasks);
  return [...groups.now, ...groups.next, ...groups.done];
}

export function activeTasks(tasks: PlanningTaskSummary[]): PlanningTaskSummary[] {
  return tasks.filter((task) => task.state !== "done" && task.state !== "cancelled" &&
    (task.state === "doing" || task.blocked)).sort((a, b) =>
    Number(b.state === "doing") - Number(a.state === "doing") ||
    a.priority.localeCompare(b.priority) || a.id - b.id);
}

export function sortPlans(
  plans: PlanningPlanSummary[], filter: PlanFilter = "active",
): PlanningPlanSummary[] {
  if (filter === "active") {
    return [...plans].sort((a, b) => a.title.localeCompare(b.title) || a.id - b.id);
  }
  return [...plans].sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status] ||
    a.title.localeCompare(b.title) || a.id - b.id);
}

/** Never turn absent or ambiguous repository mapping into a global selection. */
export function mappedProject(projects: PlanningProject[], repoName?: string): number | undefined {
  if (!repoName) return undefined;
  const matches = projects.filter((project) => project.repo_name === repoName);
  return matches.length === 1 ? matches[0].id : undefined;
}

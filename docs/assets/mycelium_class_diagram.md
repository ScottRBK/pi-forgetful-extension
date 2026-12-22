# Mermaid class diagrams

Declared types and signatures; unknown types are `unknown`. Receivers are omitted.
Fields are associations, not lifetime ownership. Calls are static heuristic estimates.
Members and connections within each view are uncapped.
Parallel arrows are summarized.
Cross-diagram relationships are retained in the complete relationship list.

Included: 301 boxes. Calls without in-scope endpoints: 0.

## Test filtering

Mode: exclude.
Saved detector version: 2.
Test paths: `scripts/forgetful-test-server.py`, `test`.
Keep paths: none.
Calls removed by test filtering: 841. Type relationships removed: 201.

- `scripts/forgetful-test-server.py`: 4 source occurrences (test-path).
- `test/async-recall-pi-integration.test.ts`: 16 source occurrences (test-path).
- `test/background-startup-pi.test.ts`: 3 source occurrences (test-path).
- `test/background-ui-pi.test.ts`: 13 source occurrences (test-path).
- `test/capture-backlog-history-pi.test.ts`: 13 source occurrences (test-path).
- `test/capture-batches.test.ts`: 8 source occurrences (test-path).
- `test/capture-cancellation.test.ts`: 8 source occurrences (test-path).
- `test/capture-candidate-envelope.test.ts`: 12 source occurrences (test-path).
- `test/capture-cleanup-pi.test.ts`: 6 source occurrences (test-path).
- `test/capture-context-pi.test.ts`: 2 source occurrences (test-path).
- `test/capture-context.test.ts`: 10 source occurrences (test-path).
- `test/capture-drain-pi.test.ts`: 7 source occurrences (test-path).
- `test/capture-error-diagnostic.test.ts`: 2 source occurrences (test-path).
- `test/capture-execution.test.ts`: 4 source occurrences (test-path).
- `test/capture-field-limits.test.ts`: 2 source occurrences (test-path).
- `test/capture-gate-pi.test.ts`: 3 source occurrences (test-path).
- `test/capture-history-model.test.ts`: 4 source occurrences (test-path).
- `test/capture-history-restart-pi.test.ts`: 7 source occurrences (test-path).
- `test/capture-history.test.ts`: 4 source occurrences (test-path).
- `test/capture-immediate-feedback.test.ts`: 6 source occurrences (test-path).
- `test/capture-integration-validation.test.ts`: 3 source occurrences (test-path).
- `test/capture-link-error-feedback.test.ts`: 7 source occurrences (test-path).
- `test/capture-link-presence.test.ts`: 2 source occurrences (test-path).
- `test/capture-links.test.ts`: 4 source occurrences (test-path).
- `test/capture-maintenance-pi.test.ts`: 3 source occurrences (test-path).
- `test/capture-maintenance.test.ts`: 5 source occurrences (test-path).
- `test/capture-model-permission.test.ts`: 2 source occurrences (test-path).
- `test/capture-overlap-context.test.ts`: 3 source occurrences (test-path).
- `test/capture-overlap-lengths.test.ts`: 7 source occurrences (test-path).
- `test/capture-pause.test.ts`: 2 source occurrences (test-path).
- `test/capture-project-warning-pi.test.ts`: 2 source occurrences (test-path).
- `test/capture-resolution-context.test.ts`: 2 source occurrences (test-path).
- `test/capture-resolution-execution.test.ts`: 3 source occurrences (test-path).
- `test/capture-review-recovery.test.ts`: 12 source occurrences (test-path).
- `test/capture-shutdown-pi.test.ts`: 3 source occurrences (test-path).
- `test/capture-source-conflict-pi.test.ts`: 5 source occurrences (test-path).
- `test/capture-source-feedback.test.ts`: 2 source occurrences (test-path).
- `test/capture-structured-arguments.test.ts`: 18 source occurrences (test-path).
- `test/capture-trust-pi.test.ts`: 3 source occurrences (test-path).
- `test/capture-validation-changes.test.ts`: 118 source occurrences (test-path).
- `test/capture.test.ts`: 43 source occurrences (test-path).
- `test/config.test.ts`: 2 source occurrences (test-path).
- `test/conflict-handoff-pi.test.ts`: 5 source occurrences (test-path).
- `test/extension-surface-pi.test.ts`: 2 source occurrences (test-path).
- `test/extension.test.ts`: 58 source occurrences (test-path).
- `test/fixtures/background-ui-provider.ts`: 2 source occurrences (test-path).
- `test/fixtures/live-context-provider.ts`: 9 source occurrences (test-path).
- `test/fixtures/memory-quality.ts`: 13 source occurrences (test-path).
- `test/fixtures/planning-adapter-off.ts`: 2 source occurrences (test-path).
- `test/fixtures/planning-adapter-short.ts`: 2 source occurrences (test-path).
- `test/fixtures/planning-adapter.ts`: 5 source occurrences (test-path).
- `test/fixtures/planning-mount-probe.ts`: 2 source occurrences (test-path).
- `test/fixtures/planning-ui-driver.ts`: 2 source occurrences (test-path).
- `test/fixtures/planning-view.ts`: 3 source occurrences (test-path).
- `test/foreground-drain-pi.test.ts`: 2 source occurrences (test-path).
- `test/forgetful-integration.test.ts`: 3 source occurrences (test-path).
- `test/full-conversation-pi.test.ts`: 2 source occurrences (test-path).
- `test/http-validation.test.ts`: 2 source occurrences (test-path).
- `test/http.test.ts`: 5 source occurrences (test-path).
- `test/knowledge-capture.test.ts`: 21 source occurrences (test-path).
- `test/knowledge-execution.test.ts`: 4 source occurrences (test-path).
- `test/knowledge-exploration-errors.test.ts`: 6 source occurrences (test-path).
- `test/knowledge-tool-execution.test.ts`: 4 source occurrences (test-path).
- `test/knowledge-tools.test.ts`: 12 source occurrences (test-path).
- `test/live-capture-context-efficiency.test.ts`: 13 source occurrences (test-path).
- `test/live-capture-maintenance.test.ts`: 2 source occurrences (test-path).
- `test/live-capture-submission.test.ts`: 18 source occurrences (test-path).
- `test/live-connected-memory-quality.test.ts`: 2 source occurrences (test-path).
- `test/live-context-quality.test.ts`: 16 source occurrences (test-path).
- `test/live-memory-quality.test.ts`: 9 source occurrences (test-path).
- `test/live-recall-submission.test.ts`: 17 source occurrences (test-path).
- `test/log-helpers.ts`: 3 source occurrences (test-path).
- `test/logging.test.ts`: 3 source occurrences (test-path).
- `test/model-budget.test.ts`: 5 source occurrences (test-path).
- `test/model-context.test.ts`: 27 source occurrences (test-path).
- `test/model-read-tools.test.ts`: 8 source occurrences (test-path).
- `test/model.test.ts`: 8 source occurrences (test-path).
- `test/pi-integration.test.ts`: 9 source occurrences (test-path).
- `test/pi-tool-session.ts`: 6 source occurrences (test-path).
- `test/planning-api.test.ts`: 3 source occurrences (test-path).
- `test/planning-integration.test.ts`: 3 source occurrences (test-path).
- `test/planning-pi.test.ts`: 3 source occurrences (test-path).
- `test/planning-settings.test.ts`: 2 source occurrences (test-path).
- `test/planning-terminal.test.ts`: 4 source occurrences (test-path).
- `test/planning-view.test.ts`: 5 source occurrences (test-path).
- `test/planning.test.ts`: 12 source occurrences (test-path).
- `test/provider-context.ts`: 4 source occurrences (test-path).
- `test/queue-history-refresh.test.ts`: 4 source occurrences (test-path).
- `test/queue-summary-paths.test.ts`: 9 source occurrences (test-path).
- `test/queue.test.ts`: 5 source occurrences (test-path).
- `test/real-forgetful.ts`: 2 source occurrences (test-path).
- `test/recall-concurrency-pi.test.ts`: 4 source occurrences (test-path).
- `test/recall-concurrency.test.ts`: 6 source occurrences (test-path).
- `test/recall-enrichment-errors.test.ts`: 4 source occurrences (test-path).
- `test/recall-persistence-native-pi.test.ts`: 21 source occurrences (test-path).
- `test/recall-persistence-pi.test.ts`: 21 source occurrences (test-path).
- `test/recall-plan.test.ts`: 3 source occurrences (test-path).
- `test/recall.test.ts`: 35 source occurrences (test-path).
- `test/repository-validation.test.ts`: 2 source occurrences (test-path).
- `test/server-owned-validation.test.ts`: 2 source occurrences (test-path).
- `test/setup-pi.test.ts`: 2 source occurrences (test-path).
- `test/snapshot.test.ts`: 3 source occurrences (test-path).
- `test/source-inspection.test.ts`: 3 source occurrences (test-path).
- `test/validation-links.test.ts`: 18 source occurrences (test-path).
- `test/validation-recall.test.ts`: 11 source occurrences (test-path).
- `test/validation-resource-identity.test.ts`: 2 source occurrences (test-path).
- `test/validation-writer.test.ts`: 4 source occurrences (test-path).

## Diagram 1

```mermaid
classDiagram
    direction TB
    class c0000["index.ts"] {
        <<module>>
        defaultExtension(pi: ExtensionAPI) unknown
    }
    class c0003["ActivityLoader"] {
        <<class>>
        -started: unknown
        -elapsedTimer: ReturnType~typeof setInterval~
        constructor(tui: TUI, spinnerColor: Type1, messageColor: Type1, label: string) unknown
        -label: string
        setLabel(label: string) void
        -refresh() void
        dispose() void
    }
    class c0004["ForgetfulActivity"] {
        <<class>>
        -stages: unknown
        -loader: ActivityLoader
        -closed: unknown
        -idleNotice: string
        constructor(ctx: ExtensionContext) unknown
        -ctx: ExtensionContext
        set(key: string, label: string) void
        notice(message: string) void
        -refresh() void
        close() void
    }
    class c0005["ApiPlanningReader"] {
        <<class>>
        -transport: ForgetfulHttpTransport
        constructor(options: Type2) unknown
        -options: Type2
        sanitize(text: string) string
        -clean(value: T) T
        -read(action: Type3, missing: Type4) Promise~PlanningResult~T~~
        capabilities(signal: AbortSignal) Type5
        -parseProjectsPage(payload: unknown, expectedOffset: number) Type6
        projects(signal: AbortSignal) Type7
        plans(projectId: number, signal: AbortSignal, filter: PlanFilter) Type8
        tasks(planId: number, signal: AbortSignal) Type9
        plan(Signature1)
        task(Signature2)
    }
    class c0006["src/adapters/forgetful/planning.ts"] {
        <<module>>
        object(value: unknown, field: string) Type10
        invalid(field: string, expected: string) never
        integer(value: unknown, field: string, min: unknown) number
        string(value: unknown, field: string) string
        nullableString(value: unknown, field: string) Type11
        optionalExternalRef(data: Type10) Type12
        boolean(value: unknown, field: string) boolean
        choice(value: unknown, field: string, values: readonly T[]) T
        parent(value: unknown, field: string, expected: number) number
        list(payload: unknown, key: string, parse: Type13) T[]
        taskRecord(data: Type10, planId: number) PlanningTaskRecord
    }
    class c0007["LocalPlanningPreferences"] {
        <<class>>
        constructor(path: string) unknown
        -path: string
        read() Promise~boolean~
        write(enabled: boolean) Promise~void~
    }
    class c0008["BrowserListInput"] {
        <<interface>>
        state: PlanningState
        width: number
        inner: number
        topRows: number
        bodyRows: number
        doneExpanded: boolean
        expandNext: boolean
        ctx: RenderContext
    }
    class c0009["BrowserListOutput"] {
        <<interface>>
        body: string[]
        hits: HitRegion[]
        doneExpanded: boolean
        leftColEnd: number
    }
    class c0010["HeaderPills"] {
        <<interface>>
        right: string
        spinOffset: number
        backWidth: number
        pillWidth: number
    }
    class c0011["HitRegion"] {
        <<interface>>
        row: number
        colStart: number
        colEnd: number
        action: MouseAction
    }
    class c0012["MouseAction"] {
        <<type_alias>>
        alias: Type14
        type: Type15
        type: Type16
        type: Type17
        projectId: number
        type: Type18
        planId: number
        type: Type19
        taskId: number
        type: Type20
        type: Type21
        type: Type22
    }
    class c0013["RenderContext"] {
        <<interface>>
        theme: Theme
        text: TextSanitizer
        spinner: string
    }
    class c0014["RenderedRow"] {
        <<interface>>
        text: string
        taskId: number
        action: MouseAction
    }
    class c0015["TextSanitizer"] {
        <<type_alias>>
        alias: Type23
    }
    class c0016["src/adapters/pi/planning-render.ts"] {
        <<module>>
        timestamp(value: number) string
        plural(count: number, noun: string) string
        taskLabel(task: PlanningTaskSummary, text: TextSanitizer) string
        availability(state: PlanningState) string
        hasInitialData(state: PlanningState) boolean
        headerAvailability(state: PlanningState) string
        countsSummary(state: PlanningState, id: number) string
        padToWidth(line: string, width: number) string
        box(lines: string[], width: number, theme: Theme) string[]
        renderProgressBar(segments: TaskSegment[], theme: Theme) string
        joinLeftRight(left: string, right: string, width: number) Type24
        spinnerMessage(message: string, ctx: RenderContext) string
        emptyTaskList(Signature3)
        panelPlanTitle(Signature4)
        panelPlan(Signature5)
        renderCompactPanel(state: PlanningState, width: number, ctx: RenderContext) string[]
        buildHeaderPills(Signature6)
        buildHeaderHits(input: Type26) HitRegion[]
        appendHeaderDiagnostics(lines: string[], state: PlanningState, ctx: RenderContext) void
        renderBrowserHeader(input: Type28) Type27
        renderLoadingSkeleton(inner: number, ctx: RenderContext) string[]
        wrapMultiline(Signature7)
        formatDependencyLines(Signature8)
        formatCriteriaLines(criteria: Type30, ctx: RenderContext) string[]
        renderTaskDetailLines(state: PlanningState, width: number, ctx: RenderContext) string[]
        renderPlanDetailLines(state: PlanningState, width: number, ctx: RenderContext) string[]
        renderPickerView(input: Type32) Type31
        resolveDoneExpanded(input: Type33) boolean
        taskStatusBadge(task: GroupedTask, ctx: RenderContext) string
        taskRightMeta(task: GroupedTask, ctx: RenderContext) string
        styleTaskTitle(Signature9)
        renderTaskRow(Signature10)
        doneSummaryLabel(doneTasks: GroupedTask[]) string
        appendNextSection(input: Type34) void
        appendDoneSection(input: Type35) void
        buildTaskSectionRows(input: Type37) Type36
        windowTaskRows(rows: RenderedRow[], selectedTaskId: Type38, room: number) RenderedRow[]
        planCardStatusText(group: Type25, taskCount: number, ctx: RenderContext) string
        renderPlanCard(Signature11)
        renderLeftPlanColumn(input: Type40) RenderedRow[]
        renderPlanHeaderLines(input: Type41) string[]
        shouldShowInitialSkeleton(state: PlanningState) boolean
        renderWideListBody(input: BrowserListInput) BrowserListOutput
        renderNarrowListBody(input: BrowserListInput) BrowserListOutput
    }
    class c0017["BrowserView"] {
        <<interface>>
        body: string[]
        footer: string
    }
    class c0018["PiPlanningView"] {
        <<class>>
        -ctx: ExtensionContext
        -tui: TUI
        -panel: OverlayHandle
        -panelComponent: Component
        -unsubscribe: Type42
        -promptActive: unknown
        -browserOpen: unknown
        -browser: Promise~void~
        -finishBrowser: Type42
        -disposed: unknown
        -visibility: boolean
        -host: Component
        -measuring: unknown
        -spinnerIndex: unknown
        -spinnerTimer: ReturnType~typeof setInterval~
        -spinnerTick: unknown
        constructor(controller: PlanningWorkflow) unknown
        -controller: PlanningWorkflow
        mount(ctx: ExtensionContext) void
        -currentSpinner() string
        -syncSpinner() void
        -stopSpinner() void
        -mountHost() void
        -releaseHost() void
        -run(work: Promise~void~) void
        -hasPanelSpace() boolean
        -syncVisibility() void
        -syncPanel() void
        -sync() void
        setPromptActive(active: boolean) void
        command(action: string) Promise~void~
        toggle() Promise~void~
        open() Promise~void~
        -close() void
        status() string
        -display(state: PlanningState) string
        dispose() void
    }
    class c0019["PlanBrowser"] {
        <<class>>
        -picker: unknown
        -projectId: number
        -planText: unknown
        -doneExpanded: boolean
        -expandNext: unknown
        -scroll: unknown
        -scrollToEnd: unknown
        -maxScroll: unknown
        -pageSize: unknown
        -identity: unknown
        -hitRegions: HitRegion[]
        -lastLeftColEnd: number
        -tui: TUI
        -theme: Theme
        -controller: PlanningWorkflow
        -close: Type42
        -run: Type43
        -getSpinner: Type44
        constructor(options: PlanBrowserOptions) unknown
        invalidate() void
        handleInput(data: string) void
        handleMouse(event: TuiMouseEvent) Type45
        -handleWheel(event: TuiMouseEvent, state: PlanningState) TuiMouseEventResult
        -applyMouseAction(action: MouseAction, state: PlanningState) void
        -selectOrInspectTask(taskId: number, state: PlanningState) void
        -handleEscape(state: PlanningState) void
        -togglePicker(state: PlanningState) void
        -resetPlanLocalToggles() void
        -stepProject(step: number, state: PlanningState) void
        -pickerInput(data: string, state: PlanningState) void
        -scrollInput(data: string) void
        -stepTask(step: number, state: PlanningState) void
        -lastVisibleOpenTask(groups: TaskGroups) Type46
        -toggleDone(state: PlanningState) void
        -cyclePlan(step: number, state: PlanningState) void
        -horizontalStep(data: string) number
        -listInput(data: string, state: PlanningState) void
        render(width: number) string[]
        -textView(Signature12)
        -listView(Signature13)
    }
    class c0020["PlanBrowserOptions"] {
        <<interface>>
        tui: TUI
        theme: Theme
        controller: PlanningWorkflow
        close: Type42
        run: Type43
        getSpinner: Type44
    }
    class c0021["src/adapters/pi/planning.ts"] {
        <<module>>
        text(value: Type29) string
        verticalStep(data: string) number
        renderPlanningPanel(Signature14)
    }
    class c0022["Overview"] {
        <<interface>>
        plans: PlanningPlanSummary[]
        planTasks: Type47
        selectedPlanId: Type38
        selectedTaskId: Type38
        inspectingTask: boolean
        planDetail: Type48
        taskDetail: Type49
        detailError: Type50
    }
    class c0023["PlanDetailsInput"] {
        <<interface>>
        overview: Overview
        planId: number
        tasks: PlanningTaskSummary[]
        planResult: PlanningResult~PlanningPlan~
        signal: AbortSignal
        filter: PlanFilter
    }
    class c0024["PlanningController"] {
        <<class>>
        -current: PlanningState
        -listeners: unknown
        -pending: AbortController
        -active: Type51
        -generation: unknown
        -disposed: unknown
        -capabilityChecked: unknown
        -retryBlocked: unknown
        -failures: unknown
        -browserProjectId: number
        -cancelTimer: Type42
        -preferenceWrite: Promise~void~
        constructor(options: PlanningControllerOptions) unknown
        -options: PlanningControllerOptions
        state() PlanningState
        subscribe(listener: Type52) Type42
        -publish(update: Partial~PlanningState~) void
        -visible() boolean
        -invalidate() void
        openDetails() Promise~void~
        closeDetails() Promise~void~
        setPanel(enabled: boolean) Promise~void~
        togglePanel() Promise~void~
        -changePanel(value: Type53) Promise~void~
        setPanelVisible(visible: boolean) Promise~void~
        setConnection(input: Type54) Promise~void~
        selectProject(id: number) Promise~void~
        selectPlan(id: number) Promise~void~
        -filterUpdateForActive() Partial~PlanningState~
        setPlanFilter(filter: PlanFilter) Promise~void~
        togglePlanFilter() Promise~void~
        selectTask(id: number) Promise~void~
        inspectTask() Promise~void~
        closeTask() Promise~void~
        -accept(result: PlanningResult~T~, signal: AbortSignal) T
        -partial(result: PlanningResult~T~, signal: AbortSignal) PlanningResult~T~
        refresh() Promise~void~
        -startRefresh(recheck: boolean, userInitiated: unknown) Promise~void~
        -readOverview(recheck: boolean, generation: number) Promise~void~
        -readCapability(recheck: boolean, signal: AbortSignal) Promise~boolean~
        -readProject(signal: AbortSignal) Type55
        -effectiveFilter() PlanFilter
        -mergePlanTasks(plans: PlanningPlanSummary[], fetched: Type47) Type47
        -buildOverview(Signature15)
        -readPlans(projectId: number, signal: AbortSignal) Promise~void~
        -buildPlanTasksEntry(Signature16)
        -readPlanTasks(plans: PlanningPlanSummary[], signal: AbortSignal) Type56
        -applyDetails(input: PlanDetailsInput) Promise~void~
        -readTaskDetail(overview: Overview, signal: AbortSignal) Promise~void~
        -publishFailure(error: unknown) void
        -settle() void
        dispose() void
    }
    class c0025["PlanningControllerOptions"] {
        <<interface>>
        reader: PlanningReader
        preferences: PlanningPreferences
        clock: PlanningClock
        repoName: string
        enabled: boolean
        ready: boolean
        initialPreference: boolean
    }
    class c0026["PlanningReadFailure"] {
        <<class>>
        constructor(failure: PlanningError) unknown
        failure: PlanningError
    }
    class c0027["src/application/planning.ts"] {
        <<module>>
        throwIfCancelled(signal: AbortSignal) void
        connectionAvailability(enabled: boolean, ready: boolean) Type57
        failureAvailability(kind: Type58) Type57
        noPlanData() Partial~PlanningState~
        removePlan(overview: Overview, planId: number) void
        healthyPlanTasks(planTasks: Type47) Type47
        defaultTaskId(tasks: PlanningTaskSummary[]) Type38
        selectTaskId(tasks: PlanningTaskSummary[], currentId: Type38) Type38
    }
    class c0028["PlanningClock"] {
        <<interface>>
        +now() number
        +schedule(callback: Type42, delayMs: number) Type42
    }
    class c0029["PlanningError"] {
        <<interface>>
        kind: Type59
        message: string
        status: number
        responseBody: string
    }
    class c0030["PlanningPlanTasks"] {
        <<interface>>
        tasks: PlanningTaskSummary[]
        activeTasks: PlanningTaskSummary[]
        counts: PlanningCounts
        error: PlanningError
        lastRefresh: number
    }
    class c0031["PlanningPreferences"] {
        <<interface>>
        +read() Promise~boolean~
        +write(enabled: boolean) Promise~void~
    }
    class c0032["PlanningReader"] {
        <<interface>>
        +capabilities(signal: AbortSignal) Type5
        +projects(signal: AbortSignal) Type7
        +plans(projectId: number, signal: AbortSignal, filter: PlanFilter) Type8
        +plan(Signature17)
        +task(Signature18)
        +tasks(planId: number, signal: AbortSignal) Type9
    }
    class c0033["PlanningResult"] {
        <<type_alias>>
        alias: Type60
        error: PlanningError
        ok: true
        ok: false
        value: T
    }
    class c0034["PlanningState"] {
        <<interface>>
        panelEnabled: boolean
        panelVisible: boolean
        detailsOpen: boolean
        inspectingTask: boolean
        enabled: boolean
        ready: boolean
        capability: PlanningCapability
        availability: Type61
        loading: boolean
        error: PlanningError
        projects: PlanningProject[]
        selectedProjectId: number
        mappedProjectId: number
        selectedPlanId: number
        selectedTaskId: number
        planFilter: PlanFilter
        plans: PlanningPlanSummary[]
        planTasks: Type62
        planDetail: PlanningPlan
        taskDetail: PlanningTask
        detailError: PlanningError
        lastRefresh: number
        stale: boolean
    }
    class c0035["PlanningWorkflow"] {
        <<interface>>
        state: PlanningState
        +subscribe(listener: Type52) Type42
        +openDetails() Promise~void~
        +closeDetails() Promise~void~
        +setPanel(enabled: boolean) Promise~void~
        +togglePanel() Promise~void~
        +setPanelVisible(visible: boolean) Promise~void~
        +selectProject(id: number) Promise~void~
        +selectPlan(id: number) Promise~void~
        +selectTask(id: number) Promise~void~
        +setPlanFilter(filter: PlanFilter) Promise~void~
        +togglePlanFilter() Promise~void~
        +inspectTask() Promise~void~
        +closeTask() Promise~void~
        +refresh() Promise~void~
        +setConnection(input: Type54) Promise~void~
        +dispose() void
    }
    class c0036["PlanningRuntime"] {
        <<type_alias>>
        alias: ReturnType~typeof createPlanningRuntime~
    }
    class c0037["src/bootstrap/planning.ts"] {
        <<module>>
        createPlanningRuntime(Signature19)
    }
    class c0038["CaptureCorrectionCycle"] {
        <<interface>>
        cycle: number
        attempts: number
        phase: Type64
        failureKind: Type65
        failure: unknown
    }
    class c0039["CaptureSelectionError"] {
        <<class>>
    }
    class c0040["src/capture-feedback.ts"] {
        <<module>>
        correctableCaptureError(error: unknown) boolean
        initialCorrectionCycle() CaptureCorrectionCycle
        captureFailureReport(failure: unknown) Type66
    }
    class c0041["src/capture-limits.ts"] {
        <<module>>
        fieldLimitGuidance(limits: Type67) string
        exampleLengths(content: number) Type68
        mergeFitRule(limits: Type67) string
        composeFitRule(limits: Type67) string
        candidateFitRule(limits: Type67) string
        withContentLength(record: T) Type69
    }
    class c0042["CaptureLinkReview"] {
        <<interface>>
        status: Type70
        memory: Memory
        memories: Memory[]
        automaticIds: number[]
        unreviewed: Type71
        decisions: LinkDecision[]
        verifiedIds: number[]
        reason: string
        previous: PreviousConnections
        resources: Type72
        preservation: PreservationDecision
        preservationVerified: boolean
        executionResults: ConnectionResult[]
        previousResults: ConnectionResult[]
        failures: Type73
    }
    class c0043["ConnectionResult"] {
        <<interface>>
        operation: Type74
        targetId: number
        status: Type75
        error: string
        httpStatus: number
    }
    class c0044["LinkDecision"] {
        <<interface>>
        memoryId: number
        action: Type76
        reason: string
    }
    class c0045["PreservationDecision"] {
        <<interface>>
        status: Type77
        documentIds: number[]
        codeArtifactIds: number[]
        entityIds: number[]
        reason: string
    }
    class c0046["PreviousConnections"] {
        <<interface>>
        memory: Memory
        documents: Document[]
        codeArtifacts: CodeArtifact[]
        entities: Entity[]
        entityIds: number[]
        complete: boolean
    }
    class c0047["src/capture-links.ts"] {
        <<module>>
        wantsEdge(decision: LinkDecision) boolean
        exclusiveMemory(memory: Memory, destination: number) boolean
        readSelectedMemory(client: ForgetfulClient, id: number, unreviewed: Type79) Type78
        prepareLinkReview(Signature20)
        validateLinkDecisions(Signature21)
        validateLinkReviews(value: unknown, inputs: Type83) Type82
        operationError(error: unknown) string
        authorizedMemory(Signature22)
        executeConnection(Signature23)
        applyLinkReview(Signature24)
        finishLinkExecution(initial: CaptureLinkReview, save: Type86) Promise~CaptureLinkReview~
        readAttachmentRecords(Signature25)
        preparePreviousConnections(Signature26)
        preserveConnections(Signature27)
    }
    class c0048["MergeAccess"] {
        <<interface>>
        destination: number
        scope: Scope
        beforeRead: Type87
    }
    class c0049["MergeConnections"] {
        <<interface>>
        memoryIds: number[]
        entityIds: number[]
        documentIds: number[]
        codeArtifactIds: number[]
        fileIds: number[]
        receipts: Type89
    }
    class c0050["MergeExecution"] {
        <<interface>>
        save: Type87
        assertCanWrite: Type42
    }
    class c0051["MergeWriteUncertain"] {
        <<class>>
    }
    class c0052["src/capture-merge.ts"] {
        <<module>>
        union(...lists: Type90) number[]
        collectMergeConnections(Signature28)
        requireResourceScope(Signature29)
        checkMergeEntity(client: ForgetfulClient, id: number, access: MergeAccess) Promise~void~
        checkMergeAttachments(Signature30)
        preflightMergeConnections(Signature31)
        preserveMergeConnections(Signature32)
    }
    class c0053["CandidateExtraction"] {
        <<interface>>
        candidates: CaptureCandidate[]
        skipped: Type93
    }
    class c0054["CandidateValidation"] {
        <<type_alias>>
        alias: Type94
        valid: true
        value: T
        reason: string
        valid: false
    }
    class c0055["CaptureAction"] {
        <<type_alias>>
        alias: Type95
    }
    class c0056["CaptureActivityPhase"] {
        <<type_alias>>
        alias: Type96
    }
    class c0057["CaptureAdvanceInput"] {
        <<interface>>
        sessionId: string
        branchId: string
        entryIds: string[]
        finalEntryId: string
        snapshotId: string
    }
    class c0058["CaptureBatchInput"] {
        <<interface>>
        candidate: CaptureCandidate
        destinationProjectId: number
        overlaps: Memory[]
        neighborhood: CaptureNeighborhood
    }
    class c0059["CaptureBranch"] {
        <<interface>>
        sessionId: string
        branchId: string
    }
    class c0060["CaptureCandidate"] {
        <<interface>>
        kind: Type97
        searchDescription: string
        id: string
        title: string
        content: string
        context: string
        keywords: string[]
        tags: string[]
        importance: number
        sourceEntryIds: string[]
        evidenceType: Type98
        destinationProjectId: number
        destinationProjectName: string
        destinationRationale: string
        sourceFiles: string[]
        sourceRepo: string
        sourceUrl: string
        encodingVersion: string
        entities: CaptureEntityResource[]
        documents: CaptureDocumentResource[]
        codeArtifacts: CaptureCodeArtifactResource[]
        relationships: CaptureRelationshipResource[]
    }
    class c0061["CaptureCheckpointOptions"] {
        <<interface>>
        sessionId: string
        branchId: string
        excludeBranches: CaptureBranch[]
    }
    class c0062["CaptureCheckpointResult"] {
        <<interface>>
        processed: number
        processedJobIds: string[]
        discardedJobs: Type99
        paused: boolean
        errors: string[]
        deferredBranches: CaptureBranch[]
        continuation: Type100
    }
    class c0063["CaptureCodeArtifactResource"] {
        <<interface>>
        sourceEntryIds: string[]
    }
    class c0064["CaptureDecision"] {
        <<interface>>
        action: CaptureAction
        reason: string
        conflictingMemoryId: number
        conflictingMemoryIds: number[]
        memoryId: number
        oldClaim: string
        newClaim: string
        sourceEntryIds: string[]
        partial: boolean
        equivalentCandidateId: string
        relationshipKeys: string[]
        reuse: CaptureResourceReuse
        enrich: boolean
        entityMemoryKeys: string[]
    }
    class c0065["CaptureDiagnosticCandidate"] {
        <<interface>>
        id: string
        sourceEntryIds: string[]
        title: string
        content: string
        stage: string
        action: CaptureAction
        destinationProjectId: number
        reason: string
        memoryId: number
        replacementId: number
        retiredCount: number
        conflictId: string
        linkReview: Type101
    }
    class c0066["CaptureDiagnosticConflict"] {
        <<interface>>
        id: string
        status: Type102
        candidateId: string
        destinationProjectId: number
        sourceEntryIds: string[]
        oldMemoryIds: number[]
        reason: string
        replacementId: number
    }
    class c0067["CaptureDiagnosticJob"] {
        <<interface>>
        id: string
        status: QueueJobStatus
        attempts: number
        callCount: number
        sessionId: string
        branchId: string
        candidates: CaptureDiagnosticCandidate[]
        submissionRejections: string[]
        lastError: string
    }
    class c0068["CaptureDiagnostics"] {
        <<interface>>
        jobs: CaptureDiagnosticJob[]
        conflicts: CaptureDiagnosticConflict[]
    }
    class c0069["CaptureDocumentResource"] {
        <<interface>>
        sourceEntryIds: string[]
    }
    class c0070["CaptureEnqueueResult"] {
        <<interface>>
        queued: boolean
        jobId: string
        reason: string
    }
    class c0071["CaptureEntityResource"] {
        <<interface>>
        sourceEntryIds: string[]
    }
    class c0072["CaptureMergePlan"] {
        <<interface>>
        candidate: CaptureCandidate
        memories: Memory[]
        connections: MergeConnections
    }
    class c0073["CaptureNeighborhood"] {
        <<interface>>
        entities: Entity[]
        documents: Document[]
        codeArtifacts: CodeArtifact[]
        relationships: EntityRelationship[]
        truncated: boolean
    }
    class c0074["CaptureOperation"] {
        <<interface>>
        jobId: string
        conflictId: string
        uncertainWrite: CaptureUncertainWrite
        supersession: SupersessionReceipt
        modelFailure: Type103
    }
    class c0075["CapturePause"] {
        <<class>>
        constructor(reason: string) unknown
    }
    class c0076["CapturePendingConflict"] {
        <<interface>>
        verifiedOrigin: Type104
    }
    class c0077["CaptureProgress"] {
        <<class>>
    }
    class c0078["CaptureRelationshipResource"] {
        <<interface>>
        sourceEntryIds: string[]
    }
    class c0079["CaptureResolveResult"] {
        <<interface>>
        status: Type105
        conflict: PendingConflict
    }
    class c0080["CaptureResourceKind"] {
        <<type_alias>>
        alias: Type106
    }
    class c0081["CaptureResourceReuse"] {
        <<interface>>
        entities: CaptureResourceReuseItem[]
        documents: CaptureResourceReuseItem[]
        codeArtifacts: CaptureResourceReuseItem[]
        relationships: CaptureResourceReuseItem[]
    }
    class c0082["CaptureResourceReuseItem"] {
        <<interface>>
        key: string
        id: number
        candidateId: string
        resourceKey: string
    }
    class c0083["CaptureService"] {
        <<class>>
        -queue: DurableQueueStore
        -client: ForgetfulClient
        -readSavedMemory: Type107
        -model: MemoryModelClient
        -identity: QueueIdentity
        -sessionId: string
        -branchId: string
        -policy: string
        -isEnabled: Type108
        -getMode: Type109
        -canWriteNow: Type53
        -canReadNow: Type53
        -maxModelCalls: number
        -maxJobsPerCheckpoint: number
        -now: Type110
        -knowledgeWriter: KnowledgeWriter
        -logger: DiagnosticLogger
        -passes: unknown
        -stopped: unknown
        -cancellation: unknown
        -interruptedModelJobs: unknown
        -operations: unknown
        -onActivity: Type111
        -activities: unknown
        -activityPhase: CaptureActivityPhase
        constructor(options: CaptureServiceOptions) unknown
        -readSignal(signal: AbortSignal) AbortSignal
        -activity(phase: CaptureActivityPhase, operation: Type3) Promise~T~
        -publishActivity() void
        -read(operation: Type112, signal: AbortSignal, phase: Type113) Promise~T~
        -mutate(operation: Type112, signal: AbortSignal) Promise~T~
        -cancellableClient(client: ForgetfulClient) ForgetfulClient
        -cancellableKnowledge(client: KnowledgeClient) KnowledgeClient
        -correlation(job: QueueJob, candidateId: string) unknown
        -emit(level: Type114, event: string, data: Type10) void
        -enabled(mode: CaptureMode) Promise~boolean~
        -ensureModelCallAllowed(job: QueueJob) Promise~void~
        -assertModelCallAllowedNow() void
        -assertWriteAllowedNow() void
        -ensureWriteAllowed(jobMode: CaptureMode) Promise~void~
        -policyFor(Signature33)
        -fieldLimits() Type116
        enqueue(snapshot: CaptureSnapshot) Promise~CaptureEnqueueResult~
        -enqueueSnapshot(snapshot: CaptureSnapshot) Promise~CaptureEnqueueResult~
        -resolveDestination(candidate: CaptureCandidate, context: WorkContext) Type55
        -addConflict(Signature34)
        -checkpointOutcome(Signature35)
        -destinationProjects(Signature36)
        -validateDecisionEnrichment(decision: CaptureDecision, candidateId: string) void
        -validateDecisionTargets(decision: CaptureDecision) void
        -validateMaintenanceAction(decision: CaptureDecision, candidate: CaptureCandidate) void
        -validateDecisionReuse(Signature37)
        -validateDecision(Signature38)
        -createMemory(Signature39)
        -isResourceInDestination(Signature40)
        -verifySiblingResourceScope(Signature41)
        -preflightReuseSelections(Signature42)
        -verifyEnrichmentTargetScope(Signature43)
        -writeKnowledge(Signature44)
        -supersessionAlreadyApplied(Signature45)
        -applySupersession(Signature46)
        -recordSupersession(receipt: SupersessionReceipt) Promise~void~
        -finishSupersession(Signature47)
        -processReplacementCheckpoint(Signature48)
        -processKnowledgeCheckpoint(Signature49)
        -prepareDestination(job: QueueJob, candidate: CaptureCandidate) Type121
        -loadOverlaps(Signature50)
        -neighborhoodEntity(job: QueueJob, id: number, destination: number) Type124
        -neighborhoodMatches(job: QueueJob, input: unknown) Type125
        -neighborhoodEntities(Signature51)
        -neighborhoodRelationships(job: QueueJob, entities: Entity[]) Type127
        -existingNeighborhood(Signature52)
        -prepareOverlapBatch(job: QueueJob, candidates: CaptureCandidate[]) Type128
        -decideOverlapBatch(job: QueueJob, candidates: CaptureCandidate[]) Promise~QueueJob~
        -decideOverlap(Signature53)
        -recordEscalation(Signature54)
        -supersedeCandidate(Signature55)
        -readMaintenanceTargets(Signature56)
        -confirmedRetirement(id: number) boolean
        -preflightRetirement(Signature57)
        -composeMerge(Signature58)
        -verifyRequestedMerge(Signature59)
        -finishMerge(Signature60)
        -mergeCandidate(Signature61)
        -retireCandidate(Signature62)
        -equivalentMemory(Signature63)
        -skipCandidate(Signature64)
        -applyDecision(Signature65)
        -processCandidate(Signature66)
        -evidenceReadTool(job: QueueJob) ModelReadTool
        -sourceInspectionTool(job: QueueJob) ModelReadTool
        -loadCandidates(job: QueueJob) Type131
        -buildCorrectionParameters(candidate: CaptureCandidate, outcome: Type10) unknown
        -resolveCorrectionCandidate(submitted: Type133, allowMaintenance: boolean) Type132
        -parseCorrectionSubmission(value: unknown, context: Type135) Type134
        -correctionDraftCandidate(Signature67)
        -savedCorrectedCandidate(Signature68)
        -reviewExecutionFailure(job: QueueJob, candidate: CaptureCandidate) Promise~QueueJob~
        -correctedCaptureOutcome(Signature69)
        -isModelFailure(error: unknown) boolean
        -saveCorrectableFailure(Signature70)
        -recordCandidateFailure(Signature71)
        -candidateUncertainty(outcome: Type123, error: unknown) Type138
        -connectionUncertainty(outcome: Type123) Type138
        -pauseCandidate(Signature72)
        -correctCandidateFailures(Signature73)
        -processCandidates(Signature74)
        -processOrderedCandidates(Signature75)
        -refreshLinkReview(Signature76)
        -migrateLegacyLinkReview(Signature77)
        -prepareLinkReviews(job: QueueJob, candidates: CaptureCandidate[]) Type141
        -planLinkReviews(Signature78)
        -executeLinkReview(job: QueueJob, candidate: CaptureCandidate) Promise~QueueJob~
        -recordLinkReviewFailure(current: QueueJob, failure: Type142) Promise~void~
        -previousSupersessionCompleted(Signature79)
        -finishReviewedSupersession(Signature80)
        -executeLinkReviews(job: QueueJob, candidates: CaptureCandidate[]) Type143
        -reviewLinks(job: QueueJob, candidates: CaptureCandidate[]) Promise~QueueJob~
        -processJob(job: QueueJob, result: CaptureCheckpointResult) Type144
        -runBranchWorker(Signature81)
        -processBranchJob(job: QueueJob, result: CaptureCheckpointResult) Type145
        -recordBranchFailure(Signature82)
        -checkpointBranch(Signature83)
        -checkpointBranches(options: Type146) Promise~CaptureBranch[]~
        -appendCheckpointResult(Signature84)
        checkpoint(options: Type146) Promise~CaptureCheckpointResult~
        -checkpointPass(options: Type146) Promise~CaptureCheckpointResult~
        processPending(options: CaptureCheckpointOptions) Promise~CaptureCheckpointResult~
        diagnostics(options: Type147) Promise~CaptureDiagnostics~
        pendingConflicts(options: Type148) Promise~CapturePendingConflict[]~
        pendingConflicts(sessionId: string, branchId: string) Promise~CapturePendingConflict[]~
        pendingConflicts(Signature85)
        -verifyConflictOrigin(conflict: PendingConflict) Promise~CapturePendingConflict~
        -ownedConflict(conflictId: string) Promise~PendingConflict~
        -rejectConflict(Signature86)
        -selectResolutionEvidence(Signature87)
        -validateResolutionEvidence(Signature88)
        -resolutionTarget(conflict: PendingConflict) ConflictResolutionTarget
        -markConflictResolved(Signature89)
        -revisionResources(current: Memory, destination: number, previous: Memory) unknown
        -planConflictReplacement(Signature90)
        -updateResolutionReplacement(Signature91)
        -createResolutionReplacement(conflict: PendingConflict) Promise~number~
        -linkResolutionEntity(Signature92)
        -executeResolutionLinks(conflict: PendingConflict, replacementId: number) Promise~void~
        -applyConflictResolution(Signature93)
        -failConflictResolution(conflictId: string, error: unknown) Promise~never~
        -resolveConflictOwned(Signature94)
        resolveConflict(Signature95)
        resolve(conflictId: string, input: ResolveConflictInput) Promise~CaptureResolveResult~
        advance(input: Type151) Promise~void~
        advanceWatermark(input: Type151) Promise~void~
        watermark(context: Type152) unknown
        stop(_sessionId: string, _branchId: string) void
    }
    class c0084["CaptureServiceOptions"] {
        <<interface>>
        logger: DiagnosticLogger
        onActivity: Type153
        queue: DurableQueueStore
        client: ForgetfulClient
        model: MemoryModelClient
        instanceId: string
        endpoint: string
        accountId: string
        sessionId: string
        branchId: string
        policy: string
        isEnabled: Type108
        getMode: Type109
        canWriteNow: Type53
        canReadNow: Type53
        maxCandidates: number
        maxModelCalls: number
        maxJobsPerCheckpoint: number
        now: Type110
    }
    class c0085["CaptureUncertainWrite"] {
        <<class>>
    }
    class c0086["ConflictResolutionEvidence"] {
        <<interface>>
        evidenceEntryIds: string[]
        selectedAdditionalEntries: EvidenceEntry[]
        reason: string
        additionalEvidence: string
    }
    class c0087["ConflictResolutionTarget"] {
        <<interface>>
        oldMemory: Memory
        candidate: CaptureCandidate
        fakeJob: QueueJob
    }
    class c0088["InvalidCaptureOutput"] {
        <<class>>
        constructor(reason: string) unknown
    }
    class c0089["MissingCaptureDestination"] {
        <<class>>
        constructor(candidate: CaptureCandidate, projects: Type154) unknown
        projects: Type154
    }
    class c0090["ResolveConflictInput"] {
        <<interface>>
        action: Type155
        reason: string
        evidenceEntryIds: string[]
        additionalEvidence: string
        additionalEntries: EvidenceEntry[]
        conversation: readonly unknown[]
    }
    class c0091["ResolvedReuseSelection"] {
        <<interface>>
        key: string
        id: number
        fromSibling: boolean
        siblingCandidateId: string
    }
    class c0092["src/capture.ts"] {
        <<module>>
        reusableMergeComposition(plan: Type136, decision: Type118) boolean
        conflictResolutionEvidence(evidence: ConflictResolutionEvidence) unknown
        blockedSave(diagnostic: string) Error
        entitySearchTerms(input: unknown) Type156
        entityMatchRank(entity: Entity, foldedTerms: Set~string~) number
        savedKnowledgeReceiptId(Signature96)
        executableReuseSlots(Signature97)
        decisionWritesKnowledge(decision: CaptureDecision) boolean
        resolveReuseSelections(Signature98)
        applyReuseSelections(proposals: T[], selected: Type159) Type158
        pendingReuseDependencies(Signature99)
        hasProtectedTargetMemory(outcome: Type123) boolean
        candidateReuseDependencies(Signature100)
        validateReuseItem(Signature101)
        assertAttachmentKeysReceipted(Signature102)
        savedReceiptSlots(state: Type10, kind: Type160) Type161
        assertReceiptedAttachmentsRetained(Signature103)
        validateMergeAttachmentCorrection(Signature104)
        correctedDecisionForOutcome(Signature105)
        clone(value: T) T
        record(value: unknown) Type123
        stringValue(value: unknown, max: number) Type162
        strings(value: unknown, max: unknown, itemMax: number) string[]
        projectId(value: unknown) Type38
        snapshotForPersistence(snapshot: CaptureSnapshot) CaptureSnapshot
        eligibleEvidenceFor(snapshot: CaptureSnapshot, citedIds: ReadonlySet~string~) unknown
        newEvidenceIdsSinceProcessed(snapshot: CaptureSnapshot) Type163
        captureWorkMetadata(snapshot: CaptureSnapshot) unknown
        citedEntryIds(candidates: Type164, decisions: Type165) Set~string~
        evidenceForIds(citedIds: ReadonlySet~string~, snapshot: CaptureSnapshot) EvidenceEntry[]
        containsImageBlock(value: unknown) boolean
        citedImageConversation(citedIds: ReadonlySet~string~, snapshot: CaptureSnapshot) Type166
        stripCreationInput(value: Type10) Type10
        slimExecutionResult(entry: unknown) unknown
        plannedMemoryIds(memories: unknown) Set~number~
        unselectedOverlaps(overlaps: unknown[], plannedIds: ReadonlySet~number~) unknown[]
        correctionOutcomeForModel(outcome: Type10) Type10
        sourceEvidence(candidate: CaptureCandidate, snapshot: CaptureSnapshot) EvidenceEntry[]
        sharedSourceEvidence(Signature106)
        invalidCandidate(reason: string) CandidateValidation~T~
        validCandidate(value: T) CandidateValidation~T~
        captureResource(raw: unknown, kind: string, index: number) Type10
        captureEvidenceError(ids: string[], snapshot: CaptureSnapshot) Type162
        missingMemoryFields(value: Type10) string[]
        hasCandidateResources(candidate: CaptureCandidate) boolean
        stripMaintenanceEnvelope(candidate: CaptureCandidate) CaptureCandidate
        overlapSearchQuery(candidate: CaptureCandidate, destination: number) Type167
        validateMaintenanceCandidateFields(item: Type10) Type162
        validateMemoryCandidateFields(item: Type10) Type162
        populateCandidateResources(item: Type10, candidate: CaptureCandidate) Type162
        eligibleCandidate(Signature107)
        allocateCandidateId(Signature108)
        parseCandidates(Signature109)
        boundedSubmissionRejections(value: readonly string[]) string[]
        appendSubmissionRejection(rejections: string[], reason: string) void
        captureCandidateSubmission(Signature110)
        decisionMemoryId(response: Type10) Type38
        decisionTargetMemoryId(response: Type10) Type38
        decisionMemoryIds(response: Type10) Type171
        decisionEvidenceIds(response: Type10) Type163
        decisionText(response: Type10, field: Type172) Type162
        decisionPartial(response: Type10) boolean
        applyEnrichmentDecision(response: Type10, decision: CaptureDecision) void
        applyEquivalentCandidate(response: Type10, decision: CaptureDecision) void
        parseDecision(value: unknown) CaptureDecision
        decisionConflictIds(decision: CaptureDecision) number[]
        firstConflictId(decision: CaptureDecision) Type38
        currentProjectId(context: WorkContext) Type38
        captureProvenance(candidate: CaptureCandidate, context: WorkContext) unknown
        memoryInput(Signature111)
        resourceInput(input: T, defaults: Type10) T
        captureKnowledgePlan(Signature112)
        overlapCandidate(candidate: CaptureCandidate) Type10
        errorMessage(error: unknown) string
        scrubError(error: unknown) string
        isFinalOutcome(outcome: unknown) boolean
        trustedAdditionalEntries(value: unknown) EvidenceEntry[]
    }
    class c0093["src/concurrency.ts"] {
        <<module>>
        mapConcurrent(items: readonly T[], concurrency: number, operation: Type174) Promise~R[]~
    }
    class c0094["ForgetfulConfig"] {
        <<interface>>
        planningPanel: boolean
        enabled: boolean
        captureMode: CaptureMode
        verbosity: Verbosity
        logging: FileLogLevel
        logDirectory: string
        scope: Scope
        scopeSource: ScopeSource
        instance: ForgetfulInstanceConfig
        recallDeadlineMs: number
        recallModelTimeoutMs: number
        recallConcurrency: number
        contextLimitTokens: number
        model: ModelSelection
        prompts: PromptOverlays
        warnings: string[]
        paths: Type175
    }
    class c0095["ForgetfulInstanceConfig"] {
        <<interface>>
        baseUrl: string
        token: string
        tokenEnv: string
        timeoutMs: number
    }
    class c0096["JsonReadResult"] {
        <<interface>>
        value: unknown
        exists: boolean
        malformed: boolean
    }
    class c0097["LoadConfigOptions"] {
        <<interface>>
        agentDir: string
        cwd: string
        trusted: boolean
        env: NodeJS.ProcessEnv
        userSettingsPath: string
        projectSettingsPath: string
        userPromptDir: string
        projectPromptDir: string
    }
    class c0098["ModelSelection"] {
        <<interface>>
        provider: string
        id: string
    }
    class c0099["PersistedProjectSettings"] {
        <<interface>>
        scope: unknown
    }
    class c0100["PersistedUserSettings"] {
        <<interface>>
        base_url: unknown
        token: unknown
        token_env: unknown
        timeout_ms: unknown
        enabled: unknown
        planning_panel: unknown
        capture: unknown
        capture_mode: unknown
        debug: unknown
        verbosity: unknown
        logging: unknown
        log_directory: unknown
        recall_model_timeout_ms: unknown
        recall_concurrency: unknown
        context_limit_tokens: unknown
        model: unknown
    }
    class c0101["PromptName"] {
        <<type_alias>>
        alias: Type176
    }
    class c0102["PromptOverlays"] {
        <<interface>>
        classification: string
        recall: string
        capture: string
    }
    class c0103["ScopeSource"] {
        <<type_alias>>
        alias: Type177
    }
    class c0104["Verbosity"] {
        <<type_alias>>
        alias: Type178
    }
    class c0105["src/config.ts"] {
        <<module>>
        isRecallConcurrency(value: unknown) value is number
        resolveRecallConcurrency(value: unknown, warnings: string[]) number
        resolveContextLimit(value: unknown, warnings: string[]) number
        isFileLogLevel(value: unknown) value is FileLogLevel
        resolveLogDirectory(value: unknown, agentDir: string, warnings: string[]) string
        isVerbosity(value: unknown) value is Verbosity
        resolveVerbosity(user: PersistedUserSettings, warnings: string[]) Verbosity
        isRecord(value: unknown) Type179
        parseModel(value: unknown) Type180
        asBoolean(value: unknown, fallback: boolean) boolean
        asPositiveInteger(value: unknown, fallback: number) number
        asString(value: unknown) Type162
        readJson(path: string) Promise~JsonReadResult~
        readPromptDirectory(Signature113)
        mergePrompts(Signature114)
        resolveCaptureMode(value: unknown, warnings: string[]) CaptureMode
        resolveScope(Signature115)
        defaultAgentDir() string
        userSettingsPath(agentDir: unknown) string
        projectSettingsPath(cwd: string) string
        loadForgetfulConfig(options: LoadConfigOptions) Promise~ForgetfulConfig~
        writeJson(path: string, value: unknown) Promise~void~
        writeProjectScope(cwd: string, scope: Scope) Promise~void~
        updateUserSettings(path: string, update: Type182) Promise~void~
        updateForgetfulConnection(path: string, connection: Type183) Promise~void~
        modelToString(model: Type180) Type162
        readPlanningPanel(path: string) Promise~boolean~
    }
    class c0106["CaptureHistorySummary"] {
        <<interface>>
        throughEntryId: string
        text: string
    }
    class c0107["CaptureMode"] {
        <<type_alias>>
        alias: Type184
    }
    class c0108["CaptureSnapshot"] {
        <<interface>>
        id: string
        context: WorkContext
        instanceId: string
        entries: EvidenceEntry[]
        conversation: readonly unknown[]
        conversationCoverage: Type185
        sourceConversation: readonly unknown[]
        historySummary: CaptureHistorySummary
        processedThroughEntryId: Type11
        leafEntryId: string
        finalEntryId: string
        mode: CaptureMode
        scope: Scope
        policy: string
        modelVersion: string
        createdAt: string
    }
    class c0109["CodeArtifact"] {
        <<interface>>
        id: number
        updated_at: string
    }
    class c0110["CodeArtifactInput"] {
        <<interface>>
        title: string
        description: string
        code: string
        language: string
        tags: string[]
        project_id: Type186
    }
    class c0111["CodeArtifactSummary"] {
        <<type_alias>>
        alias: Type187
    }
    class c0112["CompactedConversation"] {
        <<interface>>
        summary: string
        summarizedThroughEntryId: string
        retainedConversation: readonly unknown[]
    }
    class c0113["Document"] {
        <<interface>>
        id: number
        updated_at: string
    }
    class c0114["DocumentInput"] {
        <<interface>>
        title: string
        description: string
        content: string
        document_type: string
        tags: string[]
        project_id: Type186
    }
    class c0115["DocumentSummary"] {
        <<type_alias>>
        alias: Type188
    }
    class c0116["Entity"] {
        <<interface>>
        id: number
        updated_at: string
    }
    class c0117["EntityInput"] {
        <<interface>>
        name: string
        entity_type: EntityType
        custom_type: string
        notes: string
        tags: string[]
        aka: string[]
        project_ids: number[]
    }
    class c0118["EntityRelationship"] {
        <<interface>>
        id: number
    }
    class c0119["EntityRelationshipInput"] {
        <<interface>>
        source_entity_id: number
        target_entity_id: number
        relationship_type: string
    }
    class c0120["EntityType"] {
        <<type_alias>>
        alias: Type189
    }
    class c0121["EvidenceEntry"] {
        <<interface>>
        id: string
        role: Type190
        text: string
        toolName: string
        toolCallId: string
        isError: boolean
        details: unknown
    }
    class c0122["FileSummary"] {
        <<interface>>
        id: number
        filename: string
        description: string
        mime_type: string
        size_bytes: number
        tags: string[]
        project_id: Type186
    }
    class c0123["ForgetfulClient"] {
        <<interface>>
        knowledge: KnowledgeClient
        +fieldLimits(signal: AbortSignal) Type116
        +getMemoryEntityIds(id: number, signal: AbortSignal) Promise~number[]~
        +search(request: SearchRequest, signal: AbortSignal) Promise~Memory[]~
        +queryMemory(request: SearchRequest, signal: AbortSignal) Promise~MemorySearchResult~
        +listProjects(repoName: string, signal: AbortSignal) Promise~Project[]~
        +createProject(input: ProjectInput, signal: AbortSignal) Promise~Project~
        +linkProject(id: number, repoName: string, signal: AbortSignal) Promise~Project~
        +create(input: MemoryInput, signal: AbortSignal) Promise~MemoryCreateResult~
        +get(id: number, signal: AbortSignal) Promise~Memory~
        +obsolete(Signature116)
        +supersede(Signature117)
    }
    class c0124["ForgetfulFieldBound"] {
        <<interface>>
        max_length: number
        max_items: number
        max_decoded_bytes: number
    }
    class c0125["ForgetfulFieldLimits"] {
        <<type_alias>>
        alias: Type191
    }
    class c0126["KnowledgeClient"] {
        <<interface>>
        +searchEntities(query: string, limit: number, signal: AbortSignal) Promise~Entity[]~
        +getEntity(id: number, signal: AbortSignal) Promise~Entity~
        +createEntity(input: EntityInput, signal: AbortSignal) Promise~Entity~
        +updateEntity(Signature118)
        +getEntityMemories(id: number, signal: AbortSignal) Type192
        +linkEntityMemory(entityId: number, memoryId: number, signal: AbortSignal) Promise~void~
        +getRelationships(id: number, signal: AbortSignal) Promise~EntityRelationship[]~
        +createRelationship(Signature119)
        +listDocuments(projectId: number, signal: AbortSignal) Promise~DocumentSummary[]~
        +getDocument(id: number, signal: AbortSignal) Promise~Document~
        +createDocument(input: DocumentInput, signal: AbortSignal) Promise~Document~
        +updateDocument(Signature120)
        +listCodeArtifacts(Signature121)
        +getCodeArtifact(id: number, signal: AbortSignal) Promise~CodeArtifact~
        +createCodeArtifact(input: CodeArtifactInput, signal: AbortSignal) Promise~CodeArtifact~
        +updateCodeArtifact(Signature122)
        +listFiles(projectId: number, signal: AbortSignal) Promise~FileSummary[]~
        +getFile(id: number, signal: AbortSignal) Promise~StoredFile~
        +updateMemory(Signature123)
        +linkMemories(id: number, relatedIds: number[], signal: AbortSignal) Promise~void~
        +unlinkMemories(id: number, targetId: number, signal: AbortSignal) Promise~void~
    }
    class c0127["LinkedMemory"] {
        <<interface>>
        memory: Memory
        link_source_id: number
    }
    class c0128["Memory"] {
        <<interface>>
        id: number
        is_obsolete: boolean
        superseded_by: Type186
        obsolete_reason: Type11
        obsoleted_at: Type11
        linked_memory_ids: number[]
        access_count: number
        last_accessed_at: Type11
        updated_at: string
    }
    class c0129["MemoryCreateResult"] {
        <<interface>>
        id: number
        autoLinkedMemoryIds: number[]
    }
    class c0130["MemoryInput"] {
        <<interface>>
        title: string
        content: string
        context: string
        keywords: string[]
        tags: string[]
        importance: number
        project_ids: number[]
        source_repo: string
        source_files: string[]
        source_url: string
        encoding_version: string
        document_ids: number[]
        code_artifact_ids: number[]
        file_ids: number[]
    }
    class c0131["MemoryModelClient"] {
        <<interface>>
        +prepareCapture(request: ModelRequest) Type193
        +complete(request: ModelRequest) Promise~unknown~
    }
    class c0132["MemorySearchResult"] {
        <<interface>>
        query: string
        primary_memories: Memory[]
        linked_memories: LinkedMemory[]
        total_count: number
        token_count: number
        truncated: boolean
    }
    class c0133["ModelEvidencePage"] {
        <<class>>
        constructor(entryId: string, record: unknown, offset: number, limit: number) unknown
        entryId: string
        record: unknown
        offset: number
        limit: number
    }
    class c0134["ModelReadErrorResult"] {
        <<class>>
        constructor(value: unknown) unknown
        value: unknown
    }
    class c0135["ModelReadTool"] {
        <<interface>>
        name: string
        description: string
        parameters: unknown
        +execute(input: unknown, signal: AbortSignal) Promise~unknown~
    }
    class c0136["ModelRequest"] {
        <<interface>>
        purpose: Type194
        policy: string
        input: unknown
        conversation: readonly unknown[]
        onConversationCompacted: Type195
        signal: AbortSignal
        submission: ModelSubmissionTool
        readTools: ModelReadTool[]
        readConcurrency: number
        readBatchContext: Type196
        diagnosticContext: Type197
    }
    class c0137["ModelSubmissionError"] {
        <<class>>
        constructor(message: string, rejectionReasons: string[]) unknown
        rejectionReasons: string[]
    }
    class c0138["ModelSubmissionTool"] {
        <<interface>>
        name: string
        description: string
        parameters: unknown
        +validate(input: unknown) unknown
        +onRejection(reason: string, input: unknown) void
    }
    class c0139["ModelTaskPause"] {
        <<class>>
    }
    class c0140["Project"] {
        <<interface>>
        id: number
        name: string
        repo_name: Type11
        description: string
    }
    class c0141["ProjectInput"] {
        <<interface>>
        name: string
        description: string
        repo_name: string
    }
    class c0142["Provenance"] {
        <<interface>>
        source_repo: string
        source_files: string[]
        source_url: string
        encoding_version: string
    }
    class c0143["Scope"] {
        <<type_alias>>
        alias: Type198
    }
    class c0144["SearchRequest"] {
        <<interface>>
        query: string
        query_context: string
        project_ids: number[]
        strict_project_filter: boolean
        k: number
        include_links: boolean
        max_links: number
        max_links_per_primary: number
    }
    class c0145["StoredFile"] {
        <<interface>>
        data: string
    }
    class c0146["WorkContext"] {
        <<interface>>
        cwd: string
        repoName: string
        project: Project
        projectDiscoveryPending: boolean
        sessionId: string
        branchId: string
    }
    class c0147["src/contracts.ts"] {
        <<module>>
        rejectedHttpStatus(status: unknown) boolean
        rejectedHttpError(error: unknown) boolean
    }
    class c0148["GroupedTask"] {
        <<interface>>
        queued: boolean
    }
    class c0149["PlanFilter"] {
        <<type_alias>>
        alias: Type199
    }
    class c0150["PlanStatus"] {
        <<type_alias>>
        alias: Type200
    }
    class c0151["PlanningCapability"] {
        <<type_alias>>
        alias: Type201
    }
    class c0152["PlanningCounts"] {
        <<interface>>
        cancelled: number
        done: number
        total: number
    }
    class c0153["PlanningCriterion"] {
        <<interface>>
        id: number
        task_id: number
        description: string
        met: boolean
        met_at: Type11
    }
    class c0154["PlanningPlan"] {
        <<interface>>
        goal: Type11
        context: Type11
    }
    class c0155["PlanningPlanSummary"] {
        <<interface>>
        id: number
        title: string
        project_id: number
        status: PlanStatus
        task_count: number
        external_ref: Type11
    }
    class c0156["PlanningProject"] {
        <<interface>>
        id: number
        name: string
        repo_name: Type11
    }
    class c0157["PlanningTask"] {
        <<interface>>
        description: Type11
        criteria: PlanningCriterion[]
        dependency_ids: number[]
    }
    class c0158["PlanningTaskRecord"] {
        <<interface>>
        id: number
        title: string
        plan_id: number
        state: TaskState
        priority: TaskPriority
        assigned_agent: Type11
        version: number
    }
    class c0159["PlanningTaskSummary"] {
        <<interface>>
        criteria_met: number
        criteria_total: number
        blocked: boolean
    }
    class c0160["TaskGroups"] {
        <<interface>>
        now: GroupedTask[]
        next: GroupedTask[]
        done: GroupedTask[]
    }
    class c0161["TaskPriority"] {
        <<type_alias>>
        alias: Type202
    }
    class c0162["TaskSegment"] {
        <<type_alias>>
        alias: Type203
    }
    class c0163["TaskState"] {
        <<type_alias>>
        alias: Type204
    }
    class c0164["src/domain/planning.ts"] {
        <<module>>
        shortExternalRef(ref: Type11) Type162
        isUuidClaim(agent: Type11) boolean
        displayClaim(agent: Type11) Type162
        taskCounts(tasks: PlanningTaskSummary[]) PlanningCounts
        countSegments(tasks: PlanningTaskSummary[]) Type205
        scaleSegmentCounts(counts: Type205, total: number, maxSegments: number) Type205
        taskSegments(Signature124)
        groupTasks(tasks: PlanningTaskSummary[]) TaskGroups
        groupedTaskOrder(tasks: PlanningTaskSummary[]) GroupedTask[]
        activeTasks(tasks: PlanningTaskSummary[]) PlanningTaskSummary[]
        sortPlans(plans: PlanningPlanSummary[], filter: PlanFilter) PlanningPlanSummary[]
        mappedProject(projects: PlanningProject[], repoName: string) Type38
    }
    class c0165["AutomaticCaptureJobOutcome"] {
        <<interface>>
        ready: boolean
        terminal: boolean
        noCandidates: boolean
        candidateStages: Type206
        failure: Type207
    }
    class c0166["AutomaticRecall"] {
        <<type_alias>>
        alias: RecallJob
    }
    class c0167["BoundedWaitOutcome"] {
        <<type_alias>>
        alias: Type208
        kind: Type209
        value: T
        kind: Type210
        kind: Type211
        error: unknown
        kind: Type212
    }
    class c0168["CaptureFeedbackItem"] {
        <<interface>>
        jobId: string
        state: CaptureFeedbackState
        outcome: AutomaticCaptureJobOutcome
    }
    class c0169["CaptureFeedbackState"] {
        <<interface>>
        reportedCandidateKeys: Set~string~
        lastFailureKey: string
        lastUnavailable: boolean
        retried: boolean
    }
    class c0170["CaptureServicePort"] {
        <<interface>>
        +enqueue(snapshot: CaptureSnapshot) Promise~unknown~
        +checkpoint(options: CaptureCheckpointOptions) Promise~CaptureCheckpointResult~
        +advanceWatermark(update: Type213) Promise~unknown~
        +stop(sessionId: string, branchId: string) Type214
        +pendingConflicts(options: Type148) Promise~unknown[]~
        +diagnostics(options: Type147) Promise~unknown~
        +resolveConflict(conflictId: string, resolution: Type215) Promise~unknown~
    }
    class c0171["DiagnosticCandidate"] {
        <<interface>>
        id: unknown
        stage: unknown
        action: unknown
        destinationProjectId: unknown
        sourceEntryIds: unknown
        reason: unknown
        replacementId: unknown
        title: unknown
        content: unknown
        durationMs: unknown
    }
    class c0172["DiagnosticParts"] {
        <<interface>>
        candidates: number
        stages: Type216
        outcomes: string[]
    }
    class c0173["ExtensionWorkContext"] {
        <<interface>>
        projects: Project[]
    }
    class c0174["ForgetfulExtensionDependencies"] {
        <<interface>>
        client: ForgetfulClient
        createClient: Type217
        recall: RecallServicePort
        capture: CaptureServicePort
        createRecall: Type218
        createCapture: Type219
        resolveWorkContext: Type220
    }
    class c0175["ForgetfulExtensionOptions"] {
        <<interface>>
        agentDir: string
        config: Type221
        dependencies: ForgetfulExtensionDependencies
        policies: Type222
    }
    class c0176["PendingQueuedRecall"] {
        <<type_alias>>
        alias: RecallJob
    }
    class c0177["PolicyName"] {
        <<type_alias>>
        alias: Type223
    }
    class c0178["PreparedRuntime"] {
        <<interface>>
        logger: FileLogger
        config: ForgetfulConfig
        client: ForgetfulClient
        model: PiMemoryModel
        recall: RecallServicePort
        context: ExtensionWorkContext
        sessionId: string
        currentLeaf: Type11
        branchId: string
        queueDirectory: string
    }
    class c0179["RecallActivity"] {
        <<interface>>
        memoryCount: number
        scope: Scope
        reason: string
    }
    class c0180["RecallContextMessage"] {
        <<interface>>
        role: string
        content: unknown
        customType: unknown
        details: unknown
    }
    class c0181["RecallJob"] {
        <<interface>>
        key: string
        jobId: string
        kind: Type224
        runtime: Runtime
        branchId: string
        generation: number
        prompt: string
        controller: AbortController
        promise: Promise~RecallResult~
        userEntryId: string
        phase: Type225
        result: RecallResult
        boundarySeen: boolean
        terminalConsumed: boolean
        resultSent: boolean
    }
    class c0182["RecallServicePort"] {
        <<interface>>
        +recall(request: Type226) Promise~RecallResult~
        +deeper(request: DeeperRecallRequest) Promise~RecallResult~
    }
    class c0183["Runtime"] {
        <<interface>>
        logger: FileLogger
        activity: ForgetfulActivity
        planning: PlanningRuntime
        sessionId: string
        generation: number
        cwd: string
        config: ForgetfulConfig
        client: ForgetfulClient
        model: PiMemoryModel
        recall: RecallServicePort
        capture: CaptureServicePort
        queue: DurableQueueStore
        context: ExtensionWorkContext
        branchId: string
        baselineEntryId: Type11
        lastCaptureEntryId: string
        pendingCaptureJobs: Type227
        recoveryResult: CaptureCheckpointResult
        captureFeedbackFlush: Promise~void~
        captureCheckpointTail: Promise~void~
        captureRetryScheduled: boolean
        captureTriggerId: number
        captureDeferrals: Type228
        settledCaptureTail: Promise~void~
        lifecycleController: AbortController
        initialization: Promise~void~
        ready: boolean
        discoveryError: unknown
        lastRecall: RecallActivity
        skipNextCapture: boolean
    }
    class c0184["SetupAuthentication"] {
        <<interface>>
        tokenEnv: string
        token: string
    }
    class c0185["State"] {
        <<interface>>
        runtime: Runtime
        pendingQueuedRecall: Type229
        automaticRecalls: Type230
        recallJobs: Type231
        skipNextCapture: boolean
        shownWarnings: Set~string~
        generation: number
        loading: Promise~Runtime~
    }
    class c0186["src/extension.ts"] {
        <<module>>
        boundedWait(Signature125)
        setupEndpointSuggestion(value: string) string
        promptSetupEndpoint(ctx: ExtensionContext, config: ForgetfulConfig) Type233
        promptSetupAuthentication(ctx: ExtensionContext) Type234
        makeInstanceId(config: ForgetfulConfig) string
        policyText(config: ForgetfulConfig, policies: Type222, name: PolicyName) string
        sessionKey(ctx: ExtensionContext, branchId: string) string
        boundedErrorDiagnostic(error: unknown) string
        textMessage(text: string) UserMessage
        snapshotWorkContext(context: ExtensionWorkContext) ExtensionWorkContext
        messageContentText(content: unknown) string
        usefulRecallText(result: RecallResult) string
        savedRecallResultText(result: RecallResult, kind: Type224) string
        automaticRecallTerminalText(Signature126)
        automaticRecallResultStatus(result: RecallResult) Type235
        recallActivitySummary(activity: RecallActivity) string
        recordRecallActivity(Signature127)
        recallContextEntries(ctx: ExtensionContext) EvidenceEntry[]
        latestBranchUserEntry(ctx: ExtensionContext) Type236
        latestContextUserPrompt(messages: Type237) Type162
        conflictBelongsToActiveBranch(Signature128)
        defaultWorkContext(ctx: ExtensionContext, branchId: string) ExtensionWorkContext
        canonicalRepository(remote: string) Type162
        qualifiedRepository(host: string, path: string) Type162
        discoverWorkContext(Signature129)
        parseSelection(value: string) Type180
        pickMemoryModel(ctx: ExtensionContext, currentModel: Type239) Type238
        notify(ctx: ExtensionContext, message: string, type: Type240) void
        log(Signature130)
        logFailure(Signature131)
        diagnosticSourceIds(value: unknown) string
        claimText(value: unknown) string
        diagnosticCandidateDetail(value: unknown, stages: Type216) Type162
        collectDiagnosticParts(jobs: unknown[]) DiagnosticParts
        diagnosticSummary(value: unknown) string
        captureJobId(value: unknown) Type162
        captureWasQueued(value: unknown) boolean
        captureProcessedJobIds(value: Type242) string[]
        captureFeedbackReason(value: unknown) Type162
        automaticCaptureJobOutcome(value: unknown, jobId: string) Type243
        readCaptureOutcome(Signature132)
        recordCaptureRetry(#123; state#44; outcome #125;: CaptureFeedbackItem) Type245
        collectCaptureFeedback(items: CaptureFeedbackItem[]) unknown
        captureCount(count: number, singular: string, plural: string) string
        skippedReasonBreakdown(reasons: Type216) string
        captureFailurePart(summary: Type246, noOtherParts: boolean) Type162
        captureFeedbackParts(summary: Type246) string[]
        automaticCaptureFeedback(items: CaptureFeedbackItem[], unavailable: number) Type247
        createForgetfulExtension(options: ForgetfulExtensionOptions) ExtensionFactory
    }
    class c0187["src/foreground-tools.ts"] {
        <<module>>
        registerForegroundTool(pi: ExtensionAPI, definition: ToolDefinition~T~) void
    }
    class c0188["ApiKnowledgeClient"] {
        <<class>>
        constructor(request: KnowledgeRequest, parseMemory: Type248) unknown
        -request: KnowledgeRequest
        -parseMemory: Type248
        searchEntities(query: string, limit: unknown, signal: AbortSignal) Promise~Entity[]~
        getEntity(entityId: number, signal: AbortSignal) Promise~Entity~
        createEntity(input: EntityInput, signal: AbortSignal) Promise~Entity~
        updateEntity(entityId: number, input: Partial~EntityInput~, signal: AbortSignal) unknown
        getEntityMemories(entityId: number, signal: AbortSignal) unknown
        linkEntityMemory(entityId: number, memoryId: number, signal: AbortSignal) Promise~void~
        getRelationships(entityId: number, signal: AbortSignal) Promise~EntityRelationship[]~
        createRelationship(input: EntityRelationshipInput, signal: AbortSignal) unknown
        listDocuments(projectId: number, signal: AbortSignal) Promise~DocumentSummary[]~
        getDocument(documentId: number, signal: AbortSignal) Promise~Document~
        createDocument(input: DocumentInput, signal: AbortSignal) Promise~Document~
        updateDocument(Signature133)
        listCodeArtifacts(projectId: number, signal: AbortSignal) Promise~CodeArtifactSummary[]~
        getCodeArtifact(artifactId: number, signal: AbortSignal) Promise~CodeArtifact~
        createCodeArtifact(input: CodeArtifactInput, signal: AbortSignal) Promise~CodeArtifact~
        updateCodeArtifact(Signature134)
        updateMemory(memoryId: number, input: Partial~MemoryInput~, signal: AbortSignal) unknown
        linkMemories(memoryId: number, relatedIds: number[], signal: AbortSignal) Promise~void~
        unlinkMemories(memoryId: number, targetId: number, signal: AbortSignal) Promise~void~
        listFiles(projectId: number, signal: AbortSignal) Promise~FileSummary[]~
        getFile(fileId: number, signal: AbortSignal) Promise~StoredFile~
    }
    class c0189["KnowledgeRequest"] {
        <<type_alias>>
        alias: Type249
    }
    class c0190["src/http-knowledge.ts"] {
        <<module>>
        object(value: unknown) Type10
        text(value: unknown, empty: unknown, field: unknown) string
        id(value: unknown) number
        ids(value: unknown) number[]
        strings(value: unknown) string[]
        records(value: unknown, key: string) unknown[]
        provenance(value: Type10) Provenance
        entityBody(input: Partial~EntityInput~, partial: unknown) Type10
        entity(value: unknown) Entity
        relationshipBody(input: EntityRelationshipInput) Type10
        relationship(value: unknown) EntityRelationship
        memoryMetadata(value: Type10) Type10
        resourceBody(input: Type250, code: boolean, partial: unknown) Type10
        document(value: unknown) Document
        artifact(value: unknown) CodeArtifact
        summary(value: unknown, code: boolean) Type251
        requestSegment(value: unknown) string
        projectPath(path: string, projectId: number) string
        fileSummary(value: unknown) FileSummary
    }
    class c0191["ApiForgetfulClient"] {
        <<class>>
        knowledge: unknown
        search(request: SearchRequest, signal: AbortSignal) Promise~Memory[]~
        queryMemory(request: SearchRequest, signal: AbortSignal) Promise~MemorySearchResult~
        -parseProjectsPage(payload: unknown, expectedOffset: number) Type252
        -appendUniqueProjects(collected: Project[], seen: Set~number~, page: Project[]) void
        listProjects(repoName: string, signal: AbortSignal) Promise~Project[]~
        createProject(input: ProjectInput, signal: AbortSignal) Promise~Project~
        linkProject(id: number, repoName: string, signal: AbortSignal) Promise~Project~
        create(input: MemoryInput, signal: AbortSignal) Promise~MemoryCreateResult~
        get(id: number, signal: AbortSignal) Promise~Memory~
        getMemoryEntityIds(id: number, signal: AbortSignal) Promise~number[]~
        supersede(Signature135)
        obsolete(Signature136)
        -validId(id: number) number
    }
    class c0192["ApiForgetfulClientOptions"] {
        <<interface>>
        baseUrl: string
        token: string
        timeoutMs: number
        maxResponseBytes: number
        fetchImpl: typeof fetch
    }
    class c0193["ForgetfulAbortError"] {
        <<class>>
        constructor(message: unknown) unknown
    }
    class c0194["ForgetfulHttpError"] {
        <<class>>
        status: number
        responseBody: string
        constructor(message: string, status: number, responseBody: string) unknown
    }
    class c0195["ForgetfulHttpTransport"] {
        <<class>>
        -baseUrl: URL
        -token: string
        -timeoutMs: number
        -maxResponseBytes: number
        -maxFileResponseBytes: number
        -fetchImpl: typeof fetch
        constructor(options: ApiForgetfulClientOptions) unknown
        getJson(path: string, signal: AbortSignal) Promise~unknown~
        getDeployment(path: string, signal: AbortSignal) Promise~unknown~
        fieldLimits(signal: AbortSignal) Type116
        #endpoint(path: string) string
        -responseByteLimit(method: string, url: URL) number
        #request(Signature137)
        -throwResponseError(Signature138)
        -readResponse(response: Response, signal: AbortSignal, maxBytes: number) Promise~string~
    }
    class c0196["ForgetfulSchemaError"] {
        <<class>>
        constructor(message: string) unknown
    }
    class c0197["ForgetfulTimeoutError"] {
        <<class>>
        constructor(message: unknown) unknown
    }
    class c0198["src/http.ts"] {
        <<module>>
        plainObject(value: unknown) Type123
        parseFieldLimits(payload: unknown) Type67
        isObject(value: unknown) Type179
        directEntityId(edge: unknown, memoryId: number) Type38
        requiredString(value: unknown, field: string, allowEmpty: unknown) string
        projectText(value: string, field: string, max: number) string
        optionalString(value: unknown, field: string) Type162
        requiredInteger(value: unknown, field: string) number
        nonNegativeInteger(value: unknown, field: string) number
        integerArray(value: unknown, field: string) number[]
        stringArray(value: unknown, field: string) string[]
        parseMemory(value: unknown, where: string) Memory
        parseProject(value: unknown, where: string) Project
        parseJson(text: string, where: string) unknown
        localHost(hostname: string) boolean
        trimTrailingSlashes(pathname: string) string
        makeAbortError() ForgetfulAbortError
        defaultWhenOmitted(value: Type255, fallback: T) T
        searchBody(request: SearchRequest) Type10
        uniqueMemories(memories: Memory[]) Memory[]
        parseLinkedMemories(value: unknown) LinkedMemory[]
        parseSearchPayload(Signature139)
        flattenSearchResult(result: MemorySearchResult) Memory[]
    }
    class c0199["Attachments"] {
        <<interface>>
        documents: Document[]
        artifacts: CodeArtifact[]
        files: FileSummary[]
        fileIds: number[]
    }
    class c0200["ExpansionContext"] {
        <<interface>>
        failures: Type256
    }
    class c0201["KnowledgeExpansionRequest"] {
        <<interface>>
        memories: Memory[]
        entityNames: string[]
        scope: Scope
        projectId: number
        signal: AbortSignal
    }
    class c0202["KnowledgeExpansionResult"] {
        <<interface>>
        text: string
        memoryIds: number[]
        entityIds: number[]
        relationshipIds: number[]
        documentIds: number[]
        codeArtifactIds: number[]
        fileIds: number[]
        failures: Type257
    }
    class c0203["KnowledgeReadService"] {
        <<class>>
        -readMemory: MemoryReader
        constructor(client: KnowledgeClient, options: Type258) unknown
        -client: KnowledgeClient
        expand(request: KnowledgeExpansionRequest) Promise~KnowledgeExpansionResult~
        -findEntities(request: ExpansionContext) Promise~Entity[]~
        -findRelationships(Signature140)
        -collectRelationships(Signature141)
        -resolveRelationshipEndpoints(Signature142)
        -formatRelationships(Signature143)
        -findEntityMemories(Signature144)
        -collectEntityMemories(Signature145)
        -isAllowedEntityMemory(id: number, request: ExpansionContext) Promise~boolean~
        -findAttachments(request: ExpansionContext) Promise~Attachments~
        -formatExpansion(Signature146)
        -appendEntityLines(lines: string[], entities: Entity[]) void
        -appendRelationshipLines(lines: string[], relationships: RelationshipExpansion[]) void
        -appendLinkedMemoryLines(lines: string[], linkedMemories: LinkedMemoryExpansion[]) void
        -appendDocumentLines(lines: string[], documents: Document[]) void
        -appendArtifactLines(lines: string[], artifacts: CodeArtifact[]) void
        -appendFileLines(lines: string[], files: FileSummary[], fileIds: number[]) void
        -emptyExpansion() KnowledgeExpansionResult
    }
    class c0204["KnowledgeReadServiceOptions"] {
        <<interface>>
        readMemory: MemoryReader
    }
    class c0205["LinkedMemoryExpansion"] {
        <<type_alias>>
        entity: Entity
        id: number
        title: string
    }
    class c0206["MemoryReader"] {
        <<type_alias>>
        alias: Type262
    }
    class c0207["RelationshipExpansion"] {
        <<type_alias>>
        relationship: EntityRelationship
        source: Entity
        target: Entity
    }
    class c0208["src/knowledge-read.ts"] {
        <<module>>
        validId(value: unknown) value is number
        validEntity(value: unknown) value is Entity
        validRelationship(value: unknown) value is EntityRelationship
        validMemory(value: unknown) value is Memory
        inEntityScope(entity: Entity, scope: Scope, projectId: number) boolean
        inProjectScope(resourceProjectId: Type91, scope: Scope, projectId: number) boolean
        clean(value: string) string
        safeCall(operation: Type3, request: ExpansionContext, operationName: string) Type263
    }
    class c0209["KnowledgeReadContext"] {
        <<interface>>
        client: ForgetfulClient
        knowledge: KnowledgeClient
        request: KnowledgeReadRequest
        context: KnowledgeToolContext
        projectId: number
        signal: AbortSignal
    }
    class c0210["KnowledgeReadRequest"] {
        <<type_alias>>
        alias: Type264
        operation: string
    }
    class c0211["KnowledgeToolContext"] {
        <<interface>>
        cwd: string
        repoName: string
        commit: string
        project: Type265
        scope: Scope
    }
    class c0212["KnowledgeToolResult"] {
        <<interface>>
        content: Type266
        details: Type10
        file: StoredFile
    }
    class c0213["KnowledgeWriteContext"] {
        <<interface>>
        client: ForgetfulClient
        knowledge: KnowledgeClient
        request: KnowledgeWriteRequest
        context: KnowledgeToolContext
        projectId: number
        signal: AbortSignal
        beforeWrite: Type87
        checkWriteState: Type42
    }
    class c0214["KnowledgeWriteRequest"] {
        <<type_alias>>
        alias: Type264
        operation: string
    }
    class c0215["ResolvedWriteProject"] {
        <<interface>>
        id: number
        repoName: string
    }
    class c0216["ToolImage"] {
        <<type_alias>>
        data: string
        mimeType: string
        type: Type267
    }
    class c0217["ToolText"] {
        <<type_alias>>
        text: string
        type: Type268
    }
    class c0218["src/knowledge-tools.ts"] {
        <<module>>
        leftoverSearchField(description: string) unknown
        isEntityType(value: unknown) value is EntityType
        record(value: unknown, label: string) Type10
        requiredText(value: unknown, field: string, max: number) string
        optionalText(value: unknown, field: string, max: number) Type162
        requiredId(value: unknown, field: string) number
        optionalId(value: unknown, field: string) Type38
        boundedId(value: unknown, field: string, maximum: number) Type38
        requiredIds(value: unknown, field: string) number[]
        optionalIds(value: unknown, field: string) Type171
        requiredStrings(value: unknown, field: string, maxItems: unknown) string[]
        optionalStrings(value: unknown, field: string, maxItems: unknown) Type163
        optionalImportance(value: unknown) Type38
        commit(value: unknown) Type162
        checkOperation(value: unknown, choices: Set~string~) string
        containsSensitiveData(value: unknown) boolean
        rejectSensitiveInput(value: unknown) void
        need(input: Type10, fields: Type269) void
        validateReadSearch(input: Type10, op: string) void
        validateReadPagination(input: Type10, op: string) void
        validateKnowledgeReadRequest(value: unknown) KnowledgeReadRequest
        validateEntityFields(input: Type10) void
        validateKnowledgeWriteRequest(value: unknown) KnowledgeWriteRequest
        rich(client: ForgetfulClient) KnowledgeClient
        currentProject(context: KnowledgeToolContext, requested: number) number
        resolveWriteProject(Signature147)
        inMemoryProject(memory: Memory, projectId: number) boolean
        inEntityProject(entity: Entity, projectId: number) boolean
        json(value: unknown) string
        page(value: Type270, field: Type271, offset: number, limit: number) unknown
        listPage(values: T[], offset: number, limit: number) Type272
        boundedListPage(values: T[], offset: number, limit: number) Type273
        fileContent(file: StoredFile, offset: number, limit: number) Type274
        readResult(value: unknown, details: Type10) KnowledgeToolResult
        assertReadMemory(Signature148)
        assertReadEntity(Signature149)
        requireReadKnowledge(read: KnowledgeReadContext) KnowledgeClient
        requestedReadProject(read: KnowledgeReadContext) Type38
        readProjects(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readMemories(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readMemory(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readEntities(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readEntity(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readEntityMemories(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readRelationships(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readDocuments(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readDocument(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readCodeArtifacts(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readCodeArtifact(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readFiles(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        readFile(read: KnowledgeReadContext) Promise~KnowledgeToolResult~
        executeKnowledgeRead(Signature150)
        provenance(context: KnowledgeToolContext, request: Type10) Type275
        effectiveCommit(context: KnowledgeToolContext, request: Type10) Type162
        updateProvenance(Signature151)
        beforeMutation(beforeWrite: Type276, signal: AbortSignal) Promise~void~
        memoryInProject(Signature152)
        entityInProject(Signature153)
        hydrateEntities(Signature154)
        validateAttachments(Signature155)
        compactString(value: unknown) unknown
        compactObjectEntry(key: string, value: unknown, depth: number) unknown
        compactWriteValue(value: unknown, depth: unknown) unknown
        writeResult(value: unknown, operation: string) KnowledgeToolResult
        createMemory(Signature156)
        createEntity(Signature157)
        createDocument(Signature158)
        createCodeArtifact(Signature159)
        replacementMemory(write: KnowledgeWriteContext) Promise~Memory~
        updateMemory(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        supersedeMemory(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        linkMemories(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        updateEntity(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        linkEntityMemory(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        createRelationship(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        updateDocument(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        updateCodeArtifact(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        executeKnowledgeWrite(Signature160)
    }
    class c0219["KnowledgeAttachmentIds"] {
        <<interface>>
        documentIds: number[]
        codeArtifactIds: number[]
    }
    class c0220["KnowledgeCodeArtifactPlan"] {
        <<interface>>
        key: string
        existingId: number
        input: CodeArtifactInput
    }
    class c0221["KnowledgeDocumentPlan"] {
        <<interface>>
        key: string
        existingId: number
        input: DocumentInput
    }
    class c0222["KnowledgeEntityMemoryLinkPlan"] {
        <<interface>>
        entityKey: string
    }
    class c0223["KnowledgeEntityPlan"] {
        <<interface>>
        key: string
        existingId: number
        input: EntityInput
    }
    class c0224["KnowledgeMemoryReader"] {
        <<type_alias>>
        alias: Type262
    }
    class c0225["KnowledgeRelationshipPlan"] {
        <<interface>>
        key: string
        existingId: number
        sourceEntityKey: string
        targetEntityKey: string
        input: EntityRelationshipInput
    }
    class c0226["KnowledgeWriteCheckpoint"] {
        <<type_alias>>
        alias: Type277
    }
    class c0227["KnowledgeWriteGuard"] {
        <<type_alias>>
        alias: Type87
    }
    class c0228["KnowledgeWritePlan"] {
        <<interface>>
        operationId: string
        projectId: number
        memoryId: number
        expectedClaim: Type278
        attachResources: boolean
        existingDocumentIds: number[]
        existingCodeArtifactIds: number[]
        entities: KnowledgeEntityPlan[]
        documents: KnowledgeDocumentPlan[]
        codeArtifacts: KnowledgeCodeArtifactPlan[]
        relationships: KnowledgeRelationshipPlan[]
        entityMemoryLinks: KnowledgeEntityMemoryLinkPlan[]
        linkedMemoryIds: number[]
    }
    class c0229["KnowledgeWriteReceipt"] {
        <<interface>>
        key: string
        id: number
        occurrence: number
    }
    class c0230["KnowledgeWriteSave"] {
        <<type_alias>>
        alias: Type87
    }
    class c0231["KnowledgeWriteState"] {
        <<interface>>
        failure: Type279
        instructionId: string
        entities: KnowledgeWriteReceipt[]
        documents: KnowledgeWriteReceipt[]
        codeArtifacts: KnowledgeWriteReceipt[]
        relationships: KnowledgeWriteReceipt[]
        entityMemoryLinks: string[]
        linkedMemories: string[]
        attachmentsApplied: boolean
        pendingCreates: string[]
    }
    class c0232["KnowledgeWriter"] {
        <<class>>
        constructor(Signature161)
        -client: WriteClient
        -readMemory: KnowledgeMemoryReader
        -assertCanWrite: Type42
        -attachmentMemory(plan: KnowledgeWritePlan, signal: AbortSignal) Promise~Memory~
        -recordCreateFailure(Signature162)
        -createOnce(Signature163)
        -writeEntity(Signature164)
        -writeEntities(Signature165)
        -writeDocument(Signature166)
        -writeDocuments(Signature167)
        -writeCodeArtifact(Signature168)
        -writeCodeArtifacts(Signature169)
        -requestedAttachmentIds(Signature170)
        -attachmentIds(memory: Memory, requested: KnowledgeAttachmentIds) KnowledgeAttachmentIds
        -attachmentsDiffer(memory: Memory, ids: KnowledgeAttachmentIds) boolean
        -attachmentPatch(ids: KnowledgeAttachmentIds) Type282
        -writeConnection(Signature171)
        -writeAttachments(Signature172)
        -writeRelationship(Signature173)
        -writeRelationships(Signature174)
        -writeEntityMemoryLink(Signature175)
        -writeEntityMemoryLinks(Signature176)
        -writeLinkedMemory(Signature177)
        -writeLinkedMemories(Signature178)
        execute(Signature179)
    }
    class c0233["ResourceSlot"] {
        <<type_alias>>
        alias: Type284
        occurrence: number
    }
    class c0234["WriteClient"] {
        <<type_alias>>
        alias: Type285
    }
    class c0235["src/knowledge-write.ts"] {
        <<module>>
        resourceSlots(resources: T[]) ResourceSlot~T~[]
        copyState(value: KnowledgeWriteState) KnowledgeWriteState
        positiveId(value: unknown) value is number
        stateWithNumber(Signature180)
        stateId(values: KnowledgeWriteReceipt[], key: string, occurrence: unknown) Type38
        selectedIds(values: KnowledgeWriteReceipt[], resources: Type286) number[]
        uniqueIds(values: number[]) number[]
        sameIds(left: Type171, right: number[]) boolean
        receipts(value: unknown) KnowledgeWriteReceipt[]
        normalizedState(previous: Partial~KnowledgeWriteState~) KnowledgeWriteState
        hasValue(values: string[], value: string) boolean
        instructionId(plan: KnowledgeWritePlan) string
    }
    class c0236["DiagnosticLogger"] {
        <<interface>>
        +emit(level: Type114, event: string, data: Type10) void
        +flush() Promise~void~
    }
    class c0237["FileLogLevel"] {
        <<type_alias>>
        alias: Type287
    }
    class c0238["FileLogger"] {
        <<class>>
        filePath: string
        -level: FileLogLevel
        -pending: unknown
        -generation: unknown
        -failed: unknown
        -closed: unknown
        -warned: unknown
        -maxEventBytes: number
        -maxFileBytes: number
        -maxFiles: number
        -fileBytes: unknown
        -fileCount: unknown
        -pendingBytes: unknown
        -debugPendingBytes: unknown
        constructor(options: Type288) unknown
        -options: Type288
        setLevel(level: FileLogLevel) void
        emit(level: Type114, event: string, data: Type10) void
        -enqueue(level: Type114, event: string, data: Type10) void
        -encode(level: Type114, row: Type10) Type289
        -fitLine(row: Type10) string
        -write(lines: string[], trace: boolean, generation: number) Promise~void~
        -traceLines(row: Type10, payload: string) Type163
        -traceFileCount(lines: string[], used: unknown) number
        -rotate() Promise~void~
        -warn(error: unknown) void
        close() Promise~void~
        flush() Promise~void~
    }
    class c0239["src/logging.ts"] {
        <<module>>
        processExited(pid: number) boolean
        listLogFiles(directory: string) unknown
        pruneDirectory(directory: string, current: Type53) Promise~void~
        limit(value: Type38, fallback: number) number
        excludeCredentials(value: unknown) unknown
        correlation(data: unknown) Type10
    }
    class c0240["src/memory-context.ts"] {
        <<module>>
        storedMemoryContext(context: string) string
        replacementMemoryContext(context: string) string
        replacementMemoryInput(input: MemoryInput) MemoryInput
    }
    class c0241["CompactedMemoryHistory"] {
        <<interface>>
        summary: string
        retainedMessages: Message[]
        condensedPriorSummary: boolean
    }
    class c0242["ContextWindowError"] {
        <<class>>
    }
    class c0243["MemoryHistorySummaryOptions"] {
        <<interface>>
        model: Model~any~
        compactionSettings: CompactionSettings
        contextLimitTokens: number
        signal: AbortSignal
        sessionId: string
        complete: SummaryCompletion
    }
    class c0244["MemoryTaskContext"] {
        <<class>>
        -settings: typeof DEFAULT_COMPACTION_SETTINGS
        -contextWindow: number
        -originalHistory: Set~Message~
        -compactedHistory: CompactedMemoryHistory
        -summaryMessage: Message
        constructor(Signature181)
        -model: Model~any~
        -task: Message
        getCompactedHistory() Type291
        prepare(Signature182)
        prepareCapture(Signature183)
        -prepareContext(Signature184)
        -applyCondensedSummary(context: Context, summary: string, previousSize: number) number
        -applySummary(Signature185)
        -outputAllowance(context: Context) number
    }
    class c0245["SummaryCompletion"] {
        <<type_alias>>
        alias: Type294
    }
    class c0246["src/model-context.ts"] {
        <<module>>
        objectRecord(value: unknown) Type179
        modelEvidence(record: unknown, options: Type295) unknown
        evidenceMessage(Signature186)
        evidencePageContent(page: ModelEvidencePage) Type296
        textTokens(text: string) number
        contextTokens(context: Context) number
        assertFits(Signature187)
        validatePositiveSafeInteger(value: unknown, label: string) number
        entriesFor(messages: Message[]) SessionMessageEntry[]
        recentCutIndex(messages: Message[], keepRecentTokens: number) number
        assertImageSupport(context: Context, model: Model~any~) void
        summaryEvidence(message: Message, index: number) UserMessage
        privateContextWindow(model: Model~any~, contextLimitTokens: unknown) number
        compactedSummaryMessage(summary: string, timestamp: unknown) UserMessage
        compactionSettings(settings: CompactionSettings) typeof DEFAULT_COMPACTION_SETTINGS
        outputCeiling(Signature188)
        summaryReplyAllowance(Signature189)
        summaryBudget(model: Model~any~, settings: typeof DEFAULT_COMPACTION_SETTINGS) Type297
        shouldCondenseSummary(Signature190)
        summaryFocusInstructions(targetTokens: number, updating: boolean) string
        resolvedOutputAllowance(Signature191)
        smallerSummaryBatch(messages: Message[], count: number) number
        condenseMemorySummary(Signature192)
        summarizeMemoryHistory(Signature193)
    }
    class c0247["MemoryModelHeaderTransform"] {
        <<type_alias>>
        alias: Type299
    }
    class c0248["ModelPickerContext"] {
        <<interface>>
        modelRegistry: Type300
        scopedModels: Type301
    }
    class c0249["ModelRegistryPort"] {
        <<interface>>
        +find(provider: string, modelId: string) Type239
        +complete(Signature194)
    }
    class c0250["PiMemoryModel"] {
        <<class>>
        version: string
        -classificationTimeoutMs: number
        -sessionId: string
        -transformHeaders: MemoryModelHeaderTransform
        -logger: DiagnosticLogger
        -compactionSettings: CompactionSettings
        -contextLimitTokens: number
        constructor(Signature195)
        -registry: ModelRegistryPort
        -selection: ModelSelection
        complete(request: ModelRequest) Promise~unknown~
        prepareCapture(request: ModelRequest) Type193
        -emit(level: Type114, event: string, request: ModelRequest, data: Type10) void
        -completeRequest(request: ModelRequest, preparationOnly: unknown) Promise~unknown~
        -completeAttempt(Signature196)
        -executeRead(Signature197)
        -validateSubmission(submission: ModelSubmissionTool, tool: Tool, call: ToolCall) unknown
        -completeWithSubmission(Signature198)
    }
    class c0251["PiMemoryModelOptions"] {
        <<interface>>
        logger: DiagnosticLogger
        classificationTimeoutMs: number
        timeoutMs: number
        sessionId: string
        transformHeaders: MemoryModelHeaderTransform
        compactionSettings: CompactionSettings
        contextLimitTokens: number
    }
    class c0252["RequestDeadline"] {
        <<interface>>
        controller: AbortController
        callerAbort: Promise~never~
        timeout: Promise~never~
        timedOut: boolean
        providerCalls: number
        compactionCalls: number
        +cleanup() void
    }
    class c0253["src/model.ts"] {
        <<module>>
        serializeInput(input: unknown) string
        ensureCompletionFinished(Signature199)
        modelLabel(model: ModelSelection) string
        isOpenCodeModel(model: Model~any~) boolean
        openCodeSessionHeaders(model: Model~any~, sessionId: Type162) Type304
        requestTimeout(request: ModelRequest, classificationTimeoutMs: number) number
        requestOptions(Signature200)
        textBlock(text: string) TextContent
        submissionTool(submission: Type306) Tool
        toolCalls(message: AssistantMessage) ToolCall[]
        rejectionText(error: unknown) string
        sanitizedAssistantForHistory(message: AssistantMessage) AssistantMessage
        errorToolResult(call: ToolCall, error: string) ToolResultMessage
        appendCallCountCorrection(Signature201)
        requestDeadline(request: ModelRequest, timeoutMs: number) RequestDeadline
        throwRequestFailure(Signature202)
        resolveMemoryModel(Signature203)
        modelSelectionFromModel(model: Model~any~) ModelSelection
        availableMemoryModels(ctx: ModelPickerContext) Model~any~[]
    }
    class c0254["src/privacy.ts"] {
        <<module>>
        sanitizeText(text: string) string
        diagnosticMessage(error: unknown) string
        errorMessage(error: unknown) string
        hasSensitiveData(text: string) boolean
        isMemoryOperation(toolName: string) boolean
        sanitizeValue(value: unknown) unknown
    }
    class c0255["AgentProjectInitInput"] {
        <<interface>>
        name: string
        description: string
        projectId: number
    }
    class c0256["ProjectInitError"] {
        <<class>>
    }
    class c0257["src/project-init.ts"] {
        <<module>>
        existingMapping(projects: Project[], repoName: string) Type308
        validateAgentProjectDetails(repoName: string, input: AgentProjectInitInput) ProjectInput
        promptNewProject(ctx: ExtensionContext, repoName: string) Type309
        promptExistingProject(Signature204)
        initialiseProject(Signature205)
        initialiseProjectForAgent(Signature206)
    }
    class c0258["DurableQueueStore"] {
        <<class>>
        filePath: string
        lockPath: string
        -directory: string
        -instanceId: string
        -endpoint: string
        -accountId: string
        -staleLockMs: number
        -staleJobMs: number
        -maxAttempts: number
        -retentionMs: number
        -now: Type110
        -snapshotPrefix: string
        constructor(options: Type311) unknown
        -defaultIdentity() QueueIdentity
        -ensureDirectory() Promise~void~
        -snapshotPath(digest: string) string
        -syncDirectory() Promise~void~
        -readSnapshot(digest: string) Promise~SnapshotPayload~
        -storeSnapshot(payload: SnapshotPayload) Promise~string~
        -hydrateJob(job: StoredQueueJob) Promise~QueueJob~
        -releaseTerminalSnapshot(state: QueueState, job: StoredQueueJob) void
        -appendInspections(job: StoredQueueJob, additions: EvidenceEntry[]) Promise~void~
        -collectSnapshots(state: QueueState) Promise~void~
        -readState() Promise~QueueState~
        -writeState(state: QueueState) Promise~void~
        -acquireFileLock(path: string) Promise~FileLock~
        -recoverExistingLock(path: string, error: unknown) Promise~void~
        -createFileLock(path: string, token: string) Promise~FileLock~
        -releaseFileLock(path: string, token: string) Promise~void~
        -removeAbandonedLock(path: string) Promise~void~
        -withFileLock(path: string, operation: Type3) Promise~T~
        -withMutationFileLock(operation: Type3) Promise~T~
        -mutate(operation: Type312) Promise~T~
        -pruneFailedJobs(state: QueueState) boolean
        -prune(state: QueueState) void
        -updateWatermark(state: QueueState, update: WatermarkAdvance) QueueWatermark
        enqueue(snapshot: CaptureSnapshot) Promise~QueueEnqueueResult~
        enqueueSnapshot(snapshot: CaptureSnapshot) Promise~QueueEnqueueResult~
        advanceWatermark(update: Type313) Promise~QueueWatermark~
        getWatermark(sessionId: string, branchId: string) Promise~QueueWatermark~
        resolveBranchId(Signature207)
        currentWatermark(context: Type152) Promise~QueueWatermark~
        completeProjectDiscovery(context: Type314) Promise~void~
        listPending(identity: QueueIdentity) Promise~QueueJob[]~
        listJobs(identity: QueueIdentity) Promise~QueueJob[]~
        listJobMetadata(identity: QueueIdentity) Promise~QueueJobMetadata[]~
        getJob(jobId: string) Type137
        refreshCaptureHistory(jobId: string) Type315
        -reusableHistory(snapshot: CaptureSnapshot, watermark: QueueWatermark) Type316
        hasClaimableWork(identity: QueueIdentity, excludeBranches: Type317) Promise~boolean~
        claimNext(identity: QueueIdentity, branch: Type318, onDiscarded: Type319) Type137
        -matchesBranch(job: QueueJob, branch: Type320) boolean
        -runningJobCanBeRecovered(job: QueueJob, currentTime: number) boolean
        -claimJob(job: QueueJob) void
        releaseProgress(jobId: string, replenishModelCalls: unknown) Promise~void~
        cancel(Signature208)
        checkpoint(jobId: string, patch: QueueCheckpoint) Promise~QueueJob~
        checkpoint(jobId: string, candidateId: string, outcome: unknown) Promise~QueueJob~
        checkpoint(jobId: string, patchOrCandidate: Type321, outcome: unknown) Promise~QueueJob~
        -compactJobSnapshot(Signature209)
        -recordCompletedCapture(state: QueueState, job: StoredQueueJob) Promise~void~
        -applyCheckpointPatch(job: StoredQueueJob, patch: QueueCheckpoint) void
        complete(jobId: string) Promise~QueueJob~
        addConflict(conflict: PendingConflict) Promise~PendingConflict~
        getConflict(conflictId: string) Type322
        pendingConflicts(Signature210)
        listPendingConflicts(Signature211)
        markConflictHandedOff(conflictId: string, entryId: string) Promise~void~
        updateConflict(Signature212)
        withWorkerLock(identity: QueueIdentity, branch: Type318, operation: Type3) Type263
        close() Promise~void~
    }
    class c0259["DurableQueueStoreOptions"] {
        <<interface>>
        directory: string
        filePath: string
        lockPath: string
        instanceId: string
        endpoint: string
        accountId: string
        staleLockMs: number
        staleJobMs: number
        maxAttempts: number
        retentionMs: number
        now: Type110
    }
    class c0260["FileLock"] {
        <<interface>>
        token: string
        +release() Promise~void~
    }
    class c0261["HistoryCache"] {
        <<interface>>
        digest: string
        throughEntryId: string
        entryIds: string[]
    }
    class c0262["PendingConflict"] {
        <<interface>>
        id: string
        jobId: string
        candidateId: string
        binding: QueueIdentity
        sessionId: string
        branchId: string
        context: WorkContext
        destinationProjectId: number
        oldMemoryId: number
        oldMemoryIds: number[]
        oldClaim: string
        newClaim: string
        oldMemory: unknown
        candidate: unknown
        sourceEntryIds: string[]
        evidence: string[]
        partial: boolean
        reason: string
        status: Type323
        handoffEntryId: string
        replacementId: number
        uncertainWrite: string
        supersession: SupersessionReceipt
        replacement: Type324
        resolution: unknown
        createdAt: string
        updatedAt: string
    }
    class c0263["QueueBusyError"] {
        <<class>>
        constructor(path: string) unknown
    }
    class c0264["QueueCheckpoint"] {
        <<interface>>
        status: QueueJobStatus
        callCount: number
        extractedCandidates: unknown[]
        candidateOutcomes: Type10
        submissionRejections: string[]
        lastError: string
        startedAt: string
        supersession: SupersessionReceipt
        inspectionEntries: EvidenceEntry[]
        compactedConversation: CompactedConversation
    }
    class c0265["QueueEnqueueResult"] {
        <<interface>>
        queued: boolean
        jobId: string
        reason: string
        historyError: string
    }
    class c0266["QueueIdentity"] {
        <<interface>>
        instanceId: string
        endpoint: string
        accountId: string
    }
    class c0267["QueueJob"] {
        <<interface>>
        id: string
        dedupeKey: string
        binding: QueueIdentity
        snapshot: CaptureSnapshot
        status: QueueJobStatus
        attempts: number
        callCount: number
        resumeAttempt: boolean
        extractedCandidates: unknown[]
        candidateOutcomes: Type10
        submissionRejections: string[]
        lastError: string
        uncertainWrite: string
        supersession: SupersessionReceipt
        createdAt: string
        updatedAt: string
        startedAt: string
        ownerPid: number
    }
    class c0268["QueueJobMetadata"] {
        <<interface>>
        snapshot: Type325
    }
    class c0269["QueueJobStatus"] {
        <<type_alias>>
        alias: Type326
    }
    class c0270["QueueState"] {
        <<interface>>
        version: Type327
        jobs: StoredQueueJob[]
        conflicts: PendingConflict[]
        watermarks: Type328
    }
    class c0271["QueueWatermark"] {
        <<interface>>
        sessionId: string
        branchId: string
        lastEntryId: string
        capturedThroughEntryId: string
        consideredEntryIds: string[]
        snapshotIds: string[]
        dedupeKeys: string[]
        historyDigest: string
        historyThroughEntryId: string
        historyEntryIds: string[]
        historyAlternatives: HistoryCache[]
        updatedAt: string
    }
    class c0272["SnapshotPayload"] {
        <<type_alias>>
        alias: Type329
        historyEntryIds: string[]
        replacedSummaryDigests: string[]
    }
    class c0273["StoredQueueJob"] {
        <<interface>>
        snapshotDigest: string
        inspectionDigest: string
    }
    class c0274["SupersessionReceipt"] {
        <<interface>>
        oldMemoryId: number
        replacementId: number
        operation: Type330
        status: Type75
    }
    class c0275["WatermarkAdvance"] {
        <<interface>>
        sessionId: string
        branchId: string
        entryIds: string[]
        finalEntryId: string
        snapshotId: string
        dedupeKey: string
    }
    class c0276["src/queue.ts"] {
        <<module>>
        summaryTextDigest(text: string) string
        jsonSnapshot(value: T) T
        nowIso(now: Type110) string
        contextKey(sessionId: string, branchId: string) string
        dedupeKey(snapshot: CaptureSnapshot) string
        jobIdFor(key: string) string
        scrubDiagnostic(value: string) string
        outcomeRecord(value: unknown) Type10
        interruptedWrite(job: QueueJob) boolean
        releaseCompletedArtifacts(job: StoredQueueJob) void
        normaliseState(value: unknown) QueueState
        validateInspectionEntry(input: EvidenceEntry, reserved: Set~string~) void
        isProcessAlive(pid: unknown) boolean
        identityMatches(job: QueueJob, identity: QueueIdentity) boolean
        conflictIdentityMatches(conflict: PendingConflict, identity: QueueIdentity) boolean
        shouldRetain(timestamp: string, now: number, retentionMs: number) boolean
        diagnosticError(error: unknown) string
        recordId(value: unknown) Type162
        orderedSourceEntryIds(snapshot: CaptureSnapshot) Type163
        summaryCursor(snapshot: CaptureSnapshot) Type331
        cursorComparison(candidate: Type332, current: Type333) Type38
        clearHistoryCache(watermark: QueueWatermark) void
        historyCaches(watermark: QueueWatermark) HistoryCache[]
        setHistoryCaches(watermark: QueueWatermark, caches: HistoryCache[]) void
    }
    class c0277["DeadlineSignal"] {
        <<interface>>
        signal: AbortSignal
        finish: Type42
        pause: Type42
        resume: Type42
        expired: Type53
        diagnostic: Type334
    }
    class c0278["DeeperRecallRequest"] {
        <<interface>>
        query: string
        context: WorkContext
        scope: Scope
        signal: AbortSignal
        deadlineMs: number
        projects: Project[]
    }
    class c0279["RecallPlan"] {
        <<interface>>
        search: boolean
        queries: string[]
        queryIntent: string
        entities: string[]
        repositorySpecific: boolean
        projectId: number
    }
    class c0280["RecallRequest"] {
        <<interface>>
        diagnosticContext: Type335
        prompt: string
        context: WorkContext
        scope: Scope
        classificationPolicy: string
        recallPolicy: string
        signal: AbortSignal
        deadlineMs: number
        authorizeProject: Type336
        projects: Project[]
        sessionContext: EvidenceEntry[]
        onPlan: Type337
    }
    class c0281["RecallResult"] {
        <<interface>>
        text: string
        historicalText: string
        handlingPolicy: string
        memoryIds: number[]
        scope: Scope
        reason: string
        toolError: string
        toolErrorFromForgetful: boolean
        diagnostic: string
        debugTrace: string
        reviewValidationDebug: string
        entityIds: number[]
        relationshipIds: number[]
        documentIds: number[]
        codeArtifactIds: number[]
        fileIds: number[]
    }
    class c0282["RecallService"] {
        <<class>>
        -defaultDeadlineMs: number
        -failureThreshold: number
        -cooldownMs: number
        -now: Type338
        -knowledge: KnowledgeReadService
        -concurrency: number
        -failures: unknown
        -openedAt: Type38
        constructor(Signature213)
        -client: ForgetfulClient
        -model: MemoryModelClient
        recall(request: RecallRequest) Promise~RecallResult~
        -recallReadTool(Signature214)
        -finishFailure(Signature215)
        -finishReview(Signature216)
        deeper(request: DeeperRecallRequest) Promise~RecallResult~
        -memoryInScope(memory: Memory, scope: Scope, projectId: number) boolean
        -optionalKnowledge(Signature217)
        -resultWithKnowledge(Signature218)
        -plannerInput(request: RecallRequest) unknown
        -authorizeProjectSelection(Signature219)
        -requestsDifferentProject(Signature220)
        -searchMemories(Signature221)
        -searchFailure(error: unknown) unknown
        -searchRequest(Signature222)
        -queryContext(plan: RecallPlan) string
        -resolveScope(Signature223)
        -contextProjectResolution(context: WorkContext) ScopeResolution
        -matchResolution(matches: Project[]) ScopeResolution
        -ensureLive(deadline: DeadlineSignal) void
        -empty(scope: Scope, reason: string) RecallResult
        -circuitOpen() boolean
        -recordFailure() void
        -recordSuccess() void
    }
    class c0283["RecallServiceOptions"] {
        <<interface>>
        concurrency: number
        deadlineMs: number
        circuitFailureThreshold: number
        circuitCooldownMs: number
        now: Type338
    }
    class c0284["ReviewValidationError"] {
        <<class>>
        constructor(message: string, debug: string) unknown
        debug: string
    }
    class c0285["ScopeResolution"] {
        <<interface>>
        projectId: number
        project: Project
        reason: string
    }
    class c0286["SearchOutcome"] {
        <<interface>>
        memories: Memory[]
        failed: boolean
        diagnostic: string
        failure: unknown
    }
    class c0287["src/recall.ts"] {
        <<module>>
        isForgetfulResponseError(error: unknown) Type343
        isObject(value: unknown) Type179
        plannerString(value: unknown, field: string, required: unknown) string
        positiveInteger(value: unknown, field: string) number
        abortError() Error
        isAbort(error: unknown) boolean
        failureReason(deadline: DeadlineSignal, callerSignal: AbortSignal) string
        exceptionDiagnostic(stage: string, error: unknown) string
        trim(value: string, max: number) string
        repositoryIdentity(context: WorkContext) Type162
        repoAwareQuery(query: string, context: WorkContext, repositorySpecific: boolean) string
        availableProjects(context: WorkContext, supplied: Project[]) Project[]
        createDeadlineSignal(callerSignal: Type254, deadlineMs: number) DeadlineSignal
        raceAbort(promise: Promise~T~, signal: AbortSignal) Promise~T~
        parseQueries(value: unknown, search: boolean) string[]
        parseEntities(value: unknown) string[]
        parsePlan(value: unknown) RecallPlan
        validateMemory(value: unknown) Type344
        formatRecall(Signature224)
        reviewSources(result: Partial~RecallResult~) Type346
        sourceLabels(sources: ReturnType~typeof reviewSources~) string[]
        boundDebugText(value: string, max: number, marker: string) string
        reviewerOutputText(value: unknown) string
        reviewMismatchDirection(value: unknown) Type162
        reviewValidationDebug(Signature225)
        submissionAttemptTrace(rejections: string[], exhausted: unknown, label: Type347) string
        parseReview(value: unknown, candidates: RecallResult) Type348
        recallReviewSubmission(Signature226)
        sanitizePolicy(value: string) string
    }
    class c0288["src/repository.ts"] {
        <<module>>
        repositoryName(value: string) string
    }
    class c0289["SetupHelp"] {
        <<interface>>
        newInstance: boolean
        route: Type350
    }
    class c0290["src/setup.ts"] {
        <<module>>
        promptSetupHelp(ctx: ExtensionContext) Type351
        buildSetupPrompt(help: SetupHelp, agentDir: string, settingsPath: string) string
    }
    class c0291["CaptureSnapshotWithStatus"] {
        <<interface>>
        finalStopReason: string
    }
    class c0292["MessageRecord"] {
        <<interface>>
        role: unknown
        content: unknown
        toolName: unknown
        isError: unknown
        stopReason: unknown
        toolCallId: unknown
        details: unknown
    }
    class c0293["SnapshotOptions"] {
        <<interface>>
        session: SnapshotSessionReader
        context: WorkContext
        instanceId: string
        mode: CaptureMode
        scope: Scope
        policy: string
        modelVersion: string
        afterEntryId: Type11
        baselineEntryId: Type11
        branchId: string
        createdAt: string
        leafEntryId: string
        excludedEvidenceEntryIds: readonly string[]
        includeToolEvidence: Type352
    }
    class c0294["SnapshotResult"] {
        <<type_alias>>
        alias: Type353
        snapshot: CaptureSnapshotWithStatus
        status: Type354
        finalEntryId: string
        reason: string
        status: Type355
    }
    class c0295["SnapshotSessionReader"] {
        <<interface>>
        +getSessionId() string
        +getLeafId() Type11
        +getBranch(fromId: string) SessionEntry[]
    }
    class c0296["src/snapshot.ts"] {
        <<module>>
        isRecord(value: unknown) Type179
        asMessage(entry: SessionEntry) Type356
        contentText(content: unknown) string
        safeText(text: string) string
        sanitizeConversation(value: unknown) unknown
        sanitizeCaptureConversation(conversation: readonly unknown[]) unknown[]
        sanitizeCaptureSnapshot(snapshot: CaptureSnapshot) CaptureSnapshot
        conversationForEntry(entry: SessionEntry) unknown
        rootId(branch: SessionEntry[], fallback: string) string
        snapshotId(sessionId: string, branchId: string, finalEntryId: string) string
        deltaStartIndex(Signature227)
        toolEvidence(id: string, message: MessageRecord, includeToolEvidence: Type358) Type357
        evidenceForEntry(entry: SessionEntry, includeToolEvidence: Type359) Type357
        lastAssistantEntry(entries: SessionEntry[]) Type360
        collectEvidence(entries: SessionEntry[], includeToolEvidence: Type358) EvidenceEntry[]
        captureSummaryRecord(history: CaptureHistorySummary) unknown
        captureConversation(snapshot: CaptureSnapshot) readonly unknown[]
        compactCaptureSnapshot(Signature228)
        reuseCaptureHistory(snapshot: CaptureSnapshot, history: Type361) CaptureSnapshot
        buildCaptureSnapshot(options: SnapshotOptions) SnapshotResult
    }
    class c0297["SourceInspectionError"] {
        <<interface>>
        name: string
        message: string
        code: string
    }
    class c0298["SourceInspectionRequest"] {
        <<type_alias>>
        alias: Type362
        path: string
        path: never
        url: never
        url: string
    }
    class c0299["SourceInspectionResult"] {
        <<type_alias>>
        alias: Type363
        status: Type364
        identifier: string
        content: string
        observedAt: string
        contentHash: string
        sanitized: boolean
        page: Type365
        source_repo: string
        source_files: string[]
        source_url: string
        encoding_version: string
        fileState: Type366
        provenanceError: SourceInspectionError
        httpStatus: number
        status: Type367
        observedAt: string
        error: SourceInspectionError
        source_url: string
        httpStatus: number
        httpStatusText: string
        body: string
    }
    class c0300["SourceInspector"] {
        <<class>>
        -root: Type368
        constructor(options: SourceInspectorOptions) unknown
        -options: SourceInspectorOptions
        inspect(input: unknown, signal: AbortSignal) Promise~SourceInspectionResult~
        -inspectUrl(request: Type369, signal: AbortSignal) Promise~SourceInspectionResult~
        -getUrl(url: URL, allowLoopback: boolean, signal: AbortSignal) Type370
        -check(signal: AbortSignal) void
        -readFile(cwd: string, path: string, signal: AbortSignal) Promise~Buffer~
        -provenance(cwd: string, path: string, bytes: Buffer, signal: AbortSignal) unknown
        -git(cwd: string, args: string[], signal: AbortSignal) Promise~string~
    }
    class c0301["SourceInspectorOptions"] {
        <<interface>>
        cwd: string
        repoName: string
        canRead: Type53
    }
    class c0302["src/source-inspection.ts"] {
        <<module>>
        loopback(host: string) boolean
        validateUrl(url: URL) string
        validateAddress(address: string, allowLoopback: boolean) void
        errorDetails(error: unknown) SourceInspectionError
        sourceContent(bytes: Buffer, request: SourceInspectionRequest) unknown
        requireInside(cwd: string, path: string) void
    }
    c0000 ..> c0186 : defaultExtension() calls createForgetfulExtension()
    c0003 ..> c0004 : setLabel() calls refresh()
    c0003 ..> c0083 : dispose() calls stop()
    c0004 --> c0003 : field loader
    c0004 ..> c0003 : 4 relationships (see list)
    c0004 ..> c0004 : 3 relationships (see list)
    c0004 ..> c0083 : refresh() calls now()
    c0005 ..> c0005 : 9 relationships (see list)
    c0005 ..> c0006 : 36 relationships (see list)
    c0005 ..|> c0032 : implements
    c0005 ..> c0033 : 7 relationships (see list)
    c0005 ..> c0149 : type in plans
    c0005 ..> c0151 : type in capabilities
    c0005 ..> c0154 : type in plan
    c0005 ..> c0155 : type in plans
    c0005 ..> c0156 : 2 relationships (see list)
    c0005 ..> c0157 : type in task
    c0005 ..> c0159 : type in tasks
    c0005 ..> c0191 : projects() calls parseProjectsPage()
    c0005 --> c0192 : field options
    c0005 ..> c0192 : type in constructor
    c0005 --> c0195 : field transport
    c0005 ..> c0195 : 7 relationships (see list)
    c0005 ..> c0208 : clean() calls clean()
    c0005 ..> c0254 : 2 relationships (see list)
    c0006 ..> c0006 : 17 relationships (see list)
    c0006 ..> c0158 : type in taskRecord
    c0006 ..> c0196 : invalid() constructs ForgetfulSchemaError
    c0007 ..|> c0031 : implements
    c0007 ..> c0105 : 3 relationships (see list)
    c0008 --> c0013 : field ctx
    c0008 --> c0034 : field state
    c0009 --> c0011 : field hits
    c0011 --> c0012 : field action
    c0013 --> c0015 : field text
    c0014 --> c0012 : field action
    c0016 ..> c0008 : 2 relationships (see list)
    c0016 ..> c0009 : 2 relationships (see list)
    c0016 ..> c0010 : 2 relationships (see list)
    c0016 ..> c0011 : 3 relationships (see list)
    c0016 ..> c0013 : 25 relationships (see list)
    c0016 ..> c0014 : 5 relationships (see list)
    c0016 ..> c0015 : 2 relationships (see list)
    c0016 ..> c0016 : 66 relationships (see list)
    c0016 ..> c0021 : 16 relationships (see list)
    c0016 ..> c0030 : 4 relationships (see list)
    c0016 ..> c0034 : 18 relationships (see list)
    c0016 ..> c0148 : 7 relationships (see list)
    c0016 ..> c0155 : 6 relationships (see list)
    c0016 ..> c0159 : 2 relationships (see list)
    c0016 ..> c0160 : type in resolveDoneExpanded
    c0016 ..> c0162 : type in renderProgressBar
    c0016 ..> c0164 : 11 relationships (see list)
    c0016 ..> c0287 : wrapMultiline() calls trim()
    c0018 ..> c0003 : command() calls refresh()
    c0018 ..> c0016 : status() calls timestamp()
    c0018 ..> c0018 : 34 relationships (see list)
    c0018 ..> c0019 : 2 relationships (see list)
    c0018 ..> c0021 : 4 relationships (see list)
    c0018 ..> c0024 : 8 relationships (see list)
    c0018 ..> c0034 : type in display
    c0018 --> c0035 : field controller
    c0018 ..> c0035 : type in constructor
    c0018 ..> c0186 : 3 relationships (see list)
    c0018 ..> c0287 : command() calls trim()
    c0019 ..> c0003 : handleInput() calls refresh()
    c0019 --> c0011 : field hitRegions
    c0019 ..> c0012 : type in applyMouseAction
    c0019 ..> c0013 : 2 relationships (see list)
    c0019 ..> c0016 : 8 relationships (see list)
    c0019 ..> c0017 : 2 relationships (see list)
    c0019 ..> c0018 : 11 relationships (see list)
    c0019 ..> c0019 : 27 relationships (see list)
    c0019 ..> c0020 : type in constructor
    c0019 ..> c0021 : 2 relationships (see list)
    c0019 ..> c0024 : 12 relationships (see list)
    c0019 ..> c0034 : 13 relationships (see list)
    c0019 --> c0035 : field controller
    c0019 ..> c0148 : type in lastVisibleOpenTask
    c0019 ..> c0160 : type in lastVisibleOpenTask
    c0019 ..> c0164 : 3 relationships (see list)
    c0020 --> c0035 : field controller
    c0021 ..> c0016 : renderPlanningPanel() calls renderCompactPanel()
    c0021 ..> c0034 : type in renderPlanningPanel
    c0021 ..> c0254 : text() calls sanitizeText()
    c0022 --> c0029 : field detailError
    c0022 --> c0034 : field planTasks
    c0022 --> c0154 : field planDetail
    c0022 --> c0155 : field plans
    c0022 --> c0157 : field taskDetail
    c0023 --> c0022 : field overview
    c0023 --> c0033 : field planResult
    c0023 --> c0149 : field filter
    c0023 --> c0154 : field planResult
    c0023 --> c0159 : field tasks
    c0024 ..> c0005 : 5 relationships (see list)
    c0024 ..> c0007 : changePanel() calls write()
    c0024 ..> c0022 : 2 relationships (see list)
    c0024 ..> c0023 : type in applyDetails
    c0024 ..> c0024 : 68 relationships (see list)
    c0024 --> c0025 : field options
    c0024 ..> c0025 : type in constructor
    c0024 ..> c0026 : 2 relationships (see list)
    c0024 ..> c0027 : 14 relationships (see list)
    c0024 ..> c0030 : type in buildPlanTasksEntry
    c0024 ..> c0033 : 3 relationships (see list)
    c0024 --> c0034 : field current
    c0024 ..> c0034 : 7 relationships (see list)
    c0024 ..|> c0035 : implements
    c0024 ..> c0083 : 2 relationships (see list)
    c0024 ..> c0149 : 2 relationships (see list)
    c0024 ..> c0155 : 3 relationships (see list)
    c0024 ..> c0159 : 2 relationships (see list)
    c0024 ..> c0164 : 4 relationships (see list)
    c0025 --> c0028 : field clock
    c0025 --> c0031 : field preferences
    c0025 --> c0032 : field reader
    c0026 --> c0029 : field failure
    c0026 ..> c0029 : type in constructor
    c0027 ..> c0022 : type in removePlan
    c0027 ..> c0026 : throwIfCancelled() constructs PlanningReadFailure
    c0027 ..> c0027 : selectTaskId() calls defaultTaskId()
    c0027 ..> c0029 : type in failureAvailability
    c0027 ..> c0034 : 4 relationships (see list)
    c0027 ..> c0159 : 2 relationships (see list)
    c0027 ..> c0164 : defaultTaskId() calls groupedTaskOrder()
    c0030 --> c0029 : field error
    c0030 --> c0152 : field counts
    c0030 --> c0159 : 2 relationships (see list)
    c0032 ..> c0033 : 6 relationships (see list)
    c0032 ..> c0149 : type in plans
    c0032 ..> c0151 : type in capabilities
    c0032 ..> c0154 : type in plan
    c0032 ..> c0155 : type in plans
    c0032 ..> c0156 : type in projects
    c0032 ..> c0157 : type in task
    c0032 ..> c0159 : type in tasks
    c0033 --> c0029 : field error
    c0034 --> c0029 : 2 relationships (see list)
    c0034 --> c0030 : field planTasks
    c0034 --> c0149 : field planFilter
    c0034 --> c0151 : field capability
    c0034 --> c0154 : field planDetail
    c0034 --> c0155 : field plans
    c0034 --> c0156 : field projects
    c0034 --> c0157 : field taskDetail
    c0035 --> c0034 : field state
    c0035 ..> c0034 : type in subscribe
    c0035 ..> c0149 : type in setPlanFilter
    c0037 ..> c0005 : createPlanningRuntime() constructs ApiPlanningReader
    c0037 ..> c0007 : createPlanningRuntime() constructs LocalPlanningPreferences
    c0037 ..> c0018 : 6 relationships (see list)
    c0037 ..> c0024 : 3 relationships (see list)
    c0037 ..> c0083 : createPlanningRuntime() calls now()
    c0037 ..> c0094 : type in createPlanningRuntime
    c0040 ..> c0038 : type in initialCorrectionCycle
    c0040 ..> c0135 : type in captureFailureReport
    c0040 ..> c0147 : correctableCaptureError() calls rejectedHttpError()
    c0040 ..> c0254 : captureFailureReport() calls sanitizeValue()
    c0041 ..> c0041 : mergeFitRule() calls exampleLengths()
    c0041 ..> c0125 : 4 relationships (see list)
    c0042 --> c0043 : 2 relationships (see list)
    c0042 --> c0044 : field decisions
    c0042 --> c0045 : field preservation
    c0042 --> c0046 : field previous
    c0042 --> c0109 : field resources
    c0042 --> c0113 : field resources
    c0042 --> c0128 : 2 relationships (see list)
    c0046 --> c0109 : field codeArtifacts
    c0046 --> c0113 : field documents
    c0046 --> c0116 : field entities
    c0046 --> c0128 : field memory
    c0047 ..> c0004 : 2 relationships (see list)
    c0047 ..> c0039 : authorizedMemory() constructs CaptureSelectionError
    c0047 ..> c0042 : 8 relationships (see list)
    c0047 ..> c0043 : type in executeConnection
    c0047 ..> c0044 : 3 relationships (see list)
    c0047 ..> c0045 : type in validateLinkReviews
    c0047 ..> c0046 : type in preparePreviousConnections
    c0047 ..> c0047 : 10 relationships (see list)
    c0047 ..> c0109 : type in readAttachmentRecords
    c0047 ..> c0113 : type in readAttachmentRecords
    c0047 ..> c0123 : 7 relationships (see list)
    c0047 ..> c0128 : 6 relationships (see list)
    c0047 ..> c0143 : 3 relationships (see list)
    c0047 ..> c0147 : executeConnection() calls rejectedHttpStatus()
    c0047 ..> c0188 : 8 relationships (see list)
    c0047 ..> c0191 : 6 relationships (see list)
    c0047 ..> c0232 : executeConnection() calls execute()
    c0047 ..> c0254 : 5 relationships (see list)
    c0047 ..> c0287 : validateLinkDecisions() calls trim()
    c0048 --> c0143 : field scope
    c0050 --|> c0048 : inherits
    c0052 ..> c0039 : 3 relationships (see list)
    c0052 ..> c0048 : 4 relationships (see list)
    c0052 ..> c0049 : 4 relationships (see list)
    c0052 ..> c0050 : type in preserveMergeConnections
    c0052 ..> c0052 : 8 relationships (see list)
    c0052 ..> c0123 : 5 relationships (see list)
    c0052 ..> c0128 : type in collectMergeConnections
    c0052 ..> c0188 : 7 relationships (see list)
    c0052 ..> c0191 : 2 relationships (see list)
    c0052 ..> c0232 : preserveMergeConnections() calls execute()
    c0053 --> c0060 : field candidates
    c0058 --> c0060 : field candidate
    c0058 --> c0073 : field neighborhood
    c0058 --> c0128 : field overlaps
    c0060 --> c0063 : field codeArtifacts
    c0060 --> c0069 : field documents
    c0060 --> c0071 : field entities
    c0060 --> c0078 : field relationships
    c0061 --> c0059 : field excludeBranches
    c0062 --> c0059 : field deferredBranches
    c0063 --|> c0220 : inherits
    c0064 --> c0055 : field action
    c0064 --> c0081 : field reuse
    c0065 --> c0042 : field linkReview
    c0065 --> c0055 : field action
    c0066 --> c0262 : field status
    c0067 --> c0065 : field candidates
    c0067 --> c0269 : field status
    c0068 --> c0066 : field conflicts
    c0068 --> c0067 : field jobs
    c0069 --|> c0221 : inherits
    c0071 --|> c0223 : inherits
    c0072 --> c0049 : field connections
    c0072 --> c0060 : field candidate
    c0072 --> c0128 : field memories
    c0073 --> c0109 : field codeArtifacts
    c0073 --> c0113 : field documents
    c0073 --> c0116 : field entities
    c0073 --> c0118 : field relationships
    c0074 --> c0085 : field uncertainWrite
    c0074 --> c0274 : field supersession
    c0075 --|> c0139 : inherits
    c0076 --|> c0262 : inherits
    c0078 --|> c0225 : inherits
    c0079 --> c0262 : field conflict
    c0081 --> c0082 : 4 relationships (see list)
    c0083 ..> c0004 : 4 relationships (see list)
    c0083 ..> c0019 : 3 relationships (see list)
    c0083 ..> c0039 : 11 relationships (see list)
    c0083 ..> c0040 : 13 relationships (see list)
    c0083 ..> c0041 : 7 relationships (see list)
    c0083 ..> c0042 : 5 relationships (see list)
    c0083 ..> c0047 : 4 relationships (see list)
    c0083 ..> c0052 : 6 relationships (see list)
    c0083 --> c0056 : field activityPhase
    c0083 ..> c0056 : type in activity
    c0083 ..> c0057 : 2 relationships (see list)
    c0083 ..> c0058 : type in prepareOverlapBatch
    c0083 ..> c0059 : 3 relationships (see list)
    c0083 ..> c0060 : 48 relationships (see list)
    c0083 ..> c0061 : 4 relationships (see list)
    c0083 ..> c0062 : 14 relationships (see list)
    c0083 ..> c0064 : 20 relationships (see list)
    c0083 ..> c0068 : type in diagnostics
    c0083 ..> c0070 : 2 relationships (see list)
    c0083 ..> c0072 : 6 relationships (see list)
    c0083 ..> c0073 : 2 relationships (see list)
    c0083 ..> c0075 : 14 relationships (see list)
    c0083 ..> c0076 : 2 relationships (see list)
    c0083 ..> c0077 : ensureModelCallAllowed() constructs CaptureProgress
    c0083 ..> c0079 : 6 relationships (see list)
    c0083 ..> c0080 : 3 relationships (see list)
    c0083 ..> c0083 : 245 relationships (see list)
    c0083 --> c0084 : field onActivity
    c0083 ..> c0084 : type in constructor
    c0083 ..> c0085 : 9 relationships (see list)
    c0083 ..> c0086 : 3 relationships (see list)
    c0083 ..> c0087 : 2 relationships (see list)
    c0083 ..> c0088 : 8 relationships (see list)
    c0083 ..> c0089 : resolveDestination() constructs MissingCaptureDestination
    c0083 ..> c0090 : 6 relationships (see list)
    c0083 ..> c0091 : 2 relationships (see list)
    c0083 ..> c0092 : 130 relationships (see list)
    c0083 --> c0107 : field getMode
    c0083 ..> c0107 : 3 relationships (see list)
    c0083 ..> c0108 : 9 relationships (see list)
    c0083 ..> c0116 : 4 relationships (see list)
    c0083 ..> c0118 : type in neighborhoodRelationships
    c0083 --> c0123 : field client
    c0083 ..> c0123 : type in cancellableClient
    c0083 ..> c0125 : 2 relationships (see list)
    c0083 ..> c0126 : 2 relationships (see list)
    c0083 --> c0128 : field readSavedMemory
    c0083 ..> c0128 : 15 relationships (see list)
    c0083 ..> c0129 : type in createMemory
    c0083 --> c0131 : field model
    c0083 ..> c0133 : evidenceReadTool() constructs ModelEvidencePage
    c0083 ..> c0134 : sourceInspectionTool() constructs ModelReadErrorResult
    c0083 ..> c0135 : 2 relationships (see list)
    c0083 ..> c0146 : 4 relationships (see list)
    c0083 ..> c0147 : 5 relationships (see list)
    c0083 ..> c0188 : 38 relationships (see list)
    c0083 ..> c0191 : 36 relationships (see list)
    c0083 ..> c0195 : fieldLimits() calls fieldLimits()
    c0083 --> c0232 : field knowledgeWriter
    c0083 ..> c0232 : 2 relationships (see list)
    c0083 --> c0236 : field logger
    c0083 ..> c0238 : 15 relationships (see list)
    c0083 ..> c0239 : 12 relationships (see list)
    c0083 ..> c0240 : 4 relationships (see list)
    c0083 ..> c0244 : loadCandidates() calls prepareCapture()
    c0083 ..> c0254 : 23 relationships (see list)
    c0083 --> c0258 : field queue
    c0083 ..> c0258 : 70 relationships (see list)
    c0083 ..> c0262 : 13 relationships (see list)
    c0083 --> c0266 : field identity
    c0083 ..> c0267 : 60 relationships (see list)
    c0083 ..> c0274 : type in recordSupersession
    c0083 ..> c0287 : 3 relationships (see list)
    c0083 ..> c0296 : 5 relationships (see list)
    c0083 ..> c0300 : 2 relationships (see list)
    c0084 --> c0056 : field onActivity
    c0084 --> c0107 : field getMode
    c0084 --> c0123 : field client
    c0084 --> c0131 : field model
    c0084 --> c0236 : field logger
    c0084 --> c0258 : field queue
    c0085 --|> c0075 : inherits
    c0086 --> c0121 : field selectedAdditionalEntries
    c0087 --> c0060 : field candidate
    c0087 --> c0128 : field oldMemory
    c0087 --> c0267 : field fakeJob
    c0089 --|> c0039 : inherits
    c0089 ..> c0060 : type in constructor
    c0090 --> c0121 : field additionalEntries
    c0092 ..> c0004 : 5 relationships (see list)
    c0092 ..> c0021 : overlapSearchQuery() calls text()
    c0092 ..> c0039 : resolveReuseSelections() constructs CaptureSelectionError
    c0092 ..> c0041 : overlapCandidate() calls withContentLength()
    c0092 ..> c0053 : type in parseCandidates
    c0092 ..> c0054 : 3 relationships (see list)
    c0092 ..> c0060 : 15 relationships (see list)
    c0092 ..> c0064 : 13 relationships (see list)
    c0092 ..> c0072 : type in reusableMergeComposition
    c0092 ..> c0080 : 3 relationships (see list)
    c0092 ..> c0082 : 3 relationships (see list)
    c0092 ..> c0086 : type in conflictResolutionEvidence
    c0092 ..> c0088 : 14 relationships (see list)
    c0092 ..> c0091 : type in resolveReuseSelections
    c0092 ..> c0092 : 83 relationships (see list)
    c0092 ..> c0108 : 12 relationships (see list)
    c0092 ..> c0116 : type in entityMatchRank
    c0092 ..> c0121 : 4 relationships (see list)
    c0092 ..> c0128 : type in captureKnowledgePlan
    c0092 ..> c0130 : type in memoryInput
    c0092 ..> c0138 : type in captureCandidateSubmission
    c0092 ..> c0146 : 4 relationships (see list)
    c0092 ..> c0191 : 8 relationships (see list)
    c0092 ..> c0228 : type in captureKnowledgePlan
    c0092 ..> c0254 : 10 relationships (see list)
    c0092 ..> c0267 : 3 relationships (see list)
    c0092 ..> c0287 : 10 relationships (see list)
    c0092 ..> c0296 : 2 relationships (see list)
    c0092 ..> c0300 : errorMessage() calls inspect()
    c0094 --> c0095 : field instance
    c0094 --> c0098 : field model
    c0094 --> c0102 : field prompts
    c0094 --> c0103 : field scopeSource
    c0094 --> c0104 : field verbosity
    c0094 --> c0107 : field captureMode
    c0094 --> c0143 : field scope
    c0094 --> c0237 : field logging
    c0105 ..> c0018 : 2 relationships (see list)
    c0105 ..> c0083 : resolveLogDirectory() calls resolve()
    c0105 ..> c0094 : type in loadForgetfulConfig
    c0105 ..> c0096 : 2 relationships (see list)
    c0105 ..> c0097 : type in loadForgetfulConfig
    c0105 ..> c0098 : 2 relationships (see list)
    c0105 ..> c0100 : 2 relationships (see list)
    c0105 ..> c0102 : 2 relationships (see list)
    c0105 ..> c0103 : type in resolveScope
    c0105 ..> c0104 : 2 relationships (see list)
    c0105 ..> c0105 : 33 relationships (see list)
    c0105 ..> c0107 : type in resolveCaptureMode
    c0105 ..> c0143 : 2 relationships (see list)
    c0105 ..> c0218 : 2 relationships (see list)
    c0105 ..> c0237 : type in isFileLogLevel
    c0105 ..> c0238 : writeJson() calls close()
    c0105 ..> c0287 : 4 relationships (see list)
    c0108 --> c0106 : field historySummary
    c0108 --> c0107 : field mode
    c0108 --> c0121 : field entries
    c0108 --> c0143 : field scope
    c0108 --> c0146 : field context
    c0109 --|> c0110 : inherits
    c0110 --|> c0142 : inherits
    c0113 --|> c0114 : inherits
    c0114 --|> c0142 : inherits
    c0116 --|> c0117 : inherits
    c0117 --> c0120 : field entity_type
    c0117 --|> c0142 : inherits
    c0118 --|> c0119 : inherits
    c0119 --|> c0142 : inherits
    c0123 ..> c0125 : type in fieldLimits
    c0123 --> c0126 : field knowledge
    c0123 ..> c0128 : 2 relationships (see list)
    c0123 ..> c0129 : type in create
    c0123 ..> c0130 : type in create
    c0123 ..> c0132 : type in queryMemory
    c0123 ..> c0140 : 3 relationships (see list)
    c0123 ..> c0141 : type in createProject
    c0123 ..> c0144 : 2 relationships (see list)
    c0126 ..> c0109 : 3 relationships (see list)
    c0126 ..> c0110 : 2 relationships (see list)
    c0126 ..> c0111 : type in listCodeArtifacts
    c0126 ..> c0113 : 3 relationships (see list)
    c0126 ..> c0114 : 2 relationships (see list)
    c0126 ..> c0115 : type in listDocuments
    c0126 ..> c0116 : 4 relationships (see list)
    c0126 ..> c0117 : 2 relationships (see list)
    c0126 ..> c0118 : 2 relationships (see list)
    c0126 ..> c0119 : type in createRelationship
    c0126 ..> c0122 : type in listFiles
    c0126 ..> c0128 : type in updateMemory
    c0126 ..> c0130 : type in updateMemory
    c0126 ..> c0145 : type in getFile
    c0127 --> c0128 : field memory
    c0128 --|> c0130 : inherits
    c0131 ..> c0136 : 2 relationships (see list)
    c0132 --> c0127 : field linked_memories
    c0132 --> c0128 : field primary_memories
    c0136 --> c0112 : field onConversationCompacted
    c0136 --> c0135 : field readTools
    c0136 --> c0138 : field submission
    c0145 --|> c0122 : inherits
    c0146 --> c0140 : field project
    c0147 ..> c0147 : rejectedHttpError() calls rejectedHttpStatus()
    c0148 --|> c0159 : inherits
    c0154 --|> c0155 : inherits
    c0155 --> c0150 : field status
    c0157 --> c0153 : field criteria
    c0157 --|> c0158 : inherits
    c0158 --> c0161 : field priority
    c0158 --> c0163 : field state
    c0159 --|> c0158 : inherits
    c0160 --> c0148 : 3 relationships (see list)
    c0164 ..> c0148 : type in groupedTaskOrder
    c0164 ..> c0149 : type in sortPlans
    c0164 ..> c0152 : type in taskCounts
    c0164 ..> c0155 : type in sortPlans
    c0164 ..> c0156 : type in mappedProject
    c0164 ..> c0159 : 6 relationships (see list)
    c0164 ..> c0160 : type in groupTasks
    c0164 ..> c0162 : 3 relationships (see list)
    c0164 ..> c0164 : 4 relationships (see list)
    c0164 ..> c0287 : 3 relationships (see list)
    c0168 --> c0165 : field outcome
    c0168 --> c0169 : field state
    c0170 ..> c0061 : type in checkpoint
    c0170 ..> c0062 : type in checkpoint
    c0170 ..> c0108 : type in enqueue
    c0170 ..> c0121 : type in resolveConflict
    c0173 --> c0140 : field projects
    c0173 --|> c0146 : inherits
    c0174 --> c0094 : 2 relationships (see list)
    c0174 --> c0123 : 4 relationships (see list)
    c0174 --> c0170 : 2 relationships (see list)
    c0174 --> c0173 : field resolveWorkContext
    c0174 --> c0182 : 2 relationships (see list)
    c0174 --> c0250 : 2 relationships (see list)
    c0175 --> c0097 : field config
    c0175 --> c0174 : field dependencies
    c0175 --> c0177 : field policies
    c0178 --> c0094 : field config
    c0178 --> c0123 : field client
    c0178 --> c0173 : field context
    c0178 --> c0182 : field recall
    c0178 --> c0238 : field logger
    c0178 --> c0250 : field model
    c0179 --> c0143 : field scope
    c0181 --> c0183 : field runtime
    c0181 --> c0281 : 2 relationships (see list)
    c0182 ..> c0121 : type in recall
    c0182 ..> c0278 : type in deeper
    c0182 ..> c0280 : type in recall
    c0182 ..> c0281 : 2 relationships (see list)
    c0183 --> c0004 : field activity
    c0183 --> c0036 : field planning
    c0183 --> c0059 : field captureDeferrals
    c0183 --> c0062 : field recoveryResult
    c0183 --> c0094 : field config
    c0183 --> c0123 : field client
    c0183 --> c0169 : field pendingCaptureJobs
    c0183 --> c0170 : field capture
    c0183 --> c0173 : field context
    c0183 --> c0179 : field lastRecall
    c0183 --> c0182 : field recall
    c0183 --> c0238 : field logger
    c0183 --> c0250 : field model
    c0183 --> c0258 : field queue
    c0185 --> c0166 : field automaticRecalls
    c0185 --> c0176 : field pendingQueuedRecall
    c0185 --> c0181 : field recallJobs
    c0185 --> c0183 : 2 relationships (see list)
    c0186 ..> c0004 : 3 relationships (see list)
    c0186 ..> c0018 : createForgetfulExtension() calls setPromptActive()
    c0186 ..> c0062 : 2 relationships (see list)
    c0186 ..> c0083 : 5 relationships (see list)
    c0186 ..> c0094 : 5 relationships (see list)
    c0186 ..> c0098 : type in parseSelection
    c0186 ..> c0104 : type in log
    c0186 ..> c0121 : type in recallContextEntries
    c0186 ..> c0165 : 3 relationships (see list)
    c0186 ..> c0167 : type in boundedWait
    c0186 ..> c0168 : 3 relationships (see list)
    c0186 ..> c0170 : type in readCaptureOutcome
    c0186 ..> c0172 : type in collectDiagnosticParts
    c0186 ..> c0173 : 3 relationships (see list)
    c0186 ..> c0175 : type in createForgetfulExtension
    c0186 ..> c0177 : type in policyText
    c0186 ..> c0179 : type in recallActivitySummary
    c0186 ..> c0183 : 3 relationships (see list)
    c0186 ..> c0184 : type in promptSetupAuthentication
    c0186 ..> c0186 : 34 relationships (see list)
    c0186 ..> c0187 : createForgetfulExtension() calls registerForegroundTool()
    c0186 ..> c0191 : 4 relationships (see list)
    c0186 ..> c0253 : 3 relationships (see list)
    c0186 ..> c0254 : 13 relationships (see list)
    c0186 ..> c0281 : 5 relationships (see list)
    c0186 ..> c0287 : 8 relationships (see list)
    c0186 ..> c0288 : qualifiedRepository() calls repositoryName()
    c0188 ..> c0109 : 2 relationships (see list)
    c0188 ..> c0110 : 2 relationships (see list)
    c0188 ..> c0111 : type in listCodeArtifacts
    c0188 ..> c0113 : 2 relationships (see list)
    c0188 ..> c0114 : 2 relationships (see list)
    c0188 ..> c0115 : type in listDocuments
    c0188 ..> c0116 : 3 relationships (see list)
    c0188 ..> c0117 : 2 relationships (see list)
    c0188 ..> c0118 : type in getRelationships
    c0188 ..> c0119 : type in createRelationship
    c0188 ..> c0122 : type in listFiles
    c0188 ..|> c0126 : implements
    c0188 --> c0128 : field parseMemory
    c0188 ..> c0128 : type in constructor
    c0188 ..> c0130 : type in updateMemory
    c0188 ..> c0145 : type in getFile
    c0188 --> c0189 : field request
    c0188 ..> c0189 : type in constructor
    c0188 ..> c0190 : 45 relationships (see list)
    c0188 ..> c0195 : 21 relationships (see list)
    c0188 ..> c0196 : 4 relationships (see list)
    c0188 ..> c0198 : 2 relationships (see list)
    c0190 ..> c0109 : type in artifact
    c0190 ..> c0110 : type in resourceBody
    c0190 ..> c0111 : type in summary
    c0190 ..> c0113 : type in document
    c0190 ..> c0114 : type in resourceBody
    c0190 ..> c0115 : type in summary
    c0190 ..> c0116 : type in entity
    c0190 ..> c0117 : type in entityBody
    c0190 ..> c0118 : type in relationship
    c0190 ..> c0119 : type in relationshipBody
    c0190 ..> c0122 : type in fileSummary
    c0190 ..> c0142 : type in provenance
    c0190 ..> c0190 : 40 relationships (see list)
    c0190 ..> c0196 : 8 relationships (see list)
    c0190 ..> c0287 : text() calls trim()
    c0191 ..|> c0123 : implements
    c0191 ..> c0128 : 2 relationships (see list)
    c0191 ..> c0129 : type in create
    c0191 ..> c0130 : type in create
    c0191 ..> c0132 : type in queryMemory
    c0191 ..> c0140 : 5 relationships (see list)
    c0191 ..> c0141 : type in createProject
    c0191 ..> c0144 : 2 relationships (see list)
    c0191 ..> c0190 : 3 relationships (see list)
    c0191 ..> c0191 : 3 relationships (see list)
    c0191 --|> c0195 : inherits
    c0191 ..> c0195 : 8 relationships (see list)
    c0191 ..> c0196 : 6 relationships (see list)
    c0191 ..> c0198 : 18 relationships (see list)
    c0191 ..> c0288 : 2 relationships (see list)
    c0195 ..> c0004 : readResponse() calls set()
    c0195 ..> c0005 : readResponse() calls read()
    c0195 ..> c0125 : type in fieldLimits
    c0195 ..> c0191 : readResponse() calls get()
    c0195 ..> c0192 : type in constructor
    c0195 ..> c0194 : throwResponseError() constructs ForgetfulHttpError
    c0195 ..> c0195 : 9 relationships (see list)
    c0195 ..> c0196 : readResponse() constructs ForgetfulSchemaError
    c0195 ..> c0197 : request() constructs ForgetfulTimeoutError
    c0195 ..> c0198 : 5 relationships (see list)
    c0195 ..> c0258 : readResponse() calls cancel()
    c0198 ..> c0004 : uniqueMemories() calls set()
    c0198 ..> c0125 : type in parseFieldLimits
    c0198 ..> c0127 : type in parseLinkedMemories
    c0198 ..> c0128 : 3 relationships (see list)
    c0198 ..> c0132 : 2 relationships (see list)
    c0198 ..> c0140 : type in parseProject
    c0198 ..> c0144 : type in searchBody
    c0198 ..> c0190 : parseMemory() calls memoryMetadata()
    c0198 ..> c0193 : 2 relationships (see list)
    c0198 ..> c0196 : 12 relationships (see list)
    c0198 ..> c0198 : 24 relationships (see list)
    c0198 ..> c0287 : projectText() calls trim()
    c0199 --> c0109 : field artifacts
    c0199 --> c0113 : field documents
    c0199 --> c0122 : field files
    c0200 --|> c0201 : inherits
    c0200 --> c0202 : field failures
    c0201 --> c0128 : field memories
    c0201 --> c0143 : field scope
    c0203 ..> c0004 : 3 relationships (see list)
    c0203 ..> c0109 : type in appendArtifactLines
    c0203 ..> c0113 : type in appendDocumentLines
    c0203 ..> c0116 : 9 relationships (see list)
    c0203 ..> c0118 : 3 relationships (see list)
    c0203 ..> c0122 : type in appendFileLines
    c0203 --> c0126 : field client
    c0203 ..> c0126 : type in constructor
    c0203 ..> c0188 : 8 relationships (see list)
    c0203 ..> c0191 : formatRelationships() calls get()
    c0203 ..> c0199 : 2 relationships (see list)
    c0203 ..> c0200 : 8 relationships (see list)
    c0203 ..> c0201 : 2 relationships (see list)
    c0203 ..> c0202 : 3 relationships (see list)
    c0203 ..> c0203 : 17 relationships (see list)
    c0203 ..> c0204 : type in constructor
    c0203 ..> c0205 : 4 relationships (see list)
    c0203 --> c0206 : field readMemory
    c0203 ..> c0206 : type in constructor
    c0203 ..> c0207 : 4 relationships (see list)
    c0203 ..> c0208 : 22 relationships (see list)
    c0203 ..> c0254 : expand() calls errorMessage()
    c0203 ..> c0287 : findEntities() calls trim()
    c0204 --> c0206 : field readMemory
    c0205 --> c0116 : field entity
    c0207 --> c0116 : 2 relationships (see list)
    c0207 --> c0118 : field relationship
    c0208 ..> c0116 : 2 relationships (see list)
    c0208 ..> c0118 : type in validRelationship
    c0208 ..> c0128 : type in validMemory
    c0208 ..> c0143 : 2 relationships (see list)
    c0208 ..> c0200 : type in safeCall
    c0208 ..> c0208 : 5 relationships (see list)
    c0208 ..> c0254 : 3 relationships (see list)
    c0208 ..> c0287 : validRelationship() calls trim()
    c0209 --> c0123 : field client
    c0209 --> c0126 : field knowledge
    c0209 --> c0210 : field request
    c0209 --> c0211 : field context
    c0211 --> c0143 : field scope
    c0212 --> c0145 : field file
    c0212 --> c0216 : field content
    c0212 --> c0217 : field content
    c0213 --> c0123 : field client
    c0213 --> c0126 : field knowledge
    c0213 --> c0211 : field context
    c0213 --> c0214 : field request
    c0218 ..> c0109 : type in page
    c0218 ..> c0113 : type in page
    c0218 ..> c0116 : 4 relationships (see list)
    c0218 ..> c0120 : type in isEntityType
    c0218 ..> c0123 : 7 relationships (see list)
    c0218 ..> c0126 : 9 relationships (see list)
    c0218 ..> c0128 : 4 relationships (see list)
    c0218 ..> c0142 : type in updateProvenance
    c0218 ..> c0145 : type in fileContent
    c0218 ..> c0188 : 28 relationships (see list)
    c0218 ..> c0191 : 10 relationships (see list)
    c0218 ..> c0209 : 15 relationships (see list)
    c0218 ..> c0210 : 2 relationships (see list)
    c0218 ..> c0211 : 13 relationships (see list)
    c0218 ..> c0212 : 29 relationships (see list)
    c0218 ..> c0213 : 9 relationships (see list)
    c0218 ..> c0214 : 2 relationships (see list)
    c0218 ..> c0215 : type in resolveWriteProject
    c0218 ..> c0216 : type in fileContent
    c0218 ..> c0217 : type in fileContent
    c0218 ..> c0218 : 176 relationships (see list)
    c0218 ..> c0240 : replacementMemory() calls replacementMemoryContext()
    c0218 ..> c0254 : containsSensitiveData() calls hasSensitiveData()
    c0218 ..> c0287 : 2 relationships (see list)
    c0220 --> c0110 : field input
    c0221 --> c0114 : field input
    c0223 --> c0117 : field input
    c0225 --> c0119 : field input
    c0228 --> c0220 : field codeArtifacts
    c0228 --> c0221 : field documents
    c0228 --> c0222 : field entityMemoryLinks
    c0228 --> c0223 : field entities
    c0228 --> c0225 : field relationships
    c0231 --> c0229 : 4 relationships (see list)
    c0232 ..> c0109 : type in writeCodeArtifact
    c0232 ..> c0113 : type in writeDocument
    c0232 ..> c0116 : type in writeEntity
    c0232 ..> c0118 : type in writeRelationship
    c0232 ..> c0128 : 3 relationships (see list)
    c0232 ..> c0147 : 2 relationships (see list)
    c0232 ..> c0188 : 10 relationships (see list)
    c0232 ..> c0191 : createOnce() calls create()
    c0232 ..> c0203 : attachmentMemory() calls readMemory()
    c0232 ..> c0219 : 4 relationships (see list)
    c0232 ..> c0220 : type in writeCodeArtifact
    c0232 ..> c0221 : type in writeDocument
    c0232 ..> c0222 : type in writeEntityMemoryLink
    c0232 ..> c0223 : type in writeEntity
    c0232 --> c0224 : field readMemory
    c0232 ..> c0224 : type in constructor
    c0232 ..> c0225 : type in writeRelationship
    c0232 ..> c0226 : type in execute
    c0232 ..> c0227 : 16 relationships (see list)
    c0232 ..> c0228 : 18 relationships (see list)
    c0232 ..> c0230 : 16 relationships (see list)
    c0232 ..> c0231 : 18 relationships (see list)
    c0232 ..> c0232 : 27 relationships (see list)
    c0232 ..> c0233 : 4 relationships (see list)
    c0232 --> c0234 : field client
    c0232 ..> c0234 : type in constructor
    c0232 ..> c0235 : 28 relationships (see list)
    c0232 ..> c0254 : 2 relationships (see list)
    c0232 ..> c0300 : 2 relationships (see list)
    c0235 ..> c0004 : resourceSlots() calls set()
    c0235 ..> c0191 : resourceSlots() calls get()
    c0235 ..> c0228 : type in instructionId
    c0235 ..> c0229 : 4 relationships (see list)
    c0235 ..> c0231 : 2 relationships (see list)
    c0235 ..> c0233 : type in resourceSlots
    c0235 ..> c0235 : 6 relationships (see list)
    c0238 ..> c0083 : 2 relationships (see list)
    c0238 ..|> c0236 : implements
    c0238 --> c0237 : 2 relationships (see list)
    c0238 ..> c0237 : 2 relationships (see list)
    c0238 ..> c0238 : 12 relationships (see list)
    c0238 ..> c0239 : 6 relationships (see list)
    c0238 ..> c0254 : enqueue() calls sanitizeValue()
    c0239 ..> c0024 : pruneDirectory() calls current()
    c0239 ..> c0239 : 2 relationships (see list)
    c0240 ..> c0130 : type in replacementMemoryInput
    c0240 ..> c0240 : replacementMemoryInput() calls replacementMemoryContext()
    c0240 ..> c0254 : storedMemoryContext() calls sanitizeText()
    c0243 --> c0245 : field complete
    c0244 --> c0241 : field compactedHistory
    c0244 ..> c0241 : 5 relationships (see list)
    c0244 ..> c0244 : 7 relationships (see list)
    c0244 ..> c0245 : 3 relationships (see list)
    c0244 ..> c0246 : 16 relationships (see list)
    c0244 ..> c0287 : 2 relationships (see list)
    c0246 ..> c0083 : 3 relationships (see list)
    c0246 ..> c0133 : type in evidencePageContent
    c0246 ..> c0242 : 2 relationships (see list)
    c0246 ..> c0243 : 2 relationships (see list)
    c0246 ..> c0246 : 29 relationships (see list)
    c0246 ..> c0250 : 2 relationships (see list)
    c0246 ..> c0254 : 4 relationships (see list)
    c0248 --> c0249 : field modelRegistry
    c0250 ..> c0083 : 6 relationships (see list)
    c0250 ..> c0093 : completeWithSubmission() calls mapConcurrent()
    c0250 --> c0098 : field selection
    c0250 ..> c0098 : type in constructor
    c0250 ..> c0105 : completeRequest() calls isRecallConcurrency()
    c0250 ..|> c0131 : implements
    c0250 ..> c0135 : type in executeRead
    c0250 ..> c0136 : 7 relationships (see list)
    c0250 ..> c0137 : completeWithSubmission() constructs ModelSubmissionError
    c0250 ..> c0138 : type in validateSubmission
    c0250 ..> c0232 : executeRead() calls execute()
    c0250 --> c0236 : field logger
    c0250 ..> c0238 : 6 relationships (see list)
    c0250 ..> c0244 : 3 relationships (see list)
    c0250 ..> c0246 : 3 relationships (see list)
    c0250 --> c0247 : field transformHeaders
    c0250 --> c0249 : field registry
    c0250 ..> c0249 : type in constructor
    c0250 ..> c0250 : 7 relationships (see list)
    c0250 ..> c0251 : type in constructor
    c0250 ..> c0252 : 3 relationships (see list)
    c0250 ..> c0253 : 24 relationships (see list)
    c0250 ..> c0254 : 2 relationships (see list)
    c0251 --> c0236 : field logger
    c0251 --> c0247 : field transformHeaders
    c0253 ..> c0083 : 2 relationships (see list)
    c0253 ..> c0098 : 3 relationships (see list)
    c0253 ..> c0135 : type in submissionTool
    c0253 ..> c0136 : 4 relationships (see list)
    c0253 ..> c0138 : type in submissionTool
    c0253 ..> c0247 : type in requestOptions
    c0253 ..> c0248 : type in availableMemoryModels
    c0253 ..> c0249 : type in resolveMemoryModel
    c0253 ..> c0250 : 3 relationships (see list)
    c0253 ..> c0251 : type in resolveMemoryModel
    c0253 ..> c0252 : type in requestDeadline
    c0253 ..> c0253 : 7 relationships (see list)
    c0253 ..> c0254 : 8 relationships (see list)
    c0254 ..> c0254 : 4 relationships (see list)
    c0254 ..> c0300 : diagnosticMessage() calls inspect()
    c0257 ..> c0123 : 3 relationships (see list)
    c0257 ..> c0140 : 4 relationships (see list)
    c0257 ..> c0141 : 2 relationships (see list)
    c0257 ..> c0186 : promptExistingProject() calls notify()
    c0257 ..> c0191 : 7 relationships (see list)
    c0257 ..> c0254 : 2 relationships (see list)
    c0257 ..> c0255 : 2 relationships (see list)
    c0257 ..> c0256 : 6 relationships (see list)
    c0257 ..> c0257 : 5 relationships (see list)
    c0257 ..> c0287 : 3 relationships (see list)
    c0258 ..> c0004 : mutate() calls set()
    c0258 ..> c0018 : 9 relationships (see list)
    c0258 ..> c0108 : 4 relationships (see list)
    c0258 ..> c0112 : type in compactJobSnapshot
    c0258 ..> c0121 : type in appendInspections
    c0258 ..> c0140 : type in completeProjectDiscovery
    c0258 ..> c0146 : 2 relationships (see list)
    c0258 ..> c0191 : 2 relationships (see list)
    c0258 ..> c0218 : 4 relationships (see list)
    c0258 ..> c0254 : 2 relationships (see list)
    c0258 ..> c0258 : 97 relationships (see list)
    c0258 ..> c0259 : type in constructor
    c0258 ..> c0260 : 2 relationships (see list)
    c0258 ..> c0262 : 5 relationships (see list)
    c0258 ..> c0263 : 3 relationships (see list)
    c0258 ..> c0264 : 2 relationships (see list)
    c0258 ..> c0265 : 2 relationships (see list)
    c0258 ..> c0266 : 9 relationships (see list)
    c0258 ..> c0267 : 11 relationships (see list)
    c0258 ..> c0268 : type in listJobMetadata
    c0258 ..> c0270 : 9 relationships (see list)
    c0258 ..> c0271 : 5 relationships (see list)
    c0258 ..> c0272 : 3 relationships (see list)
    c0258 ..> c0273 : 6 relationships (see list)
    c0258 ..> c0275 : 2 relationships (see list)
    c0258 ..> c0276 : 72 relationships (see list)
    c0258 ..> c0287 : reusableHistory() calls trim()
    c0258 ..> c0296 : 5 relationships (see list)
    c0262 --> c0121 : field replacement
    c0262 --> c0130 : field replacement
    c0262 --> c0146 : field context
    c0262 --> c0266 : field binding
    c0262 --> c0274 : field supersession
    c0264 --> c0112 : field compactedConversation
    c0264 --> c0121 : field inspectionEntries
    c0264 --> c0269 : field status
    c0264 --> c0274 : field supersession
    c0267 --> c0108 : field snapshot
    c0267 --> c0266 : field binding
    c0267 --> c0269 : field status
    c0267 --> c0274 : field supersession
    c0268 --> c0108 : field snapshot
    c0270 --> c0262 : field conflicts
    c0270 --> c0271 : field watermarks
    c0270 --> c0273 : field jobs
    c0271 --> c0261 : field historyAlternatives
    c0273 --|> c0267 : inherits
    c0276 ..> c0108 : 3 relationships (see list)
    c0276 ..> c0121 : type in validateInspectionEntry
    c0276 ..> c0191 : releaseCompletedArtifacts() calls get()
    c0276 ..> c0254 : scrubDiagnostic() calls sanitizeText()
    c0276 ..> c0258 : nowIso() calls now()
    c0276 ..> c0261 : 2 relationships (see list)
    c0276 ..> c0262 : type in conflictIdentityMatches
    c0276 ..> c0266 : 2 relationships (see list)
    c0276 ..> c0267 : 2 relationships (see list)
    c0276 ..> c0270 : type in normaliseState
    c0276 ..> c0271 : 3 relationships (see list)
    c0276 ..> c0273 : type in releaseCompletedArtifacts
    c0276 ..> c0276 : 6 relationships (see list)
    c0278 --> c0140 : field projects
    c0278 --> c0143 : field scope
    c0278 --> c0146 : field context
    c0280 --> c0121 : field sessionContext
    c0280 --> c0136 : field diagnosticContext
    c0280 --> c0140 : field projects
    c0280 --> c0143 : field scope
    c0280 --> c0146 : field context
    c0280 --> c0279 : field onPlan
    c0281 --> c0143 : field scope
    c0282 ..> c0024 : resultWithKnowledge() calls visible()
    c0282 ..> c0093 : searchMemories() calls mapConcurrent()
    c0282 ..> c0105 : 3 relationships (see list)
    c0282 --> c0123 : field client
    c0282 ..> c0123 : type in constructor
    c0282 ..> c0128 : 2 relationships (see list)
    c0282 --> c0131 : field model
    c0282 ..> c0131 : type in constructor
    c0282 ..> c0135 : type in recallReadTool
    c0282 ..> c0140 : 2 relationships (see list)
    c0282 ..> c0143 : 7 relationships (see list)
    c0282 ..> c0144 : type in searchRequest
    c0282 ..> c0146 : 3 relationships (see list)
    c0282 ..> c0191 : 3 relationships (see list)
    c0282 ..> c0202 : 2 relationships (see list)
    c0282 --> c0203 : field knowledge
    c0282 ..> c0203 : 2 relationships (see list)
    c0282 ..> c0218 : recallReadTool() calls executeKnowledgeRead()
    c0282 ..> c0250 : recall() calls complete()
    c0282 ..> c0254 : 9 relationships (see list)
    c0282 ..> c0277 : 4 relationships (see list)
    c0282 ..> c0278 : type in deeper
    c0282 ..> c0279 : 5 relationships (see list)
    c0282 ..> c0280 : 7 relationships (see list)
    c0282 ..> c0281 : 7 relationships (see list)
    c0282 ..> c0282 : 34 relationships (see list)
    c0282 ..> c0283 : type in constructor
    c0282 ..> c0284 : finishReview() constructs ReviewValidationError
    c0282 ..> c0285 : 6 relationships (see list)
    c0282 ..> c0286 : type in searchMemories
    c0282 ..> c0287 : 35 relationships (see list)
    c0285 --> c0140 : field project
    c0286 --> c0128 : field memories
    c0287 ..> c0004 : availableProjects() calls set()
    c0287 ..> c0128 : 2 relationships (see list)
    c0287 ..> c0138 : type in recallReviewSubmission
    c0287 ..> c0140 : type in availableProjects
    c0287 ..> c0146 : 3 relationships (see list)
    c0287 ..> c0202 : type in formatRecall
    c0287 ..> c0254 : 11 relationships (see list)
    c0287 ..> c0277 : 2 relationships (see list)
    c0287 ..> c0279 : type in parsePlan
    c0287 ..> c0281 : 4 relationships (see list)
    c0287 ..> c0282 : createDeadlineSignal() calls now()
    c0287 ..> c0287 : 26 relationships (see list)
    c0288 ..> c0287 : repositoryName() calls trim()
    c0290 ..> c0289 : 2 relationships (see list)
    c0291 --|> c0108 : inherits
    c0293 --> c0107 : field mode
    c0293 --> c0143 : field scope
    c0293 --> c0146 : field context
    c0293 --> c0295 : field session
    c0294 --> c0291 : field snapshot
    c0296 ..> c0106 : 2 relationships (see list)
    c0296 ..> c0108 : 4 relationships (see list)
    c0296 ..> c0112 : type in compactCaptureSnapshot
    c0296 ..> c0121 : 3 relationships (see list)
    c0296 ..> c0254 : 9 relationships (see list)
    c0296 ..> c0287 : 2 relationships (see list)
    c0296 ..> c0292 : 3 relationships (see list)
    c0296 ..> c0293 : 3 relationships (see list)
    c0296 ..> c0294 : type in buildCaptureSnapshot
    c0296 ..> c0296 : 27 relationships (see list)
    c0299 --> c0297 : 2 relationships (see list)
    c0300 ..> c0004 : readFile() calls close()
    c0300 ..> c0018 : readFile() calls open()
    c0300 ..> c0083 : 3 relationships (see list)
    c0300 ..> c0191 : getUrl() calls get()
    c0300 ..> c0218 : readFile() calls readFile()
    c0300 ..> c0232 : git() calls execute()
    c0300 ..> c0254 : 3 relationships (see list)
    c0300 ..> c0287 : provenance() calls trim()
    c0300 ..> c0298 : type in inspectUrl
    c0300 ..> c0299 : 2 relationships (see list)
    c0300 ..> c0300 : 10 relationships (see list)
    c0300 --> c0301 : field options
    c0300 ..> c0301 : type in constructor
    c0300 ..> c0302 : 11 relationships (see list)
    c0302 ..> c0254 : 4 relationships (see list)
    c0302 ..> c0297 : type in errorDetails
    c0302 ..> c0298 : type in sourceContent
    c0302 ..> c0300 : validateAddress() calls check()
    c0302 ..> c0302 : validateAddress() calls loopback()
```

## Source index

- c0000: `index.ts` — `index.ts`:1
- c0003: `ActivityLoader` — `src/activity.ts`:6
- c0004: `ForgetfulActivity` — `src/activity.ts`:35
- c0005: `ApiPlanningReader` — `src/adapters/forgetful/planning.ts`:77
- c0006: `src/adapters/forgetful/planning.ts` — `src/adapters/forgetful/planning.ts`:1
- c0007: `LocalPlanningPreferences` — `src/adapters/local/planning-settings.ts`:5
- c0008: `BrowserListInput` — `src/adapters/pi/planning-render.ts`:44
- c0009: `BrowserListOutput` — `src/adapters/pi/planning-render.ts`:55
- c0010: `HeaderPills` — `src/adapters/pi/planning-render.ts`:270
- c0011: `HitRegion` — `src/adapters/pi/planning-render.ts`:31
- c0012: `MouseAction` — `src/adapters/pi/planning-render.ts`:21
- c0013: `RenderContext` — `src/adapters/pi/planning-render.ts`:15
- c0014: `RenderedRow` — `src/adapters/pi/planning-render.ts`:38
- c0015: `TextSanitizer` — `src/adapters/pi/planning-render.ts`:13
- c0016: `src/adapters/pi/planning-render.ts` — `src/adapters/pi/planning-render.ts`:1
- c0017: `BrowserView` — `src/adapters/pi/planning.ts`:40
- c0018: `PiPlanningView` — `src/adapters/pi/planning.ts`:406
- c0019: `PlanBrowser` — `src/adapters/pi/planning.ts`:52
- c0020: `PlanBrowserOptions` — `src/adapters/pi/planning.ts`:42
- c0021: `src/adapters/pi/planning.ts` — `src/adapters/pi/planning.ts`:1
- c0022: `Overview` — `src/application/planning.ts`:42
- c0023: `PlanDetailsInput` — `src/application/planning.ts`:53
- c0024: `PlanningController` — `src/application/planning.ts`:101
- c0025: `PlanningControllerOptions` — `src/application/planning.ts`:90
- c0026: `PlanningReadFailure` — `src/application/planning.ts`:13
- c0027: `src/application/planning.ts` — `src/application/planning.ts`:1
- c0028: `PlanningClock` — `src/application/ports/planning.ts`:34
- c0029: `PlanningError` — `src/application/ports/planning.ts`:6
- c0030: `PlanningPlanTasks` — `src/application/ports/planning.ts`:39
- c0031: `PlanningPreferences` — `src/application/ports/planning.ts`:29
- c0032: `PlanningReader` — `src/application/ports/planning.ts`:16
- c0033: `PlanningResult` — `src/application/ports/planning.ts`:13
- c0034: `PlanningState` — `src/application/ports/planning.ts`:47
- c0035: `PlanningWorkflow` — `src/application/ports/planning.ts`:75
- c0036: `PlanningRuntime` — `src/bootstrap/planning.ts`:60
- c0037: `src/bootstrap/planning.ts` — `src/bootstrap/planning.ts`:1
- c0038: `CaptureCorrectionCycle` — `src/capture-feedback.ts`:6
- c0039: `CaptureSelectionError` — `src/capture-feedback.ts`:15
- c0040: `src/capture-feedback.ts` — `src/capture-feedback.ts`:1
- c0041: `src/capture-limits.ts` — `src/capture-limits.ts`:1
- c0042: `CaptureLinkReview` — `src/capture-links.ts`:44
- c0043: `ConnectionResult` — `src/capture-links.ts`:62
- c0044: `LinkDecision` — `src/capture-links.ts`:16
- c0045: `PreservationDecision` — `src/capture-links.ts`:26
- c0046: `PreviousConnections` — `src/capture-links.ts`:34
- c0047: `src/capture-links.ts` — `src/capture-links.ts`:1
- c0048: `MergeAccess` — `src/capture-merge.ts`:43
- c0049: `MergeConnections` — `src/capture-merge.ts`:7
- c0050: `MergeExecution` — `src/capture-merge.ts`:49
- c0051: `MergeWriteUncertain` — `src/capture-merge.ts`:18
- c0052: `src/capture-merge.ts` — `src/capture-merge.ts`:1
- c0053: `CandidateExtraction` — `src/capture.ts`:1408
- c0054: `CandidateValidation` — `src/capture.ts`:1247
- c0055: `CaptureAction` — `src/capture.ts`:81
- c0056: `CaptureActivityPhase` — `src/capture.ts`:188
- c0057: `CaptureAdvanceInput` — `src/capture.ts`:334
- c0058: `CaptureBatchInput` — `src/capture.ts`:149
- c0059: `CaptureBranch` — `src/capture.ts`:215
- c0060: `CaptureCandidate` — `src/capture.ts`:83
- c0061: `CaptureCheckpointOptions` — `src/capture.ts`:220
- c0062: `CaptureCheckpointResult` — `src/capture.ts`:226
- c0063: `CaptureCodeArtifactResource` — `src/capture.ts`:117
- c0064: `CaptureDecision` — `src/capture.ts`:156
- c0065: `CaptureDiagnosticCandidate` — `src/capture.ts`:239
- c0066: `CaptureDiagnosticConflict` — `src/capture.ts`:267
- c0067: `CaptureDiagnosticJob` — `src/capture.ts`:255
- c0068: `CaptureDiagnostics` — `src/capture.ts`:278
- c0069: `CaptureDocumentResource` — `src/capture.ts`:113
- c0070: `CaptureEnqueueResult` — `src/capture.ts`:283
- c0071: `CaptureEntityResource` — `src/capture.ts`:109
- c0072: `CaptureMergePlan` — `src/capture.ts`:173
- c0073: `CaptureNeighborhood` — `src/capture.ts`:141
- c0074: `CaptureOperation` — `src/capture.ts`:376
- c0075: `CapturePause` — `src/capture.ts`:342
- c0076: `CapturePendingConflict` — `src/capture.ts`:329
- c0077: `CaptureProgress` — `src/capture.ts`:366
- c0078: `CaptureRelationshipResource` — `src/capture.ts`:121
- c0079: `CaptureResolveResult` — `src/capture.ts`:323
- c0080: `CaptureResourceKind` — `src/capture.ts`:125
- c0081: `CaptureResourceReuse` — `src/capture.ts`:134
- c0082: `CaptureResourceReuseItem` — `src/capture.ts`:127
- c0083: `CaptureService` — `src/capture.ts`:1827
- c0084: `CaptureServiceOptions` — `src/capture.ts`:190
- c0085: `CaptureUncertainWrite` — `src/capture.ts`:364
- c0086: `ConflictResolutionEvidence` — `src/capture.ts`:289
- c0087: `ConflictResolutionTarget` — `src/capture.ts`:306
- c0088: `InvalidCaptureOutput` — `src/capture.ts`:349
- c0089: `MissingCaptureDestination` — `src/capture.ts`:356
- c0090: `ResolveConflictInput` — `src/capture.ts`:312
- c0091: `ResolvedReuseSelection` — `src/capture.ts`:732
- c0092: `src/capture.ts` — `src/capture.ts`:1
- c0093: `src/concurrency.ts` — `src/concurrency.ts`:1
- c0094: `ForgetfulConfig` — `src/config.ts`:92
- c0095: `ForgetfulInstanceConfig` — `src/config.ts`:79
- c0096: `JsonReadResult` — `src/config.ts`:149
- c0097: `LoadConfigOptions` — `src/config.ts`:115
- c0098: `ModelSelection` — `src/config.ts`:74
- c0099: `PersistedProjectSettings` — `src/config.ts`:145
- c0100: `PersistedUserSettings` — `src/config.ts`:126
- c0101: `PromptName` — `src/config.ts`:40
- c0102: `PromptOverlays` — `src/config.ts`:86
- c0103: `ScopeSource` — `src/config.ts`:39
- c0104: `Verbosity` — `src/config.ts`:59
- c0105: `src/config.ts` — `src/config.ts`:1
- c0106: `CaptureHistorySummary` — `src/contracts.ts`:340
- c0107: `CaptureMode` — `src/contracts.ts`:2
- c0108: `CaptureSnapshot` — `src/contracts.ts`:351
- c0109: `CodeArtifact` — `src/contracts.ts`:93
- c0110: `CodeArtifactInput` — `src/contracts.ts`:84
- c0111: `CodeArtifactSummary` — `src/contracts.ts`:98
- c0112: `CompactedConversation` — `src/contracts.ts`:345
- c0113: `Document` — `src/contracts.ts`:77
- c0114: `DocumentInput` — `src/contracts.ts`:68
- c0115: `DocumentSummary` — `src/contracts.ts`:82
- c0116: `Entity` — `src/contracts.ts`:53
- c0117: `EntityInput` — `src/contracts.ts`:43
- c0118: `EntityRelationship` — `src/contracts.ts`:64
- c0119: `EntityRelationshipInput` — `src/contracts.ts`:58
- c0120: `EntityType` — `src/contracts.ts`:41
- c0121: `EvidenceEntry` — `src/contracts.ts`:330
- c0122: `FileSummary` — `src/contracts.ts`:100
- c0123: `ForgetfulClient` — `src/contracts.ts`:212
- c0124: `ForgetfulFieldBound` — `src/contracts.ts`:203
- c0125: `ForgetfulFieldLimits` — `src/contracts.ts`:210
- c0126: `KnowledgeClient` — `src/contracts.ts`:115
- c0127: `LinkedMemory` — `src/contracts.ts`:157
- c0128: `Memory` — `src/contracts.ts`:145
- c0129: `MemoryCreateResult` — `src/contracts.ts`:183
- c0130: `MemoryInput` — `src/contracts.ts`:17
- c0131: `MemoryModelClient` — `src/contracts.ts`:314
- c0132: `MemorySearchResult` — `src/contracts.ts`:163
- c0133: `ModelEvidencePage` — `src/contracts.ts`:270
- c0134: `ModelReadErrorResult` — `src/contracts.ts`:280
- c0135: `ModelReadTool` — `src/contracts.ts`:284
- c0136: `ModelRequest` — `src/contracts.ts`:240
- c0137: `ModelSubmissionError` — `src/contracts.ts`:303
- c0138: `ModelSubmissionTool` — `src/contracts.ts`:294
- c0139: `ModelTaskPause` — `src/contracts.ts`:292
- c0140: `Project` — `src/contracts.ts`:4
- c0141: `ProjectInput` — `src/contracts.ts`:11
- c0142: `Provenance` — `src/contracts.ts`:34
- c0143: `Scope` — `src/contracts.ts`:1
- c0144: `SearchRequest` — `src/contracts.ts`:172
- c0145: `StoredFile` — `src/contracts.ts`:110
- c0146: `WorkContext` — `src/contracts.ts`:320
- c0147: `src/contracts.ts` — `src/contracts.ts`:1
- c0148: `GroupedTask` — `src/domain/planning.ts`:60
- c0149: `PlanFilter` — `src/domain/planning.ts`:3
- c0150: `PlanStatus` — `src/domain/planning.ts`:2
- c0151: `PlanningCapability` — `src/domain/planning.ts`:1
- c0152: `PlanningCounts` — `src/domain/planning.ts`:58
- c0153: `PlanningCriterion` — `src/domain/planning.ts`:44
- c0154: `PlanningPlan` — `src/domain/planning.ts`:23
- c0155: `PlanningPlanSummary` — `src/domain/planning.ts`:14
- c0156: `PlanningProject` — `src/domain/planning.ts`:8
- c0157: `PlanningTask` — `src/domain/planning.ts`:52
- c0158: `PlanningTaskRecord` — `src/domain/planning.ts`:28
- c0159: `PlanningTaskSummary` — `src/domain/planning.ts`:38
- c0160: `TaskGroups` — `src/domain/planning.ts`:64
- c0161: `TaskPriority` — `src/domain/planning.ts`:5
- c0162: `TaskSegment` — `src/domain/planning.ts`:6
- c0163: `TaskState` — `src/domain/planning.ts`:4
- c0164: `src/domain/planning.ts` — `src/domain/planning.ts`:1
- c0165: `AutomaticCaptureJobOutcome` — `src/extension.ts`:1048
- c0166: `AutomaticRecall` — `src/extension.ts`:431
- c0167: `BoundedWaitOutcome` — `src/extension.ts`:141
- c0168: `CaptureFeedbackItem` — `src/extension.ts`:1158
- c0169: `CaptureFeedbackState` — `src/extension.ts`:1027
- c0170: `CaptureServicePort` — `src/extension.ts`:286
- c0171: `DiagnosticCandidate` — `src/extension.ts`:884
- c0172: `DiagnosticParts` — `src/extension.ts`:897
- c0173: `ExtensionWorkContext` — `src/extension.ts`:320
- c0174: `ForgetfulExtensionDependencies` — `src/extension.ts`:324
- c0175: `ForgetfulExtensionOptions` — `src/extension.ts`:349
- c0176: `PendingQueuedRecall` — `src/extension.ts`:389
- c0177: `PolicyName` — `src/extension.ts`:277
- c0178: `PreparedRuntime` — `src/extension.ts`:444
- c0179: `RecallActivity` — `src/extension.ts`:391
- c0180: `RecallContextMessage` — `src/extension.ts`:364
- c0181: `RecallJob` — `src/extension.ts`:371
- c0182: `RecallServicePort` — `src/extension.ts`:279
- c0183: `Runtime` — `src/extension.ts`:397
- c0184: `SetupAuthentication` — `src/extension.ts`:227
- c0185: `State` — `src/extension.ts`:433
- c0186: `src/extension.ts` — `src/extension.ts`:1
- c0187: `src/foreground-tools.ts` — `src/foreground-tools.ts`:1
- c0188: `ApiKnowledgeClient` — `src/http-knowledge.ts`:198
- c0189: `KnowledgeRequest` — `src/http-knowledge.ts`:9
- c0190: `src/http-knowledge.ts` — `src/http-knowledge.ts`:1
- c0191: `ApiForgetfulClient` — `src/http.ts`:608
- c0192: `ApiForgetfulClientOptions` — `src/http.ts`:21
- c0193: `ForgetfulAbortError` — `src/http.ts`:89
- c0194: `ForgetfulHttpError` — `src/http.ts`:63
- c0195: `ForgetfulHttpTransport` — `src/http.ts`:392
- c0196: `ForgetfulSchemaError` — `src/http.ts`:75
- c0197: `ForgetfulTimeoutError` — `src/http.ts`:82
- c0198: `src/http.ts` — `src/http.ts`:1
- c0199: `Attachments` — `src/knowledge-read.ts`:51
- c0200: `ExpansionContext` — `src/knowledge-read.ts`:39
- c0201: `KnowledgeExpansionRequest` — `src/knowledge-read.ts`:19
- c0202: `KnowledgeExpansionResult` — `src/knowledge-read.ts`:27
- c0203: `KnowledgeReadService` — `src/knowledge-read.ts`:155
- c0204: `KnowledgeReadServiceOptions` — `src/knowledge-read.ts`:63
- c0205: `LinkedMemoryExpansion` — `src/knowledge-read.ts`:49
- c0206: `MemoryReader` — `src/knowledge-read.ts`:58
- c0207: `RelationshipExpansion` — `src/knowledge-read.ts`:43
- c0208: `src/knowledge-read.ts` — `src/knowledge-read.ts`:1
- c0209: `KnowledgeReadContext` — `src/knowledge-tools.ts`:630
- c0210: `KnowledgeReadRequest` — `src/knowledge-tools.ts`:169
- c0211: `KnowledgeToolContext` — `src/knowledge-tools.ts`:23
- c0212: `KnowledgeToolResult` — `src/knowledge-tools.ts`:33
- c0213: `KnowledgeWriteContext` — `src/knowledge-tools.ts`:1272
- c0214: `KnowledgeWriteRequest` — `src/knowledge-tools.ts`:170
- c0215: `ResolvedWriteProject` — `src/knowledge-tools.ts`:445
- c0216: `ToolImage` — `src/knowledge-tools.ts`:32
- c0217: `ToolText` — `src/knowledge-tools.ts`:31
- c0218: `src/knowledge-tools.ts` — `src/knowledge-tools.ts`:1
- c0219: `KnowledgeAttachmentIds` — `src/knowledge-write.ts`:129
- c0220: `KnowledgeCodeArtifactPlan` — `src/knowledge-write.ts`:45
- c0221: `KnowledgeDocumentPlan` — `src/knowledge-write.ts`:39
- c0222: `KnowledgeEntityMemoryLinkPlan` — `src/knowledge-write.ts`:59
- c0223: `KnowledgeEntityPlan` — `src/knowledge-write.ts`:33
- c0224: `KnowledgeMemoryReader` — `src/knowledge-write.ts`:109
- c0225: `KnowledgeRelationshipPlan` — `src/knowledge-write.ts`:51
- c0226: `KnowledgeWriteCheckpoint` — `src/knowledge-write.ts`:103
- c0227: `KnowledgeWriteGuard` — `src/knowledge-write.ts`:107
- c0228: `KnowledgeWritePlan` — `src/knowledge-write.ts`:63
- c0229: `KnowledgeWriteReceipt` — `src/knowledge-write.ts`:80
- c0230: `KnowledgeWriteSave` — `src/knowledge-write.ts`:114
- c0231: `KnowledgeWriteState` — `src/knowledge-write.ts`:87
- c0232: `KnowledgeWriter` — `src/knowledge-write.ts`:260
- c0233: `ResourceSlot` — `src/knowledge-write.ts`:116
- c0234: `WriteClient` — `src/knowledge-write.ts`:19
- c0235: `src/knowledge-write.ts` — `src/knowledge-write.ts`:1
- c0236: `DiagnosticLogger` — `src/logging.ts`:95
- c0237: `FileLogLevel` — `src/logging.ts`:93
- c0238: `FileLogger` — `src/logging.ts`:110
- c0239: `src/logging.ts` — `src/logging.ts`:1
- c0240: `src/memory-context.ts` — `src/memory-context.ts`:1
- c0241: `CompactedMemoryHistory` — `src/model-context.ts`:315
- c0242: `ContextWindowError` — `src/model-context.ts`:30
- c0243: `MemoryHistorySummaryOptions` — `src/model-context.ts`:490
- c0244: `MemoryTaskContext` — `src/model-context.ts`:324
- c0245: `SummaryCompletion` — `src/model-context.ts`:25
- c0246: `src/model-context.ts` — `src/model-context.ts`:1
- c0247: `MemoryModelHeaderTransform` — `src/model.ts`:51
- c0248: `ModelPickerContext` — `src/model.ts`:55
- c0249: `ModelRegistryPort` — `src/model.ts`:42
- c0250: `PiMemoryModel` — `src/model.ts`:325
- c0251: `PiMemoryModelOptions` — `src/model.ts`:65
- c0252: `RequestDeadline` — `src/model.ts`:246
- c0253: `src/model.ts` — `src/model.ts`:1
- c0254: `src/privacy.ts` — `src/privacy.ts`:1
- c0255: `AgentProjectInitInput` — `src/project-init.ts`:8
- c0256: `ProjectInitError` — `src/project-init.ts`:6
- c0257: `src/project-init.ts` — `src/project-init.ts`:1
- c0258: `DurableQueueStore` — `src/queue.ts`:517
- c0259: `DurableQueueStoreOptions` — `src/queue.ts`:193
- c0260: `FileLock` — `src/queue.ts`:231
- c0261: `HistoryCache` — `src/queue.ts`:42
- c0262: `PendingConflict` — `src/queue.ts`:103
- c0263: `QueueBusyError` — `src/queue.ts`:236
- c0264: `QueueCheckpoint` — `src/queue.ts`:179
- c0265: `QueueEnqueueResult` — `src/queue.ts`:163
- c0266: `QueueIdentity` — `src/queue.ts`:36
- c0267: `QueueJob` — `src/queue.ts`:69
- c0268: `QueueJobMetadata` — `src/queue.ts`:99
- c0269: `QueueJobStatus` — `src/queue.ts`:29
- c0270: `QueueState` — `src/queue.ts`:224
- c0271: `QueueWatermark` — `src/queue.ts`:48
- c0272: `SnapshotPayload` — `src/queue.ts`:212
- c0273: `StoredQueueJob` — `src/queue.ts`:207
- c0274: `SupersessionReceipt` — `src/queue.ts`:92
- c0275: `WatermarkAdvance` — `src/queue.ts`:170
- c0276: `src/queue.ts` — `src/queue.ts`:1
- c0277: `DeadlineSignal` — `src/recall.ts`:206
- c0278: `DeeperRecallRequest` — `src/recall.ts`:153
- c0279: `RecallPlan` — `src/recall.ts`:188
- c0280: `RecallRequest` — `src/recall.ts`:136
- c0281: `RecallResult` — `src/recall.ts`:162
- c0282: `RecallService` — `src/recall.ts`:673
- c0283: `RecallServiceOptions` — `src/recall.ts`:198
- c0284: `ReviewValidationError` — `src/recall.ts`:611
- c0285: `ScopeResolution` — `src/recall.ts`:215
- c0286: `SearchOutcome` — `src/recall.ts`:221
- c0287: `src/recall.ts` — `src/recall.ts`:1
- c0288: `src/repository.ts` — `src/repository.ts`:1
- c0289: `SetupHelp` — `src/setup.ts`:3
- c0290: `src/setup.ts` — `src/setup.ts`:1
- c0291: `CaptureSnapshotWithStatus` — `src/snapshot.ts`:39
- c0292: `MessageRecord` — `src/snapshot.ts`:47
- c0293: `SnapshotOptions` — `src/snapshot.ts`:20
- c0294: `SnapshotResult` — `src/snapshot.ts`:43
- c0295: `SnapshotSessionReader` — `src/snapshot.ts`:14
- c0296: `src/snapshot.ts` — `src/snapshot.ts`:1
- c0297: `SourceInspectionError` — `src/source-inspection.ts`:37
- c0298: `SourceInspectionRequest` — `src/source-inspection.ts`:33
- c0299: `SourceInspectionResult` — `src/source-inspection.ts`:43
- c0300: `SourceInspector` — `src/source-inspection.ts`:149
- c0301: `SourceInspectorOptions` — `src/source-inspection.ts`:15
- c0302: `src/source-inspection.ts` — `src/source-inspection.ts`:1

## Relationships

- c0000 ..> c0186: `defaultExtension() calls createForgetfulExtension()`
- c0003 ..> c0004: `setLabel() calls refresh()`
- c0003 ..> c0083: `dispose() calls stop()`
- c0004 --> c0003: `field loader`
- c0004 ..> c0003: `close() calls dispose()`
- c0004 ..> c0003: `refresh() calls dispose()`
- c0004 ..> c0003: `refresh() calls setLabel()`
- c0004 ..> c0003: `refresh() constructs ActivityLoader`
- c0004 ..> c0004: `constructor() calls refresh()`
- c0004 ..> c0004: `notice() calls refresh()`
- c0004 ..> c0004: `set() calls refresh()`
- c0004 ..> c0083: `refresh() calls now()`
- c0005 ..> c0005: `capabilities() calls read()`
- c0005 ..> c0005: `clean() calls sanitize()`
- c0005 ..> c0005: `parseProjectsPage() calls sanitize()`
- c0005 ..> c0005: `plan() calls read()`
- c0005 ..> c0005: `plans() calls read()`
- c0005 ..> c0005: `projects() calls read()`
- c0005 ..> c0005: `read() calls clean()`
- c0005 ..> c0005: `task() calls read()`
- c0005 ..> c0005: `tasks() calls read()`
- c0005 ..> c0006: `capabilities() calls boolean()`
- c0005 ..> c0006: `capabilities() calls object()`
- c0005 ..> c0006: `parseProjectsPage() calls integer()`
- c0005 ..> c0006: `parseProjectsPage() calls invalid()`
- c0005 ..> c0006: `parseProjectsPage() calls nullableString()`
- c0005 ..> c0006: `parseProjectsPage() calls object()`
- c0005 ..> c0006: `parseProjectsPage() calls string()`
- c0005 ..> c0006: `plan() calls choice()`
- c0005 ..> c0006: `plan() calls integer()`
- c0005 ..> c0006: `plan() calls nullableString()`
- c0005 ..> c0006: `plan() calls object()`
- c0005 ..> c0006: `plan() calls optionalExternalRef()`
- c0005 ..> c0006: `plan() calls parent()`
- c0005 ..> c0006: `plan() calls string()`
- c0005 ..> c0006: `plans() calls choice()`
- c0005 ..> c0006: `plans() calls integer()`
- c0005 ..> c0006: `plans() calls list()`
- c0005 ..> c0006: `plans() calls object()`
- c0005 ..> c0006: `plans() calls optionalExternalRef()`
- c0005 ..> c0006: `plans() calls parent()`
- c0005 ..> c0006: `plans() calls string()`
- c0005 ..> c0006: `projects() calls invalid()`
- c0005 ..> c0006: `task() calls boolean()`
- c0005 ..> c0006: `task() calls integer()`
- c0005 ..> c0006: `task() calls invalid()`
- c0005 ..> c0006: `task() calls nullableString()`
- c0005 ..> c0006: `task() calls object()`
- c0005 ..> c0006: `task() calls parent()`
- c0005 ..> c0006: `task() calls string()`
- c0005 ..> c0006: `task() calls taskRecord()`
- c0005 ..> c0006: `tasks() calls boolean()`
- c0005 ..> c0006: `tasks() calls integer()`
- c0005 ..> c0006: `tasks() calls invalid()`
- c0005 ..> c0006: `tasks() calls list()`
- c0005 ..> c0006: `tasks() calls object()`
- c0005 ..> c0006: `tasks() calls taskRecord()`
- c0005 ..|> c0032: `implements`
- c0005 ..> c0033: `type in capabilities`
- c0005 ..> c0033: `type in plan`
- c0005 ..> c0033: `type in plans`
- c0005 ..> c0033: `type in projects`
- c0005 ..> c0033: `type in read`
- c0005 ..> c0033: `type in task`
- c0005 ..> c0033: `type in tasks`
- c0005 ..> c0149: `type in plans`
- c0005 ..> c0151: `type in capabilities`
- c0005 ..> c0154: `type in plan`
- c0005 ..> c0155: `type in plans`
- c0005 ..> c0156: `type in parseProjectsPage`
- c0005 ..> c0156: `type in projects`
- c0005 ..> c0157: `type in task`
- c0005 ..> c0159: `type in tasks`
- c0005 ..> c0191: `projects() calls parseProjectsPage()`
- c0005 --> c0192: `field options`
- c0005 ..> c0192: `type in constructor`
- c0005 --> c0195: `field transport`
- c0005 ..> c0195: `capabilities() calls getDeployment()`
- c0005 ..> c0195: `constructor() constructs ForgetfulHttpTransport`
- c0005 ..> c0195: `plan() calls getJson()`
- c0005 ..> c0195: `plans() calls getJson()`
- c0005 ..> c0195: `projects() calls getJson()`
- c0005 ..> c0195: `task() calls getJson()`
- c0005 ..> c0195: `tasks() calls getJson()`
- c0005 ..> c0208: `clean() calls clean()`
- c0005 ..> c0254: `read() calls errorMessage()`
- c0005 ..> c0254: `sanitize() calls sanitizeText()`
- c0006 ..> c0006: `boolean() calls invalid()`
- c0006 ..> c0006: `choice() calls invalid()`
- c0006 ..> c0006: `integer() calls invalid()`
- c0006 ..> c0006: `list() calls integer()`
- c0006 ..> c0006: `list() calls invalid()`
- c0006 ..> c0006: `list() calls object()`
- c0006 ..> c0006: `nullableString() calls string()`
- c0006 ..> c0006: `object() calls invalid()`
- c0006 ..> c0006: `optionalExternalRef() calls nullableString()`
- c0006 ..> c0006: `parent() calls integer()`
- c0006 ..> c0006: `parent() calls invalid()`
- c0006 ..> c0006: `string() calls invalid()`
- c0006 ..> c0006: `taskRecord() calls choice()`
- c0006 ..> c0006: `taskRecord() calls integer()`
- c0006 ..> c0006: `taskRecord() calls nullableString()`
- c0006 ..> c0006: `taskRecord() calls parent()`
- c0006 ..> c0006: `taskRecord() calls string()`
- c0006 ..> c0158: `type in taskRecord`
- c0006 ..> c0196: `invalid() constructs ForgetfulSchemaError`
- c0007 ..|> c0031: `implements`
- c0007 ..> c0105: `constructor() calls userSettingsPath()`
- c0007 ..> c0105: `read() calls readPlanningPanel()`
- c0007 ..> c0105: `write() calls updateUserSettings()`
- c0008 --> c0013: `field ctx`
- c0008 --> c0034: `field state`
- c0009 --> c0011: `field hits`
- c0011 --> c0012: `field action`
- c0013 --> c0015: `field text`
- c0014 --> c0012: `field action`
- c0016 ..> c0008: `type in renderNarrowListBody`
- c0016 ..> c0008: `type in renderWideListBody`
- c0016 ..> c0009: `type in renderNarrowListBody`
- c0016 ..> c0009: `type in renderWideListBody`
- c0016 ..> c0010: `type in buildHeaderHits`
- c0016 ..> c0010: `type in buildHeaderPills`
- c0016 ..> c0011: `type in buildHeaderHits`
- c0016 ..> c0011: `type in renderBrowserHeader`
- c0016 ..> c0011: `type in renderPickerView`
- c0016 ..> c0013: `type in appendDoneSection`
- c0016 ..> c0013: `type in appendHeaderDiagnostics`
- c0016 ..> c0013: `type in appendNextSection`
- c0016 ..> c0013: `type in buildHeaderPills`
- c0016 ..> c0013: `type in buildTaskSectionRows`
- c0016 ..> c0013: `type in emptyTaskList`
- c0016 ..> c0013: `type in formatCriteriaLines`
- c0016 ..> c0013: `type in formatDependencyLines`
- c0016 ..> c0013: `type in panelPlan`
- c0016 ..> c0013: `type in panelPlanTitle`
- c0016 ..> c0013: `type in planCardStatusText`
- c0016 ..> c0013: `type in renderBrowserHeader`
- c0016 ..> c0013: `type in renderCompactPanel`
- c0016 ..> c0013: `type in renderLeftPlanColumn`
- c0016 ..> c0013: `type in renderLoadingSkeleton`
- c0016 ..> c0013: `type in renderPickerView`
- c0016 ..> c0013: `type in renderPlanCard`
- c0016 ..> c0013: `type in renderPlanDetailLines`
- c0016 ..> c0013: `type in renderPlanHeaderLines`
- c0016 ..> c0013: `type in renderTaskDetailLines`
- c0016 ..> c0013: `type in renderTaskRow`
- c0016 ..> c0013: `type in spinnerMessage`
- c0016 ..> c0013: `type in styleTaskTitle`
- c0016 ..> c0013: `type in taskRightMeta`
- c0016 ..> c0013: `type in taskStatusBadge`
- c0016 ..> c0014: `type in appendDoneSection`
- c0016 ..> c0014: `type in appendNextSection`
- c0016 ..> c0014: `type in buildTaskSectionRows`
- c0016 ..> c0014: `type in renderLeftPlanColumn`
- c0016 ..> c0014: `type in windowTaskRows`
- c0016 ..> c0015: `type in taskLabel`
- c0016 ..> c0015: `type in wrapMultiline`
- c0016 ..> c0016: `appendDoneSection() calls doneSummaryLabel()`
- c0016 ..> c0016: `appendDoneSection() calls renderTaskRow()`
- c0016 ..> c0016: `appendHeaderDiagnostics() calls headerAvailability()`
- c0016 ..> c0016: `appendHeaderDiagnostics() calls spinnerMessage()`
- c0016 ..> c0016: `appendNextSection() calls renderTaskRow()`
- c0016 ..> c0016: `availability() calls timestamp()`
- c0016 ..> c0016: `box() calls padToWidth()`
- c0016 ..> c0016: `buildTaskSectionRows() calls appendDoneSection()`
- c0016 ..> c0016: `buildTaskSectionRows() calls appendNextSection()`
- c0016 ..> c0016: `buildTaskSectionRows() calls emptyTaskList()`
- c0016 ..> c0016: `buildTaskSectionRows() calls renderTaskRow()`
- c0016 ..> c0016: `buildTaskSectionRows() calls resolveDoneExpanded()`
- c0016 ..> c0016: `emptyTaskList() calls spinnerMessage()`
- c0016 ..> c0016: `formatDependencyLines() calls taskLabel()`
- c0016 ..> c0016: `headerAvailability() calls availability()`
- c0016 ..> c0016: `headerAvailability() calls hasInitialData()`
- c0016 ..> c0016: `panelPlan() calls countsSummary()`
- c0016 ..> c0016: `panelPlan() calls panelPlanTitle()`
- c0016 ..> c0016: `panelPlan() calls renderProgressBar()`
- c0016 ..> c0016: `panelPlan() calls spinnerMessage()`
- c0016 ..> c0016: `panelPlan() calls taskLabel()`
- c0016 ..> c0016: `panelPlanTitle() calls plural()`
- c0016 ..> c0016: `renderBrowserHeader() calls appendHeaderDiagnostics()`
- c0016 ..> c0016: `renderBrowserHeader() calls buildHeaderHits()`
- c0016 ..> c0016: `renderBrowserHeader() calls buildHeaderPills()`
- c0016 ..> c0016: `renderBrowserHeader() calls joinLeftRight()`
- c0016 ..> c0016: `renderCompactPanel() calls box()`
- c0016 ..> c0016: `renderCompactPanel() calls headerAvailability()`
- c0016 ..> c0016: `renderCompactPanel() calls panelPlan()`
- c0016 ..> c0016: `renderCompactPanel() calls plural()`
- c0016 ..> c0016: `renderLeftPlanColumn() calls emptyTaskList()`
- c0016 ..> c0016: `renderLeftPlanColumn() calls renderPlanCard()`
- c0016 ..> c0016: `renderLoadingSkeleton() calls spinnerMessage()`
- c0016 ..> c0016: `renderNarrowListBody() calls buildTaskSectionRows()`
- c0016 ..> c0016: `renderNarrowListBody() calls emptyTaskList()`
- c0016 ..> c0016: `renderNarrowListBody() calls renderLoadingSkeleton()`
- c0016 ..> c0016: `renderNarrowListBody() calls renderPlanHeaderLines()`
- c0016 ..> c0016: `renderNarrowListBody() calls shouldShowInitialSkeleton()`
- c0016 ..> c0016: `renderNarrowListBody() calls windowTaskRows()`
- c0016 ..> c0016: `renderPickerView() calls spinnerMessage()`
- c0016 ..> c0016: `renderPlanCard() calls planCardStatusText()`
- c0016 ..> c0016: `renderPlanCard() calls renderProgressBar()`
- c0016 ..> c0016: `renderPlanDetailLines() calls spinnerMessage()`
- c0016 ..> c0016: `renderPlanDetailLines() calls wrapMultiline()`
- c0016 ..> c0016: `renderPlanHeaderLines() calls countsSummary()`
- c0016 ..> c0016: `renderPlanHeaderLines() calls joinLeftRight()`
- c0016 ..> c0016: `renderPlanHeaderLines() calls renderProgressBar()`
- c0016 ..> c0016: `renderPlanHeaderLines() calls wrapMultiline()`
- c0016 ..> c0016: `renderTaskDetailLines() calls formatCriteriaLines()`
- c0016 ..> c0016: `renderTaskDetailLines() calls formatDependencyLines()`
- c0016 ..> c0016: `renderTaskDetailLines() calls spinnerMessage()`
- c0016 ..> c0016: `renderTaskDetailLines() calls taskLabel()`
- c0016 ..> c0016: `renderTaskDetailLines() calls wrapMultiline()`
- c0016 ..> c0016: `renderTaskRow() calls joinLeftRight()`
- c0016 ..> c0016: `renderTaskRow() calls styleTaskTitle()`
- c0016 ..> c0016: `renderTaskRow() calls taskRightMeta()`
- c0016 ..> c0016: `renderTaskRow() calls taskStatusBadge()`
- c0016 ..> c0016: `renderWideListBody() calls buildTaskSectionRows()`
- c0016 ..> c0016: `renderWideListBody() calls emptyTaskList()`
- c0016 ..> c0016: `renderWideListBody() calls padToWidth()`
- c0016 ..> c0016: `renderWideListBody() calls renderLeftPlanColumn()`
- c0016 ..> c0016: `renderWideListBody() calls renderLoadingSkeleton()`
- c0016 ..> c0016: `renderWideListBody() calls renderPlanHeaderLines()`
- c0016 ..> c0016: `renderWideListBody() calls shouldShowInitialSkeleton()`
- c0016 ..> c0016: `renderWideListBody() calls windowTaskRows()`
- c0016 ..> c0016: `taskStatusBadge() calls taskLabel()`
- c0016 ..> c0021: `appendHeaderDiagnostics() calls text()`
- c0016 ..> c0021: `formatCriteriaLines() calls text()`
- c0016 ..> c0021: `formatDependencyLines() calls text()`
- c0016 ..> c0021: `panelPlan() calls text()`
- c0016 ..> c0021: `panelPlanTitle() calls text()`
- c0016 ..> c0021: `renderBrowserHeader() calls text()`
- c0016 ..> c0021: `renderCompactPanel() calls text()`
- c0016 ..> c0021: `renderPickerView() calls text()`
- c0016 ..> c0021: `renderPlanCard() calls text()`
- c0016 ..> c0021: `renderPlanDetailLines() calls text()`
- c0016 ..> c0021: `renderPlanHeaderLines() calls text()`
- c0016 ..> c0021: `renderTaskDetailLines() calls text()`
- c0016 ..> c0021: `renderTaskRow() calls text()`
- c0016 ..> c0021: `taskLabel() calls text()`
- c0016 ..> c0021: `taskRightMeta() calls text()`
- c0016 ..> c0021: `wrapMultiline() calls text()`
- c0016 ..> c0030: `type in buildTaskSectionRows`
- c0016 ..> c0030: `type in emptyTaskList`
- c0016 ..> c0030: `type in planCardStatusText`
- c0016 ..> c0030: `type in renderPlanHeaderLines`
- c0016 ..> c0034: `type in appendHeaderDiagnostics`
- c0016 ..> c0034: `type in availability`
- c0016 ..> c0034: `type in buildHeaderPills`
- c0016 ..> c0034: `type in buildTaskSectionRows`
- c0016 ..> c0034: `type in countsSummary`
- c0016 ..> c0034: `type in emptyTaskList`
- c0016 ..> c0034: `type in hasInitialData`
- c0016 ..> c0034: `type in headerAvailability`
- c0016 ..> c0034: `type in panelPlan`
- c0016 ..> c0034: `type in renderBrowserHeader`
- c0016 ..> c0034: `type in renderCompactPanel`
- c0016 ..> c0034: `type in renderLeftPlanColumn`
- c0016 ..> c0034: `type in renderPickerView`
- c0016 ..> c0034: `type in renderPlanCard`
- c0016 ..> c0034: `type in renderPlanDetailLines`
- c0016 ..> c0034: `type in renderPlanHeaderLines`
- c0016 ..> c0034: `type in renderTaskDetailLines`
- c0016 ..> c0034: `type in shouldShowInitialSkeleton`
- c0016 ..> c0148: `type in appendDoneSection`
- c0016 ..> c0148: `type in appendNextSection`
- c0016 ..> c0148: `type in doneSummaryLabel`
- c0016 ..> c0148: `type in renderTaskRow`
- c0016 ..> c0148: `type in styleTaskTitle`
- c0016 ..> c0148: `type in taskRightMeta`
- c0016 ..> c0148: `type in taskStatusBadge`
- c0016 ..> c0155: `type in buildTaskSectionRows`
- c0016 ..> c0155: `type in panelPlan`
- c0016 ..> c0155: `type in panelPlanTitle`
- c0016 ..> c0155: `type in renderPlanCard`
- c0016 ..> c0155: `type in renderPlanHeaderLines`
- c0016 ..> c0155: `type in resolveDoneExpanded`
- c0016 ..> c0159: `type in formatDependencyLines`
- c0016 ..> c0159: `type in taskLabel`
- c0016 ..> c0160: `type in resolveDoneExpanded`
- c0016 ..> c0162: `type in renderProgressBar`
- c0016 ..> c0164: `buildTaskSectionRows() calls groupTasks()`
- c0016 ..> c0164: `panelPlan() calls taskSegments()`
- c0016 ..> c0164: `panelPlanTitle() calls shortExternalRef()`
- c0016 ..> c0164: `renderPlanCard() calls shortExternalRef()`
- c0016 ..> c0164: `renderPlanCard() calls taskSegments()`
- c0016 ..> c0164: `renderPlanDetailLines() calls shortExternalRef()`
- c0016 ..> c0164: `renderPlanHeaderLines() calls groupedTaskOrder()`
- c0016 ..> c0164: `renderPlanHeaderLines() calls shortExternalRef()`
- c0016 ..> c0164: `renderPlanHeaderLines() calls taskSegments()`
- c0016 ..> c0164: `renderTaskDetailLines() calls displayClaim()`
- c0016 ..> c0164: `taskRightMeta() calls displayClaim()`
- c0016 ..> c0287: `wrapMultiline() calls trim()`
- c0018 ..> c0003: `command() calls refresh()`
- c0018 ..> c0016: `status() calls timestamp()`
- c0018 ..> c0018: `close() calls finishBrowser()`
- c0018 ..> c0018: `command() calls close()`
- c0018 ..> c0018: `command() calls open()`
- c0018 ..> c0018: `dispose() calls finishBrowser()`
- c0018 ..> c0018: `dispose() calls releaseHost()`
- c0018 ..> c0018: `dispose() calls run()`
- c0018 ..> c0018: `dispose() calls stopSpinner()`
- c0018 ..> c0018: `dispose() calls unsubscribe()`
- c0018 ..> c0018: `mount() calls sync()`
- c0018 ..> c0018: `mountHost() calls currentSpinner()`
- c0018 ..> c0018: `mountHost() calls stopSpinner()`
- c0018 ..> c0018: `mountHost() calls syncPanel()`
- c0018 ..> c0018: `mountHost() calls syncSpinner()`
- c0018 ..> c0018: `mountHost() calls syncVisibility()`
- c0018 ..> c0018: `open() calls close()`
- c0018 ..> c0018: `open() calls currentSpinner()`
- c0018 ..> c0018: `open() calls finishBrowser()`
- c0018 ..> c0018: `open() calls run()`
- c0018 ..> c0018: `open() calls stopSpinner()`
- c0018 ..> c0018: `open() calls sync()`
- c0018 ..> c0018: `open() calls syncSpinner()`
- c0018 ..> c0018: `setPromptActive() calls sync()`
- c0018 ..> c0018: `status() calls display()`
- c0018 ..> c0018: `sync() calls close()`
- c0018 ..> c0018: `sync() calls mountHost()`
- c0018 ..> c0018: `sync() calls releaseHost()`
- c0018 ..> c0018: `sync() calls syncPanel()`
- c0018 ..> c0018: `sync() calls syncSpinner()`
- c0018 ..> c0018: `sync() calls syncVisibility()`
- c0018 ..> c0018: `syncSpinner() calls stopSpinner()`
- c0018 ..> c0018: `syncVisibility() calls hasPanelSpace()`
- c0018 ..> c0018: `syncVisibility() calls run()`
- c0018 ..> c0018: `toggle() calls close()`
- c0018 ..> c0018: `toggle() calls open()`
- c0018 ..> c0019: `hasPanelSpace() calls render()`
- c0018 ..> c0019: `open() constructs PlanBrowser`
- c0018 ..> c0021: `mountHost() calls renderPlanningPanel()`
- c0018 ..> c0021: `open() calls text()`
- c0018 ..> c0021: `run() calls text()`
- c0018 ..> c0021: `status() calls text()`
- c0018 ..> c0024: `command() calls setPanel()`
- c0018 ..> c0024: `command() calls togglePanel()`
- c0018 ..> c0024: `dispose() calls closeDetails()`
- c0018 ..> c0024: `dispose() calls setPanelVisible()`
- c0018 ..> c0024: `mount() calls subscribe()`
- c0018 ..> c0024: `open() calls closeDetails()`
- c0018 ..> c0024: `open() calls openDetails()`
- c0018 ..> c0024: `syncVisibility() calls setPanelVisible()`
- c0018 ..> c0034: `type in display`
- c0018 --> c0035: `field controller`
- c0018 ..> c0035: `type in constructor`
- c0018 ..> c0186: `command() calls notify()`
- c0018 ..> c0186: `open() calls notify()`
- c0018 ..> c0186: `run() calls notify()`
- c0018 ..> c0287: `command() calls trim()`
- c0019 ..> c0003: `handleInput() calls refresh()`
- c0019 --> c0011: `field hitRegions`
- c0019 ..> c0012: `type in applyMouseAction`
- c0019 ..> c0013: `type in listView`
- c0019 ..> c0013: `type in textView`
- c0019 ..> c0016: `listView() calls renderNarrowListBody()`
- c0019 ..> c0016: `listView() calls renderWideListBody()`
- c0019 ..> c0016: `render() calls box()`
- c0019 ..> c0016: `render() calls renderBrowserHeader()`
- c0019 ..> c0016: `render() calls renderPickerView()`
- c0019 ..> c0016: `textView() calls renderPlanDetailLines()`
- c0019 ..> c0016: `textView() calls renderTaskDetailLines()`
- c0019 ..> c0016: `toggleDone() calls resolveDoneExpanded()`
- c0019 ..> c0017: `type in listView`
- c0019 ..> c0017: `type in textView`
- c0019 ..> c0018: `applyMouseAction() calls run()`
- c0019 ..> c0018: `cyclePlan() calls run()`
- c0019 ..> c0018: `handleEscape() calls close()`
- c0019 ..> c0018: `handleEscape() calls run()`
- c0019 ..> c0018: `handleInput() calls close()`
- c0019 ..> c0018: `handleInput() calls run()`
- c0019 ..> c0018: `listInput() calls run()`
- c0019 ..> c0018: `pickerInput() calls run()`
- c0019 ..> c0018: `selectOrInspectTask() calls run()`
- c0019 ..> c0018: `stepTask() calls run()`
- c0019 ..> c0018: `toggleDone() calls run()`
- c0019 ..> c0019: `applyMouseAction() calls handleEscape()`
- c0019 ..> c0019: `applyMouseAction() calls resetPlanLocalToggles()`
- c0019 ..> c0019: `applyMouseAction() calls selectOrInspectTask()`
- c0019 ..> c0019: `applyMouseAction() calls toggleDone()`
- c0019 ..> c0019: `applyMouseAction() calls togglePicker()`
- c0019 ..> c0019: `cyclePlan() calls resetPlanLocalToggles()`
- c0019 ..> c0019: `handleInput() calls handleEscape()`
- c0019 ..> c0019: `handleInput() calls listInput()`
- c0019 ..> c0019: `handleInput() calls pickerInput()`
- c0019 ..> c0019: `handleInput() calls scrollInput()`
- c0019 ..> c0019: `handleInput() calls togglePicker()`
- c0019 ..> c0019: `handleMouse() calls applyMouseAction()`
- c0019 ..> c0019: `handleMouse() calls handleWheel()`
- c0019 ..> c0019: `handleWheel() calls cyclePlan()`
- c0019 ..> c0019: `handleWheel() calls stepProject()`
- c0019 ..> c0019: `handleWheel() calls stepTask()`
- c0019 ..> c0019: `listInput() calls cyclePlan()`
- c0019 ..> c0019: `listInput() calls horizontalStep()`
- c0019 ..> c0019: `listInput() calls resetPlanLocalToggles()`
- c0019 ..> c0019: `listInput() calls stepTask()`
- c0019 ..> c0019: `listInput() calls toggleDone()`
- c0019 ..> c0019: `pickerInput() calls resetPlanLocalToggles()`
- c0019 ..> c0019: `pickerInput() calls stepProject()`
- c0019 ..> c0019: `render() calls getSpinner()`
- c0019 ..> c0019: `render() calls listView()`
- c0019 ..> c0019: `render() calls textView()`
- c0019 ..> c0019: `toggleDone() calls lastVisibleOpenTask()`
- c0019 ..> c0020: `type in constructor`
- c0019 ..> c0021: `listInput() calls verticalStep()`
- c0019 ..> c0021: `pickerInput() calls verticalStep()`
- c0019 ..> c0024: `applyMouseAction() calls selectPlan()`
- c0019 ..> c0024: `applyMouseAction() calls selectProject()`
- c0019 ..> c0024: `applyMouseAction() calls togglePlanFilter()`
- c0019 ..> c0024: `cyclePlan() calls selectPlan()`
- c0019 ..> c0024: `handleEscape() calls closeTask()`
- c0019 ..> c0024: `listInput() calls inspectTask()`
- c0019 ..> c0024: `listInput() calls togglePlanFilter()`
- c0019 ..> c0024: `pickerInput() calls selectProject()`
- c0019 ..> c0024: `selectOrInspectTask() calls inspectTask()`
- c0019 ..> c0024: `selectOrInspectTask() calls selectTask()`
- c0019 ..> c0024: `stepTask() calls selectTask()`
- c0019 ..> c0024: `toggleDone() calls selectTask()`
- c0019 ..> c0034: `type in applyMouseAction`
- c0019 ..> c0034: `type in cyclePlan`
- c0019 ..> c0034: `type in handleEscape`
- c0019 ..> c0034: `type in handleWheel`
- c0019 ..> c0034: `type in listInput`
- c0019 ..> c0034: `type in listView`
- c0019 ..> c0034: `type in pickerInput`
- c0019 ..> c0034: `type in selectOrInspectTask`
- c0019 ..> c0034: `type in stepProject`
- c0019 ..> c0034: `type in stepTask`
- c0019 ..> c0034: `type in textView`
- c0019 ..> c0034: `type in toggleDone`
- c0019 ..> c0034: `type in togglePicker`
- c0019 --> c0035: `field controller`
- c0019 ..> c0148: `type in lastVisibleOpenTask`
- c0019 ..> c0160: `type in lastVisibleOpenTask`
- c0019 ..> c0164: `stepTask() calls groupTasks()`
- c0019 ..> c0164: `stepTask() calls groupedTaskOrder()`
- c0019 ..> c0164: `toggleDone() calls groupTasks()`
- c0020 --> c0035: `field controller`
- c0021 ..> c0016: `renderPlanningPanel() calls renderCompactPanel()`
- c0021 ..> c0034: `type in renderPlanningPanel`
- c0021 ..> c0254: `text() calls sanitizeText()`
- c0022 --> c0029: `field detailError`
- c0022 --> c0034: `field planTasks`
- c0022 --> c0154: `field planDetail`
- c0022 --> c0155: `field plans`
- c0022 --> c0157: `field taskDetail`
- c0023 --> c0022: `field overview`
- c0023 --> c0033: `field planResult`
- c0023 --> c0149: `field filter`
- c0023 --> c0154: `field planResult`
- c0023 --> c0159: `field tasks`
- c0024 ..> c0005: `readCapability() calls capabilities()`
- c0024 ..> c0005: `readPlans() calls plan()`
- c0024 ..> c0005: `readPlans() calls plans()`
- c0024 ..> c0005: `readProject() calls projects()`
- c0024 ..> c0005: `readTaskDetail() calls task()`
- c0024 ..> c0007: `changePanel() calls write()`
- c0024 ..> c0022: `type in buildOverview`
- c0024 ..> c0022: `type in readTaskDetail`
- c0024 ..> c0023: `type in applyDetails`
- c0024 ..> c0024: `applyDetails() calls partial()`
- c0024 ..> c0024: `applyDetails() calls readTaskDetail()`
- c0024 ..> c0024: `changePanel() calls invalidate()`
- c0024 ..> c0024: `changePanel() calls publish()`
- c0024 ..> c0024: `changePanel() calls startRefresh()`
- c0024 ..> c0024: `closeDetails() calls invalidate()`
- c0024 ..> c0024: `closeDetails() calls publish()`
- c0024 ..> c0024: `closeDetails() calls startRefresh()`
- c0024 ..> c0024: `closeTask() calls invalidate()`
- c0024 ..> c0024: `closeTask() calls publish()`
- c0024 ..> c0024: `closeTask() calls startRefresh()`
- c0024 ..> c0024: `dispose() calls invalidate()`
- c0024 ..> c0024: `inspectTask() calls invalidate()`
- c0024 ..> c0024: `inspectTask() calls publish()`
- c0024 ..> c0024: `inspectTask() calls startRefresh()`
- c0024 ..> c0024: `invalidate() calls cancelTimer()`
- c0024 ..> c0024: `invalidate() calls publish()`
- c0024 ..> c0024: `openDetails() calls invalidate()`
- c0024 ..> c0024: `openDetails() calls publish()`
- c0024 ..> c0024: `openDetails() calls startRefresh()`
- c0024 ..> c0024: `publishFailure() calls publish()`
- c0024 ..> c0024: `readCapability() calls accept()`
- c0024 ..> c0024: `readCapability() calls publish()`
- c0024 ..> c0024: `readOverview() calls publish()`
- c0024 ..> c0024: `readOverview() calls publishFailure()`
- c0024 ..> c0024: `readOverview() calls readCapability()`
- c0024 ..> c0024: `readOverview() calls readPlans()`
- c0024 ..> c0024: `readOverview() calls readProject()`
- c0024 ..> c0024: `readOverview() calls settle()`
- c0024 ..> c0024: `readPlans() calls accept()`
- c0024 ..> c0024: `readPlans() calls applyDetails()`
- c0024 ..> c0024: `readPlans() calls buildOverview()`
- c0024 ..> c0024: `readPlans() calls effectiveFilter()`
- c0024 ..> c0024: `readPlans() calls mergePlanTasks()`
- c0024 ..> c0024: `readPlans() calls publish()`
- c0024 ..> c0024: `readPlans() calls readPlanTasks()`
- c0024 ..> c0024: `readProject() calls accept()`
- c0024 ..> c0024: `readProject() calls publish()`
- c0024 ..> c0024: `readTaskDetail() calls partial()`
- c0024 ..> c0024: `refresh() calls startRefresh()`
- c0024 ..> c0024: `selectPlan() calls invalidate()`
- c0024 ..> c0024: `selectPlan() calls publish()`
- c0024 ..> c0024: `selectPlan() calls startRefresh()`
- c0024 ..> c0024: `selectProject() calls invalidate()`
- c0024 ..> c0024: `selectProject() calls publish()`
- c0024 ..> c0024: `selectProject() calls startRefresh()`
- c0024 ..> c0024: `selectTask() calls invalidate()`
- c0024 ..> c0024: `selectTask() calls publish()`
- c0024 ..> c0024: `selectTask() calls startRefresh()`
- c0024 ..> c0024: `setConnection() calls invalidate()`
- c0024 ..> c0024: `setConnection() calls publish()`
- c0024 ..> c0024: `setConnection() calls startRefresh()`
- c0024 ..> c0024: `setPanel() calls changePanel()`
- c0024 ..> c0024: `setPanelVisible() calls invalidate()`
- c0024 ..> c0024: `setPanelVisible() calls publish()`
- c0024 ..> c0024: `setPanelVisible() calls startRefresh()`
- c0024 ..> c0024: `setPlanFilter() calls filterUpdateForActive()`
- c0024 ..> c0024: `setPlanFilter() calls invalidate()`
- c0024 ..> c0024: `setPlanFilter() calls publish()`
- c0024 ..> c0024: `setPlanFilter() calls startRefresh()`
- c0024 ..> c0024: `settle() calls publish()`
- c0024 ..> c0024: `settle() calls startRefresh()`
- c0024 ..> c0024: `settle() calls visible()`
- c0024 ..> c0024: `startRefresh() calls cancelTimer()`
- c0024 ..> c0024: `startRefresh() calls readOverview()`
- c0024 ..> c0024: `startRefresh() calls visible()`
- c0024 ..> c0024: `togglePanel() calls changePanel()`
- c0024 ..> c0024: `togglePlanFilter() calls setPlanFilter()`
- c0024 --> c0025: `field options`
- c0024 ..> c0025: `type in constructor`
- c0024 ..> c0026: `accept() constructs PlanningReadFailure`
- c0024 ..> c0026: `partial() constructs PlanningReadFailure`
- c0024 ..> c0027: `accept() calls throwIfCancelled()`
- c0024 ..> c0027: `applyDetails() calls removePlan()`
- c0024 ..> c0027: `applyDetails() calls selectTaskId()`
- c0024 ..> c0027: `buildOverview() calls selectTaskId()`
- c0024 ..> c0027: `constructor() calls connectionAvailability()`
- c0024 ..> c0027: `filterUpdateForActive() calls defaultTaskId()`
- c0024 ..> c0027: `partial() calls throwIfCancelled()`
- c0024 ..> c0027: `publishFailure() calls failureAvailability()`
- c0024 ..> c0027: `readCapability() calls noPlanData()`
- c0024 ..> c0027: `readPlans() calls throwIfCancelled()`
- c0024 ..> c0027: `readProject() calls noPlanData()`
- c0024 ..> c0027: `selectPlan() calls defaultTaskId()`
- c0024 ..> c0027: `selectPlan() calls healthyPlanTasks()`
- c0024 ..> c0027: `setConnection() calls connectionAvailability()`
- c0024 ..> c0030: `type in buildPlanTasksEntry`
- c0024 ..> c0033: `type in accept`
- c0024 ..> c0033: `type in buildPlanTasksEntry`
- c0024 ..> c0033: `type in partial`
- c0024 --> c0034: `field current`
- c0024 ..> c0034: `type in buildOverview`
- c0024 ..> c0034: `type in filterUpdateForActive`
- c0024 ..> c0034: `type in mergePlanTasks`
- c0024 ..> c0034: `type in publish`
- c0024 ..> c0034: `type in readPlanTasks`
- c0024 ..> c0034: `type in state`
- c0024 ..> c0034: `type in subscribe`
- c0024 ..|> c0035: `implements`
- c0024 ..> c0083: `buildPlanTasksEntry() calls now()`
- c0024 ..> c0083: `readPlans() calls now()`
- c0024 ..> c0149: `type in effectiveFilter`
- c0024 ..> c0149: `type in setPlanFilter`
- c0024 ..> c0155: `type in buildOverview`
- c0024 ..> c0155: `type in mergePlanTasks`
- c0024 ..> c0155: `type in readPlanTasks`
- c0024 ..> c0159: `type in buildOverview`
- c0024 ..> c0159: `type in buildPlanTasksEntry`
- c0024 ..> c0164: `buildPlanTasksEntry() calls activeTasks()`
- c0024 ..> c0164: `buildPlanTasksEntry() calls taskCounts()`
- c0024 ..> c0164: `readPlans() calls sortPlans()`
- c0024 ..> c0164: `readProject() calls mappedProject()`
- c0025 --> c0028: `field clock`
- c0025 --> c0031: `field preferences`
- c0025 --> c0032: `field reader`
- c0026 --> c0029: `field failure`
- c0026 ..> c0029: `type in constructor`
- c0027 ..> c0022: `type in removePlan`
- c0027 ..> c0026: `throwIfCancelled() constructs PlanningReadFailure`
- c0027 ..> c0027: `selectTaskId() calls defaultTaskId()`
- c0027 ..> c0029: `type in failureAvailability`
- c0027 ..> c0034: `type in connectionAvailability`
- c0027 ..> c0034: `type in failureAvailability`
- c0027 ..> c0034: `type in healthyPlanTasks`
- c0027 ..> c0034: `type in noPlanData`
- c0027 ..> c0159: `type in defaultTaskId`
- c0027 ..> c0159: `type in selectTaskId`
- c0027 ..> c0164: `defaultTaskId() calls groupedTaskOrder()`
- c0030 --> c0029: `field error`
- c0030 --> c0152: `field counts`
- c0030 --> c0159: `field activeTasks`
- c0030 --> c0159: `field tasks`
- c0032 ..> c0033: `type in capabilities`
- c0032 ..> c0033: `type in plan`
- c0032 ..> c0033: `type in plans`
- c0032 ..> c0033: `type in projects`
- c0032 ..> c0033: `type in task`
- c0032 ..> c0033: `type in tasks`
- c0032 ..> c0149: `type in plans`
- c0032 ..> c0151: `type in capabilities`
- c0032 ..> c0154: `type in plan`
- c0032 ..> c0155: `type in plans`
- c0032 ..> c0156: `type in projects`
- c0032 ..> c0157: `type in task`
- c0032 ..> c0159: `type in tasks`
- c0033 --> c0029: `field error`
- c0034 --> c0029: `field detailError`
- c0034 --> c0029: `field error`
- c0034 --> c0030: `field planTasks`
- c0034 --> c0149: `field planFilter`
- c0034 --> c0151: `field capability`
- c0034 --> c0154: `field planDetail`
- c0034 --> c0155: `field plans`
- c0034 --> c0156: `field projects`
- c0034 --> c0157: `field taskDetail`
- c0035 --> c0034: `field state`
- c0035 ..> c0034: `type in subscribe`
- c0035 ..> c0149: `type in setPlanFilter`
- c0037 ..> c0005: `createPlanningRuntime() constructs ApiPlanningReader`
- c0037 ..> c0007: `createPlanningRuntime() constructs LocalPlanningPreferences`
- c0037 ..> c0018: `createPlanningRuntime() calls command()`
- c0037 ..> c0018: `createPlanningRuntime() calls mount()`
- c0037 ..> c0018: `createPlanningRuntime() calls setPromptActive()`
- c0037 ..> c0018: `createPlanningRuntime() calls status()`
- c0037 ..> c0018: `createPlanningRuntime() calls toggle()`
- c0037 ..> c0018: `createPlanningRuntime() constructs PiPlanningView`
- c0037 ..> c0024: `createPlanningRuntime() calls dispose()`
- c0037 ..> c0024: `createPlanningRuntime() calls setConnection()`
- c0037 ..> c0024: `createPlanningRuntime() constructs PlanningController`
- c0037 ..> c0083: `createPlanningRuntime() calls now()`
- c0037 ..> c0094: `type in createPlanningRuntime`
- c0040 ..> c0038: `type in initialCorrectionCycle`
- c0040 ..> c0135: `type in captureFailureReport`
- c0040 ..> c0147: `correctableCaptureError() calls rejectedHttpError()`
- c0040 ..> c0254: `captureFailureReport() calls sanitizeValue()`
- c0041 ..> c0041: `mergeFitRule() calls exampleLengths()`
- c0041 ..> c0125: `type in candidateFitRule`
- c0041 ..> c0125: `type in composeFitRule`
- c0041 ..> c0125: `type in fieldLimitGuidance`
- c0041 ..> c0125: `type in mergeFitRule`
- c0042 --> c0043: `field executionResults`
- c0042 --> c0043: `field previousResults`
- c0042 --> c0044: `field decisions`
- c0042 --> c0045: `field preservation`
- c0042 --> c0046: `field previous`
- c0042 --> c0109: `field resources`
- c0042 --> c0113: `field resources`
- c0042 --> c0128: `field memories`
- c0042 --> c0128: `field memory`
- c0046 --> c0109: `field codeArtifacts`
- c0046 --> c0113: `field documents`
- c0046 --> c0116: `field entities`
- c0046 --> c0128: `field memory`
- c0047 ..> c0004: `validateLinkDecisions() calls set()`
- c0047 ..> c0004: `validateLinkReviews() calls set()`
- c0047 ..> c0039: `authorizedMemory() constructs CaptureSelectionError`
- c0047 ..> c0042: `type in applyLinkReview`
- c0047 ..> c0042: `type in executeConnection`
- c0047 ..> c0042: `type in finishLinkExecution`
- c0047 ..> c0042: `type in prepareLinkReview`
- c0047 ..> c0042: `type in preserveConnections`
- c0047 ..> c0042: `type in readSelectedMemory`
- c0047 ..> c0042: `type in validateLinkDecisions`
- c0047 ..> c0042: `type in validateLinkReviews`
- c0047 ..> c0043: `type in executeConnection`
- c0047 ..> c0044: `type in validateLinkDecisions`
- c0047 ..> c0044: `type in validateLinkReviews`
- c0047 ..> c0044: `type in wantsEdge`
- c0047 ..> c0045: `type in validateLinkReviews`
- c0047 ..> c0046: `type in preparePreviousConnections`
- c0047 ..> c0047: `applyLinkReview() calls authorizedMemory()`
- c0047 ..> c0047: `applyLinkReview() calls executeConnection()`
- c0047 ..> c0047: `applyLinkReview() calls finishLinkExecution()`
- c0047 ..> c0047: `executeConnection() calls operationError()`
- c0047 ..> c0047: `prepareLinkReview() calls exclusiveMemory()`
- c0047 ..> c0047: `prepareLinkReview() calls readAttachmentRecords()`
- c0047 ..> c0047: `prepareLinkReview() calls readSelectedMemory()`
- c0047 ..> c0047: `preserveConnections() calls executeConnection()`
- c0047 ..> c0047: `validateLinkDecisions() calls wantsEdge()`
- c0047 ..> c0047: `validateLinkReviews() calls validateLinkDecisions()`
- c0047 ..> c0109: `type in readAttachmentRecords`
- c0047 ..> c0113: `type in readAttachmentRecords`
- c0047 ..> c0123: `type in applyLinkReview`
- c0047 ..> c0123: `type in authorizedMemory`
- c0047 ..> c0123: `type in prepareLinkReview`
- c0047 ..> c0123: `type in preparePreviousConnections`
- c0047 ..> c0123: `type in preserveConnections`
- c0047 ..> c0123: `type in readAttachmentRecords`
- c0047 ..> c0123: `type in readSelectedMemory`
- c0047 ..> c0128: `type in authorizedMemory`
- c0047 ..> c0128: `type in exclusiveMemory`
- c0047 ..> c0128: `type in prepareLinkReview`
- c0047 ..> c0128: `type in preparePreviousConnections`
- c0047 ..> c0128: `type in readAttachmentRecords`
- c0047 ..> c0128: `type in readSelectedMemory`
- c0047 ..> c0143: `type in applyLinkReview`
- c0047 ..> c0143: `type in authorizedMemory`
- c0047 ..> c0143: `type in prepareLinkReview`
- c0047 ..> c0147: `executeConnection() calls rejectedHttpStatus()`
- c0047 ..> c0188: `applyLinkReview() calls linkMemories()`
- c0047 ..> c0188: `preparePreviousConnections() calls getCodeArtifact()`
- c0047 ..> c0188: `preparePreviousConnections() calls getDocument()`
- c0047 ..> c0188: `preparePreviousConnections() calls getEntity()`
- c0047 ..> c0188: `preserveConnections() calls linkEntityMemory()`
- c0047 ..> c0188: `preserveConnections() calls updateMemory()`
- c0047 ..> c0188: `readAttachmentRecords() calls getCodeArtifact()`
- c0047 ..> c0188: `readAttachmentRecords() calls getDocument()`
- c0047 ..> c0191: `authorizedMemory() calls get()`
- c0047 ..> c0191: `prepareLinkReview() calls get()`
- c0047 ..> c0191: `preparePreviousConnections() calls get()`
- c0047 ..> c0191: `preparePreviousConnections() calls getMemoryEntityIds()`
- c0047 ..> c0191: `readSelectedMemory() calls get()`
- c0047 ..> c0191: `validateLinkDecisions() calls get()`
- c0047 ..> c0232: `executeConnection() calls execute()`
- c0047 ..> c0254: `operationError() calls errorMessage()`
- c0047 ..> c0254: `prepareLinkReview() calls hasSensitiveData()`
- c0047 ..> c0254: `preparePreviousConnections() calls hasSensitiveData()`
- c0047 ..> c0254: `readAttachmentRecords() calls hasSensitiveData()`
- c0047 ..> c0254: `validateLinkDecisions() calls hasSensitiveData()`
- c0047 ..> c0287: `validateLinkDecisions() calls trim()`
- c0048 --> c0143: `field scope`
- c0050 --|> c0048: `inherits`
- c0052 ..> c0039: `checkMergeEntity() constructs CaptureSelectionError`
- c0052 ..> c0039: `preflightMergeConnections() constructs CaptureSelectionError`
- c0052 ..> c0039: `requireResourceScope() constructs CaptureSelectionError`
- c0052 ..> c0048: `type in checkMergeAttachments`
- c0052 ..> c0048: `type in checkMergeEntity`
- c0052 ..> c0048: `type in preflightMergeConnections`
- c0052 ..> c0048: `type in requireResourceScope`
- c0052 ..> c0049: `type in checkMergeAttachments`
- c0052 ..> c0049: `type in collectMergeConnections`
- c0052 ..> c0049: `type in preflightMergeConnections`
- c0052 ..> c0049: `type in preserveMergeConnections`
- c0052 ..> c0050: `type in preserveMergeConnections`
- c0052 ..> c0052: `checkMergeAttachments() calls requireResourceScope()`
- c0052 ..> c0052: `collectMergeConnections() calls union()`
- c0052 ..> c0052: `preflightMergeConnections() calls checkMergeAttachments()`
- c0052 ..> c0052: `preflightMergeConnections() calls checkMergeEntity()`
- c0052 ..> c0052: `preserveMergeConnections() calls checkMergeAttachments()`
- c0052 ..> c0052: `preserveMergeConnections() calls checkMergeEntity()`
- c0052 ..> c0052: `preserveMergeConnections() calls preflightMergeConnections()`
- c0052 ..> c0052: `preserveMergeConnections() calls union()`
- c0052 ..> c0123: `type in checkMergeAttachments`
- c0052 ..> c0123: `type in checkMergeEntity`
- c0052 ..> c0123: `type in collectMergeConnections`
- c0052 ..> c0123: `type in preflightMergeConnections`
- c0052 ..> c0123: `type in preserveMergeConnections`
- c0052 ..> c0128: `type in collectMergeConnections`
- c0052 ..> c0188: `checkMergeAttachments() calls getCodeArtifact()`
- c0052 ..> c0188: `checkMergeAttachments() calls getDocument()`
- c0052 ..> c0188: `checkMergeAttachments() calls getFile()`
- c0052 ..> c0188: `checkMergeEntity() calls getEntity()`
- c0052 ..> c0188: `preserveMergeConnections() calls linkEntityMemory()`
- c0052 ..> c0188: `preserveMergeConnections() calls linkMemories()`
- c0052 ..> c0188: `preserveMergeConnections() calls updateMemory()`
- c0052 ..> c0191: `collectMergeConnections() calls getMemoryEntityIds()`
- c0052 ..> c0191: `preflightMergeConnections() calls get()`
- c0052 ..> c0232: `preserveMergeConnections() calls execute()`
- c0053 --> c0060: `field candidates`
- c0058 --> c0060: `field candidate`
- c0058 --> c0073: `field neighborhood`
- c0058 --> c0128: `field overlaps`
- c0060 --> c0063: `field codeArtifacts`
- c0060 --> c0069: `field documents`
- c0060 --> c0071: `field entities`
- c0060 --> c0078: `field relationships`
- c0061 --> c0059: `field excludeBranches`
- c0062 --> c0059: `field deferredBranches`
- c0063 --|> c0220: `inherits`
- c0064 --> c0055: `field action`
- c0064 --> c0081: `field reuse`
- c0065 --> c0042: `field linkReview`
- c0065 --> c0055: `field action`
- c0066 --> c0262: `field status`
- c0067 --> c0065: `field candidates`
- c0067 --> c0269: `field status`
- c0068 --> c0066: `field conflicts`
- c0068 --> c0067: `field jobs`
- c0069 --|> c0221: `inherits`
- c0071 --|> c0223: `inherits`
- c0072 --> c0049: `field connections`
- c0072 --> c0060: `field candidate`
- c0072 --> c0128: `field memories`
- c0073 --> c0109: `field codeArtifacts`
- c0073 --> c0113: `field documents`
- c0073 --> c0116: `field entities`
- c0073 --> c0118: `field relationships`
- c0074 --> c0085: `field uncertainWrite`
- c0074 --> c0274: `field supersession`
- c0075 --|> c0139: `inherits`
- c0076 --|> c0262: `inherits`
- c0078 --|> c0225: `inherits`
- c0079 --> c0262: `field conflict`
- c0081 --> c0082: `field codeArtifacts`
- c0081 --> c0082: `field documents`
- c0081 --> c0082: `field entities`
- c0081 --> c0082: `field relationships`
- c0083 ..> c0004: `activity() calls set()`
- c0083 ..> c0004: `neighborhoodEntities() calls set()`
- c0083 ..> c0004: `neighborhoodMatches() calls set()`
- c0083 ..> c0004: `preflightReuseSelections() calls set()`
- c0083 ..> c0019: `checkpoint() calls run()`
- c0083 ..> c0019: `resolveConflict() calls run()`
- c0083 ..> c0019: `runBranchWorker() calls run()`
- c0083 ..> c0039: `composeMerge() constructs CaptureSelectionError`
- c0083 ..> c0039: `equivalentMemory() constructs CaptureSelectionError`
- c0083 ..> c0039: `finishMerge() constructs CaptureSelectionError`
- c0083 ..> c0039: `processCandidates() constructs CaptureSelectionError`
- c0083 ..> c0039: `readMaintenanceTargets() constructs CaptureSelectionError`
- c0083 ..> c0039: `retireCandidate() constructs CaptureSelectionError`
- c0083 ..> c0039: `supersedeCandidate() constructs CaptureSelectionError`
- c0083 ..> c0039: `supersessionAlreadyApplied() constructs CaptureSelectionError`
- c0083 ..> c0039: `verifyEnrichmentTargetScope() constructs CaptureSelectionError`
- c0083 ..> c0039: `verifyRequestedMerge() constructs CaptureSelectionError`
- c0083 ..> c0039: `verifySiblingResourceScope() constructs CaptureSelectionError`
- c0083 ..> c0040: `executeLinkReview() calls initialCorrectionCycle()`
- c0083 ..> c0040: `migrateLegacyLinkReview() calls initialCorrectionCycle()`
- c0083 ..> c0040: `planLinkReviews() calls captureFailureReport()`
- c0083 ..> c0040: `planLinkReviews() calls initialCorrectionCycle()`
- c0083 ..> c0040: `processOrderedCandidates() calls initialCorrectionCycle()`
- c0083 ..> c0040: `recordCandidateFailure() calls correctableCaptureError()`
- c0083 ..> c0040: `recordCandidateFailure() calls initialCorrectionCycle()`
- c0083 ..> c0040: `recordLinkReviewFailure() calls correctableCaptureError()`
- c0083 ..> c0040: `refreshLinkReview() calls correctableCaptureError()`
- c0083 ..> c0040: `reviewExecutionFailure() calls captureFailureReport()`
- c0083 ..> c0040: `reviewExecutionFailure() calls initialCorrectionCycle()`
- c0083 ..> c0040: `saveCorrectableFailure() calls correctableCaptureError()`
- c0083 ..> c0040: `saveCorrectableFailure() calls initialCorrectionCycle()`
- c0083 ..> c0041: `composeMerge() calls composeFitRule()`
- c0083 ..> c0041: `composeMerge() calls fieldLimitGuidance()`
- c0083 ..> c0041: `composeMerge() calls withContentLength()`
- c0083 ..> c0041: `policyFor() calls candidateFitRule()`
- c0083 ..> c0041: `policyFor() calls fieldLimitGuidance()`
- c0083 ..> c0041: `policyFor() calls mergeFitRule()`
- c0083 ..> c0041: `reviewExecutionFailure() calls fieldLimitGuidance()`
- c0083 ..> c0042: `type in planLinkReviews`
- c0083 ..> c0042: `type in prepareLinkReviews`
- c0083 ..> c0042: `type in previousSupersessionCompleted`
- c0083 ..> c0042: `type in recordLinkReviewFailure`
- c0083 ..> c0042: `type in refreshLinkReview`
- c0083 ..> c0047: `executeLinkReview() calls applyLinkReview()`
- c0083 ..> c0047: `executeLinkReview() calls preserveConnections()`
- c0083 ..> c0047: `refreshLinkReview() calls prepareLinkReview()`
- c0083 ..> c0047: `refreshLinkReview() calls preparePreviousConnections()`
- c0083 ..> c0052: `composeMerge() calls collectMergeConnections()`
- c0083 ..> c0052: `composeMerge() calls preflightMergeConnections()`
- c0083 ..> c0052: `finishMerge() calls collectMergeConnections()`
- c0083 ..> c0052: `finishMerge() calls preserveMergeConnections()`
- c0083 ..> c0052: `mergeCandidate() calls collectMergeConnections()`
- c0083 ..> c0052: `mergeCandidate() calls preflightMergeConnections()`
- c0083 --> c0056: `field activityPhase`
- c0083 ..> c0056: `type in activity`
- c0083 ..> c0057: `type in advance`
- c0083 ..> c0057: `type in advanceWatermark`
- c0083 ..> c0058: `type in prepareOverlapBatch`
- c0083 ..> c0059: `type in checkpointBranch`
- c0083 ..> c0059: `type in checkpointBranches`
- c0083 ..> c0059: `type in runBranchWorker`
- c0083 ..> c0060: `type in addConflict`
- c0083 ..> c0060: `type in applyDecision`
- c0083 ..> c0060: `type in buildCorrectionParameters`
- c0083 ..> c0060: `type in composeMerge`
- c0083 ..> c0060: `type in correctCandidateFailures`
- c0083 ..> c0060: `type in correctedCaptureOutcome`
- c0083 ..> c0060: `type in correctionDraftCandidate`
- c0083 ..> c0060: `type in createMemory`
- c0083 ..> c0060: `type in decideOverlap`
- c0083 ..> c0060: `type in decideOverlapBatch`
- c0083 ..> c0060: `type in destinationProjects`
- c0083 ..> c0060: `type in executeLinkReview`
- c0083 ..> c0060: `type in executeLinkReviews`
- c0083 ..> c0060: `type in existingNeighborhood`
- c0083 ..> c0060: `type in finishMerge`
- c0083 ..> c0060: `type in finishReviewedSupersession`
- c0083 ..> c0060: `type in finishSupersession`
- c0083 ..> c0060: `type in loadCandidates`
- c0083 ..> c0060: `type in loadOverlaps`
- c0083 ..> c0060: `type in mergeCandidate`
- c0083 ..> c0060: `type in neighborhoodEntities`
- c0083 ..> c0060: `type in parseCorrectionSubmission`
- c0083 ..> c0060: `type in planConflictReplacement`
- c0083 ..> c0060: `type in planLinkReviews`
- c0083 ..> c0060: `type in prepareDestination`
- c0083 ..> c0060: `type in prepareLinkReviews`
- c0083 ..> c0060: `type in prepareOverlapBatch`
- c0083 ..> c0060: `type in processCandidate`
- c0083 ..> c0060: `type in processCandidates`
- c0083 ..> c0060: `type in processKnowledgeCheckpoint`
- c0083 ..> c0060: `type in processOrderedCandidates`
- c0083 ..> c0060: `type in processReplacementCheckpoint`
- c0083 ..> c0060: `type in recordCandidateFailure`
- c0083 ..> c0060: `type in recordEscalation`
- c0083 ..> c0060: `type in recordLinkReviewFailure`
- c0083 ..> c0060: `type in refreshLinkReview`
- c0083 ..> c0060: `type in resolveCorrectionCandidate`
- c0083 ..> c0060: `type in resolveDestination`
- c0083 ..> c0060: `type in retireCandidate`
- c0083 ..> c0060: `type in reviewExecutionFailure`
- c0083 ..> c0060: `type in reviewLinks`
- c0083 ..> c0060: `type in saveCorrectableFailure`
- c0083 ..> c0060: `type in savedCorrectedCandidate`
- c0083 ..> c0060: `type in skipCandidate`
- c0083 ..> c0060: `type in supersedeCandidate`
- c0083 ..> c0060: `type in validateDecision`
- c0083 ..> c0060: `type in validateMaintenanceAction`
- c0083 ..> c0060: `type in writeKnowledge`
- c0083 ..> c0061: `type in checkpoint`
- c0083 ..> c0061: `type in checkpointBranches`
- c0083 ..> c0061: `type in checkpointPass`
- c0083 ..> c0061: `type in processPending`
- c0083 ..> c0062: `type in appendCheckpointResult`
- c0083 ..> c0062: `type in checkpoint`
- c0083 ..> c0062: `type in checkpointBranch`
- c0083 ..> c0062: `type in checkpointPass`
- c0083 ..> c0062: `type in correctCandidateFailures`
- c0083 ..> c0062: `type in pauseCandidate`
- c0083 ..> c0062: `type in processBranchJob`
- c0083 ..> c0062: `type in processCandidates`
- c0083 ..> c0062: `type in processJob`
- c0083 ..> c0062: `type in processOrderedCandidates`
- c0083 ..> c0062: `type in processPending`
- c0083 ..> c0062: `type in recordBranchFailure`
- c0083 ..> c0062: `type in recordCandidateFailure`
- c0083 ..> c0062: `type in runBranchWorker`
- c0083 ..> c0064: `type in addConflict`
- c0083 ..> c0064: `type in applyDecision`
- c0083 ..> c0064: `type in composeMerge`
- c0083 ..> c0064: `type in correctedCaptureOutcome`
- c0083 ..> c0064: `type in decideOverlap`
- c0083 ..> c0064: `type in finishMerge`
- c0083 ..> c0064: `type in finishSupersession`
- c0083 ..> c0064: `type in mergeCandidate`
- c0083 ..> c0064: `type in parseCorrectionSubmission`
- c0083 ..> c0064: `type in preflightReuseSelections`
- c0083 ..> c0064: `type in recordEscalation`
- c0083 ..> c0064: `type in retireCandidate`
- c0083 ..> c0064: `type in savedCorrectedCandidate`
- c0083 ..> c0064: `type in skipCandidate`
- c0083 ..> c0064: `type in supersedeCandidate`
- c0083 ..> c0064: `type in validateDecision`
- c0083 ..> c0064: `type in validateDecisionEnrichment`
- c0083 ..> c0064: `type in validateDecisionReuse`
- c0083 ..> c0064: `type in validateDecisionTargets`
- c0083 ..> c0064: `type in validateMaintenanceAction`
- c0083 ..> c0068: `type in diagnostics`
- c0083 ..> c0070: `type in enqueue`
- c0083 ..> c0070: `type in enqueueSnapshot`
- c0083 ..> c0072: `type in composeMerge`
- c0083 ..> c0072: `type in correctedCaptureOutcome`
- c0083 ..> c0072: `type in correctionDraftCandidate`
- c0083 ..> c0072: `type in finishMerge`
- c0083 ..> c0072: `type in parseCorrectionSubmission`
- c0083 ..> c0072: `type in savedCorrectedCandidate`
- c0083 ..> c0073: `type in existingNeighborhood`
- c0083 ..> c0073: `type in validateDecision`
- c0083 ..> c0075: `assertModelCallAllowedNow() constructs CapturePause`
- c0083 ..> c0075: `assertWriteAllowedNow() constructs CapturePause`
- c0083 ..> c0075: `decideOverlap() constructs CapturePause`
- c0083 ..> c0075: `ensureModelCallAllowed() constructs CapturePause`
- c0083 ..> c0075: `ensureWriteAllowed() constructs CapturePause`
- c0083 ..> c0075: `evidenceReadTool() constructs CapturePause`
- c0083 ..> c0075: `loadOverlaps() constructs CapturePause`
- c0083 ..> c0075: `neighborhoodEntity() constructs CapturePause`
- c0083 ..> c0075: `neighborhoodMatches() constructs CapturePause`
- c0083 ..> c0075: `neighborhoodRelationships() constructs CapturePause`
- c0083 ..> c0075: `processCandidate() constructs CapturePause`
- c0083 ..> c0075: `processJob() constructs CapturePause`
- c0083 ..> c0075: `stop() constructs CapturePause`
- c0083 ..> c0075: `type in pauseCandidate`
- c0083 ..> c0076: `type in pendingConflicts`
- c0083 ..> c0076: `type in verifyConflictOrigin`
- c0083 ..> c0077: `ensureModelCallAllowed() constructs CaptureProgress`
- c0083 ..> c0079: `type in applyConflictResolution`
- c0083 ..> c0079: `type in markConflictResolved`
- c0083 ..> c0079: `type in rejectConflict`
- c0083 ..> c0079: `type in resolve`
- c0083 ..> c0079: `type in resolveConflict`
- c0083 ..> c0079: `type in resolveConflictOwned`
- c0083 ..> c0080: `type in isResourceInDestination`
- c0083 ..> c0080: `type in preflightReuseSelections`
- c0083 ..> c0080: `type in verifySiblingResourceScope`
- c0083 ..> c0083: `activity() calls publishActivity()`
- c0083 ..> c0083: `advanceWatermark() calls advance()`
- c0083 ..> c0083: `applyConflictResolution() calls applySupersession()`
- c0083 ..> c0083: `applyConflictResolution() calls createResolutionReplacement()`
- c0083 ..> c0083: `applyConflictResolution() calls ensureWriteAllowed()`
- c0083 ..> c0083: `applyConflictResolution() calls executeResolutionLinks()`
- c0083 ..> c0083: `applyConflictResolution() calls failConflictResolution()`
- c0083 ..> c0083: `applyConflictResolution() calls markConflictResolved()`
- c0083 ..> c0083: `applyConflictResolution() calls planConflictReplacement()`
- c0083 ..> c0083: `applyConflictResolution() calls updateResolutionReplacement()`
- c0083 ..> c0083: `applyDecision() calls checkpointOutcome()`
- c0083 ..> c0083: `applyDecision() calls createMemory()`
- c0083 ..> c0083: `applyDecision() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `applyDecision() calls equivalentMemory()`
- c0083 ..> c0083: `applyDecision() calls mergeCandidate()`
- c0083 ..> c0083: `applyDecision() calls preflightReuseSelections()`
- c0083 ..> c0083: `applyDecision() calls recordEscalation()`
- c0083 ..> c0083: `applyDecision() calls retireCandidate()`
- c0083 ..> c0083: `applyDecision() calls skipCandidate()`
- c0083 ..> c0083: `applyDecision() calls supersedeCandidate()`
- c0083 ..> c0083: `applyDecision() calls writeKnowledge()`
- c0083 ..> c0083: `applySupersession() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `applySupersession() calls recordSupersession()`
- c0083 ..> c0083: `applySupersession() calls supersessionAlreadyApplied()`
- c0083 ..> c0083: `assertModelCallAllowedNow() calls canReadNow()`
- c0083 ..> c0083: `assertWriteAllowedNow() calls canWriteNow()`
- c0083 ..> c0083: `cancellableClient() calls read()`
- c0083 ..> c0083: `cancellableKnowledge() calls read()`
- c0083 ..> c0083: `checkpoint() calls checkpointPass()`
- c0083 ..> c0083: `checkpoint() calls enabled()`
- c0083 ..> c0083: `checkpointBranch() calls runBranchWorker()`
- c0083 ..> c0083: `checkpointPass() calls appendCheckpointResult()`
- c0083 ..> c0083: `checkpointPass() calls checkpointBranch()`
- c0083 ..> c0083: `checkpointPass() calls checkpointBranches()`
- c0083 ..> c0083: `checkpointPass() calls enabled()`
- c0083 ..> c0083: `composeMerge() calls checkpointOutcome()`
- c0083 ..> c0083: `composeMerge() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `composeMerge() calls ensureWriteAllowed()`
- c0083 ..> c0083: `composeMerge() calls fieldLimits()`
- c0083 ..> c0083: `composeMerge() calls readMaintenanceTargets()`
- c0083 ..> c0083: `constructor() calls activity()`
- c0083 ..> c0083: `constructor() calls assertModelCallAllowedNow()`
- c0083 ..> c0083: `constructor() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `constructor() calls cancellableClient()`
- c0083 ..> c0083: `constructor() calls read()`
- c0083 ..> c0083: `correctCandidateFailures() calls recordCandidateFailure()`
- c0083 ..> c0083: `correctCandidateFailures() calls reviewExecutionFailure()`
- c0083 ..> c0083: `createMemory() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `createMemory() calls checkpointOutcome()`
- c0083 ..> c0083: `createMemory() calls ensureWriteAllowed()`
- c0083 ..> c0083: `createResolutionReplacement() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `createResolutionReplacement() calls ensureWriteAllowed()`
- c0083 ..> c0083: `decideOverlap() calls checkpointOutcome()`
- c0083 ..> c0083: `decideOverlap() calls enabled()`
- c0083 ..> c0083: `decideOverlap() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `decideOverlap() calls existingNeighborhood()`
- c0083 ..> c0083: `decideOverlap() calls fieldLimits()`
- c0083 ..> c0083: `decideOverlap() calls policyFor()`
- c0083 ..> c0083: `decideOverlap() calls validateDecision()`
- c0083 ..> c0083: `decideOverlapBatch() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `decideOverlapBatch() calls fieldLimits()`
- c0083 ..> c0083: `decideOverlapBatch() calls policyFor()`
- c0083 ..> c0083: `decideOverlapBatch() calls prepareOverlapBatch()`
- c0083 ..> c0083: `destinationProjects() calls resolveDestination()`
- c0083 ..> c0083: `enabled() calls getMode()`
- c0083 ..> c0083: `enabled() calls isEnabled()`
- c0083 ..> c0083: `enqueueSnapshot() calls getMode()`
- c0083 ..> c0083: `enqueueSnapshot() calls isEnabled()`
- c0083 ..> c0083: `ensureModelCallAllowed() calls enabled()`
- c0083 ..> c0083: `ensureWriteAllowed() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `ensureWriteAllowed() calls enabled()`
- c0083 ..> c0083: `ensureWriteAllowed() calls getMode()`
- c0083 ..> c0083: `equivalentMemory() calls ensureWriteAllowed()`
- c0083 ..> c0083: `evidenceReadTool() calls canReadNow()`
- c0083 ..> c0083: `evidenceReadTool() calls enabled()`
- c0083 ..> c0083: `executeLinkReview() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `executeLinkReview() calls checkpointOutcome()`
- c0083 ..> c0083: `executeLinkReview() calls ensureWriteAllowed()`
- c0083 ..> c0083: `executeLinkReview() calls finishReviewedSupersession()`
- c0083 ..> c0083: `executeLinkReview() calls previousSupersessionCompleted()`
- c0083 ..> c0083: `executeLinkReview() calls recordLinkReviewFailure()`
- c0083 ..> c0083: `executeLinkReviews() calls executeLinkReview()`
- c0083 ..> c0083: `executeResolutionLinks() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `executeResolutionLinks() calls ensureWriteAllowed()`
- c0083 ..> c0083: `executeResolutionLinks() calls linkResolutionEntity()`
- c0083 ..> c0083: `existingNeighborhood() calls neighborhoodEntities()`
- c0083 ..> c0083: `existingNeighborhood() calls neighborhoodRelationships()`
- c0083 ..> c0083: `fieldLimits() calls read()`
- c0083 ..> c0083: `finishMerge() calls applySupersession()`
- c0083 ..> c0083: `finishMerge() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `finishMerge() calls checkpointOutcome()`
- c0083 ..> c0083: `finishMerge() calls ensureWriteAllowed()`
- c0083 ..> c0083: `finishMerge() calls readMaintenanceTargets()`
- c0083 ..> c0083: `finishMerge() calls verifyRequestedMerge()`
- c0083 ..> c0083: `finishReviewedSupersession() calls finishSupersession()`
- c0083 ..> c0083: `finishSupersession() calls applySupersession()`
- c0083 ..> c0083: `finishSupersession() calls checkpointOutcome()`
- c0083 ..> c0083: `linkResolutionEntity() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `linkResolutionEntity() calls ensureWriteAllowed()`
- c0083 ..> c0083: `loadCandidates() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `loadCandidates() calls evidenceReadTool()`
- c0083 ..> c0083: `loadCandidates() calls fieldLimits()`
- c0083 ..> c0083: `loadCandidates() calls policyFor()`
- c0083 ..> c0083: `loadCandidates() calls sourceInspectionTool()`
- c0083 ..> c0083: `loadOverlaps() calls checkpointOutcome()`
- c0083 ..> c0083: `loadOverlaps() calls enabled()`
- c0083 ..> c0083: `mergeCandidate() calls checkpointOutcome()`
- c0083 ..> c0083: `mergeCandidate() calls composeMerge()`
- c0083 ..> c0083: `mergeCandidate() calls createMemory()`
- c0083 ..> c0083: `mergeCandidate() calls ensureWriteAllowed()`
- c0083 ..> c0083: `mergeCandidate() calls finishMerge()`
- c0083 ..> c0083: `mergeCandidate() calls preflightReuseSelections()`
- c0083 ..> c0083: `mergeCandidate() calls readMaintenanceTargets()`
- c0083 ..> c0083: `mergeCandidate() calls writeKnowledge()`
- c0083 ..> c0083: `migrateLegacyLinkReview() calls checkpointOutcome()`
- c0083 ..> c0083: `migrateLegacyLinkReview() calls connectionUncertainty()`
- c0083 ..> c0083: `mutate() calls activity()`
- c0083 ..> c0083: `mutate() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `neighborhoodEntities() calls neighborhoodEntity()`
- c0083 ..> c0083: `neighborhoodEntities() calls neighborhoodMatches()`
- c0083 ..> c0083: `neighborhoodEntity() calls enabled()`
- c0083 ..> c0083: `neighborhoodMatches() calls enabled()`
- c0083 ..> c0083: `neighborhoodRelationships() calls enabled()`
- c0083 ..> c0083: `ownedConflict() calls verifyConflictOrigin()`
- c0083 ..> c0083: `parseCorrectionSubmission() calls resolveCorrectionCandidate()`
- c0083 ..> c0083: `parseCorrectionSubmission() calls validateDecision()`
- c0083 ..> c0083: `pendingConflicts() calls verifyConflictOrigin()`
- c0083 ..> c0083: `planConflictReplacement() calls ensureWriteAllowed()`
- c0083 ..> c0083: `planConflictReplacement() calls readSavedMemory()`
- c0083 ..> c0083: `planConflictReplacement() calls revisionResources()`
- c0083 ..> c0083: `planLinkReviews() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `planLinkReviews() calls ensureWriteAllowed()`
- c0083 ..> c0083: `preflightRetirement() calls confirmedRetirement()`
- c0083 ..> c0083: `preflightRetirement() calls readMaintenanceTargets()`
- c0083 ..> c0083: `preflightReuseSelections() calls verifySiblingResourceScope()`
- c0083 ..> c0083: `prepareDestination() calls checkpointOutcome()`
- c0083 ..> c0083: `prepareDestination() calls destinationProjects()`
- c0083 ..> c0083: `prepareLinkReviews() calls checkpointOutcome()`
- c0083 ..> c0083: `prepareLinkReviews() calls ensureWriteAllowed()`
- c0083 ..> c0083: `prepareLinkReviews() calls migrateLegacyLinkReview()`
- c0083 ..> c0083: `prepareLinkReviews() calls refreshLinkReview()`
- c0083 ..> c0083: `prepareOverlapBatch() calls existingNeighborhood()`
- c0083 ..> c0083: `prepareOverlapBatch() calls loadOverlaps()`
- c0083 ..> c0083: `prepareOverlapBatch() calls prepareDestination()`
- c0083 ..> c0083: `previousSupersessionCompleted() calls ensureWriteAllowed()`
- c0083 ..> c0083: `processBranchJob() calls processJob()`
- c0083 ..> c0083: `processBranchJob() calls recordBranchFailure()`
- c0083 ..> c0083: `processCandidate() calls applyDecision()`
- c0083 ..> c0083: `processCandidate() calls checkpointOutcome()`
- c0083 ..> c0083: `processCandidate() calls decideOverlap()`
- c0083 ..> c0083: `processCandidate() calls enabled()`
- c0083 ..> c0083: `processCandidate() calls getMode()`
- c0083 ..> c0083: `processCandidate() calls loadOverlaps()`
- c0083 ..> c0083: `processCandidate() calls mergeCandidate()`
- c0083 ..> c0083: `processCandidate() calls prepareDestination()`
- c0083 ..> c0083: `processCandidate() calls processKnowledgeCheckpoint()`
- c0083 ..> c0083: `processCandidate() calls processReplacementCheckpoint()`
- c0083 ..> c0083: `processCandidate() calls retireCandidate()`
- c0083 ..> c0083: `processCandidates() calls correctCandidateFailures()`
- c0083 ..> c0083: `processCandidates() calls processOrderedCandidates()`
- c0083 ..> c0083: `processCandidates() calls recordCandidateFailure()`
- c0083 ..> c0083: `processCandidates() calls saveCorrectableFailure()`
- c0083 ..> c0083: `processJob() calls decideOverlapBatch()`
- c0083 ..> c0083: `processJob() calls enabled()`
- c0083 ..> c0083: `processJob() calls getMode()`
- c0083 ..> c0083: `processJob() calls loadCandidates()`
- c0083 ..> c0083: `processJob() calls processCandidates()`
- c0083 ..> c0083: `processJob() calls reviewLinks()`
- c0083 ..> c0083: `processKnowledgeCheckpoint() calls finishSupersession()`
- c0083 ..> c0083: `processKnowledgeCheckpoint() calls writeKnowledge()`
- c0083 ..> c0083: `processOrderedCandidates() calls checkpointOutcome()`
- c0083 ..> c0083: `processOrderedCandidates() calls processCandidate()`
- c0083 ..> c0083: `processOrderedCandidates() calls processCandidates()`
- c0083 ..> c0083: `processOrderedCandidates() calls recordCandidateFailure()`
- c0083 ..> c0083: `processOrderedCandidates() calls saveCorrectableFailure()`
- c0083 ..> c0083: `processReplacementCheckpoint() calls finishSupersession()`
- c0083 ..> c0083: `processReplacementCheckpoint() calls writeKnowledge()`
- c0083 ..> c0083: `publishActivity() calls onActivity()`
- c0083 ..> c0083: `read() calls activity()`
- c0083 ..> c0083: `read() calls readSignal()`
- c0083 ..> c0083: `readMaintenanceTargets() calls ensureWriteAllowed()`
- c0083 ..> c0083: `recordCandidateFailure() calls candidateUncertainty()`
- c0083 ..> c0083: `recordCandidateFailure() calls checkpointOutcome()`
- c0083 ..> c0083: `recordCandidateFailure() calls isModelFailure()`
- c0083 ..> c0083: `recordCandidateFailure() calls pauseCandidate()`
- c0083 ..> c0083: `recordEscalation() calls checkpointOutcome()`
- c0083 ..> c0083: `recordLinkReviewFailure() calls checkpointOutcome()`
- c0083 ..> c0083: `recordLinkReviewFailure() calls connectionUncertainty()`
- c0083 ..> c0083: `refreshLinkReview() calls ensureWriteAllowed()`
- c0083 ..> c0083: `resolve() calls resolveConflict()`
- c0083 ..> c0083: `resolveConflict() calls resolveConflictOwned()`
- c0083 ..> c0083: `resolveConflictOwned() calls applyConflictResolution()`
- c0083 ..> c0083: `resolveConflictOwned() calls enabled()`
- c0083 ..> c0083: `resolveConflictOwned() calls ownedConflict()`
- c0083 ..> c0083: `resolveConflictOwned() calls rejectConflict()`
- c0083 ..> c0083: `resolveConflictOwned() calls resolutionTarget()`
- c0083 ..> c0083: `resolveConflictOwned() calls validateResolutionEvidence()`
- c0083 ..> c0083: `retireCandidate() calls applySupersession()`
- c0083 ..> c0083: `retireCandidate() calls checkpointOutcome()`
- c0083 ..> c0083: `retireCandidate() calls confirmedRetirement()`
- c0083 ..> c0083: `retireCandidate() calls ensureWriteAllowed()`
- c0083 ..> c0083: `retireCandidate() calls preflightRetirement()`
- c0083 ..> c0083: `reviewExecutionFailure() calls buildCorrectionParameters()`
- c0083 ..> c0083: `reviewExecutionFailure() calls checkpointOutcome()`
- c0083 ..> c0083: `reviewExecutionFailure() calls correctedCaptureOutcome()`
- c0083 ..> c0083: `reviewExecutionFailure() calls correctionDraftCandidate()`
- c0083 ..> c0083: `reviewExecutionFailure() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `reviewExecutionFailure() calls fieldLimits()`
- c0083 ..> c0083: `reviewExecutionFailure() calls parseCorrectionSubmission()`
- c0083 ..> c0083: `reviewExecutionFailure() calls savedCorrectedCandidate()`
- c0083 ..> c0083: `reviewLinks() calls executeLinkReviews()`
- c0083 ..> c0083: `reviewLinks() calls planLinkReviews()`
- c0083 ..> c0083: `reviewLinks() calls prepareLinkReviews()`
- c0083 ..> c0083: `revisionResources() calls read()`
- c0083 ..> c0083: `runBranchWorker() calls enabled()`
- c0083 ..> c0083: `runBranchWorker() calls processBranchJob()`
- c0083 ..> c0083: `saveCorrectableFailure() calls candidateUncertainty()`
- c0083 ..> c0083: `saveCorrectableFailure() calls checkpointOutcome()`
- c0083 ..> c0083: `saveCorrectableFailure() calls isModelFailure()`
- c0083 ..> c0083: `skipCandidate() calls checkpointOutcome()`
- c0083 ..> c0083: `skipCandidate() calls verifyEnrichmentTargetScope()`
- c0083 ..> c0083: `skipCandidate() calls writeKnowledge()`
- c0083 ..> c0083: `supersedeCandidate() calls checkpointOutcome()`
- c0083 ..> c0083: `supersedeCandidate() calls createMemory()`
- c0083 ..> c0083: `supersedeCandidate() calls ensureModelCallAllowed()`
- c0083 ..> c0083: `supersedeCandidate() calls ensureWriteAllowed()`
- c0083 ..> c0083: `supersedeCandidate() calls finishSupersession()`
- c0083 ..> c0083: `supersedeCandidate() calls preflightReuseSelections()`
- c0083 ..> c0083: `supersedeCandidate() calls writeKnowledge()`
- c0083 ..> c0083: `supersessionAlreadyApplied() calls ensureWriteAllowed()`
- c0083 ..> c0083: `updateResolutionReplacement() calls assertWriteAllowedNow()`
- c0083 ..> c0083: `updateResolutionReplacement() calls ensureWriteAllowed()`
- c0083 ..> c0083: `validateDecision() calls validateDecisionEnrichment()`
- c0083 ..> c0083: `validateDecision() calls validateDecisionReuse()`
- c0083 ..> c0083: `validateDecision() calls validateDecisionTargets()`
- c0083 ..> c0083: `validateDecision() calls validateMaintenanceAction()`
- c0083 ..> c0083: `validateResolutionEvidence() calls selectResolutionEvidence()`
- c0083 ..> c0083: `verifyEnrichmentTargetScope() calls ensureWriteAllowed()`
- c0083 ..> c0083: `verifyRequestedMerge() calls ensureWriteAllowed()`
- c0083 ..> c0083: `verifySiblingResourceScope() calls ensureWriteAllowed()`
- c0083 ..> c0083: `verifySiblingResourceScope() calls isResourceInDestination()`
- c0083 ..> c0083: `writeKnowledge() calls checkpointOutcome()`
- c0083 ..> c0083: `writeKnowledge() calls ensureWriteAllowed()`
- c0083 ..> c0083: `writeKnowledge() calls preflightReuseSelections()`
- c0083 ..> c0083: `writeKnowledge() calls verifyEnrichmentTargetScope()`
- c0083 --> c0084: `field onActivity`
- c0083 ..> c0084: `type in constructor`
- c0083 ..> c0085: `applySupersession() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `candidateUncertainty() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `connectionUncertainty() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `createMemory() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `mutate() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `processJob() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `reviewExecutionFailure() constructs CaptureUncertainWrite`
- c0083 ..> c0085: `type in candidateUncertainty`
- c0083 ..> c0085: `type in connectionUncertainty`
- c0083 ..> c0086: `type in applyConflictResolution`
- c0083 ..> c0086: `type in planConflictReplacement`
- c0083 ..> c0086: `type in validateResolutionEvidence`
- c0083 ..> c0087: `type in applyConflictResolution`
- c0083 ..> c0087: `type in resolutionTarget`
- c0083 ..> c0088: `destinationProjects() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `parseCorrectionSubmission() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `processKnowledgeCheckpoint() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `processReplacementCheckpoint() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `resolveCorrectionCandidate() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `validateDecisionEnrichment() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `validateDecisionTargets() constructs InvalidCaptureOutput`
- c0083 ..> c0088: `validateMaintenanceAction() constructs InvalidCaptureOutput`
- c0083 ..> c0089: `resolveDestination() constructs MissingCaptureDestination`
- c0083 ..> c0090: `type in rejectConflict`
- c0083 ..> c0090: `type in resolve`
- c0083 ..> c0090: `type in resolveConflict`
- c0083 ..> c0090: `type in resolveConflictOwned`
- c0083 ..> c0090: `type in selectResolutionEvidence`
- c0083 ..> c0090: `type in validateResolutionEvidence`
- c0083 ..> c0091: `type in preflightReuseSelections`
- c0083 ..> c0091: `type in verifySiblingResourceScope`
- c0083 ..> c0092: `addConflict() calls clone()`
- c0083 ..> c0092: `addConflict() calls sourceEvidence()`
- c0083 ..> c0092: `applyConflictResolution() calls blockedSave()`
- c0083 ..> c0092: `applyConflictResolution() calls conflictResolutionEvidence()`
- c0083 ..> c0092: `applyDecision() calls firstConflictId()`
- c0083 ..> c0092: `buildCorrectionParameters() calls hasCandidateResources()`
- c0083 ..> c0092: `candidateUncertainty() calls record()`
- c0083 ..> c0092: `checkpointBranch() calls scrubError()`
- c0083 ..> c0092: `checkpointOutcome() calls clone()`
- c0083 ..> c0092: `checkpointOutcome() calls record()`
- c0083 ..> c0092: `composeMerge() calls citedEntryIds()`
- c0083 ..> c0092: `composeMerge() calls citedImageConversation()`
- c0083 ..> c0092: `composeMerge() calls decisionConflictIds()`
- c0083 ..> c0092: `composeMerge() calls evidenceForIds()`
- c0083 ..> c0092: `composeMerge() calls record()`
- c0083 ..> c0092: `composeMerge() calls stripMaintenanceEnvelope()`
- c0083 ..> c0092: `correctCandidateFailures() calls isFinalOutcome()`
- c0083 ..> c0092: `correctedCaptureOutcome() calls correctedDecisionForOutcome()`
- c0083 ..> c0092: `correctedCaptureOutcome() calls decisionConflictIds()`
- c0083 ..> c0092: `correctedCaptureOutcome() calls record()`
- c0083 ..> c0092: `correctedCaptureOutcome() calls reusableMergeComposition()`
- c0083 ..> c0092: `correctionDraftCandidate() calls stripMaintenanceEnvelope()`
- c0083 ..> c0092: `createMemory() calls memoryInput()`
- c0083 ..> c0092: `createMemory() calls projectId()`
- c0083 ..> c0092: `createMemory() calls record()`
- c0083 ..> c0092: `createResolutionReplacement() calls projectId()`
- c0083 ..> c0092: `decideOverlap() calls appendSubmissionRejection()`
- c0083 ..> c0092: `decideOverlap() calls boundedSubmissionRejections()`
- c0083 ..> c0092: `decideOverlap() calls captureWorkMetadata()`
- c0083 ..> c0092: `decideOverlap() calls decisionConflictIds()`
- c0083 ..> c0092: `decideOverlap() calls overlapCandidate()`
- c0083 ..> c0092: `decideOverlap() calls parseDecision()`
- c0083 ..> c0092: `decideOverlap() calls sourceEvidence()`
- c0083 ..> c0092: `decideOverlapBatch() calls appendSubmissionRejection()`
- c0083 ..> c0092: `decideOverlapBatch() calls boundedSubmissionRejections()`
- c0083 ..> c0092: `decideOverlapBatch() calls captureWorkMetadata()`
- c0083 ..> c0092: `decideOverlapBatch() calls overlapCandidate()`
- c0083 ..> c0092: `decideOverlapBatch() calls record()`
- c0083 ..> c0092: `decideOverlapBatch() calls scrubError()`
- c0083 ..> c0092: `decideOverlapBatch() calls sharedSourceEvidence()`
- c0083 ..> c0092: `diagnostics() calls boundedSubmissionRejections()`
- c0083 ..> c0092: `diagnostics() calls projectId()`
- c0083 ..> c0092: `diagnostics() calls record()`
- c0083 ..> c0092: `diagnostics() calls scrubError()`
- c0083 ..> c0092: `diagnostics() calls stringValue()`
- c0083 ..> c0092: `diagnostics() calls strings()`
- c0083 ..> c0092: `enqueue() calls scrubError()`
- c0083 ..> c0092: `enqueueSnapshot() calls snapshotForPersistence()`
- c0083 ..> c0092: `equivalentMemory() calls projectId()`
- c0083 ..> c0092: `equivalentMemory() calls record()`
- c0083 ..> c0092: `evidenceReadTool() calls record()`
- c0083 ..> c0092: `executeLinkReview() calls record()`
- c0083 ..> c0092: `executeLinkReviews() calls record()`
- c0083 ..> c0092: `fieldLimits() calls scrubError()`
- c0083 ..> c0092: `finishMerge() calls record()`
- c0083 ..> c0092: `finishSupersession() calls record()`
- c0083 ..> c0092: `loadCandidates() calls appendSubmissionRejection()`
- c0083 ..> c0092: `loadCandidates() calls boundedSubmissionRejections()`
- c0083 ..> c0092: `loadCandidates() calls captureCandidateSubmission()`
- c0083 ..> c0092: `loadCandidates() calls captureWorkMetadata()`
- c0083 ..> c0092: `loadCandidates() calls parseCandidates()`
- c0083 ..> c0092: `loadCandidates() calls record()`
- c0083 ..> c0092: `loadCandidates() calls strings()`
- c0083 ..> c0092: `loadOverlaps() calls overlapSearchQuery()`
- c0083 ..> c0092: `loadOverlaps() calls record()`
- c0083 ..> c0092: `mergeCandidate() calls projectId()`
- c0083 ..> c0092: `mergeCandidate() calls record()`
- c0083 ..> c0092: `neighborhoodMatches() calls entityMatchRank()`
- c0083 ..> c0092: `neighborhoodMatches() calls entitySearchTerms()`
- c0083 ..> c0092: `parseCorrectionSubmission() calls eligibleCandidate()`
- c0083 ..> c0092: `parseCorrectionSubmission() calls missingMemoryFields()`
- c0083 ..> c0092: `parseCorrectionSubmission() calls parseDecision()`
- c0083 ..> c0092: `parseCorrectionSubmission() calls reusableMergeComposition()`
- c0083 ..> c0092: `parseCorrectionSubmission() calls validateMergeAttachmentCorrection()`
- c0083 ..> c0092: `pauseCandidate() calls scrubError()`
- c0083 ..> c0092: `planLinkReviews() calls appendSubmissionRejection()`
- c0083 ..> c0092: `planLinkReviews() calls boundedSubmissionRejections()`
- c0083 ..> c0092: `planLinkReviews() calls citedEntryIds()`
- c0083 ..> c0092: `planLinkReviews() calls citedImageConversation()`
- c0083 ..> c0092: `planLinkReviews() calls evidenceForIds()`
- c0083 ..> c0092: `planLinkReviews() calls record()`
- c0083 ..> c0092: `preflightRetirement() calls record()`
- c0083 ..> c0092: `preflightReuseSelections() calls resolveReuseSelections()`
- c0083 ..> c0092: `prepareLinkReviews() calls record()`
- c0083 ..> c0092: `prepareOverlapBatch() calls isFinalOutcome()`
- c0083 ..> c0092: `prepareOverlapBatch() calls record()`
- c0083 ..> c0092: `processCandidate() calls isFinalOutcome()`
- c0083 ..> c0092: `processCandidate() calls record()`
- c0083 ..> c0092: `processJob() calls isFinalOutcome()`
- c0083 ..> c0092: `processKnowledgeCheckpoint() calls projectId()`
- c0083 ..> c0092: `processKnowledgeCheckpoint() calls record()`
- c0083 ..> c0092: `processOrderedCandidates() calls isFinalOutcome()`
- c0083 ..> c0092: `processOrderedCandidates() calls record()`
- c0083 ..> c0092: `processReplacementCheckpoint() calls projectId()`
- c0083 ..> c0092: `processReplacementCheckpoint() calls record()`
- c0083 ..> c0092: `recordBranchFailure() calls scrubError()`
- c0083 ..> c0092: `recordCandidateFailure() calls record()`
- c0083 ..> c0092: `recordCandidateFailure() calls scrubError()`
- c0083 ..> c0092: `recordLinkReviewFailure() calls record()`
- c0083 ..> c0092: `refreshLinkReview() calls projectId()`
- c0083 ..> c0092: `refreshLinkReview() calls record()`
- c0083 ..> c0092: `resolutionTarget() calls record()`
- c0083 ..> c0092: `resolveDestination() calls currentProjectId()`
- c0083 ..> c0092: `resolveDestination() calls projectId()`
- c0083 ..> c0092: `retireCandidate() calls decisionConflictIds()`
- c0083 ..> c0092: `retireCandidate() calls record()`
- c0083 ..> c0092: `reviewExecutionFailure() calls citedEntryIds()`
- c0083 ..> c0092: `reviewExecutionFailure() calls citedImageConversation()`
- c0083 ..> c0092: `reviewExecutionFailure() calls correctionOutcomeForModel()`
- c0083 ..> c0092: `reviewExecutionFailure() calls eligibleEvidenceFor()`
- c0083 ..> c0092: `reviewExecutionFailure() calls evidenceForIds()`
- c0083 ..> c0092: `reviewExecutionFailure() calls record()`
- c0083 ..> c0092: `reviewLinks() calls record()`
- c0083 ..> c0092: `saveCorrectableFailure() calls record()`
- c0083 ..> c0092: `saveCorrectableFailure() calls scrubError()`
- c0083 ..> c0092: `savedCorrectedCandidate() calls reusableMergeComposition()`
- c0083 ..> c0092: `skipCandidate() calls firstConflictId()`
- c0083 ..> c0092: `skipCandidate() calls record()`
- c0083 ..> c0092: `supersedeCandidate() calls decisionConflictIds()`
- c0083 ..> c0092: `validateDecisionReuse() calls validateReuseItem()`
- c0083 ..> c0092: `validateDecisionTargets() calls decisionConflictIds()`
- c0083 ..> c0092: `validateMaintenanceAction() calls missingMemoryFields()`
- c0083 ..> c0092: `validateResolutionEvidence() calls stringValue()`
- c0083 ..> c0092: `validateResolutionEvidence() calls trustedAdditionalEntries()`
- c0083 ..> c0092: `verifyConflictOrigin() calls record()`
- c0083 ..> c0092: `verifySiblingResourceScope() calls projectId()`
- c0083 ..> c0092: `verifySiblingResourceScope() calls record()`
- c0083 ..> c0092: `writeKnowledge() calls applyReuseSelections()`
- c0083 ..> c0092: `writeKnowledge() calls captureKnowledgePlan()`
- c0083 ..> c0092: `writeKnowledge() calls record()`
- c0083 --> c0107: `field getMode`
- c0083 ..> c0107: `type in enabled`
- c0083 ..> c0107: `type in ensureWriteAllowed`
- c0083 ..> c0107: `type in refreshLinkReview`
- c0083 ..> c0108: `type in advance`
- c0083 ..> c0108: `type in advanceWatermark`
- c0083 ..> c0108: `type in checkpoint`
- c0083 ..> c0108: `type in checkpointBranches`
- c0083 ..> c0108: `type in checkpointPass`
- c0083 ..> c0108: `type in enqueue`
- c0083 ..> c0108: `type in enqueueSnapshot`
- c0083 ..> c0108: `type in parseCorrectionSubmission`
- c0083 ..> c0108: `type in policyFor`
- c0083 ..> c0116: `type in neighborhoodEntities`
- c0083 ..> c0116: `type in neighborhoodEntity`
- c0083 ..> c0116: `type in neighborhoodMatches`
- c0083 ..> c0116: `type in neighborhoodRelationships`
- c0083 ..> c0118: `type in neighborhoodRelationships`
- c0083 --> c0123: `field client`
- c0083 ..> c0123: `type in cancellableClient`
- c0083 ..> c0125: `type in fieldLimits`
- c0083 ..> c0125: `type in policyFor`
- c0083 ..> c0126: `type in cancellableKnowledge`
- c0083 ..> c0126: `type in isResourceInDestination`
- c0083 --> c0128: `field readSavedMemory`
- c0083 ..> c0128: `type in addConflict`
- c0083 ..> c0128: `type in applyDecision`
- c0083 ..> c0128: `type in applySupersession`
- c0083 ..> c0128: `type in decideOverlap`
- c0083 ..> c0128: `type in equivalentMemory`
- c0083 ..> c0128: `type in finishSupersession`
- c0083 ..> c0128: `type in loadOverlaps`
- c0083 ..> c0128: `type in planConflictReplacement`
- c0083 ..> c0128: `type in readMaintenanceTargets`
- c0083 ..> c0128: `type in recordEscalation`
- c0083 ..> c0128: `type in revisionResources`
- c0083 ..> c0128: `type in skipCandidate`
- c0083 ..> c0128: `type in supersedeCandidate`
- c0083 ..> c0128: `type in validateDecision`
- c0083 ..> c0128: `type in writeKnowledge`
- c0083 ..> c0129: `type in createMemory`
- c0083 --> c0131: `field model`
- c0083 ..> c0133: `evidenceReadTool() constructs ModelEvidencePage`
- c0083 ..> c0134: `sourceInspectionTool() constructs ModelReadErrorResult`
- c0083 ..> c0135: `type in evidenceReadTool`
- c0083 ..> c0135: `type in sourceInspectionTool`
- c0083 ..> c0146: `type in destinationProjects`
- c0083 ..> c0146: `type in planConflictReplacement`
- c0083 ..> c0146: `type in resolveDestination`
- c0083 ..> c0146: `type in watermark`
- c0083 ..> c0147: `applySupersession() calls rejectedHttpError()`
- c0083 ..> c0147: `connectionUncertainty() calls rejectedHttpStatus()`
- c0083 ..> c0147: `createMemory() calls rejectedHttpError()`
- c0083 ..> c0147: `createResolutionReplacement() calls rejectedHttpError()`
- c0083 ..> c0147: `migrateLegacyLinkReview() calls rejectedHttpStatus()`
- c0083 ..> c0188: `cancellableKnowledge() calls createCodeArtifact()`
- c0083 ..> c0188: `cancellableKnowledge() calls createDocument()`
- c0083 ..> c0188: `cancellableKnowledge() calls createEntity()`
- c0083 ..> c0188: `cancellableKnowledge() calls createRelationship()`
- c0083 ..> c0188: `cancellableKnowledge() calls getCodeArtifact()`
- c0083 ..> c0188: `cancellableKnowledge() calls getDocument()`
- c0083 ..> c0188: `cancellableKnowledge() calls getEntity()`
- c0083 ..> c0188: `cancellableKnowledge() calls getEntityMemories()`
- c0083 ..> c0188: `cancellableKnowledge() calls getFile()`
- c0083 ..> c0188: `cancellableKnowledge() calls getRelationships()`
- c0083 ..> c0188: `cancellableKnowledge() calls linkEntityMemory()`
- c0083 ..> c0188: `cancellableKnowledge() calls linkMemories()`
- c0083 ..> c0188: `cancellableKnowledge() calls listCodeArtifacts()`
- c0083 ..> c0188: `cancellableKnowledge() calls listDocuments()`
- c0083 ..> c0188: `cancellableKnowledge() calls listFiles()`
- c0083 ..> c0188: `cancellableKnowledge() calls searchEntities()`
- c0083 ..> c0188: `cancellableKnowledge() calls updateCodeArtifact()`
- c0083 ..> c0188: `cancellableKnowledge() calls updateDocument()`
- c0083 ..> c0188: `cancellableKnowledge() calls updateEntity()`
- c0083 ..> c0188: `cancellableKnowledge() calls updateMemory()`
- c0083 ..> c0188: `executeResolutionLinks() calls linkMemories()`
- c0083 ..> c0188: `existingNeighborhood() calls getCodeArtifact()`
- c0083 ..> c0188: `existingNeighborhood() calls getDocument()`
- c0083 ..> c0188: `existingNeighborhood() calls listCodeArtifacts()`
- c0083 ..> c0188: `existingNeighborhood() calls listDocuments()`
- c0083 ..> c0188: `isResourceInDestination() calls getCodeArtifact()`
- c0083 ..> c0188: `isResourceInDestination() calls getDocument()`
- c0083 ..> c0188: `isResourceInDestination() calls getEntity()`
- c0083 ..> c0188: `linkResolutionEntity() calls linkEntityMemory()`
- c0083 ..> c0188: `neighborhoodEntity() calls getEntity()`
- c0083 ..> c0188: `neighborhoodMatches() calls searchEntities()`
- c0083 ..> c0188: `neighborhoodRelationships() calls getRelationships()`
- c0083 ..> c0188: `revisionResources() calls getCodeArtifact()`
- c0083 ..> c0188: `revisionResources() calls getDocument()`
- c0083 ..> c0188: `revisionResources() calls getEntity()`
- c0083 ..> c0188: `revisionResources() calls getFile()`
- c0083 ..> c0188: `updateResolutionReplacement() calls updateMemory()`
- c0083 ..> c0188: `verifyRequestedMerge() calls getEntity()`
- c0083 ..> c0191: `applyConflictResolution() calls get()`
- c0083 ..> c0191: `applySupersession() calls supersede()`
- c0083 ..> c0191: `cancellableClient() calls create()`
- c0083 ..> c0191: `cancellableClient() calls createProject()`
- c0083 ..> c0191: `cancellableClient() calls get()`
- c0083 ..> c0191: `cancellableClient() calls linkProject()`
- c0083 ..> c0191: `cancellableClient() calls listProjects()`
- c0083 ..> c0191: `cancellableClient() calls search()`
- c0083 ..> c0191: `cancellableClient() calls supersede()`
- c0083 ..> c0191: `constructor() calls get()`
- c0083 ..> c0191: `createMemory() calls create()`
- c0083 ..> c0191: `createResolutionReplacement() calls create()`
- c0083 ..> c0191: `decideOverlapBatch() calls get()`
- c0083 ..> c0191: `diagnostics() calls get()`
- c0083 ..> c0191: `equivalentMemory() calls get()`
- c0083 ..> c0191: `executeResolutionLinks() calls get()`
- c0083 ..> c0191: `finishMerge() calls get()`
- c0083 ..> c0191: `linkResolutionEntity() calls getMemoryEntityIds()`
- c0083 ..> c0191: `loadOverlaps() calls search()`
- c0083 ..> c0191: `neighborhoodEntities() calls get()`
- c0083 ..> c0191: `neighborhoodMatches() calls get()`
- c0083 ..> c0191: `planLinkReviews() calls get()`
- c0083 ..> c0191: `previousSupersessionCompleted() calls get()`
- c0083 ..> c0191: `read() calls get()`
- c0083 ..> c0191: `readMaintenanceTargets() calls get()`
- c0083 ..> c0191: `resolveDestination() calls listProjects()`
- c0083 ..> c0191: `retireCandidate() calls get()`
- c0083 ..> c0191: `revisionResources() calls get()`
- c0083 ..> c0191: `revisionResources() calls getMemoryEntityIds()`
- c0083 ..> c0191: `skipCandidate() calls get()`
- c0083 ..> c0191: `supersedeCandidate() calls get()`
- c0083 ..> c0191: `supersessionAlreadyApplied() calls get()`
- c0083 ..> c0191: `verifyConflictOrigin() calls get()`
- c0083 ..> c0191: `verifyEnrichmentTargetScope() calls get()`
- c0083 ..> c0191: `verifyRequestedMerge() calls get()`
- c0083 ..> c0191: `writeKnowledge() calls get()`
- c0083 ..> c0195: `fieldLimits() calls fieldLimits()`
- c0083 --> c0232: `field knowledgeWriter`
- c0083 ..> c0232: `constructor() constructs KnowledgeWriter`
- c0083 ..> c0232: `writeKnowledge() calls execute()`
- c0083 --> c0236: `field logger`
- c0083 ..> c0238: `checkpointBranch() calls emit()`
- c0083 ..> c0238: `checkpointOutcome() calls emit()`
- c0083 ..> c0238: `createMemory() calls emit()`
- c0083 ..> c0238: `decideOverlap() calls emit()`
- c0083 ..> c0238: `emit() calls emit()`
- c0083 ..> c0238: `enqueue() calls emit()`
- c0083 ..> c0238: `enqueueSnapshot() calls emit()`
- c0083 ..> c0238: `enqueueSnapshot() calls enqueue()`
- c0083 ..> c0238: `fieldLimits() calls emit()`
- c0083 ..> c0238: `loadCandidates() calls emit()`
- c0083 ..> c0238: `processBranchJob() calls emit()`
- c0083 ..> c0238: `recordBranchFailure() calls emit()`
- c0083 ..> c0238: `recordCandidateFailure() calls emit()`
- c0083 ..> c0238: `runBranchWorker() calls emit()`
- c0083 ..> c0238: `saveCorrectableFailure() calls emit()`
- c0083 ..> c0239: `checkpointOutcome() calls correlation()`
- c0083 ..> c0239: `composeMerge() calls correlation()`
- c0083 ..> c0239: `createMemory() calls correlation()`
- c0083 ..> c0239: `decideOverlap() calls correlation()`
- c0083 ..> c0239: `decideOverlapBatch() calls correlation()`
- c0083 ..> c0239: `loadCandidates() calls correlation()`
- c0083 ..> c0239: `planLinkReviews() calls correlation()`
- c0083 ..> c0239: `processBranchJob() calls correlation()`
- c0083 ..> c0239: `recordBranchFailure() calls correlation()`
- c0083 ..> c0239: `recordCandidateFailure() calls correlation()`
- c0083 ..> c0239: `reviewExecutionFailure() calls correlation()`
- c0083 ..> c0239: `saveCorrectableFailure() calls correlation()`
- c0083 ..> c0240: `createMemory() calls replacementMemoryInput()`
- c0083 ..> c0240: `createResolutionReplacement() calls replacementMemoryInput()`
- c0083 ..> c0240: `planConflictReplacement() calls replacementMemoryInput()`
- c0083 ..> c0240: `updateResolutionReplacement() calls replacementMemoryInput()`
- c0083 ..> c0244: `loadCandidates() calls prepareCapture()`
- c0083 ..> c0254: `addConflict() calls sanitizeText()`
- c0083 ..> c0254: `addConflict() calls sanitizeValue()`
- c0083 ..> c0254: `applySupersession() calls errorMessage()`
- c0083 ..> c0254: `candidateUncertainty() calls errorMessage()`
- c0083 ..> c0254: `createMemory() calls errorMessage()`
- c0083 ..> c0254: `createResolutionReplacement() calls errorMessage()`
- c0083 ..> c0254: `decideOverlap() calls sanitizeValue()`
- c0083 ..> c0254: `diagnostics() calls sanitizeText()`
- c0083 ..> c0254: `emit() calls sanitizeValue()`
- c0083 ..> c0254: `existingNeighborhood() calls hasSensitiveData()`
- c0083 ..> c0254: `failConflictResolution() calls errorMessage()`
- c0083 ..> c0254: `loadCandidates() calls sanitizeText()`
- c0083 ..> c0254: `loadOverlaps() calls sanitizeValue()`
- c0083 ..> c0254: `mutate() calls errorMessage()`
- c0083 ..> c0254: `neighborhoodEntity() calls hasSensitiveData()`
- c0083 ..> c0254: `neighborhoodRelationships() calls hasSensitiveData()`
- c0083 ..> c0254: `recordCandidateFailure() calls errorMessage()`
- c0083 ..> c0254: `recordLinkReviewFailure() calls errorMessage()`
- c0083 ..> c0254: `refreshLinkReview() calls errorMessage()`
- c0083 ..> c0254: `rejectConflict() calls sanitizeText()`
- c0083 ..> c0254: `reviewExecutionFailure() calls errorMessage()`
- c0083 ..> c0254: `saveCorrectableFailure() calls errorMessage()`
- c0083 ..> c0254: `skipCandidate() calls sanitizeValue()`
- c0083 --> c0258: `field queue`
- c0083 ..> c0258: `addConflict() calls addConflict()`
- c0083 ..> c0258: `addConflict() calls now()`
- c0083 ..> c0258: `advance() calls advanceWatermark()`
- c0083 ..> c0258: `applyConflictResolution() calls updateConflict()`
- c0083 ..> c0258: `cancellableClient() calls mutate()`
- c0083 ..> c0258: `cancellableKnowledge() calls mutate()`
- c0083 ..> c0258: `checkpointBranch() calls withWorkerLock()`
- c0083 ..> c0258: `checkpointBranches() calls listJobMetadata()`
- c0083 ..> c0258: `checkpointOutcome() calls checkpoint()`
- c0083 ..> c0258: `checkpointOutcome() calls getJob()`
- c0083 ..> c0258: `checkpointPass() calls hasClaimableWork()`
- c0083 ..> c0258: `composeMerge() calls checkpoint()`
- c0083 ..> c0258: `composeMerge() calls complete()`
- c0083 ..> c0258: `constructor() calls complete()`
- c0083 ..> c0258: `createResolutionReplacement() calls updateConflict()`
- c0083 ..> c0258: `decideOverlap() calls checkpoint()`
- c0083 ..> c0258: `decideOverlap() calls complete()`
- c0083 ..> c0258: `decideOverlapBatch() calls checkpoint()`
- c0083 ..> c0258: `decideOverlapBatch() calls complete()`
- c0083 ..> c0258: `diagnostics() calls listJobMetadata()`
- c0083 ..> c0258: `diagnostics() calls pendingConflicts()`
- c0083 ..> c0258: `enqueue() calls enqueueSnapshot()`
- c0083 ..> c0258: `enqueueSnapshot() calls advanceWatermark()`
- c0083 ..> c0258: `executeLinkReviews() calls getJob()`
- c0083 ..> c0258: `executeResolutionLinks() calls updateConflict()`
- c0083 ..> c0258: `failConflictResolution() calls getConflict()`
- c0083 ..> c0258: `failConflictResolution() calls updateConflict()`
- c0083 ..> c0258: `loadCandidates() calls checkpoint()`
- c0083 ..> c0258: `loadCandidates() calls complete()`
- c0083 ..> c0258: `loadCandidates() calls getJob()`
- c0083 ..> c0258: `loadCandidates() calls refreshCaptureHistory()`
- c0083 ..> c0258: `markConflictResolved() calls updateConflict()`
- c0083 ..> c0258: `ownedConflict() calls getConflict()`
- c0083 ..> c0258: `pauseCandidate() calls checkpoint()`
- c0083 ..> c0258: `pauseCandidate() calls getJob()`
- c0083 ..> c0258: `pendingConflicts() calls pendingConflicts()`
- c0083 ..> c0258: `planConflictReplacement() calls complete()`
- c0083 ..> c0258: `planConflictReplacement() calls getJob()`
- c0083 ..> c0258: `planLinkReviews() calls checkpoint()`
- c0083 ..> c0258: `planLinkReviews() calls complete()`
- c0083 ..> c0258: `processBranchJob() calls getJob()`
- c0083 ..> c0258: `processBranchJob() calls now()`
- c0083 ..> c0258: `processBranchJob() calls releaseProgress()`
- c0083 ..> c0258: `processJob() calls checkpoint()`
- c0083 ..> c0258: `processJob() calls complete()`
- c0083 ..> c0258: `processJob() calls getJob()`
- c0083 ..> c0258: `processJob() calls releaseProgress()`
- c0083 ..> c0258: `processPending() calls checkpoint()`
- c0083 ..> c0258: `recordBranchFailure() calls cancel()`
- c0083 ..> c0258: `recordBranchFailure() calls checkpoint()`
- c0083 ..> c0258: `recordBranchFailure() calls getJob()`
- c0083 ..> c0258: `recordBranchFailure() calls now()`
- c0083 ..> c0258: `recordCandidateFailure() calls cancel()`
- c0083 ..> c0258: `recordCandidateFailure() calls checkpoint()`
- c0083 ..> c0258: `recordCandidateFailure() calls getJob()`
- c0083 ..> c0258: `recordEscalation() calls addConflict()`
- c0083 ..> c0258: `recordLinkReviewFailure() calls getJob()`
- c0083 ..> c0258: `recordSupersession() calls checkpoint()`
- c0083 ..> c0258: `recordSupersession() calls updateConflict()`
- c0083 ..> c0258: `rejectConflict() calls updateConflict()`
- c0083 ..> c0258: `resolveConflict() calls getConflict()`
- c0083 ..> c0258: `resolveConflict() calls withWorkerLock()`
- c0083 ..> c0258: `reviewExecutionFailure() calls checkpoint()`
- c0083 ..> c0258: `reviewExecutionFailure() calls complete()`
- c0083 ..> c0258: `runBranchWorker() calls claimNext()`
- c0083 ..> c0258: `saveCorrectableFailure() calls getJob()`
- c0083 ..> c0258: `sourceInspectionTool() calls checkpoint()`
- c0083 ..> c0258: `updateResolutionReplacement() calls updateConflict()`
- c0083 ..> c0258: `verifyConflictOrigin() calls getJob()`
- c0083 ..> c0258: `watermark() calls getWatermark()`
- c0083 ..> c0262: `type in addConflict`
- c0083 ..> c0262: `type in applyConflictResolution`
- c0083 ..> c0262: `type in createResolutionReplacement`
- c0083 ..> c0262: `type in executeResolutionLinks`
- c0083 ..> c0262: `type in linkResolutionEntity`
- c0083 ..> c0262: `type in ownedConflict`
- c0083 ..> c0262: `type in planConflictReplacement`
- c0083 ..> c0262: `type in rejectConflict`
- c0083 ..> c0262: `type in resolutionTarget`
- c0083 ..> c0262: `type in selectResolutionEvidence`
- c0083 ..> c0262: `type in updateResolutionReplacement`
- c0083 ..> c0262: `type in validateResolutionEvidence`
- c0083 ..> c0262: `type in verifyConflictOrigin`
- c0083 --> c0266: `field identity`
- c0083 ..> c0267: `type in addConflict`
- c0083 ..> c0267: `type in applyDecision`
- c0083 ..> c0267: `type in applySupersession`
- c0083 ..> c0267: `type in checkpointOutcome`
- c0083 ..> c0267: `type in composeMerge`
- c0083 ..> c0267: `type in correctCandidateFailures`
- c0083 ..> c0267: `type in correlation`
- c0083 ..> c0267: `type in createMemory`
- c0083 ..> c0267: `type in decideOverlap`
- c0083 ..> c0267: `type in decideOverlapBatch`
- c0083 ..> c0267: `type in ensureModelCallAllowed`
- c0083 ..> c0267: `type in equivalentMemory`
- c0083 ..> c0267: `type in evidenceReadTool`
- c0083 ..> c0267: `type in executeLinkReview`
- c0083 ..> c0267: `type in executeLinkReviews`
- c0083 ..> c0267: `type in existingNeighborhood`
- c0083 ..> c0267: `type in finishMerge`
- c0083 ..> c0267: `type in finishReviewedSupersession`
- c0083 ..> c0267: `type in finishSupersession`
- c0083 ..> c0267: `type in loadCandidates`
- c0083 ..> c0267: `type in loadOverlaps`
- c0083 ..> c0267: `type in mergeCandidate`
- c0083 ..> c0267: `type in migrateLegacyLinkReview`
- c0083 ..> c0267: `type in neighborhoodEntities`
- c0083 ..> c0267: `type in neighborhoodEntity`
- c0083 ..> c0267: `type in neighborhoodMatches`
- c0083 ..> c0267: `type in neighborhoodRelationships`
- c0083 ..> c0267: `type in pauseCandidate`
- c0083 ..> c0267: `type in planLinkReviews`
- c0083 ..> c0267: `type in preflightRetirement`
- c0083 ..> c0267: `type in preflightReuseSelections`
- c0083 ..> c0267: `type in prepareDestination`
- c0083 ..> c0267: `type in prepareLinkReviews`
- c0083 ..> c0267: `type in prepareOverlapBatch`
- c0083 ..> c0267: `type in previousSupersessionCompleted`
- c0083 ..> c0267: `type in processBranchJob`
- c0083 ..> c0267: `type in processCandidate`
- c0083 ..> c0267: `type in processCandidates`
- c0083 ..> c0267: `type in processJob`
- c0083 ..> c0267: `type in processKnowledgeCheckpoint`
- c0083 ..> c0267: `type in processOrderedCandidates`
- c0083 ..> c0267: `type in processReplacementCheckpoint`
- c0083 ..> c0267: `type in readMaintenanceTargets`
- c0083 ..> c0267: `type in recordBranchFailure`
- c0083 ..> c0267: `type in recordCandidateFailure`
- c0083 ..> c0267: `type in recordEscalation`
- c0083 ..> c0267: `type in recordLinkReviewFailure`
- c0083 ..> c0267: `type in refreshLinkReview`
- c0083 ..> c0267: `type in retireCandidate`
- c0083 ..> c0267: `type in reviewExecutionFailure`
- c0083 ..> c0267: `type in reviewLinks`
- c0083 ..> c0267: `type in saveCorrectableFailure`
- c0083 ..> c0267: `type in skipCandidate`
- c0083 ..> c0267: `type in sourceInspectionTool`
- c0083 ..> c0267: `type in supersedeCandidate`
- c0083 ..> c0267: `type in supersessionAlreadyApplied`
- c0083 ..> c0267: `type in verifyEnrichmentTargetScope`
- c0083 ..> c0267: `type in verifyRequestedMerge`
- c0083 ..> c0267: `type in verifySiblingResourceScope`
- c0083 ..> c0267: `type in writeKnowledge`
- c0083 ..> c0274: `type in recordSupersession`
- c0083 ..> c0287: `composeMerge() calls trim()`
- c0083 ..> c0287: `retireCandidate() calls trim()`
- c0083 ..> c0287: `validateDecisionTargets() calls trim()`
- c0083 ..> c0296: `decideOverlap() calls captureConversation()`
- c0083 ..> c0296: `decideOverlapBatch() calls captureConversation()`
- c0083 ..> c0296: `loadCandidates() calls captureConversation()`
- c0083 ..> c0296: `planConflictReplacement() calls captureConversation()`
- c0083 ..> c0296: `planConflictReplacement() calls sanitizeCaptureConversation()`
- c0083 ..> c0300: `sourceInspectionTool() calls inspect()`
- c0083 ..> c0300: `sourceInspectionTool() constructs SourceInspector`
- c0084 --> c0056: `field onActivity`
- c0084 --> c0107: `field getMode`
- c0084 --> c0123: `field client`
- c0084 --> c0131: `field model`
- c0084 --> c0236: `field logger`
- c0084 --> c0258: `field queue`
- c0085 --|> c0075: `inherits`
- c0086 --> c0121: `field selectedAdditionalEntries`
- c0087 --> c0060: `field candidate`
- c0087 --> c0128: `field oldMemory`
- c0087 --> c0267: `field fakeJob`
- c0089 --|> c0039: `inherits`
- c0089 ..> c0060: `type in constructor`
- c0090 --> c0121: `field additionalEntries`
- c0092 ..> c0004: `applyReuseSelections() calls set()`
- c0092 ..> c0004: `assertAttachmentKeysReceipted() calls set()`
- c0092 ..> c0004: `assertReceiptedAttachmentsRetained() calls set()`
- c0092 ..> c0004: `executableReuseSlots() calls set()`
- c0092 ..> c0004: `resolveReuseSelections() calls set()`
- c0092 ..> c0021: `overlapSearchQuery() calls text()`
- c0092 ..> c0039: `resolveReuseSelections() constructs CaptureSelectionError`
- c0092 ..> c0041: `overlapCandidate() calls withContentLength()`
- c0092 ..> c0053: `type in parseCandidates`
- c0092 ..> c0054: `type in eligibleCandidate`
- c0092 ..> c0054: `type in invalidCandidate`
- c0092 ..> c0054: `type in validCandidate`
- c0092 ..> c0060: `type in assertReceiptedAttachmentsRetained`
- c0092 ..> c0060: `type in candidateReuseDependencies`
- c0092 ..> c0060: `type in captureKnowledgePlan`
- c0092 ..> c0060: `type in captureProvenance`
- c0092 ..> c0060: `type in citedEntryIds`
- c0092 ..> c0060: `type in eligibleCandidate`
- c0092 ..> c0060: `type in hasCandidateResources`
- c0092 ..> c0060: `type in memoryInput`
- c0092 ..> c0060: `type in overlapCandidate`
- c0092 ..> c0060: `type in overlapSearchQuery`
- c0092 ..> c0060: `type in populateCandidateResources`
- c0092 ..> c0060: `type in sharedSourceEvidence`
- c0092 ..> c0060: `type in sourceEvidence`
- c0092 ..> c0060: `type in stripMaintenanceEnvelope`
- c0092 ..> c0060: `type in validateMergeAttachmentCorrection`
- c0092 ..> c0064: `type in applyEnrichmentDecision`
- c0092 ..> c0064: `type in applyEquivalentCandidate`
- c0092 ..> c0064: `type in assertReceiptedAttachmentsRetained`
- c0092 ..> c0064: `type in citedEntryIds`
- c0092 ..> c0064: `type in correctedDecisionForOutcome`
- c0092 ..> c0064: `type in decisionConflictIds`
- c0092 ..> c0064: `type in decisionWritesKnowledge`
- c0092 ..> c0064: `type in executableReuseSlots`
- c0092 ..> c0064: `type in firstConflictId`
- c0092 ..> c0064: `type in parseDecision`
- c0092 ..> c0064: `type in pendingReuseDependencies`
- c0092 ..> c0064: `type in reusableMergeComposition`
- c0092 ..> c0064: `type in validateMergeAttachmentCorrection`
- c0092 ..> c0072: `type in reusableMergeComposition`
- c0092 ..> c0080: `type in executableReuseSlots`
- c0092 ..> c0080: `type in resolveReuseSelections`
- c0092 ..> c0080: `type in savedKnowledgeReceiptId`
- c0092 ..> c0082: `type in executableReuseSlots`
- c0092 ..> c0082: `type in resolveReuseSelections`
- c0092 ..> c0082: `type in validateReuseItem`
- c0092 ..> c0086: `type in conflictResolutionEvidence`
- c0092 ..> c0088: `applyEnrichmentDecision() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `applyEquivalentCandidate() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `assertAttachmentKeysReceipted() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `assertReceiptedAttachmentsRetained() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `captureResource() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `decisionEvidenceIds() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `decisionMemoryId() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `decisionMemoryIds() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `decisionPartial() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `decisionTargetMemoryId() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `decisionText() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `parseCandidates() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `parseDecision() constructs InvalidCaptureOutput`
- c0092 ..> c0088: `validateReuseItem() constructs InvalidCaptureOutput`
- c0092 ..> c0091: `type in resolveReuseSelections`
- c0092 ..> c0092: `appendSubmissionRejection() calls boundedSubmissionRejections()`
- c0092 ..> c0092: `assertAttachmentKeysReceipted() calls savedKnowledgeReceiptId()`
- c0092 ..> c0092: `assertReceiptedAttachmentsRetained() calls savedReceiptSlots()`
- c0092 ..> c0092: `candidateReuseDependencies() calls hasProtectedTargetMemory()`
- c0092 ..> c0092: `candidateReuseDependencies() calls pendingReuseDependencies()`
- c0092 ..> c0092: `candidateReuseDependencies() calls projectId()`
- c0092 ..> c0092: `candidateReuseDependencies() calls record()`
- c0092 ..> c0092: `captureEvidenceError() calls record()`
- c0092 ..> c0092: `captureEvidenceError() calls stringValue()`
- c0092 ..> c0092: `captureKnowledgePlan() calls captureProvenance()`
- c0092 ..> c0092: `captureKnowledgePlan() calls resourceInput()`
- c0092 ..> c0092: `captureResource() calls record()`
- c0092 ..> c0092: `captureWorkMetadata() calls eligibleEvidenceFor()`
- c0092 ..> c0092: `captureWorkMetadata() calls newEvidenceIdsSinceProcessed()`
- c0092 ..> c0092: `citedImageConversation() calls containsImageBlock()`
- c0092 ..> c0092: `citedImageConversation() calls record()`
- c0092 ..> c0092: `correctionOutcomeForModel() calls plannedMemoryIds()`
- c0092 ..> c0092: `correctionOutcomeForModel() calls record()`
- c0092 ..> c0092: `correctionOutcomeForModel() calls stripCreationInput()`
- c0092 ..> c0092: `correctionOutcomeForModel() calls unselectedOverlaps()`
- c0092 ..> c0092: `currentProjectId() calls projectId()`
- c0092 ..> c0092: `decisionMemoryId() calls projectId()`
- c0092 ..> c0092: `decisionMemoryIds() calls projectId()`
- c0092 ..> c0092: `decisionTargetMemoryId() calls projectId()`
- c0092 ..> c0092: `eligibleCandidate() calls captureEvidenceError()`
- c0092 ..> c0092: `eligibleCandidate() calls invalidCandidate()`
- c0092 ..> c0092: `eligibleCandidate() calls populateCandidateResources()`
- c0092 ..> c0092: `eligibleCandidate() calls record()`
- c0092 ..> c0092: `eligibleCandidate() calls stringValue()`
- c0092 ..> c0092: `eligibleCandidate() calls validCandidate()`
- c0092 ..> c0092: `eligibleCandidate() calls validateMaintenanceCandidateFields()`
- c0092 ..> c0092: `eligibleCandidate() calls validateMemoryCandidateFields()`
- c0092 ..> c0092: `entitySearchTerms() calls record()`
- c0092 ..> c0092: `executableReuseSlots() calls savedKnowledgeReceiptId()`
- c0092 ..> c0092: `hasProtectedTargetMemory() calls isFinalOutcome()`
- c0092 ..> c0092: `hasProtectedTargetMemory() calls projectId()`
- c0092 ..> c0092: `hasProtectedTargetMemory() calls record()`
- c0092 ..> c0092: `isFinalOutcome() calls record()`
- c0092 ..> c0092: `memoryInput() calls captureProvenance()`
- c0092 ..> c0092: `newEvidenceIdsSinceProcessed() calls eligibleEvidenceFor()`
- c0092 ..> c0092: `newEvidenceIdsSinceProcessed() calls record()`
- c0092 ..> c0092: `newEvidenceIdsSinceProcessed() calls stringValue()`
- c0092 ..> c0092: `parseCandidates() calls allocateCandidateId()`
- c0092 ..> c0092: `parseCandidates() calls eligibleCandidate()`
- c0092 ..> c0092: `parseCandidates() calls record()`
- c0092 ..> c0092: `parseCandidates() calls stringValue()`
- c0092 ..> c0092: `parseDecision() calls applyEnrichmentDecision()`
- c0092 ..> c0092: `parseDecision() calls applyEquivalentCandidate()`
- c0092 ..> c0092: `parseDecision() calls decisionEvidenceIds()`
- c0092 ..> c0092: `parseDecision() calls decisionMemoryId()`
- c0092 ..> c0092: `parseDecision() calls decisionMemoryIds()`
- c0092 ..> c0092: `parseDecision() calls decisionPartial()`
- c0092 ..> c0092: `parseDecision() calls decisionTargetMemoryId()`
- c0092 ..> c0092: `parseDecision() calls decisionText()`
- c0092 ..> c0092: `parseDecision() calls record()`
- c0092 ..> c0092: `pendingReuseDependencies() calls decisionWritesKnowledge()`
- c0092 ..> c0092: `pendingReuseDependencies() calls executableReuseSlots()`
- c0092 ..> c0092: `pendingReuseDependencies() calls record()`
- c0092 ..> c0092: `pendingReuseDependencies() calls savedKnowledgeReceiptId()`
- c0092 ..> c0092: `plannedMemoryIds() calls projectId()`
- c0092 ..> c0092: `plannedMemoryIds() calls record()`
- c0092 ..> c0092: `populateCandidateResources() calls captureResource()`
- c0092 ..> c0092: `resolveReuseSelections() calls record()`
- c0092 ..> c0092: `resolveReuseSelections() calls savedKnowledgeReceiptId()`
- c0092 ..> c0092: `resourceInput() calls record()`
- c0092 ..> c0092: `reusableMergeComposition() calls decisionConflictIds()`
- c0092 ..> c0092: `savedKnowledgeReceiptId() calls projectId()`
- c0092 ..> c0092: `savedKnowledgeReceiptId() calls record()`
- c0092 ..> c0092: `savedReceiptSlots() calls projectId()`
- c0092 ..> c0092: `savedReceiptSlots() calls record()`
- c0092 ..> c0092: `sharedSourceEvidence() calls sourceEvidence()`
- c0092 ..> c0092: `slimExecutionResult() calls record()`
- c0092 ..> c0092: `slimExecutionResult() calls stripCreationInput()`
- c0092 ..> c0092: `snapshotForPersistence() calls clone()`
- c0092 ..> c0092: `trustedAdditionalEntries() calls record()`
- c0092 ..> c0092: `trustedAdditionalEntries() calls stringValue()`
- c0092 ..> c0092: `unselectedOverlaps() calls projectId()`
- c0092 ..> c0092: `unselectedOverlaps() calls record()`
- c0092 ..> c0092: `validateMaintenanceCandidateFields() calls stringValue()`
- c0092 ..> c0092: `validateMemoryCandidateFields() calls missingMemoryFields()`
- c0092 ..> c0092: `validateMergeAttachmentCorrection() calls assertAttachmentKeysReceipted()`
- c0092 ..> c0092: `validateMergeAttachmentCorrection() calls assertReceiptedAttachmentsRetained()`
- c0092 ..> c0092: `validateMergeAttachmentCorrection() calls record()`
- c0092 ..> c0108: `type in captureCandidateSubmission`
- c0092 ..> c0108: `type in captureEvidenceError`
- c0092 ..> c0108: `type in captureWorkMetadata`
- c0092 ..> c0108: `type in citedImageConversation`
- c0092 ..> c0108: `type in eligibleCandidate`
- c0092 ..> c0108: `type in eligibleEvidenceFor`
- c0092 ..> c0108: `type in evidenceForIds`
- c0092 ..> c0108: `type in newEvidenceIdsSinceProcessed`
- c0092 ..> c0108: `type in parseCandidates`
- c0092 ..> c0108: `type in sharedSourceEvidence`
- c0092 ..> c0108: `type in snapshotForPersistence`
- c0092 ..> c0108: `type in sourceEvidence`
- c0092 ..> c0116: `type in entityMatchRank`
- c0092 ..> c0121: `type in evidenceForIds`
- c0092 ..> c0121: `type in sharedSourceEvidence`
- c0092 ..> c0121: `type in sourceEvidence`
- c0092 ..> c0121: `type in trustedAdditionalEntries`
- c0092 ..> c0128: `type in captureKnowledgePlan`
- c0092 ..> c0130: `type in memoryInput`
- c0092 ..> c0138: `type in captureCandidateSubmission`
- c0092 ..> c0146: `type in captureKnowledgePlan`
- c0092 ..> c0146: `type in captureProvenance`
- c0092 ..> c0146: `type in currentProjectId`
- c0092 ..> c0146: `type in memoryInput`
- c0092 ..> c0191: `applyReuseSelections() calls get()`
- c0092 ..> c0191: `assertAttachmentKeysReceipted() calls get()`
- c0092 ..> c0191: `assertReceiptedAttachmentsRetained() calls get()`
- c0092 ..> c0191: `captureEvidenceError() calls get()`
- c0092 ..> c0191: `evidenceForIds() calls get()`
- c0092 ..> c0191: `executableReuseSlots() calls get()`
- c0092 ..> c0191: `resolveReuseSelections() calls get()`
- c0092 ..> c0191: `sourceEvidence() calls get()`
- c0092 ..> c0228: `type in captureKnowledgePlan`
- c0092 ..> c0254: `boundedSubmissionRejections() calls sanitizeText()`
- c0092 ..> c0254: `captureEvidenceError() calls isMemoryOperation()`
- c0092 ..> c0254: `captureEvidenceError() calls sanitizeText()`
- c0092 ..> c0254: `eligibleEvidenceFor() calls isMemoryOperation()`
- c0092 ..> c0254: `scrubError() calls errorMessage()`
- c0092 ..> c0254: `scrubError() calls sanitizeText()`
- c0092 ..> c0254: `strings() calls sanitizeText()`
- c0092 ..> c0254: `trustedAdditionalEntries() calls hasSensitiveData()`
- c0092 ..> c0254: `trustedAdditionalEntries() calls isMemoryOperation()`
- c0092 ..> c0254: `trustedAdditionalEntries() calls sanitizeText()`
- c0092 ..> c0267: `type in candidateReuseDependencies`
- c0092 ..> c0267: `type in pendingReuseDependencies`
- c0092 ..> c0267: `type in resolveReuseSelections`
- c0092 ..> c0287: `applyEnrichmentDecision() calls trim()`
- c0092 ..> c0287: `applyEquivalentCandidate() calls trim()`
- c0092 ..> c0287: `decisionEvidenceIds() calls trim()`
- c0092 ..> c0287: `eligibleCandidate() calls trim()`
- c0092 ..> c0287: `entityMatchRank() calls trim()`
- c0092 ..> c0287: `entitySearchTerms() calls trim()`
- c0092 ..> c0287: `parseDecision() calls trim()`
- c0092 ..> c0287: `stringValue() calls trim()`
- c0092 ..> c0287: `strings() calls trim()`
- c0092 ..> c0287: `validateReuseItem() calls trim()`
- c0092 ..> c0296: `citedImageConversation() calls captureConversation()`
- c0092 ..> c0296: `snapshotForPersistence() calls sanitizeCaptureSnapshot()`
- c0092 ..> c0300: `errorMessage() calls inspect()`
- c0094 --> c0095: `field instance`
- c0094 --> c0098: `field model`
- c0094 --> c0102: `field prompts`
- c0094 --> c0103: `field scopeSource`
- c0094 --> c0104: `field verbosity`
- c0094 --> c0107: `field captureMode`
- c0094 --> c0143: `field scope`
- c0094 --> c0237: `field logging`
- c0105 ..> c0018: `writeJson() calls open()`
- c0105 ..> c0018: `writeJson() calls sync()`
- c0105 ..> c0083: `resolveLogDirectory() calls resolve()`
- c0105 ..> c0094: `type in loadForgetfulConfig`
- c0105 ..> c0096: `type in readJson`
- c0105 ..> c0096: `type in resolveScope`
- c0105 ..> c0097: `type in loadForgetfulConfig`
- c0105 ..> c0098: `type in modelToString`
- c0105 ..> c0098: `type in parseModel`
- c0105 ..> c0100: `type in resolveVerbosity`
- c0105 ..> c0100: `type in updateUserSettings`
- c0105 ..> c0102: `type in mergePrompts`
- c0105 ..> c0102: `type in readPromptDirectory`
- c0105 ..> c0103: `type in resolveScope`
- c0105 ..> c0104: `type in isVerbosity`
- c0105 ..> c0104: `type in resolveVerbosity`
- c0105 ..> c0105: `loadForgetfulConfig() calls asBoolean()`
- c0105 ..> c0105: `loadForgetfulConfig() calls asPositiveInteger()`
- c0105 ..> c0105: `loadForgetfulConfig() calls asString()`
- c0105 ..> c0105: `loadForgetfulConfig() calls defaultAgentDir()`
- c0105 ..> c0105: `loadForgetfulConfig() calls isFileLogLevel()`
- c0105 ..> c0105: `loadForgetfulConfig() calls isRecord()`
- c0105 ..> c0105: `loadForgetfulConfig() calls mergePrompts()`
- c0105 ..> c0105: `loadForgetfulConfig() calls parseModel()`
- c0105 ..> c0105: `loadForgetfulConfig() calls projectSettingsPath()`
- c0105 ..> c0105: `loadForgetfulConfig() calls readJson()`
- c0105 ..> c0105: `loadForgetfulConfig() calls readPromptDirectory()`
- c0105 ..> c0105: `loadForgetfulConfig() calls resolveCaptureMode()`
- c0105 ..> c0105: `loadForgetfulConfig() calls resolveContextLimit()`
- c0105 ..> c0105: `loadForgetfulConfig() calls resolveLogDirectory()`
- c0105 ..> c0105: `loadForgetfulConfig() calls resolveRecallConcurrency()`
- c0105 ..> c0105: `loadForgetfulConfig() calls resolveScope()`
- c0105 ..> c0105: `loadForgetfulConfig() calls resolveVerbosity()`
- c0105 ..> c0105: `loadForgetfulConfig() calls userSettingsPath()`
- c0105 ..> c0105: `parseModel() calls isRecord()`
- c0105 ..> c0105: `readPlanningPanel() calls isRecord()`
- c0105 ..> c0105: `readPlanningPanel() calls readJson()`
- c0105 ..> c0105: `resolveRecallConcurrency() calls isRecallConcurrency()`
- c0105 ..> c0105: `resolveScope() calls isRecord()`
- c0105 ..> c0105: `resolveVerbosity() calls isVerbosity()`
- c0105 ..> c0105: `updateForgetfulConnection() calls isRecord()`
- c0105 ..> c0105: `updateForgetfulConnection() calls readJson()`
- c0105 ..> c0105: `updateForgetfulConnection() calls writeJson()`
- c0105 ..> c0105: `updateUserSettings() calls isRecord()`
- c0105 ..> c0105: `updateUserSettings() calls readJson()`
- c0105 ..> c0105: `updateUserSettings() calls writeJson()`
- c0105 ..> c0105: `userSettingsPath() calls defaultAgentDir()`
- c0105 ..> c0105: `writeProjectScope() calls projectSettingsPath()`
- c0105 ..> c0105: `writeProjectScope() calls writeJson()`
- c0105 ..> c0107: `type in resolveCaptureMode`
- c0105 ..> c0143: `type in resolveScope`
- c0105 ..> c0143: `type in writeProjectScope`
- c0105 ..> c0218: `readJson() calls readFile()`
- c0105 ..> c0218: `readPromptDirectory() calls readFile()`
- c0105 ..> c0237: `type in isFileLogLevel`
- c0105 ..> c0238: `writeJson() calls close()`
- c0105 ..> c0287: `asString() calls trim()`
- c0105 ..> c0287: `parseModel() calls trim()`
- c0105 ..> c0287: `readPromptDirectory() calls trim()`
- c0105 ..> c0287: `resolveLogDirectory() calls trim()`
- c0108 --> c0106: `field historySummary`
- c0108 --> c0107: `field mode`
- c0108 --> c0121: `field entries`
- c0108 --> c0143: `field scope`
- c0108 --> c0146: `field context`
- c0109 --|> c0110: `inherits`
- c0110 --|> c0142: `inherits`
- c0113 --|> c0114: `inherits`
- c0114 --|> c0142: `inherits`
- c0116 --|> c0117: `inherits`
- c0117 --> c0120: `field entity_type`
- c0117 --|> c0142: `inherits`
- c0118 --|> c0119: `inherits`
- c0119 --|> c0142: `inherits`
- c0123 ..> c0125: `type in fieldLimits`
- c0123 --> c0126: `field knowledge`
- c0123 ..> c0128: `type in get`
- c0123 ..> c0128: `type in search`
- c0123 ..> c0129: `type in create`
- c0123 ..> c0130: `type in create`
- c0123 ..> c0132: `type in queryMemory`
- c0123 ..> c0140: `type in createProject`
- c0123 ..> c0140: `type in linkProject`
- c0123 ..> c0140: `type in listProjects`
- c0123 ..> c0141: `type in createProject`
- c0123 ..> c0144: `type in queryMemory`
- c0123 ..> c0144: `type in search`
- c0126 ..> c0109: `type in createCodeArtifact`
- c0126 ..> c0109: `type in getCodeArtifact`
- c0126 ..> c0109: `type in updateCodeArtifact`
- c0126 ..> c0110: `type in createCodeArtifact`
- c0126 ..> c0110: `type in updateCodeArtifact`
- c0126 ..> c0111: `type in listCodeArtifacts`
- c0126 ..> c0113: `type in createDocument`
- c0126 ..> c0113: `type in getDocument`
- c0126 ..> c0113: `type in updateDocument`
- c0126 ..> c0114: `type in createDocument`
- c0126 ..> c0114: `type in updateDocument`
- c0126 ..> c0115: `type in listDocuments`
- c0126 ..> c0116: `type in createEntity`
- c0126 ..> c0116: `type in getEntity`
- c0126 ..> c0116: `type in searchEntities`
- c0126 ..> c0116: `type in updateEntity`
- c0126 ..> c0117: `type in createEntity`
- c0126 ..> c0117: `type in updateEntity`
- c0126 ..> c0118: `type in createRelationship`
- c0126 ..> c0118: `type in getRelationships`
- c0126 ..> c0119: `type in createRelationship`
- c0126 ..> c0122: `type in listFiles`
- c0126 ..> c0128: `type in updateMemory`
- c0126 ..> c0130: `type in updateMemory`
- c0126 ..> c0145: `type in getFile`
- c0127 --> c0128: `field memory`
- c0128 --|> c0130: `inherits`
- c0131 ..> c0136: `type in complete`
- c0131 ..> c0136: `type in prepareCapture`
- c0132 --> c0127: `field linked_memories`
- c0132 --> c0128: `field primary_memories`
- c0136 --> c0112: `field onConversationCompacted`
- c0136 --> c0135: `field readTools`
- c0136 --> c0138: `field submission`
- c0145 --|> c0122: `inherits`
- c0146 --> c0140: `field project`
- c0147 ..> c0147: `rejectedHttpError() calls rejectedHttpStatus()`
- c0148 --|> c0159: `inherits`
- c0154 --|> c0155: `inherits`
- c0155 --> c0150: `field status`
- c0157 --> c0153: `field criteria`
- c0157 --|> c0158: `inherits`
- c0158 --> c0161: `field priority`
- c0158 --> c0163: `field state`
- c0159 --|> c0158: `inherits`
- c0160 --> c0148: `field done`
- c0160 --> c0148: `field next`
- c0160 --> c0148: `field now`
- c0164 ..> c0148: `type in groupedTaskOrder`
- c0164 ..> c0149: `type in sortPlans`
- c0164 ..> c0152: `type in taskCounts`
- c0164 ..> c0155: `type in sortPlans`
- c0164 ..> c0156: `type in mappedProject`
- c0164 ..> c0159: `type in activeTasks`
- c0164 ..> c0159: `type in countSegments`
- c0164 ..> c0159: `type in groupTasks`
- c0164 ..> c0159: `type in groupedTaskOrder`
- c0164 ..> c0159: `type in taskCounts`
- c0164 ..> c0159: `type in taskSegments`
- c0164 ..> c0160: `type in groupTasks`
- c0164 ..> c0162: `type in countSegments`
- c0164 ..> c0162: `type in scaleSegmentCounts`
- c0164 ..> c0162: `type in taskSegments`
- c0164 ..> c0164: `displayClaim() calls isUuidClaim()`
- c0164 ..> c0164: `groupedTaskOrder() calls groupTasks()`
- c0164 ..> c0164: `taskSegments() calls countSegments()`
- c0164 ..> c0164: `taskSegments() calls scaleSegmentCounts()`
- c0164 ..> c0287: `displayClaim() calls trim()`
- c0164 ..> c0287: `isUuidClaim() calls trim()`
- c0164 ..> c0287: `shortExternalRef() calls trim()`
- c0168 --> c0165: `field outcome`
- c0168 --> c0169: `field state`
- c0170 ..> c0061: `type in checkpoint`
- c0170 ..> c0062: `type in checkpoint`
- c0170 ..> c0108: `type in enqueue`
- c0170 ..> c0121: `type in resolveConflict`
- c0173 --> c0140: `field projects`
- c0173 --|> c0146: `inherits`
- c0174 --> c0094: `field createCapture`
- c0174 --> c0094: `field createRecall`
- c0174 --> c0123: `field client`
- c0174 --> c0123: `field createCapture`
- c0174 --> c0123: `field createClient`
- c0174 --> c0123: `field createRecall`
- c0174 --> c0170: `field capture`
- c0174 --> c0170: `field createCapture`
- c0174 --> c0173: `field resolveWorkContext`
- c0174 --> c0182: `field createRecall`
- c0174 --> c0182: `field recall`
- c0174 --> c0250: `field createCapture`
- c0174 --> c0250: `field createRecall`
- c0175 --> c0097: `field config`
- c0175 --> c0174: `field dependencies`
- c0175 --> c0177: `field policies`
- c0178 --> c0094: `field config`
- c0178 --> c0123: `field client`
- c0178 --> c0173: `field context`
- c0178 --> c0182: `field recall`
- c0178 --> c0238: `field logger`
- c0178 --> c0250: `field model`
- c0179 --> c0143: `field scope`
- c0181 --> c0183: `field runtime`
- c0181 --> c0281: `field promise`
- c0181 --> c0281: `field result`
- c0182 ..> c0121: `type in recall`
- c0182 ..> c0278: `type in deeper`
- c0182 ..> c0280: `type in recall`
- c0182 ..> c0281: `type in deeper`
- c0182 ..> c0281: `type in recall`
- c0183 --> c0004: `field activity`
- c0183 --> c0036: `field planning`
- c0183 --> c0059: `field captureDeferrals`
- c0183 --> c0062: `field recoveryResult`
- c0183 --> c0094: `field config`
- c0183 --> c0123: `field client`
- c0183 --> c0169: `field pendingCaptureJobs`
- c0183 --> c0170: `field capture`
- c0183 --> c0173: `field context`
- c0183 --> c0179: `field lastRecall`
- c0183 --> c0182: `field recall`
- c0183 --> c0238: `field logger`
- c0183 --> c0250: `field model`
- c0183 --> c0258: `field queue`
- c0185 --> c0166: `field automaticRecalls`
- c0185 --> c0176: `field pendingQueuedRecall`
- c0185 --> c0181: `field recallJobs`
- c0185 --> c0183: `field loading`
- c0185 --> c0183: `field runtime`
- c0186 ..> c0004: `collectCaptureFeedback() calls set()`
- c0186 ..> c0004: `diagnosticCandidateDetail() calls set()`
- c0186 ..> c0004: `pickMemoryModel() calls refresh()`
- c0186 ..> c0018: `createForgetfulExtension() calls setPromptActive()`
- c0186 ..> c0062: `type in captureProcessedJobIds`
- c0186 ..> c0062: `type in readCaptureOutcome`
- c0186 ..> c0083: `log() calls emit()`
- c0186 ..> c0083: `logFailure() calls emit()`
- c0186 ..> c0083: `readCaptureOutcome() calls diagnostics()`
- c0186 ..> c0083: `recordRecallActivity() calls emit()`
- c0186 ..> c0083: `textMessage() calls now()`
- c0186 ..> c0094: `type in log`
- c0186 ..> c0094: `type in logFailure`
- c0186 ..> c0094: `type in makeInstanceId`
- c0186 ..> c0094: `type in policyText`
- c0186 ..> c0094: `type in promptSetupEndpoint`
- c0186 ..> c0098: `type in parseSelection`
- c0186 ..> c0104: `type in log`
- c0186 ..> c0121: `type in recallContextEntries`
- c0186 ..> c0165: `type in automaticCaptureJobOutcome`
- c0186 ..> c0165: `type in readCaptureOutcome`
- c0186 ..> c0165: `type in recordCaptureRetry`
- c0186 ..> c0167: `type in boundedWait`
- c0186 ..> c0168: `type in automaticCaptureFeedback`
- c0186 ..> c0168: `type in collectCaptureFeedback`
- c0186 ..> c0168: `type in recordCaptureRetry`
- c0186 ..> c0170: `type in readCaptureOutcome`
- c0186 ..> c0172: `type in collectDiagnosticParts`
- c0186 ..> c0173: `type in defaultWorkContext`
- c0186 ..> c0173: `type in discoverWorkContext`
- c0186 ..> c0173: `type in snapshotWorkContext`
- c0186 ..> c0175: `type in createForgetfulExtension`
- c0186 ..> c0177: `type in policyText`
- c0186 ..> c0179: `type in recallActivitySummary`
- c0186 ..> c0183: `type in conflictBelongsToActiveBranch`
- c0186 ..> c0183: `type in readCaptureOutcome`
- c0186 ..> c0183: `type in recordRecallActivity`
- c0186 ..> c0184: `type in promptSetupAuthentication`
- c0186 ..> c0186: `automaticCaptureFeedback() calls captureCount()`
- c0186 ..> c0186: `automaticCaptureFeedback() calls captureFeedbackParts()`
- c0186 ..> c0186: `automaticCaptureFeedback() calls collectCaptureFeedback()`
- c0186 ..> c0186: `automaticCaptureJobOutcome() calls boundedErrorDiagnostic()`
- c0186 ..> c0186: `automaticCaptureJobOutcome() calls captureFeedbackReason()`
- c0186 ..> c0186: `automaticRecallTerminalText() calls usefulRecallText()`
- c0186 ..> c0186: `canonicalRepository() calls qualifiedRepository()`
- c0186 ..> c0186: `captureFailurePart() calls captureCount()`
- c0186 ..> c0186: `captureFeedbackParts() calls captureCount()`
- c0186 ..> c0186: `captureFeedbackParts() calls captureFailurePart()`
- c0186 ..> c0186: `captureFeedbackParts() calls skippedReasonBreakdown()`
- c0186 ..> c0186: `collectCaptureFeedback() calls recordCaptureRetry()`
- c0186 ..> c0186: `collectDiagnosticParts() calls diagnosticCandidateDetail()`
- c0186 ..> c0186: `createForgetfulExtension() calls logFailure()`
- c0186 ..> c0186: `createForgetfulExtension() calls notify()`
- c0186 ..> c0186: `createForgetfulExtension() calls sessionKey()`
- c0186 ..> c0186: `diagnosticCandidateDetail() calls diagnosticSourceIds()`
- c0186 ..> c0186: `diagnosticSummary() calls collectDiagnosticParts()`
- c0186 ..> c0186: `discoverWorkContext() calls canonicalRepository()`
- c0186 ..> c0186: `discoverWorkContext() calls defaultWorkContext()`
- c0186 ..> c0186: `latestBranchUserEntry() calls messageContentText()`
- c0186 ..> c0186: `latestContextUserPrompt() calls messageContentText()`
- c0186 ..> c0186: `log() calls notify()`
- c0186 ..> c0186: `logFailure() calls boundedErrorDiagnostic()`
- c0186 ..> c0186: `logFailure() calls log()`
- c0186 ..> c0186: `pickMemoryModel() calls parseSelection()`
- c0186 ..> c0186: `promptSetupAuthentication() calls notify()`
- c0186 ..> c0186: `promptSetupEndpoint() calls notify()`
- c0186 ..> c0186: `promptSetupEndpoint() calls setupEndpointSuggestion()`
- c0186 ..> c0186: `readCaptureOutcome() calls automaticCaptureJobOutcome()`
- c0186 ..> c0186: `recallContextEntries() calls messageContentText()`
- c0186 ..> c0186: `recordRecallActivity() calls log()`
- c0186 ..> c0186: `recordRecallActivity() calls recallActivitySummary()`
- c0186 ..> c0186: `savedRecallResultText() calls usefulRecallText()`
- c0186 ..> c0187: `createForgetfulExtension() calls registerForegroundTool()`
- c0186 ..> c0191: `collectCaptureFeedback() calls get()`
- c0186 ..> c0191: `diagnosticCandidateDetail() calls get()`
- c0186 ..> c0191: `log() calls get()`
- c0186 ..> c0191: `logFailure() calls get()`
- c0186 ..> c0253: `pickMemoryModel() calls availableMemoryModels()`
- c0186 ..> c0253: `pickMemoryModel() calls modelLabel()`
- c0186 ..> c0253: `pickMemoryModel() calls modelSelectionFromModel()`
- c0186 ..> c0254: `automaticCaptureJobOutcome() calls sanitizeText()`
- c0186 ..> c0254: `automaticRecallTerminalText() calls sanitizeText()`
- c0186 ..> c0254: `boundedErrorDiagnostic() calls sanitizeText()`
- c0186 ..> c0254: `captureFeedbackReason() calls sanitizeText()`
- c0186 ..> c0254: `captureJobId() calls sanitizeText()`
- c0186 ..> c0254: `captureProcessedJobIds() calls sanitizeText()`
- c0186 ..> c0254: `diagnosticCandidateDetail() calls sanitizeText()`
- c0186 ..> c0254: `diagnosticSourceIds() calls sanitizeText()`
- c0186 ..> c0254: `log() calls sanitizeText()`
- c0186 ..> c0254: `recallActivitySummary() calls sanitizeText()`
- c0186 ..> c0254: `recallContextEntries() calls sanitizeText()`
- c0186 ..> c0254: `recordRecallActivity() calls sanitizeText()`
- c0186 ..> c0254: `usefulRecallText() calls sanitizeText()`
- c0186 ..> c0281: `type in automaticRecallResultStatus`
- c0186 ..> c0281: `type in automaticRecallTerminalText`
- c0186 ..> c0281: `type in recordRecallActivity`
- c0186 ..> c0281: `type in savedRecallResultText`
- c0186 ..> c0281: `type in usefulRecallText`
- c0186 ..> c0287: `canonicalRepository() calls trim()`
- c0186 ..> c0287: `captureFeedbackReason() calls trim()`
- c0186 ..> c0287: `createForgetfulExtension() calls trim()`
- c0186 ..> c0287: `promptSetupAuthentication() calls trim()`
- c0186 ..> c0287: `promptSetupEndpoint() calls trim()`
- c0186 ..> c0287: `recallContextEntries() calls trim()`
- c0186 ..> c0287: `setupEndpointSuggestion() calls trim()`
- c0186 ..> c0287: `usefulRecallText() calls trim()`
- c0186 ..> c0288: `qualifiedRepository() calls repositoryName()`
- c0188 ..> c0109: `type in createCodeArtifact`
- c0188 ..> c0109: `type in getCodeArtifact`
- c0188 ..> c0110: `type in createCodeArtifact`
- c0188 ..> c0110: `type in updateCodeArtifact`
- c0188 ..> c0111: `type in listCodeArtifacts`
- c0188 ..> c0113: `type in createDocument`
- c0188 ..> c0113: `type in getDocument`
- c0188 ..> c0114: `type in createDocument`
- c0188 ..> c0114: `type in updateDocument`
- c0188 ..> c0115: `type in listDocuments`
- c0188 ..> c0116: `type in createEntity`
- c0188 ..> c0116: `type in getEntity`
- c0188 ..> c0116: `type in searchEntities`
- c0188 ..> c0117: `type in createEntity`
- c0188 ..> c0117: `type in updateEntity`
- c0188 ..> c0118: `type in getRelationships`
- c0188 ..> c0119: `type in createRelationship`
- c0188 ..> c0122: `type in listFiles`
- c0188 ..|> c0126: `implements`
- c0188 --> c0128: `field parseMemory`
- c0188 ..> c0128: `type in constructor`
- c0188 ..> c0130: `type in updateMemory`
- c0188 ..> c0145: `type in getFile`
- c0188 --> c0189: `field request`
- c0188 ..> c0189: `type in constructor`
- c0188 ..> c0190: `createCodeArtifact() calls artifact()`
- c0188 ..> c0190: `createDocument() calls document()`
- c0188 ..> c0190: `createEntity() calls entity()`
- c0188 ..> c0190: `createRelationship() calls relationship()`
- c0188 ..> c0190: `createRelationship() calls requestSegment()`
- c0188 ..> c0190: `getCodeArtifact() calls artifact()`
- c0188 ..> c0190: `getCodeArtifact() calls requestSegment()`
- c0188 ..> c0190: `getDocument() calls document()`
- c0188 ..> c0190: `getDocument() calls requestSegment()`
- c0188 ..> c0190: `getEntity() calls entity()`
- c0188 ..> c0190: `getEntity() calls requestSegment()`
- c0188 ..> c0190: `getEntityMemories() calls id()`
- c0188 ..> c0190: `getEntityMemories() calls object()`
- c0188 ..> c0190: `getEntityMemories() calls records()`
- c0188 ..> c0190: `getEntityMemories() calls requestSegment()`
- c0188 ..> c0190: `getEntityMemories() calls text()`
- c0188 ..> c0190: `getFile() calls fileSummary()`
- c0188 ..> c0190: `getFile() calls object()`
- c0188 ..> c0190: `getFile() calls requestSegment()`
- c0188 ..> c0190: `getFile() calls text()`
- c0188 ..> c0190: `getRelationships() calls records()`
- c0188 ..> c0190: `getRelationships() calls requestSegment()`
- c0188 ..> c0190: `linkEntityMemory() calls object()`
- c0188 ..> c0190: `linkEntityMemory() calls requestSegment()`
- c0188 ..> c0190: `linkMemories() calls ids()`
- c0188 ..> c0190: `linkMemories() calls object()`
- c0188 ..> c0190: `linkMemories() calls requestSegment()`
- c0188 ..> c0190: `listCodeArtifacts() calls projectPath()`
- c0188 ..> c0190: `listCodeArtifacts() calls records()`
- c0188 ..> c0190: `listCodeArtifacts() calls summary()`
- c0188 ..> c0190: `listDocuments() calls projectPath()`
- c0188 ..> c0190: `listDocuments() calls records()`
- c0188 ..> c0190: `listDocuments() calls summary()`
- c0188 ..> c0190: `listFiles() calls projectPath()`
- c0188 ..> c0190: `listFiles() calls records()`
- c0188 ..> c0190: `searchEntities() calls records()`
- c0188 ..> c0190: `unlinkMemories() calls object()`
- c0188 ..> c0190: `unlinkMemories() calls requestSegment()`
- c0188 ..> c0190: `updateCodeArtifact() calls artifact()`
- c0188 ..> c0190: `updateCodeArtifact() calls requestSegment()`
- c0188 ..> c0190: `updateDocument() calls document()`
- c0188 ..> c0190: `updateDocument() calls requestSegment()`
- c0188 ..> c0190: `updateEntity() calls entity()`
- c0188 ..> c0190: `updateEntity() calls requestSegment()`
- c0188 ..> c0190: `updateMemory() calls requestSegment()`
- c0188 ..> c0195: `createCodeArtifact() calls request()`
- c0188 ..> c0195: `createDocument() calls request()`
- c0188 ..> c0195: `createEntity() calls request()`
- c0188 ..> c0195: `createRelationship() calls request()`
- c0188 ..> c0195: `getCodeArtifact() calls request()`
- c0188 ..> c0195: `getDocument() calls request()`
- c0188 ..> c0195: `getEntity() calls request()`
- c0188 ..> c0195: `getEntityMemories() calls request()`
- c0188 ..> c0195: `getFile() calls request()`
- c0188 ..> c0195: `getRelationships() calls request()`
- c0188 ..> c0195: `linkEntityMemory() calls request()`
- c0188 ..> c0195: `linkMemories() calls request()`
- c0188 ..> c0195: `listCodeArtifacts() calls request()`
- c0188 ..> c0195: `listDocuments() calls request()`
- c0188 ..> c0195: `listFiles() calls request()`
- c0188 ..> c0195: `searchEntities() calls request()`
- c0188 ..> c0195: `unlinkMemories() calls request()`
- c0188 ..> c0195: `updateCodeArtifact() calls request()`
- c0188 ..> c0195: `updateDocument() calls request()`
- c0188 ..> c0195: `updateEntity() calls request()`
- c0188 ..> c0195: `updateMemory() calls request()`
- c0188 ..> c0196: `getFile() constructs ForgetfulSchemaError`
- c0188 ..> c0196: `linkEntityMemory() constructs ForgetfulSchemaError`
- c0188 ..> c0196: `linkMemories() constructs ForgetfulSchemaError`
- c0188 ..> c0196: `unlinkMemories() constructs ForgetfulSchemaError`
- c0188 ..> c0198: `linkMemories() calls parseMemory()`
- c0188 ..> c0198: `updateMemory() calls parseMemory()`
- c0190 ..> c0109: `type in artifact`
- c0190 ..> c0110: `type in resourceBody`
- c0190 ..> c0111: `type in summary`
- c0190 ..> c0113: `type in document`
- c0190 ..> c0114: `type in resourceBody`
- c0190 ..> c0115: `type in summary`
- c0190 ..> c0116: `type in entity`
- c0190 ..> c0117: `type in entityBody`
- c0190 ..> c0118: `type in relationship`
- c0190 ..> c0119: `type in relationshipBody`
- c0190 ..> c0122: `type in fileSummary`
- c0190 ..> c0142: `type in provenance`
- c0190 ..> c0190: `artifact() calls id()`
- c0190 ..> c0190: `artifact() calls object()`
- c0190 ..> c0190: `artifact() calls resourceBody()`
- c0190 ..> c0190: `document() calls id()`
- c0190 ..> c0190: `document() calls object()`
- c0190 ..> c0190: `document() calls resourceBody()`
- c0190 ..> c0190: `entity() calls entityBody()`
- c0190 ..> c0190: `entity() calls id()`
- c0190 ..> c0190: `entity() calls object()`
- c0190 ..> c0190: `entityBody() calls ids()`
- c0190 ..> c0190: `entityBody() calls object()`
- c0190 ..> c0190: `entityBody() calls provenance()`
- c0190 ..> c0190: `entityBody() calls strings()`
- c0190 ..> c0190: `entityBody() calls text()`
- c0190 ..> c0190: `fileSummary() calls id()`
- c0190 ..> c0190: `fileSummary() calls object()`
- c0190 ..> c0190: `fileSummary() calls strings()`
- c0190 ..> c0190: `fileSummary() calls text()`
- c0190 ..> c0190: `memoryMetadata() calls ids()`
- c0190 ..> c0190: `memoryMetadata() calls provenance()`
- c0190 ..> c0190: `provenance() calls strings()`
- c0190 ..> c0190: `provenance() calls text()`
- c0190 ..> c0190: `records() calls object()`
- c0190 ..> c0190: `relationship() calls id()`
- c0190 ..> c0190: `relationship() calls object()`
- c0190 ..> c0190: `relationship() calls relationshipBody()`
- c0190 ..> c0190: `relationshipBody() calls id()`
- c0190 ..> c0190: `relationshipBody() calls object()`
- c0190 ..> c0190: `relationshipBody() calls provenance()`
- c0190 ..> c0190: `relationshipBody() calls text()`
- c0190 ..> c0190: `resourceBody() calls id()`
- c0190 ..> c0190: `resourceBody() calls object()`
- c0190 ..> c0190: `resourceBody() calls provenance()`
- c0190 ..> c0190: `resourceBody() calls strings()`
- c0190 ..> c0190: `resourceBody() calls text()`
- c0190 ..> c0190: `summary() calls id()`
- c0190 ..> c0190: `summary() calls object()`
- c0190 ..> c0190: `summary() calls provenance()`
- c0190 ..> c0190: `summary() calls strings()`
- c0190 ..> c0190: `summary() calls text()`
- c0190 ..> c0196: `entityBody() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `fileSummary() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `id() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `ids() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `object() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `records() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `strings() constructs ForgetfulSchemaError`
- c0190 ..> c0196: `text() constructs ForgetfulSchemaError`
- c0190 ..> c0287: `text() calls trim()`
- c0191 ..|> c0123: `implements`
- c0191 ..> c0128: `type in get`
- c0191 ..> c0128: `type in search`
- c0191 ..> c0129: `type in create`
- c0191 ..> c0130: `type in create`
- c0191 ..> c0132: `type in queryMemory`
- c0191 ..> c0140: `type in appendUniqueProjects`
- c0191 ..> c0140: `type in createProject`
- c0191 ..> c0140: `type in linkProject`
- c0191 ..> c0140: `type in listProjects`
- c0191 ..> c0140: `type in parseProjectsPage`
- c0191 ..> c0141: `type in createProject`
- c0191 ..> c0144: `type in queryMemory`
- c0191 ..> c0144: `type in search`
- c0191 ..> c0190: `get() calls requestSegment()`
- c0191 ..> c0190: `getMemoryEntityIds() calls requestSegment()`
- c0191 ..> c0190: `obsolete() calls requestSegment()`
- c0191 ..> c0191: `linkProject() calls validId()`
- c0191 ..> c0191: `listProjects() calls appendUniqueProjects()`
- c0191 ..> c0191: `supersede() calls obsolete()`
- c0191 --|> c0195: `inherits`
- c0191 ..> c0195: `create() calls request()`
- c0191 ..> c0195: `createProject() calls request()`
- c0191 ..> c0195: `get() calls request()`
- c0191 ..> c0195: `getMemoryEntityIds() calls request()`
- c0191 ..> c0195: `linkProject() calls request()`
- c0191 ..> c0195: `obsolete() calls request()`
- c0191 ..> c0195: `queryMemory() calls request()`
- c0191 ..> c0195: `search() calls request()`
- c0191 ..> c0196: `appendUniqueProjects() constructs ForgetfulSchemaError`
- c0191 ..> c0196: `create() constructs ForgetfulSchemaError`
- c0191 ..> c0196: `getMemoryEntityIds() constructs ForgetfulSchemaError`
- c0191 ..> c0196: `listProjects() constructs ForgetfulSchemaError`
- c0191 ..> c0196: `obsolete() constructs ForgetfulSchemaError`
- c0191 ..> c0196: `parseProjectsPage() constructs ForgetfulSchemaError`
- c0191 ..> c0198: `create() calls integerArray()`
- c0191 ..> c0198: `create() calls isObject()`
- c0191 ..> c0198: `create() calls requiredInteger()`
- c0191 ..> c0198: `createProject() calls parseProject()`
- c0191 ..> c0198: `createProject() calls projectText()`
- c0191 ..> c0198: `get() calls parseMemory()`
- c0191 ..> c0198: `getMemoryEntityIds() calls directEntityId()`
- c0191 ..> c0198: `getMemoryEntityIds() calls isObject()`
- c0191 ..> c0198: `linkProject() calls parseProject()`
- c0191 ..> c0198: `obsolete() calls isObject()`
- c0191 ..> c0198: `parseProjectsPage() calls isObject()`
- c0191 ..> c0198: `parseProjectsPage() calls parseProject()`
- c0191 ..> c0198: `queryMemory() calls defaultWhenOmitted()`
- c0191 ..> c0198: `queryMemory() calls parseSearchPayload()`
- c0191 ..> c0198: `queryMemory() calls searchBody()`
- c0191 ..> c0198: `search() calls flattenSearchResult()`
- c0191 ..> c0198: `search() calls parseSearchPayload()`
- c0191 ..> c0198: `search() calls searchBody()`
- c0191 ..> c0288: `createProject() calls repositoryName()`
- c0191 ..> c0288: `linkProject() calls repositoryName()`
- c0195 ..> c0004: `readResponse() calls set()`
- c0195 ..> c0005: `readResponse() calls read()`
- c0195 ..> c0125: `type in fieldLimits`
- c0195 ..> c0191: `readResponse() calls get()`
- c0195 ..> c0192: `type in constructor`
- c0195 ..> c0194: `throwResponseError() constructs ForgetfulHttpError`
- c0195 ..> c0195: `fieldLimits() calls getDeployment()`
- c0195 ..> c0195: `getDeployment() calls request()`
- c0195 ..> c0195: `getJson() calls request()`
- c0195 ..> c0195: `request() calls endpoint()`
- c0195 ..> c0195: `request() calls fetchImpl()`
- c0195 ..> c0195: `request() calls readResponse()`
- c0195 ..> c0195: `request() calls responseByteLimit()`
- c0195 ..> c0195: `request() calls throwResponseError()`
- c0195 ..> c0195: `throwResponseError() calls readResponse()`
- c0195 ..> c0196: `readResponse() constructs ForgetfulSchemaError`
- c0195 ..> c0197: `request() constructs ForgetfulTimeoutError`
- c0195 ..> c0198: `constructor() calls localHost()`
- c0195 ..> c0198: `constructor() calls trimTrailingSlashes()`
- c0195 ..> c0198: `fieldLimits() calls parseFieldLimits()`
- c0195 ..> c0198: `request() calls makeAbortError()`
- c0195 ..> c0198: `request() calls parseJson()`
- c0195 ..> c0258: `readResponse() calls cancel()`
- c0198 ..> c0004: `uniqueMemories() calls set()`
- c0198 ..> c0125: `type in parseFieldLimits`
- c0198 ..> c0127: `type in parseLinkedMemories`
- c0198 ..> c0128: `type in flattenSearchResult`
- c0198 ..> c0128: `type in parseMemory`
- c0198 ..> c0128: `type in uniqueMemories`
- c0198 ..> c0132: `type in flattenSearchResult`
- c0198 ..> c0132: `type in parseSearchPayload`
- c0198 ..> c0140: `type in parseProject`
- c0198 ..> c0144: `type in searchBody`
- c0198 ..> c0190: `parseMemory() calls memoryMetadata()`
- c0198 ..> c0193: `makeAbortError() constructs ForgetfulAbortError`
- c0198 ..> c0193: `type in makeAbortError`
- c0198 ..> c0196: `directEntityId() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `integerArray() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `nonNegativeInteger() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `optionalString() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `parseJson() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `parseLinkedMemories() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `parseMemory() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `parseProject() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `parseSearchPayload() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `requiredInteger() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `requiredString() constructs ForgetfulSchemaError`
- c0198 ..> c0196: `stringArray() constructs ForgetfulSchemaError`
- c0198 ..> c0198: `directEntityId() calls isObject()`
- c0198 ..> c0198: `directEntityId() calls requiredInteger()`
- c0198 ..> c0198: `flattenSearchResult() calls uniqueMemories()`
- c0198 ..> c0198: `parseFieldLimits() calls plainObject()`
- c0198 ..> c0198: `parseLinkedMemories() calls isObject()`
- c0198 ..> c0198: `parseLinkedMemories() calls parseMemory()`
- c0198 ..> c0198: `parseLinkedMemories() calls requiredInteger()`
- c0198 ..> c0198: `parseMemory() calls integerArray()`
- c0198 ..> c0198: `parseMemory() calls isObject()`
- c0198 ..> c0198: `parseMemory() calls nonNegativeInteger()`
- c0198 ..> c0198: `parseMemory() calls optionalString()`
- c0198 ..> c0198: `parseMemory() calls requiredInteger()`
- c0198 ..> c0198: `parseMemory() calls requiredString()`
- c0198 ..> c0198: `parseMemory() calls stringArray()`
- c0198 ..> c0198: `parseProject() calls isObject()`
- c0198 ..> c0198: `parseProject() calls optionalString()`
- c0198 ..> c0198: `parseProject() calls requiredInteger()`
- c0198 ..> c0198: `parseProject() calls requiredString()`
- c0198 ..> c0198: `parseSearchPayload() calls isObject()`
- c0198 ..> c0198: `parseSearchPayload() calls nonNegativeInteger()`
- c0198 ..> c0198: `parseSearchPayload() calls parseLinkedMemories()`
- c0198 ..> c0198: `parseSearchPayload() calls parseMemory()`
- c0198 ..> c0198: `parseSearchPayload() calls requiredString()`
- c0198 ..> c0198: `searchBody() calls defaultWhenOmitted()`
- c0198 ..> c0287: `projectText() calls trim()`
- c0199 --> c0109: `field artifacts`
- c0199 --> c0113: `field documents`
- c0199 --> c0122: `field files`
- c0200 --|> c0201: `inherits`
- c0200 --> c0202: `field failures`
- c0201 --> c0128: `field memories`
- c0201 --> c0143: `field scope`
- c0203 ..> c0004: `collectRelationships() calls set()`
- c0203 ..> c0004: `findEntities() calls set()`
- c0203 ..> c0004: `resolveRelationshipEndpoints() calls set()`
- c0203 ..> c0109: `type in appendArtifactLines`
- c0203 ..> c0113: `type in appendDocumentLines`
- c0203 ..> c0116: `type in appendEntityLines`
- c0203 ..> c0116: `type in collectEntityMemories`
- c0203 ..> c0116: `type in collectRelationships`
- c0203 ..> c0116: `type in findEntities`
- c0203 ..> c0116: `type in findEntityMemories`
- c0203 ..> c0116: `type in findRelationships`
- c0203 ..> c0116: `type in formatExpansion`
- c0203 ..> c0116: `type in formatRelationships`
- c0203 ..> c0116: `type in resolveRelationshipEndpoints`
- c0203 ..> c0118: `type in collectRelationships`
- c0203 ..> c0118: `type in formatRelationships`
- c0203 ..> c0118: `type in resolveRelationshipEndpoints`
- c0203 ..> c0122: `type in appendFileLines`
- c0203 --> c0126: `field client`
- c0203 ..> c0126: `type in constructor`
- c0203 ..> c0188: `collectRelationships() calls getRelationships()`
- c0203 ..> c0188: `findAttachments() calls getCodeArtifact()`
- c0203 ..> c0188: `findAttachments() calls getDocument()`
- c0203 ..> c0188: `findAttachments() calls listFiles()`
- c0203 ..> c0188: `findEntities() calls getEntity()`
- c0203 ..> c0188: `findEntities() calls searchEntities()`
- c0203 ..> c0188: `findEntityMemories() calls getEntityMemories()`
- c0203 ..> c0188: `resolveRelationshipEndpoints() calls getEntity()`
- c0203 ..> c0191: `formatRelationships() calls get()`
- c0203 ..> c0199: `type in findAttachments`
- c0203 ..> c0199: `type in formatExpansion`
- c0203 ..> c0200: `type in collectEntityMemories`
- c0203 ..> c0200: `type in collectRelationships`
- c0203 ..> c0200: `type in findAttachments`
- c0203 ..> c0200: `type in findEntities`
- c0203 ..> c0200: `type in findEntityMemories`
- c0203 ..> c0200: `type in findRelationships`
- c0203 ..> c0200: `type in isAllowedEntityMemory`
- c0203 ..> c0200: `type in resolveRelationshipEndpoints`
- c0203 ..> c0201: `type in expand`
- c0203 ..> c0201: `type in formatRelationships`
- c0203 ..> c0202: `type in emptyExpansion`
- c0203 ..> c0202: `type in expand`
- c0203 ..> c0202: `type in formatExpansion`
- c0203 ..> c0203: `collectEntityMemories() calls isAllowedEntityMemory()`
- c0203 ..> c0203: `expand() calls emptyExpansion()`
- c0203 ..> c0203: `expand() calls findAttachments()`
- c0203 ..> c0203: `expand() calls findEntities()`
- c0203 ..> c0203: `expand() calls findEntityMemories()`
- c0203 ..> c0203: `expand() calls findRelationships()`
- c0203 ..> c0203: `expand() calls formatExpansion()`
- c0203 ..> c0203: `findEntityMemories() calls collectEntityMemories()`
- c0203 ..> c0203: `findRelationships() calls collectRelationships()`
- c0203 ..> c0203: `findRelationships() calls formatRelationships()`
- c0203 ..> c0203: `findRelationships() calls resolveRelationshipEndpoints()`
- c0203 ..> c0203: `formatExpansion() calls appendArtifactLines()`
- c0203 ..> c0203: `formatExpansion() calls appendDocumentLines()`
- c0203 ..> c0203: `formatExpansion() calls appendEntityLines()`
- c0203 ..> c0203: `formatExpansion() calls appendFileLines()`
- c0203 ..> c0203: `formatExpansion() calls appendLinkedMemoryLines()`
- c0203 ..> c0203: `formatExpansion() calls appendRelationshipLines()`
- c0203 ..> c0204: `type in constructor`
- c0203 ..> c0205: `type in appendLinkedMemoryLines`
- c0203 ..> c0205: `type in collectEntityMemories`
- c0203 ..> c0205: `type in findEntityMemories`
- c0203 ..> c0205: `type in formatExpansion`
- c0203 --> c0206: `field readMemory`
- c0203 ..> c0206: `type in constructor`
- c0203 ..> c0207: `type in appendRelationshipLines`
- c0203 ..> c0207: `type in findRelationships`
- c0203 ..> c0207: `type in formatExpansion`
- c0203 ..> c0207: `type in formatRelationships`
- c0203 ..> c0208: `appendArtifactLines() calls clean()`
- c0203 ..> c0208: `appendDocumentLines() calls clean()`
- c0203 ..> c0208: `appendEntityLines() calls clean()`
- c0203 ..> c0208: `appendFileLines() calls clean()`
- c0203 ..> c0208: `appendLinkedMemoryLines() calls clean()`
- c0203 ..> c0208: `appendRelationshipLines() calls clean()`
- c0203 ..> c0208: `collectEntityMemories() calls validId()`
- c0203 ..> c0208: `collectRelationships() calls safeCall()`
- c0203 ..> c0208: `collectRelationships() calls validRelationship()`
- c0203 ..> c0208: `expand() calls safeCall()`
- c0203 ..> c0208: `findAttachments() calls inProjectScope()`
- c0203 ..> c0208: `findAttachments() calls safeCall()`
- c0203 ..> c0208: `findAttachments() calls validId()`
- c0203 ..> c0208: `findEntities() calls inEntityScope()`
- c0203 ..> c0208: `findEntities() calls safeCall()`
- c0203 ..> c0208: `findEntities() calls validEntity()`
- c0203 ..> c0208: `findEntityMemories() calls safeCall()`
- c0203 ..> c0208: `formatRelationships() calls inEntityScope()`
- c0203 ..> c0208: `isAllowedEntityMemory() calls safeCall()`
- c0203 ..> c0208: `isAllowedEntityMemory() calls validMemory()`
- c0203 ..> c0208: `resolveRelationshipEndpoints() calls safeCall()`
- c0203 ..> c0208: `resolveRelationshipEndpoints() calls validEntity()`
- c0203 ..> c0254: `expand() calls errorMessage()`
- c0203 ..> c0287: `findEntities() calls trim()`
- c0204 --> c0206: `field readMemory`
- c0205 --> c0116: `field entity`
- c0207 --> c0116: `field source`
- c0207 --> c0116: `field target`
- c0207 --> c0118: `field relationship`
- c0208 ..> c0116: `type in inEntityScope`
- c0208 ..> c0116: `type in validEntity`
- c0208 ..> c0118: `type in validRelationship`
- c0208 ..> c0128: `type in validMemory`
- c0208 ..> c0143: `type in inEntityScope`
- c0208 ..> c0143: `type in inProjectScope`
- c0208 ..> c0200: `type in safeCall`
- c0208 ..> c0208: `inEntityScope() calls validId()`
- c0208 ..> c0208: `inProjectScope() calls validId()`
- c0208 ..> c0208: `validEntity() calls validId()`
- c0208 ..> c0208: `validMemory() calls validId()`
- c0208 ..> c0208: `validRelationship() calls validId()`
- c0208 ..> c0254: `clean() calls sanitizeText()`
- c0208 ..> c0254: `safeCall() calls errorMessage()`
- c0208 ..> c0254: `safeCall() calls sanitizeText()`
- c0208 ..> c0287: `validRelationship() calls trim()`
- c0209 --> c0123: `field client`
- c0209 --> c0126: `field knowledge`
- c0209 --> c0210: `field request`
- c0209 --> c0211: `field context`
- c0211 --> c0143: `field scope`
- c0212 --> c0145: `field file`
- c0212 --> c0216: `field content`
- c0212 --> c0217: `field content`
- c0213 --> c0123: `field client`
- c0213 --> c0126: `field knowledge`
- c0213 --> c0211: `field context`
- c0213 --> c0214: `field request`
- c0218 ..> c0109: `type in page`
- c0218 ..> c0113: `type in page`
- c0218 ..> c0116: `type in assertReadEntity`
- c0218 ..> c0116: `type in entityInProject`
- c0218 ..> c0116: `type in hydrateEntities`
- c0218 ..> c0116: `type in inEntityProject`
- c0218 ..> c0120: `type in isEntityType`
- c0218 ..> c0123: `type in assertReadMemory`
- c0218 ..> c0123: `type in createMemory`
- c0218 ..> c0123: `type in executeKnowledgeRead`
- c0218 ..> c0123: `type in executeKnowledgeWrite`
- c0218 ..> c0123: `type in memoryInProject`
- c0218 ..> c0123: `type in resolveWriteProject`
- c0218 ..> c0123: `type in rich`
- c0218 ..> c0126: `type in assertReadEntity`
- c0218 ..> c0126: `type in createCodeArtifact`
- c0218 ..> c0126: `type in createDocument`
- c0218 ..> c0126: `type in createEntity`
- c0218 ..> c0126: `type in entityInProject`
- c0218 ..> c0126: `type in hydrateEntities`
- c0218 ..> c0126: `type in requireReadKnowledge`
- c0218 ..> c0126: `type in rich`
- c0218 ..> c0126: `type in validateAttachments`
- c0218 ..> c0128: `type in assertReadMemory`
- c0218 ..> c0128: `type in inMemoryProject`
- c0218 ..> c0128: `type in memoryInProject`
- c0218 ..> c0128: `type in replacementMemory`
- c0218 ..> c0142: `type in updateProvenance`
- c0218 ..> c0145: `type in fileContent`
- c0218 ..> c0188: `assertReadEntity() calls getEntity()`
- c0218 ..> c0188: `createCodeArtifact() calls createCodeArtifact()`
- c0218 ..> c0188: `createDocument() calls createDocument()`
- c0218 ..> c0188: `createEntity() calls createEntity()`
- c0218 ..> c0188: `createRelationship() calls createRelationship()`
- c0218 ..> c0188: `entityInProject() calls getEntity()`
- c0218 ..> c0188: `hydrateEntities() calls getEntity()`
- c0218 ..> c0188: `linkEntityMemory() calls linkEntityMemory()`
- c0218 ..> c0188: `linkMemories() calls linkMemories()`
- c0218 ..> c0188: `readCodeArtifact() calls getCodeArtifact()`
- c0218 ..> c0188: `readCodeArtifacts() calls listCodeArtifacts()`
- c0218 ..> c0188: `readDocument() calls getDocument()`
- c0218 ..> c0188: `readDocuments() calls listDocuments()`
- c0218 ..> c0188: `readEntities() calls searchEntities()`
- c0218 ..> c0188: `readEntityMemories() calls getEntityMemories()`
- c0218 ..> c0188: `readFile() calls getFile()`
- c0218 ..> c0188: `readFiles() calls listFiles()`
- c0218 ..> c0188: `readRelationships() calls getEntity()`
- c0218 ..> c0188: `readRelationships() calls getRelationships()`
- c0218 ..> c0188: `updateCodeArtifact() calls getCodeArtifact()`
- c0218 ..> c0188: `updateCodeArtifact() calls updateCodeArtifact()`
- c0218 ..> c0188: `updateDocument() calls getDocument()`
- c0218 ..> c0188: `updateDocument() calls updateDocument()`
- c0218 ..> c0188: `updateEntity() calls updateEntity()`
- c0218 ..> c0188: `updateMemory() calls updateMemory()`
- c0218 ..> c0188: `validateAttachments() calls getCodeArtifact()`
- c0218 ..> c0188: `validateAttachments() calls getDocument()`
- c0218 ..> c0188: `validateAttachments() calls getFile()`
- c0218 ..> c0191: `assertReadMemory() calls get()`
- c0218 ..> c0191: `createMemory() calls create()`
- c0218 ..> c0191: `memoryInProject() calls get()`
- c0218 ..> c0191: `readEntityMemories() calls get()`
- c0218 ..> c0191: `readMemories() calls queryMemory()`
- c0218 ..> c0191: `readProjects() calls listProjects()`
- c0218 ..> c0191: `replacementMemory() calls create()`
- c0218 ..> c0191: `replacementMemory() calls get()`
- c0218 ..> c0191: `resolveWriteProject() calls listProjects()`
- c0218 ..> c0191: `supersedeMemory() calls supersede()`
- c0218 ..> c0209: `type in readCodeArtifact`
- c0218 ..> c0209: `type in readCodeArtifacts`
- c0218 ..> c0209: `type in readDocument`
- c0218 ..> c0209: `type in readDocuments`
- c0218 ..> c0209: `type in readEntities`
- c0218 ..> c0209: `type in readEntity`
- c0218 ..> c0209: `type in readEntityMemories`
- c0218 ..> c0209: `type in readFile`
- c0218 ..> c0209: `type in readFiles`
- c0218 ..> c0209: `type in readMemories`
- c0218 ..> c0209: `type in readMemory`
- c0218 ..> c0209: `type in readProjects`
- c0218 ..> c0209: `type in readRelationships`
- c0218 ..> c0209: `type in requestedReadProject`
- c0218 ..> c0209: `type in requireReadKnowledge`
- c0218 ..> c0210: `type in executeKnowledgeRead`
- c0218 ..> c0210: `type in validateKnowledgeReadRequest`
- c0218 ..> c0211: `type in assertReadEntity`
- c0218 ..> c0211: `type in assertReadMemory`
- c0218 ..> c0211: `type in createCodeArtifact`
- c0218 ..> c0211: `type in createDocument`
- c0218 ..> c0211: `type in createEntity`
- c0218 ..> c0211: `type in createMemory`
- c0218 ..> c0211: `type in currentProject`
- c0218 ..> c0211: `type in effectiveCommit`
- c0218 ..> c0211: `type in executeKnowledgeRead`
- c0218 ..> c0211: `type in executeKnowledgeWrite`
- c0218 ..> c0211: `type in provenance`
- c0218 ..> c0211: `type in resolveWriteProject`
- c0218 ..> c0211: `type in updateProvenance`
- c0218 ..> c0212: `type in createCodeArtifact`
- c0218 ..> c0212: `type in createDocument`
- c0218 ..> c0212: `type in createEntity`
- c0218 ..> c0212: `type in createMemory`
- c0218 ..> c0212: `type in createRelationship`
- c0218 ..> c0212: `type in executeKnowledgeRead`
- c0218 ..> c0212: `type in executeKnowledgeWrite`
- c0218 ..> c0212: `type in linkEntityMemory`
- c0218 ..> c0212: `type in linkMemories`
- c0218 ..> c0212: `type in readCodeArtifact`
- c0218 ..> c0212: `type in readCodeArtifacts`
- c0218 ..> c0212: `type in readDocument`
- c0218 ..> c0212: `type in readDocuments`
- c0218 ..> c0212: `type in readEntities`
- c0218 ..> c0212: `type in readEntity`
- c0218 ..> c0212: `type in readEntityMemories`
- c0218 ..> c0212: `type in readFile`
- c0218 ..> c0212: `type in readFiles`
- c0218 ..> c0212: `type in readMemories`
- c0218 ..> c0212: `type in readMemory`
- c0218 ..> c0212: `type in readProjects`
- c0218 ..> c0212: `type in readRelationships`
- c0218 ..> c0212: `type in readResult`
- c0218 ..> c0212: `type in supersedeMemory`
- c0218 ..> c0212: `type in updateCodeArtifact`
- c0218 ..> c0212: `type in updateDocument`
- c0218 ..> c0212: `type in updateEntity`
- c0218 ..> c0212: `type in updateMemory`
- c0218 ..> c0212: `type in writeResult`
- c0218 ..> c0213: `type in createRelationship`
- c0218 ..> c0213: `type in linkEntityMemory`
- c0218 ..> c0213: `type in linkMemories`
- c0218 ..> c0213: `type in replacementMemory`
- c0218 ..> c0213: `type in supersedeMemory`
- c0218 ..> c0213: `type in updateCodeArtifact`
- c0218 ..> c0213: `type in updateDocument`
- c0218 ..> c0213: `type in updateEntity`
- c0218 ..> c0213: `type in updateMemory`
- c0218 ..> c0214: `type in executeKnowledgeWrite`
- c0218 ..> c0214: `type in validateKnowledgeWriteRequest`
- c0218 ..> c0215: `type in resolveWriteProject`
- c0218 ..> c0216: `type in fileContent`
- c0218 ..> c0217: `type in fileContent`
- c0218 ..> c0218: `assertReadEntity() calls currentProject()`
- c0218 ..> c0218: `assertReadEntity() calls inEntityProject()`
- c0218 ..> c0218: `assertReadMemory() calls currentProject()`
- c0218 ..> c0218: `assertReadMemory() calls inMemoryProject()`
- c0218 ..> c0218: `boundedId() calls optionalId()`
- c0218 ..> c0218: `boundedListPage() calls compactWriteValue()`
- c0218 ..> c0218: `boundedListPage() calls json()`
- c0218 ..> c0218: `boundedListPage() calls listPage()`
- c0218 ..> c0218: `commit() calls optionalText()`
- c0218 ..> c0218: `compactObjectEntry() calls compactWriteValue()`
- c0218 ..> c0218: `compactWriteValue() calls compactObjectEntry()`
- c0218 ..> c0218: `compactWriteValue() calls compactString()`
- c0218 ..> c0218: `createCodeArtifact() calls beforeMutation()`
- c0218 ..> c0218: `createCodeArtifact() calls provenance()`
- c0218 ..> c0218: `createCodeArtifact() calls writeResult()`
- c0218 ..> c0218: `createDocument() calls beforeMutation()`
- c0218 ..> c0218: `createDocument() calls provenance()`
- c0218 ..> c0218: `createDocument() calls writeResult()`
- c0218 ..> c0218: `createEntity() calls beforeMutation()`
- c0218 ..> c0218: `createEntity() calls provenance()`
- c0218 ..> c0218: `createEntity() calls writeResult()`
- c0218 ..> c0218: `createMemory() calls beforeMutation()`
- c0218 ..> c0218: `createMemory() calls provenance()`
- c0218 ..> c0218: `createMemory() calls rich()`
- c0218 ..> c0218: `createMemory() calls validateAttachments()`
- c0218 ..> c0218: `createMemory() calls writeResult()`
- c0218 ..> c0218: `createRelationship() calls beforeMutation()`
- c0218 ..> c0218: `createRelationship() calls entityInProject()`
- c0218 ..> c0218: `createRelationship() calls provenance()`
- c0218 ..> c0218: `createRelationship() calls writeResult()`
- c0218 ..> c0218: `executeKnowledgeRead() calls currentProject()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readCodeArtifact()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readCodeArtifacts()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readDocument()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readDocuments()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readEntities()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readEntity()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readEntityMemories()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readFile()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readFiles()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readMemories()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readMemory()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readProjects()`
- c0218 ..> c0218: `executeKnowledgeRead() calls readRelationships()`
- c0218 ..> c0218: `executeKnowledgeRead() calls validateKnowledgeReadRequest()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls createCodeArtifact()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls createDocument()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls createEntity()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls createMemory()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls createRelationship()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls effectiveCommit()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls linkEntityMemory()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls linkMemories()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls rejectSensitiveInput()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls resolveWriteProject()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls rich()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls supersedeMemory()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls updateCodeArtifact()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls updateDocument()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls updateEntity()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls updateMemory()`
- c0218 ..> c0218: `executeKnowledgeWrite() calls validateKnowledgeWriteRequest()`
- c0218 ..> c0218: `fileContent() calls json()`
- c0218 ..> c0218: `linkEntityMemory() calls beforeMutation()`
- c0218 ..> c0218: `linkEntityMemory() calls entityInProject()`
- c0218 ..> c0218: `linkEntityMemory() calls memoryInProject()`
- c0218 ..> c0218: `linkEntityMemory() calls writeResult()`
- c0218 ..> c0218: `linkMemories() calls beforeMutation()`
- c0218 ..> c0218: `linkMemories() calls memoryInProject()`
- c0218 ..> c0218: `linkMemories() calls writeResult()`
- c0218 ..> c0218: `need() calls requiredText()`
- c0218 ..> c0218: `optionalId() calls requiredId()`
- c0218 ..> c0218: `optionalIds() calls requiredIds()`
- c0218 ..> c0218: `optionalStrings() calls requiredStrings()`
- c0218 ..> c0218: `optionalText() calls requiredText()`
- c0218 ..> c0218: `provenance() calls effectiveCommit()`
- c0218 ..> c0218: `readCodeArtifact() calls page()`
- c0218 ..> c0218: `readCodeArtifact() calls readResult()`
- c0218 ..> c0218: `readCodeArtifact() calls requireReadKnowledge()`
- c0218 ..> c0218: `readCodeArtifacts() calls boundedListPage()`
- c0218 ..> c0218: `readCodeArtifacts() calls readResult()`
- c0218 ..> c0218: `readCodeArtifacts() calls requestedReadProject()`
- c0218 ..> c0218: `readCodeArtifacts() calls requireReadKnowledge()`
- c0218 ..> c0218: `readDocument() calls page()`
- c0218 ..> c0218: `readDocument() calls readResult()`
- c0218 ..> c0218: `readDocument() calls requireReadKnowledge()`
- c0218 ..> c0218: `readDocuments() calls boundedListPage()`
- c0218 ..> c0218: `readDocuments() calls readResult()`
- c0218 ..> c0218: `readDocuments() calls requestedReadProject()`
- c0218 ..> c0218: `readDocuments() calls requireReadKnowledge()`
- c0218 ..> c0218: `readEntities() calls boundedListPage()`
- c0218 ..> c0218: `readEntities() calls hydrateEntities()`
- c0218 ..> c0218: `readEntities() calls inEntityProject()`
- c0218 ..> c0218: `readEntities() calls readResult()`
- c0218 ..> c0218: `readEntities() calls requestedReadProject()`
- c0218 ..> c0218: `readEntities() calls requireReadKnowledge()`
- c0218 ..> c0218: `readEntity() calls assertReadEntity()`
- c0218 ..> c0218: `readEntity() calls readResult()`
- c0218 ..> c0218: `readEntity() calls requireReadKnowledge()`
- c0218 ..> c0218: `readEntityMemories() calls assertReadEntity()`
- c0218 ..> c0218: `readEntityMemories() calls compactWriteValue()`
- c0218 ..> c0218: `readEntityMemories() calls inMemoryProject()`
- c0218 ..> c0218: `readEntityMemories() calls listPage()`
- c0218 ..> c0218: `readEntityMemories() calls readResult()`
- c0218 ..> c0218: `readEntityMemories() calls requireReadKnowledge()`
- c0218 ..> c0218: `readFile() calls fileContent()`
- c0218 ..> c0218: `readFile() calls requireReadKnowledge()`
- c0218 ..> c0218: `readFiles() calls boundedListPage()`
- c0218 ..> c0218: `readFiles() calls readResult()`
- c0218 ..> c0218: `readFiles() calls requestedReadProject()`
- c0218 ..> c0218: `readFiles() calls requireReadKnowledge()`
- c0218 ..> c0218: `readMemories() calls inMemoryProject()`
- c0218 ..> c0218: `readMemories() calls readResult()`
- c0218 ..> c0218: `readMemories() calls requestedReadProject()`
- c0218 ..> c0218: `readMemory() calls assertReadMemory()`
- c0218 ..> c0218: `readMemory() calls readResult()`
- c0218 ..> c0218: `readProjects() calls boundedListPage()`
- c0218 ..> c0218: `readProjects() calls readResult()`
- c0218 ..> c0218: `readRelationships() calls assertReadEntity()`
- c0218 ..> c0218: `readRelationships() calls inEntityProject()`
- c0218 ..> c0218: `readRelationships() calls listPage()`
- c0218 ..> c0218: `readRelationships() calls readResult()`
- c0218 ..> c0218: `readRelationships() calls requireReadKnowledge()`
- c0218 ..> c0218: `readResult() calls json()`
- c0218 ..> c0218: `rejectSensitiveInput() calls containsSensitiveData()`
- c0218 ..> c0218: `replacementMemory() calls beforeMutation()`
- c0218 ..> c0218: `replacementMemory() calls memoryInProject()`
- c0218 ..> c0218: `replacementMemory() calls provenance()`
- c0218 ..> c0218: `replacementMemory() calls validateAttachments()`
- c0218 ..> c0218: `requestedReadProject() calls currentProject()`
- c0218 ..> c0218: `requiredIds() calls requiredId()`
- c0218 ..> c0218: `requiredStrings() calls requiredText()`
- c0218 ..> c0218: `resolveWriteProject() calls currentProject()`
- c0218 ..> c0218: `supersedeMemory() calls beforeMutation()`
- c0218 ..> c0218: `supersedeMemory() calls memoryInProject()`
- c0218 ..> c0218: `supersedeMemory() calls replacementMemory()`
- c0218 ..> c0218: `supersedeMemory() calls writeResult()`
- c0218 ..> c0218: `updateCodeArtifact() calls beforeMutation()`
- c0218 ..> c0218: `updateCodeArtifact() calls updateProvenance()`
- c0218 ..> c0218: `updateCodeArtifact() calls writeResult()`
- c0218 ..> c0218: `updateDocument() calls beforeMutation()`
- c0218 ..> c0218: `updateDocument() calls updateProvenance()`
- c0218 ..> c0218: `updateDocument() calls writeResult()`
- c0218 ..> c0218: `updateEntity() calls beforeMutation()`
- c0218 ..> c0218: `updateEntity() calls entityInProject()`
- c0218 ..> c0218: `updateEntity() calls updateProvenance()`
- c0218 ..> c0218: `updateEntity() calls writeResult()`
- c0218 ..> c0218: `updateMemory() calls beforeMutation()`
- c0218 ..> c0218: `updateMemory() calls memoryInProject()`
- c0218 ..> c0218: `updateMemory() calls updateProvenance()`
- c0218 ..> c0218: `updateMemory() calls validateAttachments()`
- c0218 ..> c0218: `updateMemory() calls writeResult()`
- c0218 ..> c0218: `updateProvenance() calls effectiveCommit()`
- c0218 ..> c0218: `validateEntityFields() calls isEntityType()`
- c0218 ..> c0218: `validateEntityFields() calls optionalText()`
- c0218 ..> c0218: `validateKnowledgeReadRequest() calls checkOperation()`
- c0218 ..> c0218: `validateKnowledgeReadRequest() calls record()`
- c0218 ..> c0218: `validateKnowledgeReadRequest() calls validateReadPagination()`
- c0218 ..> c0218: `validateKnowledgeReadRequest() calls validateReadSearch()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls checkOperation()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls commit()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls need()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls optionalId()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls optionalIds()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls optionalImportance()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls optionalStrings()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls optionalText()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls record()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls requiredId()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls requiredIds()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls requiredStrings()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls requiredText()`
- c0218 ..> c0218: `validateKnowledgeWriteRequest() calls validateEntityFields()`
- c0218 ..> c0218: `validateReadPagination() calls boundedId()`
- c0218 ..> c0218: `writeResult() calls compactWriteValue()`
- c0218 ..> c0218: `writeResult() calls json()`
- c0218 ..> c0240: `replacementMemory() calls replacementMemoryContext()`
- c0218 ..> c0254: `containsSensitiveData() calls hasSensitiveData()`
- c0218 ..> c0287: `requiredText() calls trim()`
- c0218 ..> c0287: `resolveWriteProject() calls trim()`
- c0220 --> c0110: `field input`
- c0221 --> c0114: `field input`
- c0223 --> c0117: `field input`
- c0225 --> c0119: `field input`
- c0228 --> c0220: `field codeArtifacts`
- c0228 --> c0221: `field documents`
- c0228 --> c0222: `field entityMemoryLinks`
- c0228 --> c0223: `field entities`
- c0228 --> c0225: `field relationships`
- c0231 --> c0229: `field codeArtifacts`
- c0231 --> c0229: `field documents`
- c0231 --> c0229: `field entities`
- c0231 --> c0229: `field relationships`
- c0232 ..> c0109: `type in writeCodeArtifact`
- c0232 ..> c0113: `type in writeDocument`
- c0232 ..> c0116: `type in writeEntity`
- c0232 ..> c0118: `type in writeRelationship`
- c0232 ..> c0128: `type in attachmentIds`
- c0232 ..> c0128: `type in attachmentMemory`
- c0232 ..> c0128: `type in attachmentsDiffer`
- c0232 ..> c0147: `recordCreateFailure() calls rejectedHttpError()`
- c0232 ..> c0147: `writeConnection() calls rejectedHttpError()`
- c0232 ..> c0188: `writeAttachments() calls updateMemory()`
- c0232 ..> c0188: `writeCodeArtifact() calls createCodeArtifact()`
- c0232 ..> c0188: `writeCodeArtifact() calls getCodeArtifact()`
- c0232 ..> c0188: `writeDocument() calls createDocument()`
- c0232 ..> c0188: `writeDocument() calls getDocument()`
- c0232 ..> c0188: `writeEntity() calls createEntity()`
- c0232 ..> c0188: `writeEntity() calls getEntity()`
- c0232 ..> c0188: `writeEntityMemoryLink() calls linkEntityMemory()`
- c0232 ..> c0188: `writeLinkedMemory() calls linkMemories()`
- c0232 ..> c0188: `writeRelationship() calls createRelationship()`
- c0232 ..> c0191: `createOnce() calls create()`
- c0232 ..> c0203: `attachmentMemory() calls readMemory()`
- c0232 ..> c0219: `type in attachmentIds`
- c0232 ..> c0219: `type in attachmentPatch`
- c0232 ..> c0219: `type in attachmentsDiffer`
- c0232 ..> c0219: `type in requestedAttachmentIds`
- c0232 ..> c0220: `type in writeCodeArtifact`
- c0232 ..> c0221: `type in writeDocument`
- c0232 ..> c0222: `type in writeEntityMemoryLink`
- c0232 ..> c0223: `type in writeEntity`
- c0232 --> c0224: `field readMemory`
- c0232 ..> c0224: `type in constructor`
- c0232 ..> c0225: `type in writeRelationship`
- c0232 ..> c0226: `type in execute`
- c0232 ..> c0227: `type in createOnce`
- c0232 ..> c0227: `type in execute`
- c0232 ..> c0227: `type in writeAttachments`
- c0232 ..> c0227: `type in writeCodeArtifact`
- c0232 ..> c0227: `type in writeCodeArtifacts`
- c0232 ..> c0227: `type in writeConnection`
- c0232 ..> c0227: `type in writeDocument`
- c0232 ..> c0227: `type in writeDocuments`
- c0232 ..> c0227: `type in writeEntities`
- c0232 ..> c0227: `type in writeEntity`
- c0232 ..> c0227: `type in writeEntityMemoryLink`
- c0232 ..> c0227: `type in writeEntityMemoryLinks`
- c0232 ..> c0227: `type in writeLinkedMemories`
- c0232 ..> c0227: `type in writeLinkedMemory`
- c0232 ..> c0227: `type in writeRelationship`
- c0232 ..> c0227: `type in writeRelationships`
- c0232 ..> c0228: `type in attachmentMemory`
- c0232 ..> c0228: `type in createOnce`
- c0232 ..> c0228: `type in execute`
- c0232 ..> c0228: `type in requestedAttachmentIds`
- c0232 ..> c0228: `type in writeAttachments`
- c0232 ..> c0228: `type in writeCodeArtifact`
- c0232 ..> c0228: `type in writeCodeArtifacts`
- c0232 ..> c0228: `type in writeConnection`
- c0232 ..> c0228: `type in writeDocument`
- c0232 ..> c0228: `type in writeDocuments`
- c0232 ..> c0228: `type in writeEntities`
- c0232 ..> c0228: `type in writeEntity`
- c0232 ..> c0228: `type in writeEntityMemoryLink`
- c0232 ..> c0228: `type in writeEntityMemoryLinks`
- c0232 ..> c0228: `type in writeLinkedMemories`
- c0232 ..> c0228: `type in writeLinkedMemory`
- c0232 ..> c0228: `type in writeRelationship`
- c0232 ..> c0228: `type in writeRelationships`
- c0232 ..> c0230: `type in createOnce`
- c0232 ..> c0230: `type in recordCreateFailure`
- c0232 ..> c0230: `type in writeAttachments`
- c0232 ..> c0230: `type in writeCodeArtifact`
- c0232 ..> c0230: `type in writeCodeArtifacts`
- c0232 ..> c0230: `type in writeConnection`
- c0232 ..> c0230: `type in writeDocument`
- c0232 ..> c0230: `type in writeDocuments`
- c0232 ..> c0230: `type in writeEntities`
- c0232 ..> c0230: `type in writeEntity`
- c0232 ..> c0230: `type in writeEntityMemoryLink`
- c0232 ..> c0230: `type in writeEntityMemoryLinks`
- c0232 ..> c0230: `type in writeLinkedMemories`
- c0232 ..> c0230: `type in writeLinkedMemory`
- c0232 ..> c0230: `type in writeRelationship`
- c0232 ..> c0230: `type in writeRelationships`
- c0232 ..> c0231: `type in createOnce`
- c0232 ..> c0231: `type in execute`
- c0232 ..> c0231: `type in recordCreateFailure`
- c0232 ..> c0231: `type in requestedAttachmentIds`
- c0232 ..> c0231: `type in writeAttachments`
- c0232 ..> c0231: `type in writeCodeArtifact`
- c0232 ..> c0231: `type in writeCodeArtifacts`
- c0232 ..> c0231: `type in writeConnection`
- c0232 ..> c0231: `type in writeDocument`
- c0232 ..> c0231: `type in writeDocuments`
- c0232 ..> c0231: `type in writeEntities`
- c0232 ..> c0231: `type in writeEntity`
- c0232 ..> c0231: `type in writeEntityMemoryLink`
- c0232 ..> c0231: `type in writeEntityMemoryLinks`
- c0232 ..> c0231: `type in writeLinkedMemories`
- c0232 ..> c0231: `type in writeLinkedMemory`
- c0232 ..> c0231: `type in writeRelationship`
- c0232 ..> c0231: `type in writeRelationships`
- c0232 ..> c0232: `createOnce() calls recordCreateFailure()`
- c0232 ..> c0232: `execute() calls writeAttachments()`
- c0232 ..> c0232: `execute() calls writeCodeArtifacts()`
- c0232 ..> c0232: `execute() calls writeDocuments()`
- c0232 ..> c0232: `execute() calls writeEntities()`
- c0232 ..> c0232: `execute() calls writeEntityMemoryLinks()`
- c0232 ..> c0232: `execute() calls writeLinkedMemories()`
- c0232 ..> c0232: `execute() calls writeRelationships()`
- c0232 ..> c0232: `writeAttachments() calls attachmentIds()`
- c0232 ..> c0232: `writeAttachments() calls attachmentMemory()`
- c0232 ..> c0232: `writeAttachments() calls attachmentPatch()`
- c0232 ..> c0232: `writeAttachments() calls attachmentsDiffer()`
- c0232 ..> c0232: `writeAttachments() calls requestedAttachmentIds()`
- c0232 ..> c0232: `writeAttachments() calls writeConnection()`
- c0232 ..> c0232: `writeCodeArtifact() calls createOnce()`
- c0232 ..> c0232: `writeCodeArtifacts() calls writeCodeArtifact()`
- c0232 ..> c0232: `writeConnection() calls execute()`
- c0232 ..> c0232: `writeDocument() calls createOnce()`
- c0232 ..> c0232: `writeDocuments() calls writeDocument()`
- c0232 ..> c0232: `writeEntities() calls writeEntity()`
- c0232 ..> c0232: `writeEntity() calls createOnce()`
- c0232 ..> c0232: `writeEntityMemoryLink() calls writeConnection()`
- c0232 ..> c0232: `writeEntityMemoryLinks() calls writeEntityMemoryLink()`
- c0232 ..> c0232: `writeLinkedMemories() calls writeLinkedMemory()`
- c0232 ..> c0232: `writeLinkedMemory() calls writeConnection()`
- c0232 ..> c0232: `writeRelationship() calls createOnce()`
- c0232 ..> c0232: `writeRelationships() calls writeRelationship()`
- c0232 ..> c0233: `type in writeCodeArtifact`
- c0232 ..> c0233: `type in writeDocument`
- c0232 ..> c0233: `type in writeEntity`
- c0232 ..> c0233: `type in writeRelationship`
- c0232 --> c0234: `field client`
- c0232 ..> c0234: `type in constructor`
- c0232 ..> c0235: `attachmentIds() calls uniqueIds()`
- c0232 ..> c0235: `attachmentsDiffer() calls sameIds()`
- c0232 ..> c0235: `createOnce() calls positiveId()`
- c0232 ..> c0235: `execute() calls copyState()`
- c0232 ..> c0235: `execute() calls instructionId()`
- c0232 ..> c0235: `execute() calls normalizedState()`
- c0232 ..> c0235: `requestedAttachmentIds() calls selectedIds()`
- c0232 ..> c0235: `requestedAttachmentIds() calls uniqueIds()`
- c0232 ..> c0235: `writeCodeArtifacts() calls positiveId()`
- c0232 ..> c0235: `writeCodeArtifacts() calls resourceSlots()`
- c0232 ..> c0235: `writeCodeArtifacts() calls stateId()`
- c0232 ..> c0235: `writeCodeArtifacts() calls stateWithNumber()`
- c0232 ..> c0235: `writeDocuments() calls positiveId()`
- c0232 ..> c0235: `writeDocuments() calls resourceSlots()`
- c0232 ..> c0235: `writeDocuments() calls stateId()`
- c0232 ..> c0235: `writeDocuments() calls stateWithNumber()`
- c0232 ..> c0235: `writeEntities() calls positiveId()`
- c0232 ..> c0235: `writeEntities() calls resourceSlots()`
- c0232 ..> c0235: `writeEntities() calls stateId()`
- c0232 ..> c0235: `writeEntities() calls stateWithNumber()`
- c0232 ..> c0235: `writeEntityMemoryLink() calls hasValue()`
- c0232 ..> c0235: `writeEntityMemoryLink() calls stateId()`
- c0232 ..> c0235: `writeLinkedMemory() calls hasValue()`
- c0232 ..> c0235: `writeRelationship() calls stateId()`
- c0232 ..> c0235: `writeRelationships() calls positiveId()`
- c0232 ..> c0235: `writeRelationships() calls resourceSlots()`
- c0232 ..> c0235: `writeRelationships() calls stateId()`
- c0232 ..> c0235: `writeRelationships() calls stateWithNumber()`
- c0232 ..> c0254: `createOnce() calls errorMessage()`
- c0232 ..> c0254: `writeConnection() calls errorMessage()`
- c0232 ..> c0300: `createOnce() calls inspect()`
- c0232 ..> c0300: `writeConnection() calls inspect()`
- c0235 ..> c0004: `resourceSlots() calls set()`
- c0235 ..> c0191: `resourceSlots() calls get()`
- c0235 ..> c0228: `type in instructionId`
- c0235 ..> c0229: `type in receipts`
- c0235 ..> c0229: `type in selectedIds`
- c0235 ..> c0229: `type in stateId`
- c0235 ..> c0229: `type in stateWithNumber`
- c0235 ..> c0231: `type in copyState`
- c0235 ..> c0231: `type in normalizedState`
- c0235 ..> c0233: `type in resourceSlots`
- c0235 ..> c0235: `normalizedState() calls receipts()`
- c0235 ..> c0235: `receipts() calls positiveId()`
- c0235 ..> c0235: `selectedIds() calls positiveId()`
- c0235 ..> c0235: `selectedIds() calls resourceSlots()`
- c0235 ..> c0235: `selectedIds() calls stateId()`
- c0235 ..> c0235: `stateWithNumber() calls positiveId()`
- c0238 ..> c0083: `enqueue() calls enqueue()`
- c0238 ..> c0083: `flush() calls resolve()`
- c0238 ..|> c0236: `implements`
- c0238 --> c0237: `field level`
- c0238 --> c0237: `field options`
- c0238 ..> c0237: `type in constructor`
- c0238 ..> c0237: `type in setLevel`
- c0238 ..> c0238: `close() calls flush()`
- c0238 ..> c0238: `emit() calls enqueue()`
- c0238 ..> c0238: `emit() calls warn()`
- c0238 ..> c0238: `encode() calls fitLine()`
- c0238 ..> c0238: `encode() calls traceLines()`
- c0238 ..> c0238: `enqueue() calls encode()`
- c0238 ..> c0238: `enqueue() calls warn()`
- c0238 ..> c0238: `enqueue() calls write()`
- c0238 ..> c0238: `flush() calls warn()`
- c0238 ..> c0238: `traceLines() calls traceFileCount()`
- c0238 ..> c0238: `write() calls rotate()`
- c0238 ..> c0238: `write() calls traceFileCount()`
- c0238 ..> c0239: `constructor() calls limit()`
- c0238 ..> c0239: `enqueue() calls correlation()`
- c0238 ..> c0239: `enqueue() calls excludeCredentials()`
- c0238 ..> c0239: `fitLine() calls correlation()`
- c0238 ..> c0239: `traceLines() calls correlation()`
- c0238 ..> c0239: `write() calls pruneDirectory()`
- c0238 ..> c0254: `enqueue() calls sanitizeValue()`
- c0239 ..> c0024: `pruneDirectory() calls current()`
- c0239 ..> c0239: `pruneDirectory() calls listLogFiles()`
- c0239 ..> c0239: `pruneDirectory() calls processExited()`
- c0240 ..> c0130: `type in replacementMemoryInput`
- c0240 ..> c0240: `replacementMemoryInput() calls replacementMemoryContext()`
- c0240 ..> c0254: `storedMemoryContext() calls sanitizeText()`
- c0243 --> c0245: `field complete`
- c0244 --> c0241: `field compactedHistory`
- c0244 ..> c0241: `type in constructor`
- c0244 ..> c0241: `type in getCompactedHistory`
- c0244 ..> c0241: `type in prepare`
- c0244 ..> c0241: `type in prepareCapture`
- c0244 ..> c0241: `type in prepareContext`
- c0244 ..> c0244: `prepare() calls prepareContext()`
- c0244 ..> c0244: `prepareCapture() calls outputAllowance()`
- c0244 ..> c0244: `prepareCapture() calls prepareContext()`
- c0244 ..> c0244: `prepareContext() calls applyCondensedSummary()`
- c0244 ..> c0244: `prepareContext() calls applySummary()`
- c0244 ..> c0244: `prepareContext() calls getCompactedHistory()`
- c0244 ..> c0244: `prepareContext() calls outputAllowance()`
- c0244 ..> c0245: `type in prepare`
- c0244 ..> c0245: `type in prepareCapture`
- c0244 ..> c0245: `type in prepareContext`
- c0244 ..> c0246: `applyCondensedSummary() calls compactedSummaryMessage()`
- c0244 ..> c0246: `applyCondensedSummary() calls contextTokens()`
- c0244 ..> c0246: `applyCondensedSummary() calls summaryBudget()`
- c0244 ..> c0246: `applyCondensedSummary() calls textTokens()`
- c0244 ..> c0246: `applySummary() calls compactedSummaryMessage()`
- c0244 ..> c0246: `applySummary() calls contextTokens()`
- c0244 ..> c0246: `constructor() calls compactionSettings()`
- c0244 ..> c0246: `constructor() calls privateContextWindow()`
- c0244 ..> c0246: `outputAllowance() calls resolvedOutputAllowance()`
- c0244 ..> c0246: `prepareContext() calls assertImageSupport()`
- c0244 ..> c0246: `prepareContext() calls condenseMemorySummary()`
- c0244 ..> c0246: `prepareContext() calls contextTokens()`
- c0244 ..> c0246: `prepareContext() calls outputCeiling()`
- c0244 ..> c0246: `prepareContext() calls recentCutIndex()`
- c0244 ..> c0246: `prepareContext() calls shouldCondenseSummary()`
- c0244 ..> c0246: `prepareContext() calls summarizeMemoryHistory()`
- c0244 ..> c0287: `applyCondensedSummary() calls trim()`
- c0244 ..> c0287: `applySummary() calls trim()`
- c0246 ..> c0083: `compactedSummaryMessage() calls now()`
- c0246 ..> c0083: `condenseMemorySummary() calls now()`
- c0246 ..> c0083: `summarizeMemoryHistory() calls now()`
- c0246 ..> c0133: `type in evidencePageContent`
- c0246 ..> c0242: `assertFits() constructs ContextWindowError`
- c0246 ..> c0242: `smallerSummaryBatch() constructs ContextWindowError`
- c0246 ..> c0243: `type in condenseMemorySummary`
- c0246 ..> c0243: `type in summarizeMemoryHistory`
- c0246 ..> c0246: `assertFits() calls contextTokens()`
- c0246 ..> c0246: `condenseMemorySummary() calls assertFits()`
- c0246 ..> c0246: `condenseMemorySummary() calls compactionSettings()`
- c0246 ..> c0246: `condenseMemorySummary() calls privateContextWindow()`
- c0246 ..> c0246: `condenseMemorySummary() calls summaryBudget()`
- c0246 ..> c0246: `contextTokens() calls textTokens()`
- c0246 ..> c0246: `evidenceMessage() calls modelEvidence()`
- c0246 ..> c0246: `evidencePageContent() calls evidenceMessage()`
- c0246 ..> c0246: `modelEvidence() calls objectRecord()`
- c0246 ..> c0246: `outputCeiling() calls validatePositiveSafeInteger()`
- c0246 ..> c0246: `privateContextWindow() calls validatePositiveSafeInteger()`
- c0246 ..> c0246: `recentCutIndex() calls entriesFor()`
- c0246 ..> c0246: `resolvedOutputAllowance() calls assertFits()`
- c0246 ..> c0246: `resolvedOutputAllowance() calls contextTokens()`
- c0246 ..> c0246: `resolvedOutputAllowance() calls outputCeiling()`
- c0246 ..> c0246: `shouldCondenseSummary() calls summaryBudget()`
- c0246 ..> c0246: `shouldCondenseSummary() calls textTokens()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls assertFits()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls assertImageSupport()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls compactionSettings()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls outputCeiling()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls privateContextWindow()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls smallerSummaryBatch()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls summaryBudget()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls summaryEvidence()`
- c0246 ..> c0246: `summarizeMemoryHistory() calls summaryFocusInstructions()`
- c0246 ..> c0246: `summaryBudget() calls summaryReplyAllowance()`
- c0246 ..> c0246: `summaryEvidence() calls evidenceMessage()`
- c0246 ..> c0246: `summaryReplyAllowance() calls outputCeiling()`
- c0246 ..> c0250: `condenseMemorySummary() calls complete()`
- c0246 ..> c0250: `summarizeMemoryHistory() calls complete()`
- c0246 ..> c0254: `compactedSummaryMessage() calls sanitizeText()`
- c0246 ..> c0254: `condenseMemorySummary() calls sanitizeText()`
- c0246 ..> c0254: `evidenceMessage() calls sanitizeValue()`
- c0246 ..> c0254: `summarizeMemoryHistory() calls sanitizeText()`
- c0248 --> c0249: `field modelRegistry`
- c0250 ..> c0083: `complete() calls now()`
- c0250 ..> c0083: `completeAttempt() calls now()`
- c0250 ..> c0083: `completeRequest() calls now()`
- c0250 ..> c0083: `completeWithSubmission() calls now()`
- c0250 ..> c0083: `executeRead() calls now()`
- c0250 ..> c0083: `prepareCapture() calls now()`
- c0250 ..> c0093: `completeWithSubmission() calls mapConcurrent()`
- c0250 --> c0098: `field selection`
- c0250 ..> c0098: `type in constructor`
- c0250 ..> c0105: `completeRequest() calls isRecallConcurrency()`
- c0250 ..|> c0131: `implements`
- c0250 ..> c0135: `type in executeRead`
- c0250 ..> c0136: `type in complete`
- c0250 ..> c0136: `type in completeAttempt`
- c0250 ..> c0136: `type in completeRequest`
- c0250 ..> c0136: `type in completeWithSubmission`
- c0250 ..> c0136: `type in emit`
- c0250 ..> c0136: `type in executeRead`
- c0250 ..> c0136: `type in prepareCapture`
- c0250 ..> c0137: `completeWithSubmission() constructs ModelSubmissionError`
- c0250 ..> c0138: `type in validateSubmission`
- c0250 ..> c0232: `executeRead() calls execute()`
- c0250 --> c0236: `field logger`
- c0250 ..> c0238: `complete() calls emit()`
- c0250 ..> c0238: `completeAttempt() calls emit()`
- c0250 ..> c0238: `completeRequest() calls emit()`
- c0250 ..> c0238: `emit() calls emit()`
- c0250 ..> c0238: `executeRead() calls emit()`
- c0250 ..> c0238: `prepareCapture() calls emit()`
- c0250 ..> c0244: `completeRequest() calls prepareCapture()`
- c0250 ..> c0244: `completeRequest() constructs MemoryTaskContext`
- c0250 ..> c0244: `completeWithSubmission() calls prepare()`
- c0250 ..> c0246: `completeRequest() calls compactedSummaryMessage()`
- c0250 ..> c0246: `completeRequest() calls evidenceMessage()`
- c0250 ..> c0246: `executeRead() calls evidencePageContent()`
- c0250 --> c0247: `field transformHeaders`
- c0250 --> c0249: `field registry`
- c0250 ..> c0249: `type in constructor`
- c0250 ..> c0250: `complete() calls completeRequest()`
- c0250 ..> c0250: `completeAttempt() calls complete()`
- c0250 ..> c0250: `completeRequest() calls completeWithSubmission()`
- c0250 ..> c0250: `completeWithSubmission() calls completeAttempt()`
- c0250 ..> c0250: `completeWithSubmission() calls executeRead()`
- c0250 ..> c0250: `completeWithSubmission() calls validateSubmission()`
- c0250 ..> c0250: `prepareCapture() calls completeRequest()`
- c0250 ..> c0251: `type in constructor`
- c0250 ..> c0252: `type in completeAttempt`
- c0250 ..> c0252: `type in completeWithSubmission`
- c0250 ..> c0252: `type in executeRead`
- c0250 ..> c0253: `complete() calls rejectionText()`
- c0250 ..> c0253: `completeAttempt() calls rejectionText()`
- c0250 ..> c0253: `completeRequest() calls modelLabel()`
- c0250 ..> c0253: `completeRequest() calls requestDeadline()`
- c0250 ..> c0253: `completeRequest() calls requestOptions()`
- c0250 ..> c0253: `completeRequest() calls requestTimeout()`
- c0250 ..> c0253: `completeRequest() calls serializeInput()`
- c0250 ..> c0253: `completeRequest() calls submissionTool()`
- c0250 ..> c0253: `completeRequest() calls throwRequestFailure()`
- c0250 ..> c0253: `completeWithSubmission() calls appendCallCountCorrection()`
- c0250 ..> c0253: `completeWithSubmission() calls ensureCompletionFinished()`
- c0250 ..> c0253: `completeWithSubmission() calls errorToolResult()`
- c0250 ..> c0253: `completeWithSubmission() calls rejectionText()`
- c0250 ..> c0253: `completeWithSubmission() calls sanitizedAssistantForHistory()`
- c0250 ..> c0253: `completeWithSubmission() calls serializeInput()`
- c0250 ..> c0253: `completeWithSubmission() calls submissionTool()`
- c0250 ..> c0253: `completeWithSubmission() calls toolCalls()`
- c0250 ..> c0253: `constructor() calls modelLabel()`
- c0250 ..> c0253: `executeRead() calls errorToolResult()`
- c0250 ..> c0253: `executeRead() calls rejectionText()`
- c0250 ..> c0253: `executeRead() calls serializeInput()`
- c0250 ..> c0253: `executeRead() calls submissionTool()`
- c0250 ..> c0253: `executeRead() calls textBlock()`
- c0250 ..> c0253: `prepareCapture() calls rejectionText()`
- c0250 ..> c0254: `completeRequest() calls sanitizeText()`
- c0250 ..> c0254: `emit() calls sanitizeValue()`
- c0251 --> c0236: `field logger`
- c0251 --> c0247: `field transformHeaders`
- c0253 ..> c0083: `appendCallCountCorrection() calls now()`
- c0253 ..> c0083: `errorToolResult() calls now()`
- c0253 ..> c0098: `type in modelLabel`
- c0253 ..> c0098: `type in modelSelectionFromModel`
- c0253 ..> c0098: `type in resolveMemoryModel`
- c0253 ..> c0135: `type in submissionTool`
- c0253 ..> c0136: `type in ensureCompletionFinished`
- c0253 ..> c0136: `type in requestDeadline`
- c0253 ..> c0136: `type in requestTimeout`
- c0253 ..> c0136: `type in throwRequestFailure`
- c0253 ..> c0138: `type in submissionTool`
- c0253 ..> c0247: `type in requestOptions`
- c0253 ..> c0248: `type in availableMemoryModels`
- c0253 ..> c0249: `type in resolveMemoryModel`
- c0253 ..> c0250: `requestOptions() calls transformHeaders()`
- c0253 ..> c0250: `resolveMemoryModel() constructs PiMemoryModel`
- c0253 ..> c0250: `type in resolveMemoryModel`
- c0253 ..> c0251: `type in resolveMemoryModel`
- c0253 ..> c0252: `type in requestDeadline`
- c0253 ..> c0253: `appendCallCountCorrection() calls errorToolResult()`
- c0253 ..> c0253: `appendCallCountCorrection() calls rejectionText()`
- c0253 ..> c0253: `appendCallCountCorrection() calls sanitizedAssistantForHistory()`
- c0253 ..> c0253: `errorToolResult() calls textBlock()`
- c0253 ..> c0253: `openCodeSessionHeaders() calls isOpenCodeModel()`
- c0253 ..> c0253: `requestOptions() calls openCodeSessionHeaders()`
- c0253 ..> c0253: `sanitizedAssistantForHistory() calls textBlock()`
- c0253 ..> c0254: `appendCallCountCorrection() calls sanitizeText()`
- c0253 ..> c0254: `ensureCompletionFinished() calls sanitizeText()`
- c0253 ..> c0254: `rejectionText() calls errorMessage()`
- c0253 ..> c0254: `sanitizedAssistantForHistory() calls sanitizeText()`
- c0253 ..> c0254: `sanitizedAssistantForHistory() calls sanitizeValue()`
- c0253 ..> c0254: `serializeInput() calls sanitizeText()`
- c0253 ..> c0254: `serializeInput() calls sanitizeValue()`
- c0253 ..> c0254: `throwRequestFailure() calls sanitizeText()`
- c0254 ..> c0254: `errorMessage() calls diagnosticMessage()`
- c0254 ..> c0254: `errorMessage() calls sanitizeText()`
- c0254 ..> c0254: `hasSensitiveData() calls sanitizeText()`
- c0254 ..> c0254: `sanitizeValue() calls sanitizeText()`
- c0254 ..> c0300: `diagnosticMessage() calls inspect()`
- c0257 ..> c0123: `type in initialiseProject`
- c0257 ..> c0123: `type in initialiseProjectForAgent`
- c0257 ..> c0123: `type in promptExistingProject`
- c0257 ..> c0140: `type in existingMapping`
- c0257 ..> c0140: `type in initialiseProject`
- c0257 ..> c0140: `type in initialiseProjectForAgent`
- c0257 ..> c0140: `type in promptExistingProject`
- c0257 ..> c0141: `type in promptNewProject`
- c0257 ..> c0141: `type in validateAgentProjectDetails`
- c0257 ..> c0186: `promptExistingProject() calls notify()`
- c0257 ..> c0191: `initialiseProject() calls createProject()`
- c0257 ..> c0191: `initialiseProject() calls linkProject()`
- c0257 ..> c0191: `initialiseProject() calls listProjects()`
- c0257 ..> c0191: `initialiseProjectForAgent() calls createProject()`
- c0257 ..> c0191: `initialiseProjectForAgent() calls linkProject()`
- c0257 ..> c0191: `initialiseProjectForAgent() calls listProjects()`
- c0257 ..> c0191: `promptExistingProject() calls listProjects()`
- c0257 ..> c0254: `promptExistingProject() calls sanitizeText()`
- c0257 ..> c0254: `promptNewProject() calls sanitizeText()`
- c0257 ..> c0255: `type in initialiseProjectForAgent`
- c0257 ..> c0255: `type in validateAgentProjectDetails`
- c0257 ..> c0256: `existingMapping() constructs ProjectInitError`
- c0257 ..> c0256: `initialiseProject() constructs ProjectInitError`
- c0257 ..> c0256: `initialiseProjectForAgent() constructs ProjectInitError`
- c0257 ..> c0256: `promptExistingProject() constructs ProjectInitError`
- c0257 ..> c0256: `promptNewProject() constructs ProjectInitError`
- c0257 ..> c0256: `validateAgentProjectDetails() constructs ProjectInitError`
- c0257 ..> c0257: `initialiseProject() calls existingMapping()`
- c0257 ..> c0257: `initialiseProject() calls promptExistingProject()`
- c0257 ..> c0257: `initialiseProject() calls promptNewProject()`
- c0257 ..> c0257: `initialiseProjectForAgent() calls existingMapping()`
- c0257 ..> c0257: `initialiseProjectForAgent() calls validateAgentProjectDetails()`
- c0257 ..> c0287: `promptExistingProject() calls trim()`
- c0257 ..> c0287: `promptNewProject() calls trim()`
- c0257 ..> c0287: `validateAgentProjectDetails() calls trim()`
- c0258 ..> c0004: `mutate() calls set()`
- c0258 ..> c0018: `createFileLock() calls open()`
- c0258 ..> c0018: `createFileLock() calls sync()`
- c0258 ..> c0018: `readSnapshot() calls open()`
- c0258 ..> c0018: `storeSnapshot() calls open()`
- c0258 ..> c0018: `storeSnapshot() calls sync()`
- c0258 ..> c0018: `syncDirectory() calls open()`
- c0258 ..> c0018: `syncDirectory() calls sync()`
- c0258 ..> c0018: `writeState() calls open()`
- c0258 ..> c0018: `writeState() calls sync()`
- c0258 ..> c0108: `type in advanceWatermark`
- c0258 ..> c0108: `type in enqueue`
- c0258 ..> c0108: `type in enqueueSnapshot`
- c0258 ..> c0108: `type in reusableHistory`
- c0258 ..> c0112: `type in compactJobSnapshot`
- c0258 ..> c0121: `type in appendInspections`
- c0258 ..> c0140: `type in completeProjectDiscovery`
- c0258 ..> c0146: `type in completeProjectDiscovery`
- c0258 ..> c0146: `type in currentWatermark`
- c0258 ..> c0191: `mutate() calls get()`
- c0258 ..> c0191: `resolveBranchId() calls get()`
- c0258 ..> c0218: `readSnapshot() calls readFile()`
- c0258 ..> c0218: `readState() calls readFile()`
- c0258 ..> c0218: `releaseFileLock() calls readFile()`
- c0258 ..> c0218: `removeAbandonedLock() calls readFile()`
- c0258 ..> c0254: `addConflict() calls sanitizeValue()`
- c0258 ..> c0254: `appendInspections() calls sanitizeValue()`
- c0258 ..> c0258: `acquireFileLock() calls createFileLock()`
- c0258 ..> c0258: `acquireFileLock() calls ensureDirectory()`
- c0258 ..> c0258: `acquireFileLock() calls recoverExistingLock()`
- c0258 ..> c0258: `addConflict() calls mutate()`
- c0258 ..> c0258: `addConflict() calls prune()`
- c0258 ..> c0258: `advanceWatermark() calls mutate()`
- c0258 ..> c0258: `advanceWatermark() calls prune()`
- c0258 ..> c0258: `advanceWatermark() calls updateWatermark()`
- c0258 ..> c0258: `appendInspections() calls readSnapshot()`
- c0258 ..> c0258: `appendInspections() calls storeSnapshot()`
- c0258 ..> c0258: `cancel() calls mutate()`
- c0258 ..> c0258: `checkpoint() calls appendInspections()`
- c0258 ..> c0258: `checkpoint() calls applyCheckpointPatch()`
- c0258 ..> c0258: `checkpoint() calls compactJobSnapshot()`
- c0258 ..> c0258: `checkpoint() calls hydrateJob()`
- c0258 ..> c0258: `checkpoint() calls mutate()`
- c0258 ..> c0258: `checkpoint() calls pruneFailedJobs()`
- c0258 ..> c0258: `checkpoint() calls recordCompletedCapture()`
- c0258 ..> c0258: `checkpoint() calls releaseTerminalSnapshot()`
- c0258 ..> c0258: `claimNext() calls claimJob()`
- c0258 ..> c0258: `claimNext() calls defaultIdentity()`
- c0258 ..> c0258: `claimNext() calls hydrateJob()`
- c0258 ..> c0258: `claimNext() calls matchesBranch()`
- c0258 ..> c0258: `claimNext() calls now()`
- c0258 ..> c0258: `claimNext() calls runningJobCanBeRecovered()`
- c0258 ..> c0258: `collectSnapshots() calls now()`
- c0258 ..> c0258: `collectSnapshots() calls snapshotPath()`
- c0258 ..> c0258: `collectSnapshots() calls syncDirectory()`
- c0258 ..> c0258: `compactJobSnapshot() calls hydrateJob()`
- c0258 ..> c0258: `compactJobSnapshot() calls storeSnapshot()`
- c0258 ..> c0258: `complete() calls checkpoint()`
- c0258 ..> c0258: `completeProjectDiscovery() calls defaultIdentity()`
- c0258 ..> c0258: `completeProjectDiscovery() calls mutate()`
- c0258 ..> c0258: `createFileLock() calls close()`
- c0258 ..> c0258: `createFileLock() calls releaseFileLock()`
- c0258 ..> c0258: `currentWatermark() calls getWatermark()`
- c0258 ..> c0258: `enqueue() calls mutate()`
- c0258 ..> c0258: `enqueue() calls prune()`
- c0258 ..> c0258: `enqueue() calls reusableHistory()`
- c0258 ..> c0258: `enqueue() calls updateWatermark()`
- c0258 ..> c0258: `enqueueSnapshot() calls enqueue()`
- c0258 ..> c0258: `getConflict() calls readState()`
- c0258 ..> c0258: `getJob() calls hydrateJob()`
- c0258 ..> c0258: `getJob() calls mutate()`
- c0258 ..> c0258: `getWatermark() calls readState()`
- c0258 ..> c0258: `hasClaimableWork() calls matchesBranch()`
- c0258 ..> c0258: `hasClaimableWork() calls mutate()`
- c0258 ..> c0258: `hasClaimableWork() calls now()`
- c0258 ..> c0258: `hasClaimableWork() calls runningJobCanBeRecovered()`
- c0258 ..> c0258: `hydrateJob() calls readSnapshot()`
- c0258 ..> c0258: `listJobMetadata() calls mutate()`
- c0258 ..> c0258: `listJobs() calls hydrateJob()`
- c0258 ..> c0258: `listJobs() calls mutate()`
- c0258 ..> c0258: `listPending() calls defaultIdentity()`
- c0258 ..> c0258: `listPending() calls hydrateJob()`
- c0258 ..> c0258: `listPending() calls mutate()`
- c0258 ..> c0258: `listPendingConflicts() calls pendingConflicts()`
- c0258 ..> c0258: `markConflictHandedOff() calls defaultIdentity()`
- c0258 ..> c0258: `markConflictHandedOff() calls getConflict()`
- c0258 ..> c0258: `markConflictHandedOff() calls mutate()`
- c0258 ..> c0258: `markConflictHandedOff() calls withWorkerLock()`
- c0258 ..> c0258: `mutate() calls pruneFailedJobs()`
- c0258 ..> c0258: `mutate() calls readState()`
- c0258 ..> c0258: `mutate() calls withMutationFileLock()`
- c0258 ..> c0258: `mutate() calls writeState()`
- c0258 ..> c0258: `pendingConflicts() calls readState()`
- c0258 ..> c0258: `prune() calls now()`
- c0258 ..> c0258: `readSnapshot() calls close()`
- c0258 ..> c0258: `readSnapshot() calls snapshotPath()`
- c0258 ..> c0258: `recordCompletedCapture() calls hydrateJob()`
- c0258 ..> c0258: `recordCompletedCapture() calls readSnapshot()`
- c0258 ..> c0258: `recordCompletedCapture() calls storeSnapshot()`
- c0258 ..> c0258: `recoverExistingLock() calls removeAbandonedLock()`
- c0258 ..> c0258: `refreshCaptureHistory() calls compactJobSnapshot()`
- c0258 ..> c0258: `refreshCaptureHistory() calls hydrateJob()`
- c0258 ..> c0258: `refreshCaptureHistory() calls mutate()`
- c0258 ..> c0258: `refreshCaptureHistory() calls reusableHistory()`
- c0258 ..> c0258: `releaseProgress() calls mutate()`
- c0258 ..> c0258: `removeAbandonedLock() calls now()`
- c0258 ..> c0258: `resolveBranchId() calls readState()`
- c0258 ..> c0258: `reusableHistory() calls readSnapshot()`
- c0258 ..> c0258: `storeSnapshot() calls close()`
- c0258 ..> c0258: `storeSnapshot() calls readSnapshot()`
- c0258 ..> c0258: `storeSnapshot() calls snapshotPath()`
- c0258 ..> c0258: `storeSnapshot() calls syncDirectory()`
- c0258 ..> c0258: `syncDirectory() calls close()`
- c0258 ..> c0258: `updateConflict() calls mutate()`
- c0258 ..> c0258: `withFileLock() calls acquireFileLock()`
- c0258 ..> c0258: `withMutationFileLock() calls withFileLock()`
- c0258 ..> c0258: `withWorkerLock() calls acquireFileLock()`
- c0258 ..> c0258: `writeState() calls close()`
- c0258 ..> c0258: `writeState() calls collectSnapshots()`
- c0258 ..> c0258: `writeState() calls ensureDirectory()`
- c0258 ..> c0258: `writeState() calls pruneFailedJobs()`
- c0258 ..> c0258: `writeState() calls releaseTerminalSnapshot()`
- c0258 ..> c0258: `writeState() calls storeSnapshot()`
- c0258 ..> c0258: `writeState() calls syncDirectory()`
- c0258 ..> c0259: `type in constructor`
- c0258 ..> c0260: `type in acquireFileLock`
- c0258 ..> c0260: `type in createFileLock`
- c0258 ..> c0262: `type in addConflict`
- c0258 ..> c0262: `type in getConflict`
- c0258 ..> c0262: `type in listPendingConflicts`
- c0258 ..> c0262: `type in pendingConflicts`
- c0258 ..> c0262: `type in updateConflict`
- c0258 ..> c0263: `acquireFileLock() constructs QueueBusyError`
- c0258 ..> c0263: `removeAbandonedLock() constructs QueueBusyError`
- c0258 ..> c0263: `withMutationFileLock() constructs QueueBusyError`
- c0258 ..> c0264: `type in applyCheckpointPatch`
- c0258 ..> c0264: `type in checkpoint`
- c0258 ..> c0265: `type in enqueue`
- c0258 ..> c0265: `type in enqueueSnapshot`
- c0258 ..> c0266: `type in claimNext`
- c0258 ..> c0266: `type in defaultIdentity`
- c0258 ..> c0266: `type in hasClaimableWork`
- c0258 ..> c0266: `type in listJobMetadata`
- c0258 ..> c0266: `type in listJobs`
- c0258 ..> c0266: `type in listPending`
- c0258 ..> c0266: `type in listPendingConflicts`
- c0258 ..> c0266: `type in pendingConflicts`
- c0258 ..> c0266: `type in withWorkerLock`
- c0258 ..> c0267: `type in checkpoint`
- c0258 ..> c0267: `type in claimJob`
- c0258 ..> c0267: `type in claimNext`
- c0258 ..> c0267: `type in complete`
- c0258 ..> c0267: `type in getJob`
- c0258 ..> c0267: `type in hydrateJob`
- c0258 ..> c0267: `type in listJobs`
- c0258 ..> c0267: `type in listPending`
- c0258 ..> c0267: `type in matchesBranch`
- c0258 ..> c0267: `type in refreshCaptureHistory`
- c0258 ..> c0267: `type in runningJobCanBeRecovered`
- c0258 ..> c0268: `type in listJobMetadata`
- c0258 ..> c0270: `type in collectSnapshots`
- c0258 ..> c0270: `type in mutate`
- c0258 ..> c0270: `type in prune`
- c0258 ..> c0270: `type in pruneFailedJobs`
- c0258 ..> c0270: `type in readState`
- c0258 ..> c0270: `type in recordCompletedCapture`
- c0258 ..> c0270: `type in releaseTerminalSnapshot`
- c0258 ..> c0270: `type in updateWatermark`
- c0258 ..> c0270: `type in writeState`
- c0258 ..> c0271: `type in advanceWatermark`
- c0258 ..> c0271: `type in currentWatermark`
- c0258 ..> c0271: `type in getWatermark`
- c0258 ..> c0271: `type in reusableHistory`
- c0258 ..> c0271: `type in updateWatermark`
- c0258 ..> c0272: `type in readSnapshot`
- c0258 ..> c0272: `type in reusableHistory`
- c0258 ..> c0272: `type in storeSnapshot`
- c0258 ..> c0273: `type in appendInspections`
- c0258 ..> c0273: `type in applyCheckpointPatch`
- c0258 ..> c0273: `type in compactJobSnapshot`
- c0258 ..> c0273: `type in hydrateJob`
- c0258 ..> c0273: `type in recordCompletedCapture`
- c0258 ..> c0273: `type in releaseTerminalSnapshot`
- c0258 ..> c0275: `type in advanceWatermark`
- c0258 ..> c0275: `type in updateWatermark`
- c0258 ..> c0276: `addConflict() calls jsonSnapshot()`
- c0258 ..> c0276: `addConflict() calls nowIso()`
- c0258 ..> c0276: `addConflict() calls scrubDiagnostic()`
- c0258 ..> c0276: `advanceWatermark() calls dedupeKey()`
- c0258 ..> c0276: `advanceWatermark() calls jsonSnapshot()`
- c0258 ..> c0276: `appendInspections() calls jsonSnapshot()`
- c0258 ..> c0276: `appendInspections() calls validateInspectionEntry()`
- c0258 ..> c0276: `applyCheckpointPatch() calls jsonSnapshot()`
- c0258 ..> c0276: `applyCheckpointPatch() calls nowIso()`
- c0258 ..> c0276: `applyCheckpointPatch() calls scrubDiagnostic()`
- c0258 ..> c0276: `cancel() calls nowIso()`
- c0258 ..> c0276: `cancel() calls scrubDiagnostic()`
- c0258 ..> c0276: `checkpoint() calls releaseCompletedArtifacts()`
- c0258 ..> c0276: `claimJob() calls nowIso()`
- c0258 ..> c0276: `claimNext() calls identityMatches()`
- c0258 ..> c0276: `claimNext() calls interruptedWrite()`
- c0258 ..> c0276: `collectSnapshots() calls historyCaches()`
- c0258 ..> c0276: `completeProjectDiscovery() calls identityMatches()`
- c0258 ..> c0276: `createFileLock() calls nowIso()`
- c0258 ..> c0276: `enqueue() calls contextKey()`
- c0258 ..> c0276: `enqueue() calls dedupeKey()`
- c0258 ..> c0276: `enqueue() calls jobIdFor()`
- c0258 ..> c0276: `enqueue() calls jsonSnapshot()`
- c0258 ..> c0276: `enqueue() calls nowIso()`
- c0258 ..> c0276: `getConflict() calls jsonSnapshot()`
- c0258 ..> c0276: `getWatermark() calls contextKey()`
- c0258 ..> c0276: `getWatermark() calls jsonSnapshot()`
- c0258 ..> c0276: `getWatermark() calls nowIso()`
- c0258 ..> c0276: `hasClaimableWork() calls identityMatches()`
- c0258 ..> c0276: `hasClaimableWork() calls interruptedWrite()`
- c0258 ..> c0276: `hydrateJob() calls jsonSnapshot()`
- c0258 ..> c0276: `listJobMetadata() calls identityMatches()`
- c0258 ..> c0276: `listJobs() calls identityMatches()`
- c0258 ..> c0276: `listPending() calls identityMatches()`
- c0258 ..> c0276: `markConflictHandedOff() calls conflictIdentityMatches()`
- c0258 ..> c0276: `markConflictHandedOff() calls interruptedWrite()`
- c0258 ..> c0276: `markConflictHandedOff() calls nowIso()`
- c0258 ..> c0276: `pendingConflicts() calls conflictIdentityMatches()`
- c0258 ..> c0276: `pendingConflicts() calls jsonSnapshot()`
- c0258 ..> c0276: `prune() calls clearHistoryCache()`
- c0258 ..> c0276: `prune() calls contextKey()`
- c0258 ..> c0276: `prune() calls historyCaches()`
- c0258 ..> c0276: `prune() calls setHistoryCaches()`
- c0258 ..> c0276: `prune() calls shouldRetain()`
- c0258 ..> c0276: `readState() calls normaliseState()`
- c0258 ..> c0276: `recordCompletedCapture() calls contextKey()`
- c0258 ..> c0276: `recordCompletedCapture() calls cursorComparison()`
- c0258 ..> c0276: `recordCompletedCapture() calls historyCaches()`
- c0258 ..> c0276: `recordCompletedCapture() calls nowIso()`
- c0258 ..> c0276: `recordCompletedCapture() calls orderedSourceEntryIds()`
- c0258 ..> c0276: `recordCompletedCapture() calls setHistoryCaches()`
- c0258 ..> c0276: `recordCompletedCapture() calls summaryCursor()`
- c0258 ..> c0276: `recordCompletedCapture() calls summaryTextDigest()`
- c0258 ..> c0276: `refreshCaptureHistory() calls contextKey()`
- c0258 ..> c0276: `refreshCaptureHistory() calls cursorComparison()`
- c0258 ..> c0276: `refreshCaptureHistory() calls interruptedWrite()`
- c0258 ..> c0276: `refreshCaptureHistory() calls orderedSourceEntryIds()`
- c0258 ..> c0276: `refreshCaptureHistory() calls recordId()`
- c0258 ..> c0276: `refreshCaptureHistory() calls summaryTextDigest()`
- c0258 ..> c0276: `releaseProgress() calls nowIso()`
- c0258 ..> c0276: `removeAbandonedLock() calls isProcessAlive()`
- c0258 ..> c0276: `resolveBranchId() calls contextKey()`
- c0258 ..> c0276: `reusableHistory() calls diagnosticError()`
- c0258 ..> c0276: `reusableHistory() calls historyCaches()`
- c0258 ..> c0276: `reusableHistory() calls orderedSourceEntryIds()`
- c0258 ..> c0276: `reusableHistory() calls setHistoryCaches()`
- c0258 ..> c0276: `runningJobCanBeRecovered() calls isProcessAlive()`
- c0258 ..> c0276: `updateConflict() calls jsonSnapshot()`
- c0258 ..> c0276: `updateConflict() calls nowIso()`
- c0258 ..> c0276: `updateWatermark() calls contextKey()`
- c0258 ..> c0276: `updateWatermark() calls nowIso()`
- c0258 ..> c0276: `writeState() calls releaseCompletedArtifacts()`
- c0258 ..> c0287: `reusableHistory() calls trim()`
- c0258 ..> c0296: `compactJobSnapshot() calls compactCaptureSnapshot()`
- c0258 ..> c0296: `enqueue() calls reuseCaptureHistory()`
- c0258 ..> c0296: `enqueue() calls sanitizeCaptureSnapshot()`
- c0258 ..> c0296: `refreshCaptureHistory() calls captureConversation()`
- c0258 ..> c0296: `writeState() calls sanitizeCaptureSnapshot()`
- c0262 --> c0121: `field replacement`
- c0262 --> c0130: `field replacement`
- c0262 --> c0146: `field context`
- c0262 --> c0266: `field binding`
- c0262 --> c0274: `field supersession`
- c0264 --> c0112: `field compactedConversation`
- c0264 --> c0121: `field inspectionEntries`
- c0264 --> c0269: `field status`
- c0264 --> c0274: `field supersession`
- c0267 --> c0108: `field snapshot`
- c0267 --> c0266: `field binding`
- c0267 --> c0269: `field status`
- c0267 --> c0274: `field supersession`
- c0268 --> c0108: `field snapshot`
- c0270 --> c0262: `field conflicts`
- c0270 --> c0271: `field watermarks`
- c0270 --> c0273: `field jobs`
- c0271 --> c0261: `field historyAlternatives`
- c0273 --|> c0267: `inherits`
- c0276 ..> c0108: `type in dedupeKey`
- c0276 ..> c0108: `type in orderedSourceEntryIds`
- c0276 ..> c0108: `type in summaryCursor`
- c0276 ..> c0121: `type in validateInspectionEntry`
- c0276 ..> c0191: `releaseCompletedArtifacts() calls get()`
- c0276 ..> c0254: `scrubDiagnostic() calls sanitizeText()`
- c0276 ..> c0258: `nowIso() calls now()`
- c0276 ..> c0261: `type in historyCaches`
- c0276 ..> c0261: `type in setHistoryCaches`
- c0276 ..> c0262: `type in conflictIdentityMatches`
- c0276 ..> c0266: `type in conflictIdentityMatches`
- c0276 ..> c0266: `type in identityMatches`
- c0276 ..> c0267: `type in identityMatches`
- c0276 ..> c0267: `type in interruptedWrite`
- c0276 ..> c0270: `type in normaliseState`
- c0276 ..> c0271: `type in clearHistoryCache`
- c0276 ..> c0271: `type in historyCaches`
- c0276 ..> c0271: `type in setHistoryCaches`
- c0276 ..> c0273: `type in releaseCompletedArtifacts`
- c0276 ..> c0276: `conflictIdentityMatches() calls identityMatches()`
- c0276 ..> c0276: `interruptedWrite() calls outcomeRecord()`
- c0276 ..> c0276: `releaseCompletedArtifacts() calls outcomeRecord()`
- c0276 ..> c0276: `releaseCompletedArtifacts() calls scrubDiagnostic()`
- c0276 ..> c0276: `setHistoryCaches() calls clearHistoryCache()`
- c0276 ..> c0276: `summaryCursor() calls orderedSourceEntryIds()`
- c0278 --> c0140: `field projects`
- c0278 --> c0143: `field scope`
- c0278 --> c0146: `field context`
- c0280 --> c0121: `field sessionContext`
- c0280 --> c0136: `field diagnosticContext`
- c0280 --> c0140: `field projects`
- c0280 --> c0143: `field scope`
- c0280 --> c0146: `field context`
- c0280 --> c0279: `field onPlan`
- c0281 --> c0143: `field scope`
- c0282 ..> c0024: `resultWithKnowledge() calls visible()`
- c0282 ..> c0093: `searchMemories() calls mapConcurrent()`
- c0282 ..> c0105: `constructor() calls isRecallConcurrency()`
- c0282 ..> c0105: `deeper() calls resolveScope()`
- c0282 ..> c0105: `recall() calls resolveScope()`
- c0282 --> c0123: `field client`
- c0282 ..> c0123: `type in constructor`
- c0282 ..> c0128: `type in memoryInScope`
- c0282 ..> c0128: `type in optionalKnowledge`
- c0282 --> c0131: `field model`
- c0282 ..> c0131: `type in constructor`
- c0282 ..> c0135: `type in recallReadTool`
- c0282 ..> c0140: `type in matchResolution`
- c0282 ..> c0140: `type in resolveScope`
- c0282 ..> c0143: `type in empty`
- c0282 ..> c0143: `type in memoryInScope`
- c0282 ..> c0143: `type in optionalKnowledge`
- c0282 ..> c0143: `type in requestsDifferentProject`
- c0282 ..> c0143: `type in resolveScope`
- c0282 ..> c0143: `type in searchMemories`
- c0282 ..> c0143: `type in searchRequest`
- c0282 ..> c0144: `type in searchRequest`
- c0282 ..> c0146: `type in contextProjectResolution`
- c0282 ..> c0146: `type in resolveScope`
- c0282 ..> c0146: `type in searchRequest`
- c0282 ..> c0191: `deeper() calls search()`
- c0282 ..> c0191: `resolveScope() calls listProjects()`
- c0282 ..> c0191: `searchMemories() calls search()`
- c0282 ..> c0202: `type in optionalKnowledge`
- c0282 ..> c0202: `type in resultWithKnowledge`
- c0282 --> c0203: `field knowledge`
- c0282 ..> c0203: `constructor() constructs KnowledgeReadService`
- c0282 ..> c0203: `optionalKnowledge() calls expand()`
- c0282 ..> c0218: `recallReadTool() calls executeKnowledgeRead()`
- c0282 ..> c0250: `recall() calls complete()`
- c0282 ..> c0254: `deeper() calls sanitizeText()`
- c0282 ..> c0254: `finishReview() calls sanitizeText()`
- c0282 ..> c0254: `optionalKnowledge() calls errorMessage()`
- c0282 ..> c0254: `plannerInput() calls sanitizeText()`
- c0282 ..> c0254: `queryContext() calls sanitizeText()`
- c0282 ..> c0254: `recall() calls sanitizeText()`
- c0282 ..> c0254: `recall() calls sanitizeValue()`
- c0282 ..> c0254: `searchFailure() calls errorMessage()`
- c0282 ..> c0254: `searchFailure() calls sanitizeValue()`
- c0282 ..> c0277: `type in authorizeProjectSelection`
- c0282 ..> c0277: `type in ensureLive`
- c0282 ..> c0277: `type in finishFailure`
- c0282 ..> c0277: `type in searchMemories`
- c0282 ..> c0278: `type in deeper`
- c0282 ..> c0279: `type in authorizeProjectSelection`
- c0282 ..> c0279: `type in queryContext`
- c0282 ..> c0279: `type in requestsDifferentProject`
- c0282 ..> c0279: `type in searchMemories`
- c0282 ..> c0279: `type in searchRequest`
- c0282 ..> c0280: `type in authorizeProjectSelection`
- c0282 ..> c0280: `type in finishFailure`
- c0282 ..> c0280: `type in plannerInput`
- c0282 ..> c0280: `type in recall`
- c0282 ..> c0280: `type in recallReadTool`
- c0282 ..> c0280: `type in requestsDifferentProject`
- c0282 ..> c0280: `type in searchMemories`
- c0282 ..> c0281: `type in deeper`
- c0282 ..> c0281: `type in empty`
- c0282 ..> c0281: `type in finishFailure`
- c0282 ..> c0281: `type in finishReview`
- c0282 ..> c0281: `type in recall`
- c0282 ..> c0281: `type in recallReadTool`
- c0282 ..> c0281: `type in resultWithKnowledge`
- c0282 ..> c0282: `authorizeProjectSelection() calls requestsDifferentProject()`
- c0282 ..> c0282: `circuitOpen() calls now()`
- c0282 ..> c0282: `deeper() calls circuitOpen()`
- c0282 ..> c0282: `deeper() calls empty()`
- c0282 ..> c0282: `deeper() calls memoryInScope()`
- c0282 ..> c0282: `deeper() calls optionalKnowledge()`
- c0282 ..> c0282: `deeper() calls recordFailure()`
- c0282 ..> c0282: `deeper() calls recordSuccess()`
- c0282 ..> c0282: `deeper() calls resultWithKnowledge()`
- c0282 ..> c0282: `finishFailure() calls empty()`
- c0282 ..> c0282: `finishFailure() calls recordFailure()`
- c0282 ..> c0282: `finishReview() calls recordFailure()`
- c0282 ..> c0282: `finishReview() calls recordSuccess()`
- c0282 ..> c0282: `recall() calls authorizeProjectSelection()`
- c0282 ..> c0282: `recall() calls circuitOpen()`
- c0282 ..> c0282: `recall() calls empty()`
- c0282 ..> c0282: `recall() calls ensureLive()`
- c0282 ..> c0282: `recall() calls finishFailure()`
- c0282 ..> c0282: `recall() calls finishReview()`
- c0282 ..> c0282: `recall() calls memoryInScope()`
- c0282 ..> c0282: `recall() calls optionalKnowledge()`
- c0282 ..> c0282: `recall() calls plannerInput()`
- c0282 ..> c0282: `recall() calls recallReadTool()`
- c0282 ..> c0282: `recall() calls recordSuccess()`
- c0282 ..> c0282: `recall() calls resultWithKnowledge()`
- c0282 ..> c0282: `recall() calls searchMemories()`
- c0282 ..> c0282: `recall() calls searchRequest()`
- c0282 ..> c0282: `recordFailure() calls now()`
- c0282 ..> c0282: `resolveScope() calls contextProjectResolution()`
- c0282 ..> c0282: `resolveScope() calls matchResolution()`
- c0282 ..> c0282: `searchMemories() calls ensureLive()`
- c0282 ..> c0282: `searchMemories() calls searchFailure()`
- c0282 ..> c0282: `searchMemories() calls searchRequest()`
- c0282 ..> c0282: `searchRequest() calls queryContext()`
- c0282 ..> c0283: `type in constructor`
- c0282 ..> c0284: `finishReview() constructs ReviewValidationError`
- c0282 ..> c0285: `type in contextProjectResolution`
- c0282 ..> c0285: `type in matchResolution`
- c0282 ..> c0285: `type in recallReadTool`
- c0282 ..> c0285: `type in resolveScope`
- c0282 ..> c0285: `type in searchMemories`
- c0282 ..> c0285: `type in searchRequest`
- c0282 ..> c0286: `type in searchMemories`
- c0282 ..> c0287: `authorizeProjectSelection() calls raceAbort()`
- c0282 ..> c0287: `deeper() calls createDeadlineSignal()`
- c0282 ..> c0287: `deeper() calls failureReason()`
- c0282 ..> c0287: `deeper() calls formatRecall()`
- c0282 ..> c0287: `deeper() calls isForgetfulResponseError()`
- c0282 ..> c0287: `deeper() calls raceAbort()`
- c0282 ..> c0287: `deeper() calls trim()`
- c0282 ..> c0287: `ensureLive() calls abortError()`
- c0282 ..> c0287: `finishFailure() calls failureReason()`
- c0282 ..> c0287: `finishFailure() calls submissionAttemptTrace()`
- c0282 ..> c0287: `finishReview() calls parseReview()`
- c0282 ..> c0287: `finishReview() calls reviewMismatchDirection()`
- c0282 ..> c0287: `finishReview() calls reviewSources()`
- c0282 ..> c0287: `finishReview() calls reviewValidationDebug()`
- c0282 ..> c0287: `finishReview() calls sourceLabels()`
- c0282 ..> c0287: `finishReview() calls submissionAttemptTrace()`
- c0282 ..> c0287: `optionalKnowledge() calls raceAbort()`
- c0282 ..> c0287: `plannerInput() calls availableProjects()`
- c0282 ..> c0287: `recall() calls boundDebugText()`
- c0282 ..> c0287: `recall() calls createDeadlineSignal()`
- c0282 ..> c0287: `recall() calls formatRecall()`
- c0282 ..> c0287: `recall() calls parsePlan()`
- c0282 ..> c0287: `recall() calls raceAbort()`
- c0282 ..> c0287: `recall() calls recallReviewSubmission()`
- c0282 ..> c0287: `recall() calls reviewSources()`
- c0282 ..> c0287: `recall() calls sanitizePolicy()`
- c0282 ..> c0287: `recall() calls submissionAttemptTrace()`
- c0282 ..> c0287: `recall() calls trim()`
- c0282 ..> c0287: `recallReadTool() calls abortError()`
- c0282 ..> c0287: `recallReadTool() calls reviewSources()`
- c0282 ..> c0287: `resolveScope() calls availableProjects()`
- c0282 ..> c0287: `searchMemories() calls exceptionDiagnostic()`
- c0282 ..> c0287: `searchMemories() calls isAbort()`
- c0282 ..> c0287: `searchMemories() calls raceAbort()`
- c0282 ..> c0287: `searchRequest() calls repoAwareQuery()`
- c0285 --> c0140: `field project`
- c0286 --> c0128: `field memories`
- c0287 ..> c0004: `availableProjects() calls set()`
- c0287 ..> c0128: `type in formatRecall`
- c0287 ..> c0128: `type in validateMemory`
- c0287 ..> c0138: `type in recallReviewSubmission`
- c0287 ..> c0140: `type in availableProjects`
- c0287 ..> c0146: `type in availableProjects`
- c0287 ..> c0146: `type in repoAwareQuery`
- c0287 ..> c0146: `type in repositoryIdentity`
- c0287 ..> c0202: `type in formatRecall`
- c0287 ..> c0254: `exceptionDiagnostic() calls sanitizeText()`
- c0287 ..> c0254: `formatRecall() calls sanitizeText()`
- c0287 ..> c0254: `parseReview() calls sanitizeText()`
- c0287 ..> c0254: `plannerString() calls sanitizeText()`
- c0287 ..> c0254: `repoAwareQuery() calls sanitizeText()`
- c0287 ..> c0254: `repositoryIdentity() calls sanitizeText()`
- c0287 ..> c0254: `reviewMismatchDirection() calls sanitizeText()`
- c0287 ..> c0254: `reviewerOutputText() calls sanitizeText()`
- c0287 ..> c0254: `reviewerOutputText() calls sanitizeValue()`
- c0287 ..> c0254: `sanitizePolicy() calls sanitizeText()`
- c0287 ..> c0254: `submissionAttemptTrace() calls sanitizeText()`
- c0287 ..> c0277: `type in createDeadlineSignal`
- c0287 ..> c0277: `type in failureReason`
- c0287 ..> c0279: `type in parsePlan`
- c0287 ..> c0281: `type in parseReview`
- c0287 ..> c0281: `type in recallReviewSubmission`
- c0287 ..> c0281: `type in reviewSources`
- c0287 ..> c0281: `type in reviewValidationDebug`
- c0287 ..> c0282: `createDeadlineSignal() calls now()`
- c0287 ..> c0287: `createDeadlineSignal() calls exceptionDiagnostic()`
- c0287 ..> c0287: `formatRecall() calls trim()`
- c0287 ..> c0287: `parseEntities() calls plannerString()`
- c0287 ..> c0287: `parsePlan() calls isObject()`
- c0287 ..> c0287: `parsePlan() calls parseEntities()`
- c0287 ..> c0287: `parsePlan() calls parseQueries()`
- c0287 ..> c0287: `parsePlan() calls plannerString()`
- c0287 ..> c0287: `parsePlan() calls positiveInteger()`
- c0287 ..> c0287: `parseQueries() calls plannerString()`
- c0287 ..> c0287: `parseReview() calls isObject()`
- c0287 ..> c0287: `parseReview() calls reviewSources()`
- c0287 ..> c0287: `parseReview() calls sourceLabels()`
- c0287 ..> c0287: `parseReview() calls trim()`
- c0287 ..> c0287: `plannerString() calls trim()`
- c0287 ..> c0287: `raceAbort() calls abortError()`
- c0287 ..> c0287: `repoAwareQuery() calls repositoryIdentity()`
- c0287 ..> c0287: `repoAwareQuery() calls trim()`
- c0287 ..> c0287: `repositoryIdentity() calls trim()`
- c0287 ..> c0287: `reviewMismatchDirection() calls isObject()`
- c0287 ..> c0287: `reviewMismatchDirection() calls trim()`
- c0287 ..> c0287: `reviewValidationDebug() calls boundDebugText()`
- c0287 ..> c0287: `reviewValidationDebug() calls reviewSources()`
- c0287 ..> c0287: `reviewValidationDebug() calls reviewerOutputText()`
- c0287 ..> c0287: `reviewValidationDebug() calls sourceLabels()`
- c0287 ..> c0287: `submissionAttemptTrace() calls trim()`
- c0287 ..> c0287: `validateMemory() calls isObject()`
- c0288 ..> c0287: `repositoryName() calls trim()`
- c0290 ..> c0289: `type in buildSetupPrompt`
- c0290 ..> c0289: `type in promptSetupHelp`
- c0291 --|> c0108: `inherits`
- c0293 --> c0107: `field mode`
- c0293 --> c0143: `field scope`
- c0293 --> c0146: `field context`
- c0293 --> c0295: `field session`
- c0294 --> c0291: `field snapshot`
- c0296 ..> c0106: `type in captureSummaryRecord`
- c0296 ..> c0106: `type in reuseCaptureHistory`
- c0296 ..> c0108: `type in captureConversation`
- c0296 ..> c0108: `type in compactCaptureSnapshot`
- c0296 ..> c0108: `type in reuseCaptureHistory`
- c0296 ..> c0108: `type in sanitizeCaptureSnapshot`
- c0296 ..> c0112: `type in compactCaptureSnapshot`
- c0296 ..> c0121: `type in collectEvidence`
- c0296 ..> c0121: `type in evidenceForEntry`
- c0296 ..> c0121: `type in toolEvidence`
- c0296 ..> c0254: `captureSummaryRecord() calls sanitizeText()`
- c0296 ..> c0254: `compactCaptureSnapshot() calls sanitizeText()`
- c0296 ..> c0254: `conversationForEntry() calls isMemoryOperation()`
- c0296 ..> c0254: `safeText() calls sanitizeText()`
- c0296 ..> c0254: `sanitizeCaptureSnapshot() calls sanitizeValue()`
- c0296 ..> c0254: `sanitizeConversation() calls sanitizeText()`
- c0296 ..> c0254: `sanitizeConversation() calls sanitizeValue()`
- c0296 ..> c0254: `toolEvidence() calls isMemoryOperation()`
- c0296 ..> c0254: `toolEvidence() calls sanitizeValue()`
- c0296 ..> c0287: `compactCaptureSnapshot() calls trim()`
- c0296 ..> c0287: `safeText() calls trim()`
- c0296 ..> c0292: `type in asMessage`
- c0296 ..> c0292: `type in lastAssistantEntry`
- c0296 ..> c0292: `type in toolEvidence`
- c0296 ..> c0293: `type in buildCaptureSnapshot`
- c0296 ..> c0293: `type in collectEvidence`
- c0296 ..> c0293: `type in toolEvidence`
- c0296 ..> c0294: `type in buildCaptureSnapshot`
- c0296 ..> c0296: `asMessage() calls isRecord()`
- c0296 ..> c0296: `buildCaptureSnapshot() calls collectEvidence()`
- c0296 ..> c0296: `buildCaptureSnapshot() calls deltaStartIndex()`
- c0296 ..> c0296: `buildCaptureSnapshot() calls lastAssistantEntry()`
- c0296 ..> c0296: `buildCaptureSnapshot() calls rootId()`
- c0296 ..> c0296: `buildCaptureSnapshot() calls snapshotId()`
- c0296 ..> c0296: `captureConversation() calls isRecord()`
- c0296 ..> c0296: `collectEvidence() calls evidenceForEntry()`
- c0296 ..> c0296: `compactCaptureSnapshot() calls captureConversation()`
- c0296 ..> c0296: `compactCaptureSnapshot() calls captureSummaryRecord()`
- c0296 ..> c0296: `compactCaptureSnapshot() calls isRecord()`
- c0296 ..> c0296: `contentText() calls isRecord()`
- c0296 ..> c0296: `conversationForEntry() calls asMessage()`
- c0296 ..> c0296: `conversationForEntry() calls isRecord()`
- c0296 ..> c0296: `conversationForEntry() calls sanitizeConversation()`
- c0296 ..> c0296: `evidenceForEntry() calls asMessage()`
- c0296 ..> c0296: `evidenceForEntry() calls contentText()`
- c0296 ..> c0296: `evidenceForEntry() calls isRecord()`
- c0296 ..> c0296: `evidenceForEntry() calls safeText()`
- c0296 ..> c0296: `evidenceForEntry() calls toolEvidence()`
- c0296 ..> c0296: `lastAssistantEntry() calls asMessage()`
- c0296 ..> c0296: `reuseCaptureHistory() calls captureSummaryRecord()`
- c0296 ..> c0296: `reuseCaptureHistory() calls isRecord()`
- c0296 ..> c0296: `sanitizeCaptureSnapshot() calls sanitizeCaptureConversation()`
- c0296 ..> c0296: `sanitizeConversation() calls isRecord()`
- c0296 ..> c0296: `toolEvidence() calls contentText()`
- c0296 ..> c0296: `toolEvidence() calls safeText()`
- c0299 --> c0297: `field error`
- c0299 --> c0297: `field provenanceError`
- c0300 ..> c0004: `readFile() calls close()`
- c0300 ..> c0018: `readFile() calls open()`
- c0300 ..> c0083: `getUrl() calls resolve()`
- c0300 ..> c0083: `git() calls resolve()`
- c0300 ..> c0083: `inspect() calls resolve()`
- c0300 ..> c0191: `getUrl() calls get()`
- c0300 ..> c0218: `readFile() calls readFile()`
- c0300 ..> c0232: `git() calls execute()`
- c0300 ..> c0254: `inspect() calls sanitizeValue()`
- c0300 ..> c0254: `inspectUrl() calls sanitizeText()`
- c0300 ..> c0254: `inspectUrl() calls sanitizeValue()`
- c0300 ..> c0287: `provenance() calls trim()`
- c0300 ..> c0298: `type in inspectUrl`
- c0300 ..> c0299: `type in inspect`
- c0300 ..> c0299: `type in inspectUrl`
- c0300 ..> c0300: `getUrl() calls check()`
- c0300 ..> c0300: `git() calls check()`
- c0300 ..> c0300: `inspect() calls check()`
- c0300 ..> c0300: `inspect() calls inspectUrl()`
- c0300 ..> c0300: `inspect() calls provenance()`
- c0300 ..> c0300: `inspect() calls readFile()`
- c0300 ..> c0300: `inspectUrl() calls check()`
- c0300 ..> c0300: `inspectUrl() calls getUrl()`
- c0300 ..> c0300: `provenance() calls git()`
- c0300 ..> c0300: `readFile() calls check()`
- c0300 --> c0301: `field options`
- c0300 ..> c0301: `type in constructor`
- c0300 ..> c0302: `getUrl() calls validateAddress()`
- c0300 ..> c0302: `getUrl() calls validateUrl()`
- c0300 ..> c0302: `git() calls requireInside()`
- c0300 ..> c0302: `inspect() calls errorDetails()`
- c0300 ..> c0302: `inspect() calls requireInside()`
- c0300 ..> c0302: `inspect() calls sourceContent()`
- c0300 ..> c0302: `inspectUrl() calls loopback()`
- c0300 ..> c0302: `inspectUrl() calls sourceContent()`
- c0300 ..> c0302: `inspectUrl() calls validateUrl()`
- c0300 ..> c0302: `provenance() calls errorDetails()`
- c0300 ..> c0302: `readFile() calls requireInside()`
- c0302 ..> c0254: `errorDetails() calls sanitizeText()`
- c0302 ..> c0254: `sourceContent() calls sanitizeText()`
- c0302 ..> c0254: `validateUrl() calls sanitizeText()`
- c0302 ..> c0254: `validateUrl() calls sanitizeValue()`
- c0302 ..> c0297: `type in errorDetails`
- c0302 ..> c0298: `type in sourceContent`
- c0302 ..> c0300: `validateAddress() calls check()`
- c0302 ..> c0302: `validateAddress() calls loopback()`

## Type key

- Type1: `(text: string) => string`
- Type2: `ApiForgetfulClientOptions & { secrets?: string[] }`
- Type3: `() => Promise<T>`
- Type4: `"missing" | "unavailable"`
- Type5: `Promise<PlanningResult<PlanningCapability>>`
- Type6: `{ items: PlanningProject[]; total: number }`
- Type7: `Promise<PlanningResult<PlanningProject[]>>`
- Type8: `Promise<PlanningResult<PlanningPlanSummary[]>>`
- Type9: `Promise<PlanningResult<PlanningTaskSummary[]>>`
- Type10: `Record<string, unknown>`
- Type11: `string | null`
- Type12: `{ external_ref?: string | null }`
- Type13: `(value: unknown) => T`
- Type14: `| { type: "toggleFilter" } | { type: "togglePicker" } | { type: "back" } | { type:
  "selectProject"; projectId: number } | { type: "selectPlan"; planId: number } | { type:
  "selectOrInspectTask"; taskId: number } | { type: "toggleDone" } | { type: "toggleNext" }`
- Type15: `"toggleFilter"`
- Type16: `"togglePicker"`
- Type17: `"back"`
- Type18: `"selectProject"`
- Type19: `"selectPlan"`
- Type20: `"selectOrInspectTask"`
- Type21: `"toggleDone"`
- Type22: `"toggleNext"`
- Type23: `(value: string | null | undefined) => string`
- Type24: `{ line: string; rightStart: number }`
- Type25: `PlanningPlanTasks | undefined`
- Type26: `{ rightStart: number; inner: number; pills: HeaderPills; projectLabel: string; }`
- Type27: `{ lines: string[]; hits: HitRegion[] }`
- Type28: `{ state: PlanningState; inner: number; showBack: boolean; ctx: RenderContext; }`
- Type29: `string | null | undefined`
- Type30: `{ description: string; met: boolean }[]`
- Type31: `{ heading: string; body: string[]; footer: string; pageSize: number; hits: HitRegion[] }`
- Type32: `{ state: PlanningState; projectId?: number; topRows: number; room: number; inner: number;
  ctx: RenderContext; }`
- Type33: `{ plan: PlanningPlanSummary; groups: TaskGroups; selectedTaskId?: number; override?:
  boolean; }`
- Type34: `{ rows: RenderedRow[]; next: GroupedTask[]; selectedTaskId?: number; expandNext: boolean;
  width: number; ctx: RenderContext; }`
- Type35: `{ rows: RenderedRow[]; done: GroupedTask[]; expanded: boolean; selectedTaskId?: number;
  width: number; ctx: RenderContext; }`
- Type36: `{ rows: RenderedRow[]; doneExpanded: boolean }`
- Type37: `{ state: PlanningState; plan: PlanningPlanSummary; group?: PlanningPlanTasks; width:
  number; doneExpanded?: boolean; expandNext: boolean; ctx: RenderContext; }`
- Type38: `number | undefined`
- Type39: `[string, string]`
- Type40: `{ state: PlanningState; width: number; bodyRows: number; ctx: RenderContext; }`
- Type41: `{ state: PlanningState; plan: PlanningPlanSummary; group?: PlanningPlanTasks; width:
  number; allowGoal: boolean; ctx: RenderContext; }`
- Type42: `() => void`
- Type43: `(work: Promise<void>) => void`
- Type44: `() => string`
- Type45: `TuiMouseEventResult | undefined`
- Type46: `GroupedTask | undefined`
- Type47: `PlanningState["planTasks"]`
- Type48: `PlanningPlan | undefined`
- Type49: `PlanningTask | undefined`
- Type50: `PlanningError | undefined`
- Type51: `{ generation: number; promise: Promise<void> }`
- Type52: `(state: PlanningState) => void`
- Type53: `() => boolean`
- Type54: `{ enabled: boolean; ready: boolean; repoName?: string }`
- Type55: `Promise<number | undefined>`
- Type56: `Promise<PlanningState["planTasks"]>`
- Type57: `PlanningState["availability"]`
- Type58: `PlanningError["kind"]`
- Type59: `"denied" | "unavailable" | "transient" | "missing" | "invalid" | "cancelled"`
- Type60: `{ ok: true; value: T } | { ok: false; error: PlanningError }`
- Type61: `"idle" | "off" | "not-ready" | "loading" | "ready" | "no-project" | "disabled" |
  "unavailable" | "denied" | "error"`
- Type62: `Record<number, PlanningPlanTasks>`
- Type63: `() => Promise<string | undefined>`
- Type64: `"ready" | "needs-review" | "exhausted"`
- Type65: `"correctable" | "retry"`
- Type66: `{ tool: ModelReadTool; requireObserved: () => void; }`
- Type67: `ForgetfulFieldLimits | undefined`
- Type68: `{ low: number; high: number }`
- Type69: `T & { content_length?: number }`
- Type70: `"pending" | "planned" | "complete" | "partial" | "unsupported"`
- Type71: `Array<{ memoryId: number; reason: string }>`
- Type72: `{ documents: Document[]; codeArtifacts: CodeArtifact[] }`
- Type73: `Array<{ operation: string; error: string }>`
- Type74: `"link" | "unlink" | "attachments" | "entity"`
- Type75: `"started" | "completed" | "failed"`
- Type76: `"keep" | "reject" | "add" | "ignore" | "unresolved"`
- Type77: `"complete" | "unresolved"`
- Type78: `Promise<Memory | undefined>`
- Type79: `NonNullable<CaptureLinkReview["unreviewed"]>`
- Type80: `{ automaticIds?: number[]; beforeRead: () => Promise<void>; includeAttachments?: boolean
  }`
- Type81: `Map<string, boolean>`
- Type82: `Map<string, { decisions: LinkDecision[]; preservation?: PreservationDecision }>`
- Type83: `Array<{ candidateId: string; review: CaptureLinkReview }>`
- Type84: `ConnectionResult["operation"]`
- Type85: `(markDispatched: () => void) => Promise<unknown>`
- Type86: `(review: CaptureLinkReview) => Promise<void>`
- Type87: `() => Promise<void>`
- Type88: `Promise<{ documents: Document[]; codeArtifacts: CodeArtifact[] }>`
- Type89: `Record<string, { status: "started" | "completed" | "rejected"; error?: string; input?:
  unknown; }>`
- Type90: `(number[] | undefined)[]`
- Type91: `number | null | undefined`
- Type92: `Pick<MergeConnections, "documentIds" | "codeArtifactIds" | "fileIds">`
- Type93: `Array<{ id: string; reason: string }>`
- Type94: `| { valid: true; value: T } | { valid: false; reason: string }`
- Type95: `"create" | "skip" | "supersede" | "escalate" | "retire" | "merge"`
- Type96: `"reviewing" | "saving" | "checking"`
- Type97: `"memory" | "maintenance"`
- Type98: `"userDecision" | "verifiedToolChange" | "observation"`
- Type99: `Array<{ jobId: string; error: string }>`
- Type100: `"ready" | "busy"`
- Type101: `{ status: CaptureLinkReview["status"]; unreviewedCount: number; reason?: string }`
- Type102: `PendingConflict["status"]`
- Type103: `{ error: unknown }`
- Type104: `{ entryId: string; inspectionEntryIds: string[] } | null`
- Type105: `"resolved" | "deferred" | "rejected"`
- Type106: `"entities" | "documents" | "codeArtifacts" | "relationships"`
- Type107: `(id: number) => Promise<Memory>`
- Type108: `() => boolean | Promise<boolean>`
- Type109: `() => CaptureMode | Promise<CaptureMode>`
- Type110: `() => Date`
- Type111: `CaptureServiceOptions["onActivity"]`
- Type112: `(signal: AbortSignal) => Promise<T>`
- Type113: `"reviewing" | "checking"`
- Type114: `"info" | "debug"`
- Type115: `"capture" | "overlap" | "overlapBatch"`
- Type116: `Promise<ForgetfulFieldLimits | undefined>`
- Type117: `Promise<Map<CaptureResourceKind, ResolvedReuseSelection[]>>`
- Type118: `CaptureDecision | undefined`
- Type119: `"created" | "skipped" | "replacement-created"`
- Type120: `Promise<"applied" | "already">`
- Type121: `Promise<{ job: QueueJob; destination?: number }>`
- Type122: `Promise< | { status: "ready"; job: QueueJob; outcome: Record<string, unknown> |
  undefined; overlaps: Memory[]; } | { status: "skipped"; job: QueueJob } >`
- Type123: `Record<string, unknown> | undefined`
- Type124: `Promise<Entity | undefined>`
- Type125: `Promise<{ matches: Array<{ entity: Entity; rank: number }>; truncated: boolean }>`
- Type126: `Promise<{ entities: Entity[]; truncated: boolean }>`
- Type127: `Promise<{ relationships: EntityRelationship[]; truncated: boolean }>`
- Type128: `Promise<{ job: QueueJob; inputs: CaptureBatchInput[] }>`
- Type129: `Promise< | { status: "ready"; job: QueueJob; decision: CaptureDecision } | { status:
  "skipped"; job: QueueJob } >`
- Type130: `Promise<{ job: QueueJob; plan: CaptureMergePlan }>`
- Type131: `Promise<{ job: QueueJob; candidates: CaptureCandidate[]; progress?: boolean }>`
- Type132: `{ expectedKind: "memory" | "maintenance"; rawCandidate: unknown }`
- Type133: `{ candidate?: CaptureCandidate; maintenance?: CaptureCandidate }`
- Type134: `{ candidate: CaptureCandidate; decision?: CaptureDecision }`
- Type135: `{ parameters: ReturnType<CaptureService["buildCorrectionParameters"]>; report:
  ReturnType<typeof captureFailureReport>; snapshot: CaptureSnapshot; candidate: CaptureCandidate;
  outcome: Record<string, unknown>; rejectedMerge: CaptureMergePlan | undefined; hasSiblings?:
  boolean; }`
- Type136: `CaptureMergePlan | undefined`
- Type137: `Promise<QueueJob | undefined>`
- Type138: `CaptureUncertainWrite | undefined`
- Type139: `Promise<{ job: QueueJob; stopped: boolean }>`
- Type140: `CaptureLinkReview | undefined`
- Type141: `Promise<{ job: QueueJob; inputs: Array<{ candidateId: string; review: CaptureLinkReview
  }> }>`
- Type142: `{ candidate: CaptureCandidate; outcome: Record<string, unknown>; review:
  CaptureLinkReview; operation: string; error: unknown; }`
- Type143: `Promise<{ job: QueueJob; needsCorrection: boolean }>`
- Type144: `Promise<"progress" | void>`
- Type145: `Promise<"advance" | "progress" | "deferred">`
- Type146: `CaptureSnapshot | CaptureCheckpointOptions`
- Type147: `{ sessionId?: string; branchId?: string; jobId?: string; limit?: number; }`
- Type148: `{ sessionId?: string; branchId?: string; }`
- Type149: `{ sessionId?: string; branchId?: string } | string`
- Type150: `Promise<NonNullable<PendingConflict["replacement"]>>`
- Type151: `CaptureAdvanceInput | CaptureSnapshot`
- Type152: `Pick<WorkContext, "sessionId" | "branchId">`
- Type153: `(phase: CaptureActivityPhase | undefined) => void`
- Type154: `{ id: number; name: string }[]`
- Type155: `"supersede" | "skip" | "defer"`
- Type156: `{ terms: string[]; truncated: boolean }`
- Type157: `Array<{ item: CaptureResourceReuseItem; occurrence: number }>`
- Type158: `Array<T | { key: string; existingId: number; input: Record<string, never>;
  sourceEntryIds: never[] }>`
- Type159: `Array<{ key: string; id: number }>`
- Type160: `"documents" | "codeArtifacts"`
- Type161: `Array<{ key: string; occurrence: number }>`
- Type162: `string | undefined`
- Type163: `string[] | undefined`
- Type164: `readonly (CaptureCandidate | undefined)[]`
- Type165: `readonly (CaptureDecision | undefined)[]`
- Type166: `readonly unknown[] | undefined`
- Type167: `{ query: string; query_context: string }`
- Type168: `Set<string | undefined>`
- Type169: `(id: string, raw: unknown, reason?: string) => void`
- Type170: `(reason: string) => void`
- Type171: `number[] | undefined`
- Type172: `"reason" | "oldClaim" | "newClaim"`
- Type173: `KnowledgeWritePlan | undefined`
- Type174: `(item: T, index: number) => Promise<R>`
- Type175: `{ userSettings: string; projectSettings: string; }`
- Type176: `"classification" | "recall" | "capture"`
- Type177: `"default" | "project" | "invalid"`
- Type178: `"debug" | "info" | "warning" | "error"`
- Type179: `value is Record<string, unknown>`
- Type180: `ModelSelection | undefined`
- Type181: `{ scope: Scope; scopeSource: ScopeSource }`
- Type182: `Partial< Pick< PersistedUserSettings, | "base_url" | "token_env" | "timeout_ms" |
  "enabled" | "planning_panel" | "capture_mode" | "debug" | "verbosity" | "logging" |
  "log_directory" | "recall_model_timeout_ms" | "recall_concurrency" | "context_limit_tokens" |
  "model" > >`
- Type183: `{ baseUrl: string; tokenEnv?: string }`
- Type184: `"auto" | "observe" | "off"`
- Type185: `"complete" | "legacy-partial" | "summarized"`
- Type186: `number | null`
- Type187: `Omit<CodeArtifact, "code">`
- Type188: `Omit<Document, "content">`
- Type189: `"Organization" | "Individual" | "Team" | "Device" | "System" | "Other"`
- Type190: `"user" | "assistant" | "toolResult"`
- Type191: `Record<string, Record<string, ForgetfulFieldBound>>`
- Type192: `Promise<{ id: number; title: string }[]>`
- Type193: `Promise<"ready" | "progress">`
- Type194: `"classification" | "recall-review" | "capture" | "overlap"`
- Type195: `(view: CompactedConversation) => Promise<void>`
- Type196: `() => unknown`
- Type197: `{ jobId?: string; sessionId?: string; branchId?: string; candidateId?: string; }`
- Type198: `"global" | "project"`
- Type199: `"active" | "all"`
- Type200: `"draft" | "active" | "completed" | "archived"`
- Type201: `"unknown" | "enabled" | "disabled"`
- Type202: `"P0" | "P1" | "P2" | "P3"`
- Type203: `"done" | "doing" | "waiting" | "todo"`
- Type204: `"todo" | "doing" | "waiting" | "done" | "cancelled"`
- Type205: `Record<TaskSegment, number>`
- Type206: `Array<{ key: string; stage: string; reason?: string; count?: number }>`
- Type207: `{ detail: string; retryPending: boolean; key: string }`
- Type208: `| { kind: "completed"; value: T } | { kind: "aborted" } | { kind: "timed-out" } | {
  kind: "failed"; error: unknown }`
- Type209: `"completed"`
- Type210: `"aborted"`
- Type211: `"timed-out"`
- Type212: `"failed"`
- Type213: `{ sessionId: string; branchId: string; entryIds: string[]; finalEntryId?: string;
  snapshotId?: string; }`
- Type214: `void | Promise<void>`
- Type215: `{ action: "supersede" | "skip" | "defer"; reason?: string; evidenceEntryIds?: string[];
  additionalEvidence?: string; additionalEntries?: EvidenceEntry[]; conversation?: readonly
  unknown[]; }`
- Type216: `Map<string, number>`
- Type217: `(options: { baseUrl: string; token?: string; timeoutMs: number; }) => ForgetfulClient`
- Type218: `( client: ForgetfulClient, model: PiMemoryModel, config: ForgetfulConfig, ) =>
  RecallServicePort`
- Type219: `( config: ForgetfulConfig, client: ForgetfulClient | undefined, model: PiMemoryModel |
  undefined, ) => CaptureServicePort | undefined`
- Type220: `( ctx: ExtensionContext, branchId: string, ) => Promise<ExtensionWorkContext> |
  ExtensionWorkContext`
- Type221: `Partial< Pick< LoadConfigOptions, | "userSettingsPath" | "projectSettingsPath" |
  "userPromptDir" | "projectPromptDir" > >`
- Type222: `Partial<Record<PolicyName, string>>`
- Type223: `keyof typeof DEFAULT_MEMORY_POLICIES | "capture" | "overlap"`
- Type224: `"automatic" | "queued"`
- Type225: `"pending" | "retrieval" | "terminal"`
- Type226: `RecallRequest & { sessionContext?: EvidenceEntry[] }`
- Type227: `Map<string, CaptureFeedbackState>`
- Type228: `{ throughTriggerId: number; branches: CaptureBranch[] }`
- Type229: `Map<string, PendingQueuedRecall[]>`
- Type230: `Map<string, AutomaticRecall>`
- Type231: `Map<string, RecallJob>`
- Type232: `readonly (AbortSignal | undefined)[]`
- Type233: `Promise<string | undefined>`
- Type234: `Promise<SetupAuthentication | undefined>`
- Type235: `"context" | "failure" | "no-context"`
- Type236: `{ id: string; prompt: string } | undefined`
- Type237: `Array<{ role: string; content?: unknown }>`
- Type238: `Promise<Model<any> | undefined>`
- Type239: `Model<any> | undefined`
- Type240: `"info" | "warning" | "error"`
- Type241: `"warning" | "error"`
- Type242: `CaptureCheckpointResult | undefined`
- Type243: `AutomaticCaptureJobOutcome | undefined`
- Type244: `Promise<AutomaticCaptureJobOutcome | undefined>`
- Type245: `{ failure?: NonNullable<AutomaticCaptureJobOutcome["failure"]>; recovered: boolean; }`
- Type246: `ReturnType<typeof collectCaptureFeedback>`
- Type247: `{ message?: string; terminalJobIds: string[] }`
- Type248: `(value: unknown) => Memory`
- Type249: `( path: string, method: string, body: unknown, signal: AbortSignal | undefined,
  statuses: number[], ) => Promise<unknown>`
- Type250: `Partial<DocumentInput | CodeArtifactInput>`
- Type251: `DocumentSummary | CodeArtifactSummary`
- Type252: `{ projects: Project[]; total?: number }`
- Type253: `string | URL`
- Type254: `AbortSignal | undefined`
- Type255: `T | undefined`
- Type256: `NonNullable<KnowledgeExpansionResult["failures"]>`
- Type257: `{ operation: string; message: string }[]`
- Type258: `KnowledgeReadServiceOptions | MemoryReader`
- Type259: `Promise<Map<number, Entity>>`
- Type260: `Map<number, Entity>`
- Type261: `({ id: number; title: string }[] | undefined)[]`
- Type262: `( id: number, signal?: AbortSignal, ) => Promise<Memory>`
- Type263: `Promise<T | undefined>`
- Type264: `Record<string, unknown> & { operation: string }`
- Type265: `{ id: number; name: string }`
- Type266: `Array<ToolText | ToolImage>`
- Type267: `"image"`
- Type268: `"text"`
- Type269: `Array<[string, number]>`
- Type270: `Document | CodeArtifact`
- Type271: `"content" | "code"`
- Type272: `{ items: T[]; offset: number; limit: number; total: number; truncated: boolean }`
- Type273: `{ items: unknown[]; offset: number; limit: number; total: number; truncated: boolean;
  next_offset: number }`
- Type274: `{ content: Array<ToolText | ToolImage>; kind: string }`
- Type275: `{ source_repo?: string; source_files?: string[]; encoding_version?: string; }`
- Type276: `(() => Promise<void>) | undefined`
- Type277: `( state: KnowledgeWriteState, ) => Promise<void>`
- Type278: `{ title: string; content: string }`
- Type279: `{ kind: string; key: string; occurrence: number; input: unknown; error: string }`
- Type280: `{ kind: string; key: string; occurrence: number; input: unknown; create: () =>
  Promise<T>; }`
- Type281: `KnowledgeWriteGuard | undefined`
- Type282: `{ document_ids?: number[]; code_artifact_ids?: number[]; }`
- Type283: `{ kind: string; key: string; input: unknown; execute: () => Promise<unknown> }`
- Type284: `T & { occurrence: number }`
- Type285: `Pick< KnowledgeClient, | "getEntity" | "createEntity" | "getDocument" | "createDocument"
  | "getCodeArtifact" | "createCodeArtifact" | "createRelationship" | "linkEntityMemory" |
  "linkMemories" | "updateMemory" >`
- Type286: `{ key: string }[]`
- Type287: `"off" | "info" | "debug"`
- Type288: `{ directory: string; sessionId: string; level: FileLogLevel; onError?: (error: unknown)
  => void; maxFileBytes?: number; maxFiles?: number; maxEventBytes?: number; }`
- Type289: `{ lines: string[]; trace: boolean }`
- Type290: `CompactedMemoryHistory & { summaryMessage: Message }`
- Type291: `CompactedMemoryHistory | undefined`
- Type292: `(history: CompactedMemoryHistory) => Promise<void>`
- Type293: `Promise<number | "progress">`
- Type294: `( context: Context, options: SimpleStreamOptions, ) => Promise<AssistantMessage>`
- Type295: `{ omitThinking?: boolean }`
- Type296: `ToolResultMessage["content"]`
- Type297: `{ replyAllowance: number; triggerTokens: number; targetTokens: number }`
- Type298: `Promise<{ summary: string; count: number }>`
- Type299: `( headers: ProviderHeaders, ) => ProviderHeaders | Promise<ProviderHeaders>`
- Type300: `ModelRegistryPort & { getAvailable?: () => Model<any>[]; }`
- Type301: `readonly { model: Model<any> }[]`
- Type302: `"task" | "compaction"`
- Type303: `() => Promise<number>`
- Type304: `ProviderHeaders | undefined`
- Type305: `MemoryModelHeaderTransform | undefined`
- Type306: `ModelSubmissionTool | ModelReadTool`
- Type307: `PiMemoryModel | undefined`
- Type308: `Project | undefined`
- Type309: `Promise<ProjectInput | undefined>`
- Type310: `Promise<Project | undefined>`
- Type311: `DurableQueueStoreOptions | string`
- Type312: `( state: QueueState, ) => | Promise<{ value: T; changed?: boolean }> | { value: T;
  changed?: boolean }`
- Type313: `WatermarkAdvance | CaptureSnapshot`
- Type314: `WorkContext & { projects?: Project[] }`
- Type315: `Promise<{ job: QueueJob; historyError?: string }>`
- Type316: `Promise<{ history?: NonNullable<SnapshotPayload["historySummary"]>;
  replacedSummaryDigests?: string[]; historyError?: string; }>`
- Type317: `Array<{ sessionId: string; branchId: string }>`
- Type318: `{ sessionId: string; branchId: string }`
- Type319: `(outcomes: Array<{ jobId: string; error: string }>) => void`
- Type320: `{ sessionId: string; branchId: string } | undefined`
- Type321: `QueueCheckpoint | string`
- Type322: `Promise<PendingConflict | undefined>`
- Type323: `"pending" | "handed_off" | "resolved" | "rejected"`
- Type324: `{ // Missing version identifies legacy implicit preservation plans; never execute as
  explicit. planVersion?: 1; requestKey?: string; requestPayload?: string; request?: {
  evidenceEntryIds: string[]; selectedAdditionalEntries: EvidenceEntry[]; reason?: string;
  additionalEvidence?: string; }; // The model's update selection and this plan's actual target are
  distinct from older targets. replacementMemoryId?: number; memoryId?: number; priorMemoryId?:
  number; updateComplete?: boolean; executionError?: string; // Service creation output, separate
  from model-selected manual link operations. autoLinkedMemoryIds?: number[]; completedEntityIds?:
  number[]; completedMemoryIds?: number[]; creationError?: string; input: MemoryInput; candidate:
  unknown; entityIds: number[]; memoryIds: number[]; linksComplete?: boolean; creationAttempted?:
  boolean; knowledgeState?: unknown; }`
- Type325: `Omit<CaptureSnapshot, "entries" | "conversation" | "sourceConversation">`
- Type326: `| "pending" | "running" | "paused" | "complete" | "failed"`
- Type327: `1 | 2`
- Type328: `Record<string, QueueWatermark>`
- Type329: `Pick<CaptureSnapshot, "entries" | "conversation" | "sourceConversation" |
  "historySummary"> & { /** Full source ordering for completed caches; kept outside the bounded
  queue index. */ historyEntryIds?: string[]; /** SHA-256 digests of oversized summary texts
  replaced in place by a shorter condensation. */ replacedSummaryDigests?: string[]; }`
- Type330: `"retire"`
- Type331: `{ throughEntryId: string; entryIds: string[]; } | undefined`
- Type332: `{ throughEntryId: string; entryIds: string[] }`
- Type333: `{ throughEntryId?: string; entryIds?: string[] }`
- Type334: `(stage: string, error: unknown) => string`
- Type335: `NonNullable<ModelRequest["diagnosticContext"]>`
- Type336: `(projectId: number, reason: string) => Promise<boolean>`
- Type337: `(plan: RecallPlan) => void`
- Type338: `() => number`
- Type339: `{ stage: string; debugTrace: string; plannerRejections: string[]; reviewRejections:
  string[]; failedReviewDebug: string | undefined; }`
- Type340: `Promise<KnowledgeExpansionResult | undefined>`
- Type341: `KnowledgeExpansionResult | undefined`
- Type342: `Project[] | undefined`
- Type343: `error is Error & { responseBody: string }`
- Type344: `Memory | undefined`
- Type345: `{ text: string; ids: number[]; knowledgeText: string }`
- Type346: `Record<keyof typeof SOURCE_FIELDS, number[]>`
- Type347: `"Review" | "Planner"`
- Type348: `{ summary: string; reason: string; sources: ReturnType<typeof reviewSources>; }`
- Type349: `(debug: string) => void`
- Type350: `"CLI" | "MCP"`
- Type351: `Promise<SetupHelp | "manual" | undefined>`
- Type352: `(toolName: string, text: string) => boolean`
- Type353: `| { status: "ready"; snapshot: CaptureSnapshotWithStatus } | { status: "skipped";
  reason: string; finalEntryId?: string }`
- Type354: `"ready"`
- Type355: `"skipped"`
- Type356: `MessageRecord | undefined`
- Type357: `EvidenceEntry | undefined`
- Type358: `SnapshotOptions["includeToolEvidence"]`
- Type359: `| ((toolName: string, text: string) => boolean) | undefined`
- Type360: `{ entry: SessionEntry; message: MessageRecord } | undefined`
- Type361: `CaptureHistorySummary | undefined`
- Type362: `Pick< Static<typeof SOURCE_INSPECTION_PARAMETERS>, "offset" | "limit" > & ({ path:
  string; url?: never } | { url: string; path?: never })`
- Type363: `{ status: "ok"; identifier: string; content: string; observedAt: string; /** SHA-256 of
  the complete observed source bytes, before sanitizing or paging. */ contentHash: string;
  sanitized: boolean; page: { offset: number; totalCharacters: number; nextOffset?: number };
  source_repo?: string; source_files?: string[]; source_url?: string; encoding_version?: string; /**
  Describes the observed file bytes, not the repository/index as a whole. */ fileState?: "committed"
  | "modified" | "uncommitted" | "unknown"; provenanceError?: SourceInspectionError; httpStatus?:
  number; } | { status: "error"; observedAt: string; error: SourceInspectionError; source_url?:
  string; httpStatus?: number; httpStatusText?: string; body?: string; }`
- Type364: `"ok"`
- Type365: `{ offset: number; totalCharacters: number; nextOffset?: number }`
- Type366: `"committed" | "modified" | "uncommitted" | "unknown"`
- Type367: `"error"`
- Type368: `{ path: string; dev: number; ino: number }`
- Type369: `SourceInspectionRequest & { url: string }`
- Type370: `Promise<{ bytes: Buffer; status: number; statusText: string; location?: string; }>`

## Signature key

- Signature1: `plan(planId: number, projectId: number, signal: AbortSignal)
  Promise<PlanningResult<PlanningPlan>>`
- Signature2: `task(taskId: number, planId: number, signal: AbortSignal)
  Promise<PlanningResult<PlanningTask>>`
- Signature3: `emptyTaskList(state: PlanningState, hasPlan: boolean, group: PlanningPlanTasks |
  undefined, ctx: RenderContext) string`
- Signature4: `panelPlanTitle(plan: PlanningPlanSummary, more: number, width: number, ctx:
  RenderContext) string`
- Signature5: `panelPlan(state: PlanningState, plan: PlanningPlanSummary, width: number, ctx:
  RenderContext) string[]`
- Signature6: `buildHeaderPills(state: PlanningState, showBack: boolean, ctx: RenderContext)
  HeaderPills`
- Signature7: `wrapMultiline(value: string | null | undefined, fallback: string, width: number,
  text: TextSanitizer) string[]`
- Signature8: `formatDependencyLines(ids: number[], summaries: PlanningTaskSummary[], ctx:
  RenderContext) string[]`
- Signature9: `styleTaskTitle(task: GroupedTask, title: string, selected: boolean, ctx:
  RenderContext) unknown`
- Signature10: `renderTaskRow(task: GroupedTask, selected: boolean, width: number, ctx:
  RenderContext) string`
- Signature11: `renderPlanCard(state: PlanningState, plan: PlanningPlanSummary, width: number, ctx:
  RenderContext) [string, string]`
- Signature12: `-textView(state: PlanningState, top: string[], room: number, inner: number, ctx:
  RenderContext) BrowserView`
- Signature13: `-listView(state: PlanningState, width: number, inner: number, top: string[], room:
  number, ctx: RenderContext) BrowserView`
- Signature14: `renderPlanningPanel(state: PlanningState, width: number, theme: Theme, spinner:
  string) string[]`
- Signature15: `-buildOverview(plans: PlanningPlanSummary[], planTasks: PlanningState["planTasks"],
  selectedPlanId: number | undefined, tasks: PlanningTaskSummary[]) Overview`
- Signature16: `-buildPlanTasksEntry(planId: number, result: PlanningResult<PlanningTaskSummary[]>)
  PlanningPlanTasks`
- Signature17: `+plan(planId: number, projectId: number, signal: AbortSignal)
  Promise<PlanningResult<PlanningPlan>>`
- Signature18: `+task(taskId: number, planId: number, signal: AbortSignal)
  Promise<PlanningResult<PlanningTask>>`
- Signature19: `createPlanningRuntime(ctx: ExtensionContext, config: ForgetfulConfig,
  discoverRepository: () => Promise<string | undefined>) unknown`
- Signature20: `prepareLinkReview(client: ForgetfulClient, memoryId: number, destination: number,
  scope: Scope, overlaps: Memory[], options: { automaticIds?: number[]; beforeRead: () =>
  Promise<void>; includeAttachments?: boolean }) Promise<CaptureLinkReview>`
- Signature21: `validateLinkDecisions(decisions: LinkDecision[], review: CaptureLinkReview, edges:
  Map<string, boolean>, candidateId: string) void`
- Signature22: `authorizedMemory(client: ForgetfulClient, id: number, destination: number, scope:
  Scope) Promise<Memory>`
- Signature23: `executeConnection(review: CaptureLinkReview, operation:
  ConnectionResult["operation"], targetId: number, execute: (markDispatched: () => void) =>
  Promise<unknown>, save: (review: CaptureLinkReview) => Promise<void>) Promise<void>`
- Signature24: `applyLinkReview(client: ForgetfulClient, destination: number, scope: Scope, initial:
  CaptureLinkReview, save: (review: CaptureLinkReview) => Promise<void>, beforeWrite: () =>
  Promise<void>, assertCanWrite: () => void) Promise<CaptureLinkReview>`
- Signature25: `readAttachmentRecords(client: ForgetfulClient, memory: Memory, beforeRead: () =>
  Promise<void>) Promise<{ documents: Document[]; codeArtifacts: CodeArtifact[] }>`
- Signature26: `preparePreviousConnections(client: ForgetfulClient, expected: Memory,
  _replacementId: number, _destination: number, beforeRead: () => Promise<void>)
  Promise<PreviousConnections>`
- Signature27: `preserveConnections(client: ForgetfulClient, initial: CaptureLinkReview,
  beforeWrite: () => Promise<void>, save: (review: CaptureLinkReview) => Promise<void>,
  assertCanWrite: () => void) Promise<CaptureLinkReview>`
- Signature28: `collectMergeConnections(client: ForgetfulClient, memories: Memory[], previous:
  MergeConnections) Promise<MergeConnections>`
- Signature29: `requireResourceScope(id: number, projectId: number | null | undefined, kind: string,
  access: MergeAccess) void`
- Signature30: `checkMergeAttachments(client: ForgetfulClient, plan: Pick<MergeConnections,
  "documentIds" | "codeArtifactIds" | "fileIds">, access: MergeAccess) Promise<void>`
- Signature31: `preflightMergeConnections(client: ForgetfulClient, plan: MergeConnections, access:
  MergeAccess) Promise<void>`
- Signature32: `preserveMergeConnections(client: ForgetfulClient, replacementId: number, plan:
  MergeConnections, options: MergeExecution) Promise<void>`
- Signature33: `-policyFor(snapshot: CaptureSnapshot, purpose: "capture" | "overlap" |
  "overlapBatch", limits: ForgetfulFieldLimits) string`
- Signature34: `-addConflict(job: QueueJob, candidate: CaptureCandidate, destinationProjectId:
  number, decision: CaptureDecision, reason: string, oldMemory: Memory, replacementId: number)
  Promise<PendingConflict>`
- Signature35: `-checkpointOutcome(job: QueueJob, candidateId: string, outcome: unknown)
  Promise<QueueJob>`
- Signature36: `-destinationProjects(candidate: CaptureCandidate, context: WorkContext)
  Promise<number[]>`
- Signature37: `-validateDecisionReuse(decision: CaptureDecision, candidateId: string, batch:
  boolean) void`
- Signature38: `-validateDecision(decision: CaptureDecision, candidate: CaptureCandidate, _overlaps:
  Memory[], batch: unknown, _neighborhood: CaptureNeighborhood) void`
- Signature39: `-createMemory(job: QueueJob, candidate: CaptureCandidate, destination: number,
  projectIds: unknown, replacement: unknown) Promise<MemoryCreateResult>`
- Signature40: `-isResourceInDestination(knowledge: KnowledgeClient, kind: CaptureResourceKind, id:
  number, destination: number) Promise<boolean>`
- Signature41: `-verifySiblingResourceScope(job: QueueJob, destination: number, kind:
  CaptureResourceKind, item: ResolvedReuseSelection) Promise<void>`
- Signature42: `-preflightReuseSelections(job: QueueJob, destination: number, decision:
  CaptureDecision | undefined, localState: Record<string, unknown>) Promise<Map<CaptureResourceKind,
  ResolvedReuseSelection[]>>`
- Signature43: `-verifyEnrichmentTargetScope(job: QueueJob, destination: number, memoryId: number)
  Promise<void>`
- Signature44: `-writeKnowledge(job: QueueJob, candidate: CaptureCandidate, destination: number,
  memoryId: number, baseOutcome: Record<string, unknown>, finalStage: "created" | "skipped" |
  "replacement-created", existingMemory: Memory) Promise<QueueJob>`
- Signature45: `-supersessionAlreadyApplied(job: QueueJob, oldMemoryId: number, replacementId:
  number | undefined, destination: number) Promise<boolean>`
- Signature46: `-applySupersession(job: QueueJob, oldMemory: Memory, replacementId: number |
  undefined, reason: string, destination: number) Promise<"applied" | "already">`
- Signature47: `-finishSupersession(job: QueueJob, candidate: CaptureCandidate, destination: number,
  oldMemory: Memory, replacementId: number, reason: string, decision: CaptureDecision)
  Promise<QueueJob>`
- Signature48: `-processReplacementCheckpoint(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown>) Promise<QueueJob>`
- Signature49: `-processKnowledgeCheckpoint(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown>) Promise<QueueJob>`
- Signature50: `-loadOverlaps(job: QueueJob, candidate: CaptureCandidate, outcome: Record<string,
  unknown> | undefined, destination: number) Promise< | { status: "ready"; job: QueueJob; outcome:
  Record<string, unknown> | undefined; overlaps: Memory[]; } | { status: "skipped"; job: QueueJob }
  >`
- Signature51: `-neighborhoodEntities(job: QueueJob, candidate: CaptureCandidate, destination:
  number) Promise<{ entities: Entity[]; truncated: boolean }>`
- Signature52: `-existingNeighborhood(job: QueueJob, candidate: CaptureCandidate, destination:
  number) Promise<CaptureNeighborhood>`
- Signature53: `-decideOverlap(job: QueueJob, candidate: CaptureCandidate, outcome: Record<string,
  unknown> | undefined, overlaps: Memory[], destination: number) Promise< | { status: "ready"; job:
  QueueJob; decision: CaptureDecision } | { status: "skipped"; job: QueueJob } >`
- Signature54: `-recordEscalation(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision, reason: string, oldMemory: Memory, outcomeReason: string)
  Promise<QueueJob>`
- Signature55: `-supersedeCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  overlaps: Memory[], decision: CaptureDecision) Promise<QueueJob>`
- Signature56: `-readMaintenanceTargets(job: QueueJob, ids: number[], destination: number)
  Promise<Memory[]>`
- Signature57: `-preflightRetirement(job: QueueJob, candidateId: string, destination: number, ids:
  number[]) Promise<void>`
- Signature58: `-composeMerge(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision) Promise<{ job: QueueJob; plan: CaptureMergePlan }>`
- Signature59: `-verifyRequestedMerge(job: QueueJob, outcome: Record<string, unknown> | undefined,
  replacementId: number, destination: number) Promise<void>`
- Signature60: `-finishMerge(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision, plan: CaptureMergePlan, replacementId: number) Promise<QueueJob>`
- Signature61: `-mergeCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision) Promise<QueueJob>`
- Signature62: `-retireCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision) Promise<QueueJob>`
- Signature63: `-equivalentMemory(job: QueueJob, candidateId: string, destination: number)
  Promise<Memory>`
- Signature64: `-skipCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  overlaps: Memory[], decision: CaptureDecision) Promise<QueueJob>`
- Signature65: `-applyDecision(job: QueueJob, candidate: CaptureCandidate, destination: number,
  overlaps: Memory[], decision: CaptureDecision) Promise<QueueJob>`
- Signature66: `-processCandidate(job: QueueJob, candidate: CaptureCandidate, outcome: unknown)
  Promise<QueueJob>`
- Signature67: `-correctionDraftCandidate(candidate: CaptureCandidate, rejectedMerge:
  CaptureMergePlan | undefined, allowMaintenance: boolean) unknown`
- Signature68: `-savedCorrectedCandidate(candidate: CaptureCandidate, corrected: { candidate:
  CaptureCandidate; decision?: CaptureDecision }, rejectedMerge: CaptureMergePlan | undefined)
  CaptureCandidate`
- Signature69: `-correctedCaptureOutcome(outcome: Record<string, unknown>, corrected: { candidate:
  CaptureCandidate; decision?: CaptureDecision }, rejectedMerge: CaptureMergePlan | undefined,
  savedCandidate: CaptureCandidate) Record<string, unknown>`
- Signature70: `-saveCorrectableFailure(job: QueueJob, candidate: CaptureCandidate, error: unknown)
  Promise<QueueJob | undefined>`
- Signature71: `-recordCandidateFailure(currentJob: QueueJob, candidate: CaptureCandidate, error:
  unknown, result: CaptureCheckpointResult) Promise<void>`
- Signature72: `-pauseCandidate(job: QueueJob, error: CapturePause, result: CaptureCheckpointResult)
  Promise<void>`
- Signature73: `-correctCandidateFailures(job: QueueJob, candidates: CaptureCandidate[], result:
  CaptureCheckpointResult) Promise<{ job: QueueJob; stopped: boolean }>`
- Signature74: `-processCandidates(job: QueueJob, candidates: CaptureCandidate[], result:
  CaptureCheckpointResult) Promise<{ job: QueueJob; stopped: boolean }>`
- Signature75: `-processOrderedCandidates(job: QueueJob, candidates: CaptureCandidate[], ordered:
  CaptureCandidate[], result: CaptureCheckpointResult) Promise<{ job: QueueJob; stopped: boolean }>`
- Signature76: `-refreshLinkReview(current: QueueJob, candidates: CaptureCandidate[], outcome:
  Record<string, unknown>, mode: CaptureMode, prior: CaptureLinkReview | undefined)
  Promise<CaptureLinkReview>`
- Signature77: `-migrateLegacyLinkReview(job: QueueJob, candidateId: string, outcome: Record<string,
  unknown>) Promise<QueueJob>`
- Signature78: `-planLinkReviews(job: QueueJob, candidates: CaptureCandidate[], inputs: Array<{
  candidateId: string; review: CaptureLinkReview }>) Promise<QueueJob>`
- Signature79: `-previousSupersessionCompleted(job: QueueJob, outcome: Record<string, unknown>,
  review: CaptureLinkReview) Promise<boolean>`
- Signature80: `-finishReviewedSupersession(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown>) Promise<QueueJob>`
- Signature81: `-runBranchWorker(branch: CaptureBranch, budget: number, result:
  CaptureCheckpointResult) Promise<void>`
- Signature82: `-recordBranchFailure(job: QueueJob, result: CaptureCheckpointResult, error: unknown,
  started: number) Promise<void>`
- Signature83: `-checkpointBranch(branch: CaptureBranch, budget: number)
  Promise<CaptureCheckpointResult>`
- Signature84: `-appendCheckpointResult(total: CaptureCheckpointResult, result:
  CaptureCheckpointResult) void`
- Signature85: `pendingConflicts(optionsOrSession: { sessionId?: string; branchId?: string } |
  string, branchId: string) Promise<CapturePendingConflict[]>`
- Signature86: `-rejectConflict(conflict: PendingConflict, input: ResolveConflictInput)
  Promise<CaptureResolveResult>`
- Signature87: `-selectResolutionEvidence(conflict: PendingConflict, input: ResolveConflictInput,
  additionalIds: string[]) string[]`
- Signature88: `-validateResolutionEvidence(conflict: PendingConflict, input: ResolveConflictInput)
  ConflictResolutionEvidence`
- Signature89: `-markConflictResolved(conflictId: string, resolution: unknown)
  Promise<CaptureResolveResult>`
- Signature90: `-planConflictReplacement(conflict: PendingConflict, candidate: CaptureCandidate,
  evidence: ConflictResolutionEvidence, context: WorkContext, current: Memory, requestPayload:
  string, conversation: readonly unknown[]) Promise<NonNullable<PendingConflict["replacement"]>>`
- Signature91: `-updateResolutionReplacement(conflict: PendingConflict, replacementId: number)
  Promise<void>`
- Signature92: `-linkResolutionEntity(conflict: PendingConflict, replacementId: number, id: number)
  Promise<void>`
- Signature93: `-applyConflictResolution(conflict: PendingConflict, evidence:
  ConflictResolutionEvidence, target: ConflictResolutionTarget, requestPayload: string,
  conversation: readonly unknown[]) Promise<CaptureResolveResult>`
- Signature94: `-resolveConflictOwned(conflictId: string, input: ResolveConflictInput)
  Promise<CaptureResolveResult>`
- Signature95: `resolveConflict(conflictId: string, input: ResolveConflictInput)
  Promise<CaptureResolveResult>`
- Signature96: `savedKnowledgeReceiptId(state: Record<string, unknown> | undefined, kind:
  CaptureResourceKind, resourceKey: string, occurrence: unknown) number | undefined`
- Signature97: `executableReuseSlots(decision: CaptureDecision | undefined, kind:
  CaptureResourceKind, localState: Record<string, unknown>) Array<{ item: CaptureResourceReuseItem;
  occurrence: number }>`
- Signature98: `resolveReuseSelections(job: QueueJob, kind: CaptureResourceKind, selected:
  CaptureResourceReuseItem[], localState: Record<string, unknown>) ResolvedReuseSelection[]`
- Signature99: `pendingReuseDependencies(job: QueueJob, decision: CaptureDecision, localState:
  Record<string, unknown> | undefined) string[]`
- Signature100: `candidateReuseDependencies(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown> | undefined) string[]`
- Signature101: `validateReuseItem(item: CaptureResourceReuseItem, candidateId: string, batch:
  boolean) void`
- Signature102: `assertAttachmentKeysReceipted(state: Record<string, unknown>, kind: "documents" |
  "codeArtifacts", keys: string[], label: string) void`
- Signature103: `assertReceiptedAttachmentsRetained(state: Record<string, unknown>, kind:
  "documents" | "codeArtifacts", candidate: CaptureCandidate, decision: CaptureDecision | undefined)
  void`
- Signature104: `validateMergeAttachmentCorrection(outcome: Record<string, unknown>, candidate:
  CaptureCandidate, decision: CaptureDecision | undefined) void`
- Signature105: `correctedDecisionForOutcome(outcome: Record<string, unknown>, correctedDecision:
  CaptureDecision | undefined, protectedReceipts: boolean) CaptureDecision | undefined`
- Signature106: `sharedSourceEvidence(candidates: CaptureCandidate[], snapshot: CaptureSnapshot)
  EvidenceEntry[]`
- Signature107: `eligibleCandidate(value: unknown, snapshot: CaptureSnapshot, index: number,
  expectedKind: "memory" | "maintenance") CandidateValidation<CaptureCandidate>`
- Signature108: `allocateCandidateId(suppliedId: string | undefined, index: number, seenIds:
  Set<string>, suppliedIds: Set<string | undefined>) string`
- Signature109: `parseCandidates(value: unknown, snapshot: CaptureSnapshot, onCandidate: (id:
  string, raw: unknown, reason?: string) => void) CandidateExtraction`
- Signature110: `captureCandidateSubmission(snapshot: CaptureSnapshot, recordRejection: (reason:
  string) => void) ModelSubmissionTool`
- Signature111: `memoryInput(candidate: CaptureCandidate, projectIds: number[], context:
  WorkContext) MemoryInput`
- Signature112: `captureKnowledgePlan(candidate: CaptureCandidate, destination: number, memoryId:
  number, context: WorkContext, existingMemory: Memory, operationId: unknown, entityMemoryKeys:
  string[]) KnowledgeWritePlan | undefined`
- Signature113: `readPromptDirectory(path: string, trusted: boolean, warnings: string[])
  Promise<PromptOverlays>`
- Signature114: `mergePrompts(globalPrompts: PromptOverlays, projectPrompts: PromptOverlays)
  PromptOverlays`
- Signature115: `resolveScope(projectData: JsonReadResult, projectPath: string, trusted: boolean,
  warnings: string[]) { scope: Scope; scopeSource: ScopeSource }`
- Signature116: `+obsolete(id: number, reason: string, replacementId: number, signal: AbortSignal)
  Promise<void>`
- Signature117: `+supersede(id: number, replacementId: number, reason: string, signal: AbortSignal)
  Promise<void>`
- Signature118: `+updateEntity(id: number, input: Partial<EntityInput>, signal: AbortSignal)
  Promise<Entity>`
- Signature119: `+createRelationship(input: EntityRelationshipInput, signal: AbortSignal)
  Promise<EntityRelationship>`
- Signature120: `+updateDocument(id: number, input: Partial<DocumentInput>, signal: AbortSignal)
  Promise<Document>`
- Signature121: `+listCodeArtifacts(projectId: number, signal: AbortSignal)
  Promise<CodeArtifactSummary[]>`
- Signature122: `+updateCodeArtifact(id: number, input: Partial<CodeArtifactInput>, signal:
  AbortSignal) Promise<CodeArtifact>`
- Signature123: `+updateMemory(id: number, input: Partial<MemoryInput>, signal: AbortSignal)
  Promise<Memory>`
- Signature124: `taskSegments(tasks: PlanningTaskSummary[], fallbackCount: unknown, maxSegments:
  unknown) TaskSegment[]`
- Signature125: `boundedWait(promise: Promise<T>, signals: readonly (AbortSignal | undefined)[],
  timeoutMs: number) Promise<BoundedWaitOutcome<T>>`
- Signature126: `automaticRecallTerminalText(result: RecallResult, kind: "automatic" | "queued",
  resultInHistory: unknown) string`
- Signature127: `recordRecallActivity(runtime: Runtime, result: RecallResult, ctx: ExtensionContext,
  elapsedMs: number) void`
- Signature128: `conflictBelongsToActiveBranch(conflict: Record<string, unknown>, runtime: Runtime,
  ctx: ExtensionContext) boolean`
- Signature129: `discoverWorkContext(pi: ExtensionAPI, ctx: ExtensionContext, branchId: string)
  Promise<ExtensionWorkContext>`
- Signature130: `log(ctx: ExtensionContext, config: ForgetfulConfig, message: string, level:
  Verbosity, fileMessage: unknown) void`
- Signature131: `logFailure(ctx: ExtensionContext, config: ForgetfulConfig, message: string, error:
  unknown, level: "warning" | "error") void`
- Signature132: `readCaptureOutcome(capture: CaptureServicePort, runtime: Runtime, jobId: string,
  checkpointResult: CaptureCheckpointResult) Promise<AutomaticCaptureJobOutcome | undefined>`
- Signature133: `updateDocument(documentId: number, input: Partial<DocumentInput>, signal:
  AbortSignal) unknown`
- Signature134: `updateCodeArtifact(artifactId: number, input: Partial<CodeArtifactInput>, signal:
  AbortSignal) unknown`
- Signature135: `supersede(id: number, replacementId: number, reason: string, signal: AbortSignal)
  Promise<void>`
- Signature136: `obsolete(id: number, reason: string, replacementId: number, signal: AbortSignal)
  Promise<void>`
- Signature137: `#request(pathOrUrl: string | URL, method: string, body: unknown, callerSignal:
  AbortSignal | undefined, expectedStatuses: number[]) Promise<unknown>`
- Signature138: `-throwResponseError(response: Response, method: string, url: URL, signal:
  AbortSignal, maxBytes: number) Promise<never>`
- Signature139: `parseSearchPayload(payload: unknown, fallbackQuery: string, requireMetadata:
  unknown) MemorySearchResult`
- Signature140: `-findRelationships(entities: Entity[], request: ExpansionContext)
  Promise<RelationshipExpansion[]>`
- Signature141: `-collectRelationships(entities: Entity[], request: ExpansionContext)
  Promise<EntityRelationship[]>`
- Signature142: `-resolveRelationshipEndpoints(entities: Entity[], relationships:
  EntityRelationship[], request: ExpansionContext) Promise<Map<number, Entity>>`
- Signature143: `-formatRelationships(entities: Entity[], relationships: EntityRelationship[],
  endpoints: Map<number, Entity>, request: KnowledgeExpansionRequest) RelationshipExpansion[]`
- Signature144: `-findEntityMemories(entities: Entity[], request: ExpansionContext)
  Promise<LinkedMemoryExpansion[]>`
- Signature145: `-collectEntityMemories(entities: Entity[], linked: ({ id: number; title: string }[]
  | undefined)[], request: ExpansionContext) Promise<LinkedMemoryExpansion[]>`
- Signature146: `-formatExpansion(entities: Entity[], relationships: RelationshipExpansion[],
  linkedMemories: LinkedMemoryExpansion[], attachments: Attachments) KnowledgeExpansionResult`
- Signature147: `resolveWriteProject(client: ForgetfulClient, context: KnowledgeToolContext,
  requested: number | undefined, signal: AbortSignal) Promise<ResolvedWriteProject>`
- Signature148: `assertReadMemory(client: ForgetfulClient, id: number, context:
  KnowledgeToolContext, signal: AbortSignal) Promise<Memory>`
- Signature149: `assertReadEntity(knowledge: KnowledgeClient, id: number, context:
  KnowledgeToolContext, signal: AbortSignal) Promise<Entity>`
- Signature150: `executeKnowledgeRead(client: ForgetfulClient, rawRequest: KnowledgeReadRequest,
  context: KnowledgeToolContext, signal: AbortSignal) Promise<KnowledgeToolResult>`
- Signature151: `updateProvenance(existing: Provenance, request: Record<string, unknown>, context:
  KnowledgeToolContext, destinationProjectId: number) Provenance`
- Signature152: `memoryInProject(client: ForgetfulClient, memoryId: number, projectId: number,
  signal: AbortSignal, editable: unknown) Promise<Memory>`
- Signature153: `entityInProject(knowledge: KnowledgeClient, entityId: number, projectId: number,
  signal: AbortSignal, editable: unknown) Promise<Entity>`
- Signature154: `hydrateEntities(knowledge: KnowledgeClient, candidates: Entity[], signal:
  AbortSignal) Promise<Entity[]>`
- Signature155: `validateAttachments(knowledge: KnowledgeClient, projectId: number, request:
  Record<string, unknown>, signal: AbortSignal) Promise<void>`
- Signature156: `createMemory(client: ForgetfulClient, request: Record<string, unknown>, context:
  KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite: (() =>
  Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature157: `createEntity(knowledge: KnowledgeClient, request: Record<string, unknown>, context:
  KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite: (() =>
  Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature158: `createDocument(knowledge: KnowledgeClient, request: Record<string, unknown>,
  context: KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite:
  (() => Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature159: `createCodeArtifact(knowledge: KnowledgeClient, request: Record<string, unknown>,
  context: KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite:
  (() => Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature160: `executeKnowledgeWrite(client: ForgetfulClient, rawRequest: KnowledgeWriteRequest,
  context: KnowledgeToolContext, signal: AbortSignal, beforeWrite: () => Promise<void>,
  checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature161: `constructor(client: WriteClient, readMemory: KnowledgeMemoryReader, assertCanWrite:
  () => void) unknown`
- Signature162: `-recordCreateFailure(attempt: string, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, error: unknown) Promise<void>`
- Signature163: `-createOnce(operation: { kind: string; key: string; occurrence: number; input:
  unknown; create: () => Promise<T>; }, plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, beforeWrite: KnowledgeWriteGuard | undefined) Promise<T>`
- Signature164: `-writeEntity(resource: ResourceSlot<KnowledgeEntityPlan>, plan: KnowledgeWritePlan,
  state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal | undefined,
  beforeWrite: KnowledgeWriteGuard | undefined) Promise<Entity>`
- Signature165: `-writeEntities(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature166: `-writeDocument(resource: ResourceSlot<KnowledgeDocumentPlan>, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<Document>`
- Signature167: `-writeDocuments(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature168: `-writeCodeArtifact(resource: ResourceSlot<KnowledgeCodeArtifactPlan>, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<CodeArtifact>`
- Signature169: `-writeCodeArtifacts(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature170: `-requestedAttachmentIds(plan: KnowledgeWritePlan, state: KnowledgeWriteState)
  KnowledgeAttachmentIds`
- Signature171: `-writeConnection(operation: { kind: string; key: string; input: unknown; execute:
  () => Promise<unknown> }, plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, beforeWrite: KnowledgeWriteGuard | undefined) Promise<void>`
- Signature172: `-writeAttachments(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature173: `-writeRelationship(resource: ResourceSlot<KnowledgeRelationshipPlan>, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<EntityRelationship>`
- Signature174: `-writeRelationships(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature175: `-writeEntityMemoryLink(resource: KnowledgeEntityMemoryLinkPlan, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<void>`
- Signature176: `-writeEntityMemoryLinks(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature177: `-writeLinkedMemory(linkedMemoryId: number, plan: KnowledgeWritePlan, state:
  KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite:
  KnowledgeWriteGuard | undefined) Promise<void>`
- Signature178: `-writeLinkedMemories(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature179: `execute(plan: KnowledgeWritePlan, previous: Partial<KnowledgeWriteState>,
  checkpoint: KnowledgeWriteCheckpoint, signal: AbortSignal, beforeWrite: KnowledgeWriteGuard)
  Promise<KnowledgeWriteState>`
- Signature180: `stateWithNumber(values: KnowledgeWriteReceipt[], key: string, id: number,
  occurrence: number) void`
- Signature181: `constructor(model: Model<any>, task: Message, settings: CompactionSettings,
  contextLimitTokens: unknown, initialHistory: CompactedMemoryHistory & { summaryMessage: Message })
  unknown`
- Signature182: `prepare(context: Context, signal: AbortSignal, sessionId: string | undefined,
  complete: SummaryCompletion, onCompacted: (history: CompactedMemoryHistory) => Promise<void>)
  Promise<number>`
- Signature183: `prepareCapture(context: Context, signal: AbortSignal, sessionId: string |
  undefined, complete: SummaryCompletion, onCompacted: (history: CompactedMemoryHistory) =>
  Promise<void>) Promise<"ready" | "progress">`
- Signature184: `-prepareContext(context: Context, signal: AbortSignal, sessionId: string |
  undefined, complete: SummaryCompletion, onCompacted: (history: CompactedMemoryHistory) =>
  Promise<void>, maxChunks: unknown) Promise<number | "progress">`
- Signature185: `-applySummary(context: Context, summary: string, lastRecord: Message, previousSize:
  number) number`
- Signature186: `evidenceMessage(record: unknown, label: string, timestamp: number, options: {
  omitThinking?: boolean }) UserMessage`
- Signature187: `assertFits(context: Context, model: Model<any>, output: number, contextWindow:
  number) void`
- Signature188: `outputCeiling(model: Model<any>, settings: typeof DEFAULT_COMPACTION_SETTINGS,
  requestedMaxTokens: unknown) number`
- Signature189: `summaryReplyAllowance(model: Model<any>, settings: typeof
  DEFAULT_COMPACTION_SETTINGS) number`
- Signature190: `shouldCondenseSummary(summary: string, model: Model<any>, settings: typeof
  DEFAULT_COMPACTION_SETTINGS) boolean`
- Signature191: `resolvedOutputAllowance(context: Context, model: Model<any>, contextWindow: number,
  settings: typeof DEFAULT_COMPACTION_SETTINGS, requestedMaxTokens: unknown) number`
- Signature192: `condenseMemorySummary(previousSummary: string, options:
  MemoryHistorySummaryOptions) Promise<string>`
- Signature193: `summarizeMemoryHistory(messages: Message[], options: MemoryHistorySummaryOptions,
  previousSummary: string) Promise<{ summary: string; count: number }>`
- Signature194: `+complete(model: Model<any>, context: Context, options: ModelsSimpleStreamOptions)
  Promise<AssistantMessage>`
- Signature195: `constructor(registry: ModelRegistryPort, selection: ModelSelection, options:
  PiMemoryModelOptions) unknown`
- Signature196: `-completeAttempt(model: Model<any>, context: Context, options:
  ModelsSimpleStreamOptions, request: ModelRequest, deadline: RequestDeadline, attempt: number,
  kind: "task" | "compaction") Promise<AssistantMessage>`
- Signature197: `-executeRead(read: ModelReadTool, call: ToolCall, request: ModelRequest, deadline:
  RequestDeadline) Promise<ToolResultMessage>`
- Signature198: `-completeWithSubmission(model: Model<any>, context: Context, options:
  ModelsSimpleStreamOptions, request: ModelRequest, deadline: RequestDeadline, prepare: () =>
  Promise<number>) Promise<unknown>`
- Signature199: `ensureCompletionFinished(response: AssistantMessage, request: ModelRequest,
  timedOut: boolean, allowToolUse: boolean) void`
- Signature200: `requestOptions(model: Model<any>, sessionId: string | undefined, transformHeaders:
  MemoryModelHeaderTransform | undefined, signal: AbortSignal) ModelsSimpleStreamOptions`
- Signature201: `appendCallCountCorrection(context: Context, response: AssistantMessage, calls:
  ToolCall[], submissionName: string, base: string, readNames: string[]) void`
- Signature202: `throwRequestFailure(error: unknown, request: ModelRequest, timedOut: boolean,
  timeoutMs: number) never`
- Signature203: `resolveMemoryModel(registry: ModelRegistryPort, selection: ModelSelection |
  undefined, options: PiMemoryModelOptions) PiMemoryModel | undefined`
- Signature204: `promptExistingProject(client: ForgetfulClient, ctx: ExtensionContext, repoName:
  string) Promise<Project | undefined>`
- Signature205: `initialiseProject(client: ForgetfulClient, ctx: ExtensionContext, repoName: string,
  ensureCurrent: () => Promise<void>) Promise<Project | undefined>`
- Signature206: `initialiseProjectForAgent(client: ForgetfulClient, ctx: ExtensionContext, repoName:
  string, input: AgentProjectInitInput, ensureCurrent: () => Promise<void>) Promise<Project>`
- Signature207: `resolveBranchId(sessionId: string, activeEntryIds: readonly string[],
  fallbackBranchId: string) Promise<string>`
- Signature208: `cancel(jobId: string, interruptedModelCall: unknown, uncertainWrite: string)
  Promise<void>`
- Signature209: `-compactJobSnapshot(job: StoredQueueJob, conversation: CompactedConversation)
  Promise<void>`
- Signature210: `pendingConflicts(identity: QueueIdentity, sessionId: string, branchId: string)
  Promise<PendingConflict[]>`
- Signature211: `listPendingConflicts(identity: QueueIdentity, sessionId: string, branchId: string)
  Promise<PendingConflict[]>`
- Signature212: `updateConflict(conflictId: string, patch: Partial<PendingConflict>)
  Promise<PendingConflict>`
- Signature213: `constructor(client: ForgetfulClient, model: MemoryModelClient, options:
  RecallServiceOptions) unknown`
- Signature214: `-recallReadTool(request: RecallRequest, resolution: ScopeResolution, candidates:
  RecallResult) ModelReadTool`
- Signature215: `-finishFailure(request: RecallRequest, deadline: DeadlineSignal, error: unknown,
  trace: { stage: string; debugTrace: string; plannerRejections: string[]; reviewRejections:
  string[]; failedReviewDebug: string | undefined; }) RecallResult`
- Signature216: `-finishReview(output: unknown, candidates: RecallResult, recallPolicy: string,
  debugTrace: string, searchFailed: boolean, reviewRejections: string[]) RecallResult`
- Signature217: `-optionalKnowledge(memories: Memory[], entityNames: string[], scope: Scope,
  projectId: number | undefined, signal: AbortSignal) Promise<KnowledgeExpansionResult | undefined>`
- Signature218: `-resultWithKnowledge(result: RecallResult, expansion: KnowledgeExpansionResult |
  undefined, knowledgeText: string) RecallResult`
- Signature219: `-authorizeProjectSelection(request: RecallRequest, deadline: DeadlineSignal, plan:
  RecallPlan) Promise<string | undefined>`
- Signature220: `-requestsDifferentProject(request: RecallRequest, plan: RecallPlan, scope: Scope)
  boolean`
- Signature221: `-searchMemories(request: RecallRequest, plan: RecallPlan, scope: Scope, resolution:
  ScopeResolution, deadline: DeadlineSignal) Promise<SearchOutcome>`
- Signature222: `-searchRequest(query: string, plan: RecallPlan, context: WorkContext, scope: Scope,
  resolution: ScopeResolution) SearchRequest`
- Signature223: `-resolveScope(context: WorkContext, scope: Scope, selectedId: number | undefined,
  supplied: Project[] | undefined, signal: AbortSignal) Promise<ScopeResolution>`
- Signature224: `formatRecall(memories: Memory[], entities: string[], recallPolicy: string,
  expansion: KnowledgeExpansionResult) { text: string; ids: number[]; knowledgeText: string }`
- Signature225: `reviewValidationDebug(value: unknown, candidates: RecallResult, mismatchDirection:
  string | undefined) string`
- Signature226: `recallReviewSubmission(candidates: RecallResult, rejections: string[], setDebug:
  (debug: string) => void) ModelSubmissionTool`
- Signature227: `deltaStartIndex(branch: SessionEntry[], afterEntryId: string | null | undefined,
  baselineEntryId: string | null | undefined) number | undefined`
- Signature228: `compactCaptureSnapshot(snapshot: CaptureSnapshot, view: CompactedConversation)
  CaptureSnapshot`

## Extraction warnings

- `Unresolved or out-of-scope base: ActivityLoader -> Loader`
- `Unresolved or out-of-scope base: CaptureProgress -> Error`
- `Unresolved or out-of-scope base: CaptureSelectionError -> Error`
- `Unresolved or out-of-scope base: ContextWindowError -> Error`
- `Unresolved or out-of-scope base: ForgetfulAbortError -> Error`
- `Unresolved or out-of-scope base: ForgetfulHttpError -> Error`
- `Unresolved or out-of-scope base: ForgetfulSchemaError -> Error`
- `Unresolved or out-of-scope base: ForgetfulTimeoutError -> Error`
- `Unresolved or out-of-scope base: InvalidCaptureOutput -> Error`
- `Unresolved or out-of-scope base: MergeWriteUncertain -> Error`
- `Unresolved or out-of-scope base: ModelSubmissionError -> Error`
- `Unresolved or out-of-scope base: ModelTaskPause -> Error`
- `Unresolved or out-of-scope base: PlanBrowser -> Component`
- `Unresolved or out-of-scope base: PlanningReadFailure -> Error`
- `Unresolved or out-of-scope base: ProjectInitError -> Error`
- `Unresolved or out-of-scope base: QueueBusyError -> Error`
- `Unresolved or out-of-scope base: QueueJobMetadata -> Omit<QueueJob, "snapshot">`
- `Unresolved or out-of-scope base: ReviewValidationError -> Error`

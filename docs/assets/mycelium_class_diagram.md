# Mermaid class diagrams

Declared types and signatures; unknown types are `unknown`. Receivers are omitted.
Fields are associations, not lifetime ownership. Calls are static heuristic estimates.
Members and connections within each view are uncapped.
Parallel arrows are summarized.
Cross-diagram relationships are retained in the complete relationship list.

Included: 298 boxes. Calls without in-scope endpoints: 0.

## Test filtering

Mode: exclude.
Saved detector version: 2.
Test paths: `scripts/forgetful-test-server.py`, `test`.
Keep paths: none.
Calls removed by test filtering: 838. Type relationships removed: 201.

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
- `test/capture-validation-changes.test.ts`: 26 source occurrences (test-path).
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
        projects(signal: AbortSignal) Type6
        plans(projectId: number, signal: AbortSignal, filter: PlanFilter) Type7
        tasks(planId: number, signal: AbortSignal) Type8
        plan(Signature1)
        task(Signature2)
    }
    class c0006["src/adapters/forgetful/planning.ts"] {
        <<module>>
        object(value: unknown, field: string) Type9
        invalid(field: string, expected: string) never
        integer(value: unknown, field: string, min: unknown) number
        string(value: unknown, field: string) string
        nullableString(value: unknown, field: string) Type10
        optionalExternalRef(data: Type9) Type11
        boolean(value: unknown, field: string) boolean
        choice(value: unknown, field: string, values: readonly T[]) T
        parent(value: unknown, field: string, expected: number) number
        list(payload: unknown, key: string, parse: Type12) T[]
        taskRecord(data: Type9, planId: number) PlanningTaskRecord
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
        alias: Type13
        type: Type14
        type: Type15
        type: Type16
        projectId: number
        type: Type17
        planId: number
        type: Type18
        taskId: number
        type: Type19
        type: Type20
        type: Type21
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
        alias: Type22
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
        joinLeftRight(left: string, right: string, width: number) Type23
        spinnerMessage(message: string, ctx: RenderContext) string
        emptyTaskList(Signature3)
        panelPlanTitle(Signature4)
        panelPlan(Signature5)
        renderCompactPanel(state: PlanningState, width: number, ctx: RenderContext) string[]
        buildHeaderPills(Signature6)
        buildHeaderHits(input: Type25) HitRegion[]
        appendHeaderDiagnostics(lines: string[], state: PlanningState, ctx: RenderContext) void
        renderBrowserHeader(input: Type27) Type26
        renderLoadingSkeleton(inner: number, ctx: RenderContext) string[]
        wrapMultiline(Signature7)
        formatDependencyLines(Signature8)
        formatCriteriaLines(criteria: Type29, ctx: RenderContext) string[]
        renderTaskDetailLines(state: PlanningState, width: number, ctx: RenderContext) string[]
        renderPlanDetailLines(state: PlanningState, width: number, ctx: RenderContext) string[]
        renderPickerView(input: Type31) Type30
        resolveDoneExpanded(input: Type32) boolean
        taskStatusBadge(task: GroupedTask, ctx: RenderContext) string
        taskRightMeta(task: GroupedTask, ctx: RenderContext) string
        styleTaskTitle(Signature9)
        renderTaskRow(Signature10)
        doneSummaryLabel(doneTasks: GroupedTask[]) string
        appendNextSection(input: Type33) void
        appendDoneSection(input: Type34) void
        buildTaskSectionRows(input: Type36) Type35
        windowTaskRows(rows: RenderedRow[], selectedTaskId: Type37, room: number) RenderedRow[]
        planCardStatusText(group: Type24, taskCount: number, ctx: RenderContext) string
        renderPlanCard(Signature11)
        renderLeftPlanColumn(input: Type39) RenderedRow[]
        renderPlanHeaderLines(input: Type40) string[]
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
        -unsubscribe: Type41
        -promptActive: unknown
        -browserOpen: unknown
        -browser: Promise~void~
        -finishBrowser: Type41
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
        -close: Type41
        -run: Type42
        -getSpinner: Type43
        constructor(options: PlanBrowserOptions) unknown
        invalidate() void
        handleInput(data: string) void
        handleMouse(event: TuiMouseEvent) Type44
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
        -lastVisibleOpenTask(groups: TaskGroups) Type45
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
        close: Type41
        run: Type42
        getSpinner: Type43
    }
    class c0021["src/adapters/pi/planning.ts"] {
        <<module>>
        text(value: Type28) string
        verticalStep(data: string) number
        renderPlanningPanel(Signature14)
    }
    class c0022["Overview"] {
        <<interface>>
        plans: PlanningPlanSummary[]
        planTasks: Type46
        selectedPlanId: Type37
        selectedTaskId: Type37
        inspectingTask: boolean
        planDetail: Type47
        taskDetail: Type48
        detailError: Type49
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
        -active: Type50
        -generation: unknown
        -disposed: unknown
        -capabilityChecked: unknown
        -retryBlocked: unknown
        -failures: unknown
        -browserProjectId: number
        -cancelTimer: Type41
        -preferenceWrite: Promise~void~
        constructor(options: PlanningControllerOptions) unknown
        -options: PlanningControllerOptions
        state() PlanningState
        subscribe(listener: Type51) Type41
        -publish(update: Partial~PlanningState~) void
        -visible() boolean
        -invalidate() void
        openDetails() Promise~void~
        closeDetails() Promise~void~
        setPanel(enabled: boolean) Promise~void~
        togglePanel() Promise~void~
        -changePanel(value: Type52) Promise~void~
        setPanelVisible(visible: boolean) Promise~void~
        setConnection(input: Type53) Promise~void~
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
        -readProject(signal: AbortSignal) Type54
        -effectiveFilter() PlanFilter
        -mergePlanTasks(plans: PlanningPlanSummary[], fetched: Type46) Type46
        -buildOverview(Signature15)
        -readPlans(projectId: number, signal: AbortSignal) Promise~void~
        -buildPlanTasksEntry(Signature16)
        -readPlanTasks(plans: PlanningPlanSummary[], signal: AbortSignal) Type55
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
        connectionAvailability(enabled: boolean, ready: boolean) Type56
        failureAvailability(kind: Type57) Type56
        noPlanData() Partial~PlanningState~
        removePlan(overview: Overview, planId: number) void
        healthyPlanTasks(planTasks: Type46) Type46
        defaultTaskId(tasks: PlanningTaskSummary[]) Type37
        selectTaskId(tasks: PlanningTaskSummary[], currentId: Type37) Type37
    }
    class c0028["PlanningClock"] {
        <<interface>>
        +now() number
        +schedule(callback: Type41, delayMs: number) Type41
    }
    class c0029["PlanningError"] {
        <<interface>>
        kind: Type58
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
        +projects(signal: AbortSignal) Type6
        +plans(projectId: number, signal: AbortSignal, filter: PlanFilter) Type7
        +plan(Signature17)
        +task(Signature18)
        +tasks(planId: number, signal: AbortSignal) Type8
    }
    class c0033["PlanningResult"] {
        <<type_alias>>
        alias: Type59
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
        availability: Type60
        loading: boolean
        error: PlanningError
        projects: PlanningProject[]
        selectedProjectId: number
        mappedProjectId: number
        selectedPlanId: number
        selectedTaskId: number
        planFilter: PlanFilter
        plans: PlanningPlanSummary[]
        planTasks: Type61
        planDetail: PlanningPlan
        taskDetail: PlanningTask
        detailError: PlanningError
        lastRefresh: number
        stale: boolean
    }
    class c0035["PlanningWorkflow"] {
        <<interface>>
        state: PlanningState
        +subscribe(listener: Type51) Type41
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
        +setConnection(input: Type53) Promise~void~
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
        phase: Type63
        failureKind: Type64
        failure: unknown
    }
    class c0039["CaptureSelectionError"] {
        <<class>>
    }
    class c0040["src/capture-feedback.ts"] {
        <<module>>
        correctableCaptureError(error: unknown) boolean
        initialCorrectionCycle() CaptureCorrectionCycle
        captureFailureReport(failure: unknown) Type65
    }
    class c0041["src/capture-limits.ts"] {
        <<module>>
        fieldLimitGuidance(limits: Type66) string
        exampleLengths(content: number) Type67
        mergeFitRule(limits: Type66) string
        composeFitRule(limits: Type66) string
        candidateFitRule(limits: Type66) string
        withContentLength(record: T) Type68
    }
    class c0042["CaptureLinkReview"] {
        <<interface>>
        status: Type69
        memory: Memory
        memories: Memory[]
        automaticIds: number[]
        unreviewed: Type70
        decisions: LinkDecision[]
        verifiedIds: number[]
        reason: string
        previous: PreviousConnections
        resources: Type71
        preservation: PreservationDecision
        preservationVerified: boolean
        executionResults: ConnectionResult[]
        previousResults: ConnectionResult[]
        failures: Type72
    }
    class c0043["ConnectionResult"] {
        <<interface>>
        operation: Type73
        targetId: number
        status: Type74
        error: string
        httpStatus: number
    }
    class c0044["LinkDecision"] {
        <<interface>>
        memoryId: number
        action: Type75
        reason: string
    }
    class c0045["PreservationDecision"] {
        <<interface>>
        status: Type76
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
        readSelectedMemory(client: ForgetfulClient, id: number, unreviewed: Type78) Type77
        prepareLinkReview(Signature20)
        validateLinkDecisions(Signature21)
        validateLinkReviews(value: unknown, inputs: Type82) Type81
        operationError(error: unknown) string
        authorizedMemory(Signature22)
        executeConnection(Signature23)
        applyLinkReview(Signature24)
        finishLinkExecution(initial: CaptureLinkReview, save: Type85) Promise~CaptureLinkReview~
        readAttachmentRecords(Signature25)
        preparePreviousConnections(Signature26)
        preserveConnections(Signature27)
    }
    class c0048["MergeAccess"] {
        <<interface>>
        destination: number
        scope: Scope
        beforeRead: Type86
    }
    class c0049["MergeConnections"] {
        <<interface>>
        memoryIds: number[]
        entityIds: number[]
        documentIds: number[]
        codeArtifactIds: number[]
        fileIds: number[]
        receipts: Type88
    }
    class c0050["MergeExecution"] {
        <<interface>>
        save: Type86
        assertCanWrite: Type41
    }
    class c0051["MergeWriteUncertain"] {
        <<class>>
    }
    class c0052["src/capture-merge.ts"] {
        <<module>>
        union(...lists: Type89) number[]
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
        skipped: Type92
    }
    class c0054["CandidateValidation"] {
        <<type_alias>>
        alias: Type93
        valid: true
        value: T
        reason: string
        valid: false
    }
    class c0055["CaptureAction"] {
        <<type_alias>>
        alias: Type94
    }
    class c0056["CaptureActivityPhase"] {
        <<type_alias>>
        alias: Type95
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
        kind: Type96
        searchDescription: string
        id: string
        title: string
        content: string
        context: string
        keywords: string[]
        tags: string[]
        importance: number
        sourceEntryIds: string[]
        evidenceType: Type97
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
        discardedJobs: Type98
        paused: boolean
        errors: string[]
        deferredBranches: CaptureBranch[]
        continuation: Type99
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
        linkReview: Type100
    }
    class c0066["CaptureDiagnosticConflict"] {
        <<interface>>
        id: string
        status: Type101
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
        modelFailure: Type102
    }
    class c0075["CapturePause"] {
        <<class>>
        constructor(reason: string) unknown
    }
    class c0076["CapturePendingConflict"] {
        <<interface>>
        verifiedOrigin: Type103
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
        status: Type104
        conflict: PendingConflict
    }
    class c0080["CaptureResourceReuse"] {
        <<interface>>
        entities: Type105
        documents: Type105
        codeArtifacts: Type105
        relationships: Type105
    }
    class c0081["CaptureService"] {
        <<class>>
        -queue: DurableQueueStore
        -client: ForgetfulClient
        -readSavedMemory: Type106
        -model: MemoryModelClient
        -identity: QueueIdentity
        -sessionId: string
        -branchId: string
        -policy: string
        -isEnabled: Type107
        -getMode: Type108
        -canWriteNow: Type52
        -canReadNow: Type52
        -maxModelCalls: number
        -maxJobsPerCheckpoint: number
        -now: Type109
        -knowledgeWriter: KnowledgeWriter
        -logger: DiagnosticLogger
        -passes: unknown
        -stopped: unknown
        -cancellation: unknown
        -interruptedModelJobs: unknown
        -operations: unknown
        -onActivity: Type110
        -activities: unknown
        -activityPhase: CaptureActivityPhase
        constructor(options: CaptureServiceOptions) unknown
        -readSignal(signal: AbortSignal) AbortSignal
        -activity(phase: CaptureActivityPhase, operation: Type3) Promise~T~
        -publishActivity() void
        -read(operation: Type111, signal: AbortSignal, phase: Type112) Promise~T~
        -mutate(operation: Type111, signal: AbortSignal) Promise~T~
        -cancellableClient(client: ForgetfulClient) ForgetfulClient
        -cancellableKnowledge(client: KnowledgeClient) KnowledgeClient
        -correlation(job: QueueJob, candidateId: string) unknown
        -emit(level: Type113, event: string, data: Type9) void
        -enabled(mode: CaptureMode) Promise~boolean~
        -ensureModelCallAllowed(job: QueueJob) Promise~void~
        -assertModelCallAllowedNow() void
        -assertWriteAllowedNow() void
        -ensureWriteAllowed(jobMode: CaptureMode) Promise~void~
        -policyFor(Signature33)
        -fieldLimits() Type115
        enqueue(snapshot: CaptureSnapshot) Promise~CaptureEnqueueResult~
        -enqueueSnapshot(snapshot: CaptureSnapshot) Promise~CaptureEnqueueResult~
        -resolveDestination(candidate: CaptureCandidate, context: WorkContext) Type54
        -addConflict(Signature34)
        -checkpointOutcome(Signature35)
        -destinationProjects(Signature36)
        -validateDecision(Signature37)
        -createMemory(Signature38)
        -writeKnowledge(Signature39)
        -supersessionAlreadyApplied(Signature40)
        -applySupersession(Signature41)
        -recordSupersession(receipt: SupersessionReceipt) Promise~void~
        -finishSupersession(Signature42)
        -processReplacementCheckpoint(Signature43)
        -processKnowledgeCheckpoint(Signature44)
        -prepareDestination(job: QueueJob, candidate: CaptureCandidate) Type118
        -loadOverlaps(Signature45)
        -neighborhoodEntity(job: QueueJob, id: number, destination: number) Type121
        -neighborhoodMatches(job: QueueJob, input: unknown) Promise~Entity[]~
        -neighborhoodEntities(Signature46)
        -neighborhoodRelationships(job: QueueJob, entities: Entity[]) Type123
        -existingNeighborhood(Signature47)
        -prepareOverlapBatch(job: QueueJob, candidates: CaptureCandidate[]) Type124
        -decideOverlapBatch(job: QueueJob, candidates: CaptureCandidate[]) Promise~QueueJob~
        -decideOverlap(Signature48)
        -recordEscalation(Signature49)
        -supersedeCandidate(Signature50)
        -readMaintenanceTargets(Signature51)
        -confirmedRetirement(id: number) boolean
        -preflightRetirement(Signature52)
        -composeMerge(Signature53)
        -verifyRequestedMerge(Signature54)
        -finishMerge(Signature55)
        -mergeCandidate(Signature56)
        -retireCandidate(Signature57)
        -equivalentMemory(Signature58)
        -skipCandidate(Signature59)
        -applyDecision(Signature60)
        -processCandidate(Signature61)
        -evidenceReadTool(job: QueueJob) ModelReadTool
        -sourceInspectionTool(job: QueueJob) ModelReadTool
        -loadCandidates(job: QueueJob) Type127
        -reviewExecutionFailure(job: QueueJob, candidate: CaptureCandidate) Promise~QueueJob~
        -correctedCaptureOutcome(Signature62)
        -isModelFailure(error: unknown) boolean
        -saveCorrectableFailure(Signature63)
        -recordCandidateFailure(Signature64)
        -candidateUncertainty(outcome: Type120, error: unknown) Type131
        -connectionUncertainty(outcome: Type120) Type131
        -pauseCandidate(Signature65)
        -correctCandidateFailures(Signature66)
        -processCandidates(Signature67)
        -processOrderedCandidates(Signature68)
        -refreshLinkReview(Signature69)
        -migrateLegacyLinkReview(Signature70)
        -prepareLinkReviews(job: QueueJob, candidates: CaptureCandidate[]) Type134
        -planLinkReviews(Signature71)
        -executeLinkReview(job: QueueJob, candidate: CaptureCandidate) Promise~QueueJob~
        -recordLinkReviewFailure(current: QueueJob, failure: Type135) Promise~void~
        -previousSupersessionCompleted(Signature72)
        -finishReviewedSupersession(Signature73)
        -executeLinkReviews(job: QueueJob, candidates: CaptureCandidate[]) Type136
        -reviewLinks(job: QueueJob, candidates: CaptureCandidate[]) Promise~QueueJob~
        -processJob(job: QueueJob, result: CaptureCheckpointResult) Type137
        -runBranchWorker(Signature74)
        -processBranchJob(job: QueueJob, result: CaptureCheckpointResult) Type138
        -recordBranchFailure(Signature75)
        -checkpointBranch(Signature76)
        -checkpointBranches(options: Type139) Promise~CaptureBranch[]~
        -appendCheckpointResult(Signature77)
        checkpoint(options: Type139) Promise~CaptureCheckpointResult~
        -checkpointPass(options: Type139) Promise~CaptureCheckpointResult~
        processPending(options: CaptureCheckpointOptions) Promise~CaptureCheckpointResult~
        diagnostics(options: Type140) Promise~CaptureDiagnostics~
        pendingConflicts(options: Type141) Promise~CapturePendingConflict[]~
        pendingConflicts(sessionId: string, branchId: string) Promise~CapturePendingConflict[]~
        pendingConflicts(Signature78)
        -verifyConflictOrigin(conflict: PendingConflict) Promise~CapturePendingConflict~
        -ownedConflict(conflictId: string) Promise~PendingConflict~
        -rejectConflict(Signature79)
        -selectResolutionEvidence(Signature80)
        -validateResolutionEvidence(Signature81)
        -resolutionTarget(conflict: PendingConflict) ConflictResolutionTarget
        -markConflictResolved(Signature82)
        -revisionResources(current: Memory, destination: number, previous: Memory) unknown
        -planConflictReplacement(Signature83)
        -updateResolutionReplacement(Signature84)
        -createResolutionReplacement(conflict: PendingConflict) Promise~number~
        -linkResolutionEntity(Signature85)
        -executeResolutionLinks(conflict: PendingConflict, replacementId: number) Promise~void~
        -applyConflictResolution(Signature86)
        -failConflictResolution(conflictId: string, error: unknown) Promise~never~
        -resolveConflictOwned(Signature87)
        resolveConflict(Signature88)
        resolve(conflictId: string, input: ResolveConflictInput) Promise~CaptureResolveResult~
        advance(input: Type144) Promise~void~
        advanceWatermark(input: Type144) Promise~void~
        watermark(context: Type145) unknown
        stop(_sessionId: string, _branchId: string) void
    }
    class c0082["CaptureServiceOptions"] {
        <<interface>>
        logger: DiagnosticLogger
        onActivity: Type146
        queue: DurableQueueStore
        client: ForgetfulClient
        model: MemoryModelClient
        instanceId: string
        endpoint: string
        accountId: string
        sessionId: string
        branchId: string
        policy: string
        isEnabled: Type107
        getMode: Type108
        canWriteNow: Type52
        canReadNow: Type52
        maxCandidates: number
        maxModelCalls: number
        maxJobsPerCheckpoint: number
        now: Type109
    }
    class c0083["CaptureUncertainWrite"] {
        <<class>>
    }
    class c0084["ConflictResolutionEvidence"] {
        <<interface>>
        evidenceEntryIds: string[]
        selectedAdditionalEntries: EvidenceEntry[]
        reason: string
        additionalEvidence: string
    }
    class c0085["ConflictResolutionTarget"] {
        <<interface>>
        oldMemory: Memory
        candidate: CaptureCandidate
        fakeJob: QueueJob
    }
    class c0086["InvalidCaptureOutput"] {
        <<class>>
        constructor(reason: string) unknown
    }
    class c0087["MissingCaptureDestination"] {
        <<class>>
        constructor(candidate: CaptureCandidate, projects: Type147) unknown
        projects: Type147
    }
    class c0088["ResolveConflictInput"] {
        <<interface>>
        action: Type148
        reason: string
        evidenceEntryIds: string[]
        additionalEvidence: string
        additionalEntries: EvidenceEntry[]
        conversation: readonly unknown[]
    }
    class c0089["src/capture.ts"] {
        <<module>>
        reusableMergeComposition(plan: Type129, decision: Type149) boolean
        conflictResolutionEvidence(evidence: ConflictResolutionEvidence) unknown
        blockedSave(diagnostic: string) Error
        clone(value: T) T
        record(value: unknown) Type120
        stringValue(value: unknown, max: number) Type150
        strings(value: unknown, max: unknown, itemMax: number) string[]
        projectId(value: unknown) Type37
        snapshotForPersistence(snapshot: CaptureSnapshot) CaptureSnapshot
        eligibleEvidenceFor(snapshot: CaptureSnapshot, citedIds: ReadonlySet~string~) unknown
        captureWorkMetadata(snapshot: CaptureSnapshot) unknown
        citedEntryIds(candidates: Type151, decisions: Type152) Set~string~
        evidenceForIds(citedIds: ReadonlySet~string~, snapshot: CaptureSnapshot) EvidenceEntry[]
        containsImageBlock(value: unknown) boolean
        citedImageConversation(citedIds: ReadonlySet~string~, snapshot: CaptureSnapshot) Type153
        stripCreationInput(value: Type9) Type9
        slimExecutionResult(entry: unknown) unknown
        plannedMemoryIds(memories: unknown) Set~number~
        unselectedOverlaps(overlaps: unknown[], plannedIds: ReadonlySet~number~) unknown[]
        correctionOutcomeForModel(outcome: Type9) Type9
        sourceEvidence(candidate: CaptureCandidate, snapshot: CaptureSnapshot) EvidenceEntry[]
        sharedSourceEvidence(Signature89)
        invalidCandidate(reason: string) CandidateValidation~T~
        validCandidate(value: T) CandidateValidation~T~
        captureResource(raw: unknown, kind: string, index: number) Type9
        captureEvidenceError(ids: string[], snapshot: CaptureSnapshot) Type150
        missingMemoryFields(value: Type9) string[]
        hasCandidateResources(candidate: CaptureCandidate) boolean
        stripMaintenanceEnvelope(candidate: CaptureCandidate) CaptureCandidate
        overlapSearchQuery(candidate: CaptureCandidate, destination: number) Type154
        eligibleCandidate(Signature90)
        parseCandidates(Signature91)
        boundedSubmissionRejections(value: readonly string[]) string[]
        appendSubmissionRejection(rejections: string[], reason: string) void
        captureCandidateSubmission(Signature92)
        decisionMemoryId(response: Type9) Type37
        decisionTargetMemoryId(response: Type9) Type37
        decisionMemoryIds(response: Type9) Type157
        decisionEvidenceIds(response: Type9) Type158
        decisionText(response: Type9, field: Type159) Type150
        decisionPartial(response: Type9) boolean
        applyEnrichmentDecision(response: Type9, decision: CaptureDecision) void
        applyEquivalentCandidate(response: Type9, decision: CaptureDecision) void
        parseDecision(value: unknown) CaptureDecision
        decisionConflictIds(decision: CaptureDecision) number[]
        firstConflictId(decision: CaptureDecision) Type37
        currentProjectId(context: WorkContext) Type37
        captureProvenance(candidate: CaptureCandidate, context: WorkContext) unknown
        memoryInput(Signature93)
        resourceInput(input: T, defaults: Type9) T
        captureKnowledgePlan(Signature94)
        overlapCandidate(candidate: CaptureCandidate) Type9
        errorMessage(error: unknown) string
        scrubError(error: unknown) string
        isFinalOutcome(outcome: unknown) boolean
        trustedAdditionalEntries(value: unknown) EvidenceEntry[]
    }
    class c0090["src/concurrency.ts"] {
        <<module>>
        mapConcurrent(items: readonly T[], concurrency: number, operation: Type161) Promise~R[]~
    }
    class c0091["ForgetfulConfig"] {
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
        paths: Type162
    }
    class c0092["ForgetfulInstanceConfig"] {
        <<interface>>
        baseUrl: string
        token: string
        tokenEnv: string
        timeoutMs: number
    }
    class c0093["JsonReadResult"] {
        <<interface>>
        value: unknown
        exists: boolean
        malformed: boolean
    }
    class c0094["LoadConfigOptions"] {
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
    class c0095["ModelSelection"] {
        <<interface>>
        provider: string
        id: string
    }
    class c0096["PersistedProjectSettings"] {
        <<interface>>
        scope: unknown
    }
    class c0097["PersistedUserSettings"] {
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
    class c0098["PromptName"] {
        <<type_alias>>
        alias: Type163
    }
    class c0099["PromptOverlays"] {
        <<interface>>
        classification: string
        recall: string
        capture: string
    }
    class c0100["ScopeSource"] {
        <<type_alias>>
        alias: Type164
    }
    class c0101["Verbosity"] {
        <<type_alias>>
        alias: Type165
    }
    class c0102["src/config.ts"] {
        <<module>>
        isRecallConcurrency(value: unknown) value is number
        resolveRecallConcurrency(value: unknown, warnings: string[]) number
        resolveContextLimit(value: unknown, warnings: string[]) number
        isFileLogLevel(value: unknown) value is FileLogLevel
        resolveLogDirectory(value: unknown, agentDir: string, warnings: string[]) string
        isVerbosity(value: unknown) value is Verbosity
        resolveVerbosity(user: PersistedUserSettings, warnings: string[]) Verbosity
        isRecord(value: unknown) Type166
        parseModel(value: unknown) Type167
        asBoolean(value: unknown, fallback: boolean) boolean
        asPositiveInteger(value: unknown, fallback: number) number
        asString(value: unknown) Type150
        readJson(path: string) Promise~JsonReadResult~
        readPromptDirectory(Signature95)
        mergePrompts(Signature96)
        resolveCaptureMode(value: unknown, warnings: string[]) CaptureMode
        resolveScope(Signature97)
        defaultAgentDir() string
        userSettingsPath(agentDir: unknown) string
        projectSettingsPath(cwd: string) string
        loadForgetfulConfig(options: LoadConfigOptions) Promise~ForgetfulConfig~
        writeJson(path: string, value: unknown) Promise~void~
        writeProjectScope(cwd: string, scope: Scope) Promise~void~
        updateUserSettings(path: string, update: Type169) Promise~void~
        updateForgetfulConnection(path: string, connection: Type170) Promise~void~
        modelToString(model: Type167) Type150
        readPlanningPanel(path: string) Promise~boolean~
    }
    class c0103["CaptureHistorySummary"] {
        <<interface>>
        throughEntryId: string
        text: string
    }
    class c0104["CaptureMode"] {
        <<type_alias>>
        alias: Type171
    }
    class c0105["CaptureSnapshot"] {
        <<interface>>
        id: string
        context: WorkContext
        instanceId: string
        entries: EvidenceEntry[]
        conversation: readonly unknown[]
        conversationCoverage: Type172
        sourceConversation: readonly unknown[]
        historySummary: CaptureHistorySummary
        processedThroughEntryId: Type10
        leafEntryId: string
        finalEntryId: string
        mode: CaptureMode
        scope: Scope
        policy: string
        modelVersion: string
        createdAt: string
    }
    class c0106["CodeArtifact"] {
        <<interface>>
        id: number
        updated_at: string
    }
    class c0107["CodeArtifactInput"] {
        <<interface>>
        title: string
        description: string
        code: string
        language: string
        tags: string[]
        project_id: Type173
    }
    class c0108["CodeArtifactSummary"] {
        <<type_alias>>
        alias: Type174
    }
    class c0109["CompactedConversation"] {
        <<interface>>
        summary: string
        summarizedThroughEntryId: string
        retainedConversation: readonly unknown[]
    }
    class c0110["Document"] {
        <<interface>>
        id: number
        updated_at: string
    }
    class c0111["DocumentInput"] {
        <<interface>>
        title: string
        description: string
        content: string
        document_type: string
        tags: string[]
        project_id: Type173
    }
    class c0112["DocumentSummary"] {
        <<type_alias>>
        alias: Type175
    }
    class c0113["Entity"] {
        <<interface>>
        id: number
        updated_at: string
    }
    class c0114["EntityInput"] {
        <<interface>>
        name: string
        entity_type: EntityType
        custom_type: string
        notes: string
        tags: string[]
        aka: string[]
        project_ids: number[]
    }
    class c0115["EntityRelationship"] {
        <<interface>>
        id: number
    }
    class c0116["EntityRelationshipInput"] {
        <<interface>>
        source_entity_id: number
        target_entity_id: number
        relationship_type: string
    }
    class c0117["EntityType"] {
        <<type_alias>>
        alias: Type176
    }
    class c0118["EvidenceEntry"] {
        <<interface>>
        id: string
        role: Type177
        text: string
        toolName: string
        toolCallId: string
        isError: boolean
        details: unknown
    }
    class c0119["FileSummary"] {
        <<interface>>
        id: number
        filename: string
        description: string
        mime_type: string
        size_bytes: number
        tags: string[]
        project_id: Type173
    }
    class c0120["ForgetfulClient"] {
        <<interface>>
        knowledge: KnowledgeClient
        +fieldLimits(signal: AbortSignal) Type115
        +getMemoryEntityIds(id: number, signal: AbortSignal) Promise~number[]~
        +search(request: SearchRequest, signal: AbortSignal) Promise~Memory[]~
        +queryMemory(request: SearchRequest, signal: AbortSignal) Promise~MemorySearchResult~
        +listProjects(repoName: string, signal: AbortSignal) Promise~Project[]~
        +createProject(input: ProjectInput, signal: AbortSignal) Promise~Project~
        +linkProject(id: number, repoName: string, signal: AbortSignal) Promise~Project~
        +create(input: MemoryInput, signal: AbortSignal) Promise~MemoryCreateResult~
        +get(id: number, signal: AbortSignal) Promise~Memory~
        +obsolete(Signature98)
        +supersede(Signature99)
    }
    class c0121["ForgetfulFieldBound"] {
        <<interface>>
        max_length: number
        max_items: number
        max_decoded_bytes: number
    }
    class c0122["ForgetfulFieldLimits"] {
        <<type_alias>>
        alias: Type178
    }
    class c0123["KnowledgeClient"] {
        <<interface>>
        +searchEntities(query: string, limit: number, signal: AbortSignal) Promise~Entity[]~
        +getEntity(id: number, signal: AbortSignal) Promise~Entity~
        +createEntity(input: EntityInput, signal: AbortSignal) Promise~Entity~
        +updateEntity(Signature100)
        +getEntityMemories(id: number, signal: AbortSignal) Type179
        +linkEntityMemory(entityId: number, memoryId: number, signal: AbortSignal) Promise~void~
        +getRelationships(id: number, signal: AbortSignal) Promise~EntityRelationship[]~
        +createRelationship(Signature101)
        +listDocuments(projectId: number, signal: AbortSignal) Promise~DocumentSummary[]~
        +getDocument(id: number, signal: AbortSignal) Promise~Document~
        +createDocument(input: DocumentInput, signal: AbortSignal) Promise~Document~
        +updateDocument(Signature102)
        +listCodeArtifacts(Signature103)
        +getCodeArtifact(id: number, signal: AbortSignal) Promise~CodeArtifact~
        +createCodeArtifact(input: CodeArtifactInput, signal: AbortSignal) Promise~CodeArtifact~
        +updateCodeArtifact(Signature104)
        +listFiles(projectId: number, signal: AbortSignal) Promise~FileSummary[]~
        +getFile(id: number, signal: AbortSignal) Promise~StoredFile~
        +updateMemory(Signature105)
        +linkMemories(id: number, relatedIds: number[], signal: AbortSignal) Promise~void~
        +unlinkMemories(id: number, targetId: number, signal: AbortSignal) Promise~void~
    }
    class c0124["LinkedMemory"] {
        <<interface>>
        memory: Memory
        link_source_id: number
    }
    class c0125["Memory"] {
        <<interface>>
        id: number
        is_obsolete: boolean
        superseded_by: Type173
        obsolete_reason: Type10
        obsoleted_at: Type10
        linked_memory_ids: number[]
        access_count: number
        last_accessed_at: Type10
        updated_at: string
    }
    class c0126["MemoryCreateResult"] {
        <<interface>>
        id: number
        autoLinkedMemoryIds: number[]
    }
    class c0127["MemoryInput"] {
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
    class c0128["MemoryModelClient"] {
        <<interface>>
        +prepareCapture(request: ModelRequest) Type180
        +complete(request: ModelRequest) Promise~unknown~
    }
    class c0129["MemorySearchResult"] {
        <<interface>>
        query: string
        primary_memories: Memory[]
        linked_memories: LinkedMemory[]
        total_count: number
        token_count: number
        truncated: boolean
    }
    class c0130["ModelEvidencePage"] {
        <<class>>
        constructor(entryId: string, record: unknown, offset: number, limit: number) unknown
        entryId: string
        record: unknown
        offset: number
        limit: number
    }
    class c0131["ModelReadErrorResult"] {
        <<class>>
        constructor(value: unknown) unknown
        value: unknown
    }
    class c0132["ModelReadTool"] {
        <<interface>>
        name: string
        description: string
        parameters: unknown
        +execute(input: unknown, signal: AbortSignal) Promise~unknown~
    }
    class c0133["ModelRequest"] {
        <<interface>>
        purpose: Type181
        policy: string
        input: unknown
        conversation: readonly unknown[]
        onConversationCompacted: Type182
        signal: AbortSignal
        submission: ModelSubmissionTool
        readTools: ModelReadTool[]
        readConcurrency: number
        readBatchContext: Type183
        diagnosticContext: Type184
    }
    class c0134["ModelSubmissionError"] {
        <<class>>
        constructor(message: string, rejectionReasons: string[]) unknown
        rejectionReasons: string[]
    }
    class c0135["ModelSubmissionTool"] {
        <<interface>>
        name: string
        description: string
        parameters: unknown
        +validate(input: unknown) unknown
        +onRejection(reason: string, input: unknown) void
    }
    class c0136["ModelTaskPause"] {
        <<class>>
    }
    class c0137["Project"] {
        <<interface>>
        id: number
        name: string
        repo_name: Type10
        description: string
    }
    class c0138["ProjectInput"] {
        <<interface>>
        name: string
        description: string
        repo_name: string
    }
    class c0139["Provenance"] {
        <<interface>>
        source_repo: string
        source_files: string[]
        source_url: string
        encoding_version: string
    }
    class c0140["Scope"] {
        <<type_alias>>
        alias: Type185
    }
    class c0141["SearchRequest"] {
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
    class c0142["StoredFile"] {
        <<interface>>
        data: string
    }
    class c0143["WorkContext"] {
        <<interface>>
        cwd: string
        repoName: string
        project: Project
        projectDiscoveryPending: boolean
        sessionId: string
        branchId: string
    }
    class c0144["src/contracts.ts"] {
        <<module>>
        rejectedHttpStatus(status: unknown) boolean
        rejectedHttpError(error: unknown) boolean
    }
    class c0145["GroupedTask"] {
        <<interface>>
        queued: boolean
    }
    class c0146["PlanFilter"] {
        <<type_alias>>
        alias: Type186
    }
    class c0147["PlanStatus"] {
        <<type_alias>>
        alias: Type187
    }
    class c0148["PlanningCapability"] {
        <<type_alias>>
        alias: Type188
    }
    class c0149["PlanningCounts"] {
        <<interface>>
        cancelled: number
        done: number
        total: number
    }
    class c0150["PlanningCriterion"] {
        <<interface>>
        id: number
        task_id: number
        description: string
        met: boolean
        met_at: Type10
    }
    class c0151["PlanningPlan"] {
        <<interface>>
        goal: Type10
        context: Type10
    }
    class c0152["PlanningPlanSummary"] {
        <<interface>>
        id: number
        title: string
        project_id: number
        status: PlanStatus
        task_count: number
        external_ref: Type10
    }
    class c0153["PlanningProject"] {
        <<interface>>
        id: number
        name: string
        repo_name: Type10
    }
    class c0154["PlanningTask"] {
        <<interface>>
        description: Type10
        criteria: PlanningCriterion[]
        dependency_ids: number[]
    }
    class c0155["PlanningTaskRecord"] {
        <<interface>>
        id: number
        title: string
        plan_id: number
        state: TaskState
        priority: TaskPriority
        assigned_agent: Type10
        version: number
    }
    class c0156["PlanningTaskSummary"] {
        <<interface>>
        criteria_met: number
        criteria_total: number
        blocked: boolean
    }
    class c0157["TaskGroups"] {
        <<interface>>
        now: GroupedTask[]
        next: GroupedTask[]
        done: GroupedTask[]
    }
    class c0158["TaskPriority"] {
        <<type_alias>>
        alias: Type189
    }
    class c0159["TaskSegment"] {
        <<type_alias>>
        alias: Type190
    }
    class c0160["TaskState"] {
        <<type_alias>>
        alias: Type191
    }
    class c0161["src/domain/planning.ts"] {
        <<module>>
        shortExternalRef(ref: Type10) Type150
        isUuidClaim(agent: Type10) boolean
        displayClaim(agent: Type10) Type150
        taskCounts(tasks: PlanningTaskSummary[]) PlanningCounts
        countSegments(tasks: PlanningTaskSummary[]) Type192
        scaleSegmentCounts(counts: Type192, total: number, maxSegments: number) Type192
        taskSegments(Signature106)
        groupTasks(tasks: PlanningTaskSummary[]) TaskGroups
        groupedTaskOrder(tasks: PlanningTaskSummary[]) GroupedTask[]
        activeTasks(tasks: PlanningTaskSummary[]) PlanningTaskSummary[]
        sortPlans(plans: PlanningPlanSummary[], filter: PlanFilter) PlanningPlanSummary[]
        mappedProject(projects: PlanningProject[], repoName: string) Type37
    }
    class c0162["AutomaticCaptureJobOutcome"] {
        <<interface>>
        ready: boolean
        terminal: boolean
        noCandidates: boolean
        candidateStages: Type193
        failure: Type194
    }
    class c0163["AutomaticRecall"] {
        <<type_alias>>
        alias: RecallJob
    }
    class c0164["BoundedWaitOutcome"] {
        <<type_alias>>
        alias: Type195
        kind: Type196
        value: T
        kind: Type197
        kind: Type198
        error: unknown
        kind: Type199
    }
    class c0165["CaptureFeedbackItem"] {
        <<interface>>
        jobId: string
        state: CaptureFeedbackState
        outcome: AutomaticCaptureJobOutcome
    }
    class c0166["CaptureFeedbackState"] {
        <<interface>>
        reportedCandidateKeys: Set~string~
        lastFailureKey: string
        lastUnavailable: boolean
        retried: boolean
    }
    class c0167["CaptureServicePort"] {
        <<interface>>
        +enqueue(snapshot: CaptureSnapshot) Promise~unknown~
        +checkpoint(options: CaptureCheckpointOptions) Promise~CaptureCheckpointResult~
        +advanceWatermark(update: Type200) Promise~unknown~
        +stop(sessionId: string, branchId: string) Type201
        +pendingConflicts(options: Type141) Promise~unknown[]~
        +diagnostics(options: Type140) Promise~unknown~
        +resolveConflict(conflictId: string, resolution: Type202) Promise~unknown~
    }
    class c0168["DiagnosticCandidate"] {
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
    class c0169["DiagnosticParts"] {
        <<interface>>
        candidates: number
        stages: Type203
        outcomes: string[]
    }
    class c0170["ExtensionWorkContext"] {
        <<interface>>
        projects: Project[]
    }
    class c0171["ForgetfulExtensionDependencies"] {
        <<interface>>
        client: ForgetfulClient
        createClient: Type204
        recall: RecallServicePort
        capture: CaptureServicePort
        createRecall: Type205
        createCapture: Type206
        resolveWorkContext: Type207
    }
    class c0172["ForgetfulExtensionOptions"] {
        <<interface>>
        agentDir: string
        config: Type208
        dependencies: ForgetfulExtensionDependencies
        policies: Type209
    }
    class c0173["PendingQueuedRecall"] {
        <<type_alias>>
        alias: RecallJob
    }
    class c0174["PolicyName"] {
        <<type_alias>>
        alias: Type210
    }
    class c0175["PreparedRuntime"] {
        <<interface>>
        logger: FileLogger
        config: ForgetfulConfig
        client: ForgetfulClient
        model: PiMemoryModel
        recall: RecallServicePort
        context: ExtensionWorkContext
        sessionId: string
        currentLeaf: Type10
        branchId: string
        queueDirectory: string
    }
    class c0176["RecallActivity"] {
        <<interface>>
        memoryCount: number
        scope: Scope
        reason: string
    }
    class c0177["RecallContextMessage"] {
        <<interface>>
        role: string
        content: unknown
        customType: unknown
        details: unknown
    }
    class c0178["RecallJob"] {
        <<interface>>
        key: string
        jobId: string
        kind: Type211
        runtime: Runtime
        branchId: string
        generation: number
        prompt: string
        controller: AbortController
        promise: Promise~RecallResult~
        userEntryId: string
        phase: Type212
        result: RecallResult
        boundarySeen: boolean
        terminalConsumed: boolean
        resultSent: boolean
    }
    class c0179["RecallServicePort"] {
        <<interface>>
        +recall(request: Type213) Promise~RecallResult~
        +deeper(request: DeeperRecallRequest) Promise~RecallResult~
    }
    class c0180["Runtime"] {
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
        baselineEntryId: Type10
        lastCaptureEntryId: string
        pendingCaptureJobs: Type214
        recoveryResult: CaptureCheckpointResult
        captureFeedbackFlush: Promise~void~
        captureCheckpointTail: Promise~void~
        captureRetryScheduled: boolean
        captureTriggerId: number
        captureDeferrals: Type215
        settledCaptureTail: Promise~void~
        lifecycleController: AbortController
        initialization: Promise~void~
        ready: boolean
        discoveryError: unknown
        lastRecall: RecallActivity
        skipNextCapture: boolean
    }
    class c0181["SetupAuthentication"] {
        <<interface>>
        tokenEnv: string
        token: string
    }
    class c0182["State"] {
        <<interface>>
        runtime: Runtime
        pendingQueuedRecall: Type216
        automaticRecalls: Type217
        recallJobs: Type218
        skipNextCapture: boolean
        shownWarnings: Set~string~
        generation: number
        loading: Promise~Runtime~
    }
    class c0183["src/extension.ts"] {
        <<module>>
        boundedWait(Signature107)
        setupEndpointSuggestion(value: string) string
        promptSetupEndpoint(ctx: ExtensionContext, config: ForgetfulConfig) Type220
        promptSetupAuthentication(ctx: ExtensionContext) Type221
        makeInstanceId(config: ForgetfulConfig) string
        policyText(config: ForgetfulConfig, policies: Type209, name: PolicyName) string
        sessionKey(ctx: ExtensionContext, branchId: string) string
        boundedErrorDiagnostic(error: unknown) string
        textMessage(text: string) UserMessage
        snapshotWorkContext(context: ExtensionWorkContext) ExtensionWorkContext
        messageContentText(content: unknown) string
        usefulRecallText(result: RecallResult) string
        savedRecallResultText(result: RecallResult, kind: Type211) string
        automaticRecallTerminalText(Signature108)
        automaticRecallResultStatus(result: RecallResult) Type222
        recallActivitySummary(activity: RecallActivity) string
        recordRecallActivity(Signature109)
        recallContextEntries(ctx: ExtensionContext) EvidenceEntry[]
        latestBranchUserEntry(ctx: ExtensionContext) Type223
        latestContextUserPrompt(messages: Type224) Type150
        conflictBelongsToActiveBranch(Signature110)
        defaultWorkContext(ctx: ExtensionContext, branchId: string) ExtensionWorkContext
        canonicalRepository(remote: string) Type150
        qualifiedRepository(host: string, path: string) Type150
        discoverWorkContext(Signature111)
        parseSelection(value: string) Type167
        pickMemoryModel(ctx: ExtensionContext, currentModel: Type226) Type225
        notify(ctx: ExtensionContext, message: string, type: Type227) void
        log(Signature112)
        logFailure(Signature113)
        diagnosticSourceIds(value: unknown) string
        claimText(value: unknown) string
        diagnosticCandidateDetail(value: unknown, stages: Type203) Type150
        collectDiagnosticParts(jobs: unknown[]) DiagnosticParts
        diagnosticSummary(value: unknown) string
        captureJobId(value: unknown) Type150
        captureWasQueued(value: unknown) boolean
        captureProcessedJobIds(value: Type229) string[]
        captureFeedbackReason(value: unknown) Type150
        automaticCaptureJobOutcome(value: unknown, jobId: string) Type230
        readCaptureOutcome(Signature114)
        recordCaptureRetry(#123; state#44; outcome #125;: CaptureFeedbackItem) Type232
        collectCaptureFeedback(items: CaptureFeedbackItem[]) unknown
        captureCount(count: number, singular: string, plural: string) string
        skippedReasonBreakdown(reasons: Type203) string
        captureFailurePart(summary: Type233, noOtherParts: boolean) Type150
        captureFeedbackParts(summary: Type233) string[]
        automaticCaptureFeedback(items: CaptureFeedbackItem[], unavailable: number) Type234
        createForgetfulExtension(options: ForgetfulExtensionOptions) ExtensionFactory
    }
    class c0184["src/foreground-tools.ts"] {
        <<module>>
        registerForegroundTool(pi: ExtensionAPI, definition: ToolDefinition~T~) void
    }
    class c0185["ApiKnowledgeClient"] {
        <<class>>
        constructor(request: KnowledgeRequest, parseMemory: Type235) unknown
        -request: KnowledgeRequest
        -parseMemory: Type235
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
        updateDocument(Signature115)
        listCodeArtifacts(projectId: number, signal: AbortSignal) Promise~CodeArtifactSummary[]~
        getCodeArtifact(artifactId: number, signal: AbortSignal) Promise~CodeArtifact~
        createCodeArtifact(input: CodeArtifactInput, signal: AbortSignal) Promise~CodeArtifact~
        updateCodeArtifact(Signature116)
        updateMemory(memoryId: number, input: Partial~MemoryInput~, signal: AbortSignal) unknown
        linkMemories(memoryId: number, relatedIds: number[], signal: AbortSignal) Promise~void~
        unlinkMemories(memoryId: number, targetId: number, signal: AbortSignal) Promise~void~
        listFiles(projectId: number, signal: AbortSignal) Promise~FileSummary[]~
        getFile(fileId: number, signal: AbortSignal) Promise~StoredFile~
    }
    class c0186["KnowledgeRequest"] {
        <<type_alias>>
        alias: Type236
    }
    class c0187["src/http-knowledge.ts"] {
        <<module>>
        object(value: unknown) Type9
        text(value: unknown, empty: unknown, field: unknown) string
        id(value: unknown) number
        ids(value: unknown) number[]
        strings(value: unknown) string[]
        records(value: unknown, key: string) unknown[]
        provenance(value: Type9) Provenance
        entityBody(input: Partial~EntityInput~, partial: unknown) Type9
        entity(value: unknown) Entity
        relationshipBody(input: EntityRelationshipInput) Type9
        relationship(value: unknown) EntityRelationship
        memoryMetadata(value: Type9) Type9
        resourceBody(input: Type237, code: boolean, partial: unknown) Type9
        document(value: unknown) Document
        artifact(value: unknown) CodeArtifact
        summary(value: unknown, code: boolean) Type238
        requestSegment(value: unknown) string
        projectPath(path: string, projectId: number) string
        fileSummary(value: unknown) FileSummary
    }
    class c0188["ApiForgetfulClient"] {
        <<class>>
        knowledge: unknown
        search(request: SearchRequest, signal: AbortSignal) Promise~Memory[]~
        queryMemory(request: SearchRequest, signal: AbortSignal) Promise~MemorySearchResult~
        listProjects(repoName: string, signal: AbortSignal) Promise~Project[]~
        createProject(input: ProjectInput, signal: AbortSignal) Promise~Project~
        linkProject(id: number, repoName: string, signal: AbortSignal) Promise~Project~
        create(input: MemoryInput, signal: AbortSignal) Promise~MemoryCreateResult~
        get(id: number, signal: AbortSignal) Promise~Memory~
        getMemoryEntityIds(id: number, signal: AbortSignal) Promise~number[]~
        supersede(Signature117)
        obsolete(Signature118)
        -validId(id: number) number
    }
    class c0189["ApiForgetfulClientOptions"] {
        <<interface>>
        baseUrl: string
        token: string
        timeoutMs: number
        maxResponseBytes: number
        fetchImpl: typeof fetch
    }
    class c0190["ForgetfulAbortError"] {
        <<class>>
        constructor(message: unknown) unknown
    }
    class c0191["ForgetfulHttpError"] {
        <<class>>
        status: number
        responseBody: string
        constructor(message: string, status: number, responseBody: string) unknown
    }
    class c0192["ForgetfulHttpTransport"] {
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
        fieldLimits(signal: AbortSignal) Type115
        #endpoint(path: string) string
        -responseByteLimit(method: string, url: URL) number
        #request(Signature119)
        -throwResponseError(Signature120)
        -readResponse(response: Response, signal: AbortSignal, maxBytes: number) Promise~string~
    }
    class c0193["ForgetfulSchemaError"] {
        <<class>>
        constructor(message: string) unknown
    }
    class c0194["ForgetfulTimeoutError"] {
        <<class>>
        constructor(message: unknown) unknown
    }
    class c0195["src/http.ts"] {
        <<module>>
        plainObject(value: unknown) Type120
        parseFieldLimits(payload: unknown) Type66
        isObject(value: unknown) Type166
        directEntityId(edge: unknown, memoryId: number) Type37
        requiredString(value: unknown, field: string, allowEmpty: unknown) string
        projectText(value: string, field: string, max: number) string
        optionalString(value: unknown, field: string) Type150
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
        defaultWhenOmitted(value: Type241, fallback: T) T
        searchBody(request: SearchRequest) Type9
        uniqueMemories(memories: Memory[]) Memory[]
        parseLinkedMemories(value: unknown) LinkedMemory[]
        parseSearchPayload(Signature121)
        flattenSearchResult(result: MemorySearchResult) Memory[]
    }
    class c0196["Attachments"] {
        <<interface>>
        documents: Document[]
        artifacts: CodeArtifact[]
        files: FileSummary[]
        fileIds: number[]
    }
    class c0197["ExpansionContext"] {
        <<interface>>
        failures: Type242
    }
    class c0198["KnowledgeExpansionRequest"] {
        <<interface>>
        memories: Memory[]
        entityNames: string[]
        scope: Scope
        projectId: number
        signal: AbortSignal
    }
    class c0199["KnowledgeExpansionResult"] {
        <<interface>>
        text: string
        memoryIds: number[]
        entityIds: number[]
        relationshipIds: number[]
        documentIds: number[]
        codeArtifactIds: number[]
        fileIds: number[]
        failures: Type243
    }
    class c0200["KnowledgeReadService"] {
        <<class>>
        -readMemory: MemoryReader
        constructor(client: KnowledgeClient, options: Type244) unknown
        -client: KnowledgeClient
        expand(request: KnowledgeExpansionRequest) Promise~KnowledgeExpansionResult~
        -findEntities(request: ExpansionContext) Promise~Entity[]~
        -findRelationships(Signature122)
        -collectRelationships(Signature123)
        -resolveRelationshipEndpoints(Signature124)
        -formatRelationships(Signature125)
        -findEntityMemories(Signature126)
        -collectEntityMemories(Signature127)
        -isAllowedEntityMemory(id: number, request: ExpansionContext) Promise~boolean~
        -findAttachments(request: ExpansionContext) Promise~Attachments~
        -formatExpansion(Signature128)
        -appendEntityLines(lines: string[], entities: Entity[]) void
        -appendRelationshipLines(lines: string[], relationships: RelationshipExpansion[]) void
        -appendLinkedMemoryLines(lines: string[], linkedMemories: LinkedMemoryExpansion[]) void
        -appendDocumentLines(lines: string[], documents: Document[]) void
        -appendArtifactLines(lines: string[], artifacts: CodeArtifact[]) void
        -appendFileLines(lines: string[], files: FileSummary[], fileIds: number[]) void
        -emptyExpansion() KnowledgeExpansionResult
    }
    class c0201["KnowledgeReadServiceOptions"] {
        <<interface>>
        readMemory: MemoryReader
    }
    class c0202["LinkedMemoryExpansion"] {
        <<type_alias>>
        entity: Entity
        id: number
        title: string
    }
    class c0203["MemoryReader"] {
        <<type_alias>>
        alias: Type248
    }
    class c0204["RelationshipExpansion"] {
        <<type_alias>>
        relationship: EntityRelationship
        source: Entity
        target: Entity
    }
    class c0205["src/knowledge-read.ts"] {
        <<module>>
        validId(value: unknown) value is number
        validEntity(value: unknown) value is Entity
        validRelationship(value: unknown) value is EntityRelationship
        validMemory(value: unknown) value is Memory
        inEntityScope(entity: Entity, scope: Scope, projectId: number) boolean
        inProjectScope(resourceProjectId: Type90, scope: Scope, projectId: number) boolean
        clean(value: string) string
        safeCall(operation: Type3, request: ExpansionContext, operationName: string) Type249
    }
    class c0206["KnowledgeReadContext"] {
        <<interface>>
        client: ForgetfulClient
        knowledge: KnowledgeClient
        request: KnowledgeReadRequest
        context: KnowledgeToolContext
        projectId: number
        signal: AbortSignal
    }
    class c0207["KnowledgeReadRequest"] {
        <<type_alias>>
        alias: Type250
        operation: string
    }
    class c0208["KnowledgeToolContext"] {
        <<interface>>
        cwd: string
        repoName: string
        commit: string
        project: Type251
        scope: Scope
    }
    class c0209["KnowledgeToolResult"] {
        <<interface>>
        content: Type252
        details: Type9
        file: StoredFile
    }
    class c0210["KnowledgeWriteContext"] {
        <<interface>>
        client: ForgetfulClient
        knowledge: KnowledgeClient
        request: KnowledgeWriteRequest
        context: KnowledgeToolContext
        projectId: number
        signal: AbortSignal
        beforeWrite: Type86
        checkWriteState: Type41
    }
    class c0211["KnowledgeWriteRequest"] {
        <<type_alias>>
        alias: Type250
        operation: string
    }
    class c0212["ResolvedWriteProject"] {
        <<interface>>
        id: number
        repoName: string
    }
    class c0213["ToolImage"] {
        <<type_alias>>
        data: string
        mimeType: string
        type: Type253
    }
    class c0214["ToolText"] {
        <<type_alias>>
        text: string
        type: Type254
    }
    class c0215["src/knowledge-tools.ts"] {
        <<module>>
        leftoverSearchField(description: string) unknown
        isEntityType(value: unknown) value is EntityType
        record(value: unknown, label: string) Type9
        requiredText(value: unknown, field: string, max: number) string
        optionalText(value: unknown, field: string, max: number) Type150
        requiredId(value: unknown, field: string) number
        optionalId(value: unknown, field: string) Type37
        boundedId(value: unknown, field: string, maximum: number) Type37
        requiredIds(value: unknown, field: string) number[]
        optionalIds(value: unknown, field: string) Type157
        requiredStrings(value: unknown, field: string, maxItems: unknown) string[]
        optionalStrings(value: unknown, field: string, maxItems: unknown) Type158
        optionalImportance(value: unknown) Type37
        commit(value: unknown) Type150
        checkOperation(value: unknown, choices: Set~string~) string
        containsSensitiveData(value: unknown) boolean
        rejectSensitiveInput(value: unknown) void
        need(input: Type9, fields: Type255) void
        validateReadSearch(input: Type9, op: string) void
        validateReadPagination(input: Type9, op: string) void
        validateKnowledgeReadRequest(value: unknown) KnowledgeReadRequest
        validateEntityFields(input: Type9) void
        validateKnowledgeWriteRequest(value: unknown) KnowledgeWriteRequest
        rich(client: ForgetfulClient) KnowledgeClient
        currentProject(context: KnowledgeToolContext, requested: number) number
        resolveWriteProject(Signature129)
        inMemoryProject(memory: Memory, projectId: number) boolean
        inEntityProject(entity: Entity, projectId: number) boolean
        json(value: unknown) string
        page(value: Type256, field: Type257, offset: number, limit: number) unknown
        listPage(values: T[], offset: number, limit: number) Type258
        boundedListPage(values: T[], offset: number, limit: number) Type259
        fileContent(file: StoredFile, offset: number, limit: number) Type260
        readResult(value: unknown, details: Type9) KnowledgeToolResult
        assertReadMemory(Signature130)
        assertReadEntity(Signature131)
        requireReadKnowledge(read: KnowledgeReadContext) KnowledgeClient
        requestedReadProject(read: KnowledgeReadContext) Type37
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
        executeKnowledgeRead(Signature132)
        provenance(context: KnowledgeToolContext, request: Type9) Type261
        effectiveCommit(context: KnowledgeToolContext, request: Type9) Type150
        updateProvenance(Signature133)
        beforeMutation(beforeWrite: Type262, signal: AbortSignal) Promise~void~
        memoryInProject(Signature134)
        entityInProject(Signature135)
        hydrateEntities(Signature136)
        validateAttachments(Signature137)
        compactString(value: unknown) unknown
        compactObjectEntry(key: string, value: unknown, depth: number) unknown
        compactWriteValue(value: unknown, depth: unknown) unknown
        writeResult(value: unknown, operation: string) KnowledgeToolResult
        createMemory(Signature138)
        createEntity(Signature139)
        createDocument(Signature140)
        createCodeArtifact(Signature141)
        replacementMemory(write: KnowledgeWriteContext) Promise~Memory~
        updateMemory(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        supersedeMemory(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        linkMemories(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        updateEntity(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        linkEntityMemory(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        createRelationship(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        updateDocument(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        updateCodeArtifact(write: KnowledgeWriteContext) Promise~KnowledgeToolResult~
        executeKnowledgeWrite(Signature142)
    }
    class c0216["KnowledgeAttachmentIds"] {
        <<interface>>
        documentIds: number[]
        codeArtifactIds: number[]
    }
    class c0217["KnowledgeCodeArtifactPlan"] {
        <<interface>>
        key: string
        existingId: number
        input: CodeArtifactInput
    }
    class c0218["KnowledgeDocumentPlan"] {
        <<interface>>
        key: string
        existingId: number
        input: DocumentInput
    }
    class c0219["KnowledgeEntityMemoryLinkPlan"] {
        <<interface>>
        entityKey: string
    }
    class c0220["KnowledgeEntityPlan"] {
        <<interface>>
        key: string
        existingId: number
        input: EntityInput
    }
    class c0221["KnowledgeMemoryReader"] {
        <<type_alias>>
        alias: Type248
    }
    class c0222["KnowledgeRelationshipPlan"] {
        <<interface>>
        key: string
        existingId: number
        sourceEntityKey: string
        targetEntityKey: string
        input: EntityRelationshipInput
    }
    class c0223["KnowledgeWriteCheckpoint"] {
        <<type_alias>>
        alias: Type263
    }
    class c0224["KnowledgeWriteGuard"] {
        <<type_alias>>
        alias: Type86
    }
    class c0225["KnowledgeWritePlan"] {
        <<interface>>
        operationId: string
        projectId: number
        memoryId: number
        expectedClaim: Type264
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
    class c0226["KnowledgeWriteReceipt"] {
        <<interface>>
        key: string
        id: number
        occurrence: number
    }
    class c0227["KnowledgeWriteSave"] {
        <<type_alias>>
        alias: Type86
    }
    class c0228["KnowledgeWriteState"] {
        <<interface>>
        failure: Type265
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
    class c0229["KnowledgeWriter"] {
        <<class>>
        constructor(Signature143)
        -client: WriteClient
        -readMemory: KnowledgeMemoryReader
        -assertCanWrite: Type41
        -attachmentMemory(plan: KnowledgeWritePlan, signal: AbortSignal) Promise~Memory~
        -recordCreateFailure(Signature144)
        -createOnce(Signature145)
        -writeEntity(Signature146)
        -writeEntities(Signature147)
        -writeDocument(Signature148)
        -writeDocuments(Signature149)
        -writeCodeArtifact(Signature150)
        -writeCodeArtifacts(Signature151)
        -requestedAttachmentIds(Signature152)
        -attachmentIds(memory: Memory, requested: KnowledgeAttachmentIds) KnowledgeAttachmentIds
        -attachmentsDiffer(memory: Memory, ids: KnowledgeAttachmentIds) boolean
        -attachmentPatch(ids: KnowledgeAttachmentIds) Type268
        -writeConnection(Signature153)
        -writeAttachments(Signature154)
        -writeRelationship(Signature155)
        -writeRelationships(Signature156)
        -writeEntityMemoryLink(Signature157)
        -writeEntityMemoryLinks(Signature158)
        -writeLinkedMemory(Signature159)
        -writeLinkedMemories(Signature160)
        execute(Signature161)
    }
    class c0230["ResourceSlot"] {
        <<type_alias>>
        alias: Type270
        occurrence: number
    }
    class c0231["WriteClient"] {
        <<type_alias>>
        alias: Type271
    }
    class c0232["src/knowledge-write.ts"] {
        <<module>>
        resourceSlots(resources: T[]) ResourceSlot~T~[]
        copyState(value: KnowledgeWriteState) KnowledgeWriteState
        positiveId(value: unknown) value is number
        stateWithNumber(Signature162)
        stateId(values: KnowledgeWriteReceipt[], key: string, occurrence: unknown) Type37
        selectedIds(values: KnowledgeWriteReceipt[], resources: Type272) number[]
        uniqueIds(values: number[]) number[]
        sameIds(left: Type157, right: number[]) boolean
        receipts(value: unknown) KnowledgeWriteReceipt[]
        normalizedState(previous: Partial~KnowledgeWriteState~) KnowledgeWriteState
        hasValue(values: string[], value: string) boolean
        instructionId(plan: KnowledgeWritePlan) string
    }
    class c0233["DiagnosticLogger"] {
        <<interface>>
        +emit(level: Type113, event: string, data: Type9) void
        +flush() Promise~void~
    }
    class c0234["FileLogLevel"] {
        <<type_alias>>
        alias: Type273
    }
    class c0235["FileLogger"] {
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
        constructor(options: Type274) unknown
        -options: Type274
        setLevel(level: FileLogLevel) void
        emit(level: Type113, event: string, data: Type9) void
        -enqueue(level: Type113, event: string, data: Type9) void
        -encode(level: Type113, row: Type9) Type275
        -fitLine(row: Type9) string
        -write(lines: string[], trace: boolean, generation: number) Promise~void~
        -traceLines(row: Type9, payload: string) Type158
        -traceFileCount(lines: string[], used: unknown) number
        -rotate() Promise~void~
        -warn(error: unknown) void
        close() Promise~void~
        flush() Promise~void~
    }
    class c0236["src/logging.ts"] {
        <<module>>
        processExited(pid: number) boolean
        listLogFiles(directory: string) unknown
        pruneDirectory(directory: string, current: Type52) Promise~void~
        limit(value: Type37, fallback: number) number
        excludeCredentials(value: unknown) unknown
        correlation(data: unknown) Type9
    }
    class c0237["src/memory-context.ts"] {
        <<module>>
        storedMemoryContext(context: string) string
        replacementMemoryContext(context: string) string
        replacementMemoryInput(input: MemoryInput) MemoryInput
    }
    class c0238["CompactedMemoryHistory"] {
        <<interface>>
        summary: string
        retainedMessages: Message[]
        condensedPriorSummary: boolean
    }
    class c0239["ContextWindowError"] {
        <<class>>
    }
    class c0240["MemoryHistorySummaryOptions"] {
        <<interface>>
        model: Model~any~
        compactionSettings: CompactionSettings
        contextLimitTokens: number
        signal: AbortSignal
        sessionId: string
        complete: SummaryCompletion
    }
    class c0241["MemoryTaskContext"] {
        <<class>>
        -settings: typeof DEFAULT_COMPACTION_SETTINGS
        -contextWindow: number
        -originalHistory: Set~Message~
        -compactedHistory: CompactedMemoryHistory
        -summaryMessage: Message
        constructor(Signature163)
        -model: Model~any~
        -task: Message
        getCompactedHistory() Type277
        prepare(Signature164)
        prepareCapture(Signature165)
        -prepareContext(Signature166)
        -applyCondensedSummary(context: Context, summary: string, previousSize: number) number
        -applySummary(Signature167)
        -outputAllowance(context: Context) number
    }
    class c0242["SummaryCompletion"] {
        <<type_alias>>
        alias: Type280
    }
    class c0243["src/model-context.ts"] {
        <<module>>
        objectRecord(value: unknown) Type166
        modelEvidence(record: unknown, options: Type281) unknown
        evidenceMessage(Signature168)
        evidencePageContent(page: ModelEvidencePage) Type282
        textTokens(text: string) number
        contextTokens(context: Context) number
        assertFits(Signature169)
        validatePositiveSafeInteger(value: unknown, label: string) number
        entriesFor(messages: Message[]) SessionMessageEntry[]
        recentCutIndex(messages: Message[], keepRecentTokens: number) number
        assertImageSupport(context: Context, model: Model~any~) void
        summaryEvidence(message: Message, index: number) UserMessage
        privateContextWindow(model: Model~any~, contextLimitTokens: unknown) number
        compactedSummaryMessage(summary: string, timestamp: unknown) UserMessage
        compactionSettings(settings: CompactionSettings) typeof DEFAULT_COMPACTION_SETTINGS
        outputCeiling(Signature170)
        summaryReplyAllowance(Signature171)
        summaryBudget(model: Model~any~, settings: typeof DEFAULT_COMPACTION_SETTINGS) Type283
        shouldCondenseSummary(Signature172)
        summaryFocusInstructions(targetTokens: number, updating: boolean) string
        resolvedOutputAllowance(Signature173)
        smallerSummaryBatch(messages: Message[], count: number) number
        condenseMemorySummary(Signature174)
        summarizeMemoryHistory(Signature175)
    }
    class c0244["MemoryModelHeaderTransform"] {
        <<type_alias>>
        alias: Type285
    }
    class c0245["ModelPickerContext"] {
        <<interface>>
        modelRegistry: Type286
        scopedModels: Type287
    }
    class c0246["ModelRegistryPort"] {
        <<interface>>
        +find(provider: string, modelId: string) Type226
        +complete(Signature176)
    }
    class c0247["PiMemoryModel"] {
        <<class>>
        version: string
        -classificationTimeoutMs: number
        -sessionId: string
        -transformHeaders: MemoryModelHeaderTransform
        -logger: DiagnosticLogger
        -compactionSettings: CompactionSettings
        -contextLimitTokens: number
        constructor(Signature177)
        -registry: ModelRegistryPort
        -selection: ModelSelection
        complete(request: ModelRequest) Promise~unknown~
        prepareCapture(request: ModelRequest) Type180
        -emit(level: Type113, event: string, request: ModelRequest, data: Type9) void
        -completeRequest(request: ModelRequest, preparationOnly: unknown) Promise~unknown~
        -completeAttempt(Signature178)
        -executeRead(Signature179)
        -validateSubmission(submission: ModelSubmissionTool, tool: Tool, call: ToolCall) unknown
        -completeWithSubmission(Signature180)
    }
    class c0248["PiMemoryModelOptions"] {
        <<interface>>
        logger: DiagnosticLogger
        classificationTimeoutMs: number
        timeoutMs: number
        sessionId: string
        transformHeaders: MemoryModelHeaderTransform
        compactionSettings: CompactionSettings
        contextLimitTokens: number
    }
    class c0249["RequestDeadline"] {
        <<interface>>
        controller: AbortController
        callerAbort: Promise~never~
        timeout: Promise~never~
        timedOut: boolean
        providerCalls: number
        compactionCalls: number
        +cleanup() void
    }
    class c0250["src/model.ts"] {
        <<module>>
        serializeInput(input: unknown) string
        ensureCompletionFinished(Signature181)
        modelLabel(model: ModelSelection) string
        isOpenCodeModel(model: Model~any~) boolean
        openCodeSessionHeaders(model: Model~any~, sessionId: Type150) Type290
        requestTimeout(request: ModelRequest, classificationTimeoutMs: number) number
        requestOptions(Signature182)
        textBlock(text: string) TextContent
        submissionTool(submission: Type292) Tool
        toolCalls(message: AssistantMessage) ToolCall[]
        rejectionText(error: unknown) string
        sanitizedAssistantForHistory(message: AssistantMessage) AssistantMessage
        errorToolResult(call: ToolCall, error: string) ToolResultMessage
        appendCallCountCorrection(Signature183)
        requestDeadline(request: ModelRequest, timeoutMs: number) RequestDeadline
        throwRequestFailure(Signature184)
        resolveMemoryModel(Signature185)
        modelSelectionFromModel(model: Model~any~) ModelSelection
        availableMemoryModels(ctx: ModelPickerContext) Model~any~[]
    }
    class c0251["src/privacy.ts"] {
        <<module>>
        sanitizeText(text: string) string
        diagnosticMessage(error: unknown) string
        errorMessage(error: unknown) string
        hasSensitiveData(text: string) boolean
        isMemoryOperation(toolName: string) boolean
        sanitizeValue(value: unknown) unknown
    }
    class c0252["AgentProjectInitInput"] {
        <<interface>>
        name: string
        description: string
        projectId: number
    }
    class c0253["ProjectInitError"] {
        <<class>>
    }
    class c0254["src/project-init.ts"] {
        <<module>>
        existingMapping(projects: Project[], repoName: string) Type294
        validateAgentProjectDetails(repoName: string, input: AgentProjectInitInput) ProjectInput
        promptNewProject(ctx: ExtensionContext, repoName: string) Type295
        promptExistingProject(Signature186)
        initialiseProject(Signature187)
        initialiseProjectForAgent(Signature188)
    }
    class c0255["DurableQueueStore"] {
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
        -now: Type109
        -snapshotPrefix: string
        constructor(options: Type297) unknown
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
        -mutate(operation: Type298) Promise~T~
        -pruneFailedJobs(state: QueueState) boolean
        -prune(state: QueueState) void
        -updateWatermark(state: QueueState, update: WatermarkAdvance) QueueWatermark
        enqueue(snapshot: CaptureSnapshot) Promise~QueueEnqueueResult~
        enqueueSnapshot(snapshot: CaptureSnapshot) Promise~QueueEnqueueResult~
        advanceWatermark(update: Type299) Promise~QueueWatermark~
        getWatermark(sessionId: string, branchId: string) Promise~QueueWatermark~
        resolveBranchId(Signature189)
        currentWatermark(context: Type145) Promise~QueueWatermark~
        completeProjectDiscovery(context: Type300) Promise~void~
        listPending(identity: QueueIdentity) Promise~QueueJob[]~
        listJobs(identity: QueueIdentity) Promise~QueueJob[]~
        listJobMetadata(identity: QueueIdentity) Promise~QueueJobMetadata[]~
        getJob(jobId: string) Type130
        refreshCaptureHistory(jobId: string) Type301
        -reusableHistory(snapshot: CaptureSnapshot, watermark: QueueWatermark) Type302
        hasClaimableWork(identity: QueueIdentity, excludeBranches: Type303) Promise~boolean~
        claimNext(identity: QueueIdentity, branch: Type304, onDiscarded: Type305) Type130
        -matchesBranch(job: QueueJob, branch: Type306) boolean
        -runningJobCanBeRecovered(job: QueueJob, currentTime: number) boolean
        -claimJob(job: QueueJob) void
        releaseProgress(jobId: string, replenishModelCalls: unknown) Promise~void~
        cancel(Signature190)
        checkpoint(jobId: string, patch: QueueCheckpoint) Promise~QueueJob~
        checkpoint(jobId: string, candidateId: string, outcome: unknown) Promise~QueueJob~
        checkpoint(jobId: string, patchOrCandidate: Type307, outcome: unknown) Promise~QueueJob~
        -compactJobSnapshot(Signature191)
        -recordCompletedCapture(state: QueueState, job: StoredQueueJob) Promise~void~
        -applyCheckpointPatch(job: StoredQueueJob, patch: QueueCheckpoint) void
        complete(jobId: string) Promise~QueueJob~
        addConflict(conflict: PendingConflict) Promise~PendingConflict~
        getConflict(conflictId: string) Type308
        pendingConflicts(Signature192)
        listPendingConflicts(Signature193)
        markConflictHandedOff(conflictId: string, entryId: string) Promise~void~
        updateConflict(Signature194)
        withWorkerLock(identity: QueueIdentity, branch: Type304, operation: Type3) Type249
        close() Promise~void~
    }
    class c0256["DurableQueueStoreOptions"] {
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
        now: Type109
    }
    class c0257["FileLock"] {
        <<interface>>
        token: string
        +release() Promise~void~
    }
    class c0258["HistoryCache"] {
        <<interface>>
        digest: string
        throughEntryId: string
        entryIds: string[]
    }
    class c0259["PendingConflict"] {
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
        status: Type309
        handoffEntryId: string
        replacementId: number
        uncertainWrite: string
        supersession: SupersessionReceipt
        replacement: Type310
        resolution: unknown
        createdAt: string
        updatedAt: string
    }
    class c0260["QueueBusyError"] {
        <<class>>
        constructor(path: string) unknown
    }
    class c0261["QueueCheckpoint"] {
        <<interface>>
        status: QueueJobStatus
        callCount: number
        extractedCandidates: unknown[]
        candidateOutcomes: Type9
        submissionRejections: string[]
        lastError: string
        startedAt: string
        supersession: SupersessionReceipt
        inspectionEntries: EvidenceEntry[]
        compactedConversation: CompactedConversation
    }
    class c0262["QueueEnqueueResult"] {
        <<interface>>
        queued: boolean
        jobId: string
        reason: string
        historyError: string
    }
    class c0263["QueueIdentity"] {
        <<interface>>
        instanceId: string
        endpoint: string
        accountId: string
    }
    class c0264["QueueJob"] {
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
        candidateOutcomes: Type9
        submissionRejections: string[]
        lastError: string
        uncertainWrite: string
        supersession: SupersessionReceipt
        createdAt: string
        updatedAt: string
        startedAt: string
        ownerPid: number
    }
    class c0265["QueueJobMetadata"] {
        <<interface>>
        snapshot: Type311
    }
    class c0266["QueueJobStatus"] {
        <<type_alias>>
        alias: Type312
    }
    class c0267["QueueState"] {
        <<interface>>
        version: Type313
        jobs: StoredQueueJob[]
        conflicts: PendingConflict[]
        watermarks: Type314
    }
    class c0268["QueueWatermark"] {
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
    class c0269["SnapshotPayload"] {
        <<type_alias>>
        alias: Type315
        historyEntryIds: string[]
        replacedSummaryDigests: string[]
    }
    class c0270["StoredQueueJob"] {
        <<interface>>
        snapshotDigest: string
        inspectionDigest: string
    }
    class c0271["SupersessionReceipt"] {
        <<interface>>
        oldMemoryId: number
        replacementId: number
        operation: Type316
        status: Type74
    }
    class c0272["WatermarkAdvance"] {
        <<interface>>
        sessionId: string
        branchId: string
        entryIds: string[]
        finalEntryId: string
        snapshotId: string
        dedupeKey: string
    }
    class c0273["src/queue.ts"] {
        <<module>>
        summaryTextDigest(text: string) string
        jsonSnapshot(value: T) T
        nowIso(now: Type109) string
        contextKey(sessionId: string, branchId: string) string
        dedupeKey(snapshot: CaptureSnapshot) string
        jobIdFor(key: string) string
        scrubDiagnostic(value: string) string
        outcomeRecord(value: unknown) Type9
        interruptedWrite(job: QueueJob) boolean
        releaseCompletedArtifacts(job: StoredQueueJob) void
        normaliseState(value: unknown) QueueState
        validateInspectionEntry(input: EvidenceEntry, reserved: Set~string~) void
        isProcessAlive(pid: unknown) boolean
        identityMatches(job: QueueJob, identity: QueueIdentity) boolean
        conflictIdentityMatches(conflict: PendingConflict, identity: QueueIdentity) boolean
        shouldRetain(timestamp: string, now: number, retentionMs: number) boolean
        diagnosticError(error: unknown) string
        recordId(value: unknown) Type150
        orderedSourceEntryIds(snapshot: CaptureSnapshot) Type158
        summaryCursor(snapshot: CaptureSnapshot) Type317
        cursorComparison(candidate: Type318, current: Type319) Type37
        clearHistoryCache(watermark: QueueWatermark) void
        historyCaches(watermark: QueueWatermark) HistoryCache[]
        setHistoryCaches(watermark: QueueWatermark, caches: HistoryCache[]) void
    }
    class c0274["DeadlineSignal"] {
        <<interface>>
        signal: AbortSignal
        finish: Type41
        pause: Type41
        resume: Type41
        expired: Type52
        diagnostic: Type320
    }
    class c0275["DeeperRecallRequest"] {
        <<interface>>
        query: string
        context: WorkContext
        scope: Scope
        signal: AbortSignal
        deadlineMs: number
        projects: Project[]
    }
    class c0276["RecallPlan"] {
        <<interface>>
        search: boolean
        queries: string[]
        queryIntent: string
        entities: string[]
        repositorySpecific: boolean
        projectId: number
    }
    class c0277["RecallRequest"] {
        <<interface>>
        diagnosticContext: Type321
        prompt: string
        context: WorkContext
        scope: Scope
        classificationPolicy: string
        recallPolicy: string
        signal: AbortSignal
        deadlineMs: number
        authorizeProject: Type322
        projects: Project[]
        sessionContext: EvidenceEntry[]
        onPlan: Type323
    }
    class c0278["RecallResult"] {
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
    class c0279["RecallService"] {
        <<class>>
        -defaultDeadlineMs: number
        -failureThreshold: number
        -cooldownMs: number
        -now: Type324
        -knowledge: KnowledgeReadService
        -concurrency: number
        -failures: unknown
        -openedAt: Type37
        constructor(Signature195)
        -client: ForgetfulClient
        -model: MemoryModelClient
        recall(request: RecallRequest) Promise~RecallResult~
        -recallReadTool(Signature196)
        -finishFailure(Signature197)
        -finishReview(Signature198)
        deeper(request: DeeperRecallRequest) Promise~RecallResult~
        -memoryInScope(memory: Memory, scope: Scope, projectId: number) boolean
        -optionalKnowledge(Signature199)
        -resultWithKnowledge(Signature200)
        -plannerInput(request: RecallRequest) unknown
        -authorizeProjectSelection(Signature201)
        -requestsDifferentProject(Signature202)
        -searchMemories(Signature203)
        -searchFailure(error: unknown) unknown
        -searchRequest(Signature204)
        -queryContext(plan: RecallPlan) string
        -resolveScope(Signature205)
        -contextProjectResolution(context: WorkContext) ScopeResolution
        -matchResolution(matches: Project[]) ScopeResolution
        -ensureLive(deadline: DeadlineSignal) void
        -empty(scope: Scope, reason: string) RecallResult
        -circuitOpen() boolean
        -recordFailure() void
        -recordSuccess() void
    }
    class c0280["RecallServiceOptions"] {
        <<interface>>
        concurrency: number
        deadlineMs: number
        circuitFailureThreshold: number
        circuitCooldownMs: number
        now: Type324
    }
    class c0281["ReviewValidationError"] {
        <<class>>
        constructor(message: string, debug: string) unknown
        debug: string
    }
    class c0282["ScopeResolution"] {
        <<interface>>
        projectId: number
        project: Project
        reason: string
    }
    class c0283["SearchOutcome"] {
        <<interface>>
        memories: Memory[]
        failed: boolean
        diagnostic: string
        failure: unknown
    }
    class c0284["src/recall.ts"] {
        <<module>>
        isForgetfulResponseError(error: unknown) Type329
        isObject(value: unknown) Type166
        plannerString(value: unknown, field: string, required: unknown) string
        positiveInteger(value: unknown, field: string) number
        abortError() Error
        isAbort(error: unknown) boolean
        failureReason(deadline: DeadlineSignal, callerSignal: AbortSignal) string
        exceptionDiagnostic(stage: string, error: unknown) string
        trim(value: string, max: number) string
        repositoryIdentity(context: WorkContext) Type150
        repoAwareQuery(query: string, context: WorkContext, repositorySpecific: boolean) string
        availableProjects(context: WorkContext, supplied: Project[]) Project[]
        createDeadlineSignal(callerSignal: Type240, deadlineMs: number) DeadlineSignal
        raceAbort(promise: Promise~T~, signal: AbortSignal) Promise~T~
        parseQueries(value: unknown, search: boolean) string[]
        parseEntities(value: unknown) string[]
        parsePlan(value: unknown) RecallPlan
        validateMemory(value: unknown) Type330
        formatRecall(Signature206)
        reviewSources(result: Partial~RecallResult~) Type332
        sourceLabels(sources: ReturnType~typeof reviewSources~) string[]
        boundDebugText(value: string, max: number, marker: string) string
        reviewerOutputText(value: unknown) string
        reviewMismatchDirection(value: unknown) Type150
        reviewValidationDebug(Signature207)
        submissionAttemptTrace(rejections: string[], exhausted: unknown, label: Type333) string
        parseReview(value: unknown, candidates: RecallResult) Type334
        recallReviewSubmission(Signature208)
        sanitizePolicy(value: string) string
    }
    class c0285["src/repository.ts"] {
        <<module>>
        repositoryName(value: string) string
    }
    class c0286["SetupHelp"] {
        <<interface>>
        newInstance: boolean
        route: Type336
    }
    class c0287["src/setup.ts"] {
        <<module>>
        promptSetupHelp(ctx: ExtensionContext) Type337
        buildSetupPrompt(help: SetupHelp, agentDir: string, settingsPath: string) string
    }
    class c0288["CaptureSnapshotWithStatus"] {
        <<interface>>
        finalStopReason: string
    }
    class c0289["MessageRecord"] {
        <<interface>>
        role: unknown
        content: unknown
        toolName: unknown
        isError: unknown
        stopReason: unknown
        toolCallId: unknown
        details: unknown
    }
    class c0290["SnapshotOptions"] {
        <<interface>>
        session: SnapshotSessionReader
        context: WorkContext
        instanceId: string
        mode: CaptureMode
        scope: Scope
        policy: string
        modelVersion: string
        afterEntryId: Type10
        baselineEntryId: Type10
        branchId: string
        createdAt: string
        leafEntryId: string
        excludedEvidenceEntryIds: readonly string[]
        includeToolEvidence: Type338
    }
    class c0291["SnapshotResult"] {
        <<type_alias>>
        alias: Type339
        snapshot: CaptureSnapshotWithStatus
        status: Type340
        finalEntryId: string
        reason: string
        status: Type341
    }
    class c0292["SnapshotSessionReader"] {
        <<interface>>
        +getSessionId() string
        +getLeafId() Type10
        +getBranch(fromId: string) SessionEntry[]
    }
    class c0293["src/snapshot.ts"] {
        <<module>>
        isRecord(value: unknown) Type166
        asMessage(entry: SessionEntry) Type342
        contentText(content: unknown) string
        safeText(text: string) string
        sanitizeConversation(value: unknown) unknown
        sanitizeCaptureConversation(conversation: readonly unknown[]) unknown[]
        sanitizeCaptureSnapshot(snapshot: CaptureSnapshot) CaptureSnapshot
        conversationForEntry(entry: SessionEntry) unknown
        rootId(branch: SessionEntry[], fallback: string) string
        snapshotId(sessionId: string, branchId: string, finalEntryId: string) string
        deltaStartIndex(Signature209)
        toolEvidence(id: string, message: MessageRecord, includeToolEvidence: Type344) Type343
        evidenceForEntry(entry: SessionEntry, includeToolEvidence: Type345) Type343
        lastAssistantEntry(entries: SessionEntry[]) Type346
        collectEvidence(entries: SessionEntry[], includeToolEvidence: Type344) EvidenceEntry[]
        captureSummaryRecord(history: CaptureHistorySummary) unknown
        captureConversation(snapshot: CaptureSnapshot) readonly unknown[]
        compactCaptureSnapshot(Signature210)
        reuseCaptureHistory(snapshot: CaptureSnapshot, history: Type347) CaptureSnapshot
        buildCaptureSnapshot(options: SnapshotOptions) SnapshotResult
    }
    class c0294["SourceInspectionError"] {
        <<interface>>
        name: string
        message: string
        code: string
    }
    class c0295["SourceInspectionRequest"] {
        <<type_alias>>
        alias: Type348
        path: string
        path: never
        url: never
        url: string
    }
    class c0296["SourceInspectionResult"] {
        <<type_alias>>
        alias: Type349
        status: Type350
        identifier: string
        content: string
        observedAt: string
        contentHash: string
        sanitized: boolean
        page: Type351
        source_repo: string
        source_files: string[]
        source_url: string
        encoding_version: string
        fileState: Type352
        provenanceError: SourceInspectionError
        httpStatus: number
        status: Type353
        observedAt: string
        error: SourceInspectionError
        source_url: string
        httpStatus: number
        httpStatusText: string
        body: string
    }
    class c0297["SourceInspector"] {
        <<class>>
        -root: Type354
        constructor(options: SourceInspectorOptions) unknown
        -options: SourceInspectorOptions
        inspect(input: unknown, signal: AbortSignal) Promise~SourceInspectionResult~
        -inspectUrl(request: Type355, signal: AbortSignal) Promise~SourceInspectionResult~
        -getUrl(url: URL, allowLoopback: boolean, signal: AbortSignal) Type356
        -check(signal: AbortSignal) void
        -readFile(cwd: string, path: string, signal: AbortSignal) Promise~Buffer~
        -provenance(cwd: string, path: string, bytes: Buffer, signal: AbortSignal) unknown
        -git(cwd: string, args: string[], signal: AbortSignal) Promise~string~
    }
    class c0298["SourceInspectorOptions"] {
        <<interface>>
        cwd: string
        repoName: string
        canRead: Type52
    }
    class c0299["src/source-inspection.ts"] {
        <<module>>
        loopback(host: string) boolean
        validateUrl(url: URL) string
        validateAddress(address: string, allowLoopback: boolean) void
        errorDetails(error: unknown) SourceInspectionError
        sourceContent(bytes: Buffer, request: SourceInspectionRequest) unknown
        requireInside(cwd: string, path: string) void
    }
    c0000 ..> c0183 : defaultExtension() calls createForgetfulExtension()
    c0003 ..> c0004 : setLabel() calls refresh()
    c0003 ..> c0081 : dispose() calls stop()
    c0004 --> c0003 : field loader
    c0004 ..> c0003 : 4 relationships (see list)
    c0004 ..> c0004 : 3 relationships (see list)
    c0004 ..> c0081 : refresh() calls now()
    c0005 ..> c0005 : 9 relationships (see list)
    c0005 ..> c0006 : 35 relationships (see list)
    c0005 ..|> c0032 : implements
    c0005 ..> c0033 : 7 relationships (see list)
    c0005 ..> c0146 : type in plans
    c0005 ..> c0148 : type in capabilities
    c0005 ..> c0151 : type in plan
    c0005 ..> c0152 : type in plans
    c0005 ..> c0153 : type in projects
    c0005 ..> c0154 : type in task
    c0005 ..> c0156 : type in tasks
    c0005 --> c0189 : field options
    c0005 ..> c0189 : type in constructor
    c0005 --> c0192 : field transport
    c0005 ..> c0192 : 7 relationships (see list)
    c0005 ..> c0205 : clean() calls clean()
    c0005 ..> c0251 : 2 relationships (see list)
    c0006 ..> c0006 : 17 relationships (see list)
    c0006 ..> c0155 : type in taskRecord
    c0006 ..> c0193 : invalid() constructs ForgetfulSchemaError
    c0007 ..|> c0031 : implements
    c0007 ..> c0102 : 3 relationships (see list)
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
    c0016 ..> c0145 : 7 relationships (see list)
    c0016 ..> c0152 : 6 relationships (see list)
    c0016 ..> c0156 : 2 relationships (see list)
    c0016 ..> c0157 : type in resolveDoneExpanded
    c0016 ..> c0159 : type in renderProgressBar
    c0016 ..> c0161 : 11 relationships (see list)
    c0016 ..> c0284 : wrapMultiline() calls trim()
    c0018 ..> c0003 : command() calls refresh()
    c0018 ..> c0016 : status() calls timestamp()
    c0018 ..> c0018 : 34 relationships (see list)
    c0018 ..> c0019 : 2 relationships (see list)
    c0018 ..> c0021 : 4 relationships (see list)
    c0018 ..> c0024 : 8 relationships (see list)
    c0018 ..> c0034 : type in display
    c0018 --> c0035 : field controller
    c0018 ..> c0035 : type in constructor
    c0018 ..> c0183 : 3 relationships (see list)
    c0018 ..> c0284 : command() calls trim()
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
    c0019 ..> c0145 : type in lastVisibleOpenTask
    c0019 ..> c0157 : type in lastVisibleOpenTask
    c0019 ..> c0161 : 3 relationships (see list)
    c0020 --> c0035 : field controller
    c0021 ..> c0016 : renderPlanningPanel() calls renderCompactPanel()
    c0021 ..> c0034 : type in renderPlanningPanel
    c0021 ..> c0251 : text() calls sanitizeText()
    c0022 --> c0029 : field detailError
    c0022 --> c0034 : field planTasks
    c0022 --> c0151 : field planDetail
    c0022 --> c0152 : field plans
    c0022 --> c0154 : field taskDetail
    c0023 --> c0022 : field overview
    c0023 --> c0033 : field planResult
    c0023 --> c0146 : field filter
    c0023 --> c0151 : field planResult
    c0023 --> c0156 : field tasks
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
    c0024 ..> c0081 : 2 relationships (see list)
    c0024 ..> c0146 : 2 relationships (see list)
    c0024 ..> c0152 : 3 relationships (see list)
    c0024 ..> c0156 : 2 relationships (see list)
    c0024 ..> c0161 : 4 relationships (see list)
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
    c0027 ..> c0156 : 2 relationships (see list)
    c0027 ..> c0161 : defaultTaskId() calls groupedTaskOrder()
    c0030 --> c0029 : field error
    c0030 --> c0149 : field counts
    c0030 --> c0156 : 2 relationships (see list)
    c0032 ..> c0033 : 6 relationships (see list)
    c0032 ..> c0146 : type in plans
    c0032 ..> c0148 : type in capabilities
    c0032 ..> c0151 : type in plan
    c0032 ..> c0152 : type in plans
    c0032 ..> c0153 : type in projects
    c0032 ..> c0154 : type in task
    c0032 ..> c0156 : type in tasks
    c0033 --> c0029 : field error
    c0034 --> c0029 : 2 relationships (see list)
    c0034 --> c0030 : field planTasks
    c0034 --> c0146 : field planFilter
    c0034 --> c0148 : field capability
    c0034 --> c0151 : field planDetail
    c0034 --> c0152 : field plans
    c0034 --> c0153 : field projects
    c0034 --> c0154 : field taskDetail
    c0035 --> c0034 : field state
    c0035 ..> c0034 : type in subscribe
    c0035 ..> c0146 : type in setPlanFilter
    c0037 ..> c0005 : createPlanningRuntime() constructs ApiPlanningReader
    c0037 ..> c0007 : createPlanningRuntime() constructs LocalPlanningPreferences
    c0037 ..> c0018 : 6 relationships (see list)
    c0037 ..> c0024 : 3 relationships (see list)
    c0037 ..> c0081 : createPlanningRuntime() calls now()
    c0037 ..> c0091 : type in createPlanningRuntime
    c0040 ..> c0038 : type in initialCorrectionCycle
    c0040 ..> c0132 : type in captureFailureReport
    c0040 ..> c0144 : correctableCaptureError() calls rejectedHttpError()
    c0040 ..> c0251 : captureFailureReport() calls sanitizeValue()
    c0041 ..> c0041 : mergeFitRule() calls exampleLengths()
    c0041 ..> c0122 : 4 relationships (see list)
    c0042 --> c0043 : 2 relationships (see list)
    c0042 --> c0044 : field decisions
    c0042 --> c0045 : field preservation
    c0042 --> c0046 : field previous
    c0042 --> c0106 : field resources
    c0042 --> c0110 : field resources
    c0042 --> c0125 : 2 relationships (see list)
    c0046 --> c0106 : field codeArtifacts
    c0046 --> c0110 : field documents
    c0046 --> c0113 : field entities
    c0046 --> c0125 : field memory
    c0047 ..> c0004 : 2 relationships (see list)
    c0047 ..> c0039 : authorizedMemory() constructs CaptureSelectionError
    c0047 ..> c0042 : 8 relationships (see list)
    c0047 ..> c0043 : type in executeConnection
    c0047 ..> c0044 : 3 relationships (see list)
    c0047 ..> c0045 : type in validateLinkReviews
    c0047 ..> c0046 : type in preparePreviousConnections
    c0047 ..> c0047 : 10 relationships (see list)
    c0047 ..> c0106 : type in readAttachmentRecords
    c0047 ..> c0110 : type in readAttachmentRecords
    c0047 ..> c0120 : 7 relationships (see list)
    c0047 ..> c0125 : 6 relationships (see list)
    c0047 ..> c0140 : 3 relationships (see list)
    c0047 ..> c0144 : executeConnection() calls rejectedHttpStatus()
    c0047 ..> c0185 : 8 relationships (see list)
    c0047 ..> c0188 : 6 relationships (see list)
    c0047 ..> c0229 : executeConnection() calls execute()
    c0047 ..> c0251 : 5 relationships (see list)
    c0047 ..> c0284 : validateLinkDecisions() calls trim()
    c0048 --> c0140 : field scope
    c0050 --|> c0048 : inherits
    c0052 ..> c0039 : 3 relationships (see list)
    c0052 ..> c0048 : 4 relationships (see list)
    c0052 ..> c0049 : 4 relationships (see list)
    c0052 ..> c0050 : type in preserveMergeConnections
    c0052 ..> c0052 : 8 relationships (see list)
    c0052 ..> c0120 : 5 relationships (see list)
    c0052 ..> c0125 : type in collectMergeConnections
    c0052 ..> c0185 : 7 relationships (see list)
    c0052 ..> c0188 : 2 relationships (see list)
    c0052 ..> c0229 : preserveMergeConnections() calls execute()
    c0053 --> c0060 : field candidates
    c0058 --> c0060 : field candidate
    c0058 --> c0073 : field neighborhood
    c0058 --> c0125 : field overlaps
    c0060 --> c0063 : field codeArtifacts
    c0060 --> c0069 : field documents
    c0060 --> c0071 : field entities
    c0060 --> c0078 : field relationships
    c0061 --> c0059 : field excludeBranches
    c0062 --> c0059 : field deferredBranches
    c0063 --|> c0217 : inherits
    c0064 --> c0055 : field action
    c0064 --> c0080 : field reuse
    c0065 --> c0042 : field linkReview
    c0065 --> c0055 : field action
    c0066 --> c0259 : field status
    c0067 --> c0065 : field candidates
    c0067 --> c0266 : field status
    c0068 --> c0066 : field conflicts
    c0068 --> c0067 : field jobs
    c0069 --|> c0218 : inherits
    c0071 --|> c0220 : inherits
    c0072 --> c0049 : field connections
    c0072 --> c0060 : field candidate
    c0072 --> c0125 : field memories
    c0073 --> c0106 : field codeArtifacts
    c0073 --> c0110 : field documents
    c0073 --> c0113 : field entities
    c0073 --> c0115 : field relationships
    c0074 --> c0083 : field uncertainWrite
    c0074 --> c0271 : field supersession
    c0075 --|> c0136 : inherits
    c0076 --|> c0259 : inherits
    c0078 --|> c0222 : inherits
    c0079 --> c0259 : field conflict
    c0081 ..> c0004 : activity() calls set()
    c0081 ..> c0019 : 3 relationships (see list)
    c0081 ..> c0039 : 9 relationships (see list)
    c0081 ..> c0040 : 13 relationships (see list)
    c0081 ..> c0041 : 7 relationships (see list)
    c0081 ..> c0042 : 5 relationships (see list)
    c0081 ..> c0047 : 4 relationships (see list)
    c0081 ..> c0052 : 6 relationships (see list)
    c0081 --> c0056 : field activityPhase
    c0081 ..> c0056 : type in activity
    c0081 ..> c0057 : 2 relationships (see list)
    c0081 ..> c0058 : type in prepareOverlapBatch
    c0081 ..> c0059 : 3 relationships (see list)
    c0081 ..> c0060 : 42 relationships (see list)
    c0081 ..> c0061 : 4 relationships (see list)
    c0081 ..> c0062 : 14 relationships (see list)
    c0081 ..> c0064 : 13 relationships (see list)
    c0081 ..> c0068 : type in diagnostics
    c0081 ..> c0070 : 2 relationships (see list)
    c0081 ..> c0072 : 3 relationships (see list)
    c0081 ..> c0073 : 2 relationships (see list)
    c0081 ..> c0075 : 14 relationships (see list)
    c0081 ..> c0076 : 2 relationships (see list)
    c0081 ..> c0077 : ensureModelCallAllowed() constructs CaptureProgress
    c0081 ..> c0079 : 6 relationships (see list)
    c0081 ..> c0081 : 225 relationships (see list)
    c0081 --> c0082 : field onActivity
    c0081 ..> c0082 : type in constructor
    c0081 ..> c0083 : 9 relationships (see list)
    c0081 ..> c0084 : 3 relationships (see list)
    c0081 ..> c0085 : 2 relationships (see list)
    c0081 ..> c0086 : 4 relationships (see list)
    c0081 ..> c0087 : resolveDestination() constructs MissingCaptureDestination
    c0081 ..> c0088 : 6 relationships (see list)
    c0081 ..> c0089 : 117 relationships (see list)
    c0081 --> c0104 : field getMode
    c0081 ..> c0104 : 3 relationships (see list)
    c0081 ..> c0105 : 8 relationships (see list)
    c0081 ..> c0113 : 4 relationships (see list)
    c0081 ..> c0115 : type in neighborhoodRelationships
    c0081 --> c0120 : field client
    c0081 ..> c0120 : type in cancellableClient
    c0081 ..> c0122 : 2 relationships (see list)
    c0081 ..> c0123 : type in cancellableKnowledge
    c0081 --> c0125 : field readSavedMemory
    c0081 ..> c0125 : 15 relationships (see list)
    c0081 ..> c0126 : type in createMemory
    c0081 --> c0128 : field model
    c0081 ..> c0130 : evidenceReadTool() constructs ModelEvidencePage
    c0081 ..> c0131 : sourceInspectionTool() constructs ModelReadErrorResult
    c0081 ..> c0132 : 2 relationships (see list)
    c0081 ..> c0143 : 4 relationships (see list)
    c0081 ..> c0144 : 5 relationships (see list)
    c0081 ..> c0185 : 35 relationships (see list)
    c0081 ..> c0188 : 32 relationships (see list)
    c0081 ..> c0192 : fieldLimits() calls fieldLimits()
    c0081 --> c0229 : field knowledgeWriter
    c0081 ..> c0229 : 2 relationships (see list)
    c0081 --> c0233 : field logger
    c0081 ..> c0235 : 15 relationships (see list)
    c0081 ..> c0236 : 12 relationships (see list)
    c0081 ..> c0237 : 4 relationships (see list)
    c0081 ..> c0241 : loadCandidates() calls prepareCapture()
    c0081 ..> c0251 : 23 relationships (see list)
    c0081 --> c0255 : field queue
    c0081 ..> c0255 : 70 relationships (see list)
    c0081 ..> c0259 : 13 relationships (see list)
    c0081 --> c0263 : field identity
    c0081 ..> c0264 : 57 relationships (see list)
    c0081 ..> c0271 : type in recordSupersession
    c0081 ..> c0284 : 3 relationships (see list)
    c0081 ..> c0293 : 5 relationships (see list)
    c0081 ..> c0297 : 2 relationships (see list)
    c0082 --> c0056 : field onActivity
    c0082 --> c0104 : field getMode
    c0082 --> c0120 : field client
    c0082 --> c0128 : field model
    c0082 --> c0233 : field logger
    c0082 --> c0255 : field queue
    c0083 --|> c0075 : inherits
    c0084 --> c0118 : field selectedAdditionalEntries
    c0085 --> c0060 : field candidate
    c0085 --> c0125 : field oldMemory
    c0085 --> c0264 : field fakeJob
    c0087 --|> c0039 : inherits
    c0087 ..> c0060 : type in constructor
    c0088 --> c0118 : field additionalEntries
    c0089 ..> c0021 : overlapSearchQuery() calls text()
    c0089 ..> c0041 : overlapCandidate() calls withContentLength()
    c0089 ..> c0053 : type in parseCandidates
    c0089 ..> c0054 : 3 relationships (see list)
    c0089 ..> c0060 : 11 relationships (see list)
    c0089 ..> c0064 : 7 relationships (see list)
    c0089 ..> c0072 : type in reusableMergeComposition
    c0089 ..> c0084 : type in conflictResolutionEvidence
    c0089 ..> c0086 : 11 relationships (see list)
    c0089 ..> c0089 : 50 relationships (see list)
    c0089 ..> c0105 : 11 relationships (see list)
    c0089 ..> c0118 : 4 relationships (see list)
    c0089 ..> c0125 : type in captureKnowledgePlan
    c0089 ..> c0127 : type in memoryInput
    c0089 ..> c0135 : type in captureCandidateSubmission
    c0089 ..> c0143 : 4 relationships (see list)
    c0089 ..> c0188 : 3 relationships (see list)
    c0089 ..> c0225 : type in captureKnowledgePlan
    c0089 ..> c0251 : 10 relationships (see list)
    c0089 ..> c0284 : 7 relationships (see list)
    c0089 ..> c0293 : 2 relationships (see list)
    c0089 ..> c0297 : errorMessage() calls inspect()
    c0091 --> c0092 : field instance
    c0091 --> c0095 : field model
    c0091 --> c0099 : field prompts
    c0091 --> c0100 : field scopeSource
    c0091 --> c0101 : field verbosity
    c0091 --> c0104 : field captureMode
    c0091 --> c0140 : field scope
    c0091 --> c0234 : field logging
    c0102 ..> c0018 : 2 relationships (see list)
    c0102 ..> c0081 : resolveLogDirectory() calls resolve()
    c0102 ..> c0091 : type in loadForgetfulConfig
    c0102 ..> c0093 : 2 relationships (see list)
    c0102 ..> c0094 : type in loadForgetfulConfig
    c0102 ..> c0095 : 2 relationships (see list)
    c0102 ..> c0097 : 2 relationships (see list)
    c0102 ..> c0099 : 2 relationships (see list)
    c0102 ..> c0100 : type in resolveScope
    c0102 ..> c0101 : 2 relationships (see list)
    c0102 ..> c0102 : 33 relationships (see list)
    c0102 ..> c0104 : type in resolveCaptureMode
    c0102 ..> c0140 : 2 relationships (see list)
    c0102 ..> c0215 : 2 relationships (see list)
    c0102 ..> c0234 : type in isFileLogLevel
    c0102 ..> c0235 : writeJson() calls close()
    c0102 ..> c0284 : 4 relationships (see list)
    c0105 --> c0103 : field historySummary
    c0105 --> c0104 : field mode
    c0105 --> c0118 : field entries
    c0105 --> c0140 : field scope
    c0105 --> c0143 : field context
    c0106 --|> c0107 : inherits
    c0107 --|> c0139 : inherits
    c0110 --|> c0111 : inherits
    c0111 --|> c0139 : inherits
    c0113 --|> c0114 : inherits
    c0114 --> c0117 : field entity_type
    c0114 --|> c0139 : inherits
    c0115 --|> c0116 : inherits
    c0116 --|> c0139 : inherits
    c0120 ..> c0122 : type in fieldLimits
    c0120 --> c0123 : field knowledge
    c0120 ..> c0125 : 2 relationships (see list)
    c0120 ..> c0126 : type in create
    c0120 ..> c0127 : type in create
    c0120 ..> c0129 : type in queryMemory
    c0120 ..> c0137 : 3 relationships (see list)
    c0120 ..> c0138 : type in createProject
    c0120 ..> c0141 : 2 relationships (see list)
    c0123 ..> c0106 : 3 relationships (see list)
    c0123 ..> c0107 : 2 relationships (see list)
    c0123 ..> c0108 : type in listCodeArtifacts
    c0123 ..> c0110 : 3 relationships (see list)
    c0123 ..> c0111 : 2 relationships (see list)
    c0123 ..> c0112 : type in listDocuments
    c0123 ..> c0113 : 4 relationships (see list)
    c0123 ..> c0114 : 2 relationships (see list)
    c0123 ..> c0115 : 2 relationships (see list)
    c0123 ..> c0116 : type in createRelationship
    c0123 ..> c0119 : type in listFiles
    c0123 ..> c0125 : type in updateMemory
    c0123 ..> c0127 : type in updateMemory
    c0123 ..> c0142 : type in getFile
    c0124 --> c0125 : field memory
    c0125 --|> c0127 : inherits
    c0128 ..> c0133 : 2 relationships (see list)
    c0129 --> c0124 : field linked_memories
    c0129 --> c0125 : field primary_memories
    c0133 --> c0109 : field onConversationCompacted
    c0133 --> c0132 : field readTools
    c0133 --> c0135 : field submission
    c0142 --|> c0119 : inherits
    c0143 --> c0137 : field project
    c0144 ..> c0144 : rejectedHttpError() calls rejectedHttpStatus()
    c0145 --|> c0156 : inherits
    c0151 --|> c0152 : inherits
    c0152 --> c0147 : field status
    c0154 --> c0150 : field criteria
    c0154 --|> c0155 : inherits
    c0155 --> c0158 : field priority
    c0155 --> c0160 : field state
    c0156 --|> c0155 : inherits
    c0157 --> c0145 : 3 relationships (see list)
    c0161 ..> c0145 : type in groupedTaskOrder
    c0161 ..> c0146 : type in sortPlans
    c0161 ..> c0149 : type in taskCounts
    c0161 ..> c0152 : type in sortPlans
    c0161 ..> c0153 : type in mappedProject
    c0161 ..> c0156 : 6 relationships (see list)
    c0161 ..> c0157 : type in groupTasks
    c0161 ..> c0159 : 3 relationships (see list)
    c0161 ..> c0161 : 4 relationships (see list)
    c0161 ..> c0284 : 3 relationships (see list)
    c0165 --> c0162 : field outcome
    c0165 --> c0166 : field state
    c0167 ..> c0061 : type in checkpoint
    c0167 ..> c0062 : type in checkpoint
    c0167 ..> c0105 : type in enqueue
    c0167 ..> c0118 : type in resolveConflict
    c0170 --> c0137 : field projects
    c0170 --|> c0143 : inherits
    c0171 --> c0091 : 2 relationships (see list)
    c0171 --> c0120 : 4 relationships (see list)
    c0171 --> c0167 : 2 relationships (see list)
    c0171 --> c0170 : field resolveWorkContext
    c0171 --> c0179 : 2 relationships (see list)
    c0171 --> c0247 : 2 relationships (see list)
    c0172 --> c0094 : field config
    c0172 --> c0171 : field dependencies
    c0172 --> c0174 : field policies
    c0175 --> c0091 : field config
    c0175 --> c0120 : field client
    c0175 --> c0170 : field context
    c0175 --> c0179 : field recall
    c0175 --> c0235 : field logger
    c0175 --> c0247 : field model
    c0176 --> c0140 : field scope
    c0178 --> c0180 : field runtime
    c0178 --> c0278 : 2 relationships (see list)
    c0179 ..> c0118 : type in recall
    c0179 ..> c0275 : type in deeper
    c0179 ..> c0277 : type in recall
    c0179 ..> c0278 : 2 relationships (see list)
    c0180 --> c0004 : field activity
    c0180 --> c0036 : field planning
    c0180 --> c0059 : field captureDeferrals
    c0180 --> c0062 : field recoveryResult
    c0180 --> c0091 : field config
    c0180 --> c0120 : field client
    c0180 --> c0166 : field pendingCaptureJobs
    c0180 --> c0167 : field capture
    c0180 --> c0170 : field context
    c0180 --> c0176 : field lastRecall
    c0180 --> c0179 : field recall
    c0180 --> c0235 : field logger
    c0180 --> c0247 : field model
    c0180 --> c0255 : field queue
    c0182 --> c0163 : field automaticRecalls
    c0182 --> c0173 : field pendingQueuedRecall
    c0182 --> c0178 : field recallJobs
    c0182 --> c0180 : 2 relationships (see list)
    c0183 ..> c0004 : 3 relationships (see list)
    c0183 ..> c0018 : createForgetfulExtension() calls setPromptActive()
    c0183 ..> c0062 : 2 relationships (see list)
    c0183 ..> c0081 : 5 relationships (see list)
    c0183 ..> c0091 : 5 relationships (see list)
    c0183 ..> c0095 : type in parseSelection
    c0183 ..> c0101 : type in log
    c0183 ..> c0118 : type in recallContextEntries
    c0183 ..> c0162 : 3 relationships (see list)
    c0183 ..> c0164 : type in boundedWait
    c0183 ..> c0165 : 3 relationships (see list)
    c0183 ..> c0167 : type in readCaptureOutcome
    c0183 ..> c0169 : type in collectDiagnosticParts
    c0183 ..> c0170 : 3 relationships (see list)
    c0183 ..> c0172 : type in createForgetfulExtension
    c0183 ..> c0174 : type in policyText
    c0183 ..> c0176 : type in recallActivitySummary
    c0183 ..> c0180 : 3 relationships (see list)
    c0183 ..> c0181 : type in promptSetupAuthentication
    c0183 ..> c0183 : 34 relationships (see list)
    c0183 ..> c0184 : createForgetfulExtension() calls registerForegroundTool()
    c0183 ..> c0188 : 4 relationships (see list)
    c0183 ..> c0250 : 3 relationships (see list)
    c0183 ..> c0251 : 13 relationships (see list)
    c0183 ..> c0278 : 5 relationships (see list)
    c0183 ..> c0284 : 8 relationships (see list)
    c0183 ..> c0285 : qualifiedRepository() calls repositoryName()
    c0185 ..> c0106 : 2 relationships (see list)
    c0185 ..> c0107 : 2 relationships (see list)
    c0185 ..> c0108 : type in listCodeArtifacts
    c0185 ..> c0110 : 2 relationships (see list)
    c0185 ..> c0111 : 2 relationships (see list)
    c0185 ..> c0112 : type in listDocuments
    c0185 ..> c0113 : 3 relationships (see list)
    c0185 ..> c0114 : 2 relationships (see list)
    c0185 ..> c0115 : type in getRelationships
    c0185 ..> c0116 : type in createRelationship
    c0185 ..> c0119 : type in listFiles
    c0185 ..|> c0123 : implements
    c0185 --> c0125 : field parseMemory
    c0185 ..> c0125 : type in constructor
    c0185 ..> c0127 : type in updateMemory
    c0185 ..> c0142 : type in getFile
    c0185 --> c0186 : field request
    c0185 ..> c0186 : type in constructor
    c0185 ..> c0187 : 45 relationships (see list)
    c0185 ..> c0192 : 21 relationships (see list)
    c0185 ..> c0193 : 4 relationships (see list)
    c0185 ..> c0195 : 2 relationships (see list)
    c0187 ..> c0106 : type in artifact
    c0187 ..> c0107 : type in resourceBody
    c0187 ..> c0108 : type in summary
    c0187 ..> c0110 : type in document
    c0187 ..> c0111 : type in resourceBody
    c0187 ..> c0112 : type in summary
    c0187 ..> c0113 : type in entity
    c0187 ..> c0114 : type in entityBody
    c0187 ..> c0115 : type in relationship
    c0187 ..> c0116 : type in relationshipBody
    c0187 ..> c0119 : type in fileSummary
    c0187 ..> c0139 : type in provenance
    c0187 ..> c0187 : 40 relationships (see list)
    c0187 ..> c0193 : 8 relationships (see list)
    c0187 ..> c0284 : text() calls trim()
    c0188 ..> c0004 : listProjects() calls set()
    c0188 ..|> c0120 : implements
    c0188 ..> c0125 : 2 relationships (see list)
    c0188 ..> c0126 : type in create
    c0188 ..> c0127 : type in create
    c0188 ..> c0129 : type in queryMemory
    c0188 ..> c0137 : 3 relationships (see list)
    c0188 ..> c0138 : type in createProject
    c0188 ..> c0141 : 2 relationships (see list)
    c0188 ..> c0187 : 3 relationships (see list)
    c0188 ..> c0188 : 2 relationships (see list)
    c0188 --|> c0192 : inherits
    c0188 ..> c0192 : 10 relationships (see list)
    c0188 ..> c0193 : 4 relationships (see list)
    c0188 ..> c0195 : 18 relationships (see list)
    c0188 ..> c0285 : 2 relationships (see list)
    c0192 ..> c0004 : readResponse() calls set()
    c0192 ..> c0005 : readResponse() calls read()
    c0192 ..> c0122 : type in fieldLimits
    c0192 ..> c0188 : readResponse() calls get()
    c0192 ..> c0189 : type in constructor
    c0192 ..> c0191 : throwResponseError() constructs ForgetfulHttpError
    c0192 ..> c0192 : 9 relationships (see list)
    c0192 ..> c0193 : readResponse() constructs ForgetfulSchemaError
    c0192 ..> c0194 : request() constructs ForgetfulTimeoutError
    c0192 ..> c0195 : 5 relationships (see list)
    c0192 ..> c0255 : readResponse() calls cancel()
    c0195 ..> c0004 : uniqueMemories() calls set()
    c0195 ..> c0122 : type in parseFieldLimits
    c0195 ..> c0124 : type in parseLinkedMemories
    c0195 ..> c0125 : 3 relationships (see list)
    c0195 ..> c0129 : 2 relationships (see list)
    c0195 ..> c0137 : type in parseProject
    c0195 ..> c0141 : type in searchBody
    c0195 ..> c0187 : parseMemory() calls memoryMetadata()
    c0195 ..> c0190 : 2 relationships (see list)
    c0195 ..> c0193 : 12 relationships (see list)
    c0195 ..> c0195 : 24 relationships (see list)
    c0195 ..> c0284 : projectText() calls trim()
    c0196 --> c0106 : field artifacts
    c0196 --> c0110 : field documents
    c0196 --> c0119 : field files
    c0197 --|> c0198 : inherits
    c0197 --> c0199 : field failures
    c0198 --> c0125 : field memories
    c0198 --> c0140 : field scope
    c0200 ..> c0004 : 3 relationships (see list)
    c0200 ..> c0106 : type in appendArtifactLines
    c0200 ..> c0110 : type in appendDocumentLines
    c0200 ..> c0113 : 9 relationships (see list)
    c0200 ..> c0115 : 3 relationships (see list)
    c0200 ..> c0119 : type in appendFileLines
    c0200 --> c0123 : field client
    c0200 ..> c0123 : type in constructor
    c0200 ..> c0185 : 8 relationships (see list)
    c0200 ..> c0188 : formatRelationships() calls get()
    c0200 ..> c0196 : 2 relationships (see list)
    c0200 ..> c0197 : 8 relationships (see list)
    c0200 ..> c0198 : 2 relationships (see list)
    c0200 ..> c0199 : 3 relationships (see list)
    c0200 ..> c0200 : 17 relationships (see list)
    c0200 ..> c0201 : type in constructor
    c0200 ..> c0202 : 4 relationships (see list)
    c0200 --> c0203 : field readMemory
    c0200 ..> c0203 : type in constructor
    c0200 ..> c0204 : 4 relationships (see list)
    c0200 ..> c0205 : 22 relationships (see list)
    c0200 ..> c0251 : expand() calls errorMessage()
    c0200 ..> c0284 : findEntities() calls trim()
    c0201 --> c0203 : field readMemory
    c0202 --> c0113 : field entity
    c0204 --> c0113 : 2 relationships (see list)
    c0204 --> c0115 : field relationship
    c0205 ..> c0113 : 2 relationships (see list)
    c0205 ..> c0115 : type in validRelationship
    c0205 ..> c0125 : type in validMemory
    c0205 ..> c0140 : 2 relationships (see list)
    c0205 ..> c0197 : type in safeCall
    c0205 ..> c0205 : 5 relationships (see list)
    c0205 ..> c0251 : 3 relationships (see list)
    c0205 ..> c0284 : validRelationship() calls trim()
    c0206 --> c0120 : field client
    c0206 --> c0123 : field knowledge
    c0206 --> c0207 : field request
    c0206 --> c0208 : field context
    c0208 --> c0140 : field scope
    c0209 --> c0142 : field file
    c0209 --> c0213 : field content
    c0209 --> c0214 : field content
    c0210 --> c0120 : field client
    c0210 --> c0123 : field knowledge
    c0210 --> c0208 : field context
    c0210 --> c0211 : field request
    c0215 ..> c0106 : type in page
    c0215 ..> c0110 : type in page
    c0215 ..> c0113 : 4 relationships (see list)
    c0215 ..> c0117 : type in isEntityType
    c0215 ..> c0120 : 7 relationships (see list)
    c0215 ..> c0123 : 9 relationships (see list)
    c0215 ..> c0125 : 4 relationships (see list)
    c0215 ..> c0139 : type in updateProvenance
    c0215 ..> c0142 : type in fileContent
    c0215 ..> c0185 : 28 relationships (see list)
    c0215 ..> c0188 : 10 relationships (see list)
    c0215 ..> c0206 : 15 relationships (see list)
    c0215 ..> c0207 : 2 relationships (see list)
    c0215 ..> c0208 : 13 relationships (see list)
    c0215 ..> c0209 : 29 relationships (see list)
    c0215 ..> c0210 : 9 relationships (see list)
    c0215 ..> c0211 : 2 relationships (see list)
    c0215 ..> c0212 : type in resolveWriteProject
    c0215 ..> c0213 : type in fileContent
    c0215 ..> c0214 : type in fileContent
    c0215 ..> c0215 : 176 relationships (see list)
    c0215 ..> c0237 : replacementMemory() calls replacementMemoryContext()
    c0215 ..> c0251 : containsSensitiveData() calls hasSensitiveData()
    c0215 ..> c0284 : 2 relationships (see list)
    c0217 --> c0107 : field input
    c0218 --> c0111 : field input
    c0220 --> c0114 : field input
    c0222 --> c0116 : field input
    c0225 --> c0217 : field codeArtifacts
    c0225 --> c0218 : field documents
    c0225 --> c0219 : field entityMemoryLinks
    c0225 --> c0220 : field entities
    c0225 --> c0222 : field relationships
    c0228 --> c0226 : 4 relationships (see list)
    c0229 ..> c0106 : type in writeCodeArtifact
    c0229 ..> c0110 : type in writeDocument
    c0229 ..> c0113 : type in writeEntity
    c0229 ..> c0115 : type in writeRelationship
    c0229 ..> c0125 : 3 relationships (see list)
    c0229 ..> c0144 : 2 relationships (see list)
    c0229 ..> c0185 : 10 relationships (see list)
    c0229 ..> c0188 : createOnce() calls create()
    c0229 ..> c0200 : attachmentMemory() calls readMemory()
    c0229 ..> c0216 : 4 relationships (see list)
    c0229 ..> c0217 : type in writeCodeArtifact
    c0229 ..> c0218 : type in writeDocument
    c0229 ..> c0219 : type in writeEntityMemoryLink
    c0229 ..> c0220 : type in writeEntity
    c0229 --> c0221 : field readMemory
    c0229 ..> c0221 : type in constructor
    c0229 ..> c0222 : type in writeRelationship
    c0229 ..> c0223 : type in execute
    c0229 ..> c0224 : 16 relationships (see list)
    c0229 ..> c0225 : 18 relationships (see list)
    c0229 ..> c0227 : 16 relationships (see list)
    c0229 ..> c0228 : 18 relationships (see list)
    c0229 ..> c0229 : 27 relationships (see list)
    c0229 ..> c0230 : 4 relationships (see list)
    c0229 --> c0231 : field client
    c0229 ..> c0231 : type in constructor
    c0229 ..> c0232 : 28 relationships (see list)
    c0229 ..> c0251 : 2 relationships (see list)
    c0229 ..> c0297 : 2 relationships (see list)
    c0232 ..> c0004 : resourceSlots() calls set()
    c0232 ..> c0188 : resourceSlots() calls get()
    c0232 ..> c0225 : type in instructionId
    c0232 ..> c0226 : 4 relationships (see list)
    c0232 ..> c0228 : 2 relationships (see list)
    c0232 ..> c0230 : type in resourceSlots
    c0232 ..> c0232 : 6 relationships (see list)
    c0235 ..> c0081 : 2 relationships (see list)
    c0235 ..|> c0233 : implements
    c0235 --> c0234 : 2 relationships (see list)
    c0235 ..> c0234 : 2 relationships (see list)
    c0235 ..> c0235 : 12 relationships (see list)
    c0235 ..> c0236 : 6 relationships (see list)
    c0235 ..> c0251 : enqueue() calls sanitizeValue()
    c0236 ..> c0024 : pruneDirectory() calls current()
    c0236 ..> c0236 : 2 relationships (see list)
    c0237 ..> c0127 : type in replacementMemoryInput
    c0237 ..> c0237 : replacementMemoryInput() calls replacementMemoryContext()
    c0237 ..> c0251 : storedMemoryContext() calls sanitizeText()
    c0240 --> c0242 : field complete
    c0241 --> c0238 : field compactedHistory
    c0241 ..> c0238 : 5 relationships (see list)
    c0241 ..> c0241 : 7 relationships (see list)
    c0241 ..> c0242 : 3 relationships (see list)
    c0241 ..> c0243 : 16 relationships (see list)
    c0241 ..> c0284 : 2 relationships (see list)
    c0243 ..> c0081 : 3 relationships (see list)
    c0243 ..> c0130 : type in evidencePageContent
    c0243 ..> c0239 : 2 relationships (see list)
    c0243 ..> c0240 : 2 relationships (see list)
    c0243 ..> c0243 : 29 relationships (see list)
    c0243 ..> c0247 : 2 relationships (see list)
    c0243 ..> c0251 : 4 relationships (see list)
    c0245 --> c0246 : field modelRegistry
    c0247 ..> c0081 : 6 relationships (see list)
    c0247 ..> c0090 : completeWithSubmission() calls mapConcurrent()
    c0247 --> c0095 : field selection
    c0247 ..> c0095 : type in constructor
    c0247 ..> c0102 : completeRequest() calls isRecallConcurrency()
    c0247 ..|> c0128 : implements
    c0247 ..> c0132 : type in executeRead
    c0247 ..> c0133 : 7 relationships (see list)
    c0247 ..> c0134 : completeWithSubmission() constructs ModelSubmissionError
    c0247 ..> c0135 : type in validateSubmission
    c0247 ..> c0229 : executeRead() calls execute()
    c0247 --> c0233 : field logger
    c0247 ..> c0235 : 6 relationships (see list)
    c0247 ..> c0241 : 3 relationships (see list)
    c0247 ..> c0243 : 3 relationships (see list)
    c0247 --> c0244 : field transformHeaders
    c0247 --> c0246 : field registry
    c0247 ..> c0246 : type in constructor
    c0247 ..> c0247 : 7 relationships (see list)
    c0247 ..> c0248 : type in constructor
    c0247 ..> c0249 : 3 relationships (see list)
    c0247 ..> c0250 : 24 relationships (see list)
    c0247 ..> c0251 : 2 relationships (see list)
    c0248 --> c0233 : field logger
    c0248 --> c0244 : field transformHeaders
    c0250 ..> c0081 : 2 relationships (see list)
    c0250 ..> c0095 : 3 relationships (see list)
    c0250 ..> c0132 : type in submissionTool
    c0250 ..> c0133 : 4 relationships (see list)
    c0250 ..> c0135 : type in submissionTool
    c0250 ..> c0244 : type in requestOptions
    c0250 ..> c0245 : type in availableMemoryModels
    c0250 ..> c0246 : type in resolveMemoryModel
    c0250 ..> c0247 : 3 relationships (see list)
    c0250 ..> c0248 : type in resolveMemoryModel
    c0250 ..> c0249 : type in requestDeadline
    c0250 ..> c0250 : 7 relationships (see list)
    c0250 ..> c0251 : 8 relationships (see list)
    c0251 ..> c0251 : 4 relationships (see list)
    c0251 ..> c0297 : diagnosticMessage() calls inspect()
    c0254 ..> c0120 : 3 relationships (see list)
    c0254 ..> c0137 : 4 relationships (see list)
    c0254 ..> c0138 : 2 relationships (see list)
    c0254 ..> c0183 : promptExistingProject() calls notify()
    c0254 ..> c0188 : 7 relationships (see list)
    c0254 ..> c0251 : 2 relationships (see list)
    c0254 ..> c0252 : 2 relationships (see list)
    c0254 ..> c0253 : 6 relationships (see list)
    c0254 ..> c0254 : 5 relationships (see list)
    c0254 ..> c0284 : 3 relationships (see list)
    c0255 ..> c0004 : mutate() calls set()
    c0255 ..> c0018 : 9 relationships (see list)
    c0255 ..> c0105 : 4 relationships (see list)
    c0255 ..> c0109 : type in compactJobSnapshot
    c0255 ..> c0118 : type in appendInspections
    c0255 ..> c0137 : type in completeProjectDiscovery
    c0255 ..> c0143 : 2 relationships (see list)
    c0255 ..> c0188 : 2 relationships (see list)
    c0255 ..> c0215 : 4 relationships (see list)
    c0255 ..> c0251 : 2 relationships (see list)
    c0255 ..> c0255 : 97 relationships (see list)
    c0255 ..> c0256 : type in constructor
    c0255 ..> c0257 : 2 relationships (see list)
    c0255 ..> c0259 : 5 relationships (see list)
    c0255 ..> c0260 : 3 relationships (see list)
    c0255 ..> c0261 : 2 relationships (see list)
    c0255 ..> c0262 : 2 relationships (see list)
    c0255 ..> c0263 : 9 relationships (see list)
    c0255 ..> c0264 : 11 relationships (see list)
    c0255 ..> c0265 : type in listJobMetadata
    c0255 ..> c0267 : 9 relationships (see list)
    c0255 ..> c0268 : 5 relationships (see list)
    c0255 ..> c0269 : 3 relationships (see list)
    c0255 ..> c0270 : 6 relationships (see list)
    c0255 ..> c0272 : 2 relationships (see list)
    c0255 ..> c0273 : 72 relationships (see list)
    c0255 ..> c0284 : reusableHistory() calls trim()
    c0255 ..> c0293 : 5 relationships (see list)
    c0259 --> c0118 : field replacement
    c0259 --> c0127 : field replacement
    c0259 --> c0143 : field context
    c0259 --> c0263 : field binding
    c0259 --> c0271 : field supersession
    c0261 --> c0109 : field compactedConversation
    c0261 --> c0118 : field inspectionEntries
    c0261 --> c0266 : field status
    c0261 --> c0271 : field supersession
    c0264 --> c0105 : field snapshot
    c0264 --> c0263 : field binding
    c0264 --> c0266 : field status
    c0264 --> c0271 : field supersession
    c0265 --> c0105 : field snapshot
    c0267 --> c0259 : field conflicts
    c0267 --> c0268 : field watermarks
    c0267 --> c0270 : field jobs
    c0268 --> c0258 : field historyAlternatives
    c0270 --|> c0264 : inherits
    c0273 ..> c0105 : 3 relationships (see list)
    c0273 ..> c0118 : type in validateInspectionEntry
    c0273 ..> c0188 : releaseCompletedArtifacts() calls get()
    c0273 ..> c0251 : scrubDiagnostic() calls sanitizeText()
    c0273 ..> c0255 : nowIso() calls now()
    c0273 ..> c0258 : 2 relationships (see list)
    c0273 ..> c0259 : type in conflictIdentityMatches
    c0273 ..> c0263 : 2 relationships (see list)
    c0273 ..> c0264 : 2 relationships (see list)
    c0273 ..> c0267 : type in normaliseState
    c0273 ..> c0268 : 3 relationships (see list)
    c0273 ..> c0270 : type in releaseCompletedArtifacts
    c0273 ..> c0273 : 6 relationships (see list)
    c0275 --> c0137 : field projects
    c0275 --> c0140 : field scope
    c0275 --> c0143 : field context
    c0277 --> c0118 : field sessionContext
    c0277 --> c0133 : field diagnosticContext
    c0277 --> c0137 : field projects
    c0277 --> c0140 : field scope
    c0277 --> c0143 : field context
    c0277 --> c0276 : field onPlan
    c0278 --> c0140 : field scope
    c0279 ..> c0024 : resultWithKnowledge() calls visible()
    c0279 ..> c0090 : searchMemories() calls mapConcurrent()
    c0279 ..> c0102 : 3 relationships (see list)
    c0279 --> c0120 : field client
    c0279 ..> c0120 : type in constructor
    c0279 ..> c0125 : 2 relationships (see list)
    c0279 --> c0128 : field model
    c0279 ..> c0128 : type in constructor
    c0279 ..> c0132 : type in recallReadTool
    c0279 ..> c0137 : 2 relationships (see list)
    c0279 ..> c0140 : 7 relationships (see list)
    c0279 ..> c0141 : type in searchRequest
    c0279 ..> c0143 : 3 relationships (see list)
    c0279 ..> c0188 : 3 relationships (see list)
    c0279 ..> c0199 : 2 relationships (see list)
    c0279 --> c0200 : field knowledge
    c0279 ..> c0200 : 2 relationships (see list)
    c0279 ..> c0215 : recallReadTool() calls executeKnowledgeRead()
    c0279 ..> c0247 : recall() calls complete()
    c0279 ..> c0251 : 9 relationships (see list)
    c0279 ..> c0274 : 4 relationships (see list)
    c0279 ..> c0275 : type in deeper
    c0279 ..> c0276 : 5 relationships (see list)
    c0279 ..> c0277 : 7 relationships (see list)
    c0279 ..> c0278 : 7 relationships (see list)
    c0279 ..> c0279 : 34 relationships (see list)
    c0279 ..> c0280 : type in constructor
    c0279 ..> c0281 : finishReview() constructs ReviewValidationError
    c0279 ..> c0282 : 6 relationships (see list)
    c0279 ..> c0283 : type in searchMemories
    c0279 ..> c0284 : 35 relationships (see list)
    c0282 --> c0137 : field project
    c0283 --> c0125 : field memories
    c0284 ..> c0004 : availableProjects() calls set()
    c0284 ..> c0125 : 2 relationships (see list)
    c0284 ..> c0135 : type in recallReviewSubmission
    c0284 ..> c0137 : type in availableProjects
    c0284 ..> c0143 : 3 relationships (see list)
    c0284 ..> c0199 : type in formatRecall
    c0284 ..> c0251 : 11 relationships (see list)
    c0284 ..> c0274 : 2 relationships (see list)
    c0284 ..> c0276 : type in parsePlan
    c0284 ..> c0278 : 4 relationships (see list)
    c0284 ..> c0279 : createDeadlineSignal() calls now()
    c0284 ..> c0284 : 26 relationships (see list)
    c0285 ..> c0284 : repositoryName() calls trim()
    c0287 ..> c0286 : 2 relationships (see list)
    c0288 --|> c0105 : inherits
    c0290 --> c0104 : field mode
    c0290 --> c0140 : field scope
    c0290 --> c0143 : field context
    c0290 --> c0292 : field session
    c0291 --> c0288 : field snapshot
    c0293 ..> c0103 : 2 relationships (see list)
    c0293 ..> c0105 : 4 relationships (see list)
    c0293 ..> c0109 : type in compactCaptureSnapshot
    c0293 ..> c0118 : 3 relationships (see list)
    c0293 ..> c0251 : 9 relationships (see list)
    c0293 ..> c0284 : 2 relationships (see list)
    c0293 ..> c0289 : 3 relationships (see list)
    c0293 ..> c0290 : 3 relationships (see list)
    c0293 ..> c0291 : type in buildCaptureSnapshot
    c0293 ..> c0293 : 27 relationships (see list)
    c0296 --> c0294 : 2 relationships (see list)
    c0297 ..> c0004 : readFile() calls close()
    c0297 ..> c0018 : readFile() calls open()
    c0297 ..> c0081 : 3 relationships (see list)
    c0297 ..> c0188 : getUrl() calls get()
    c0297 ..> c0215 : readFile() calls readFile()
    c0297 ..> c0229 : git() calls execute()
    c0297 ..> c0251 : 3 relationships (see list)
    c0297 ..> c0284 : provenance() calls trim()
    c0297 ..> c0295 : type in inspectUrl
    c0297 ..> c0296 : 2 relationships (see list)
    c0297 ..> c0297 : 10 relationships (see list)
    c0297 --> c0298 : field options
    c0297 ..> c0298 : type in constructor
    c0297 ..> c0299 : 11 relationships (see list)
    c0299 ..> c0251 : 4 relationships (see list)
    c0299 ..> c0294 : type in errorDetails
    c0299 ..> c0295 : type in sourceContent
    c0299 ..> c0297 : validateAddress() calls check()
    c0299 ..> c0299 : validateAddress() calls loopback()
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
- c0053: `CandidateExtraction` — `src/capture.ts`:974
- c0054: `CandidateValidation` — `src/capture.ts`:829
- c0055: `CaptureAction` — `src/capture.ts`:81
- c0056: `CaptureActivityPhase` — `src/capture.ts`:179
- c0057: `CaptureAdvanceInput` — `src/capture.ts`:325
- c0058: `CaptureBatchInput` — `src/capture.ts`:140
- c0059: `CaptureBranch` — `src/capture.ts`:206
- c0060: `CaptureCandidate` — `src/capture.ts`:83
- c0061: `CaptureCheckpointOptions` — `src/capture.ts`:211
- c0062: `CaptureCheckpointResult` — `src/capture.ts`:217
- c0063: `CaptureCodeArtifactResource` — `src/capture.ts`:117
- c0064: `CaptureDecision` — `src/capture.ts`:147
- c0065: `CaptureDiagnosticCandidate` — `src/capture.ts`:230
- c0066: `CaptureDiagnosticConflict` — `src/capture.ts`:258
- c0067: `CaptureDiagnosticJob` — `src/capture.ts`:246
- c0068: `CaptureDiagnostics` — `src/capture.ts`:269
- c0069: `CaptureDocumentResource` — `src/capture.ts`:113
- c0070: `CaptureEnqueueResult` — `src/capture.ts`:274
- c0071: `CaptureEntityResource` — `src/capture.ts`:109
- c0072: `CaptureMergePlan` — `src/capture.ts`:164
- c0073: `CaptureNeighborhood` — `src/capture.ts`:132
- c0074: `CaptureOperation` — `src/capture.ts`:367
- c0075: `CapturePause` — `src/capture.ts`:333
- c0076: `CapturePendingConflict` — `src/capture.ts`:320
- c0077: `CaptureProgress` — `src/capture.ts`:357
- c0078: `CaptureRelationshipResource` — `src/capture.ts`:121
- c0079: `CaptureResolveResult` — `src/capture.ts`:314
- c0080: `CaptureResourceReuse` — `src/capture.ts`:125
- c0081: `CaptureService` — `src/capture.ts`:1386
- c0082: `CaptureServiceOptions` — `src/capture.ts`:181
- c0083: `CaptureUncertainWrite` — `src/capture.ts`:355
- c0084: `ConflictResolutionEvidence` — `src/capture.ts`:280
- c0085: `ConflictResolutionTarget` — `src/capture.ts`:297
- c0086: `InvalidCaptureOutput` — `src/capture.ts`:340
- c0087: `MissingCaptureDestination` — `src/capture.ts`:347
- c0088: `ResolveConflictInput` — `src/capture.ts`:303
- c0089: `src/capture.ts` — `src/capture.ts`:1
- c0090: `src/concurrency.ts` — `src/concurrency.ts`:1
- c0091: `ForgetfulConfig` — `src/config.ts`:92
- c0092: `ForgetfulInstanceConfig` — `src/config.ts`:79
- c0093: `JsonReadResult` — `src/config.ts`:149
- c0094: `LoadConfigOptions` — `src/config.ts`:115
- c0095: `ModelSelection` — `src/config.ts`:74
- c0096: `PersistedProjectSettings` — `src/config.ts`:145
- c0097: `PersistedUserSettings` — `src/config.ts`:126
- c0098: `PromptName` — `src/config.ts`:40
- c0099: `PromptOverlays` — `src/config.ts`:86
- c0100: `ScopeSource` — `src/config.ts`:39
- c0101: `Verbosity` — `src/config.ts`:59
- c0102: `src/config.ts` — `src/config.ts`:1
- c0103: `CaptureHistorySummary` — `src/contracts.ts`:340
- c0104: `CaptureMode` — `src/contracts.ts`:2
- c0105: `CaptureSnapshot` — `src/contracts.ts`:351
- c0106: `CodeArtifact` — `src/contracts.ts`:93
- c0107: `CodeArtifactInput` — `src/contracts.ts`:84
- c0108: `CodeArtifactSummary` — `src/contracts.ts`:98
- c0109: `CompactedConversation` — `src/contracts.ts`:345
- c0110: `Document` — `src/contracts.ts`:77
- c0111: `DocumentInput` — `src/contracts.ts`:68
- c0112: `DocumentSummary` — `src/contracts.ts`:82
- c0113: `Entity` — `src/contracts.ts`:53
- c0114: `EntityInput` — `src/contracts.ts`:43
- c0115: `EntityRelationship` — `src/contracts.ts`:64
- c0116: `EntityRelationshipInput` — `src/contracts.ts`:58
- c0117: `EntityType` — `src/contracts.ts`:41
- c0118: `EvidenceEntry` — `src/contracts.ts`:330
- c0119: `FileSummary` — `src/contracts.ts`:100
- c0120: `ForgetfulClient` — `src/contracts.ts`:212
- c0121: `ForgetfulFieldBound` — `src/contracts.ts`:203
- c0122: `ForgetfulFieldLimits` — `src/contracts.ts`:210
- c0123: `KnowledgeClient` — `src/contracts.ts`:115
- c0124: `LinkedMemory` — `src/contracts.ts`:157
- c0125: `Memory` — `src/contracts.ts`:145
- c0126: `MemoryCreateResult` — `src/contracts.ts`:183
- c0127: `MemoryInput` — `src/contracts.ts`:17
- c0128: `MemoryModelClient` — `src/contracts.ts`:314
- c0129: `MemorySearchResult` — `src/contracts.ts`:163
- c0130: `ModelEvidencePage` — `src/contracts.ts`:270
- c0131: `ModelReadErrorResult` — `src/contracts.ts`:280
- c0132: `ModelReadTool` — `src/contracts.ts`:284
- c0133: `ModelRequest` — `src/contracts.ts`:240
- c0134: `ModelSubmissionError` — `src/contracts.ts`:303
- c0135: `ModelSubmissionTool` — `src/contracts.ts`:294
- c0136: `ModelTaskPause` — `src/contracts.ts`:292
- c0137: `Project` — `src/contracts.ts`:4
- c0138: `ProjectInput` — `src/contracts.ts`:11
- c0139: `Provenance` — `src/contracts.ts`:34
- c0140: `Scope` — `src/contracts.ts`:1
- c0141: `SearchRequest` — `src/contracts.ts`:172
- c0142: `StoredFile` — `src/contracts.ts`:110
- c0143: `WorkContext` — `src/contracts.ts`:320
- c0144: `src/contracts.ts` — `src/contracts.ts`:1
- c0145: `GroupedTask` — `src/domain/planning.ts`:60
- c0146: `PlanFilter` — `src/domain/planning.ts`:3
- c0147: `PlanStatus` — `src/domain/planning.ts`:2
- c0148: `PlanningCapability` — `src/domain/planning.ts`:1
- c0149: `PlanningCounts` — `src/domain/planning.ts`:58
- c0150: `PlanningCriterion` — `src/domain/planning.ts`:44
- c0151: `PlanningPlan` — `src/domain/planning.ts`:23
- c0152: `PlanningPlanSummary` — `src/domain/planning.ts`:14
- c0153: `PlanningProject` — `src/domain/planning.ts`:8
- c0154: `PlanningTask` — `src/domain/planning.ts`:52
- c0155: `PlanningTaskRecord` — `src/domain/planning.ts`:28
- c0156: `PlanningTaskSummary` — `src/domain/planning.ts`:38
- c0157: `TaskGroups` — `src/domain/planning.ts`:64
- c0158: `TaskPriority` — `src/domain/planning.ts`:5
- c0159: `TaskSegment` — `src/domain/planning.ts`:6
- c0160: `TaskState` — `src/domain/planning.ts`:4
- c0161: `src/domain/planning.ts` — `src/domain/planning.ts`:1
- c0162: `AutomaticCaptureJobOutcome` — `src/extension.ts`:1048
- c0163: `AutomaticRecall` — `src/extension.ts`:431
- c0164: `BoundedWaitOutcome` — `src/extension.ts`:141
- c0165: `CaptureFeedbackItem` — `src/extension.ts`:1158
- c0166: `CaptureFeedbackState` — `src/extension.ts`:1027
- c0167: `CaptureServicePort` — `src/extension.ts`:286
- c0168: `DiagnosticCandidate` — `src/extension.ts`:884
- c0169: `DiagnosticParts` — `src/extension.ts`:897
- c0170: `ExtensionWorkContext` — `src/extension.ts`:320
- c0171: `ForgetfulExtensionDependencies` — `src/extension.ts`:324
- c0172: `ForgetfulExtensionOptions` — `src/extension.ts`:349
- c0173: `PendingQueuedRecall` — `src/extension.ts`:389
- c0174: `PolicyName` — `src/extension.ts`:277
- c0175: `PreparedRuntime` — `src/extension.ts`:444
- c0176: `RecallActivity` — `src/extension.ts`:391
- c0177: `RecallContextMessage` — `src/extension.ts`:364
- c0178: `RecallJob` — `src/extension.ts`:371
- c0179: `RecallServicePort` — `src/extension.ts`:279
- c0180: `Runtime` — `src/extension.ts`:397
- c0181: `SetupAuthentication` — `src/extension.ts`:227
- c0182: `State` — `src/extension.ts`:433
- c0183: `src/extension.ts` — `src/extension.ts`:1
- c0184: `src/foreground-tools.ts` — `src/foreground-tools.ts`:1
- c0185: `ApiKnowledgeClient` — `src/http-knowledge.ts`:198
- c0186: `KnowledgeRequest` — `src/http-knowledge.ts`:9
- c0187: `src/http-knowledge.ts` — `src/http-knowledge.ts`:1
- c0188: `ApiForgetfulClient` — `src/http.ts`:608
- c0189: `ApiForgetfulClientOptions` — `src/http.ts`:21
- c0190: `ForgetfulAbortError` — `src/http.ts`:89
- c0191: `ForgetfulHttpError` — `src/http.ts`:63
- c0192: `ForgetfulHttpTransport` — `src/http.ts`:392
- c0193: `ForgetfulSchemaError` — `src/http.ts`:75
- c0194: `ForgetfulTimeoutError` — `src/http.ts`:82
- c0195: `src/http.ts` — `src/http.ts`:1
- c0196: `Attachments` — `src/knowledge-read.ts`:51
- c0197: `ExpansionContext` — `src/knowledge-read.ts`:39
- c0198: `KnowledgeExpansionRequest` — `src/knowledge-read.ts`:19
- c0199: `KnowledgeExpansionResult` — `src/knowledge-read.ts`:27
- c0200: `KnowledgeReadService` — `src/knowledge-read.ts`:155
- c0201: `KnowledgeReadServiceOptions` — `src/knowledge-read.ts`:63
- c0202: `LinkedMemoryExpansion` — `src/knowledge-read.ts`:49
- c0203: `MemoryReader` — `src/knowledge-read.ts`:58
- c0204: `RelationshipExpansion` — `src/knowledge-read.ts`:43
- c0205: `src/knowledge-read.ts` — `src/knowledge-read.ts`:1
- c0206: `KnowledgeReadContext` — `src/knowledge-tools.ts`:630
- c0207: `KnowledgeReadRequest` — `src/knowledge-tools.ts`:169
- c0208: `KnowledgeToolContext` — `src/knowledge-tools.ts`:23
- c0209: `KnowledgeToolResult` — `src/knowledge-tools.ts`:33
- c0210: `KnowledgeWriteContext` — `src/knowledge-tools.ts`:1272
- c0211: `KnowledgeWriteRequest` — `src/knowledge-tools.ts`:170
- c0212: `ResolvedWriteProject` — `src/knowledge-tools.ts`:445
- c0213: `ToolImage` — `src/knowledge-tools.ts`:32
- c0214: `ToolText` — `src/knowledge-tools.ts`:31
- c0215: `src/knowledge-tools.ts` — `src/knowledge-tools.ts`:1
- c0216: `KnowledgeAttachmentIds` — `src/knowledge-write.ts`:129
- c0217: `KnowledgeCodeArtifactPlan` — `src/knowledge-write.ts`:45
- c0218: `KnowledgeDocumentPlan` — `src/knowledge-write.ts`:39
- c0219: `KnowledgeEntityMemoryLinkPlan` — `src/knowledge-write.ts`:59
- c0220: `KnowledgeEntityPlan` — `src/knowledge-write.ts`:33
- c0221: `KnowledgeMemoryReader` — `src/knowledge-write.ts`:109
- c0222: `KnowledgeRelationshipPlan` — `src/knowledge-write.ts`:51
- c0223: `KnowledgeWriteCheckpoint` — `src/knowledge-write.ts`:103
- c0224: `KnowledgeWriteGuard` — `src/knowledge-write.ts`:107
- c0225: `KnowledgeWritePlan` — `src/knowledge-write.ts`:63
- c0226: `KnowledgeWriteReceipt` — `src/knowledge-write.ts`:80
- c0227: `KnowledgeWriteSave` — `src/knowledge-write.ts`:114
- c0228: `KnowledgeWriteState` — `src/knowledge-write.ts`:87
- c0229: `KnowledgeWriter` — `src/knowledge-write.ts`:260
- c0230: `ResourceSlot` — `src/knowledge-write.ts`:116
- c0231: `WriteClient` — `src/knowledge-write.ts`:19
- c0232: `src/knowledge-write.ts` — `src/knowledge-write.ts`:1
- c0233: `DiagnosticLogger` — `src/logging.ts`:95
- c0234: `FileLogLevel` — `src/logging.ts`:93
- c0235: `FileLogger` — `src/logging.ts`:110
- c0236: `src/logging.ts` — `src/logging.ts`:1
- c0237: `src/memory-context.ts` — `src/memory-context.ts`:1
- c0238: `CompactedMemoryHistory` — `src/model-context.ts`:315
- c0239: `ContextWindowError` — `src/model-context.ts`:30
- c0240: `MemoryHistorySummaryOptions` — `src/model-context.ts`:490
- c0241: `MemoryTaskContext` — `src/model-context.ts`:324
- c0242: `SummaryCompletion` — `src/model-context.ts`:25
- c0243: `src/model-context.ts` — `src/model-context.ts`:1
- c0244: `MemoryModelHeaderTransform` — `src/model.ts`:51
- c0245: `ModelPickerContext` — `src/model.ts`:55
- c0246: `ModelRegistryPort` — `src/model.ts`:42
- c0247: `PiMemoryModel` — `src/model.ts`:325
- c0248: `PiMemoryModelOptions` — `src/model.ts`:65
- c0249: `RequestDeadline` — `src/model.ts`:246
- c0250: `src/model.ts` — `src/model.ts`:1
- c0251: `src/privacy.ts` — `src/privacy.ts`:1
- c0252: `AgentProjectInitInput` — `src/project-init.ts`:8
- c0253: `ProjectInitError` — `src/project-init.ts`:6
- c0254: `src/project-init.ts` — `src/project-init.ts`:1
- c0255: `DurableQueueStore` — `src/queue.ts`:517
- c0256: `DurableQueueStoreOptions` — `src/queue.ts`:193
- c0257: `FileLock` — `src/queue.ts`:231
- c0258: `HistoryCache` — `src/queue.ts`:42
- c0259: `PendingConflict` — `src/queue.ts`:103
- c0260: `QueueBusyError` — `src/queue.ts`:236
- c0261: `QueueCheckpoint` — `src/queue.ts`:179
- c0262: `QueueEnqueueResult` — `src/queue.ts`:163
- c0263: `QueueIdentity` — `src/queue.ts`:36
- c0264: `QueueJob` — `src/queue.ts`:69
- c0265: `QueueJobMetadata` — `src/queue.ts`:99
- c0266: `QueueJobStatus` — `src/queue.ts`:29
- c0267: `QueueState` — `src/queue.ts`:224
- c0268: `QueueWatermark` — `src/queue.ts`:48
- c0269: `SnapshotPayload` — `src/queue.ts`:212
- c0270: `StoredQueueJob` — `src/queue.ts`:207
- c0271: `SupersessionReceipt` — `src/queue.ts`:92
- c0272: `WatermarkAdvance` — `src/queue.ts`:170
- c0273: `src/queue.ts` — `src/queue.ts`:1
- c0274: `DeadlineSignal` — `src/recall.ts`:206
- c0275: `DeeperRecallRequest` — `src/recall.ts`:153
- c0276: `RecallPlan` — `src/recall.ts`:188
- c0277: `RecallRequest` — `src/recall.ts`:136
- c0278: `RecallResult` — `src/recall.ts`:162
- c0279: `RecallService` — `src/recall.ts`:673
- c0280: `RecallServiceOptions` — `src/recall.ts`:198
- c0281: `ReviewValidationError` — `src/recall.ts`:611
- c0282: `ScopeResolution` — `src/recall.ts`:215
- c0283: `SearchOutcome` — `src/recall.ts`:221
- c0284: `src/recall.ts` — `src/recall.ts`:1
- c0285: `src/repository.ts` — `src/repository.ts`:1
- c0286: `SetupHelp` — `src/setup.ts`:3
- c0287: `src/setup.ts` — `src/setup.ts`:1
- c0288: `CaptureSnapshotWithStatus` — `src/snapshot.ts`:39
- c0289: `MessageRecord` — `src/snapshot.ts`:47
- c0290: `SnapshotOptions` — `src/snapshot.ts`:20
- c0291: `SnapshotResult` — `src/snapshot.ts`:43
- c0292: `SnapshotSessionReader` — `src/snapshot.ts`:14
- c0293: `src/snapshot.ts` — `src/snapshot.ts`:1
- c0294: `SourceInspectionError` — `src/source-inspection.ts`:37
- c0295: `SourceInspectionRequest` — `src/source-inspection.ts`:33
- c0296: `SourceInspectionResult` — `src/source-inspection.ts`:43
- c0297: `SourceInspector` — `src/source-inspection.ts`:149
- c0298: `SourceInspectorOptions` — `src/source-inspection.ts`:15
- c0299: `src/source-inspection.ts` — `src/source-inspection.ts`:1

## Relationships

- c0000 ..> c0183: `defaultExtension() calls createForgetfulExtension()`
- c0003 ..> c0004: `setLabel() calls refresh()`
- c0003 ..> c0081: `dispose() calls stop()`
- c0004 --> c0003: `field loader`
- c0004 ..> c0003: `close() calls dispose()`
- c0004 ..> c0003: `refresh() calls dispose()`
- c0004 ..> c0003: `refresh() calls setLabel()`
- c0004 ..> c0003: `refresh() constructs ActivityLoader`
- c0004 ..> c0004: `constructor() calls refresh()`
- c0004 ..> c0004: `notice() calls refresh()`
- c0004 ..> c0004: `set() calls refresh()`
- c0004 ..> c0081: `refresh() calls now()`
- c0005 ..> c0005: `capabilities() calls read()`
- c0005 ..> c0005: `clean() calls sanitize()`
- c0005 ..> c0005: `plan() calls read()`
- c0005 ..> c0005: `plans() calls read()`
- c0005 ..> c0005: `projects() calls read()`
- c0005 ..> c0005: `projects() calls sanitize()`
- c0005 ..> c0005: `read() calls clean()`
- c0005 ..> c0005: `task() calls read()`
- c0005 ..> c0005: `tasks() calls read()`
- c0005 ..> c0006: `capabilities() calls boolean()`
- c0005 ..> c0006: `capabilities() calls object()`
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
- c0005 ..> c0006: `projects() calls integer()`
- c0005 ..> c0006: `projects() calls list()`
- c0005 ..> c0006: `projects() calls nullableString()`
- c0005 ..> c0006: `projects() calls object()`
- c0005 ..> c0006: `projects() calls string()`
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
- c0005 ..> c0146: `type in plans`
- c0005 ..> c0148: `type in capabilities`
- c0005 ..> c0151: `type in plan`
- c0005 ..> c0152: `type in plans`
- c0005 ..> c0153: `type in projects`
- c0005 ..> c0154: `type in task`
- c0005 ..> c0156: `type in tasks`
- c0005 --> c0189: `field options`
- c0005 ..> c0189: `type in constructor`
- c0005 --> c0192: `field transport`
- c0005 ..> c0192: `capabilities() calls getDeployment()`
- c0005 ..> c0192: `constructor() constructs ForgetfulHttpTransport`
- c0005 ..> c0192: `plan() calls getJson()`
- c0005 ..> c0192: `plans() calls getJson()`
- c0005 ..> c0192: `projects() calls getJson()`
- c0005 ..> c0192: `task() calls getJson()`
- c0005 ..> c0192: `tasks() calls getJson()`
- c0005 ..> c0205: `clean() calls clean()`
- c0005 ..> c0251: `read() calls errorMessage()`
- c0005 ..> c0251: `sanitize() calls sanitizeText()`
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
- c0006 ..> c0155: `type in taskRecord`
- c0006 ..> c0193: `invalid() constructs ForgetfulSchemaError`
- c0007 ..|> c0031: `implements`
- c0007 ..> c0102: `constructor() calls userSettingsPath()`
- c0007 ..> c0102: `read() calls readPlanningPanel()`
- c0007 ..> c0102: `write() calls updateUserSettings()`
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
- c0016 ..> c0145: `type in appendDoneSection`
- c0016 ..> c0145: `type in appendNextSection`
- c0016 ..> c0145: `type in doneSummaryLabel`
- c0016 ..> c0145: `type in renderTaskRow`
- c0016 ..> c0145: `type in styleTaskTitle`
- c0016 ..> c0145: `type in taskRightMeta`
- c0016 ..> c0145: `type in taskStatusBadge`
- c0016 ..> c0152: `type in buildTaskSectionRows`
- c0016 ..> c0152: `type in panelPlan`
- c0016 ..> c0152: `type in panelPlanTitle`
- c0016 ..> c0152: `type in renderPlanCard`
- c0016 ..> c0152: `type in renderPlanHeaderLines`
- c0016 ..> c0152: `type in resolveDoneExpanded`
- c0016 ..> c0156: `type in formatDependencyLines`
- c0016 ..> c0156: `type in taskLabel`
- c0016 ..> c0157: `type in resolveDoneExpanded`
- c0016 ..> c0159: `type in renderProgressBar`
- c0016 ..> c0161: `buildTaskSectionRows() calls groupTasks()`
- c0016 ..> c0161: `panelPlan() calls taskSegments()`
- c0016 ..> c0161: `panelPlanTitle() calls shortExternalRef()`
- c0016 ..> c0161: `renderPlanCard() calls shortExternalRef()`
- c0016 ..> c0161: `renderPlanCard() calls taskSegments()`
- c0016 ..> c0161: `renderPlanDetailLines() calls shortExternalRef()`
- c0016 ..> c0161: `renderPlanHeaderLines() calls groupedTaskOrder()`
- c0016 ..> c0161: `renderPlanHeaderLines() calls shortExternalRef()`
- c0016 ..> c0161: `renderPlanHeaderLines() calls taskSegments()`
- c0016 ..> c0161: `renderTaskDetailLines() calls displayClaim()`
- c0016 ..> c0161: `taskRightMeta() calls displayClaim()`
- c0016 ..> c0284: `wrapMultiline() calls trim()`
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
- c0018 ..> c0183: `command() calls notify()`
- c0018 ..> c0183: `open() calls notify()`
- c0018 ..> c0183: `run() calls notify()`
- c0018 ..> c0284: `command() calls trim()`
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
- c0019 ..> c0145: `type in lastVisibleOpenTask`
- c0019 ..> c0157: `type in lastVisibleOpenTask`
- c0019 ..> c0161: `stepTask() calls groupTasks()`
- c0019 ..> c0161: `stepTask() calls groupedTaskOrder()`
- c0019 ..> c0161: `toggleDone() calls groupTasks()`
- c0020 --> c0035: `field controller`
- c0021 ..> c0016: `renderPlanningPanel() calls renderCompactPanel()`
- c0021 ..> c0034: `type in renderPlanningPanel`
- c0021 ..> c0251: `text() calls sanitizeText()`
- c0022 --> c0029: `field detailError`
- c0022 --> c0034: `field planTasks`
- c0022 --> c0151: `field planDetail`
- c0022 --> c0152: `field plans`
- c0022 --> c0154: `field taskDetail`
- c0023 --> c0022: `field overview`
- c0023 --> c0033: `field planResult`
- c0023 --> c0146: `field filter`
- c0023 --> c0151: `field planResult`
- c0023 --> c0156: `field tasks`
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
- c0024 ..> c0081: `buildPlanTasksEntry() calls now()`
- c0024 ..> c0081: `readPlans() calls now()`
- c0024 ..> c0146: `type in effectiveFilter`
- c0024 ..> c0146: `type in setPlanFilter`
- c0024 ..> c0152: `type in buildOverview`
- c0024 ..> c0152: `type in mergePlanTasks`
- c0024 ..> c0152: `type in readPlanTasks`
- c0024 ..> c0156: `type in buildOverview`
- c0024 ..> c0156: `type in buildPlanTasksEntry`
- c0024 ..> c0161: `buildPlanTasksEntry() calls activeTasks()`
- c0024 ..> c0161: `buildPlanTasksEntry() calls taskCounts()`
- c0024 ..> c0161: `readPlans() calls sortPlans()`
- c0024 ..> c0161: `readProject() calls mappedProject()`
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
- c0027 ..> c0156: `type in defaultTaskId`
- c0027 ..> c0156: `type in selectTaskId`
- c0027 ..> c0161: `defaultTaskId() calls groupedTaskOrder()`
- c0030 --> c0029: `field error`
- c0030 --> c0149: `field counts`
- c0030 --> c0156: `field activeTasks`
- c0030 --> c0156: `field tasks`
- c0032 ..> c0033: `type in capabilities`
- c0032 ..> c0033: `type in plan`
- c0032 ..> c0033: `type in plans`
- c0032 ..> c0033: `type in projects`
- c0032 ..> c0033: `type in task`
- c0032 ..> c0033: `type in tasks`
- c0032 ..> c0146: `type in plans`
- c0032 ..> c0148: `type in capabilities`
- c0032 ..> c0151: `type in plan`
- c0032 ..> c0152: `type in plans`
- c0032 ..> c0153: `type in projects`
- c0032 ..> c0154: `type in task`
- c0032 ..> c0156: `type in tasks`
- c0033 --> c0029: `field error`
- c0034 --> c0029: `field detailError`
- c0034 --> c0029: `field error`
- c0034 --> c0030: `field planTasks`
- c0034 --> c0146: `field planFilter`
- c0034 --> c0148: `field capability`
- c0034 --> c0151: `field planDetail`
- c0034 --> c0152: `field plans`
- c0034 --> c0153: `field projects`
- c0034 --> c0154: `field taskDetail`
- c0035 --> c0034: `field state`
- c0035 ..> c0034: `type in subscribe`
- c0035 ..> c0146: `type in setPlanFilter`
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
- c0037 ..> c0081: `createPlanningRuntime() calls now()`
- c0037 ..> c0091: `type in createPlanningRuntime`
- c0040 ..> c0038: `type in initialCorrectionCycle`
- c0040 ..> c0132: `type in captureFailureReport`
- c0040 ..> c0144: `correctableCaptureError() calls rejectedHttpError()`
- c0040 ..> c0251: `captureFailureReport() calls sanitizeValue()`
- c0041 ..> c0041: `mergeFitRule() calls exampleLengths()`
- c0041 ..> c0122: `type in candidateFitRule`
- c0041 ..> c0122: `type in composeFitRule`
- c0041 ..> c0122: `type in fieldLimitGuidance`
- c0041 ..> c0122: `type in mergeFitRule`
- c0042 --> c0043: `field executionResults`
- c0042 --> c0043: `field previousResults`
- c0042 --> c0044: `field decisions`
- c0042 --> c0045: `field preservation`
- c0042 --> c0046: `field previous`
- c0042 --> c0106: `field resources`
- c0042 --> c0110: `field resources`
- c0042 --> c0125: `field memories`
- c0042 --> c0125: `field memory`
- c0046 --> c0106: `field codeArtifacts`
- c0046 --> c0110: `field documents`
- c0046 --> c0113: `field entities`
- c0046 --> c0125: `field memory`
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
- c0047 ..> c0106: `type in readAttachmentRecords`
- c0047 ..> c0110: `type in readAttachmentRecords`
- c0047 ..> c0120: `type in applyLinkReview`
- c0047 ..> c0120: `type in authorizedMemory`
- c0047 ..> c0120: `type in prepareLinkReview`
- c0047 ..> c0120: `type in preparePreviousConnections`
- c0047 ..> c0120: `type in preserveConnections`
- c0047 ..> c0120: `type in readAttachmentRecords`
- c0047 ..> c0120: `type in readSelectedMemory`
- c0047 ..> c0125: `type in authorizedMemory`
- c0047 ..> c0125: `type in exclusiveMemory`
- c0047 ..> c0125: `type in prepareLinkReview`
- c0047 ..> c0125: `type in preparePreviousConnections`
- c0047 ..> c0125: `type in readAttachmentRecords`
- c0047 ..> c0125: `type in readSelectedMemory`
- c0047 ..> c0140: `type in applyLinkReview`
- c0047 ..> c0140: `type in authorizedMemory`
- c0047 ..> c0140: `type in prepareLinkReview`
- c0047 ..> c0144: `executeConnection() calls rejectedHttpStatus()`
- c0047 ..> c0185: `applyLinkReview() calls linkMemories()`
- c0047 ..> c0185: `preparePreviousConnections() calls getCodeArtifact()`
- c0047 ..> c0185: `preparePreviousConnections() calls getDocument()`
- c0047 ..> c0185: `preparePreviousConnections() calls getEntity()`
- c0047 ..> c0185: `preserveConnections() calls linkEntityMemory()`
- c0047 ..> c0185: `preserveConnections() calls updateMemory()`
- c0047 ..> c0185: `readAttachmentRecords() calls getCodeArtifact()`
- c0047 ..> c0185: `readAttachmentRecords() calls getDocument()`
- c0047 ..> c0188: `authorizedMemory() calls get()`
- c0047 ..> c0188: `prepareLinkReview() calls get()`
- c0047 ..> c0188: `preparePreviousConnections() calls get()`
- c0047 ..> c0188: `preparePreviousConnections() calls getMemoryEntityIds()`
- c0047 ..> c0188: `readSelectedMemory() calls get()`
- c0047 ..> c0188: `validateLinkDecisions() calls get()`
- c0047 ..> c0229: `executeConnection() calls execute()`
- c0047 ..> c0251: `operationError() calls errorMessage()`
- c0047 ..> c0251: `prepareLinkReview() calls hasSensitiveData()`
- c0047 ..> c0251: `preparePreviousConnections() calls hasSensitiveData()`
- c0047 ..> c0251: `readAttachmentRecords() calls hasSensitiveData()`
- c0047 ..> c0251: `validateLinkDecisions() calls hasSensitiveData()`
- c0047 ..> c0284: `validateLinkDecisions() calls trim()`
- c0048 --> c0140: `field scope`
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
- c0052 ..> c0120: `type in checkMergeAttachments`
- c0052 ..> c0120: `type in checkMergeEntity`
- c0052 ..> c0120: `type in collectMergeConnections`
- c0052 ..> c0120: `type in preflightMergeConnections`
- c0052 ..> c0120: `type in preserveMergeConnections`
- c0052 ..> c0125: `type in collectMergeConnections`
- c0052 ..> c0185: `checkMergeAttachments() calls getCodeArtifact()`
- c0052 ..> c0185: `checkMergeAttachments() calls getDocument()`
- c0052 ..> c0185: `checkMergeAttachments() calls getFile()`
- c0052 ..> c0185: `checkMergeEntity() calls getEntity()`
- c0052 ..> c0185: `preserveMergeConnections() calls linkEntityMemory()`
- c0052 ..> c0185: `preserveMergeConnections() calls linkMemories()`
- c0052 ..> c0185: `preserveMergeConnections() calls updateMemory()`
- c0052 ..> c0188: `collectMergeConnections() calls getMemoryEntityIds()`
- c0052 ..> c0188: `preflightMergeConnections() calls get()`
- c0052 ..> c0229: `preserveMergeConnections() calls execute()`
- c0053 --> c0060: `field candidates`
- c0058 --> c0060: `field candidate`
- c0058 --> c0073: `field neighborhood`
- c0058 --> c0125: `field overlaps`
- c0060 --> c0063: `field codeArtifacts`
- c0060 --> c0069: `field documents`
- c0060 --> c0071: `field entities`
- c0060 --> c0078: `field relationships`
- c0061 --> c0059: `field excludeBranches`
- c0062 --> c0059: `field deferredBranches`
- c0063 --|> c0217: `inherits`
- c0064 --> c0055: `field action`
- c0064 --> c0080: `field reuse`
- c0065 --> c0042: `field linkReview`
- c0065 --> c0055: `field action`
- c0066 --> c0259: `field status`
- c0067 --> c0065: `field candidates`
- c0067 --> c0266: `field status`
- c0068 --> c0066: `field conflicts`
- c0068 --> c0067: `field jobs`
- c0069 --|> c0218: `inherits`
- c0071 --|> c0220: `inherits`
- c0072 --> c0049: `field connections`
- c0072 --> c0060: `field candidate`
- c0072 --> c0125: `field memories`
- c0073 --> c0106: `field codeArtifacts`
- c0073 --> c0110: `field documents`
- c0073 --> c0113: `field entities`
- c0073 --> c0115: `field relationships`
- c0074 --> c0083: `field uncertainWrite`
- c0074 --> c0271: `field supersession`
- c0075 --|> c0136: `inherits`
- c0076 --|> c0259: `inherits`
- c0078 --|> c0222: `inherits`
- c0079 --> c0259: `field conflict`
- c0081 ..> c0004: `activity() calls set()`
- c0081 ..> c0019: `checkpoint() calls run()`
- c0081 ..> c0019: `resolveConflict() calls run()`
- c0081 ..> c0019: `runBranchWorker() calls run()`
- c0081 ..> c0039: `composeMerge() constructs CaptureSelectionError`
- c0081 ..> c0039: `equivalentMemory() constructs CaptureSelectionError`
- c0081 ..> c0039: `finishMerge() constructs CaptureSelectionError`
- c0081 ..> c0039: `processCandidates() constructs CaptureSelectionError`
- c0081 ..> c0039: `readMaintenanceTargets() constructs CaptureSelectionError`
- c0081 ..> c0039: `retireCandidate() constructs CaptureSelectionError`
- c0081 ..> c0039: `supersedeCandidate() constructs CaptureSelectionError`
- c0081 ..> c0039: `supersessionAlreadyApplied() constructs CaptureSelectionError`
- c0081 ..> c0039: `verifyRequestedMerge() constructs CaptureSelectionError`
- c0081 ..> c0040: `executeLinkReview() calls initialCorrectionCycle()`
- c0081 ..> c0040: `migrateLegacyLinkReview() calls initialCorrectionCycle()`
- c0081 ..> c0040: `planLinkReviews() calls captureFailureReport()`
- c0081 ..> c0040: `planLinkReviews() calls initialCorrectionCycle()`
- c0081 ..> c0040: `processOrderedCandidates() calls initialCorrectionCycle()`
- c0081 ..> c0040: `recordCandidateFailure() calls correctableCaptureError()`
- c0081 ..> c0040: `recordCandidateFailure() calls initialCorrectionCycle()`
- c0081 ..> c0040: `recordLinkReviewFailure() calls correctableCaptureError()`
- c0081 ..> c0040: `refreshLinkReview() calls correctableCaptureError()`
- c0081 ..> c0040: `reviewExecutionFailure() calls captureFailureReport()`
- c0081 ..> c0040: `reviewExecutionFailure() calls initialCorrectionCycle()`
- c0081 ..> c0040: `saveCorrectableFailure() calls correctableCaptureError()`
- c0081 ..> c0040: `saveCorrectableFailure() calls initialCorrectionCycle()`
- c0081 ..> c0041: `composeMerge() calls composeFitRule()`
- c0081 ..> c0041: `composeMerge() calls fieldLimitGuidance()`
- c0081 ..> c0041: `composeMerge() calls withContentLength()`
- c0081 ..> c0041: `policyFor() calls candidateFitRule()`
- c0081 ..> c0041: `policyFor() calls fieldLimitGuidance()`
- c0081 ..> c0041: `policyFor() calls mergeFitRule()`
- c0081 ..> c0041: `reviewExecutionFailure() calls fieldLimitGuidance()`
- c0081 ..> c0042: `type in planLinkReviews`
- c0081 ..> c0042: `type in prepareLinkReviews`
- c0081 ..> c0042: `type in previousSupersessionCompleted`
- c0081 ..> c0042: `type in recordLinkReviewFailure`
- c0081 ..> c0042: `type in refreshLinkReview`
- c0081 ..> c0047: `executeLinkReview() calls applyLinkReview()`
- c0081 ..> c0047: `executeLinkReview() calls preserveConnections()`
- c0081 ..> c0047: `refreshLinkReview() calls prepareLinkReview()`
- c0081 ..> c0047: `refreshLinkReview() calls preparePreviousConnections()`
- c0081 ..> c0052: `composeMerge() calls collectMergeConnections()`
- c0081 ..> c0052: `composeMerge() calls preflightMergeConnections()`
- c0081 ..> c0052: `finishMerge() calls collectMergeConnections()`
- c0081 ..> c0052: `finishMerge() calls preserveMergeConnections()`
- c0081 ..> c0052: `mergeCandidate() calls collectMergeConnections()`
- c0081 ..> c0052: `mergeCandidate() calls preflightMergeConnections()`
- c0081 --> c0056: `field activityPhase`
- c0081 ..> c0056: `type in activity`
- c0081 ..> c0057: `type in advance`
- c0081 ..> c0057: `type in advanceWatermark`
- c0081 ..> c0058: `type in prepareOverlapBatch`
- c0081 ..> c0059: `type in checkpointBranch`
- c0081 ..> c0059: `type in checkpointBranches`
- c0081 ..> c0059: `type in runBranchWorker`
- c0081 ..> c0060: `type in addConflict`
- c0081 ..> c0060: `type in applyDecision`
- c0081 ..> c0060: `type in composeMerge`
- c0081 ..> c0060: `type in correctCandidateFailures`
- c0081 ..> c0060: `type in correctedCaptureOutcome`
- c0081 ..> c0060: `type in createMemory`
- c0081 ..> c0060: `type in decideOverlap`
- c0081 ..> c0060: `type in decideOverlapBatch`
- c0081 ..> c0060: `type in destinationProjects`
- c0081 ..> c0060: `type in executeLinkReview`
- c0081 ..> c0060: `type in executeLinkReviews`
- c0081 ..> c0060: `type in existingNeighborhood`
- c0081 ..> c0060: `type in finishMerge`
- c0081 ..> c0060: `type in finishReviewedSupersession`
- c0081 ..> c0060: `type in finishSupersession`
- c0081 ..> c0060: `type in loadCandidates`
- c0081 ..> c0060: `type in loadOverlaps`
- c0081 ..> c0060: `type in mergeCandidate`
- c0081 ..> c0060: `type in neighborhoodEntities`
- c0081 ..> c0060: `type in planConflictReplacement`
- c0081 ..> c0060: `type in planLinkReviews`
- c0081 ..> c0060: `type in prepareDestination`
- c0081 ..> c0060: `type in prepareLinkReviews`
- c0081 ..> c0060: `type in prepareOverlapBatch`
- c0081 ..> c0060: `type in processCandidate`
- c0081 ..> c0060: `type in processCandidates`
- c0081 ..> c0060: `type in processKnowledgeCheckpoint`
- c0081 ..> c0060: `type in processOrderedCandidates`
- c0081 ..> c0060: `type in processReplacementCheckpoint`
- c0081 ..> c0060: `type in recordCandidateFailure`
- c0081 ..> c0060: `type in recordEscalation`
- c0081 ..> c0060: `type in recordLinkReviewFailure`
- c0081 ..> c0060: `type in refreshLinkReview`
- c0081 ..> c0060: `type in resolveDestination`
- c0081 ..> c0060: `type in retireCandidate`
- c0081 ..> c0060: `type in reviewExecutionFailure`
- c0081 ..> c0060: `type in reviewLinks`
- c0081 ..> c0060: `type in saveCorrectableFailure`
- c0081 ..> c0060: `type in skipCandidate`
- c0081 ..> c0060: `type in supersedeCandidate`
- c0081 ..> c0060: `type in validateDecision`
- c0081 ..> c0060: `type in writeKnowledge`
- c0081 ..> c0061: `type in checkpoint`
- c0081 ..> c0061: `type in checkpointBranches`
- c0081 ..> c0061: `type in checkpointPass`
- c0081 ..> c0061: `type in processPending`
- c0081 ..> c0062: `type in appendCheckpointResult`
- c0081 ..> c0062: `type in checkpoint`
- c0081 ..> c0062: `type in checkpointBranch`
- c0081 ..> c0062: `type in checkpointPass`
- c0081 ..> c0062: `type in correctCandidateFailures`
- c0081 ..> c0062: `type in pauseCandidate`
- c0081 ..> c0062: `type in processBranchJob`
- c0081 ..> c0062: `type in processCandidates`
- c0081 ..> c0062: `type in processJob`
- c0081 ..> c0062: `type in processOrderedCandidates`
- c0081 ..> c0062: `type in processPending`
- c0081 ..> c0062: `type in recordBranchFailure`
- c0081 ..> c0062: `type in recordCandidateFailure`
- c0081 ..> c0062: `type in runBranchWorker`
- c0081 ..> c0064: `type in addConflict`
- c0081 ..> c0064: `type in applyDecision`
- c0081 ..> c0064: `type in composeMerge`
- c0081 ..> c0064: `type in correctedCaptureOutcome`
- c0081 ..> c0064: `type in decideOverlap`
- c0081 ..> c0064: `type in finishMerge`
- c0081 ..> c0064: `type in finishSupersession`
- c0081 ..> c0064: `type in mergeCandidate`
- c0081 ..> c0064: `type in recordEscalation`
- c0081 ..> c0064: `type in retireCandidate`
- c0081 ..> c0064: `type in skipCandidate`
- c0081 ..> c0064: `type in supersedeCandidate`
- c0081 ..> c0064: `type in validateDecision`
- c0081 ..> c0068: `type in diagnostics`
- c0081 ..> c0070: `type in enqueue`
- c0081 ..> c0070: `type in enqueueSnapshot`
- c0081 ..> c0072: `type in composeMerge`
- c0081 ..> c0072: `type in correctedCaptureOutcome`
- c0081 ..> c0072: `type in finishMerge`
- c0081 ..> c0073: `type in existingNeighborhood`
- c0081 ..> c0073: `type in validateDecision`
- c0081 ..> c0075: `assertModelCallAllowedNow() constructs CapturePause`
- c0081 ..> c0075: `assertWriteAllowedNow() constructs CapturePause`
- c0081 ..> c0075: `decideOverlap() constructs CapturePause`
- c0081 ..> c0075: `ensureModelCallAllowed() constructs CapturePause`
- c0081 ..> c0075: `ensureWriteAllowed() constructs CapturePause`
- c0081 ..> c0075: `evidenceReadTool() constructs CapturePause`
- c0081 ..> c0075: `loadOverlaps() constructs CapturePause`
- c0081 ..> c0075: `neighborhoodEntity() constructs CapturePause`
- c0081 ..> c0075: `neighborhoodMatches() constructs CapturePause`
- c0081 ..> c0075: `neighborhoodRelationships() constructs CapturePause`
- c0081 ..> c0075: `processCandidate() constructs CapturePause`
- c0081 ..> c0075: `processJob() constructs CapturePause`
- c0081 ..> c0075: `stop() constructs CapturePause`
- c0081 ..> c0075: `type in pauseCandidate`
- c0081 ..> c0076: `type in pendingConflicts`
- c0081 ..> c0076: `type in verifyConflictOrigin`
- c0081 ..> c0077: `ensureModelCallAllowed() constructs CaptureProgress`
- c0081 ..> c0079: `type in applyConflictResolution`
- c0081 ..> c0079: `type in markConflictResolved`
- c0081 ..> c0079: `type in rejectConflict`
- c0081 ..> c0079: `type in resolve`
- c0081 ..> c0079: `type in resolveConflict`
- c0081 ..> c0079: `type in resolveConflictOwned`
- c0081 ..> c0081: `activity() calls publishActivity()`
- c0081 ..> c0081: `advanceWatermark() calls advance()`
- c0081 ..> c0081: `applyConflictResolution() calls applySupersession()`
- c0081 ..> c0081: `applyConflictResolution() calls createResolutionReplacement()`
- c0081 ..> c0081: `applyConflictResolution() calls ensureWriteAllowed()`
- c0081 ..> c0081: `applyConflictResolution() calls executeResolutionLinks()`
- c0081 ..> c0081: `applyConflictResolution() calls failConflictResolution()`
- c0081 ..> c0081: `applyConflictResolution() calls markConflictResolved()`
- c0081 ..> c0081: `applyConflictResolution() calls planConflictReplacement()`
- c0081 ..> c0081: `applyConflictResolution() calls updateResolutionReplacement()`
- c0081 ..> c0081: `applyDecision() calls checkpointOutcome()`
- c0081 ..> c0081: `applyDecision() calls createMemory()`
- c0081 ..> c0081: `applyDecision() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `applyDecision() calls equivalentMemory()`
- c0081 ..> c0081: `applyDecision() calls mergeCandidate()`
- c0081 ..> c0081: `applyDecision() calls recordEscalation()`
- c0081 ..> c0081: `applyDecision() calls retireCandidate()`
- c0081 ..> c0081: `applyDecision() calls skipCandidate()`
- c0081 ..> c0081: `applyDecision() calls supersedeCandidate()`
- c0081 ..> c0081: `applyDecision() calls writeKnowledge()`
- c0081 ..> c0081: `applySupersession() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `applySupersession() calls recordSupersession()`
- c0081 ..> c0081: `applySupersession() calls supersessionAlreadyApplied()`
- c0081 ..> c0081: `assertModelCallAllowedNow() calls canReadNow()`
- c0081 ..> c0081: `assertWriteAllowedNow() calls canWriteNow()`
- c0081 ..> c0081: `cancellableClient() calls read()`
- c0081 ..> c0081: `cancellableKnowledge() calls read()`
- c0081 ..> c0081: `checkpoint() calls checkpointPass()`
- c0081 ..> c0081: `checkpoint() calls enabled()`
- c0081 ..> c0081: `checkpointBranch() calls runBranchWorker()`
- c0081 ..> c0081: `checkpointPass() calls appendCheckpointResult()`
- c0081 ..> c0081: `checkpointPass() calls checkpointBranch()`
- c0081 ..> c0081: `checkpointPass() calls checkpointBranches()`
- c0081 ..> c0081: `checkpointPass() calls enabled()`
- c0081 ..> c0081: `composeMerge() calls checkpointOutcome()`
- c0081 ..> c0081: `composeMerge() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `composeMerge() calls ensureWriteAllowed()`
- c0081 ..> c0081: `composeMerge() calls fieldLimits()`
- c0081 ..> c0081: `composeMerge() calls readMaintenanceTargets()`
- c0081 ..> c0081: `constructor() calls activity()`
- c0081 ..> c0081: `constructor() calls assertModelCallAllowedNow()`
- c0081 ..> c0081: `constructor() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `constructor() calls cancellableClient()`
- c0081 ..> c0081: `constructor() calls read()`
- c0081 ..> c0081: `correctCandidateFailures() calls recordCandidateFailure()`
- c0081 ..> c0081: `correctCandidateFailures() calls reviewExecutionFailure()`
- c0081 ..> c0081: `createMemory() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `createMemory() calls checkpointOutcome()`
- c0081 ..> c0081: `createMemory() calls ensureWriteAllowed()`
- c0081 ..> c0081: `createResolutionReplacement() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `createResolutionReplacement() calls ensureWriteAllowed()`
- c0081 ..> c0081: `decideOverlap() calls checkpointOutcome()`
- c0081 ..> c0081: `decideOverlap() calls enabled()`
- c0081 ..> c0081: `decideOverlap() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `decideOverlap() calls existingNeighborhood()`
- c0081 ..> c0081: `decideOverlap() calls fieldLimits()`
- c0081 ..> c0081: `decideOverlap() calls policyFor()`
- c0081 ..> c0081: `decideOverlap() calls validateDecision()`
- c0081 ..> c0081: `decideOverlapBatch() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `decideOverlapBatch() calls fieldLimits()`
- c0081 ..> c0081: `decideOverlapBatch() calls policyFor()`
- c0081 ..> c0081: `decideOverlapBatch() calls prepareOverlapBatch()`
- c0081 ..> c0081: `destinationProjects() calls resolveDestination()`
- c0081 ..> c0081: `enabled() calls getMode()`
- c0081 ..> c0081: `enabled() calls isEnabled()`
- c0081 ..> c0081: `enqueueSnapshot() calls getMode()`
- c0081 ..> c0081: `enqueueSnapshot() calls isEnabled()`
- c0081 ..> c0081: `ensureModelCallAllowed() calls enabled()`
- c0081 ..> c0081: `ensureWriteAllowed() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `ensureWriteAllowed() calls enabled()`
- c0081 ..> c0081: `ensureWriteAllowed() calls getMode()`
- c0081 ..> c0081: `equivalentMemory() calls ensureWriteAllowed()`
- c0081 ..> c0081: `evidenceReadTool() calls canReadNow()`
- c0081 ..> c0081: `evidenceReadTool() calls enabled()`
- c0081 ..> c0081: `executeLinkReview() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `executeLinkReview() calls checkpointOutcome()`
- c0081 ..> c0081: `executeLinkReview() calls ensureWriteAllowed()`
- c0081 ..> c0081: `executeLinkReview() calls finishReviewedSupersession()`
- c0081 ..> c0081: `executeLinkReview() calls previousSupersessionCompleted()`
- c0081 ..> c0081: `executeLinkReview() calls recordLinkReviewFailure()`
- c0081 ..> c0081: `executeLinkReviews() calls executeLinkReview()`
- c0081 ..> c0081: `executeResolutionLinks() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `executeResolutionLinks() calls ensureWriteAllowed()`
- c0081 ..> c0081: `executeResolutionLinks() calls linkResolutionEntity()`
- c0081 ..> c0081: `existingNeighborhood() calls neighborhoodEntities()`
- c0081 ..> c0081: `existingNeighborhood() calls neighborhoodRelationships()`
- c0081 ..> c0081: `fieldLimits() calls read()`
- c0081 ..> c0081: `finishMerge() calls applySupersession()`
- c0081 ..> c0081: `finishMerge() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `finishMerge() calls checkpointOutcome()`
- c0081 ..> c0081: `finishMerge() calls ensureWriteAllowed()`
- c0081 ..> c0081: `finishMerge() calls readMaintenanceTargets()`
- c0081 ..> c0081: `finishMerge() calls verifyRequestedMerge()`
- c0081 ..> c0081: `finishReviewedSupersession() calls finishSupersession()`
- c0081 ..> c0081: `finishSupersession() calls applySupersession()`
- c0081 ..> c0081: `finishSupersession() calls checkpointOutcome()`
- c0081 ..> c0081: `linkResolutionEntity() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `linkResolutionEntity() calls ensureWriteAllowed()`
- c0081 ..> c0081: `loadCandidates() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `loadCandidates() calls evidenceReadTool()`
- c0081 ..> c0081: `loadCandidates() calls fieldLimits()`
- c0081 ..> c0081: `loadCandidates() calls policyFor()`
- c0081 ..> c0081: `loadCandidates() calls sourceInspectionTool()`
- c0081 ..> c0081: `loadOverlaps() calls checkpointOutcome()`
- c0081 ..> c0081: `loadOverlaps() calls enabled()`
- c0081 ..> c0081: `mergeCandidate() calls checkpointOutcome()`
- c0081 ..> c0081: `mergeCandidate() calls composeMerge()`
- c0081 ..> c0081: `mergeCandidate() calls createMemory()`
- c0081 ..> c0081: `mergeCandidate() calls ensureWriteAllowed()`
- c0081 ..> c0081: `mergeCandidate() calls finishMerge()`
- c0081 ..> c0081: `mergeCandidate() calls readMaintenanceTargets()`
- c0081 ..> c0081: `mergeCandidate() calls writeKnowledge()`
- c0081 ..> c0081: `migrateLegacyLinkReview() calls checkpointOutcome()`
- c0081 ..> c0081: `migrateLegacyLinkReview() calls connectionUncertainty()`
- c0081 ..> c0081: `mutate() calls activity()`
- c0081 ..> c0081: `mutate() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `neighborhoodEntities() calls neighborhoodEntity()`
- c0081 ..> c0081: `neighborhoodEntities() calls neighborhoodMatches()`
- c0081 ..> c0081: `neighborhoodEntity() calls enabled()`
- c0081 ..> c0081: `neighborhoodMatches() calls enabled()`
- c0081 ..> c0081: `neighborhoodRelationships() calls enabled()`
- c0081 ..> c0081: `ownedConflict() calls verifyConflictOrigin()`
- c0081 ..> c0081: `pendingConflicts() calls verifyConflictOrigin()`
- c0081 ..> c0081: `planConflictReplacement() calls ensureWriteAllowed()`
- c0081 ..> c0081: `planConflictReplacement() calls readSavedMemory()`
- c0081 ..> c0081: `planConflictReplacement() calls revisionResources()`
- c0081 ..> c0081: `planLinkReviews() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `planLinkReviews() calls ensureWriteAllowed()`
- c0081 ..> c0081: `preflightRetirement() calls confirmedRetirement()`
- c0081 ..> c0081: `preflightRetirement() calls readMaintenanceTargets()`
- c0081 ..> c0081: `prepareDestination() calls checkpointOutcome()`
- c0081 ..> c0081: `prepareDestination() calls destinationProjects()`
- c0081 ..> c0081: `prepareLinkReviews() calls checkpointOutcome()`
- c0081 ..> c0081: `prepareLinkReviews() calls ensureWriteAllowed()`
- c0081 ..> c0081: `prepareLinkReviews() calls migrateLegacyLinkReview()`
- c0081 ..> c0081: `prepareLinkReviews() calls refreshLinkReview()`
- c0081 ..> c0081: `prepareOverlapBatch() calls existingNeighborhood()`
- c0081 ..> c0081: `prepareOverlapBatch() calls loadOverlaps()`
- c0081 ..> c0081: `prepareOverlapBatch() calls prepareDestination()`
- c0081 ..> c0081: `previousSupersessionCompleted() calls ensureWriteAllowed()`
- c0081 ..> c0081: `processBranchJob() calls processJob()`
- c0081 ..> c0081: `processBranchJob() calls recordBranchFailure()`
- c0081 ..> c0081: `processCandidate() calls applyDecision()`
- c0081 ..> c0081: `processCandidate() calls checkpointOutcome()`
- c0081 ..> c0081: `processCandidate() calls decideOverlap()`
- c0081 ..> c0081: `processCandidate() calls enabled()`
- c0081 ..> c0081: `processCandidate() calls getMode()`
- c0081 ..> c0081: `processCandidate() calls loadOverlaps()`
- c0081 ..> c0081: `processCandidate() calls mergeCandidate()`
- c0081 ..> c0081: `processCandidate() calls prepareDestination()`
- c0081 ..> c0081: `processCandidate() calls processKnowledgeCheckpoint()`
- c0081 ..> c0081: `processCandidate() calls processReplacementCheckpoint()`
- c0081 ..> c0081: `processCandidate() calls retireCandidate()`
- c0081 ..> c0081: `processCandidates() calls correctCandidateFailures()`
- c0081 ..> c0081: `processCandidates() calls processOrderedCandidates()`
- c0081 ..> c0081: `processCandidates() calls recordCandidateFailure()`
- c0081 ..> c0081: `processCandidates() calls saveCorrectableFailure()`
- c0081 ..> c0081: `processJob() calls decideOverlapBatch()`
- c0081 ..> c0081: `processJob() calls enabled()`
- c0081 ..> c0081: `processJob() calls getMode()`
- c0081 ..> c0081: `processJob() calls loadCandidates()`
- c0081 ..> c0081: `processJob() calls processCandidates()`
- c0081 ..> c0081: `processJob() calls reviewLinks()`
- c0081 ..> c0081: `processKnowledgeCheckpoint() calls finishSupersession()`
- c0081 ..> c0081: `processKnowledgeCheckpoint() calls writeKnowledge()`
- c0081 ..> c0081: `processOrderedCandidates() calls checkpointOutcome()`
- c0081 ..> c0081: `processOrderedCandidates() calls processCandidate()`
- c0081 ..> c0081: `processOrderedCandidates() calls processCandidates()`
- c0081 ..> c0081: `processOrderedCandidates() calls recordCandidateFailure()`
- c0081 ..> c0081: `processOrderedCandidates() calls saveCorrectableFailure()`
- c0081 ..> c0081: `processReplacementCheckpoint() calls finishSupersession()`
- c0081 ..> c0081: `processReplacementCheckpoint() calls writeKnowledge()`
- c0081 ..> c0081: `publishActivity() calls onActivity()`
- c0081 ..> c0081: `read() calls activity()`
- c0081 ..> c0081: `read() calls readSignal()`
- c0081 ..> c0081: `readMaintenanceTargets() calls ensureWriteAllowed()`
- c0081 ..> c0081: `recordCandidateFailure() calls candidateUncertainty()`
- c0081 ..> c0081: `recordCandidateFailure() calls checkpointOutcome()`
- c0081 ..> c0081: `recordCandidateFailure() calls isModelFailure()`
- c0081 ..> c0081: `recordCandidateFailure() calls pauseCandidate()`
- c0081 ..> c0081: `recordEscalation() calls checkpointOutcome()`
- c0081 ..> c0081: `recordLinkReviewFailure() calls checkpointOutcome()`
- c0081 ..> c0081: `recordLinkReviewFailure() calls connectionUncertainty()`
- c0081 ..> c0081: `refreshLinkReview() calls ensureWriteAllowed()`
- c0081 ..> c0081: `resolve() calls resolveConflict()`
- c0081 ..> c0081: `resolveConflict() calls resolveConflictOwned()`
- c0081 ..> c0081: `resolveConflictOwned() calls applyConflictResolution()`
- c0081 ..> c0081: `resolveConflictOwned() calls enabled()`
- c0081 ..> c0081: `resolveConflictOwned() calls ownedConflict()`
- c0081 ..> c0081: `resolveConflictOwned() calls rejectConflict()`
- c0081 ..> c0081: `resolveConflictOwned() calls resolutionTarget()`
- c0081 ..> c0081: `resolveConflictOwned() calls validateResolutionEvidence()`
- c0081 ..> c0081: `retireCandidate() calls applySupersession()`
- c0081 ..> c0081: `retireCandidate() calls checkpointOutcome()`
- c0081 ..> c0081: `retireCandidate() calls confirmedRetirement()`
- c0081 ..> c0081: `retireCandidate() calls ensureWriteAllowed()`
- c0081 ..> c0081: `retireCandidate() calls preflightRetirement()`
- c0081 ..> c0081: `reviewExecutionFailure() calls checkpointOutcome()`
- c0081 ..> c0081: `reviewExecutionFailure() calls correctedCaptureOutcome()`
- c0081 ..> c0081: `reviewExecutionFailure() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `reviewExecutionFailure() calls fieldLimits()`
- c0081 ..> c0081: `reviewLinks() calls executeLinkReviews()`
- c0081 ..> c0081: `reviewLinks() calls planLinkReviews()`
- c0081 ..> c0081: `reviewLinks() calls prepareLinkReviews()`
- c0081 ..> c0081: `revisionResources() calls read()`
- c0081 ..> c0081: `runBranchWorker() calls enabled()`
- c0081 ..> c0081: `runBranchWorker() calls processBranchJob()`
- c0081 ..> c0081: `saveCorrectableFailure() calls candidateUncertainty()`
- c0081 ..> c0081: `saveCorrectableFailure() calls checkpointOutcome()`
- c0081 ..> c0081: `saveCorrectableFailure() calls isModelFailure()`
- c0081 ..> c0081: `skipCandidate() calls checkpointOutcome()`
- c0081 ..> c0081: `skipCandidate() calls writeKnowledge()`
- c0081 ..> c0081: `supersedeCandidate() calls checkpointOutcome()`
- c0081 ..> c0081: `supersedeCandidate() calls createMemory()`
- c0081 ..> c0081: `supersedeCandidate() calls ensureModelCallAllowed()`
- c0081 ..> c0081: `supersedeCandidate() calls ensureWriteAllowed()`
- c0081 ..> c0081: `supersedeCandidate() calls finishSupersession()`
- c0081 ..> c0081: `supersedeCandidate() calls writeKnowledge()`
- c0081 ..> c0081: `supersessionAlreadyApplied() calls ensureWriteAllowed()`
- c0081 ..> c0081: `updateResolutionReplacement() calls assertWriteAllowedNow()`
- c0081 ..> c0081: `updateResolutionReplacement() calls ensureWriteAllowed()`
- c0081 ..> c0081: `validateResolutionEvidence() calls selectResolutionEvidence()`
- c0081 ..> c0081: `verifyRequestedMerge() calls ensureWriteAllowed()`
- c0081 ..> c0081: `writeKnowledge() calls checkpointOutcome()`
- c0081 ..> c0081: `writeKnowledge() calls ensureWriteAllowed()`
- c0081 --> c0082: `field onActivity`
- c0081 ..> c0082: `type in constructor`
- c0081 ..> c0083: `applySupersession() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `candidateUncertainty() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `connectionUncertainty() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `createMemory() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `mutate() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `processJob() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `reviewExecutionFailure() constructs CaptureUncertainWrite`
- c0081 ..> c0083: `type in candidateUncertainty`
- c0081 ..> c0083: `type in connectionUncertainty`
- c0081 ..> c0084: `type in applyConflictResolution`
- c0081 ..> c0084: `type in planConflictReplacement`
- c0081 ..> c0084: `type in validateResolutionEvidence`
- c0081 ..> c0085: `type in applyConflictResolution`
- c0081 ..> c0085: `type in resolutionTarget`
- c0081 ..> c0086: `destinationProjects() constructs InvalidCaptureOutput`
- c0081 ..> c0086: `processKnowledgeCheckpoint() constructs InvalidCaptureOutput`
- c0081 ..> c0086: `processReplacementCheckpoint() constructs InvalidCaptureOutput`
- c0081 ..> c0086: `validateDecision() constructs InvalidCaptureOutput`
- c0081 ..> c0087: `resolveDestination() constructs MissingCaptureDestination`
- c0081 ..> c0088: `type in rejectConflict`
- c0081 ..> c0088: `type in resolve`
- c0081 ..> c0088: `type in resolveConflict`
- c0081 ..> c0088: `type in resolveConflictOwned`
- c0081 ..> c0088: `type in selectResolutionEvidence`
- c0081 ..> c0088: `type in validateResolutionEvidence`
- c0081 ..> c0089: `addConflict() calls clone()`
- c0081 ..> c0089: `addConflict() calls sourceEvidence()`
- c0081 ..> c0089: `applyConflictResolution() calls blockedSave()`
- c0081 ..> c0089: `applyConflictResolution() calls conflictResolutionEvidence()`
- c0081 ..> c0089: `applyDecision() calls firstConflictId()`
- c0081 ..> c0089: `candidateUncertainty() calls record()`
- c0081 ..> c0089: `checkpointBranch() calls scrubError()`
- c0081 ..> c0089: `checkpointOutcome() calls clone()`
- c0081 ..> c0089: `checkpointOutcome() calls record()`
- c0081 ..> c0089: `composeMerge() calls citedEntryIds()`
- c0081 ..> c0089: `composeMerge() calls citedImageConversation()`
- c0081 ..> c0089: `composeMerge() calls decisionConflictIds()`
- c0081 ..> c0089: `composeMerge() calls evidenceForIds()`
- c0081 ..> c0089: `composeMerge() calls record()`
- c0081 ..> c0089: `composeMerge() calls stripMaintenanceEnvelope()`
- c0081 ..> c0089: `correctCandidateFailures() calls isFinalOutcome()`
- c0081 ..> c0089: `correctedCaptureOutcome() calls decisionConflictIds()`
- c0081 ..> c0089: `correctedCaptureOutcome() calls record()`
- c0081 ..> c0089: `correctedCaptureOutcome() calls reusableMergeComposition()`
- c0081 ..> c0089: `createMemory() calls memoryInput()`
- c0081 ..> c0089: `createMemory() calls projectId()`
- c0081 ..> c0089: `createMemory() calls record()`
- c0081 ..> c0089: `createResolutionReplacement() calls projectId()`
- c0081 ..> c0089: `decideOverlap() calls appendSubmissionRejection()`
- c0081 ..> c0089: `decideOverlap() calls boundedSubmissionRejections()`
- c0081 ..> c0089: `decideOverlap() calls captureWorkMetadata()`
- c0081 ..> c0089: `decideOverlap() calls decisionConflictIds()`
- c0081 ..> c0089: `decideOverlap() calls overlapCandidate()`
- c0081 ..> c0089: `decideOverlap() calls parseDecision()`
- c0081 ..> c0089: `decideOverlap() calls sourceEvidence()`
- c0081 ..> c0089: `decideOverlapBatch() calls appendSubmissionRejection()`
- c0081 ..> c0089: `decideOverlapBatch() calls boundedSubmissionRejections()`
- c0081 ..> c0089: `decideOverlapBatch() calls captureWorkMetadata()`
- c0081 ..> c0089: `decideOverlapBatch() calls overlapCandidate()`
- c0081 ..> c0089: `decideOverlapBatch() calls record()`
- c0081 ..> c0089: `decideOverlapBatch() calls scrubError()`
- c0081 ..> c0089: `decideOverlapBatch() calls sharedSourceEvidence()`
- c0081 ..> c0089: `diagnostics() calls boundedSubmissionRejections()`
- c0081 ..> c0089: `diagnostics() calls projectId()`
- c0081 ..> c0089: `diagnostics() calls record()`
- c0081 ..> c0089: `diagnostics() calls scrubError()`
- c0081 ..> c0089: `diagnostics() calls stringValue()`
- c0081 ..> c0089: `diagnostics() calls strings()`
- c0081 ..> c0089: `enqueue() calls scrubError()`
- c0081 ..> c0089: `enqueueSnapshot() calls snapshotForPersistence()`
- c0081 ..> c0089: `equivalentMemory() calls projectId()`
- c0081 ..> c0089: `equivalentMemory() calls record()`
- c0081 ..> c0089: `evidenceReadTool() calls record()`
- c0081 ..> c0089: `executeLinkReview() calls record()`
- c0081 ..> c0089: `executeLinkReviews() calls record()`
- c0081 ..> c0089: `fieldLimits() calls scrubError()`
- c0081 ..> c0089: `finishMerge() calls record()`
- c0081 ..> c0089: `finishSupersession() calls record()`
- c0081 ..> c0089: `loadCandidates() calls appendSubmissionRejection()`
- c0081 ..> c0089: `loadCandidates() calls boundedSubmissionRejections()`
- c0081 ..> c0089: `loadCandidates() calls captureCandidateSubmission()`
- c0081 ..> c0089: `loadCandidates() calls captureWorkMetadata()`
- c0081 ..> c0089: `loadCandidates() calls parseCandidates()`
- c0081 ..> c0089: `loadCandidates() calls record()`
- c0081 ..> c0089: `loadCandidates() calls strings()`
- c0081 ..> c0089: `loadOverlaps() calls overlapSearchQuery()`
- c0081 ..> c0089: `loadOverlaps() calls record()`
- c0081 ..> c0089: `mergeCandidate() calls projectId()`
- c0081 ..> c0089: `mergeCandidate() calls record()`
- c0081 ..> c0089: `neighborhoodMatches() calls record()`
- c0081 ..> c0089: `pauseCandidate() calls scrubError()`
- c0081 ..> c0089: `planLinkReviews() calls appendSubmissionRejection()`
- c0081 ..> c0089: `planLinkReviews() calls boundedSubmissionRejections()`
- c0081 ..> c0089: `planLinkReviews() calls citedEntryIds()`
- c0081 ..> c0089: `planLinkReviews() calls citedImageConversation()`
- c0081 ..> c0089: `planLinkReviews() calls evidenceForIds()`
- c0081 ..> c0089: `planLinkReviews() calls record()`
- c0081 ..> c0089: `preflightRetirement() calls record()`
- c0081 ..> c0089: `prepareLinkReviews() calls record()`
- c0081 ..> c0089: `prepareOverlapBatch() calls isFinalOutcome()`
- c0081 ..> c0089: `prepareOverlapBatch() calls record()`
- c0081 ..> c0089: `processCandidate() calls isFinalOutcome()`
- c0081 ..> c0089: `processCandidate() calls record()`
- c0081 ..> c0089: `processJob() calls isFinalOutcome()`
- c0081 ..> c0089: `processKnowledgeCheckpoint() calls projectId()`
- c0081 ..> c0089: `processKnowledgeCheckpoint() calls record()`
- c0081 ..> c0089: `processOrderedCandidates() calls isFinalOutcome()`
- c0081 ..> c0089: `processOrderedCandidates() calls record()`
- c0081 ..> c0089: `processReplacementCheckpoint() calls projectId()`
- c0081 ..> c0089: `processReplacementCheckpoint() calls record()`
- c0081 ..> c0089: `recordBranchFailure() calls scrubError()`
- c0081 ..> c0089: `recordCandidateFailure() calls record()`
- c0081 ..> c0089: `recordCandidateFailure() calls scrubError()`
- c0081 ..> c0089: `recordLinkReviewFailure() calls record()`
- c0081 ..> c0089: `refreshLinkReview() calls projectId()`
- c0081 ..> c0089: `refreshLinkReview() calls record()`
- c0081 ..> c0089: `resolutionTarget() calls record()`
- c0081 ..> c0089: `resolveDestination() calls currentProjectId()`
- c0081 ..> c0089: `resolveDestination() calls projectId()`
- c0081 ..> c0089: `retireCandidate() calls decisionConflictIds()`
- c0081 ..> c0089: `retireCandidate() calls record()`
- c0081 ..> c0089: `reviewExecutionFailure() calls citedEntryIds()`
- c0081 ..> c0089: `reviewExecutionFailure() calls citedImageConversation()`
- c0081 ..> c0089: `reviewExecutionFailure() calls correctionOutcomeForModel()`
- c0081 ..> c0089: `reviewExecutionFailure() calls eligibleEvidenceFor()`
- c0081 ..> c0089: `reviewExecutionFailure() calls evidenceForIds()`
- c0081 ..> c0089: `reviewExecutionFailure() calls hasCandidateResources()`
- c0081 ..> c0089: `reviewExecutionFailure() calls record()`
- c0081 ..> c0089: `reviewExecutionFailure() calls reusableMergeComposition()`
- c0081 ..> c0089: `reviewExecutionFailure() calls stripMaintenanceEnvelope()`
- c0081 ..> c0089: `reviewLinks() calls record()`
- c0081 ..> c0089: `saveCorrectableFailure() calls record()`
- c0081 ..> c0089: `saveCorrectableFailure() calls scrubError()`
- c0081 ..> c0089: `skipCandidate() calls firstConflictId()`
- c0081 ..> c0089: `skipCandidate() calls record()`
- c0081 ..> c0089: `supersedeCandidate() calls decisionConflictIds()`
- c0081 ..> c0089: `validateDecision() calls missingMemoryFields()`
- c0081 ..> c0089: `validateResolutionEvidence() calls stringValue()`
- c0081 ..> c0089: `validateResolutionEvidence() calls trustedAdditionalEntries()`
- c0081 ..> c0089: `verifyConflictOrigin() calls record()`
- c0081 ..> c0089: `writeKnowledge() calls captureKnowledgePlan()`
- c0081 ..> c0089: `writeKnowledge() calls record()`
- c0081 --> c0104: `field getMode`
- c0081 ..> c0104: `type in enabled`
- c0081 ..> c0104: `type in ensureWriteAllowed`
- c0081 ..> c0104: `type in refreshLinkReview`
- c0081 ..> c0105: `type in advance`
- c0081 ..> c0105: `type in advanceWatermark`
- c0081 ..> c0105: `type in checkpoint`
- c0081 ..> c0105: `type in checkpointBranches`
- c0081 ..> c0105: `type in checkpointPass`
- c0081 ..> c0105: `type in enqueue`
- c0081 ..> c0105: `type in enqueueSnapshot`
- c0081 ..> c0105: `type in policyFor`
- c0081 ..> c0113: `type in neighborhoodEntities`
- c0081 ..> c0113: `type in neighborhoodEntity`
- c0081 ..> c0113: `type in neighborhoodMatches`
- c0081 ..> c0113: `type in neighborhoodRelationships`
- c0081 ..> c0115: `type in neighborhoodRelationships`
- c0081 --> c0120: `field client`
- c0081 ..> c0120: `type in cancellableClient`
- c0081 ..> c0122: `type in fieldLimits`
- c0081 ..> c0122: `type in policyFor`
- c0081 ..> c0123: `type in cancellableKnowledge`
- c0081 --> c0125: `field readSavedMemory`
- c0081 ..> c0125: `type in addConflict`
- c0081 ..> c0125: `type in applyDecision`
- c0081 ..> c0125: `type in applySupersession`
- c0081 ..> c0125: `type in decideOverlap`
- c0081 ..> c0125: `type in equivalentMemory`
- c0081 ..> c0125: `type in finishSupersession`
- c0081 ..> c0125: `type in loadOverlaps`
- c0081 ..> c0125: `type in planConflictReplacement`
- c0081 ..> c0125: `type in readMaintenanceTargets`
- c0081 ..> c0125: `type in recordEscalation`
- c0081 ..> c0125: `type in revisionResources`
- c0081 ..> c0125: `type in skipCandidate`
- c0081 ..> c0125: `type in supersedeCandidate`
- c0081 ..> c0125: `type in validateDecision`
- c0081 ..> c0125: `type in writeKnowledge`
- c0081 ..> c0126: `type in createMemory`
- c0081 --> c0128: `field model`
- c0081 ..> c0130: `evidenceReadTool() constructs ModelEvidencePage`
- c0081 ..> c0131: `sourceInspectionTool() constructs ModelReadErrorResult`
- c0081 ..> c0132: `type in evidenceReadTool`
- c0081 ..> c0132: `type in sourceInspectionTool`
- c0081 ..> c0143: `type in destinationProjects`
- c0081 ..> c0143: `type in planConflictReplacement`
- c0081 ..> c0143: `type in resolveDestination`
- c0081 ..> c0143: `type in watermark`
- c0081 ..> c0144: `applySupersession() calls rejectedHttpError()`
- c0081 ..> c0144: `connectionUncertainty() calls rejectedHttpStatus()`
- c0081 ..> c0144: `createMemory() calls rejectedHttpError()`
- c0081 ..> c0144: `createResolutionReplacement() calls rejectedHttpError()`
- c0081 ..> c0144: `migrateLegacyLinkReview() calls rejectedHttpStatus()`
- c0081 ..> c0185: `cancellableKnowledge() calls createCodeArtifact()`
- c0081 ..> c0185: `cancellableKnowledge() calls createDocument()`
- c0081 ..> c0185: `cancellableKnowledge() calls createEntity()`
- c0081 ..> c0185: `cancellableKnowledge() calls createRelationship()`
- c0081 ..> c0185: `cancellableKnowledge() calls getCodeArtifact()`
- c0081 ..> c0185: `cancellableKnowledge() calls getDocument()`
- c0081 ..> c0185: `cancellableKnowledge() calls getEntity()`
- c0081 ..> c0185: `cancellableKnowledge() calls getEntityMemories()`
- c0081 ..> c0185: `cancellableKnowledge() calls getFile()`
- c0081 ..> c0185: `cancellableKnowledge() calls getRelationships()`
- c0081 ..> c0185: `cancellableKnowledge() calls linkEntityMemory()`
- c0081 ..> c0185: `cancellableKnowledge() calls linkMemories()`
- c0081 ..> c0185: `cancellableKnowledge() calls listCodeArtifacts()`
- c0081 ..> c0185: `cancellableKnowledge() calls listDocuments()`
- c0081 ..> c0185: `cancellableKnowledge() calls listFiles()`
- c0081 ..> c0185: `cancellableKnowledge() calls searchEntities()`
- c0081 ..> c0185: `cancellableKnowledge() calls updateCodeArtifact()`
- c0081 ..> c0185: `cancellableKnowledge() calls updateDocument()`
- c0081 ..> c0185: `cancellableKnowledge() calls updateEntity()`
- c0081 ..> c0185: `cancellableKnowledge() calls updateMemory()`
- c0081 ..> c0185: `executeResolutionLinks() calls linkMemories()`
- c0081 ..> c0185: `existingNeighborhood() calls getCodeArtifact()`
- c0081 ..> c0185: `existingNeighborhood() calls getDocument()`
- c0081 ..> c0185: `existingNeighborhood() calls listCodeArtifacts()`
- c0081 ..> c0185: `existingNeighborhood() calls listDocuments()`
- c0081 ..> c0185: `linkResolutionEntity() calls linkEntityMemory()`
- c0081 ..> c0185: `neighborhoodEntity() calls getEntity()`
- c0081 ..> c0185: `neighborhoodMatches() calls searchEntities()`
- c0081 ..> c0185: `neighborhoodRelationships() calls getRelationships()`
- c0081 ..> c0185: `revisionResources() calls getCodeArtifact()`
- c0081 ..> c0185: `revisionResources() calls getDocument()`
- c0081 ..> c0185: `revisionResources() calls getEntity()`
- c0081 ..> c0185: `revisionResources() calls getFile()`
- c0081 ..> c0185: `updateResolutionReplacement() calls updateMemory()`
- c0081 ..> c0185: `verifyRequestedMerge() calls getEntity()`
- c0081 ..> c0188: `applyConflictResolution() calls get()`
- c0081 ..> c0188: `applySupersession() calls supersede()`
- c0081 ..> c0188: `cancellableClient() calls create()`
- c0081 ..> c0188: `cancellableClient() calls createProject()`
- c0081 ..> c0188: `cancellableClient() calls get()`
- c0081 ..> c0188: `cancellableClient() calls linkProject()`
- c0081 ..> c0188: `cancellableClient() calls listProjects()`
- c0081 ..> c0188: `cancellableClient() calls search()`
- c0081 ..> c0188: `cancellableClient() calls supersede()`
- c0081 ..> c0188: `constructor() calls get()`
- c0081 ..> c0188: `createMemory() calls create()`
- c0081 ..> c0188: `createResolutionReplacement() calls create()`
- c0081 ..> c0188: `decideOverlapBatch() calls get()`
- c0081 ..> c0188: `diagnostics() calls get()`
- c0081 ..> c0188: `equivalentMemory() calls get()`
- c0081 ..> c0188: `executeResolutionLinks() calls get()`
- c0081 ..> c0188: `finishMerge() calls get()`
- c0081 ..> c0188: `linkResolutionEntity() calls getMemoryEntityIds()`
- c0081 ..> c0188: `loadOverlaps() calls search()`
- c0081 ..> c0188: `planLinkReviews() calls get()`
- c0081 ..> c0188: `previousSupersessionCompleted() calls get()`
- c0081 ..> c0188: `read() calls get()`
- c0081 ..> c0188: `readMaintenanceTargets() calls get()`
- c0081 ..> c0188: `resolveDestination() calls listProjects()`
- c0081 ..> c0188: `retireCandidate() calls get()`
- c0081 ..> c0188: `revisionResources() calls get()`
- c0081 ..> c0188: `revisionResources() calls getMemoryEntityIds()`
- c0081 ..> c0188: `skipCandidate() calls get()`
- c0081 ..> c0188: `supersedeCandidate() calls get()`
- c0081 ..> c0188: `supersessionAlreadyApplied() calls get()`
- c0081 ..> c0188: `verifyConflictOrigin() calls get()`
- c0081 ..> c0188: `verifyRequestedMerge() calls get()`
- c0081 ..> c0192: `fieldLimits() calls fieldLimits()`
- c0081 --> c0229: `field knowledgeWriter`
- c0081 ..> c0229: `constructor() constructs KnowledgeWriter`
- c0081 ..> c0229: `writeKnowledge() calls execute()`
- c0081 --> c0233: `field logger`
- c0081 ..> c0235: `checkpointBranch() calls emit()`
- c0081 ..> c0235: `checkpointOutcome() calls emit()`
- c0081 ..> c0235: `createMemory() calls emit()`
- c0081 ..> c0235: `decideOverlap() calls emit()`
- c0081 ..> c0235: `emit() calls emit()`
- c0081 ..> c0235: `enqueue() calls emit()`
- c0081 ..> c0235: `enqueueSnapshot() calls emit()`
- c0081 ..> c0235: `enqueueSnapshot() calls enqueue()`
- c0081 ..> c0235: `fieldLimits() calls emit()`
- c0081 ..> c0235: `loadCandidates() calls emit()`
- c0081 ..> c0235: `processBranchJob() calls emit()`
- c0081 ..> c0235: `recordBranchFailure() calls emit()`
- c0081 ..> c0235: `recordCandidateFailure() calls emit()`
- c0081 ..> c0235: `runBranchWorker() calls emit()`
- c0081 ..> c0235: `saveCorrectableFailure() calls emit()`
- c0081 ..> c0236: `checkpointOutcome() calls correlation()`
- c0081 ..> c0236: `composeMerge() calls correlation()`
- c0081 ..> c0236: `createMemory() calls correlation()`
- c0081 ..> c0236: `decideOverlap() calls correlation()`
- c0081 ..> c0236: `decideOverlapBatch() calls correlation()`
- c0081 ..> c0236: `loadCandidates() calls correlation()`
- c0081 ..> c0236: `planLinkReviews() calls correlation()`
- c0081 ..> c0236: `processBranchJob() calls correlation()`
- c0081 ..> c0236: `recordBranchFailure() calls correlation()`
- c0081 ..> c0236: `recordCandidateFailure() calls correlation()`
- c0081 ..> c0236: `reviewExecutionFailure() calls correlation()`
- c0081 ..> c0236: `saveCorrectableFailure() calls correlation()`
- c0081 ..> c0237: `createMemory() calls replacementMemoryInput()`
- c0081 ..> c0237: `createResolutionReplacement() calls replacementMemoryInput()`
- c0081 ..> c0237: `planConflictReplacement() calls replacementMemoryInput()`
- c0081 ..> c0237: `updateResolutionReplacement() calls replacementMemoryInput()`
- c0081 ..> c0241: `loadCandidates() calls prepareCapture()`
- c0081 ..> c0251: `addConflict() calls sanitizeText()`
- c0081 ..> c0251: `addConflict() calls sanitizeValue()`
- c0081 ..> c0251: `applySupersession() calls errorMessage()`
- c0081 ..> c0251: `candidateUncertainty() calls errorMessage()`
- c0081 ..> c0251: `createMemory() calls errorMessage()`
- c0081 ..> c0251: `createResolutionReplacement() calls errorMessage()`
- c0081 ..> c0251: `decideOverlap() calls sanitizeValue()`
- c0081 ..> c0251: `diagnostics() calls sanitizeText()`
- c0081 ..> c0251: `emit() calls sanitizeValue()`
- c0081 ..> c0251: `existingNeighborhood() calls hasSensitiveData()`
- c0081 ..> c0251: `failConflictResolution() calls errorMessage()`
- c0081 ..> c0251: `loadCandidates() calls sanitizeText()`
- c0081 ..> c0251: `loadOverlaps() calls sanitizeValue()`
- c0081 ..> c0251: `mutate() calls errorMessage()`
- c0081 ..> c0251: `neighborhoodEntity() calls hasSensitiveData()`
- c0081 ..> c0251: `neighborhoodRelationships() calls hasSensitiveData()`
- c0081 ..> c0251: `recordCandidateFailure() calls errorMessage()`
- c0081 ..> c0251: `recordLinkReviewFailure() calls errorMessage()`
- c0081 ..> c0251: `refreshLinkReview() calls errorMessage()`
- c0081 ..> c0251: `rejectConflict() calls sanitizeText()`
- c0081 ..> c0251: `reviewExecutionFailure() calls errorMessage()`
- c0081 ..> c0251: `saveCorrectableFailure() calls errorMessage()`
- c0081 ..> c0251: `skipCandidate() calls sanitizeValue()`
- c0081 --> c0255: `field queue`
- c0081 ..> c0255: `addConflict() calls addConflict()`
- c0081 ..> c0255: `addConflict() calls now()`
- c0081 ..> c0255: `advance() calls advanceWatermark()`
- c0081 ..> c0255: `applyConflictResolution() calls updateConflict()`
- c0081 ..> c0255: `cancellableClient() calls mutate()`
- c0081 ..> c0255: `cancellableKnowledge() calls mutate()`
- c0081 ..> c0255: `checkpointBranch() calls withWorkerLock()`
- c0081 ..> c0255: `checkpointBranches() calls listJobMetadata()`
- c0081 ..> c0255: `checkpointOutcome() calls checkpoint()`
- c0081 ..> c0255: `checkpointOutcome() calls getJob()`
- c0081 ..> c0255: `checkpointPass() calls hasClaimableWork()`
- c0081 ..> c0255: `composeMerge() calls checkpoint()`
- c0081 ..> c0255: `composeMerge() calls complete()`
- c0081 ..> c0255: `constructor() calls complete()`
- c0081 ..> c0255: `createResolutionReplacement() calls updateConflict()`
- c0081 ..> c0255: `decideOverlap() calls checkpoint()`
- c0081 ..> c0255: `decideOverlap() calls complete()`
- c0081 ..> c0255: `decideOverlapBatch() calls checkpoint()`
- c0081 ..> c0255: `decideOverlapBatch() calls complete()`
- c0081 ..> c0255: `diagnostics() calls listJobMetadata()`
- c0081 ..> c0255: `diagnostics() calls pendingConflicts()`
- c0081 ..> c0255: `enqueue() calls enqueueSnapshot()`
- c0081 ..> c0255: `enqueueSnapshot() calls advanceWatermark()`
- c0081 ..> c0255: `executeLinkReviews() calls getJob()`
- c0081 ..> c0255: `executeResolutionLinks() calls updateConflict()`
- c0081 ..> c0255: `failConflictResolution() calls getConflict()`
- c0081 ..> c0255: `failConflictResolution() calls updateConflict()`
- c0081 ..> c0255: `loadCandidates() calls checkpoint()`
- c0081 ..> c0255: `loadCandidates() calls complete()`
- c0081 ..> c0255: `loadCandidates() calls getJob()`
- c0081 ..> c0255: `loadCandidates() calls refreshCaptureHistory()`
- c0081 ..> c0255: `markConflictResolved() calls updateConflict()`
- c0081 ..> c0255: `ownedConflict() calls getConflict()`
- c0081 ..> c0255: `pauseCandidate() calls checkpoint()`
- c0081 ..> c0255: `pauseCandidate() calls getJob()`
- c0081 ..> c0255: `pendingConflicts() calls pendingConflicts()`
- c0081 ..> c0255: `planConflictReplacement() calls complete()`
- c0081 ..> c0255: `planConflictReplacement() calls getJob()`
- c0081 ..> c0255: `planLinkReviews() calls checkpoint()`
- c0081 ..> c0255: `planLinkReviews() calls complete()`
- c0081 ..> c0255: `processBranchJob() calls getJob()`
- c0081 ..> c0255: `processBranchJob() calls now()`
- c0081 ..> c0255: `processBranchJob() calls releaseProgress()`
- c0081 ..> c0255: `processJob() calls checkpoint()`
- c0081 ..> c0255: `processJob() calls complete()`
- c0081 ..> c0255: `processJob() calls getJob()`
- c0081 ..> c0255: `processJob() calls releaseProgress()`
- c0081 ..> c0255: `processPending() calls checkpoint()`
- c0081 ..> c0255: `recordBranchFailure() calls cancel()`
- c0081 ..> c0255: `recordBranchFailure() calls checkpoint()`
- c0081 ..> c0255: `recordBranchFailure() calls getJob()`
- c0081 ..> c0255: `recordBranchFailure() calls now()`
- c0081 ..> c0255: `recordCandidateFailure() calls cancel()`
- c0081 ..> c0255: `recordCandidateFailure() calls checkpoint()`
- c0081 ..> c0255: `recordCandidateFailure() calls getJob()`
- c0081 ..> c0255: `recordEscalation() calls addConflict()`
- c0081 ..> c0255: `recordLinkReviewFailure() calls getJob()`
- c0081 ..> c0255: `recordSupersession() calls checkpoint()`
- c0081 ..> c0255: `recordSupersession() calls updateConflict()`
- c0081 ..> c0255: `rejectConflict() calls updateConflict()`
- c0081 ..> c0255: `resolveConflict() calls getConflict()`
- c0081 ..> c0255: `resolveConflict() calls withWorkerLock()`
- c0081 ..> c0255: `reviewExecutionFailure() calls checkpoint()`
- c0081 ..> c0255: `reviewExecutionFailure() calls complete()`
- c0081 ..> c0255: `runBranchWorker() calls claimNext()`
- c0081 ..> c0255: `saveCorrectableFailure() calls getJob()`
- c0081 ..> c0255: `sourceInspectionTool() calls checkpoint()`
- c0081 ..> c0255: `updateResolutionReplacement() calls updateConflict()`
- c0081 ..> c0255: `verifyConflictOrigin() calls getJob()`
- c0081 ..> c0255: `watermark() calls getWatermark()`
- c0081 ..> c0259: `type in addConflict`
- c0081 ..> c0259: `type in applyConflictResolution`
- c0081 ..> c0259: `type in createResolutionReplacement`
- c0081 ..> c0259: `type in executeResolutionLinks`
- c0081 ..> c0259: `type in linkResolutionEntity`
- c0081 ..> c0259: `type in ownedConflict`
- c0081 ..> c0259: `type in planConflictReplacement`
- c0081 ..> c0259: `type in rejectConflict`
- c0081 ..> c0259: `type in resolutionTarget`
- c0081 ..> c0259: `type in selectResolutionEvidence`
- c0081 ..> c0259: `type in updateResolutionReplacement`
- c0081 ..> c0259: `type in validateResolutionEvidence`
- c0081 ..> c0259: `type in verifyConflictOrigin`
- c0081 --> c0263: `field identity`
- c0081 ..> c0264: `type in addConflict`
- c0081 ..> c0264: `type in applyDecision`
- c0081 ..> c0264: `type in applySupersession`
- c0081 ..> c0264: `type in checkpointOutcome`
- c0081 ..> c0264: `type in composeMerge`
- c0081 ..> c0264: `type in correctCandidateFailures`
- c0081 ..> c0264: `type in correlation`
- c0081 ..> c0264: `type in createMemory`
- c0081 ..> c0264: `type in decideOverlap`
- c0081 ..> c0264: `type in decideOverlapBatch`
- c0081 ..> c0264: `type in ensureModelCallAllowed`
- c0081 ..> c0264: `type in equivalentMemory`
- c0081 ..> c0264: `type in evidenceReadTool`
- c0081 ..> c0264: `type in executeLinkReview`
- c0081 ..> c0264: `type in executeLinkReviews`
- c0081 ..> c0264: `type in existingNeighborhood`
- c0081 ..> c0264: `type in finishMerge`
- c0081 ..> c0264: `type in finishReviewedSupersession`
- c0081 ..> c0264: `type in finishSupersession`
- c0081 ..> c0264: `type in loadCandidates`
- c0081 ..> c0264: `type in loadOverlaps`
- c0081 ..> c0264: `type in mergeCandidate`
- c0081 ..> c0264: `type in migrateLegacyLinkReview`
- c0081 ..> c0264: `type in neighborhoodEntities`
- c0081 ..> c0264: `type in neighborhoodEntity`
- c0081 ..> c0264: `type in neighborhoodMatches`
- c0081 ..> c0264: `type in neighborhoodRelationships`
- c0081 ..> c0264: `type in pauseCandidate`
- c0081 ..> c0264: `type in planLinkReviews`
- c0081 ..> c0264: `type in preflightRetirement`
- c0081 ..> c0264: `type in prepareDestination`
- c0081 ..> c0264: `type in prepareLinkReviews`
- c0081 ..> c0264: `type in prepareOverlapBatch`
- c0081 ..> c0264: `type in previousSupersessionCompleted`
- c0081 ..> c0264: `type in processBranchJob`
- c0081 ..> c0264: `type in processCandidate`
- c0081 ..> c0264: `type in processCandidates`
- c0081 ..> c0264: `type in processJob`
- c0081 ..> c0264: `type in processKnowledgeCheckpoint`
- c0081 ..> c0264: `type in processOrderedCandidates`
- c0081 ..> c0264: `type in processReplacementCheckpoint`
- c0081 ..> c0264: `type in readMaintenanceTargets`
- c0081 ..> c0264: `type in recordBranchFailure`
- c0081 ..> c0264: `type in recordCandidateFailure`
- c0081 ..> c0264: `type in recordEscalation`
- c0081 ..> c0264: `type in recordLinkReviewFailure`
- c0081 ..> c0264: `type in refreshLinkReview`
- c0081 ..> c0264: `type in retireCandidate`
- c0081 ..> c0264: `type in reviewExecutionFailure`
- c0081 ..> c0264: `type in reviewLinks`
- c0081 ..> c0264: `type in saveCorrectableFailure`
- c0081 ..> c0264: `type in skipCandidate`
- c0081 ..> c0264: `type in sourceInspectionTool`
- c0081 ..> c0264: `type in supersedeCandidate`
- c0081 ..> c0264: `type in supersessionAlreadyApplied`
- c0081 ..> c0264: `type in verifyRequestedMerge`
- c0081 ..> c0264: `type in writeKnowledge`
- c0081 ..> c0271: `type in recordSupersession`
- c0081 ..> c0284: `composeMerge() calls trim()`
- c0081 ..> c0284: `neighborhoodMatches() calls trim()`
- c0081 ..> c0284: `retireCandidate() calls trim()`
- c0081 ..> c0293: `decideOverlap() calls captureConversation()`
- c0081 ..> c0293: `decideOverlapBatch() calls captureConversation()`
- c0081 ..> c0293: `loadCandidates() calls captureConversation()`
- c0081 ..> c0293: `planConflictReplacement() calls captureConversation()`
- c0081 ..> c0293: `planConflictReplacement() calls sanitizeCaptureConversation()`
- c0081 ..> c0297: `sourceInspectionTool() calls inspect()`
- c0081 ..> c0297: `sourceInspectionTool() constructs SourceInspector`
- c0082 --> c0056: `field onActivity`
- c0082 --> c0104: `field getMode`
- c0082 --> c0120: `field client`
- c0082 --> c0128: `field model`
- c0082 --> c0233: `field logger`
- c0082 --> c0255: `field queue`
- c0083 --|> c0075: `inherits`
- c0084 --> c0118: `field selectedAdditionalEntries`
- c0085 --> c0060: `field candidate`
- c0085 --> c0125: `field oldMemory`
- c0085 --> c0264: `field fakeJob`
- c0087 --|> c0039: `inherits`
- c0087 ..> c0060: `type in constructor`
- c0088 --> c0118: `field additionalEntries`
- c0089 ..> c0021: `overlapSearchQuery() calls text()`
- c0089 ..> c0041: `overlapCandidate() calls withContentLength()`
- c0089 ..> c0053: `type in parseCandidates`
- c0089 ..> c0054: `type in eligibleCandidate`
- c0089 ..> c0054: `type in invalidCandidate`
- c0089 ..> c0054: `type in validCandidate`
- c0089 ..> c0060: `type in captureKnowledgePlan`
- c0089 ..> c0060: `type in captureProvenance`
- c0089 ..> c0060: `type in citedEntryIds`
- c0089 ..> c0060: `type in eligibleCandidate`
- c0089 ..> c0060: `type in hasCandidateResources`
- c0089 ..> c0060: `type in memoryInput`
- c0089 ..> c0060: `type in overlapCandidate`
- c0089 ..> c0060: `type in overlapSearchQuery`
- c0089 ..> c0060: `type in sharedSourceEvidence`
- c0089 ..> c0060: `type in sourceEvidence`
- c0089 ..> c0060: `type in stripMaintenanceEnvelope`
- c0089 ..> c0064: `type in applyEnrichmentDecision`
- c0089 ..> c0064: `type in applyEquivalentCandidate`
- c0089 ..> c0064: `type in citedEntryIds`
- c0089 ..> c0064: `type in decisionConflictIds`
- c0089 ..> c0064: `type in firstConflictId`
- c0089 ..> c0064: `type in parseDecision`
- c0089 ..> c0064: `type in reusableMergeComposition`
- c0089 ..> c0072: `type in reusableMergeComposition`
- c0089 ..> c0084: `type in conflictResolutionEvidence`
- c0089 ..> c0086: `applyEnrichmentDecision() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `applyEquivalentCandidate() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `captureResource() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `decisionEvidenceIds() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `decisionMemoryId() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `decisionMemoryIds() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `decisionPartial() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `decisionTargetMemoryId() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `decisionText() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `parseCandidates() constructs InvalidCaptureOutput`
- c0089 ..> c0086: `parseDecision() constructs InvalidCaptureOutput`
- c0089 ..> c0089: `appendSubmissionRejection() calls boundedSubmissionRejections()`
- c0089 ..> c0089: `captureEvidenceError() calls record()`
- c0089 ..> c0089: `captureEvidenceError() calls stringValue()`
- c0089 ..> c0089: `captureKnowledgePlan() calls captureProvenance()`
- c0089 ..> c0089: `captureKnowledgePlan() calls resourceInput()`
- c0089 ..> c0089: `captureResource() calls record()`
- c0089 ..> c0089: `captureWorkMetadata() calls eligibleEvidenceFor()`
- c0089 ..> c0089: `citedImageConversation() calls containsImageBlock()`
- c0089 ..> c0089: `citedImageConversation() calls record()`
- c0089 ..> c0089: `correctionOutcomeForModel() calls plannedMemoryIds()`
- c0089 ..> c0089: `correctionOutcomeForModel() calls record()`
- c0089 ..> c0089: `correctionOutcomeForModel() calls stripCreationInput()`
- c0089 ..> c0089: `correctionOutcomeForModel() calls unselectedOverlaps()`
- c0089 ..> c0089: `currentProjectId() calls projectId()`
- c0089 ..> c0089: `decisionMemoryId() calls projectId()`
- c0089 ..> c0089: `decisionMemoryIds() calls projectId()`
- c0089 ..> c0089: `decisionTargetMemoryId() calls projectId()`
- c0089 ..> c0089: `eligibleCandidate() calls captureEvidenceError()`
- c0089 ..> c0089: `eligibleCandidate() calls captureResource()`
- c0089 ..> c0089: `eligibleCandidate() calls invalidCandidate()`
- c0089 ..> c0089: `eligibleCandidate() calls missingMemoryFields()`
- c0089 ..> c0089: `eligibleCandidate() calls record()`
- c0089 ..> c0089: `eligibleCandidate() calls stringValue()`
- c0089 ..> c0089: `eligibleCandidate() calls validCandidate()`
- c0089 ..> c0089: `isFinalOutcome() calls record()`
- c0089 ..> c0089: `memoryInput() calls captureProvenance()`
- c0089 ..> c0089: `parseCandidates() calls eligibleCandidate()`
- c0089 ..> c0089: `parseCandidates() calls record()`
- c0089 ..> c0089: `parseCandidates() calls stringValue()`
- c0089 ..> c0089: `parseDecision() calls applyEnrichmentDecision()`
- c0089 ..> c0089: `parseDecision() calls applyEquivalentCandidate()`
- c0089 ..> c0089: `parseDecision() calls decisionEvidenceIds()`
- c0089 ..> c0089: `parseDecision() calls decisionMemoryId()`
- c0089 ..> c0089: `parseDecision() calls decisionMemoryIds()`
- c0089 ..> c0089: `parseDecision() calls decisionPartial()`
- c0089 ..> c0089: `parseDecision() calls decisionTargetMemoryId()`
- c0089 ..> c0089: `parseDecision() calls decisionText()`
- c0089 ..> c0089: `parseDecision() calls record()`
- c0089 ..> c0089: `plannedMemoryIds() calls projectId()`
- c0089 ..> c0089: `plannedMemoryIds() calls record()`
- c0089 ..> c0089: `resourceInput() calls record()`
- c0089 ..> c0089: `reusableMergeComposition() calls decisionConflictIds()`
- c0089 ..> c0089: `sharedSourceEvidence() calls sourceEvidence()`
- c0089 ..> c0089: `slimExecutionResult() calls record()`
- c0089 ..> c0089: `slimExecutionResult() calls stripCreationInput()`
- c0089 ..> c0089: `snapshotForPersistence() calls clone()`
- c0089 ..> c0089: `trustedAdditionalEntries() calls record()`
- c0089 ..> c0089: `trustedAdditionalEntries() calls stringValue()`
- c0089 ..> c0089: `unselectedOverlaps() calls projectId()`
- c0089 ..> c0089: `unselectedOverlaps() calls record()`
- c0089 ..> c0105: `type in captureCandidateSubmission`
- c0089 ..> c0105: `type in captureEvidenceError`
- c0089 ..> c0105: `type in captureWorkMetadata`
- c0089 ..> c0105: `type in citedImageConversation`
- c0089 ..> c0105: `type in eligibleCandidate`
- c0089 ..> c0105: `type in eligibleEvidenceFor`
- c0089 ..> c0105: `type in evidenceForIds`
- c0089 ..> c0105: `type in parseCandidates`
- c0089 ..> c0105: `type in sharedSourceEvidence`
- c0089 ..> c0105: `type in snapshotForPersistence`
- c0089 ..> c0105: `type in sourceEvidence`
- c0089 ..> c0118: `type in evidenceForIds`
- c0089 ..> c0118: `type in sharedSourceEvidence`
- c0089 ..> c0118: `type in sourceEvidence`
- c0089 ..> c0118: `type in trustedAdditionalEntries`
- c0089 ..> c0125: `type in captureKnowledgePlan`
- c0089 ..> c0127: `type in memoryInput`
- c0089 ..> c0135: `type in captureCandidateSubmission`
- c0089 ..> c0143: `type in captureKnowledgePlan`
- c0089 ..> c0143: `type in captureProvenance`
- c0089 ..> c0143: `type in currentProjectId`
- c0089 ..> c0143: `type in memoryInput`
- c0089 ..> c0188: `captureEvidenceError() calls get()`
- c0089 ..> c0188: `evidenceForIds() calls get()`
- c0089 ..> c0188: `sourceEvidence() calls get()`
- c0089 ..> c0225: `type in captureKnowledgePlan`
- c0089 ..> c0251: `boundedSubmissionRejections() calls sanitizeText()`
- c0089 ..> c0251: `captureEvidenceError() calls isMemoryOperation()`
- c0089 ..> c0251: `captureEvidenceError() calls sanitizeText()`
- c0089 ..> c0251: `eligibleEvidenceFor() calls isMemoryOperation()`
- c0089 ..> c0251: `scrubError() calls errorMessage()`
- c0089 ..> c0251: `scrubError() calls sanitizeText()`
- c0089 ..> c0251: `strings() calls sanitizeText()`
- c0089 ..> c0251: `trustedAdditionalEntries() calls hasSensitiveData()`
- c0089 ..> c0251: `trustedAdditionalEntries() calls isMemoryOperation()`
- c0089 ..> c0251: `trustedAdditionalEntries() calls sanitizeText()`
- c0089 ..> c0284: `applyEnrichmentDecision() calls trim()`
- c0089 ..> c0284: `applyEquivalentCandidate() calls trim()`
- c0089 ..> c0284: `decisionEvidenceIds() calls trim()`
- c0089 ..> c0284: `eligibleCandidate() calls trim()`
- c0089 ..> c0284: `parseDecision() calls trim()`
- c0089 ..> c0284: `stringValue() calls trim()`
- c0089 ..> c0284: `strings() calls trim()`
- c0089 ..> c0293: `citedImageConversation() calls captureConversation()`
- c0089 ..> c0293: `snapshotForPersistence() calls sanitizeCaptureSnapshot()`
- c0089 ..> c0297: `errorMessage() calls inspect()`
- c0091 --> c0092: `field instance`
- c0091 --> c0095: `field model`
- c0091 --> c0099: `field prompts`
- c0091 --> c0100: `field scopeSource`
- c0091 --> c0101: `field verbosity`
- c0091 --> c0104: `field captureMode`
- c0091 --> c0140: `field scope`
- c0091 --> c0234: `field logging`
- c0102 ..> c0018: `writeJson() calls open()`
- c0102 ..> c0018: `writeJson() calls sync()`
- c0102 ..> c0081: `resolveLogDirectory() calls resolve()`
- c0102 ..> c0091: `type in loadForgetfulConfig`
- c0102 ..> c0093: `type in readJson`
- c0102 ..> c0093: `type in resolveScope`
- c0102 ..> c0094: `type in loadForgetfulConfig`
- c0102 ..> c0095: `type in modelToString`
- c0102 ..> c0095: `type in parseModel`
- c0102 ..> c0097: `type in resolveVerbosity`
- c0102 ..> c0097: `type in updateUserSettings`
- c0102 ..> c0099: `type in mergePrompts`
- c0102 ..> c0099: `type in readPromptDirectory`
- c0102 ..> c0100: `type in resolveScope`
- c0102 ..> c0101: `type in isVerbosity`
- c0102 ..> c0101: `type in resolveVerbosity`
- c0102 ..> c0102: `loadForgetfulConfig() calls asBoolean()`
- c0102 ..> c0102: `loadForgetfulConfig() calls asPositiveInteger()`
- c0102 ..> c0102: `loadForgetfulConfig() calls asString()`
- c0102 ..> c0102: `loadForgetfulConfig() calls defaultAgentDir()`
- c0102 ..> c0102: `loadForgetfulConfig() calls isFileLogLevel()`
- c0102 ..> c0102: `loadForgetfulConfig() calls isRecord()`
- c0102 ..> c0102: `loadForgetfulConfig() calls mergePrompts()`
- c0102 ..> c0102: `loadForgetfulConfig() calls parseModel()`
- c0102 ..> c0102: `loadForgetfulConfig() calls projectSettingsPath()`
- c0102 ..> c0102: `loadForgetfulConfig() calls readJson()`
- c0102 ..> c0102: `loadForgetfulConfig() calls readPromptDirectory()`
- c0102 ..> c0102: `loadForgetfulConfig() calls resolveCaptureMode()`
- c0102 ..> c0102: `loadForgetfulConfig() calls resolveContextLimit()`
- c0102 ..> c0102: `loadForgetfulConfig() calls resolveLogDirectory()`
- c0102 ..> c0102: `loadForgetfulConfig() calls resolveRecallConcurrency()`
- c0102 ..> c0102: `loadForgetfulConfig() calls resolveScope()`
- c0102 ..> c0102: `loadForgetfulConfig() calls resolveVerbosity()`
- c0102 ..> c0102: `loadForgetfulConfig() calls userSettingsPath()`
- c0102 ..> c0102: `parseModel() calls isRecord()`
- c0102 ..> c0102: `readPlanningPanel() calls isRecord()`
- c0102 ..> c0102: `readPlanningPanel() calls readJson()`
- c0102 ..> c0102: `resolveRecallConcurrency() calls isRecallConcurrency()`
- c0102 ..> c0102: `resolveScope() calls isRecord()`
- c0102 ..> c0102: `resolveVerbosity() calls isVerbosity()`
- c0102 ..> c0102: `updateForgetfulConnection() calls isRecord()`
- c0102 ..> c0102: `updateForgetfulConnection() calls readJson()`
- c0102 ..> c0102: `updateForgetfulConnection() calls writeJson()`
- c0102 ..> c0102: `updateUserSettings() calls isRecord()`
- c0102 ..> c0102: `updateUserSettings() calls readJson()`
- c0102 ..> c0102: `updateUserSettings() calls writeJson()`
- c0102 ..> c0102: `userSettingsPath() calls defaultAgentDir()`
- c0102 ..> c0102: `writeProjectScope() calls projectSettingsPath()`
- c0102 ..> c0102: `writeProjectScope() calls writeJson()`
- c0102 ..> c0104: `type in resolveCaptureMode`
- c0102 ..> c0140: `type in resolveScope`
- c0102 ..> c0140: `type in writeProjectScope`
- c0102 ..> c0215: `readJson() calls readFile()`
- c0102 ..> c0215: `readPromptDirectory() calls readFile()`
- c0102 ..> c0234: `type in isFileLogLevel`
- c0102 ..> c0235: `writeJson() calls close()`
- c0102 ..> c0284: `asString() calls trim()`
- c0102 ..> c0284: `parseModel() calls trim()`
- c0102 ..> c0284: `readPromptDirectory() calls trim()`
- c0102 ..> c0284: `resolveLogDirectory() calls trim()`
- c0105 --> c0103: `field historySummary`
- c0105 --> c0104: `field mode`
- c0105 --> c0118: `field entries`
- c0105 --> c0140: `field scope`
- c0105 --> c0143: `field context`
- c0106 --|> c0107: `inherits`
- c0107 --|> c0139: `inherits`
- c0110 --|> c0111: `inherits`
- c0111 --|> c0139: `inherits`
- c0113 --|> c0114: `inherits`
- c0114 --> c0117: `field entity_type`
- c0114 --|> c0139: `inherits`
- c0115 --|> c0116: `inherits`
- c0116 --|> c0139: `inherits`
- c0120 ..> c0122: `type in fieldLimits`
- c0120 --> c0123: `field knowledge`
- c0120 ..> c0125: `type in get`
- c0120 ..> c0125: `type in search`
- c0120 ..> c0126: `type in create`
- c0120 ..> c0127: `type in create`
- c0120 ..> c0129: `type in queryMemory`
- c0120 ..> c0137: `type in createProject`
- c0120 ..> c0137: `type in linkProject`
- c0120 ..> c0137: `type in listProjects`
- c0120 ..> c0138: `type in createProject`
- c0120 ..> c0141: `type in queryMemory`
- c0120 ..> c0141: `type in search`
- c0123 ..> c0106: `type in createCodeArtifact`
- c0123 ..> c0106: `type in getCodeArtifact`
- c0123 ..> c0106: `type in updateCodeArtifact`
- c0123 ..> c0107: `type in createCodeArtifact`
- c0123 ..> c0107: `type in updateCodeArtifact`
- c0123 ..> c0108: `type in listCodeArtifacts`
- c0123 ..> c0110: `type in createDocument`
- c0123 ..> c0110: `type in getDocument`
- c0123 ..> c0110: `type in updateDocument`
- c0123 ..> c0111: `type in createDocument`
- c0123 ..> c0111: `type in updateDocument`
- c0123 ..> c0112: `type in listDocuments`
- c0123 ..> c0113: `type in createEntity`
- c0123 ..> c0113: `type in getEntity`
- c0123 ..> c0113: `type in searchEntities`
- c0123 ..> c0113: `type in updateEntity`
- c0123 ..> c0114: `type in createEntity`
- c0123 ..> c0114: `type in updateEntity`
- c0123 ..> c0115: `type in createRelationship`
- c0123 ..> c0115: `type in getRelationships`
- c0123 ..> c0116: `type in createRelationship`
- c0123 ..> c0119: `type in listFiles`
- c0123 ..> c0125: `type in updateMemory`
- c0123 ..> c0127: `type in updateMemory`
- c0123 ..> c0142: `type in getFile`
- c0124 --> c0125: `field memory`
- c0125 --|> c0127: `inherits`
- c0128 ..> c0133: `type in complete`
- c0128 ..> c0133: `type in prepareCapture`
- c0129 --> c0124: `field linked_memories`
- c0129 --> c0125: `field primary_memories`
- c0133 --> c0109: `field onConversationCompacted`
- c0133 --> c0132: `field readTools`
- c0133 --> c0135: `field submission`
- c0142 --|> c0119: `inherits`
- c0143 --> c0137: `field project`
- c0144 ..> c0144: `rejectedHttpError() calls rejectedHttpStatus()`
- c0145 --|> c0156: `inherits`
- c0151 --|> c0152: `inherits`
- c0152 --> c0147: `field status`
- c0154 --> c0150: `field criteria`
- c0154 --|> c0155: `inherits`
- c0155 --> c0158: `field priority`
- c0155 --> c0160: `field state`
- c0156 --|> c0155: `inherits`
- c0157 --> c0145: `field done`
- c0157 --> c0145: `field next`
- c0157 --> c0145: `field now`
- c0161 ..> c0145: `type in groupedTaskOrder`
- c0161 ..> c0146: `type in sortPlans`
- c0161 ..> c0149: `type in taskCounts`
- c0161 ..> c0152: `type in sortPlans`
- c0161 ..> c0153: `type in mappedProject`
- c0161 ..> c0156: `type in activeTasks`
- c0161 ..> c0156: `type in countSegments`
- c0161 ..> c0156: `type in groupTasks`
- c0161 ..> c0156: `type in groupedTaskOrder`
- c0161 ..> c0156: `type in taskCounts`
- c0161 ..> c0156: `type in taskSegments`
- c0161 ..> c0157: `type in groupTasks`
- c0161 ..> c0159: `type in countSegments`
- c0161 ..> c0159: `type in scaleSegmentCounts`
- c0161 ..> c0159: `type in taskSegments`
- c0161 ..> c0161: `displayClaim() calls isUuidClaim()`
- c0161 ..> c0161: `groupedTaskOrder() calls groupTasks()`
- c0161 ..> c0161: `taskSegments() calls countSegments()`
- c0161 ..> c0161: `taskSegments() calls scaleSegmentCounts()`
- c0161 ..> c0284: `displayClaim() calls trim()`
- c0161 ..> c0284: `isUuidClaim() calls trim()`
- c0161 ..> c0284: `shortExternalRef() calls trim()`
- c0165 --> c0162: `field outcome`
- c0165 --> c0166: `field state`
- c0167 ..> c0061: `type in checkpoint`
- c0167 ..> c0062: `type in checkpoint`
- c0167 ..> c0105: `type in enqueue`
- c0167 ..> c0118: `type in resolveConflict`
- c0170 --> c0137: `field projects`
- c0170 --|> c0143: `inherits`
- c0171 --> c0091: `field createCapture`
- c0171 --> c0091: `field createRecall`
- c0171 --> c0120: `field client`
- c0171 --> c0120: `field createCapture`
- c0171 --> c0120: `field createClient`
- c0171 --> c0120: `field createRecall`
- c0171 --> c0167: `field capture`
- c0171 --> c0167: `field createCapture`
- c0171 --> c0170: `field resolveWorkContext`
- c0171 --> c0179: `field createRecall`
- c0171 --> c0179: `field recall`
- c0171 --> c0247: `field createCapture`
- c0171 --> c0247: `field createRecall`
- c0172 --> c0094: `field config`
- c0172 --> c0171: `field dependencies`
- c0172 --> c0174: `field policies`
- c0175 --> c0091: `field config`
- c0175 --> c0120: `field client`
- c0175 --> c0170: `field context`
- c0175 --> c0179: `field recall`
- c0175 --> c0235: `field logger`
- c0175 --> c0247: `field model`
- c0176 --> c0140: `field scope`
- c0178 --> c0180: `field runtime`
- c0178 --> c0278: `field promise`
- c0178 --> c0278: `field result`
- c0179 ..> c0118: `type in recall`
- c0179 ..> c0275: `type in deeper`
- c0179 ..> c0277: `type in recall`
- c0179 ..> c0278: `type in deeper`
- c0179 ..> c0278: `type in recall`
- c0180 --> c0004: `field activity`
- c0180 --> c0036: `field planning`
- c0180 --> c0059: `field captureDeferrals`
- c0180 --> c0062: `field recoveryResult`
- c0180 --> c0091: `field config`
- c0180 --> c0120: `field client`
- c0180 --> c0166: `field pendingCaptureJobs`
- c0180 --> c0167: `field capture`
- c0180 --> c0170: `field context`
- c0180 --> c0176: `field lastRecall`
- c0180 --> c0179: `field recall`
- c0180 --> c0235: `field logger`
- c0180 --> c0247: `field model`
- c0180 --> c0255: `field queue`
- c0182 --> c0163: `field automaticRecalls`
- c0182 --> c0173: `field pendingQueuedRecall`
- c0182 --> c0178: `field recallJobs`
- c0182 --> c0180: `field loading`
- c0182 --> c0180: `field runtime`
- c0183 ..> c0004: `collectCaptureFeedback() calls set()`
- c0183 ..> c0004: `diagnosticCandidateDetail() calls set()`
- c0183 ..> c0004: `pickMemoryModel() calls refresh()`
- c0183 ..> c0018: `createForgetfulExtension() calls setPromptActive()`
- c0183 ..> c0062: `type in captureProcessedJobIds`
- c0183 ..> c0062: `type in readCaptureOutcome`
- c0183 ..> c0081: `log() calls emit()`
- c0183 ..> c0081: `logFailure() calls emit()`
- c0183 ..> c0081: `readCaptureOutcome() calls diagnostics()`
- c0183 ..> c0081: `recordRecallActivity() calls emit()`
- c0183 ..> c0081: `textMessage() calls now()`
- c0183 ..> c0091: `type in log`
- c0183 ..> c0091: `type in logFailure`
- c0183 ..> c0091: `type in makeInstanceId`
- c0183 ..> c0091: `type in policyText`
- c0183 ..> c0091: `type in promptSetupEndpoint`
- c0183 ..> c0095: `type in parseSelection`
- c0183 ..> c0101: `type in log`
- c0183 ..> c0118: `type in recallContextEntries`
- c0183 ..> c0162: `type in automaticCaptureJobOutcome`
- c0183 ..> c0162: `type in readCaptureOutcome`
- c0183 ..> c0162: `type in recordCaptureRetry`
- c0183 ..> c0164: `type in boundedWait`
- c0183 ..> c0165: `type in automaticCaptureFeedback`
- c0183 ..> c0165: `type in collectCaptureFeedback`
- c0183 ..> c0165: `type in recordCaptureRetry`
- c0183 ..> c0167: `type in readCaptureOutcome`
- c0183 ..> c0169: `type in collectDiagnosticParts`
- c0183 ..> c0170: `type in defaultWorkContext`
- c0183 ..> c0170: `type in discoverWorkContext`
- c0183 ..> c0170: `type in snapshotWorkContext`
- c0183 ..> c0172: `type in createForgetfulExtension`
- c0183 ..> c0174: `type in policyText`
- c0183 ..> c0176: `type in recallActivitySummary`
- c0183 ..> c0180: `type in conflictBelongsToActiveBranch`
- c0183 ..> c0180: `type in readCaptureOutcome`
- c0183 ..> c0180: `type in recordRecallActivity`
- c0183 ..> c0181: `type in promptSetupAuthentication`
- c0183 ..> c0183: `automaticCaptureFeedback() calls captureCount()`
- c0183 ..> c0183: `automaticCaptureFeedback() calls captureFeedbackParts()`
- c0183 ..> c0183: `automaticCaptureFeedback() calls collectCaptureFeedback()`
- c0183 ..> c0183: `automaticCaptureJobOutcome() calls boundedErrorDiagnostic()`
- c0183 ..> c0183: `automaticCaptureJobOutcome() calls captureFeedbackReason()`
- c0183 ..> c0183: `automaticRecallTerminalText() calls usefulRecallText()`
- c0183 ..> c0183: `canonicalRepository() calls qualifiedRepository()`
- c0183 ..> c0183: `captureFailurePart() calls captureCount()`
- c0183 ..> c0183: `captureFeedbackParts() calls captureCount()`
- c0183 ..> c0183: `captureFeedbackParts() calls captureFailurePart()`
- c0183 ..> c0183: `captureFeedbackParts() calls skippedReasonBreakdown()`
- c0183 ..> c0183: `collectCaptureFeedback() calls recordCaptureRetry()`
- c0183 ..> c0183: `collectDiagnosticParts() calls diagnosticCandidateDetail()`
- c0183 ..> c0183: `createForgetfulExtension() calls logFailure()`
- c0183 ..> c0183: `createForgetfulExtension() calls notify()`
- c0183 ..> c0183: `createForgetfulExtension() calls sessionKey()`
- c0183 ..> c0183: `diagnosticCandidateDetail() calls diagnosticSourceIds()`
- c0183 ..> c0183: `diagnosticSummary() calls collectDiagnosticParts()`
- c0183 ..> c0183: `discoverWorkContext() calls canonicalRepository()`
- c0183 ..> c0183: `discoverWorkContext() calls defaultWorkContext()`
- c0183 ..> c0183: `latestBranchUserEntry() calls messageContentText()`
- c0183 ..> c0183: `latestContextUserPrompt() calls messageContentText()`
- c0183 ..> c0183: `log() calls notify()`
- c0183 ..> c0183: `logFailure() calls boundedErrorDiagnostic()`
- c0183 ..> c0183: `logFailure() calls log()`
- c0183 ..> c0183: `pickMemoryModel() calls parseSelection()`
- c0183 ..> c0183: `promptSetupAuthentication() calls notify()`
- c0183 ..> c0183: `promptSetupEndpoint() calls notify()`
- c0183 ..> c0183: `promptSetupEndpoint() calls setupEndpointSuggestion()`
- c0183 ..> c0183: `readCaptureOutcome() calls automaticCaptureJobOutcome()`
- c0183 ..> c0183: `recallContextEntries() calls messageContentText()`
- c0183 ..> c0183: `recordRecallActivity() calls log()`
- c0183 ..> c0183: `recordRecallActivity() calls recallActivitySummary()`
- c0183 ..> c0183: `savedRecallResultText() calls usefulRecallText()`
- c0183 ..> c0184: `createForgetfulExtension() calls registerForegroundTool()`
- c0183 ..> c0188: `collectCaptureFeedback() calls get()`
- c0183 ..> c0188: `diagnosticCandidateDetail() calls get()`
- c0183 ..> c0188: `log() calls get()`
- c0183 ..> c0188: `logFailure() calls get()`
- c0183 ..> c0250: `pickMemoryModel() calls availableMemoryModels()`
- c0183 ..> c0250: `pickMemoryModel() calls modelLabel()`
- c0183 ..> c0250: `pickMemoryModel() calls modelSelectionFromModel()`
- c0183 ..> c0251: `automaticCaptureJobOutcome() calls sanitizeText()`
- c0183 ..> c0251: `automaticRecallTerminalText() calls sanitizeText()`
- c0183 ..> c0251: `boundedErrorDiagnostic() calls sanitizeText()`
- c0183 ..> c0251: `captureFeedbackReason() calls sanitizeText()`
- c0183 ..> c0251: `captureJobId() calls sanitizeText()`
- c0183 ..> c0251: `captureProcessedJobIds() calls sanitizeText()`
- c0183 ..> c0251: `diagnosticCandidateDetail() calls sanitizeText()`
- c0183 ..> c0251: `diagnosticSourceIds() calls sanitizeText()`
- c0183 ..> c0251: `log() calls sanitizeText()`
- c0183 ..> c0251: `recallActivitySummary() calls sanitizeText()`
- c0183 ..> c0251: `recallContextEntries() calls sanitizeText()`
- c0183 ..> c0251: `recordRecallActivity() calls sanitizeText()`
- c0183 ..> c0251: `usefulRecallText() calls sanitizeText()`
- c0183 ..> c0278: `type in automaticRecallResultStatus`
- c0183 ..> c0278: `type in automaticRecallTerminalText`
- c0183 ..> c0278: `type in recordRecallActivity`
- c0183 ..> c0278: `type in savedRecallResultText`
- c0183 ..> c0278: `type in usefulRecallText`
- c0183 ..> c0284: `canonicalRepository() calls trim()`
- c0183 ..> c0284: `captureFeedbackReason() calls trim()`
- c0183 ..> c0284: `createForgetfulExtension() calls trim()`
- c0183 ..> c0284: `promptSetupAuthentication() calls trim()`
- c0183 ..> c0284: `promptSetupEndpoint() calls trim()`
- c0183 ..> c0284: `recallContextEntries() calls trim()`
- c0183 ..> c0284: `setupEndpointSuggestion() calls trim()`
- c0183 ..> c0284: `usefulRecallText() calls trim()`
- c0183 ..> c0285: `qualifiedRepository() calls repositoryName()`
- c0185 ..> c0106: `type in createCodeArtifact`
- c0185 ..> c0106: `type in getCodeArtifact`
- c0185 ..> c0107: `type in createCodeArtifact`
- c0185 ..> c0107: `type in updateCodeArtifact`
- c0185 ..> c0108: `type in listCodeArtifacts`
- c0185 ..> c0110: `type in createDocument`
- c0185 ..> c0110: `type in getDocument`
- c0185 ..> c0111: `type in createDocument`
- c0185 ..> c0111: `type in updateDocument`
- c0185 ..> c0112: `type in listDocuments`
- c0185 ..> c0113: `type in createEntity`
- c0185 ..> c0113: `type in getEntity`
- c0185 ..> c0113: `type in searchEntities`
- c0185 ..> c0114: `type in createEntity`
- c0185 ..> c0114: `type in updateEntity`
- c0185 ..> c0115: `type in getRelationships`
- c0185 ..> c0116: `type in createRelationship`
- c0185 ..> c0119: `type in listFiles`
- c0185 ..|> c0123: `implements`
- c0185 --> c0125: `field parseMemory`
- c0185 ..> c0125: `type in constructor`
- c0185 ..> c0127: `type in updateMemory`
- c0185 ..> c0142: `type in getFile`
- c0185 --> c0186: `field request`
- c0185 ..> c0186: `type in constructor`
- c0185 ..> c0187: `createCodeArtifact() calls artifact()`
- c0185 ..> c0187: `createDocument() calls document()`
- c0185 ..> c0187: `createEntity() calls entity()`
- c0185 ..> c0187: `createRelationship() calls relationship()`
- c0185 ..> c0187: `createRelationship() calls requestSegment()`
- c0185 ..> c0187: `getCodeArtifact() calls artifact()`
- c0185 ..> c0187: `getCodeArtifact() calls requestSegment()`
- c0185 ..> c0187: `getDocument() calls document()`
- c0185 ..> c0187: `getDocument() calls requestSegment()`
- c0185 ..> c0187: `getEntity() calls entity()`
- c0185 ..> c0187: `getEntity() calls requestSegment()`
- c0185 ..> c0187: `getEntityMemories() calls id()`
- c0185 ..> c0187: `getEntityMemories() calls object()`
- c0185 ..> c0187: `getEntityMemories() calls records()`
- c0185 ..> c0187: `getEntityMemories() calls requestSegment()`
- c0185 ..> c0187: `getEntityMemories() calls text()`
- c0185 ..> c0187: `getFile() calls fileSummary()`
- c0185 ..> c0187: `getFile() calls object()`
- c0185 ..> c0187: `getFile() calls requestSegment()`
- c0185 ..> c0187: `getFile() calls text()`
- c0185 ..> c0187: `getRelationships() calls records()`
- c0185 ..> c0187: `getRelationships() calls requestSegment()`
- c0185 ..> c0187: `linkEntityMemory() calls object()`
- c0185 ..> c0187: `linkEntityMemory() calls requestSegment()`
- c0185 ..> c0187: `linkMemories() calls ids()`
- c0185 ..> c0187: `linkMemories() calls object()`
- c0185 ..> c0187: `linkMemories() calls requestSegment()`
- c0185 ..> c0187: `listCodeArtifacts() calls projectPath()`
- c0185 ..> c0187: `listCodeArtifacts() calls records()`
- c0185 ..> c0187: `listCodeArtifacts() calls summary()`
- c0185 ..> c0187: `listDocuments() calls projectPath()`
- c0185 ..> c0187: `listDocuments() calls records()`
- c0185 ..> c0187: `listDocuments() calls summary()`
- c0185 ..> c0187: `listFiles() calls projectPath()`
- c0185 ..> c0187: `listFiles() calls records()`
- c0185 ..> c0187: `searchEntities() calls records()`
- c0185 ..> c0187: `unlinkMemories() calls object()`
- c0185 ..> c0187: `unlinkMemories() calls requestSegment()`
- c0185 ..> c0187: `updateCodeArtifact() calls artifact()`
- c0185 ..> c0187: `updateCodeArtifact() calls requestSegment()`
- c0185 ..> c0187: `updateDocument() calls document()`
- c0185 ..> c0187: `updateDocument() calls requestSegment()`
- c0185 ..> c0187: `updateEntity() calls entity()`
- c0185 ..> c0187: `updateEntity() calls requestSegment()`
- c0185 ..> c0187: `updateMemory() calls requestSegment()`
- c0185 ..> c0192: `createCodeArtifact() calls request()`
- c0185 ..> c0192: `createDocument() calls request()`
- c0185 ..> c0192: `createEntity() calls request()`
- c0185 ..> c0192: `createRelationship() calls request()`
- c0185 ..> c0192: `getCodeArtifact() calls request()`
- c0185 ..> c0192: `getDocument() calls request()`
- c0185 ..> c0192: `getEntity() calls request()`
- c0185 ..> c0192: `getEntityMemories() calls request()`
- c0185 ..> c0192: `getFile() calls request()`
- c0185 ..> c0192: `getRelationships() calls request()`
- c0185 ..> c0192: `linkEntityMemory() calls request()`
- c0185 ..> c0192: `linkMemories() calls request()`
- c0185 ..> c0192: `listCodeArtifacts() calls request()`
- c0185 ..> c0192: `listDocuments() calls request()`
- c0185 ..> c0192: `listFiles() calls request()`
- c0185 ..> c0192: `searchEntities() calls request()`
- c0185 ..> c0192: `unlinkMemories() calls request()`
- c0185 ..> c0192: `updateCodeArtifact() calls request()`
- c0185 ..> c0192: `updateDocument() calls request()`
- c0185 ..> c0192: `updateEntity() calls request()`
- c0185 ..> c0192: `updateMemory() calls request()`
- c0185 ..> c0193: `getFile() constructs ForgetfulSchemaError`
- c0185 ..> c0193: `linkEntityMemory() constructs ForgetfulSchemaError`
- c0185 ..> c0193: `linkMemories() constructs ForgetfulSchemaError`
- c0185 ..> c0193: `unlinkMemories() constructs ForgetfulSchemaError`
- c0185 ..> c0195: `linkMemories() calls parseMemory()`
- c0185 ..> c0195: `updateMemory() calls parseMemory()`
- c0187 ..> c0106: `type in artifact`
- c0187 ..> c0107: `type in resourceBody`
- c0187 ..> c0108: `type in summary`
- c0187 ..> c0110: `type in document`
- c0187 ..> c0111: `type in resourceBody`
- c0187 ..> c0112: `type in summary`
- c0187 ..> c0113: `type in entity`
- c0187 ..> c0114: `type in entityBody`
- c0187 ..> c0115: `type in relationship`
- c0187 ..> c0116: `type in relationshipBody`
- c0187 ..> c0119: `type in fileSummary`
- c0187 ..> c0139: `type in provenance`
- c0187 ..> c0187: `artifact() calls id()`
- c0187 ..> c0187: `artifact() calls object()`
- c0187 ..> c0187: `artifact() calls resourceBody()`
- c0187 ..> c0187: `document() calls id()`
- c0187 ..> c0187: `document() calls object()`
- c0187 ..> c0187: `document() calls resourceBody()`
- c0187 ..> c0187: `entity() calls entityBody()`
- c0187 ..> c0187: `entity() calls id()`
- c0187 ..> c0187: `entity() calls object()`
- c0187 ..> c0187: `entityBody() calls ids()`
- c0187 ..> c0187: `entityBody() calls object()`
- c0187 ..> c0187: `entityBody() calls provenance()`
- c0187 ..> c0187: `entityBody() calls strings()`
- c0187 ..> c0187: `entityBody() calls text()`
- c0187 ..> c0187: `fileSummary() calls id()`
- c0187 ..> c0187: `fileSummary() calls object()`
- c0187 ..> c0187: `fileSummary() calls strings()`
- c0187 ..> c0187: `fileSummary() calls text()`
- c0187 ..> c0187: `memoryMetadata() calls ids()`
- c0187 ..> c0187: `memoryMetadata() calls provenance()`
- c0187 ..> c0187: `provenance() calls strings()`
- c0187 ..> c0187: `provenance() calls text()`
- c0187 ..> c0187: `records() calls object()`
- c0187 ..> c0187: `relationship() calls id()`
- c0187 ..> c0187: `relationship() calls object()`
- c0187 ..> c0187: `relationship() calls relationshipBody()`
- c0187 ..> c0187: `relationshipBody() calls id()`
- c0187 ..> c0187: `relationshipBody() calls object()`
- c0187 ..> c0187: `relationshipBody() calls provenance()`
- c0187 ..> c0187: `relationshipBody() calls text()`
- c0187 ..> c0187: `resourceBody() calls id()`
- c0187 ..> c0187: `resourceBody() calls object()`
- c0187 ..> c0187: `resourceBody() calls provenance()`
- c0187 ..> c0187: `resourceBody() calls strings()`
- c0187 ..> c0187: `resourceBody() calls text()`
- c0187 ..> c0187: `summary() calls id()`
- c0187 ..> c0187: `summary() calls object()`
- c0187 ..> c0187: `summary() calls provenance()`
- c0187 ..> c0187: `summary() calls strings()`
- c0187 ..> c0187: `summary() calls text()`
- c0187 ..> c0193: `entityBody() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `fileSummary() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `id() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `ids() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `object() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `records() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `strings() constructs ForgetfulSchemaError`
- c0187 ..> c0193: `text() constructs ForgetfulSchemaError`
- c0187 ..> c0284: `text() calls trim()`
- c0188 ..> c0004: `listProjects() calls set()`
- c0188 ..|> c0120: `implements`
- c0188 ..> c0125: `type in get`
- c0188 ..> c0125: `type in search`
- c0188 ..> c0126: `type in create`
- c0188 ..> c0127: `type in create`
- c0188 ..> c0129: `type in queryMemory`
- c0188 ..> c0137: `type in createProject`
- c0188 ..> c0137: `type in linkProject`
- c0188 ..> c0137: `type in listProjects`
- c0188 ..> c0138: `type in createProject`
- c0188 ..> c0141: `type in queryMemory`
- c0188 ..> c0141: `type in search`
- c0188 ..> c0187: `get() calls requestSegment()`
- c0188 ..> c0187: `getMemoryEntityIds() calls requestSegment()`
- c0188 ..> c0187: `obsolete() calls requestSegment()`
- c0188 ..> c0188: `linkProject() calls validId()`
- c0188 ..> c0188: `supersede() calls obsolete()`
- c0188 --|> c0192: `inherits`
- c0188 ..> c0192: `create() calls request()`
- c0188 ..> c0192: `createProject() calls request()`
- c0188 ..> c0192: `get() calls request()`
- c0188 ..> c0192: `getMemoryEntityIds() calls request()`
- c0188 ..> c0192: `linkProject() calls request()`
- c0188 ..> c0192: `listProjects() calls endpoint()`
- c0188 ..> c0192: `listProjects() calls request()`
- c0188 ..> c0192: `obsolete() calls request()`
- c0188 ..> c0192: `queryMemory() calls request()`
- c0188 ..> c0192: `search() calls request()`
- c0188 ..> c0193: `create() constructs ForgetfulSchemaError`
- c0188 ..> c0193: `getMemoryEntityIds() constructs ForgetfulSchemaError`
- c0188 ..> c0193: `listProjects() constructs ForgetfulSchemaError`
- c0188 ..> c0193: `obsolete() constructs ForgetfulSchemaError`
- c0188 ..> c0195: `create() calls integerArray()`
- c0188 ..> c0195: `create() calls isObject()`
- c0188 ..> c0195: `create() calls requiredInteger()`
- c0188 ..> c0195: `createProject() calls parseProject()`
- c0188 ..> c0195: `createProject() calls projectText()`
- c0188 ..> c0195: `get() calls parseMemory()`
- c0188 ..> c0195: `getMemoryEntityIds() calls directEntityId()`
- c0188 ..> c0195: `getMemoryEntityIds() calls isObject()`
- c0188 ..> c0195: `linkProject() calls parseProject()`
- c0188 ..> c0195: `listProjects() calls isObject()`
- c0188 ..> c0195: `listProjects() calls parseProject()`
- c0188 ..> c0195: `obsolete() calls isObject()`
- c0188 ..> c0195: `queryMemory() calls defaultWhenOmitted()`
- c0188 ..> c0195: `queryMemory() calls parseSearchPayload()`
- c0188 ..> c0195: `queryMemory() calls searchBody()`
- c0188 ..> c0195: `search() calls flattenSearchResult()`
- c0188 ..> c0195: `search() calls parseSearchPayload()`
- c0188 ..> c0195: `search() calls searchBody()`
- c0188 ..> c0285: `createProject() calls repositoryName()`
- c0188 ..> c0285: `linkProject() calls repositoryName()`
- c0192 ..> c0004: `readResponse() calls set()`
- c0192 ..> c0005: `readResponse() calls read()`
- c0192 ..> c0122: `type in fieldLimits`
- c0192 ..> c0188: `readResponse() calls get()`
- c0192 ..> c0189: `type in constructor`
- c0192 ..> c0191: `throwResponseError() constructs ForgetfulHttpError`
- c0192 ..> c0192: `fieldLimits() calls getDeployment()`
- c0192 ..> c0192: `getDeployment() calls request()`
- c0192 ..> c0192: `getJson() calls request()`
- c0192 ..> c0192: `request() calls endpoint()`
- c0192 ..> c0192: `request() calls fetchImpl()`
- c0192 ..> c0192: `request() calls readResponse()`
- c0192 ..> c0192: `request() calls responseByteLimit()`
- c0192 ..> c0192: `request() calls throwResponseError()`
- c0192 ..> c0192: `throwResponseError() calls readResponse()`
- c0192 ..> c0193: `readResponse() constructs ForgetfulSchemaError`
- c0192 ..> c0194: `request() constructs ForgetfulTimeoutError`
- c0192 ..> c0195: `constructor() calls localHost()`
- c0192 ..> c0195: `constructor() calls trimTrailingSlashes()`
- c0192 ..> c0195: `fieldLimits() calls parseFieldLimits()`
- c0192 ..> c0195: `request() calls makeAbortError()`
- c0192 ..> c0195: `request() calls parseJson()`
- c0192 ..> c0255: `readResponse() calls cancel()`
- c0195 ..> c0004: `uniqueMemories() calls set()`
- c0195 ..> c0122: `type in parseFieldLimits`
- c0195 ..> c0124: `type in parseLinkedMemories`
- c0195 ..> c0125: `type in flattenSearchResult`
- c0195 ..> c0125: `type in parseMemory`
- c0195 ..> c0125: `type in uniqueMemories`
- c0195 ..> c0129: `type in flattenSearchResult`
- c0195 ..> c0129: `type in parseSearchPayload`
- c0195 ..> c0137: `type in parseProject`
- c0195 ..> c0141: `type in searchBody`
- c0195 ..> c0187: `parseMemory() calls memoryMetadata()`
- c0195 ..> c0190: `makeAbortError() constructs ForgetfulAbortError`
- c0195 ..> c0190: `type in makeAbortError`
- c0195 ..> c0193: `directEntityId() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `integerArray() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `nonNegativeInteger() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `optionalString() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `parseJson() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `parseLinkedMemories() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `parseMemory() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `parseProject() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `parseSearchPayload() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `requiredInteger() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `requiredString() constructs ForgetfulSchemaError`
- c0195 ..> c0193: `stringArray() constructs ForgetfulSchemaError`
- c0195 ..> c0195: `directEntityId() calls isObject()`
- c0195 ..> c0195: `directEntityId() calls requiredInteger()`
- c0195 ..> c0195: `flattenSearchResult() calls uniqueMemories()`
- c0195 ..> c0195: `parseFieldLimits() calls plainObject()`
- c0195 ..> c0195: `parseLinkedMemories() calls isObject()`
- c0195 ..> c0195: `parseLinkedMemories() calls parseMemory()`
- c0195 ..> c0195: `parseLinkedMemories() calls requiredInteger()`
- c0195 ..> c0195: `parseMemory() calls integerArray()`
- c0195 ..> c0195: `parseMemory() calls isObject()`
- c0195 ..> c0195: `parseMemory() calls nonNegativeInteger()`
- c0195 ..> c0195: `parseMemory() calls optionalString()`
- c0195 ..> c0195: `parseMemory() calls requiredInteger()`
- c0195 ..> c0195: `parseMemory() calls requiredString()`
- c0195 ..> c0195: `parseMemory() calls stringArray()`
- c0195 ..> c0195: `parseProject() calls isObject()`
- c0195 ..> c0195: `parseProject() calls optionalString()`
- c0195 ..> c0195: `parseProject() calls requiredInteger()`
- c0195 ..> c0195: `parseProject() calls requiredString()`
- c0195 ..> c0195: `parseSearchPayload() calls isObject()`
- c0195 ..> c0195: `parseSearchPayload() calls nonNegativeInteger()`
- c0195 ..> c0195: `parseSearchPayload() calls parseLinkedMemories()`
- c0195 ..> c0195: `parseSearchPayload() calls parseMemory()`
- c0195 ..> c0195: `parseSearchPayload() calls requiredString()`
- c0195 ..> c0195: `searchBody() calls defaultWhenOmitted()`
- c0195 ..> c0284: `projectText() calls trim()`
- c0196 --> c0106: `field artifacts`
- c0196 --> c0110: `field documents`
- c0196 --> c0119: `field files`
- c0197 --|> c0198: `inherits`
- c0197 --> c0199: `field failures`
- c0198 --> c0125: `field memories`
- c0198 --> c0140: `field scope`
- c0200 ..> c0004: `collectRelationships() calls set()`
- c0200 ..> c0004: `findEntities() calls set()`
- c0200 ..> c0004: `resolveRelationshipEndpoints() calls set()`
- c0200 ..> c0106: `type in appendArtifactLines`
- c0200 ..> c0110: `type in appendDocumentLines`
- c0200 ..> c0113: `type in appendEntityLines`
- c0200 ..> c0113: `type in collectEntityMemories`
- c0200 ..> c0113: `type in collectRelationships`
- c0200 ..> c0113: `type in findEntities`
- c0200 ..> c0113: `type in findEntityMemories`
- c0200 ..> c0113: `type in findRelationships`
- c0200 ..> c0113: `type in formatExpansion`
- c0200 ..> c0113: `type in formatRelationships`
- c0200 ..> c0113: `type in resolveRelationshipEndpoints`
- c0200 ..> c0115: `type in collectRelationships`
- c0200 ..> c0115: `type in formatRelationships`
- c0200 ..> c0115: `type in resolveRelationshipEndpoints`
- c0200 ..> c0119: `type in appendFileLines`
- c0200 --> c0123: `field client`
- c0200 ..> c0123: `type in constructor`
- c0200 ..> c0185: `collectRelationships() calls getRelationships()`
- c0200 ..> c0185: `findAttachments() calls getCodeArtifact()`
- c0200 ..> c0185: `findAttachments() calls getDocument()`
- c0200 ..> c0185: `findAttachments() calls listFiles()`
- c0200 ..> c0185: `findEntities() calls getEntity()`
- c0200 ..> c0185: `findEntities() calls searchEntities()`
- c0200 ..> c0185: `findEntityMemories() calls getEntityMemories()`
- c0200 ..> c0185: `resolveRelationshipEndpoints() calls getEntity()`
- c0200 ..> c0188: `formatRelationships() calls get()`
- c0200 ..> c0196: `type in findAttachments`
- c0200 ..> c0196: `type in formatExpansion`
- c0200 ..> c0197: `type in collectEntityMemories`
- c0200 ..> c0197: `type in collectRelationships`
- c0200 ..> c0197: `type in findAttachments`
- c0200 ..> c0197: `type in findEntities`
- c0200 ..> c0197: `type in findEntityMemories`
- c0200 ..> c0197: `type in findRelationships`
- c0200 ..> c0197: `type in isAllowedEntityMemory`
- c0200 ..> c0197: `type in resolveRelationshipEndpoints`
- c0200 ..> c0198: `type in expand`
- c0200 ..> c0198: `type in formatRelationships`
- c0200 ..> c0199: `type in emptyExpansion`
- c0200 ..> c0199: `type in expand`
- c0200 ..> c0199: `type in formatExpansion`
- c0200 ..> c0200: `collectEntityMemories() calls isAllowedEntityMemory()`
- c0200 ..> c0200: `expand() calls emptyExpansion()`
- c0200 ..> c0200: `expand() calls findAttachments()`
- c0200 ..> c0200: `expand() calls findEntities()`
- c0200 ..> c0200: `expand() calls findEntityMemories()`
- c0200 ..> c0200: `expand() calls findRelationships()`
- c0200 ..> c0200: `expand() calls formatExpansion()`
- c0200 ..> c0200: `findEntityMemories() calls collectEntityMemories()`
- c0200 ..> c0200: `findRelationships() calls collectRelationships()`
- c0200 ..> c0200: `findRelationships() calls formatRelationships()`
- c0200 ..> c0200: `findRelationships() calls resolveRelationshipEndpoints()`
- c0200 ..> c0200: `formatExpansion() calls appendArtifactLines()`
- c0200 ..> c0200: `formatExpansion() calls appendDocumentLines()`
- c0200 ..> c0200: `formatExpansion() calls appendEntityLines()`
- c0200 ..> c0200: `formatExpansion() calls appendFileLines()`
- c0200 ..> c0200: `formatExpansion() calls appendLinkedMemoryLines()`
- c0200 ..> c0200: `formatExpansion() calls appendRelationshipLines()`
- c0200 ..> c0201: `type in constructor`
- c0200 ..> c0202: `type in appendLinkedMemoryLines`
- c0200 ..> c0202: `type in collectEntityMemories`
- c0200 ..> c0202: `type in findEntityMemories`
- c0200 ..> c0202: `type in formatExpansion`
- c0200 --> c0203: `field readMemory`
- c0200 ..> c0203: `type in constructor`
- c0200 ..> c0204: `type in appendRelationshipLines`
- c0200 ..> c0204: `type in findRelationships`
- c0200 ..> c0204: `type in formatExpansion`
- c0200 ..> c0204: `type in formatRelationships`
- c0200 ..> c0205: `appendArtifactLines() calls clean()`
- c0200 ..> c0205: `appendDocumentLines() calls clean()`
- c0200 ..> c0205: `appendEntityLines() calls clean()`
- c0200 ..> c0205: `appendFileLines() calls clean()`
- c0200 ..> c0205: `appendLinkedMemoryLines() calls clean()`
- c0200 ..> c0205: `appendRelationshipLines() calls clean()`
- c0200 ..> c0205: `collectEntityMemories() calls validId()`
- c0200 ..> c0205: `collectRelationships() calls safeCall()`
- c0200 ..> c0205: `collectRelationships() calls validRelationship()`
- c0200 ..> c0205: `expand() calls safeCall()`
- c0200 ..> c0205: `findAttachments() calls inProjectScope()`
- c0200 ..> c0205: `findAttachments() calls safeCall()`
- c0200 ..> c0205: `findAttachments() calls validId()`
- c0200 ..> c0205: `findEntities() calls inEntityScope()`
- c0200 ..> c0205: `findEntities() calls safeCall()`
- c0200 ..> c0205: `findEntities() calls validEntity()`
- c0200 ..> c0205: `findEntityMemories() calls safeCall()`
- c0200 ..> c0205: `formatRelationships() calls inEntityScope()`
- c0200 ..> c0205: `isAllowedEntityMemory() calls safeCall()`
- c0200 ..> c0205: `isAllowedEntityMemory() calls validMemory()`
- c0200 ..> c0205: `resolveRelationshipEndpoints() calls safeCall()`
- c0200 ..> c0205: `resolveRelationshipEndpoints() calls validEntity()`
- c0200 ..> c0251: `expand() calls errorMessage()`
- c0200 ..> c0284: `findEntities() calls trim()`
- c0201 --> c0203: `field readMemory`
- c0202 --> c0113: `field entity`
- c0204 --> c0113: `field source`
- c0204 --> c0113: `field target`
- c0204 --> c0115: `field relationship`
- c0205 ..> c0113: `type in inEntityScope`
- c0205 ..> c0113: `type in validEntity`
- c0205 ..> c0115: `type in validRelationship`
- c0205 ..> c0125: `type in validMemory`
- c0205 ..> c0140: `type in inEntityScope`
- c0205 ..> c0140: `type in inProjectScope`
- c0205 ..> c0197: `type in safeCall`
- c0205 ..> c0205: `inEntityScope() calls validId()`
- c0205 ..> c0205: `inProjectScope() calls validId()`
- c0205 ..> c0205: `validEntity() calls validId()`
- c0205 ..> c0205: `validMemory() calls validId()`
- c0205 ..> c0205: `validRelationship() calls validId()`
- c0205 ..> c0251: `clean() calls sanitizeText()`
- c0205 ..> c0251: `safeCall() calls errorMessage()`
- c0205 ..> c0251: `safeCall() calls sanitizeText()`
- c0205 ..> c0284: `validRelationship() calls trim()`
- c0206 --> c0120: `field client`
- c0206 --> c0123: `field knowledge`
- c0206 --> c0207: `field request`
- c0206 --> c0208: `field context`
- c0208 --> c0140: `field scope`
- c0209 --> c0142: `field file`
- c0209 --> c0213: `field content`
- c0209 --> c0214: `field content`
- c0210 --> c0120: `field client`
- c0210 --> c0123: `field knowledge`
- c0210 --> c0208: `field context`
- c0210 --> c0211: `field request`
- c0215 ..> c0106: `type in page`
- c0215 ..> c0110: `type in page`
- c0215 ..> c0113: `type in assertReadEntity`
- c0215 ..> c0113: `type in entityInProject`
- c0215 ..> c0113: `type in hydrateEntities`
- c0215 ..> c0113: `type in inEntityProject`
- c0215 ..> c0117: `type in isEntityType`
- c0215 ..> c0120: `type in assertReadMemory`
- c0215 ..> c0120: `type in createMemory`
- c0215 ..> c0120: `type in executeKnowledgeRead`
- c0215 ..> c0120: `type in executeKnowledgeWrite`
- c0215 ..> c0120: `type in memoryInProject`
- c0215 ..> c0120: `type in resolveWriteProject`
- c0215 ..> c0120: `type in rich`
- c0215 ..> c0123: `type in assertReadEntity`
- c0215 ..> c0123: `type in createCodeArtifact`
- c0215 ..> c0123: `type in createDocument`
- c0215 ..> c0123: `type in createEntity`
- c0215 ..> c0123: `type in entityInProject`
- c0215 ..> c0123: `type in hydrateEntities`
- c0215 ..> c0123: `type in requireReadKnowledge`
- c0215 ..> c0123: `type in rich`
- c0215 ..> c0123: `type in validateAttachments`
- c0215 ..> c0125: `type in assertReadMemory`
- c0215 ..> c0125: `type in inMemoryProject`
- c0215 ..> c0125: `type in memoryInProject`
- c0215 ..> c0125: `type in replacementMemory`
- c0215 ..> c0139: `type in updateProvenance`
- c0215 ..> c0142: `type in fileContent`
- c0215 ..> c0185: `assertReadEntity() calls getEntity()`
- c0215 ..> c0185: `createCodeArtifact() calls createCodeArtifact()`
- c0215 ..> c0185: `createDocument() calls createDocument()`
- c0215 ..> c0185: `createEntity() calls createEntity()`
- c0215 ..> c0185: `createRelationship() calls createRelationship()`
- c0215 ..> c0185: `entityInProject() calls getEntity()`
- c0215 ..> c0185: `hydrateEntities() calls getEntity()`
- c0215 ..> c0185: `linkEntityMemory() calls linkEntityMemory()`
- c0215 ..> c0185: `linkMemories() calls linkMemories()`
- c0215 ..> c0185: `readCodeArtifact() calls getCodeArtifact()`
- c0215 ..> c0185: `readCodeArtifacts() calls listCodeArtifacts()`
- c0215 ..> c0185: `readDocument() calls getDocument()`
- c0215 ..> c0185: `readDocuments() calls listDocuments()`
- c0215 ..> c0185: `readEntities() calls searchEntities()`
- c0215 ..> c0185: `readEntityMemories() calls getEntityMemories()`
- c0215 ..> c0185: `readFile() calls getFile()`
- c0215 ..> c0185: `readFiles() calls listFiles()`
- c0215 ..> c0185: `readRelationships() calls getEntity()`
- c0215 ..> c0185: `readRelationships() calls getRelationships()`
- c0215 ..> c0185: `updateCodeArtifact() calls getCodeArtifact()`
- c0215 ..> c0185: `updateCodeArtifact() calls updateCodeArtifact()`
- c0215 ..> c0185: `updateDocument() calls getDocument()`
- c0215 ..> c0185: `updateDocument() calls updateDocument()`
- c0215 ..> c0185: `updateEntity() calls updateEntity()`
- c0215 ..> c0185: `updateMemory() calls updateMemory()`
- c0215 ..> c0185: `validateAttachments() calls getCodeArtifact()`
- c0215 ..> c0185: `validateAttachments() calls getDocument()`
- c0215 ..> c0185: `validateAttachments() calls getFile()`
- c0215 ..> c0188: `assertReadMemory() calls get()`
- c0215 ..> c0188: `createMemory() calls create()`
- c0215 ..> c0188: `memoryInProject() calls get()`
- c0215 ..> c0188: `readEntityMemories() calls get()`
- c0215 ..> c0188: `readMemories() calls queryMemory()`
- c0215 ..> c0188: `readProjects() calls listProjects()`
- c0215 ..> c0188: `replacementMemory() calls create()`
- c0215 ..> c0188: `replacementMemory() calls get()`
- c0215 ..> c0188: `resolveWriteProject() calls listProjects()`
- c0215 ..> c0188: `supersedeMemory() calls supersede()`
- c0215 ..> c0206: `type in readCodeArtifact`
- c0215 ..> c0206: `type in readCodeArtifacts`
- c0215 ..> c0206: `type in readDocument`
- c0215 ..> c0206: `type in readDocuments`
- c0215 ..> c0206: `type in readEntities`
- c0215 ..> c0206: `type in readEntity`
- c0215 ..> c0206: `type in readEntityMemories`
- c0215 ..> c0206: `type in readFile`
- c0215 ..> c0206: `type in readFiles`
- c0215 ..> c0206: `type in readMemories`
- c0215 ..> c0206: `type in readMemory`
- c0215 ..> c0206: `type in readProjects`
- c0215 ..> c0206: `type in readRelationships`
- c0215 ..> c0206: `type in requestedReadProject`
- c0215 ..> c0206: `type in requireReadKnowledge`
- c0215 ..> c0207: `type in executeKnowledgeRead`
- c0215 ..> c0207: `type in validateKnowledgeReadRequest`
- c0215 ..> c0208: `type in assertReadEntity`
- c0215 ..> c0208: `type in assertReadMemory`
- c0215 ..> c0208: `type in createCodeArtifact`
- c0215 ..> c0208: `type in createDocument`
- c0215 ..> c0208: `type in createEntity`
- c0215 ..> c0208: `type in createMemory`
- c0215 ..> c0208: `type in currentProject`
- c0215 ..> c0208: `type in effectiveCommit`
- c0215 ..> c0208: `type in executeKnowledgeRead`
- c0215 ..> c0208: `type in executeKnowledgeWrite`
- c0215 ..> c0208: `type in provenance`
- c0215 ..> c0208: `type in resolveWriteProject`
- c0215 ..> c0208: `type in updateProvenance`
- c0215 ..> c0209: `type in createCodeArtifact`
- c0215 ..> c0209: `type in createDocument`
- c0215 ..> c0209: `type in createEntity`
- c0215 ..> c0209: `type in createMemory`
- c0215 ..> c0209: `type in createRelationship`
- c0215 ..> c0209: `type in executeKnowledgeRead`
- c0215 ..> c0209: `type in executeKnowledgeWrite`
- c0215 ..> c0209: `type in linkEntityMemory`
- c0215 ..> c0209: `type in linkMemories`
- c0215 ..> c0209: `type in readCodeArtifact`
- c0215 ..> c0209: `type in readCodeArtifacts`
- c0215 ..> c0209: `type in readDocument`
- c0215 ..> c0209: `type in readDocuments`
- c0215 ..> c0209: `type in readEntities`
- c0215 ..> c0209: `type in readEntity`
- c0215 ..> c0209: `type in readEntityMemories`
- c0215 ..> c0209: `type in readFile`
- c0215 ..> c0209: `type in readFiles`
- c0215 ..> c0209: `type in readMemories`
- c0215 ..> c0209: `type in readMemory`
- c0215 ..> c0209: `type in readProjects`
- c0215 ..> c0209: `type in readRelationships`
- c0215 ..> c0209: `type in readResult`
- c0215 ..> c0209: `type in supersedeMemory`
- c0215 ..> c0209: `type in updateCodeArtifact`
- c0215 ..> c0209: `type in updateDocument`
- c0215 ..> c0209: `type in updateEntity`
- c0215 ..> c0209: `type in updateMemory`
- c0215 ..> c0209: `type in writeResult`
- c0215 ..> c0210: `type in createRelationship`
- c0215 ..> c0210: `type in linkEntityMemory`
- c0215 ..> c0210: `type in linkMemories`
- c0215 ..> c0210: `type in replacementMemory`
- c0215 ..> c0210: `type in supersedeMemory`
- c0215 ..> c0210: `type in updateCodeArtifact`
- c0215 ..> c0210: `type in updateDocument`
- c0215 ..> c0210: `type in updateEntity`
- c0215 ..> c0210: `type in updateMemory`
- c0215 ..> c0211: `type in executeKnowledgeWrite`
- c0215 ..> c0211: `type in validateKnowledgeWriteRequest`
- c0215 ..> c0212: `type in resolveWriteProject`
- c0215 ..> c0213: `type in fileContent`
- c0215 ..> c0214: `type in fileContent`
- c0215 ..> c0215: `assertReadEntity() calls currentProject()`
- c0215 ..> c0215: `assertReadEntity() calls inEntityProject()`
- c0215 ..> c0215: `assertReadMemory() calls currentProject()`
- c0215 ..> c0215: `assertReadMemory() calls inMemoryProject()`
- c0215 ..> c0215: `boundedId() calls optionalId()`
- c0215 ..> c0215: `boundedListPage() calls compactWriteValue()`
- c0215 ..> c0215: `boundedListPage() calls json()`
- c0215 ..> c0215: `boundedListPage() calls listPage()`
- c0215 ..> c0215: `commit() calls optionalText()`
- c0215 ..> c0215: `compactObjectEntry() calls compactWriteValue()`
- c0215 ..> c0215: `compactWriteValue() calls compactObjectEntry()`
- c0215 ..> c0215: `compactWriteValue() calls compactString()`
- c0215 ..> c0215: `createCodeArtifact() calls beforeMutation()`
- c0215 ..> c0215: `createCodeArtifact() calls provenance()`
- c0215 ..> c0215: `createCodeArtifact() calls writeResult()`
- c0215 ..> c0215: `createDocument() calls beforeMutation()`
- c0215 ..> c0215: `createDocument() calls provenance()`
- c0215 ..> c0215: `createDocument() calls writeResult()`
- c0215 ..> c0215: `createEntity() calls beforeMutation()`
- c0215 ..> c0215: `createEntity() calls provenance()`
- c0215 ..> c0215: `createEntity() calls writeResult()`
- c0215 ..> c0215: `createMemory() calls beforeMutation()`
- c0215 ..> c0215: `createMemory() calls provenance()`
- c0215 ..> c0215: `createMemory() calls rich()`
- c0215 ..> c0215: `createMemory() calls validateAttachments()`
- c0215 ..> c0215: `createMemory() calls writeResult()`
- c0215 ..> c0215: `createRelationship() calls beforeMutation()`
- c0215 ..> c0215: `createRelationship() calls entityInProject()`
- c0215 ..> c0215: `createRelationship() calls provenance()`
- c0215 ..> c0215: `createRelationship() calls writeResult()`
- c0215 ..> c0215: `executeKnowledgeRead() calls currentProject()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readCodeArtifact()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readCodeArtifacts()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readDocument()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readDocuments()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readEntities()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readEntity()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readEntityMemories()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readFile()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readFiles()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readMemories()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readMemory()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readProjects()`
- c0215 ..> c0215: `executeKnowledgeRead() calls readRelationships()`
- c0215 ..> c0215: `executeKnowledgeRead() calls validateKnowledgeReadRequest()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls createCodeArtifact()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls createDocument()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls createEntity()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls createMemory()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls createRelationship()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls effectiveCommit()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls linkEntityMemory()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls linkMemories()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls rejectSensitiveInput()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls resolveWriteProject()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls rich()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls supersedeMemory()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls updateCodeArtifact()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls updateDocument()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls updateEntity()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls updateMemory()`
- c0215 ..> c0215: `executeKnowledgeWrite() calls validateKnowledgeWriteRequest()`
- c0215 ..> c0215: `fileContent() calls json()`
- c0215 ..> c0215: `linkEntityMemory() calls beforeMutation()`
- c0215 ..> c0215: `linkEntityMemory() calls entityInProject()`
- c0215 ..> c0215: `linkEntityMemory() calls memoryInProject()`
- c0215 ..> c0215: `linkEntityMemory() calls writeResult()`
- c0215 ..> c0215: `linkMemories() calls beforeMutation()`
- c0215 ..> c0215: `linkMemories() calls memoryInProject()`
- c0215 ..> c0215: `linkMemories() calls writeResult()`
- c0215 ..> c0215: `need() calls requiredText()`
- c0215 ..> c0215: `optionalId() calls requiredId()`
- c0215 ..> c0215: `optionalIds() calls requiredIds()`
- c0215 ..> c0215: `optionalStrings() calls requiredStrings()`
- c0215 ..> c0215: `optionalText() calls requiredText()`
- c0215 ..> c0215: `provenance() calls effectiveCommit()`
- c0215 ..> c0215: `readCodeArtifact() calls page()`
- c0215 ..> c0215: `readCodeArtifact() calls readResult()`
- c0215 ..> c0215: `readCodeArtifact() calls requireReadKnowledge()`
- c0215 ..> c0215: `readCodeArtifacts() calls boundedListPage()`
- c0215 ..> c0215: `readCodeArtifacts() calls readResult()`
- c0215 ..> c0215: `readCodeArtifacts() calls requestedReadProject()`
- c0215 ..> c0215: `readCodeArtifacts() calls requireReadKnowledge()`
- c0215 ..> c0215: `readDocument() calls page()`
- c0215 ..> c0215: `readDocument() calls readResult()`
- c0215 ..> c0215: `readDocument() calls requireReadKnowledge()`
- c0215 ..> c0215: `readDocuments() calls boundedListPage()`
- c0215 ..> c0215: `readDocuments() calls readResult()`
- c0215 ..> c0215: `readDocuments() calls requestedReadProject()`
- c0215 ..> c0215: `readDocuments() calls requireReadKnowledge()`
- c0215 ..> c0215: `readEntities() calls boundedListPage()`
- c0215 ..> c0215: `readEntities() calls hydrateEntities()`
- c0215 ..> c0215: `readEntities() calls inEntityProject()`
- c0215 ..> c0215: `readEntities() calls readResult()`
- c0215 ..> c0215: `readEntities() calls requestedReadProject()`
- c0215 ..> c0215: `readEntities() calls requireReadKnowledge()`
- c0215 ..> c0215: `readEntity() calls assertReadEntity()`
- c0215 ..> c0215: `readEntity() calls readResult()`
- c0215 ..> c0215: `readEntity() calls requireReadKnowledge()`
- c0215 ..> c0215: `readEntityMemories() calls assertReadEntity()`
- c0215 ..> c0215: `readEntityMemories() calls compactWriteValue()`
- c0215 ..> c0215: `readEntityMemories() calls inMemoryProject()`
- c0215 ..> c0215: `readEntityMemories() calls listPage()`
- c0215 ..> c0215: `readEntityMemories() calls readResult()`
- c0215 ..> c0215: `readEntityMemories() calls requireReadKnowledge()`
- c0215 ..> c0215: `readFile() calls fileContent()`
- c0215 ..> c0215: `readFile() calls requireReadKnowledge()`
- c0215 ..> c0215: `readFiles() calls boundedListPage()`
- c0215 ..> c0215: `readFiles() calls readResult()`
- c0215 ..> c0215: `readFiles() calls requestedReadProject()`
- c0215 ..> c0215: `readFiles() calls requireReadKnowledge()`
- c0215 ..> c0215: `readMemories() calls inMemoryProject()`
- c0215 ..> c0215: `readMemories() calls readResult()`
- c0215 ..> c0215: `readMemories() calls requestedReadProject()`
- c0215 ..> c0215: `readMemory() calls assertReadMemory()`
- c0215 ..> c0215: `readMemory() calls readResult()`
- c0215 ..> c0215: `readProjects() calls boundedListPage()`
- c0215 ..> c0215: `readProjects() calls readResult()`
- c0215 ..> c0215: `readRelationships() calls assertReadEntity()`
- c0215 ..> c0215: `readRelationships() calls inEntityProject()`
- c0215 ..> c0215: `readRelationships() calls listPage()`
- c0215 ..> c0215: `readRelationships() calls readResult()`
- c0215 ..> c0215: `readRelationships() calls requireReadKnowledge()`
- c0215 ..> c0215: `readResult() calls json()`
- c0215 ..> c0215: `rejectSensitiveInput() calls containsSensitiveData()`
- c0215 ..> c0215: `replacementMemory() calls beforeMutation()`
- c0215 ..> c0215: `replacementMemory() calls memoryInProject()`
- c0215 ..> c0215: `replacementMemory() calls provenance()`
- c0215 ..> c0215: `replacementMemory() calls validateAttachments()`
- c0215 ..> c0215: `requestedReadProject() calls currentProject()`
- c0215 ..> c0215: `requiredIds() calls requiredId()`
- c0215 ..> c0215: `requiredStrings() calls requiredText()`
- c0215 ..> c0215: `resolveWriteProject() calls currentProject()`
- c0215 ..> c0215: `supersedeMemory() calls beforeMutation()`
- c0215 ..> c0215: `supersedeMemory() calls memoryInProject()`
- c0215 ..> c0215: `supersedeMemory() calls replacementMemory()`
- c0215 ..> c0215: `supersedeMemory() calls writeResult()`
- c0215 ..> c0215: `updateCodeArtifact() calls beforeMutation()`
- c0215 ..> c0215: `updateCodeArtifact() calls updateProvenance()`
- c0215 ..> c0215: `updateCodeArtifact() calls writeResult()`
- c0215 ..> c0215: `updateDocument() calls beforeMutation()`
- c0215 ..> c0215: `updateDocument() calls updateProvenance()`
- c0215 ..> c0215: `updateDocument() calls writeResult()`
- c0215 ..> c0215: `updateEntity() calls beforeMutation()`
- c0215 ..> c0215: `updateEntity() calls entityInProject()`
- c0215 ..> c0215: `updateEntity() calls updateProvenance()`
- c0215 ..> c0215: `updateEntity() calls writeResult()`
- c0215 ..> c0215: `updateMemory() calls beforeMutation()`
- c0215 ..> c0215: `updateMemory() calls memoryInProject()`
- c0215 ..> c0215: `updateMemory() calls updateProvenance()`
- c0215 ..> c0215: `updateMemory() calls validateAttachments()`
- c0215 ..> c0215: `updateMemory() calls writeResult()`
- c0215 ..> c0215: `updateProvenance() calls effectiveCommit()`
- c0215 ..> c0215: `validateEntityFields() calls isEntityType()`
- c0215 ..> c0215: `validateEntityFields() calls optionalText()`
- c0215 ..> c0215: `validateKnowledgeReadRequest() calls checkOperation()`
- c0215 ..> c0215: `validateKnowledgeReadRequest() calls record()`
- c0215 ..> c0215: `validateKnowledgeReadRequest() calls validateReadPagination()`
- c0215 ..> c0215: `validateKnowledgeReadRequest() calls validateReadSearch()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls checkOperation()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls commit()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls need()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls optionalId()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls optionalIds()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls optionalImportance()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls optionalStrings()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls optionalText()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls record()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls requiredId()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls requiredIds()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls requiredStrings()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls requiredText()`
- c0215 ..> c0215: `validateKnowledgeWriteRequest() calls validateEntityFields()`
- c0215 ..> c0215: `validateReadPagination() calls boundedId()`
- c0215 ..> c0215: `writeResult() calls compactWriteValue()`
- c0215 ..> c0215: `writeResult() calls json()`
- c0215 ..> c0237: `replacementMemory() calls replacementMemoryContext()`
- c0215 ..> c0251: `containsSensitiveData() calls hasSensitiveData()`
- c0215 ..> c0284: `requiredText() calls trim()`
- c0215 ..> c0284: `resolveWriteProject() calls trim()`
- c0217 --> c0107: `field input`
- c0218 --> c0111: `field input`
- c0220 --> c0114: `field input`
- c0222 --> c0116: `field input`
- c0225 --> c0217: `field codeArtifacts`
- c0225 --> c0218: `field documents`
- c0225 --> c0219: `field entityMemoryLinks`
- c0225 --> c0220: `field entities`
- c0225 --> c0222: `field relationships`
- c0228 --> c0226: `field codeArtifacts`
- c0228 --> c0226: `field documents`
- c0228 --> c0226: `field entities`
- c0228 --> c0226: `field relationships`
- c0229 ..> c0106: `type in writeCodeArtifact`
- c0229 ..> c0110: `type in writeDocument`
- c0229 ..> c0113: `type in writeEntity`
- c0229 ..> c0115: `type in writeRelationship`
- c0229 ..> c0125: `type in attachmentIds`
- c0229 ..> c0125: `type in attachmentMemory`
- c0229 ..> c0125: `type in attachmentsDiffer`
- c0229 ..> c0144: `recordCreateFailure() calls rejectedHttpError()`
- c0229 ..> c0144: `writeConnection() calls rejectedHttpError()`
- c0229 ..> c0185: `writeAttachments() calls updateMemory()`
- c0229 ..> c0185: `writeCodeArtifact() calls createCodeArtifact()`
- c0229 ..> c0185: `writeCodeArtifact() calls getCodeArtifact()`
- c0229 ..> c0185: `writeDocument() calls createDocument()`
- c0229 ..> c0185: `writeDocument() calls getDocument()`
- c0229 ..> c0185: `writeEntity() calls createEntity()`
- c0229 ..> c0185: `writeEntity() calls getEntity()`
- c0229 ..> c0185: `writeEntityMemoryLink() calls linkEntityMemory()`
- c0229 ..> c0185: `writeLinkedMemory() calls linkMemories()`
- c0229 ..> c0185: `writeRelationship() calls createRelationship()`
- c0229 ..> c0188: `createOnce() calls create()`
- c0229 ..> c0200: `attachmentMemory() calls readMemory()`
- c0229 ..> c0216: `type in attachmentIds`
- c0229 ..> c0216: `type in attachmentPatch`
- c0229 ..> c0216: `type in attachmentsDiffer`
- c0229 ..> c0216: `type in requestedAttachmentIds`
- c0229 ..> c0217: `type in writeCodeArtifact`
- c0229 ..> c0218: `type in writeDocument`
- c0229 ..> c0219: `type in writeEntityMemoryLink`
- c0229 ..> c0220: `type in writeEntity`
- c0229 --> c0221: `field readMemory`
- c0229 ..> c0221: `type in constructor`
- c0229 ..> c0222: `type in writeRelationship`
- c0229 ..> c0223: `type in execute`
- c0229 ..> c0224: `type in createOnce`
- c0229 ..> c0224: `type in execute`
- c0229 ..> c0224: `type in writeAttachments`
- c0229 ..> c0224: `type in writeCodeArtifact`
- c0229 ..> c0224: `type in writeCodeArtifacts`
- c0229 ..> c0224: `type in writeConnection`
- c0229 ..> c0224: `type in writeDocument`
- c0229 ..> c0224: `type in writeDocuments`
- c0229 ..> c0224: `type in writeEntities`
- c0229 ..> c0224: `type in writeEntity`
- c0229 ..> c0224: `type in writeEntityMemoryLink`
- c0229 ..> c0224: `type in writeEntityMemoryLinks`
- c0229 ..> c0224: `type in writeLinkedMemories`
- c0229 ..> c0224: `type in writeLinkedMemory`
- c0229 ..> c0224: `type in writeRelationship`
- c0229 ..> c0224: `type in writeRelationships`
- c0229 ..> c0225: `type in attachmentMemory`
- c0229 ..> c0225: `type in createOnce`
- c0229 ..> c0225: `type in execute`
- c0229 ..> c0225: `type in requestedAttachmentIds`
- c0229 ..> c0225: `type in writeAttachments`
- c0229 ..> c0225: `type in writeCodeArtifact`
- c0229 ..> c0225: `type in writeCodeArtifacts`
- c0229 ..> c0225: `type in writeConnection`
- c0229 ..> c0225: `type in writeDocument`
- c0229 ..> c0225: `type in writeDocuments`
- c0229 ..> c0225: `type in writeEntities`
- c0229 ..> c0225: `type in writeEntity`
- c0229 ..> c0225: `type in writeEntityMemoryLink`
- c0229 ..> c0225: `type in writeEntityMemoryLinks`
- c0229 ..> c0225: `type in writeLinkedMemories`
- c0229 ..> c0225: `type in writeLinkedMemory`
- c0229 ..> c0225: `type in writeRelationship`
- c0229 ..> c0225: `type in writeRelationships`
- c0229 ..> c0227: `type in createOnce`
- c0229 ..> c0227: `type in recordCreateFailure`
- c0229 ..> c0227: `type in writeAttachments`
- c0229 ..> c0227: `type in writeCodeArtifact`
- c0229 ..> c0227: `type in writeCodeArtifacts`
- c0229 ..> c0227: `type in writeConnection`
- c0229 ..> c0227: `type in writeDocument`
- c0229 ..> c0227: `type in writeDocuments`
- c0229 ..> c0227: `type in writeEntities`
- c0229 ..> c0227: `type in writeEntity`
- c0229 ..> c0227: `type in writeEntityMemoryLink`
- c0229 ..> c0227: `type in writeEntityMemoryLinks`
- c0229 ..> c0227: `type in writeLinkedMemories`
- c0229 ..> c0227: `type in writeLinkedMemory`
- c0229 ..> c0227: `type in writeRelationship`
- c0229 ..> c0227: `type in writeRelationships`
- c0229 ..> c0228: `type in createOnce`
- c0229 ..> c0228: `type in execute`
- c0229 ..> c0228: `type in recordCreateFailure`
- c0229 ..> c0228: `type in requestedAttachmentIds`
- c0229 ..> c0228: `type in writeAttachments`
- c0229 ..> c0228: `type in writeCodeArtifact`
- c0229 ..> c0228: `type in writeCodeArtifacts`
- c0229 ..> c0228: `type in writeConnection`
- c0229 ..> c0228: `type in writeDocument`
- c0229 ..> c0228: `type in writeDocuments`
- c0229 ..> c0228: `type in writeEntities`
- c0229 ..> c0228: `type in writeEntity`
- c0229 ..> c0228: `type in writeEntityMemoryLink`
- c0229 ..> c0228: `type in writeEntityMemoryLinks`
- c0229 ..> c0228: `type in writeLinkedMemories`
- c0229 ..> c0228: `type in writeLinkedMemory`
- c0229 ..> c0228: `type in writeRelationship`
- c0229 ..> c0228: `type in writeRelationships`
- c0229 ..> c0229: `createOnce() calls recordCreateFailure()`
- c0229 ..> c0229: `execute() calls writeAttachments()`
- c0229 ..> c0229: `execute() calls writeCodeArtifacts()`
- c0229 ..> c0229: `execute() calls writeDocuments()`
- c0229 ..> c0229: `execute() calls writeEntities()`
- c0229 ..> c0229: `execute() calls writeEntityMemoryLinks()`
- c0229 ..> c0229: `execute() calls writeLinkedMemories()`
- c0229 ..> c0229: `execute() calls writeRelationships()`
- c0229 ..> c0229: `writeAttachments() calls attachmentIds()`
- c0229 ..> c0229: `writeAttachments() calls attachmentMemory()`
- c0229 ..> c0229: `writeAttachments() calls attachmentPatch()`
- c0229 ..> c0229: `writeAttachments() calls attachmentsDiffer()`
- c0229 ..> c0229: `writeAttachments() calls requestedAttachmentIds()`
- c0229 ..> c0229: `writeAttachments() calls writeConnection()`
- c0229 ..> c0229: `writeCodeArtifact() calls createOnce()`
- c0229 ..> c0229: `writeCodeArtifacts() calls writeCodeArtifact()`
- c0229 ..> c0229: `writeConnection() calls execute()`
- c0229 ..> c0229: `writeDocument() calls createOnce()`
- c0229 ..> c0229: `writeDocuments() calls writeDocument()`
- c0229 ..> c0229: `writeEntities() calls writeEntity()`
- c0229 ..> c0229: `writeEntity() calls createOnce()`
- c0229 ..> c0229: `writeEntityMemoryLink() calls writeConnection()`
- c0229 ..> c0229: `writeEntityMemoryLinks() calls writeEntityMemoryLink()`
- c0229 ..> c0229: `writeLinkedMemories() calls writeLinkedMemory()`
- c0229 ..> c0229: `writeLinkedMemory() calls writeConnection()`
- c0229 ..> c0229: `writeRelationship() calls createOnce()`
- c0229 ..> c0229: `writeRelationships() calls writeRelationship()`
- c0229 ..> c0230: `type in writeCodeArtifact`
- c0229 ..> c0230: `type in writeDocument`
- c0229 ..> c0230: `type in writeEntity`
- c0229 ..> c0230: `type in writeRelationship`
- c0229 --> c0231: `field client`
- c0229 ..> c0231: `type in constructor`
- c0229 ..> c0232: `attachmentIds() calls uniqueIds()`
- c0229 ..> c0232: `attachmentsDiffer() calls sameIds()`
- c0229 ..> c0232: `createOnce() calls positiveId()`
- c0229 ..> c0232: `execute() calls copyState()`
- c0229 ..> c0232: `execute() calls instructionId()`
- c0229 ..> c0232: `execute() calls normalizedState()`
- c0229 ..> c0232: `requestedAttachmentIds() calls selectedIds()`
- c0229 ..> c0232: `requestedAttachmentIds() calls uniqueIds()`
- c0229 ..> c0232: `writeCodeArtifacts() calls positiveId()`
- c0229 ..> c0232: `writeCodeArtifacts() calls resourceSlots()`
- c0229 ..> c0232: `writeCodeArtifacts() calls stateId()`
- c0229 ..> c0232: `writeCodeArtifacts() calls stateWithNumber()`
- c0229 ..> c0232: `writeDocuments() calls positiveId()`
- c0229 ..> c0232: `writeDocuments() calls resourceSlots()`
- c0229 ..> c0232: `writeDocuments() calls stateId()`
- c0229 ..> c0232: `writeDocuments() calls stateWithNumber()`
- c0229 ..> c0232: `writeEntities() calls positiveId()`
- c0229 ..> c0232: `writeEntities() calls resourceSlots()`
- c0229 ..> c0232: `writeEntities() calls stateId()`
- c0229 ..> c0232: `writeEntities() calls stateWithNumber()`
- c0229 ..> c0232: `writeEntityMemoryLink() calls hasValue()`
- c0229 ..> c0232: `writeEntityMemoryLink() calls stateId()`
- c0229 ..> c0232: `writeLinkedMemory() calls hasValue()`
- c0229 ..> c0232: `writeRelationship() calls stateId()`
- c0229 ..> c0232: `writeRelationships() calls positiveId()`
- c0229 ..> c0232: `writeRelationships() calls resourceSlots()`
- c0229 ..> c0232: `writeRelationships() calls stateId()`
- c0229 ..> c0232: `writeRelationships() calls stateWithNumber()`
- c0229 ..> c0251: `createOnce() calls errorMessage()`
- c0229 ..> c0251: `writeConnection() calls errorMessage()`
- c0229 ..> c0297: `createOnce() calls inspect()`
- c0229 ..> c0297: `writeConnection() calls inspect()`
- c0232 ..> c0004: `resourceSlots() calls set()`
- c0232 ..> c0188: `resourceSlots() calls get()`
- c0232 ..> c0225: `type in instructionId`
- c0232 ..> c0226: `type in receipts`
- c0232 ..> c0226: `type in selectedIds`
- c0232 ..> c0226: `type in stateId`
- c0232 ..> c0226: `type in stateWithNumber`
- c0232 ..> c0228: `type in copyState`
- c0232 ..> c0228: `type in normalizedState`
- c0232 ..> c0230: `type in resourceSlots`
- c0232 ..> c0232: `normalizedState() calls receipts()`
- c0232 ..> c0232: `receipts() calls positiveId()`
- c0232 ..> c0232: `selectedIds() calls positiveId()`
- c0232 ..> c0232: `selectedIds() calls resourceSlots()`
- c0232 ..> c0232: `selectedIds() calls stateId()`
- c0232 ..> c0232: `stateWithNumber() calls positiveId()`
- c0235 ..> c0081: `enqueue() calls enqueue()`
- c0235 ..> c0081: `flush() calls resolve()`
- c0235 ..|> c0233: `implements`
- c0235 --> c0234: `field level`
- c0235 --> c0234: `field options`
- c0235 ..> c0234: `type in constructor`
- c0235 ..> c0234: `type in setLevel`
- c0235 ..> c0235: `close() calls flush()`
- c0235 ..> c0235: `emit() calls enqueue()`
- c0235 ..> c0235: `emit() calls warn()`
- c0235 ..> c0235: `encode() calls fitLine()`
- c0235 ..> c0235: `encode() calls traceLines()`
- c0235 ..> c0235: `enqueue() calls encode()`
- c0235 ..> c0235: `enqueue() calls warn()`
- c0235 ..> c0235: `enqueue() calls write()`
- c0235 ..> c0235: `flush() calls warn()`
- c0235 ..> c0235: `traceLines() calls traceFileCount()`
- c0235 ..> c0235: `write() calls rotate()`
- c0235 ..> c0235: `write() calls traceFileCount()`
- c0235 ..> c0236: `constructor() calls limit()`
- c0235 ..> c0236: `enqueue() calls correlation()`
- c0235 ..> c0236: `enqueue() calls excludeCredentials()`
- c0235 ..> c0236: `fitLine() calls correlation()`
- c0235 ..> c0236: `traceLines() calls correlation()`
- c0235 ..> c0236: `write() calls pruneDirectory()`
- c0235 ..> c0251: `enqueue() calls sanitizeValue()`
- c0236 ..> c0024: `pruneDirectory() calls current()`
- c0236 ..> c0236: `pruneDirectory() calls listLogFiles()`
- c0236 ..> c0236: `pruneDirectory() calls processExited()`
- c0237 ..> c0127: `type in replacementMemoryInput`
- c0237 ..> c0237: `replacementMemoryInput() calls replacementMemoryContext()`
- c0237 ..> c0251: `storedMemoryContext() calls sanitizeText()`
- c0240 --> c0242: `field complete`
- c0241 --> c0238: `field compactedHistory`
- c0241 ..> c0238: `type in constructor`
- c0241 ..> c0238: `type in getCompactedHistory`
- c0241 ..> c0238: `type in prepare`
- c0241 ..> c0238: `type in prepareCapture`
- c0241 ..> c0238: `type in prepareContext`
- c0241 ..> c0241: `prepare() calls prepareContext()`
- c0241 ..> c0241: `prepareCapture() calls outputAllowance()`
- c0241 ..> c0241: `prepareCapture() calls prepareContext()`
- c0241 ..> c0241: `prepareContext() calls applyCondensedSummary()`
- c0241 ..> c0241: `prepareContext() calls applySummary()`
- c0241 ..> c0241: `prepareContext() calls getCompactedHistory()`
- c0241 ..> c0241: `prepareContext() calls outputAllowance()`
- c0241 ..> c0242: `type in prepare`
- c0241 ..> c0242: `type in prepareCapture`
- c0241 ..> c0242: `type in prepareContext`
- c0241 ..> c0243: `applyCondensedSummary() calls compactedSummaryMessage()`
- c0241 ..> c0243: `applyCondensedSummary() calls contextTokens()`
- c0241 ..> c0243: `applyCondensedSummary() calls summaryBudget()`
- c0241 ..> c0243: `applyCondensedSummary() calls textTokens()`
- c0241 ..> c0243: `applySummary() calls compactedSummaryMessage()`
- c0241 ..> c0243: `applySummary() calls contextTokens()`
- c0241 ..> c0243: `constructor() calls compactionSettings()`
- c0241 ..> c0243: `constructor() calls privateContextWindow()`
- c0241 ..> c0243: `outputAllowance() calls resolvedOutputAllowance()`
- c0241 ..> c0243: `prepareContext() calls assertImageSupport()`
- c0241 ..> c0243: `prepareContext() calls condenseMemorySummary()`
- c0241 ..> c0243: `prepareContext() calls contextTokens()`
- c0241 ..> c0243: `prepareContext() calls outputCeiling()`
- c0241 ..> c0243: `prepareContext() calls recentCutIndex()`
- c0241 ..> c0243: `prepareContext() calls shouldCondenseSummary()`
- c0241 ..> c0243: `prepareContext() calls summarizeMemoryHistory()`
- c0241 ..> c0284: `applyCondensedSummary() calls trim()`
- c0241 ..> c0284: `applySummary() calls trim()`
- c0243 ..> c0081: `compactedSummaryMessage() calls now()`
- c0243 ..> c0081: `condenseMemorySummary() calls now()`
- c0243 ..> c0081: `summarizeMemoryHistory() calls now()`
- c0243 ..> c0130: `type in evidencePageContent`
- c0243 ..> c0239: `assertFits() constructs ContextWindowError`
- c0243 ..> c0239: `smallerSummaryBatch() constructs ContextWindowError`
- c0243 ..> c0240: `type in condenseMemorySummary`
- c0243 ..> c0240: `type in summarizeMemoryHistory`
- c0243 ..> c0243: `assertFits() calls contextTokens()`
- c0243 ..> c0243: `condenseMemorySummary() calls assertFits()`
- c0243 ..> c0243: `condenseMemorySummary() calls compactionSettings()`
- c0243 ..> c0243: `condenseMemorySummary() calls privateContextWindow()`
- c0243 ..> c0243: `condenseMemorySummary() calls summaryBudget()`
- c0243 ..> c0243: `contextTokens() calls textTokens()`
- c0243 ..> c0243: `evidenceMessage() calls modelEvidence()`
- c0243 ..> c0243: `evidencePageContent() calls evidenceMessage()`
- c0243 ..> c0243: `modelEvidence() calls objectRecord()`
- c0243 ..> c0243: `outputCeiling() calls validatePositiveSafeInteger()`
- c0243 ..> c0243: `privateContextWindow() calls validatePositiveSafeInteger()`
- c0243 ..> c0243: `recentCutIndex() calls entriesFor()`
- c0243 ..> c0243: `resolvedOutputAllowance() calls assertFits()`
- c0243 ..> c0243: `resolvedOutputAllowance() calls contextTokens()`
- c0243 ..> c0243: `resolvedOutputAllowance() calls outputCeiling()`
- c0243 ..> c0243: `shouldCondenseSummary() calls summaryBudget()`
- c0243 ..> c0243: `shouldCondenseSummary() calls textTokens()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls assertFits()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls assertImageSupport()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls compactionSettings()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls outputCeiling()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls privateContextWindow()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls smallerSummaryBatch()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls summaryBudget()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls summaryEvidence()`
- c0243 ..> c0243: `summarizeMemoryHistory() calls summaryFocusInstructions()`
- c0243 ..> c0243: `summaryBudget() calls summaryReplyAllowance()`
- c0243 ..> c0243: `summaryEvidence() calls evidenceMessage()`
- c0243 ..> c0243: `summaryReplyAllowance() calls outputCeiling()`
- c0243 ..> c0247: `condenseMemorySummary() calls complete()`
- c0243 ..> c0247: `summarizeMemoryHistory() calls complete()`
- c0243 ..> c0251: `compactedSummaryMessage() calls sanitizeText()`
- c0243 ..> c0251: `condenseMemorySummary() calls sanitizeText()`
- c0243 ..> c0251: `evidenceMessage() calls sanitizeValue()`
- c0243 ..> c0251: `summarizeMemoryHistory() calls sanitizeText()`
- c0245 --> c0246: `field modelRegistry`
- c0247 ..> c0081: `complete() calls now()`
- c0247 ..> c0081: `completeAttempt() calls now()`
- c0247 ..> c0081: `completeRequest() calls now()`
- c0247 ..> c0081: `completeWithSubmission() calls now()`
- c0247 ..> c0081: `executeRead() calls now()`
- c0247 ..> c0081: `prepareCapture() calls now()`
- c0247 ..> c0090: `completeWithSubmission() calls mapConcurrent()`
- c0247 --> c0095: `field selection`
- c0247 ..> c0095: `type in constructor`
- c0247 ..> c0102: `completeRequest() calls isRecallConcurrency()`
- c0247 ..|> c0128: `implements`
- c0247 ..> c0132: `type in executeRead`
- c0247 ..> c0133: `type in complete`
- c0247 ..> c0133: `type in completeAttempt`
- c0247 ..> c0133: `type in completeRequest`
- c0247 ..> c0133: `type in completeWithSubmission`
- c0247 ..> c0133: `type in emit`
- c0247 ..> c0133: `type in executeRead`
- c0247 ..> c0133: `type in prepareCapture`
- c0247 ..> c0134: `completeWithSubmission() constructs ModelSubmissionError`
- c0247 ..> c0135: `type in validateSubmission`
- c0247 ..> c0229: `executeRead() calls execute()`
- c0247 --> c0233: `field logger`
- c0247 ..> c0235: `complete() calls emit()`
- c0247 ..> c0235: `completeAttempt() calls emit()`
- c0247 ..> c0235: `completeRequest() calls emit()`
- c0247 ..> c0235: `emit() calls emit()`
- c0247 ..> c0235: `executeRead() calls emit()`
- c0247 ..> c0235: `prepareCapture() calls emit()`
- c0247 ..> c0241: `completeRequest() calls prepareCapture()`
- c0247 ..> c0241: `completeRequest() constructs MemoryTaskContext`
- c0247 ..> c0241: `completeWithSubmission() calls prepare()`
- c0247 ..> c0243: `completeRequest() calls compactedSummaryMessage()`
- c0247 ..> c0243: `completeRequest() calls evidenceMessage()`
- c0247 ..> c0243: `executeRead() calls evidencePageContent()`
- c0247 --> c0244: `field transformHeaders`
- c0247 --> c0246: `field registry`
- c0247 ..> c0246: `type in constructor`
- c0247 ..> c0247: `complete() calls completeRequest()`
- c0247 ..> c0247: `completeAttempt() calls complete()`
- c0247 ..> c0247: `completeRequest() calls completeWithSubmission()`
- c0247 ..> c0247: `completeWithSubmission() calls completeAttempt()`
- c0247 ..> c0247: `completeWithSubmission() calls executeRead()`
- c0247 ..> c0247: `completeWithSubmission() calls validateSubmission()`
- c0247 ..> c0247: `prepareCapture() calls completeRequest()`
- c0247 ..> c0248: `type in constructor`
- c0247 ..> c0249: `type in completeAttempt`
- c0247 ..> c0249: `type in completeWithSubmission`
- c0247 ..> c0249: `type in executeRead`
- c0247 ..> c0250: `complete() calls rejectionText()`
- c0247 ..> c0250: `completeAttempt() calls rejectionText()`
- c0247 ..> c0250: `completeRequest() calls modelLabel()`
- c0247 ..> c0250: `completeRequest() calls requestDeadline()`
- c0247 ..> c0250: `completeRequest() calls requestOptions()`
- c0247 ..> c0250: `completeRequest() calls requestTimeout()`
- c0247 ..> c0250: `completeRequest() calls serializeInput()`
- c0247 ..> c0250: `completeRequest() calls submissionTool()`
- c0247 ..> c0250: `completeRequest() calls throwRequestFailure()`
- c0247 ..> c0250: `completeWithSubmission() calls appendCallCountCorrection()`
- c0247 ..> c0250: `completeWithSubmission() calls ensureCompletionFinished()`
- c0247 ..> c0250: `completeWithSubmission() calls errorToolResult()`
- c0247 ..> c0250: `completeWithSubmission() calls rejectionText()`
- c0247 ..> c0250: `completeWithSubmission() calls sanitizedAssistantForHistory()`
- c0247 ..> c0250: `completeWithSubmission() calls serializeInput()`
- c0247 ..> c0250: `completeWithSubmission() calls submissionTool()`
- c0247 ..> c0250: `completeWithSubmission() calls toolCalls()`
- c0247 ..> c0250: `constructor() calls modelLabel()`
- c0247 ..> c0250: `executeRead() calls errorToolResult()`
- c0247 ..> c0250: `executeRead() calls rejectionText()`
- c0247 ..> c0250: `executeRead() calls serializeInput()`
- c0247 ..> c0250: `executeRead() calls submissionTool()`
- c0247 ..> c0250: `executeRead() calls textBlock()`
- c0247 ..> c0250: `prepareCapture() calls rejectionText()`
- c0247 ..> c0251: `completeRequest() calls sanitizeText()`
- c0247 ..> c0251: `emit() calls sanitizeValue()`
- c0248 --> c0233: `field logger`
- c0248 --> c0244: `field transformHeaders`
- c0250 ..> c0081: `appendCallCountCorrection() calls now()`
- c0250 ..> c0081: `errorToolResult() calls now()`
- c0250 ..> c0095: `type in modelLabel`
- c0250 ..> c0095: `type in modelSelectionFromModel`
- c0250 ..> c0095: `type in resolveMemoryModel`
- c0250 ..> c0132: `type in submissionTool`
- c0250 ..> c0133: `type in ensureCompletionFinished`
- c0250 ..> c0133: `type in requestDeadline`
- c0250 ..> c0133: `type in requestTimeout`
- c0250 ..> c0133: `type in throwRequestFailure`
- c0250 ..> c0135: `type in submissionTool`
- c0250 ..> c0244: `type in requestOptions`
- c0250 ..> c0245: `type in availableMemoryModels`
- c0250 ..> c0246: `type in resolveMemoryModel`
- c0250 ..> c0247: `requestOptions() calls transformHeaders()`
- c0250 ..> c0247: `resolveMemoryModel() constructs PiMemoryModel`
- c0250 ..> c0247: `type in resolveMemoryModel`
- c0250 ..> c0248: `type in resolveMemoryModel`
- c0250 ..> c0249: `type in requestDeadline`
- c0250 ..> c0250: `appendCallCountCorrection() calls errorToolResult()`
- c0250 ..> c0250: `appendCallCountCorrection() calls rejectionText()`
- c0250 ..> c0250: `appendCallCountCorrection() calls sanitizedAssistantForHistory()`
- c0250 ..> c0250: `errorToolResult() calls textBlock()`
- c0250 ..> c0250: `openCodeSessionHeaders() calls isOpenCodeModel()`
- c0250 ..> c0250: `requestOptions() calls openCodeSessionHeaders()`
- c0250 ..> c0250: `sanitizedAssistantForHistory() calls textBlock()`
- c0250 ..> c0251: `appendCallCountCorrection() calls sanitizeText()`
- c0250 ..> c0251: `ensureCompletionFinished() calls sanitizeText()`
- c0250 ..> c0251: `rejectionText() calls errorMessage()`
- c0250 ..> c0251: `sanitizedAssistantForHistory() calls sanitizeText()`
- c0250 ..> c0251: `sanitizedAssistantForHistory() calls sanitizeValue()`
- c0250 ..> c0251: `serializeInput() calls sanitizeText()`
- c0250 ..> c0251: `serializeInput() calls sanitizeValue()`
- c0250 ..> c0251: `throwRequestFailure() calls sanitizeText()`
- c0251 ..> c0251: `errorMessage() calls diagnosticMessage()`
- c0251 ..> c0251: `errorMessage() calls sanitizeText()`
- c0251 ..> c0251: `hasSensitiveData() calls sanitizeText()`
- c0251 ..> c0251: `sanitizeValue() calls sanitizeText()`
- c0251 ..> c0297: `diagnosticMessage() calls inspect()`
- c0254 ..> c0120: `type in initialiseProject`
- c0254 ..> c0120: `type in initialiseProjectForAgent`
- c0254 ..> c0120: `type in promptExistingProject`
- c0254 ..> c0137: `type in existingMapping`
- c0254 ..> c0137: `type in initialiseProject`
- c0254 ..> c0137: `type in initialiseProjectForAgent`
- c0254 ..> c0137: `type in promptExistingProject`
- c0254 ..> c0138: `type in promptNewProject`
- c0254 ..> c0138: `type in validateAgentProjectDetails`
- c0254 ..> c0183: `promptExistingProject() calls notify()`
- c0254 ..> c0188: `initialiseProject() calls createProject()`
- c0254 ..> c0188: `initialiseProject() calls linkProject()`
- c0254 ..> c0188: `initialiseProject() calls listProjects()`
- c0254 ..> c0188: `initialiseProjectForAgent() calls createProject()`
- c0254 ..> c0188: `initialiseProjectForAgent() calls linkProject()`
- c0254 ..> c0188: `initialiseProjectForAgent() calls listProjects()`
- c0254 ..> c0188: `promptExistingProject() calls listProjects()`
- c0254 ..> c0251: `promptExistingProject() calls sanitizeText()`
- c0254 ..> c0251: `promptNewProject() calls sanitizeText()`
- c0254 ..> c0252: `type in initialiseProjectForAgent`
- c0254 ..> c0252: `type in validateAgentProjectDetails`
- c0254 ..> c0253: `existingMapping() constructs ProjectInitError`
- c0254 ..> c0253: `initialiseProject() constructs ProjectInitError`
- c0254 ..> c0253: `initialiseProjectForAgent() constructs ProjectInitError`
- c0254 ..> c0253: `promptExistingProject() constructs ProjectInitError`
- c0254 ..> c0253: `promptNewProject() constructs ProjectInitError`
- c0254 ..> c0253: `validateAgentProjectDetails() constructs ProjectInitError`
- c0254 ..> c0254: `initialiseProject() calls existingMapping()`
- c0254 ..> c0254: `initialiseProject() calls promptExistingProject()`
- c0254 ..> c0254: `initialiseProject() calls promptNewProject()`
- c0254 ..> c0254: `initialiseProjectForAgent() calls existingMapping()`
- c0254 ..> c0254: `initialiseProjectForAgent() calls validateAgentProjectDetails()`
- c0254 ..> c0284: `promptExistingProject() calls trim()`
- c0254 ..> c0284: `promptNewProject() calls trim()`
- c0254 ..> c0284: `validateAgentProjectDetails() calls trim()`
- c0255 ..> c0004: `mutate() calls set()`
- c0255 ..> c0018: `createFileLock() calls open()`
- c0255 ..> c0018: `createFileLock() calls sync()`
- c0255 ..> c0018: `readSnapshot() calls open()`
- c0255 ..> c0018: `storeSnapshot() calls open()`
- c0255 ..> c0018: `storeSnapshot() calls sync()`
- c0255 ..> c0018: `syncDirectory() calls open()`
- c0255 ..> c0018: `syncDirectory() calls sync()`
- c0255 ..> c0018: `writeState() calls open()`
- c0255 ..> c0018: `writeState() calls sync()`
- c0255 ..> c0105: `type in advanceWatermark`
- c0255 ..> c0105: `type in enqueue`
- c0255 ..> c0105: `type in enqueueSnapshot`
- c0255 ..> c0105: `type in reusableHistory`
- c0255 ..> c0109: `type in compactJobSnapshot`
- c0255 ..> c0118: `type in appendInspections`
- c0255 ..> c0137: `type in completeProjectDiscovery`
- c0255 ..> c0143: `type in completeProjectDiscovery`
- c0255 ..> c0143: `type in currentWatermark`
- c0255 ..> c0188: `mutate() calls get()`
- c0255 ..> c0188: `resolveBranchId() calls get()`
- c0255 ..> c0215: `readSnapshot() calls readFile()`
- c0255 ..> c0215: `readState() calls readFile()`
- c0255 ..> c0215: `releaseFileLock() calls readFile()`
- c0255 ..> c0215: `removeAbandonedLock() calls readFile()`
- c0255 ..> c0251: `addConflict() calls sanitizeValue()`
- c0255 ..> c0251: `appendInspections() calls sanitizeValue()`
- c0255 ..> c0255: `acquireFileLock() calls createFileLock()`
- c0255 ..> c0255: `acquireFileLock() calls ensureDirectory()`
- c0255 ..> c0255: `acquireFileLock() calls recoverExistingLock()`
- c0255 ..> c0255: `addConflict() calls mutate()`
- c0255 ..> c0255: `addConflict() calls prune()`
- c0255 ..> c0255: `advanceWatermark() calls mutate()`
- c0255 ..> c0255: `advanceWatermark() calls prune()`
- c0255 ..> c0255: `advanceWatermark() calls updateWatermark()`
- c0255 ..> c0255: `appendInspections() calls readSnapshot()`
- c0255 ..> c0255: `appendInspections() calls storeSnapshot()`
- c0255 ..> c0255: `cancel() calls mutate()`
- c0255 ..> c0255: `checkpoint() calls appendInspections()`
- c0255 ..> c0255: `checkpoint() calls applyCheckpointPatch()`
- c0255 ..> c0255: `checkpoint() calls compactJobSnapshot()`
- c0255 ..> c0255: `checkpoint() calls hydrateJob()`
- c0255 ..> c0255: `checkpoint() calls mutate()`
- c0255 ..> c0255: `checkpoint() calls pruneFailedJobs()`
- c0255 ..> c0255: `checkpoint() calls recordCompletedCapture()`
- c0255 ..> c0255: `checkpoint() calls releaseTerminalSnapshot()`
- c0255 ..> c0255: `claimNext() calls claimJob()`
- c0255 ..> c0255: `claimNext() calls defaultIdentity()`
- c0255 ..> c0255: `claimNext() calls hydrateJob()`
- c0255 ..> c0255: `claimNext() calls matchesBranch()`
- c0255 ..> c0255: `claimNext() calls now()`
- c0255 ..> c0255: `claimNext() calls runningJobCanBeRecovered()`
- c0255 ..> c0255: `collectSnapshots() calls now()`
- c0255 ..> c0255: `collectSnapshots() calls snapshotPath()`
- c0255 ..> c0255: `collectSnapshots() calls syncDirectory()`
- c0255 ..> c0255: `compactJobSnapshot() calls hydrateJob()`
- c0255 ..> c0255: `compactJobSnapshot() calls storeSnapshot()`
- c0255 ..> c0255: `complete() calls checkpoint()`
- c0255 ..> c0255: `completeProjectDiscovery() calls defaultIdentity()`
- c0255 ..> c0255: `completeProjectDiscovery() calls mutate()`
- c0255 ..> c0255: `createFileLock() calls close()`
- c0255 ..> c0255: `createFileLock() calls releaseFileLock()`
- c0255 ..> c0255: `currentWatermark() calls getWatermark()`
- c0255 ..> c0255: `enqueue() calls mutate()`
- c0255 ..> c0255: `enqueue() calls prune()`
- c0255 ..> c0255: `enqueue() calls reusableHistory()`
- c0255 ..> c0255: `enqueue() calls updateWatermark()`
- c0255 ..> c0255: `enqueueSnapshot() calls enqueue()`
- c0255 ..> c0255: `getConflict() calls readState()`
- c0255 ..> c0255: `getJob() calls hydrateJob()`
- c0255 ..> c0255: `getJob() calls mutate()`
- c0255 ..> c0255: `getWatermark() calls readState()`
- c0255 ..> c0255: `hasClaimableWork() calls matchesBranch()`
- c0255 ..> c0255: `hasClaimableWork() calls mutate()`
- c0255 ..> c0255: `hasClaimableWork() calls now()`
- c0255 ..> c0255: `hasClaimableWork() calls runningJobCanBeRecovered()`
- c0255 ..> c0255: `hydrateJob() calls readSnapshot()`
- c0255 ..> c0255: `listJobMetadata() calls mutate()`
- c0255 ..> c0255: `listJobs() calls hydrateJob()`
- c0255 ..> c0255: `listJobs() calls mutate()`
- c0255 ..> c0255: `listPending() calls defaultIdentity()`
- c0255 ..> c0255: `listPending() calls hydrateJob()`
- c0255 ..> c0255: `listPending() calls mutate()`
- c0255 ..> c0255: `listPendingConflicts() calls pendingConflicts()`
- c0255 ..> c0255: `markConflictHandedOff() calls defaultIdentity()`
- c0255 ..> c0255: `markConflictHandedOff() calls getConflict()`
- c0255 ..> c0255: `markConflictHandedOff() calls mutate()`
- c0255 ..> c0255: `markConflictHandedOff() calls withWorkerLock()`
- c0255 ..> c0255: `mutate() calls pruneFailedJobs()`
- c0255 ..> c0255: `mutate() calls readState()`
- c0255 ..> c0255: `mutate() calls withMutationFileLock()`
- c0255 ..> c0255: `mutate() calls writeState()`
- c0255 ..> c0255: `pendingConflicts() calls readState()`
- c0255 ..> c0255: `prune() calls now()`
- c0255 ..> c0255: `readSnapshot() calls close()`
- c0255 ..> c0255: `readSnapshot() calls snapshotPath()`
- c0255 ..> c0255: `recordCompletedCapture() calls hydrateJob()`
- c0255 ..> c0255: `recordCompletedCapture() calls readSnapshot()`
- c0255 ..> c0255: `recordCompletedCapture() calls storeSnapshot()`
- c0255 ..> c0255: `recoverExistingLock() calls removeAbandonedLock()`
- c0255 ..> c0255: `refreshCaptureHistory() calls compactJobSnapshot()`
- c0255 ..> c0255: `refreshCaptureHistory() calls hydrateJob()`
- c0255 ..> c0255: `refreshCaptureHistory() calls mutate()`
- c0255 ..> c0255: `refreshCaptureHistory() calls reusableHistory()`
- c0255 ..> c0255: `releaseProgress() calls mutate()`
- c0255 ..> c0255: `removeAbandonedLock() calls now()`
- c0255 ..> c0255: `resolveBranchId() calls readState()`
- c0255 ..> c0255: `reusableHistory() calls readSnapshot()`
- c0255 ..> c0255: `storeSnapshot() calls close()`
- c0255 ..> c0255: `storeSnapshot() calls readSnapshot()`
- c0255 ..> c0255: `storeSnapshot() calls snapshotPath()`
- c0255 ..> c0255: `storeSnapshot() calls syncDirectory()`
- c0255 ..> c0255: `syncDirectory() calls close()`
- c0255 ..> c0255: `updateConflict() calls mutate()`
- c0255 ..> c0255: `withFileLock() calls acquireFileLock()`
- c0255 ..> c0255: `withMutationFileLock() calls withFileLock()`
- c0255 ..> c0255: `withWorkerLock() calls acquireFileLock()`
- c0255 ..> c0255: `writeState() calls close()`
- c0255 ..> c0255: `writeState() calls collectSnapshots()`
- c0255 ..> c0255: `writeState() calls ensureDirectory()`
- c0255 ..> c0255: `writeState() calls pruneFailedJobs()`
- c0255 ..> c0255: `writeState() calls releaseTerminalSnapshot()`
- c0255 ..> c0255: `writeState() calls storeSnapshot()`
- c0255 ..> c0255: `writeState() calls syncDirectory()`
- c0255 ..> c0256: `type in constructor`
- c0255 ..> c0257: `type in acquireFileLock`
- c0255 ..> c0257: `type in createFileLock`
- c0255 ..> c0259: `type in addConflict`
- c0255 ..> c0259: `type in getConflict`
- c0255 ..> c0259: `type in listPendingConflicts`
- c0255 ..> c0259: `type in pendingConflicts`
- c0255 ..> c0259: `type in updateConflict`
- c0255 ..> c0260: `acquireFileLock() constructs QueueBusyError`
- c0255 ..> c0260: `removeAbandonedLock() constructs QueueBusyError`
- c0255 ..> c0260: `withMutationFileLock() constructs QueueBusyError`
- c0255 ..> c0261: `type in applyCheckpointPatch`
- c0255 ..> c0261: `type in checkpoint`
- c0255 ..> c0262: `type in enqueue`
- c0255 ..> c0262: `type in enqueueSnapshot`
- c0255 ..> c0263: `type in claimNext`
- c0255 ..> c0263: `type in defaultIdentity`
- c0255 ..> c0263: `type in hasClaimableWork`
- c0255 ..> c0263: `type in listJobMetadata`
- c0255 ..> c0263: `type in listJobs`
- c0255 ..> c0263: `type in listPending`
- c0255 ..> c0263: `type in listPendingConflicts`
- c0255 ..> c0263: `type in pendingConflicts`
- c0255 ..> c0263: `type in withWorkerLock`
- c0255 ..> c0264: `type in checkpoint`
- c0255 ..> c0264: `type in claimJob`
- c0255 ..> c0264: `type in claimNext`
- c0255 ..> c0264: `type in complete`
- c0255 ..> c0264: `type in getJob`
- c0255 ..> c0264: `type in hydrateJob`
- c0255 ..> c0264: `type in listJobs`
- c0255 ..> c0264: `type in listPending`
- c0255 ..> c0264: `type in matchesBranch`
- c0255 ..> c0264: `type in refreshCaptureHistory`
- c0255 ..> c0264: `type in runningJobCanBeRecovered`
- c0255 ..> c0265: `type in listJobMetadata`
- c0255 ..> c0267: `type in collectSnapshots`
- c0255 ..> c0267: `type in mutate`
- c0255 ..> c0267: `type in prune`
- c0255 ..> c0267: `type in pruneFailedJobs`
- c0255 ..> c0267: `type in readState`
- c0255 ..> c0267: `type in recordCompletedCapture`
- c0255 ..> c0267: `type in releaseTerminalSnapshot`
- c0255 ..> c0267: `type in updateWatermark`
- c0255 ..> c0267: `type in writeState`
- c0255 ..> c0268: `type in advanceWatermark`
- c0255 ..> c0268: `type in currentWatermark`
- c0255 ..> c0268: `type in getWatermark`
- c0255 ..> c0268: `type in reusableHistory`
- c0255 ..> c0268: `type in updateWatermark`
- c0255 ..> c0269: `type in readSnapshot`
- c0255 ..> c0269: `type in reusableHistory`
- c0255 ..> c0269: `type in storeSnapshot`
- c0255 ..> c0270: `type in appendInspections`
- c0255 ..> c0270: `type in applyCheckpointPatch`
- c0255 ..> c0270: `type in compactJobSnapshot`
- c0255 ..> c0270: `type in hydrateJob`
- c0255 ..> c0270: `type in recordCompletedCapture`
- c0255 ..> c0270: `type in releaseTerminalSnapshot`
- c0255 ..> c0272: `type in advanceWatermark`
- c0255 ..> c0272: `type in updateWatermark`
- c0255 ..> c0273: `addConflict() calls jsonSnapshot()`
- c0255 ..> c0273: `addConflict() calls nowIso()`
- c0255 ..> c0273: `addConflict() calls scrubDiagnostic()`
- c0255 ..> c0273: `advanceWatermark() calls dedupeKey()`
- c0255 ..> c0273: `advanceWatermark() calls jsonSnapshot()`
- c0255 ..> c0273: `appendInspections() calls jsonSnapshot()`
- c0255 ..> c0273: `appendInspections() calls validateInspectionEntry()`
- c0255 ..> c0273: `applyCheckpointPatch() calls jsonSnapshot()`
- c0255 ..> c0273: `applyCheckpointPatch() calls nowIso()`
- c0255 ..> c0273: `applyCheckpointPatch() calls scrubDiagnostic()`
- c0255 ..> c0273: `cancel() calls nowIso()`
- c0255 ..> c0273: `cancel() calls scrubDiagnostic()`
- c0255 ..> c0273: `checkpoint() calls releaseCompletedArtifacts()`
- c0255 ..> c0273: `claimJob() calls nowIso()`
- c0255 ..> c0273: `claimNext() calls identityMatches()`
- c0255 ..> c0273: `claimNext() calls interruptedWrite()`
- c0255 ..> c0273: `collectSnapshots() calls historyCaches()`
- c0255 ..> c0273: `completeProjectDiscovery() calls identityMatches()`
- c0255 ..> c0273: `createFileLock() calls nowIso()`
- c0255 ..> c0273: `enqueue() calls contextKey()`
- c0255 ..> c0273: `enqueue() calls dedupeKey()`
- c0255 ..> c0273: `enqueue() calls jobIdFor()`
- c0255 ..> c0273: `enqueue() calls jsonSnapshot()`
- c0255 ..> c0273: `enqueue() calls nowIso()`
- c0255 ..> c0273: `getConflict() calls jsonSnapshot()`
- c0255 ..> c0273: `getWatermark() calls contextKey()`
- c0255 ..> c0273: `getWatermark() calls jsonSnapshot()`
- c0255 ..> c0273: `getWatermark() calls nowIso()`
- c0255 ..> c0273: `hasClaimableWork() calls identityMatches()`
- c0255 ..> c0273: `hasClaimableWork() calls interruptedWrite()`
- c0255 ..> c0273: `hydrateJob() calls jsonSnapshot()`
- c0255 ..> c0273: `listJobMetadata() calls identityMatches()`
- c0255 ..> c0273: `listJobs() calls identityMatches()`
- c0255 ..> c0273: `listPending() calls identityMatches()`
- c0255 ..> c0273: `markConflictHandedOff() calls conflictIdentityMatches()`
- c0255 ..> c0273: `markConflictHandedOff() calls interruptedWrite()`
- c0255 ..> c0273: `markConflictHandedOff() calls nowIso()`
- c0255 ..> c0273: `pendingConflicts() calls conflictIdentityMatches()`
- c0255 ..> c0273: `pendingConflicts() calls jsonSnapshot()`
- c0255 ..> c0273: `prune() calls clearHistoryCache()`
- c0255 ..> c0273: `prune() calls contextKey()`
- c0255 ..> c0273: `prune() calls historyCaches()`
- c0255 ..> c0273: `prune() calls setHistoryCaches()`
- c0255 ..> c0273: `prune() calls shouldRetain()`
- c0255 ..> c0273: `readState() calls normaliseState()`
- c0255 ..> c0273: `recordCompletedCapture() calls contextKey()`
- c0255 ..> c0273: `recordCompletedCapture() calls cursorComparison()`
- c0255 ..> c0273: `recordCompletedCapture() calls historyCaches()`
- c0255 ..> c0273: `recordCompletedCapture() calls nowIso()`
- c0255 ..> c0273: `recordCompletedCapture() calls orderedSourceEntryIds()`
- c0255 ..> c0273: `recordCompletedCapture() calls setHistoryCaches()`
- c0255 ..> c0273: `recordCompletedCapture() calls summaryCursor()`
- c0255 ..> c0273: `recordCompletedCapture() calls summaryTextDigest()`
- c0255 ..> c0273: `refreshCaptureHistory() calls contextKey()`
- c0255 ..> c0273: `refreshCaptureHistory() calls cursorComparison()`
- c0255 ..> c0273: `refreshCaptureHistory() calls interruptedWrite()`
- c0255 ..> c0273: `refreshCaptureHistory() calls orderedSourceEntryIds()`
- c0255 ..> c0273: `refreshCaptureHistory() calls recordId()`
- c0255 ..> c0273: `refreshCaptureHistory() calls summaryTextDigest()`
- c0255 ..> c0273: `releaseProgress() calls nowIso()`
- c0255 ..> c0273: `removeAbandonedLock() calls isProcessAlive()`
- c0255 ..> c0273: `resolveBranchId() calls contextKey()`
- c0255 ..> c0273: `reusableHistory() calls diagnosticError()`
- c0255 ..> c0273: `reusableHistory() calls historyCaches()`
- c0255 ..> c0273: `reusableHistory() calls orderedSourceEntryIds()`
- c0255 ..> c0273: `reusableHistory() calls setHistoryCaches()`
- c0255 ..> c0273: `runningJobCanBeRecovered() calls isProcessAlive()`
- c0255 ..> c0273: `updateConflict() calls jsonSnapshot()`
- c0255 ..> c0273: `updateConflict() calls nowIso()`
- c0255 ..> c0273: `updateWatermark() calls contextKey()`
- c0255 ..> c0273: `updateWatermark() calls nowIso()`
- c0255 ..> c0273: `writeState() calls releaseCompletedArtifacts()`
- c0255 ..> c0284: `reusableHistory() calls trim()`
- c0255 ..> c0293: `compactJobSnapshot() calls compactCaptureSnapshot()`
- c0255 ..> c0293: `enqueue() calls reuseCaptureHistory()`
- c0255 ..> c0293: `enqueue() calls sanitizeCaptureSnapshot()`
- c0255 ..> c0293: `refreshCaptureHistory() calls captureConversation()`
- c0255 ..> c0293: `writeState() calls sanitizeCaptureSnapshot()`
- c0259 --> c0118: `field replacement`
- c0259 --> c0127: `field replacement`
- c0259 --> c0143: `field context`
- c0259 --> c0263: `field binding`
- c0259 --> c0271: `field supersession`
- c0261 --> c0109: `field compactedConversation`
- c0261 --> c0118: `field inspectionEntries`
- c0261 --> c0266: `field status`
- c0261 --> c0271: `field supersession`
- c0264 --> c0105: `field snapshot`
- c0264 --> c0263: `field binding`
- c0264 --> c0266: `field status`
- c0264 --> c0271: `field supersession`
- c0265 --> c0105: `field snapshot`
- c0267 --> c0259: `field conflicts`
- c0267 --> c0268: `field watermarks`
- c0267 --> c0270: `field jobs`
- c0268 --> c0258: `field historyAlternatives`
- c0270 --|> c0264: `inherits`
- c0273 ..> c0105: `type in dedupeKey`
- c0273 ..> c0105: `type in orderedSourceEntryIds`
- c0273 ..> c0105: `type in summaryCursor`
- c0273 ..> c0118: `type in validateInspectionEntry`
- c0273 ..> c0188: `releaseCompletedArtifacts() calls get()`
- c0273 ..> c0251: `scrubDiagnostic() calls sanitizeText()`
- c0273 ..> c0255: `nowIso() calls now()`
- c0273 ..> c0258: `type in historyCaches`
- c0273 ..> c0258: `type in setHistoryCaches`
- c0273 ..> c0259: `type in conflictIdentityMatches`
- c0273 ..> c0263: `type in conflictIdentityMatches`
- c0273 ..> c0263: `type in identityMatches`
- c0273 ..> c0264: `type in identityMatches`
- c0273 ..> c0264: `type in interruptedWrite`
- c0273 ..> c0267: `type in normaliseState`
- c0273 ..> c0268: `type in clearHistoryCache`
- c0273 ..> c0268: `type in historyCaches`
- c0273 ..> c0268: `type in setHistoryCaches`
- c0273 ..> c0270: `type in releaseCompletedArtifacts`
- c0273 ..> c0273: `conflictIdentityMatches() calls identityMatches()`
- c0273 ..> c0273: `interruptedWrite() calls outcomeRecord()`
- c0273 ..> c0273: `releaseCompletedArtifacts() calls outcomeRecord()`
- c0273 ..> c0273: `releaseCompletedArtifacts() calls scrubDiagnostic()`
- c0273 ..> c0273: `setHistoryCaches() calls clearHistoryCache()`
- c0273 ..> c0273: `summaryCursor() calls orderedSourceEntryIds()`
- c0275 --> c0137: `field projects`
- c0275 --> c0140: `field scope`
- c0275 --> c0143: `field context`
- c0277 --> c0118: `field sessionContext`
- c0277 --> c0133: `field diagnosticContext`
- c0277 --> c0137: `field projects`
- c0277 --> c0140: `field scope`
- c0277 --> c0143: `field context`
- c0277 --> c0276: `field onPlan`
- c0278 --> c0140: `field scope`
- c0279 ..> c0024: `resultWithKnowledge() calls visible()`
- c0279 ..> c0090: `searchMemories() calls mapConcurrent()`
- c0279 ..> c0102: `constructor() calls isRecallConcurrency()`
- c0279 ..> c0102: `deeper() calls resolveScope()`
- c0279 ..> c0102: `recall() calls resolveScope()`
- c0279 --> c0120: `field client`
- c0279 ..> c0120: `type in constructor`
- c0279 ..> c0125: `type in memoryInScope`
- c0279 ..> c0125: `type in optionalKnowledge`
- c0279 --> c0128: `field model`
- c0279 ..> c0128: `type in constructor`
- c0279 ..> c0132: `type in recallReadTool`
- c0279 ..> c0137: `type in matchResolution`
- c0279 ..> c0137: `type in resolveScope`
- c0279 ..> c0140: `type in empty`
- c0279 ..> c0140: `type in memoryInScope`
- c0279 ..> c0140: `type in optionalKnowledge`
- c0279 ..> c0140: `type in requestsDifferentProject`
- c0279 ..> c0140: `type in resolveScope`
- c0279 ..> c0140: `type in searchMemories`
- c0279 ..> c0140: `type in searchRequest`
- c0279 ..> c0141: `type in searchRequest`
- c0279 ..> c0143: `type in contextProjectResolution`
- c0279 ..> c0143: `type in resolveScope`
- c0279 ..> c0143: `type in searchRequest`
- c0279 ..> c0188: `deeper() calls search()`
- c0279 ..> c0188: `resolveScope() calls listProjects()`
- c0279 ..> c0188: `searchMemories() calls search()`
- c0279 ..> c0199: `type in optionalKnowledge`
- c0279 ..> c0199: `type in resultWithKnowledge`
- c0279 --> c0200: `field knowledge`
- c0279 ..> c0200: `constructor() constructs KnowledgeReadService`
- c0279 ..> c0200: `optionalKnowledge() calls expand()`
- c0279 ..> c0215: `recallReadTool() calls executeKnowledgeRead()`
- c0279 ..> c0247: `recall() calls complete()`
- c0279 ..> c0251: `deeper() calls sanitizeText()`
- c0279 ..> c0251: `finishReview() calls sanitizeText()`
- c0279 ..> c0251: `optionalKnowledge() calls errorMessage()`
- c0279 ..> c0251: `plannerInput() calls sanitizeText()`
- c0279 ..> c0251: `queryContext() calls sanitizeText()`
- c0279 ..> c0251: `recall() calls sanitizeText()`
- c0279 ..> c0251: `recall() calls sanitizeValue()`
- c0279 ..> c0251: `searchFailure() calls errorMessage()`
- c0279 ..> c0251: `searchFailure() calls sanitizeValue()`
- c0279 ..> c0274: `type in authorizeProjectSelection`
- c0279 ..> c0274: `type in ensureLive`
- c0279 ..> c0274: `type in finishFailure`
- c0279 ..> c0274: `type in searchMemories`
- c0279 ..> c0275: `type in deeper`
- c0279 ..> c0276: `type in authorizeProjectSelection`
- c0279 ..> c0276: `type in queryContext`
- c0279 ..> c0276: `type in requestsDifferentProject`
- c0279 ..> c0276: `type in searchMemories`
- c0279 ..> c0276: `type in searchRequest`
- c0279 ..> c0277: `type in authorizeProjectSelection`
- c0279 ..> c0277: `type in finishFailure`
- c0279 ..> c0277: `type in plannerInput`
- c0279 ..> c0277: `type in recall`
- c0279 ..> c0277: `type in recallReadTool`
- c0279 ..> c0277: `type in requestsDifferentProject`
- c0279 ..> c0277: `type in searchMemories`
- c0279 ..> c0278: `type in deeper`
- c0279 ..> c0278: `type in empty`
- c0279 ..> c0278: `type in finishFailure`
- c0279 ..> c0278: `type in finishReview`
- c0279 ..> c0278: `type in recall`
- c0279 ..> c0278: `type in recallReadTool`
- c0279 ..> c0278: `type in resultWithKnowledge`
- c0279 ..> c0279: `authorizeProjectSelection() calls requestsDifferentProject()`
- c0279 ..> c0279: `circuitOpen() calls now()`
- c0279 ..> c0279: `deeper() calls circuitOpen()`
- c0279 ..> c0279: `deeper() calls empty()`
- c0279 ..> c0279: `deeper() calls memoryInScope()`
- c0279 ..> c0279: `deeper() calls optionalKnowledge()`
- c0279 ..> c0279: `deeper() calls recordFailure()`
- c0279 ..> c0279: `deeper() calls recordSuccess()`
- c0279 ..> c0279: `deeper() calls resultWithKnowledge()`
- c0279 ..> c0279: `finishFailure() calls empty()`
- c0279 ..> c0279: `finishFailure() calls recordFailure()`
- c0279 ..> c0279: `finishReview() calls recordFailure()`
- c0279 ..> c0279: `finishReview() calls recordSuccess()`
- c0279 ..> c0279: `recall() calls authorizeProjectSelection()`
- c0279 ..> c0279: `recall() calls circuitOpen()`
- c0279 ..> c0279: `recall() calls empty()`
- c0279 ..> c0279: `recall() calls ensureLive()`
- c0279 ..> c0279: `recall() calls finishFailure()`
- c0279 ..> c0279: `recall() calls finishReview()`
- c0279 ..> c0279: `recall() calls memoryInScope()`
- c0279 ..> c0279: `recall() calls optionalKnowledge()`
- c0279 ..> c0279: `recall() calls plannerInput()`
- c0279 ..> c0279: `recall() calls recallReadTool()`
- c0279 ..> c0279: `recall() calls recordSuccess()`
- c0279 ..> c0279: `recall() calls resultWithKnowledge()`
- c0279 ..> c0279: `recall() calls searchMemories()`
- c0279 ..> c0279: `recall() calls searchRequest()`
- c0279 ..> c0279: `recordFailure() calls now()`
- c0279 ..> c0279: `resolveScope() calls contextProjectResolution()`
- c0279 ..> c0279: `resolveScope() calls matchResolution()`
- c0279 ..> c0279: `searchMemories() calls ensureLive()`
- c0279 ..> c0279: `searchMemories() calls searchFailure()`
- c0279 ..> c0279: `searchMemories() calls searchRequest()`
- c0279 ..> c0279: `searchRequest() calls queryContext()`
- c0279 ..> c0280: `type in constructor`
- c0279 ..> c0281: `finishReview() constructs ReviewValidationError`
- c0279 ..> c0282: `type in contextProjectResolution`
- c0279 ..> c0282: `type in matchResolution`
- c0279 ..> c0282: `type in recallReadTool`
- c0279 ..> c0282: `type in resolveScope`
- c0279 ..> c0282: `type in searchMemories`
- c0279 ..> c0282: `type in searchRequest`
- c0279 ..> c0283: `type in searchMemories`
- c0279 ..> c0284: `authorizeProjectSelection() calls raceAbort()`
- c0279 ..> c0284: `deeper() calls createDeadlineSignal()`
- c0279 ..> c0284: `deeper() calls failureReason()`
- c0279 ..> c0284: `deeper() calls formatRecall()`
- c0279 ..> c0284: `deeper() calls isForgetfulResponseError()`
- c0279 ..> c0284: `deeper() calls raceAbort()`
- c0279 ..> c0284: `deeper() calls trim()`
- c0279 ..> c0284: `ensureLive() calls abortError()`
- c0279 ..> c0284: `finishFailure() calls failureReason()`
- c0279 ..> c0284: `finishFailure() calls submissionAttemptTrace()`
- c0279 ..> c0284: `finishReview() calls parseReview()`
- c0279 ..> c0284: `finishReview() calls reviewMismatchDirection()`
- c0279 ..> c0284: `finishReview() calls reviewSources()`
- c0279 ..> c0284: `finishReview() calls reviewValidationDebug()`
- c0279 ..> c0284: `finishReview() calls sourceLabels()`
- c0279 ..> c0284: `finishReview() calls submissionAttemptTrace()`
- c0279 ..> c0284: `optionalKnowledge() calls raceAbort()`
- c0279 ..> c0284: `plannerInput() calls availableProjects()`
- c0279 ..> c0284: `recall() calls boundDebugText()`
- c0279 ..> c0284: `recall() calls createDeadlineSignal()`
- c0279 ..> c0284: `recall() calls formatRecall()`
- c0279 ..> c0284: `recall() calls parsePlan()`
- c0279 ..> c0284: `recall() calls raceAbort()`
- c0279 ..> c0284: `recall() calls recallReviewSubmission()`
- c0279 ..> c0284: `recall() calls reviewSources()`
- c0279 ..> c0284: `recall() calls sanitizePolicy()`
- c0279 ..> c0284: `recall() calls submissionAttemptTrace()`
- c0279 ..> c0284: `recall() calls trim()`
- c0279 ..> c0284: `recallReadTool() calls abortError()`
- c0279 ..> c0284: `recallReadTool() calls reviewSources()`
- c0279 ..> c0284: `resolveScope() calls availableProjects()`
- c0279 ..> c0284: `searchMemories() calls exceptionDiagnostic()`
- c0279 ..> c0284: `searchMemories() calls isAbort()`
- c0279 ..> c0284: `searchMemories() calls raceAbort()`
- c0279 ..> c0284: `searchRequest() calls repoAwareQuery()`
- c0282 --> c0137: `field project`
- c0283 --> c0125: `field memories`
- c0284 ..> c0004: `availableProjects() calls set()`
- c0284 ..> c0125: `type in formatRecall`
- c0284 ..> c0125: `type in validateMemory`
- c0284 ..> c0135: `type in recallReviewSubmission`
- c0284 ..> c0137: `type in availableProjects`
- c0284 ..> c0143: `type in availableProjects`
- c0284 ..> c0143: `type in repoAwareQuery`
- c0284 ..> c0143: `type in repositoryIdentity`
- c0284 ..> c0199: `type in formatRecall`
- c0284 ..> c0251: `exceptionDiagnostic() calls sanitizeText()`
- c0284 ..> c0251: `formatRecall() calls sanitizeText()`
- c0284 ..> c0251: `parseReview() calls sanitizeText()`
- c0284 ..> c0251: `plannerString() calls sanitizeText()`
- c0284 ..> c0251: `repoAwareQuery() calls sanitizeText()`
- c0284 ..> c0251: `repositoryIdentity() calls sanitizeText()`
- c0284 ..> c0251: `reviewMismatchDirection() calls sanitizeText()`
- c0284 ..> c0251: `reviewerOutputText() calls sanitizeText()`
- c0284 ..> c0251: `reviewerOutputText() calls sanitizeValue()`
- c0284 ..> c0251: `sanitizePolicy() calls sanitizeText()`
- c0284 ..> c0251: `submissionAttemptTrace() calls sanitizeText()`
- c0284 ..> c0274: `type in createDeadlineSignal`
- c0284 ..> c0274: `type in failureReason`
- c0284 ..> c0276: `type in parsePlan`
- c0284 ..> c0278: `type in parseReview`
- c0284 ..> c0278: `type in recallReviewSubmission`
- c0284 ..> c0278: `type in reviewSources`
- c0284 ..> c0278: `type in reviewValidationDebug`
- c0284 ..> c0279: `createDeadlineSignal() calls now()`
- c0284 ..> c0284: `createDeadlineSignal() calls exceptionDiagnostic()`
- c0284 ..> c0284: `formatRecall() calls trim()`
- c0284 ..> c0284: `parseEntities() calls plannerString()`
- c0284 ..> c0284: `parsePlan() calls isObject()`
- c0284 ..> c0284: `parsePlan() calls parseEntities()`
- c0284 ..> c0284: `parsePlan() calls parseQueries()`
- c0284 ..> c0284: `parsePlan() calls plannerString()`
- c0284 ..> c0284: `parsePlan() calls positiveInteger()`
- c0284 ..> c0284: `parseQueries() calls plannerString()`
- c0284 ..> c0284: `parseReview() calls isObject()`
- c0284 ..> c0284: `parseReview() calls reviewSources()`
- c0284 ..> c0284: `parseReview() calls sourceLabels()`
- c0284 ..> c0284: `parseReview() calls trim()`
- c0284 ..> c0284: `plannerString() calls trim()`
- c0284 ..> c0284: `raceAbort() calls abortError()`
- c0284 ..> c0284: `repoAwareQuery() calls repositoryIdentity()`
- c0284 ..> c0284: `repoAwareQuery() calls trim()`
- c0284 ..> c0284: `repositoryIdentity() calls trim()`
- c0284 ..> c0284: `reviewMismatchDirection() calls isObject()`
- c0284 ..> c0284: `reviewMismatchDirection() calls trim()`
- c0284 ..> c0284: `reviewValidationDebug() calls boundDebugText()`
- c0284 ..> c0284: `reviewValidationDebug() calls reviewSources()`
- c0284 ..> c0284: `reviewValidationDebug() calls reviewerOutputText()`
- c0284 ..> c0284: `reviewValidationDebug() calls sourceLabels()`
- c0284 ..> c0284: `submissionAttemptTrace() calls trim()`
- c0284 ..> c0284: `validateMemory() calls isObject()`
- c0285 ..> c0284: `repositoryName() calls trim()`
- c0287 ..> c0286: `type in buildSetupPrompt`
- c0287 ..> c0286: `type in promptSetupHelp`
- c0288 --|> c0105: `inherits`
- c0290 --> c0104: `field mode`
- c0290 --> c0140: `field scope`
- c0290 --> c0143: `field context`
- c0290 --> c0292: `field session`
- c0291 --> c0288: `field snapshot`
- c0293 ..> c0103: `type in captureSummaryRecord`
- c0293 ..> c0103: `type in reuseCaptureHistory`
- c0293 ..> c0105: `type in captureConversation`
- c0293 ..> c0105: `type in compactCaptureSnapshot`
- c0293 ..> c0105: `type in reuseCaptureHistory`
- c0293 ..> c0105: `type in sanitizeCaptureSnapshot`
- c0293 ..> c0109: `type in compactCaptureSnapshot`
- c0293 ..> c0118: `type in collectEvidence`
- c0293 ..> c0118: `type in evidenceForEntry`
- c0293 ..> c0118: `type in toolEvidence`
- c0293 ..> c0251: `captureSummaryRecord() calls sanitizeText()`
- c0293 ..> c0251: `compactCaptureSnapshot() calls sanitizeText()`
- c0293 ..> c0251: `conversationForEntry() calls isMemoryOperation()`
- c0293 ..> c0251: `safeText() calls sanitizeText()`
- c0293 ..> c0251: `sanitizeCaptureSnapshot() calls sanitizeValue()`
- c0293 ..> c0251: `sanitizeConversation() calls sanitizeText()`
- c0293 ..> c0251: `sanitizeConversation() calls sanitizeValue()`
- c0293 ..> c0251: `toolEvidence() calls isMemoryOperation()`
- c0293 ..> c0251: `toolEvidence() calls sanitizeValue()`
- c0293 ..> c0284: `compactCaptureSnapshot() calls trim()`
- c0293 ..> c0284: `safeText() calls trim()`
- c0293 ..> c0289: `type in asMessage`
- c0293 ..> c0289: `type in lastAssistantEntry`
- c0293 ..> c0289: `type in toolEvidence`
- c0293 ..> c0290: `type in buildCaptureSnapshot`
- c0293 ..> c0290: `type in collectEvidence`
- c0293 ..> c0290: `type in toolEvidence`
- c0293 ..> c0291: `type in buildCaptureSnapshot`
- c0293 ..> c0293: `asMessage() calls isRecord()`
- c0293 ..> c0293: `buildCaptureSnapshot() calls collectEvidence()`
- c0293 ..> c0293: `buildCaptureSnapshot() calls deltaStartIndex()`
- c0293 ..> c0293: `buildCaptureSnapshot() calls lastAssistantEntry()`
- c0293 ..> c0293: `buildCaptureSnapshot() calls rootId()`
- c0293 ..> c0293: `buildCaptureSnapshot() calls snapshotId()`
- c0293 ..> c0293: `captureConversation() calls isRecord()`
- c0293 ..> c0293: `collectEvidence() calls evidenceForEntry()`
- c0293 ..> c0293: `compactCaptureSnapshot() calls captureConversation()`
- c0293 ..> c0293: `compactCaptureSnapshot() calls captureSummaryRecord()`
- c0293 ..> c0293: `compactCaptureSnapshot() calls isRecord()`
- c0293 ..> c0293: `contentText() calls isRecord()`
- c0293 ..> c0293: `conversationForEntry() calls asMessage()`
- c0293 ..> c0293: `conversationForEntry() calls isRecord()`
- c0293 ..> c0293: `conversationForEntry() calls sanitizeConversation()`
- c0293 ..> c0293: `evidenceForEntry() calls asMessage()`
- c0293 ..> c0293: `evidenceForEntry() calls contentText()`
- c0293 ..> c0293: `evidenceForEntry() calls isRecord()`
- c0293 ..> c0293: `evidenceForEntry() calls safeText()`
- c0293 ..> c0293: `evidenceForEntry() calls toolEvidence()`
- c0293 ..> c0293: `lastAssistantEntry() calls asMessage()`
- c0293 ..> c0293: `reuseCaptureHistory() calls captureSummaryRecord()`
- c0293 ..> c0293: `reuseCaptureHistory() calls isRecord()`
- c0293 ..> c0293: `sanitizeCaptureSnapshot() calls sanitizeCaptureConversation()`
- c0293 ..> c0293: `sanitizeConversation() calls isRecord()`
- c0293 ..> c0293: `toolEvidence() calls contentText()`
- c0293 ..> c0293: `toolEvidence() calls safeText()`
- c0296 --> c0294: `field error`
- c0296 --> c0294: `field provenanceError`
- c0297 ..> c0004: `readFile() calls close()`
- c0297 ..> c0018: `readFile() calls open()`
- c0297 ..> c0081: `getUrl() calls resolve()`
- c0297 ..> c0081: `git() calls resolve()`
- c0297 ..> c0081: `inspect() calls resolve()`
- c0297 ..> c0188: `getUrl() calls get()`
- c0297 ..> c0215: `readFile() calls readFile()`
- c0297 ..> c0229: `git() calls execute()`
- c0297 ..> c0251: `inspect() calls sanitizeValue()`
- c0297 ..> c0251: `inspectUrl() calls sanitizeText()`
- c0297 ..> c0251: `inspectUrl() calls sanitizeValue()`
- c0297 ..> c0284: `provenance() calls trim()`
- c0297 ..> c0295: `type in inspectUrl`
- c0297 ..> c0296: `type in inspect`
- c0297 ..> c0296: `type in inspectUrl`
- c0297 ..> c0297: `getUrl() calls check()`
- c0297 ..> c0297: `git() calls check()`
- c0297 ..> c0297: `inspect() calls check()`
- c0297 ..> c0297: `inspect() calls inspectUrl()`
- c0297 ..> c0297: `inspect() calls provenance()`
- c0297 ..> c0297: `inspect() calls readFile()`
- c0297 ..> c0297: `inspectUrl() calls check()`
- c0297 ..> c0297: `inspectUrl() calls getUrl()`
- c0297 ..> c0297: `provenance() calls git()`
- c0297 ..> c0297: `readFile() calls check()`
- c0297 --> c0298: `field options`
- c0297 ..> c0298: `type in constructor`
- c0297 ..> c0299: `getUrl() calls validateAddress()`
- c0297 ..> c0299: `getUrl() calls validateUrl()`
- c0297 ..> c0299: `git() calls requireInside()`
- c0297 ..> c0299: `inspect() calls errorDetails()`
- c0297 ..> c0299: `inspect() calls requireInside()`
- c0297 ..> c0299: `inspect() calls sourceContent()`
- c0297 ..> c0299: `inspectUrl() calls loopback()`
- c0297 ..> c0299: `inspectUrl() calls sourceContent()`
- c0297 ..> c0299: `inspectUrl() calls validateUrl()`
- c0297 ..> c0299: `provenance() calls errorDetails()`
- c0297 ..> c0299: `readFile() calls requireInside()`
- c0299 ..> c0251: `errorDetails() calls sanitizeText()`
- c0299 ..> c0251: `sourceContent() calls sanitizeText()`
- c0299 ..> c0251: `validateUrl() calls sanitizeText()`
- c0299 ..> c0251: `validateUrl() calls sanitizeValue()`
- c0299 ..> c0294: `type in errorDetails`
- c0299 ..> c0295: `type in sourceContent`
- c0299 ..> c0297: `validateAddress() calls check()`
- c0299 ..> c0299: `validateAddress() calls loopback()`

## Type key

- Type1: `(text: string) => string`
- Type2: `ApiForgetfulClientOptions & { secrets?: string[] }`
- Type3: `() => Promise<T>`
- Type4: `"missing" | "unavailable"`
- Type5: `Promise<PlanningResult<PlanningCapability>>`
- Type6: `Promise<PlanningResult<PlanningProject[]>>`
- Type7: `Promise<PlanningResult<PlanningPlanSummary[]>>`
- Type8: `Promise<PlanningResult<PlanningTaskSummary[]>>`
- Type9: `Record<string, unknown>`
- Type10: `string | null`
- Type11: `{ external_ref?: string | null }`
- Type12: `(value: unknown) => T`
- Type13: `| { type: "toggleFilter" } | { type: "togglePicker" } | { type: "back" } | { type:
  "selectProject"; projectId: number } | { type: "selectPlan"; planId: number } | { type:
  "selectOrInspectTask"; taskId: number } | { type: "toggleDone" } | { type: "toggleNext" }`
- Type14: `"toggleFilter"`
- Type15: `"togglePicker"`
- Type16: `"back"`
- Type17: `"selectProject"`
- Type18: `"selectPlan"`
- Type19: `"selectOrInspectTask"`
- Type20: `"toggleDone"`
- Type21: `"toggleNext"`
- Type22: `(value: string | null | undefined) => string`
- Type23: `{ line: string; rightStart: number }`
- Type24: `PlanningPlanTasks | undefined`
- Type25: `{ rightStart: number; inner: number; pills: HeaderPills; projectLabel: string; }`
- Type26: `{ lines: string[]; hits: HitRegion[] }`
- Type27: `{ state: PlanningState; inner: number; showBack: boolean; ctx: RenderContext; }`
- Type28: `string | null | undefined`
- Type29: `{ description: string; met: boolean }[]`
- Type30: `{ heading: string; body: string[]; footer: string; pageSize: number; hits: HitRegion[] }`
- Type31: `{ state: PlanningState; projectId?: number; topRows: number; room: number; inner: number;
  ctx: RenderContext; }`
- Type32: `{ plan: PlanningPlanSummary; groups: TaskGroups; selectedTaskId?: number; override?:
  boolean; }`
- Type33: `{ rows: RenderedRow[]; next: GroupedTask[]; selectedTaskId?: number; expandNext: boolean;
  width: number; ctx: RenderContext; }`
- Type34: `{ rows: RenderedRow[]; done: GroupedTask[]; expanded: boolean; selectedTaskId?: number;
  width: number; ctx: RenderContext; }`
- Type35: `{ rows: RenderedRow[]; doneExpanded: boolean }`
- Type36: `{ state: PlanningState; plan: PlanningPlanSummary; group?: PlanningPlanTasks; width:
  number; doneExpanded?: boolean; expandNext: boolean; ctx: RenderContext; }`
- Type37: `number | undefined`
- Type38: `[string, string]`
- Type39: `{ state: PlanningState; width: number; bodyRows: number; ctx: RenderContext; }`
- Type40: `{ state: PlanningState; plan: PlanningPlanSummary; group?: PlanningPlanTasks; width:
  number; allowGoal: boolean; ctx: RenderContext; }`
- Type41: `() => void`
- Type42: `(work: Promise<void>) => void`
- Type43: `() => string`
- Type44: `TuiMouseEventResult | undefined`
- Type45: `GroupedTask | undefined`
- Type46: `PlanningState["planTasks"]`
- Type47: `PlanningPlan | undefined`
- Type48: `PlanningTask | undefined`
- Type49: `PlanningError | undefined`
- Type50: `{ generation: number; promise: Promise<void> }`
- Type51: `(state: PlanningState) => void`
- Type52: `() => boolean`
- Type53: `{ enabled: boolean; ready: boolean; repoName?: string }`
- Type54: `Promise<number | undefined>`
- Type55: `Promise<PlanningState["planTasks"]>`
- Type56: `PlanningState["availability"]`
- Type57: `PlanningError["kind"]`
- Type58: `"denied" | "unavailable" | "transient" | "missing" | "invalid" | "cancelled"`
- Type59: `{ ok: true; value: T } | { ok: false; error: PlanningError }`
- Type60: `"idle" | "off" | "not-ready" | "loading" | "ready" | "no-project" | "disabled" |
  "unavailable" | "denied" | "error"`
- Type61: `Record<number, PlanningPlanTasks>`
- Type62: `() => Promise<string | undefined>`
- Type63: `"ready" | "needs-review" | "exhausted"`
- Type64: `"correctable" | "retry"`
- Type65: `{ tool: ModelReadTool; requireObserved: () => void; }`
- Type66: `ForgetfulFieldLimits | undefined`
- Type67: `{ low: number; high: number }`
- Type68: `T & { content_length?: number }`
- Type69: `"pending" | "planned" | "complete" | "partial" | "unsupported"`
- Type70: `Array<{ memoryId: number; reason: string }>`
- Type71: `{ documents: Document[]; codeArtifacts: CodeArtifact[] }`
- Type72: `Array<{ operation: string; error: string }>`
- Type73: `"link" | "unlink" | "attachments" | "entity"`
- Type74: `"started" | "completed" | "failed"`
- Type75: `"keep" | "reject" | "add" | "ignore" | "unresolved"`
- Type76: `"complete" | "unresolved"`
- Type77: `Promise<Memory | undefined>`
- Type78: `NonNullable<CaptureLinkReview["unreviewed"]>`
- Type79: `{ automaticIds?: number[]; beforeRead: () => Promise<void>; includeAttachments?: boolean
  }`
- Type80: `Map<string, boolean>`
- Type81: `Map<string, { decisions: LinkDecision[]; preservation?: PreservationDecision }>`
- Type82: `Array<{ candidateId: string; review: CaptureLinkReview }>`
- Type83: `ConnectionResult["operation"]`
- Type84: `(markDispatched: () => void) => Promise<unknown>`
- Type85: `(review: CaptureLinkReview) => Promise<void>`
- Type86: `() => Promise<void>`
- Type87: `Promise<{ documents: Document[]; codeArtifacts: CodeArtifact[] }>`
- Type88: `Record<string, { status: "started" | "completed" | "rejected"; error?: string; input?:
  unknown; }>`
- Type89: `(number[] | undefined)[]`
- Type90: `number | null | undefined`
- Type91: `Pick<MergeConnections, "documentIds" | "codeArtifactIds" | "fileIds">`
- Type92: `Array<{ id: string; reason: string }>`
- Type93: `| { valid: true; value: T } | { valid: false; reason: string }`
- Type94: `"create" | "skip" | "supersede" | "escalate" | "retire" | "merge"`
- Type95: `"reviewing" | "saving" | "checking"`
- Type96: `"memory" | "maintenance"`
- Type97: `"userDecision" | "verifiedToolChange" | "observation"`
- Type98: `Array<{ jobId: string; error: string }>`
- Type99: `"ready" | "busy"`
- Type100: `{ status: CaptureLinkReview["status"]; unreviewedCount: number; reason?: string }`
- Type101: `PendingConflict["status"]`
- Type102: `{ error: unknown }`
- Type103: `{ entryId: string; inspectionEntryIds: string[] } | null`
- Type104: `"resolved" | "deferred" | "rejected"`
- Type105: `Array<{ key: string; id: number }>`
- Type106: `(id: number) => Promise<Memory>`
- Type107: `() => boolean | Promise<boolean>`
- Type108: `() => CaptureMode | Promise<CaptureMode>`
- Type109: `() => Date`
- Type110: `CaptureServiceOptions["onActivity"]`
- Type111: `(signal: AbortSignal) => Promise<T>`
- Type112: `"reviewing" | "checking"`
- Type113: `"info" | "debug"`
- Type114: `"capture" | "overlap" | "overlapBatch"`
- Type115: `Promise<ForgetfulFieldLimits | undefined>`
- Type116: `"created" | "skipped" | "replacement-created"`
- Type117: `Promise<"applied" | "already">`
- Type118: `Promise<{ job: QueueJob; destination?: number }>`
- Type119: `Promise< | { status: "ready"; job: QueueJob; outcome: Record<string, unknown> |
  undefined; overlaps: Memory[]; } | { status: "skipped"; job: QueueJob } >`
- Type120: `Record<string, unknown> | undefined`
- Type121: `Promise<Entity | undefined>`
- Type122: `Promise<{ entities: Entity[]; truncated: boolean }>`
- Type123: `Promise<{ relationships: EntityRelationship[]; truncated: boolean }>`
- Type124: `Promise<{ job: QueueJob; inputs: CaptureBatchInput[] }>`
- Type125: `Promise< | { status: "ready"; job: QueueJob; decision: CaptureDecision } | { status:
  "skipped"; job: QueueJob } >`
- Type126: `Promise<{ job: QueueJob; plan: CaptureMergePlan }>`
- Type127: `Promise<{ job: QueueJob; candidates: CaptureCandidate[]; progress?: boolean }>`
- Type128: `{ candidate: CaptureCandidate; decision?: CaptureDecision }`
- Type129: `CaptureMergePlan | undefined`
- Type130: `Promise<QueueJob | undefined>`
- Type131: `CaptureUncertainWrite | undefined`
- Type132: `Promise<{ job: QueueJob; stopped: boolean }>`
- Type133: `CaptureLinkReview | undefined`
- Type134: `Promise<{ job: QueueJob; inputs: Array<{ candidateId: string; review: CaptureLinkReview
  }> }>`
- Type135: `{ candidate: CaptureCandidate; outcome: Record<string, unknown>; review:
  CaptureLinkReview; operation: string; error: unknown; }`
- Type136: `Promise<{ job: QueueJob; needsCorrection: boolean }>`
- Type137: `Promise<"progress" | void>`
- Type138: `Promise<"advance" | "progress" | "deferred">`
- Type139: `CaptureSnapshot | CaptureCheckpointOptions`
- Type140: `{ sessionId?: string; branchId?: string; jobId?: string; limit?: number; }`
- Type141: `{ sessionId?: string; branchId?: string; }`
- Type142: `{ sessionId?: string; branchId?: string } | string`
- Type143: `Promise<NonNullable<PendingConflict["replacement"]>>`
- Type144: `CaptureAdvanceInput | CaptureSnapshot`
- Type145: `Pick<WorkContext, "sessionId" | "branchId">`
- Type146: `(phase: CaptureActivityPhase | undefined) => void`
- Type147: `{ id: number; name: string }[]`
- Type148: `"supersede" | "skip" | "defer"`
- Type149: `CaptureDecision | undefined`
- Type150: `string | undefined`
- Type151: `readonly (CaptureCandidate | undefined)[]`
- Type152: `readonly (CaptureDecision | undefined)[]`
- Type153: `readonly unknown[] | undefined`
- Type154: `{ query: string; query_context: string }`
- Type155: `(id: string, raw: unknown, reason?: string) => void`
- Type156: `(reason: string) => void`
- Type157: `number[] | undefined`
- Type158: `string[] | undefined`
- Type159: `"reason" | "oldClaim" | "newClaim"`
- Type160: `KnowledgeWritePlan | undefined`
- Type161: `(item: T, index: number) => Promise<R>`
- Type162: `{ userSettings: string; projectSettings: string; }`
- Type163: `"classification" | "recall" | "capture"`
- Type164: `"default" | "project" | "invalid"`
- Type165: `"debug" | "info" | "warning" | "error"`
- Type166: `value is Record<string, unknown>`
- Type167: `ModelSelection | undefined`
- Type168: `{ scope: Scope; scopeSource: ScopeSource }`
- Type169: `Partial< Pick< PersistedUserSettings, | "base_url" | "token_env" | "timeout_ms" |
  "enabled" | "planning_panel" | "capture_mode" | "debug" | "verbosity" | "logging" |
  "log_directory" | "recall_model_timeout_ms" | "recall_concurrency" | "context_limit_tokens" |
  "model" > >`
- Type170: `{ baseUrl: string; tokenEnv?: string }`
- Type171: `"auto" | "observe" | "off"`
- Type172: `"complete" | "legacy-partial" | "summarized"`
- Type173: `number | null`
- Type174: `Omit<CodeArtifact, "code">`
- Type175: `Omit<Document, "content">`
- Type176: `"Organization" | "Individual" | "Team" | "Device" | "System" | "Other"`
- Type177: `"user" | "assistant" | "toolResult"`
- Type178: `Record<string, Record<string, ForgetfulFieldBound>>`
- Type179: `Promise<{ id: number; title: string }[]>`
- Type180: `Promise<"ready" | "progress">`
- Type181: `"classification" | "recall-review" | "capture" | "overlap"`
- Type182: `(view: CompactedConversation) => Promise<void>`
- Type183: `() => unknown`
- Type184: `{ jobId?: string; sessionId?: string; branchId?: string; candidateId?: string; }`
- Type185: `"global" | "project"`
- Type186: `"active" | "all"`
- Type187: `"draft" | "active" | "completed" | "archived"`
- Type188: `"unknown" | "enabled" | "disabled"`
- Type189: `"P0" | "P1" | "P2" | "P3"`
- Type190: `"done" | "doing" | "waiting" | "todo"`
- Type191: `"todo" | "doing" | "waiting" | "done" | "cancelled"`
- Type192: `Record<TaskSegment, number>`
- Type193: `Array<{ key: string; stage: string; reason?: string; count?: number }>`
- Type194: `{ detail: string; retryPending: boolean; key: string }`
- Type195: `| { kind: "completed"; value: T } | { kind: "aborted" } | { kind: "timed-out" } | {
  kind: "failed"; error: unknown }`
- Type196: `"completed"`
- Type197: `"aborted"`
- Type198: `"timed-out"`
- Type199: `"failed"`
- Type200: `{ sessionId: string; branchId: string; entryIds: string[]; finalEntryId?: string;
  snapshotId?: string; }`
- Type201: `void | Promise<void>`
- Type202: `{ action: "supersede" | "skip" | "defer"; reason?: string; evidenceEntryIds?: string[];
  additionalEvidence?: string; additionalEntries?: EvidenceEntry[]; conversation?: readonly
  unknown[]; }`
- Type203: `Map<string, number>`
- Type204: `(options: { baseUrl: string; token?: string; timeoutMs: number; }) => ForgetfulClient`
- Type205: `( client: ForgetfulClient, model: PiMemoryModel, config: ForgetfulConfig, ) =>
  RecallServicePort`
- Type206: `( config: ForgetfulConfig, client: ForgetfulClient | undefined, model: PiMemoryModel |
  undefined, ) => CaptureServicePort | undefined`
- Type207: `( ctx: ExtensionContext, branchId: string, ) => Promise<ExtensionWorkContext> |
  ExtensionWorkContext`
- Type208: `Partial< Pick< LoadConfigOptions, | "userSettingsPath" | "projectSettingsPath" |
  "userPromptDir" | "projectPromptDir" > >`
- Type209: `Partial<Record<PolicyName, string>>`
- Type210: `keyof typeof DEFAULT_MEMORY_POLICIES | "capture" | "overlap"`
- Type211: `"automatic" | "queued"`
- Type212: `"pending" | "retrieval" | "terminal"`
- Type213: `RecallRequest & { sessionContext?: EvidenceEntry[] }`
- Type214: `Map<string, CaptureFeedbackState>`
- Type215: `{ throughTriggerId: number; branches: CaptureBranch[] }`
- Type216: `Map<string, PendingQueuedRecall[]>`
- Type217: `Map<string, AutomaticRecall>`
- Type218: `Map<string, RecallJob>`
- Type219: `readonly (AbortSignal | undefined)[]`
- Type220: `Promise<string | undefined>`
- Type221: `Promise<SetupAuthentication | undefined>`
- Type222: `"context" | "failure" | "no-context"`
- Type223: `{ id: string; prompt: string } | undefined`
- Type224: `Array<{ role: string; content?: unknown }>`
- Type225: `Promise<Model<any> | undefined>`
- Type226: `Model<any> | undefined`
- Type227: `"info" | "warning" | "error"`
- Type228: `"warning" | "error"`
- Type229: `CaptureCheckpointResult | undefined`
- Type230: `AutomaticCaptureJobOutcome | undefined`
- Type231: `Promise<AutomaticCaptureJobOutcome | undefined>`
- Type232: `{ failure?: NonNullable<AutomaticCaptureJobOutcome["failure"]>; recovered: boolean; }`
- Type233: `ReturnType<typeof collectCaptureFeedback>`
- Type234: `{ message?: string; terminalJobIds: string[] }`
- Type235: `(value: unknown) => Memory`
- Type236: `( path: string, method: string, body: unknown, signal: AbortSignal | undefined,
  statuses: number[], ) => Promise<unknown>`
- Type237: `Partial<DocumentInput | CodeArtifactInput>`
- Type238: `DocumentSummary | CodeArtifactSummary`
- Type239: `string | URL`
- Type240: `AbortSignal | undefined`
- Type241: `T | undefined`
- Type242: `NonNullable<KnowledgeExpansionResult["failures"]>`
- Type243: `{ operation: string; message: string }[]`
- Type244: `KnowledgeReadServiceOptions | MemoryReader`
- Type245: `Promise<Map<number, Entity>>`
- Type246: `Map<number, Entity>`
- Type247: `({ id: number; title: string }[] | undefined)[]`
- Type248: `( id: number, signal?: AbortSignal, ) => Promise<Memory>`
- Type249: `Promise<T | undefined>`
- Type250: `Record<string, unknown> & { operation: string }`
- Type251: `{ id: number; name: string }`
- Type252: `Array<ToolText | ToolImage>`
- Type253: `"image"`
- Type254: `"text"`
- Type255: `Array<[string, number]>`
- Type256: `Document | CodeArtifact`
- Type257: `"content" | "code"`
- Type258: `{ items: T[]; offset: number; limit: number; total: number; truncated: boolean }`
- Type259: `{ items: unknown[]; offset: number; limit: number; total: number; truncated: boolean;
  next_offset: number }`
- Type260: `{ content: Array<ToolText | ToolImage>; kind: string }`
- Type261: `{ source_repo?: string; source_files?: string[]; encoding_version?: string; }`
- Type262: `(() => Promise<void>) | undefined`
- Type263: `( state: KnowledgeWriteState, ) => Promise<void>`
- Type264: `{ title: string; content: string }`
- Type265: `{ kind: string; key: string; occurrence: number; input: unknown; error: string }`
- Type266: `{ kind: string; key: string; occurrence: number; input: unknown; create: () =>
  Promise<T>; }`
- Type267: `KnowledgeWriteGuard | undefined`
- Type268: `{ document_ids?: number[]; code_artifact_ids?: number[]; }`
- Type269: `{ kind: string; key: string; input: unknown; execute: () => Promise<unknown> }`
- Type270: `T & { occurrence: number }`
- Type271: `Pick< KnowledgeClient, | "getEntity" | "createEntity" | "getDocument" | "createDocument"
  | "getCodeArtifact" | "createCodeArtifact" | "createRelationship" | "linkEntityMemory" |
  "linkMemories" | "updateMemory" >`
- Type272: `{ key: string }[]`
- Type273: `"off" | "info" | "debug"`
- Type274: `{ directory: string; sessionId: string; level: FileLogLevel; onError?: (error: unknown)
  => void; maxFileBytes?: number; maxFiles?: number; maxEventBytes?: number; }`
- Type275: `{ lines: string[]; trace: boolean }`
- Type276: `CompactedMemoryHistory & { summaryMessage: Message }`
- Type277: `CompactedMemoryHistory | undefined`
- Type278: `(history: CompactedMemoryHistory) => Promise<void>`
- Type279: `Promise<number | "progress">`
- Type280: `( context: Context, options: SimpleStreamOptions, ) => Promise<AssistantMessage>`
- Type281: `{ omitThinking?: boolean }`
- Type282: `ToolResultMessage["content"]`
- Type283: `{ replyAllowance: number; triggerTokens: number; targetTokens: number }`
- Type284: `Promise<{ summary: string; count: number }>`
- Type285: `( headers: ProviderHeaders, ) => ProviderHeaders | Promise<ProviderHeaders>`
- Type286: `ModelRegistryPort & { getAvailable?: () => Model<any>[]; }`
- Type287: `readonly { model: Model<any> }[]`
- Type288: `"task" | "compaction"`
- Type289: `() => Promise<number>`
- Type290: `ProviderHeaders | undefined`
- Type291: `MemoryModelHeaderTransform | undefined`
- Type292: `ModelSubmissionTool | ModelReadTool`
- Type293: `PiMemoryModel | undefined`
- Type294: `Project | undefined`
- Type295: `Promise<ProjectInput | undefined>`
- Type296: `Promise<Project | undefined>`
- Type297: `DurableQueueStoreOptions | string`
- Type298: `( state: QueueState, ) => | Promise<{ value: T; changed?: boolean }> | { value: T;
  changed?: boolean }`
- Type299: `WatermarkAdvance | CaptureSnapshot`
- Type300: `WorkContext & { projects?: Project[] }`
- Type301: `Promise<{ job: QueueJob; historyError?: string }>`
- Type302: `Promise<{ history?: NonNullable<SnapshotPayload["historySummary"]>;
  replacedSummaryDigests?: string[]; historyError?: string; }>`
- Type303: `Array<{ sessionId: string; branchId: string }>`
- Type304: `{ sessionId: string; branchId: string }`
- Type305: `(outcomes: Array<{ jobId: string; error: string }>) => void`
- Type306: `{ sessionId: string; branchId: string } | undefined`
- Type307: `QueueCheckpoint | string`
- Type308: `Promise<PendingConflict | undefined>`
- Type309: `"pending" | "handed_off" | "resolved" | "rejected"`
- Type310: `{ // Missing version identifies legacy implicit preservation plans; never execute as
  explicit. planVersion?: 1; requestKey?: string; requestPayload?: string; request?: {
  evidenceEntryIds: string[]; selectedAdditionalEntries: EvidenceEntry[]; reason?: string;
  additionalEvidence?: string; }; // The model's update selection and this plan's actual target are
  distinct from older targets. replacementMemoryId?: number; memoryId?: number; priorMemoryId?:
  number; updateComplete?: boolean; executionError?: string; // Service creation output, separate
  from model-selected manual link operations. autoLinkedMemoryIds?: number[]; completedEntityIds?:
  number[]; completedMemoryIds?: number[]; creationError?: string; input: MemoryInput; candidate:
  unknown; entityIds: number[]; memoryIds: number[]; linksComplete?: boolean; creationAttempted?:
  boolean; knowledgeState?: unknown; }`
- Type311: `Omit<CaptureSnapshot, "entries" | "conversation" | "sourceConversation">`
- Type312: `| "pending" | "running" | "paused" | "complete" | "failed"`
- Type313: `1 | 2`
- Type314: `Record<string, QueueWatermark>`
- Type315: `Pick<CaptureSnapshot, "entries" | "conversation" | "sourceConversation" |
  "historySummary"> & { /** Full source ordering for completed caches; kept outside the bounded
  queue index. */ historyEntryIds?: string[]; /** SHA-256 digests of oversized summary texts
  replaced in place by a shorter condensation. */ replacedSummaryDigests?: string[]; }`
- Type316: `"retire"`
- Type317: `{ throughEntryId: string; entryIds: string[]; } | undefined`
- Type318: `{ throughEntryId: string; entryIds: string[] }`
- Type319: `{ throughEntryId?: string; entryIds?: string[] }`
- Type320: `(stage: string, error: unknown) => string`
- Type321: `NonNullable<ModelRequest["diagnosticContext"]>`
- Type322: `(projectId: number, reason: string) => Promise<boolean>`
- Type323: `(plan: RecallPlan) => void`
- Type324: `() => number`
- Type325: `{ stage: string; debugTrace: string; plannerRejections: string[]; reviewRejections:
  string[]; failedReviewDebug: string | undefined; }`
- Type326: `Promise<KnowledgeExpansionResult | undefined>`
- Type327: `KnowledgeExpansionResult | undefined`
- Type328: `Project[] | undefined`
- Type329: `error is Error & { responseBody: string }`
- Type330: `Memory | undefined`
- Type331: `{ text: string; ids: number[]; knowledgeText: string }`
- Type332: `Record<keyof typeof SOURCE_FIELDS, number[]>`
- Type333: `"Review" | "Planner"`
- Type334: `{ summary: string; reason: string; sources: ReturnType<typeof reviewSources>; }`
- Type335: `(debug: string) => void`
- Type336: `"CLI" | "MCP"`
- Type337: `Promise<SetupHelp | "manual" | undefined>`
- Type338: `(toolName: string, text: string) => boolean`
- Type339: `| { status: "ready"; snapshot: CaptureSnapshotWithStatus } | { status: "skipped";
  reason: string; finalEntryId?: string }`
- Type340: `"ready"`
- Type341: `"skipped"`
- Type342: `MessageRecord | undefined`
- Type343: `EvidenceEntry | undefined`
- Type344: `SnapshotOptions["includeToolEvidence"]`
- Type345: `| ((toolName: string, text: string) => boolean) | undefined`
- Type346: `{ entry: SessionEntry; message: MessageRecord } | undefined`
- Type347: `CaptureHistorySummary | undefined`
- Type348: `Pick< Static<typeof SOURCE_INSPECTION_PARAMETERS>, "offset" | "limit" > & ({ path:
  string; url?: never } | { url: string; path?: never })`
- Type349: `{ status: "ok"; identifier: string; content: string; observedAt: string; /** SHA-256 of
  the complete observed source bytes, before sanitizing or paging. */ contentHash: string;
  sanitized: boolean; page: { offset: number; totalCharacters: number; nextOffset?: number };
  source_repo?: string; source_files?: string[]; source_url?: string; encoding_version?: string; /**
  Describes the observed file bytes, not the repository/index as a whole. */ fileState?: "committed"
  | "modified" | "uncommitted" | "unknown"; provenanceError?: SourceInspectionError; httpStatus?:
  number; } | { status: "error"; observedAt: string; error: SourceInspectionError; source_url?:
  string; httpStatus?: number; httpStatusText?: string; body?: string; }`
- Type350: `"ok"`
- Type351: `{ offset: number; totalCharacters: number; nextOffset?: number }`
- Type352: `"committed" | "modified" | "uncommitted" | "unknown"`
- Type353: `"error"`
- Type354: `{ path: string; dev: number; ino: number }`
- Type355: `SourceInspectionRequest & { url: string }`
- Type356: `Promise<{ bytes: Buffer; status: number; statusText: string; location?: string; }>`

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
- Signature37: `-validateDecision(decision: CaptureDecision, candidate: CaptureCandidate, _overlaps:
  Memory[], _batch: unknown, _neighborhood: CaptureNeighborhood) void`
- Signature38: `-createMemory(job: QueueJob, candidate: CaptureCandidate, destination: number,
  projectIds: unknown, replacement: unknown) Promise<MemoryCreateResult>`
- Signature39: `-writeKnowledge(job: QueueJob, candidate: CaptureCandidate, destination: number,
  memoryId: number, baseOutcome: Record<string, unknown>, finalStage: "created" | "skipped" |
  "replacement-created", existingMemory: Memory) Promise<QueueJob>`
- Signature40: `-supersessionAlreadyApplied(job: QueueJob, oldMemoryId: number, replacementId:
  number | undefined, destination: number) Promise<boolean>`
- Signature41: `-applySupersession(job: QueueJob, oldMemory: Memory, replacementId: number |
  undefined, reason: string, destination: number) Promise<"applied" | "already">`
- Signature42: `-finishSupersession(job: QueueJob, candidate: CaptureCandidate, destination: number,
  oldMemory: Memory, replacementId: number, reason: string, decision: CaptureDecision)
  Promise<QueueJob>`
- Signature43: `-processReplacementCheckpoint(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown>) Promise<QueueJob>`
- Signature44: `-processKnowledgeCheckpoint(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown>) Promise<QueueJob>`
- Signature45: `-loadOverlaps(job: QueueJob, candidate: CaptureCandidate, outcome: Record<string,
  unknown> | undefined, destination: number) Promise< | { status: "ready"; job: QueueJob; outcome:
  Record<string, unknown> | undefined; overlaps: Memory[]; } | { status: "skipped"; job: QueueJob }
  >`
- Signature46: `-neighborhoodEntities(job: QueueJob, candidate: CaptureCandidate, destination:
  number) Promise<{ entities: Entity[]; truncated: boolean }>`
- Signature47: `-existingNeighborhood(job: QueueJob, candidate: CaptureCandidate, destination:
  number) Promise<CaptureNeighborhood>`
- Signature48: `-decideOverlap(job: QueueJob, candidate: CaptureCandidate, outcome: Record<string,
  unknown> | undefined, overlaps: Memory[], destination: number) Promise< | { status: "ready"; job:
  QueueJob; decision: CaptureDecision } | { status: "skipped"; job: QueueJob } >`
- Signature49: `-recordEscalation(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision, reason: string, oldMemory: Memory, outcomeReason: string)
  Promise<QueueJob>`
- Signature50: `-supersedeCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  overlaps: Memory[], decision: CaptureDecision) Promise<QueueJob>`
- Signature51: `-readMaintenanceTargets(job: QueueJob, ids: number[], destination: number)
  Promise<Memory[]>`
- Signature52: `-preflightRetirement(job: QueueJob, candidateId: string, destination: number, ids:
  number[]) Promise<void>`
- Signature53: `-composeMerge(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision) Promise<{ job: QueueJob; plan: CaptureMergePlan }>`
- Signature54: `-verifyRequestedMerge(job: QueueJob, outcome: Record<string, unknown> | undefined,
  replacementId: number, destination: number) Promise<void>`
- Signature55: `-finishMerge(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision, plan: CaptureMergePlan, replacementId: number) Promise<QueueJob>`
- Signature56: `-mergeCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision) Promise<QueueJob>`
- Signature57: `-retireCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  decision: CaptureDecision) Promise<QueueJob>`
- Signature58: `-equivalentMemory(job: QueueJob, candidateId: string, destination: number)
  Promise<Memory>`
- Signature59: `-skipCandidate(job: QueueJob, candidate: CaptureCandidate, destination: number,
  overlaps: Memory[], decision: CaptureDecision) Promise<QueueJob>`
- Signature60: `-applyDecision(job: QueueJob, candidate: CaptureCandidate, destination: number,
  overlaps: Memory[], decision: CaptureDecision) Promise<QueueJob>`
- Signature61: `-processCandidate(job: QueueJob, candidate: CaptureCandidate, outcome: unknown)
  Promise<QueueJob>`
- Signature62: `-correctedCaptureOutcome(outcome: Record<string, unknown>, corrected: { candidate:
  CaptureCandidate; decision?: CaptureDecision }, rejectedMerge: CaptureMergePlan | undefined,
  savedCandidate: CaptureCandidate) Record<string, unknown>`
- Signature63: `-saveCorrectableFailure(job: QueueJob, candidate: CaptureCandidate, error: unknown)
  Promise<QueueJob | undefined>`
- Signature64: `-recordCandidateFailure(currentJob: QueueJob, candidate: CaptureCandidate, error:
  unknown, result: CaptureCheckpointResult) Promise<void>`
- Signature65: `-pauseCandidate(job: QueueJob, error: CapturePause, result: CaptureCheckpointResult)
  Promise<void>`
- Signature66: `-correctCandidateFailures(job: QueueJob, candidates: CaptureCandidate[], result:
  CaptureCheckpointResult) Promise<{ job: QueueJob; stopped: boolean }>`
- Signature67: `-processCandidates(job: QueueJob, candidates: CaptureCandidate[], result:
  CaptureCheckpointResult) Promise<{ job: QueueJob; stopped: boolean }>`
- Signature68: `-processOrderedCandidates(job: QueueJob, candidates: CaptureCandidate[], ordered:
  CaptureCandidate[], result: CaptureCheckpointResult) Promise<{ job: QueueJob; stopped: boolean }>`
- Signature69: `-refreshLinkReview(current: QueueJob, candidates: CaptureCandidate[], outcome:
  Record<string, unknown>, mode: CaptureMode, prior: CaptureLinkReview | undefined)
  Promise<CaptureLinkReview>`
- Signature70: `-migrateLegacyLinkReview(job: QueueJob, candidateId: string, outcome: Record<string,
  unknown>) Promise<QueueJob>`
- Signature71: `-planLinkReviews(job: QueueJob, candidates: CaptureCandidate[], inputs: Array<{
  candidateId: string; review: CaptureLinkReview }>) Promise<QueueJob>`
- Signature72: `-previousSupersessionCompleted(job: QueueJob, outcome: Record<string, unknown>,
  review: CaptureLinkReview) Promise<boolean>`
- Signature73: `-finishReviewedSupersession(job: QueueJob, candidate: CaptureCandidate, outcome:
  Record<string, unknown>) Promise<QueueJob>`
- Signature74: `-runBranchWorker(branch: CaptureBranch, budget: number, result:
  CaptureCheckpointResult) Promise<void>`
- Signature75: `-recordBranchFailure(job: QueueJob, result: CaptureCheckpointResult, error: unknown,
  started: number) Promise<void>`
- Signature76: `-checkpointBranch(branch: CaptureBranch, budget: number)
  Promise<CaptureCheckpointResult>`
- Signature77: `-appendCheckpointResult(total: CaptureCheckpointResult, result:
  CaptureCheckpointResult) void`
- Signature78: `pendingConflicts(optionsOrSession: { sessionId?: string; branchId?: string } |
  string, branchId: string) Promise<CapturePendingConflict[]>`
- Signature79: `-rejectConflict(conflict: PendingConflict, input: ResolveConflictInput)
  Promise<CaptureResolveResult>`
- Signature80: `-selectResolutionEvidence(conflict: PendingConflict, input: ResolveConflictInput,
  additionalIds: string[]) string[]`
- Signature81: `-validateResolutionEvidence(conflict: PendingConflict, input: ResolveConflictInput)
  ConflictResolutionEvidence`
- Signature82: `-markConflictResolved(conflictId: string, resolution: unknown)
  Promise<CaptureResolveResult>`
- Signature83: `-planConflictReplacement(conflict: PendingConflict, candidate: CaptureCandidate,
  evidence: ConflictResolutionEvidence, context: WorkContext, current: Memory, requestPayload:
  string, conversation: readonly unknown[]) Promise<NonNullable<PendingConflict["replacement"]>>`
- Signature84: `-updateResolutionReplacement(conflict: PendingConflict, replacementId: number)
  Promise<void>`
- Signature85: `-linkResolutionEntity(conflict: PendingConflict, replacementId: number, id: number)
  Promise<void>`
- Signature86: `-applyConflictResolution(conflict: PendingConflict, evidence:
  ConflictResolutionEvidence, target: ConflictResolutionTarget, requestPayload: string,
  conversation: readonly unknown[]) Promise<CaptureResolveResult>`
- Signature87: `-resolveConflictOwned(conflictId: string, input: ResolveConflictInput)
  Promise<CaptureResolveResult>`
- Signature88: `resolveConflict(conflictId: string, input: ResolveConflictInput)
  Promise<CaptureResolveResult>`
- Signature89: `sharedSourceEvidence(candidates: CaptureCandidate[], snapshot: CaptureSnapshot)
  EvidenceEntry[]`
- Signature90: `eligibleCandidate(value: unknown, snapshot: CaptureSnapshot, index: number,
  expectedKind: "memory" | "maintenance") CandidateValidation<CaptureCandidate>`
- Signature91: `parseCandidates(value: unknown, snapshot: CaptureSnapshot, onCandidate: (id: string,
  raw: unknown, reason?: string) => void) CandidateExtraction`
- Signature92: `captureCandidateSubmission(snapshot: CaptureSnapshot, recordRejection: (reason:
  string) => void) ModelSubmissionTool`
- Signature93: `memoryInput(candidate: CaptureCandidate, projectIds: number[], context: WorkContext)
  MemoryInput`
- Signature94: `captureKnowledgePlan(candidate: CaptureCandidate, destination: number, memoryId:
  number, context: WorkContext, existingMemory: Memory, operationId: unknown, entityMemoryKeys:
  string[]) KnowledgeWritePlan | undefined`
- Signature95: `readPromptDirectory(path: string, trusted: boolean, warnings: string[])
  Promise<PromptOverlays>`
- Signature96: `mergePrompts(globalPrompts: PromptOverlays, projectPrompts: PromptOverlays)
  PromptOverlays`
- Signature97: `resolveScope(projectData: JsonReadResult, projectPath: string, trusted: boolean,
  warnings: string[]) { scope: Scope; scopeSource: ScopeSource }`
- Signature98: `+obsolete(id: number, reason: string, replacementId: number, signal: AbortSignal)
  Promise<void>`
- Signature99: `+supersede(id: number, replacementId: number, reason: string, signal: AbortSignal)
  Promise<void>`
- Signature100: `+updateEntity(id: number, input: Partial<EntityInput>, signal: AbortSignal)
  Promise<Entity>`
- Signature101: `+createRelationship(input: EntityRelationshipInput, signal: AbortSignal)
  Promise<EntityRelationship>`
- Signature102: `+updateDocument(id: number, input: Partial<DocumentInput>, signal: AbortSignal)
  Promise<Document>`
- Signature103: `+listCodeArtifacts(projectId: number, signal: AbortSignal)
  Promise<CodeArtifactSummary[]>`
- Signature104: `+updateCodeArtifact(id: number, input: Partial<CodeArtifactInput>, signal:
  AbortSignal) Promise<CodeArtifact>`
- Signature105: `+updateMemory(id: number, input: Partial<MemoryInput>, signal: AbortSignal)
  Promise<Memory>`
- Signature106: `taskSegments(tasks: PlanningTaskSummary[], fallbackCount: unknown, maxSegments:
  unknown) TaskSegment[]`
- Signature107: `boundedWait(promise: Promise<T>, signals: readonly (AbortSignal | undefined)[],
  timeoutMs: number) Promise<BoundedWaitOutcome<T>>`
- Signature108: `automaticRecallTerminalText(result: RecallResult, kind: "automatic" | "queued",
  resultInHistory: unknown) string`
- Signature109: `recordRecallActivity(runtime: Runtime, result: RecallResult, ctx: ExtensionContext,
  elapsedMs: number) void`
- Signature110: `conflictBelongsToActiveBranch(conflict: Record<string, unknown>, runtime: Runtime,
  ctx: ExtensionContext) boolean`
- Signature111: `discoverWorkContext(pi: ExtensionAPI, ctx: ExtensionContext, branchId: string)
  Promise<ExtensionWorkContext>`
- Signature112: `log(ctx: ExtensionContext, config: ForgetfulConfig, message: string, level:
  Verbosity, fileMessage: unknown) void`
- Signature113: `logFailure(ctx: ExtensionContext, config: ForgetfulConfig, message: string, error:
  unknown, level: "warning" | "error") void`
- Signature114: `readCaptureOutcome(capture: CaptureServicePort, runtime: Runtime, jobId: string,
  checkpointResult: CaptureCheckpointResult) Promise<AutomaticCaptureJobOutcome | undefined>`
- Signature115: `updateDocument(documentId: number, input: Partial<DocumentInput>, signal:
  AbortSignal) unknown`
- Signature116: `updateCodeArtifact(artifactId: number, input: Partial<CodeArtifactInput>, signal:
  AbortSignal) unknown`
- Signature117: `supersede(id: number, replacementId: number, reason: string, signal: AbortSignal)
  Promise<void>`
- Signature118: `obsolete(id: number, reason: string, replacementId: number, signal: AbortSignal)
  Promise<void>`
- Signature119: `#request(pathOrUrl: string | URL, method: string, body: unknown, callerSignal:
  AbortSignal | undefined, expectedStatuses: number[]) Promise<unknown>`
- Signature120: `-throwResponseError(response: Response, method: string, url: URL, signal:
  AbortSignal, maxBytes: number) Promise<never>`
- Signature121: `parseSearchPayload(payload: unknown, fallbackQuery: string, requireMetadata:
  unknown) MemorySearchResult`
- Signature122: `-findRelationships(entities: Entity[], request: ExpansionContext)
  Promise<RelationshipExpansion[]>`
- Signature123: `-collectRelationships(entities: Entity[], request: ExpansionContext)
  Promise<EntityRelationship[]>`
- Signature124: `-resolveRelationshipEndpoints(entities: Entity[], relationships:
  EntityRelationship[], request: ExpansionContext) Promise<Map<number, Entity>>`
- Signature125: `-formatRelationships(entities: Entity[], relationships: EntityRelationship[],
  endpoints: Map<number, Entity>, request: KnowledgeExpansionRequest) RelationshipExpansion[]`
- Signature126: `-findEntityMemories(entities: Entity[], request: ExpansionContext)
  Promise<LinkedMemoryExpansion[]>`
- Signature127: `-collectEntityMemories(entities: Entity[], linked: ({ id: number; title: string }[]
  | undefined)[], request: ExpansionContext) Promise<LinkedMemoryExpansion[]>`
- Signature128: `-formatExpansion(entities: Entity[], relationships: RelationshipExpansion[],
  linkedMemories: LinkedMemoryExpansion[], attachments: Attachments) KnowledgeExpansionResult`
- Signature129: `resolveWriteProject(client: ForgetfulClient, context: KnowledgeToolContext,
  requested: number | undefined, signal: AbortSignal) Promise<ResolvedWriteProject>`
- Signature130: `assertReadMemory(client: ForgetfulClient, id: number, context:
  KnowledgeToolContext, signal: AbortSignal) Promise<Memory>`
- Signature131: `assertReadEntity(knowledge: KnowledgeClient, id: number, context:
  KnowledgeToolContext, signal: AbortSignal) Promise<Entity>`
- Signature132: `executeKnowledgeRead(client: ForgetfulClient, rawRequest: KnowledgeReadRequest,
  context: KnowledgeToolContext, signal: AbortSignal) Promise<KnowledgeToolResult>`
- Signature133: `updateProvenance(existing: Provenance, request: Record<string, unknown>, context:
  KnowledgeToolContext, destinationProjectId: number) Provenance`
- Signature134: `memoryInProject(client: ForgetfulClient, memoryId: number, projectId: number,
  signal: AbortSignal, editable: unknown) Promise<Memory>`
- Signature135: `entityInProject(knowledge: KnowledgeClient, entityId: number, projectId: number,
  signal: AbortSignal, editable: unknown) Promise<Entity>`
- Signature136: `hydrateEntities(knowledge: KnowledgeClient, candidates: Entity[], signal:
  AbortSignal) Promise<Entity[]>`
- Signature137: `validateAttachments(knowledge: KnowledgeClient, projectId: number, request:
  Record<string, unknown>, signal: AbortSignal) Promise<void>`
- Signature138: `createMemory(client: ForgetfulClient, request: Record<string, unknown>, context:
  KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite: (() =>
  Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature139: `createEntity(knowledge: KnowledgeClient, request: Record<string, unknown>, context:
  KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite: (() =>
  Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature140: `createDocument(knowledge: KnowledgeClient, request: Record<string, unknown>,
  context: KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite:
  (() => Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature141: `createCodeArtifact(knowledge: KnowledgeClient, request: Record<string, unknown>,
  context: KnowledgeToolContext, projectId: number, signal: AbortSignal | undefined, beforeWrite:
  (() => Promise<void>) | undefined, checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature142: `executeKnowledgeWrite(client: ForgetfulClient, rawRequest: KnowledgeWriteRequest,
  context: KnowledgeToolContext, signal: AbortSignal, beforeWrite: () => Promise<void>,
  checkWriteState: () => void) Promise<KnowledgeToolResult>`
- Signature143: `constructor(client: WriteClient, readMemory: KnowledgeMemoryReader, assertCanWrite:
  () => void) unknown`
- Signature144: `-recordCreateFailure(attempt: string, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, error: unknown) Promise<void>`
- Signature145: `-createOnce(operation: { kind: string; key: string; occurrence: number; input:
  unknown; create: () => Promise<T>; }, plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, beforeWrite: KnowledgeWriteGuard | undefined) Promise<T>`
- Signature146: `-writeEntity(resource: ResourceSlot<KnowledgeEntityPlan>, plan: KnowledgeWritePlan,
  state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal | undefined,
  beforeWrite: KnowledgeWriteGuard | undefined) Promise<Entity>`
- Signature147: `-writeEntities(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature148: `-writeDocument(resource: ResourceSlot<KnowledgeDocumentPlan>, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<Document>`
- Signature149: `-writeDocuments(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature150: `-writeCodeArtifact(resource: ResourceSlot<KnowledgeCodeArtifactPlan>, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<CodeArtifact>`
- Signature151: `-writeCodeArtifacts(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature152: `-requestedAttachmentIds(plan: KnowledgeWritePlan, state: KnowledgeWriteState)
  KnowledgeAttachmentIds`
- Signature153: `-writeConnection(operation: { kind: string; key: string; input: unknown; execute:
  () => Promise<unknown> }, plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, beforeWrite: KnowledgeWriteGuard | undefined) Promise<void>`
- Signature154: `-writeAttachments(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature155: `-writeRelationship(resource: ResourceSlot<KnowledgeRelationshipPlan>, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<EntityRelationship>`
- Signature156: `-writeRelationships(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature157: `-writeEntityMemoryLink(resource: KnowledgeEntityMemoryLinkPlan, plan:
  KnowledgeWritePlan, state: KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal |
  undefined, beforeWrite: KnowledgeWriteGuard | undefined) Promise<void>`
- Signature158: `-writeEntityMemoryLinks(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature159: `-writeLinkedMemory(linkedMemoryId: number, plan: KnowledgeWritePlan, state:
  KnowledgeWriteState, save: KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite:
  KnowledgeWriteGuard | undefined) Promise<void>`
- Signature160: `-writeLinkedMemories(plan: KnowledgeWritePlan, state: KnowledgeWriteState, save:
  KnowledgeWriteSave, signal: AbortSignal | undefined, beforeWrite: KnowledgeWriteGuard | undefined)
  Promise<void>`
- Signature161: `execute(plan: KnowledgeWritePlan, previous: Partial<KnowledgeWriteState>,
  checkpoint: KnowledgeWriteCheckpoint, signal: AbortSignal, beforeWrite: KnowledgeWriteGuard)
  Promise<KnowledgeWriteState>`
- Signature162: `stateWithNumber(values: KnowledgeWriteReceipt[], key: string, id: number,
  occurrence: number) void`
- Signature163: `constructor(model: Model<any>, task: Message, settings: CompactionSettings,
  contextLimitTokens: unknown, initialHistory: CompactedMemoryHistory & { summaryMessage: Message })
  unknown`
- Signature164: `prepare(context: Context, signal: AbortSignal, sessionId: string | undefined,
  complete: SummaryCompletion, onCompacted: (history: CompactedMemoryHistory) => Promise<void>)
  Promise<number>`
- Signature165: `prepareCapture(context: Context, signal: AbortSignal, sessionId: string |
  undefined, complete: SummaryCompletion, onCompacted: (history: CompactedMemoryHistory) =>
  Promise<void>) Promise<"ready" | "progress">`
- Signature166: `-prepareContext(context: Context, signal: AbortSignal, sessionId: string |
  undefined, complete: SummaryCompletion, onCompacted: (history: CompactedMemoryHistory) =>
  Promise<void>, maxChunks: unknown) Promise<number | "progress">`
- Signature167: `-applySummary(context: Context, summary: string, lastRecord: Message, previousSize:
  number) number`
- Signature168: `evidenceMessage(record: unknown, label: string, timestamp: number, options: {
  omitThinking?: boolean }) UserMessage`
- Signature169: `assertFits(context: Context, model: Model<any>, output: number, contextWindow:
  number) void`
- Signature170: `outputCeiling(model: Model<any>, settings: typeof DEFAULT_COMPACTION_SETTINGS,
  requestedMaxTokens: unknown) number`
- Signature171: `summaryReplyAllowance(model: Model<any>, settings: typeof
  DEFAULT_COMPACTION_SETTINGS) number`
- Signature172: `shouldCondenseSummary(summary: string, model: Model<any>, settings: typeof
  DEFAULT_COMPACTION_SETTINGS) boolean`
- Signature173: `resolvedOutputAllowance(context: Context, model: Model<any>, contextWindow: number,
  settings: typeof DEFAULT_COMPACTION_SETTINGS, requestedMaxTokens: unknown) number`
- Signature174: `condenseMemorySummary(previousSummary: string, options:
  MemoryHistorySummaryOptions) Promise<string>`
- Signature175: `summarizeMemoryHistory(messages: Message[], options: MemoryHistorySummaryOptions,
  previousSummary: string) Promise<{ summary: string; count: number }>`
- Signature176: `+complete(model: Model<any>, context: Context, options: ModelsSimpleStreamOptions)
  Promise<AssistantMessage>`
- Signature177: `constructor(registry: ModelRegistryPort, selection: ModelSelection, options:
  PiMemoryModelOptions) unknown`
- Signature178: `-completeAttempt(model: Model<any>, context: Context, options:
  ModelsSimpleStreamOptions, request: ModelRequest, deadline: RequestDeadline, attempt: number,
  kind: "task" | "compaction") Promise<AssistantMessage>`
- Signature179: `-executeRead(read: ModelReadTool, call: ToolCall, request: ModelRequest, deadline:
  RequestDeadline) Promise<ToolResultMessage>`
- Signature180: `-completeWithSubmission(model: Model<any>, context: Context, options:
  ModelsSimpleStreamOptions, request: ModelRequest, deadline: RequestDeadline, prepare: () =>
  Promise<number>) Promise<unknown>`
- Signature181: `ensureCompletionFinished(response: AssistantMessage, request: ModelRequest,
  timedOut: boolean, allowToolUse: boolean) void`
- Signature182: `requestOptions(model: Model<any>, sessionId: string | undefined, transformHeaders:
  MemoryModelHeaderTransform | undefined, signal: AbortSignal) ModelsSimpleStreamOptions`
- Signature183: `appendCallCountCorrection(context: Context, response: AssistantMessage, calls:
  ToolCall[], submissionName: string, base: string, readNames: string[]) void`
- Signature184: `throwRequestFailure(error: unknown, request: ModelRequest, timedOut: boolean,
  timeoutMs: number) never`
- Signature185: `resolveMemoryModel(registry: ModelRegistryPort, selection: ModelSelection |
  undefined, options: PiMemoryModelOptions) PiMemoryModel | undefined`
- Signature186: `promptExistingProject(client: ForgetfulClient, ctx: ExtensionContext, repoName:
  string) Promise<Project | undefined>`
- Signature187: `initialiseProject(client: ForgetfulClient, ctx: ExtensionContext, repoName: string,
  ensureCurrent: () => Promise<void>) Promise<Project | undefined>`
- Signature188: `initialiseProjectForAgent(client: ForgetfulClient, ctx: ExtensionContext, repoName:
  string, input: AgentProjectInitInput, ensureCurrent: () => Promise<void>) Promise<Project>`
- Signature189: `resolveBranchId(sessionId: string, activeEntryIds: readonly string[],
  fallbackBranchId: string) Promise<string>`
- Signature190: `cancel(jobId: string, interruptedModelCall: unknown, uncertainWrite: string)
  Promise<void>`
- Signature191: `-compactJobSnapshot(job: StoredQueueJob, conversation: CompactedConversation)
  Promise<void>`
- Signature192: `pendingConflicts(identity: QueueIdentity, sessionId: string, branchId: string)
  Promise<PendingConflict[]>`
- Signature193: `listPendingConflicts(identity: QueueIdentity, sessionId: string, branchId: string)
  Promise<PendingConflict[]>`
- Signature194: `updateConflict(conflictId: string, patch: Partial<PendingConflict>)
  Promise<PendingConflict>`
- Signature195: `constructor(client: ForgetfulClient, model: MemoryModelClient, options:
  RecallServiceOptions) unknown`
- Signature196: `-recallReadTool(request: RecallRequest, resolution: ScopeResolution, candidates:
  RecallResult) ModelReadTool`
- Signature197: `-finishFailure(request: RecallRequest, deadline: DeadlineSignal, error: unknown,
  trace: { stage: string; debugTrace: string; plannerRejections: string[]; reviewRejections:
  string[]; failedReviewDebug: string | undefined; }) RecallResult`
- Signature198: `-finishReview(output: unknown, candidates: RecallResult, recallPolicy: string,
  debugTrace: string, searchFailed: boolean, reviewRejections: string[]) RecallResult`
- Signature199: `-optionalKnowledge(memories: Memory[], entityNames: string[], scope: Scope,
  projectId: number | undefined, signal: AbortSignal) Promise<KnowledgeExpansionResult | undefined>`
- Signature200: `-resultWithKnowledge(result: RecallResult, expansion: KnowledgeExpansionResult |
  undefined, knowledgeText: string) RecallResult`
- Signature201: `-authorizeProjectSelection(request: RecallRequest, deadline: DeadlineSignal, plan:
  RecallPlan) Promise<string | undefined>`
- Signature202: `-requestsDifferentProject(request: RecallRequest, plan: RecallPlan, scope: Scope)
  boolean`
- Signature203: `-searchMemories(request: RecallRequest, plan: RecallPlan, scope: Scope, resolution:
  ScopeResolution, deadline: DeadlineSignal) Promise<SearchOutcome>`
- Signature204: `-searchRequest(query: string, plan: RecallPlan, context: WorkContext, scope: Scope,
  resolution: ScopeResolution) SearchRequest`
- Signature205: `-resolveScope(context: WorkContext, scope: Scope, selectedId: number | undefined,
  supplied: Project[] | undefined, signal: AbortSignal) Promise<ScopeResolution>`
- Signature206: `formatRecall(memories: Memory[], entities: string[], recallPolicy: string,
  expansion: KnowledgeExpansionResult) { text: string; ids: number[]; knowledgeText: string }`
- Signature207: `reviewValidationDebug(value: unknown, candidates: RecallResult, mismatchDirection:
  string | undefined) string`
- Signature208: `recallReviewSubmission(candidates: RecallResult, rejections: string[], setDebug:
  (debug: string) => void) ModelSubmissionTool`
- Signature209: `deltaStartIndex(branch: SessionEntry[], afterEntryId: string | null | undefined,
  baselineEntryId: string | null | undefined) number | undefined`
- Signature210: `compactCaptureSnapshot(snapshot: CaptureSnapshot, view: CompactedConversation)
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

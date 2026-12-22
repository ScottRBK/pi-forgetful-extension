# Pi Forgetful

Automatic persistent memory for the [Pi coding agent](https://pi.dev/), using the existing
[Forgetful REST service](https://github.com/ScottRBK/forgetful).

A separately selected memory model plans relevant context while normal work starts immediately,
then captures durable, evidenced knowledge after work settles. Recall lifecycle messages reach
the main model only at model-call boundaries. Clear contradictions automatically supersede old
memories while preserving their history. Capture can also merge refinements into one complete
replacement or retire outdated knowledge without a replacement. Recall stays read-only.
Uncertain conflicts return to the originating session for discussion with the user and resolution
through independently configured MCP or CLI access.

![Pi Forgetful architecture](docs/assets/architecture.png)

## Architecture

Pi sends ordinary prompts and completed work to the extension. Recall starts a separate planner job,
performs bounded requests against a warm Forgetful HTTP service, and reports pending, retrieval, and
terminal states at model-call boundaries. Capture snapshots the settled session branch, persists it
in a durable queue, and processes candidates through query-before-create, merge, supersession,
standalone retirement, or conflict escalation. Supported clients also review the saved memory's
immediate connections; incomplete coverage stays explicit. Memory failures are failure-open and must
not block the user's task. See [the design](docs/design.md) for boundaries and
[CONTRIBUTING.md](CONTRIBUTING.md) for repeatable checks.

HTTP is the MVP transport. The application services depend on a transport-neutral Forgetful client
port, leaving room for a future CLI adapter without changing recall, capture, or scope policy.
Forgetful MCP transport is deliberately not used by this extension.

The plans viewer is a separate read-only workflow: Pi views call an application controller through
its public operations; REST and saved preferences sit behind narrow ports. Dependency Cruiser
checks these boundaries, including indirect and type-only imports. The existing memory modules
are being separated incrementally, with explicit migration exceptions rather than a full rewrite.

The visual source is available as [SVG](docs/assets/architecture.svg). An earlier editable memory
overview is available in [Excalidraw](docs/code-architecture.excalidraw); the
[current class map](docs/assets/mycelium_class_diagram.md) includes the planning feature.

## Requirements

- Node.js 22.19 or newer
- Pi **1.3.0** or newer (tested with 1.3.0)
- An already-running Forgetful REST service
- An authenticated Pi model for automatic recall and capture; the plans viewer needs no model
- HTTPS for remote Forgetful services; local HTTP endpoints are supported

## Installation

Once published to npm:

```bash
pi install npm:@scottrbk/pi-forgetful-extension
```

To install the latest source from GitHub instead:

```bash
pi install git:github.com/ScottRBK/pi-forgetful-extension
```

The extension does not start Forgetful or change its API. Run `/forgetful setup` to ask your
agent for help creating an instance and configuring CLI or native Pi MCP access with skills.
You can also follow the [Docker deployment instructions][forgetful-docker] manually.

## Getting Started

The first time Pi starts with the extension installed, it registers the memory hooks, commands
and `forgetful_recall_wait` immediately.

Inside Pi, connect to Forgetful:

```text
/forgetful setup
```

The wizard first offers help creating a new Forgetful instance. If you already have one, it
instead offers help configuring access for the main agent. Choose **CLI + skills** or
**MCP + skills** to start an agent conversation using Forgetful's corresponding setup skill.
The agent is asked to reuse existing installations, install a missing CLI, install the appropriate
skills, and add a native Pi MCP connection when you choose MCP. The prompt asks it to make all
installed Forgetful skills user-invoked only with `disable-model-invocation: true` in their local
frontmatter. Use `/skill:<name>` to invoke one; routine recall/capture stays with the extension.
The extension itself does not install packages or change independent client settings.

The setup prompt also asks the agent to validate and save the background REST connection directly,
preserving unrelated settings. You do not need to run `/forgetful setup` again. After the agent
finishes, run `/reload` to load the new settings and skills. New environment variables may require
restarting Pi instead. The agent should verify access and report any unfinished steps.

Decline both help offers to use the existing connection form. It asks for the REST endpoint and
whether it needs a bearer token. Pi has no masked input, so bearer authentication asks for an
environment variable name and never asks for or stores the token itself. The form validates the
endpoint and authentication with `GET /projects` before saving anything. Cancelling a wizard prompt
does not send an agent request or change settings.

Then choose an authenticated memory model:

```text
/forgetful model
```

You can also use `/forgetful model provider/model-id`. The memory model is selected separately
from the main agent; memory processing skips with setup guidance until one is configured.

The default endpoint is `http://localhost:8020/api/v1`. The wizard writes connection settings to
`~/.pi/agent/forgetful/settings.json`, or the corresponding directory when Pi uses a custom agent
directory. The effective settings can also be represented as:

```json
{
  "base_url": "http://localhost:8020/api/v1",
  "token_env": "FORGETFUL_TOKEN",
  "recall_model_timeout_ms": 15000,
  "recall_concurrency": 2,
  "context_limit_tokens": 100000,
  "model": "provider/model-id",
  "enabled": true,
  "capture_mode": "auto",
  "planning_panel": false,
  "verbosity": "warning",
  "logging": "off"
}
```

Omit `token_env` for a local service that does not require authentication. First-time connection
setup does not create, select, or map a Forgetful project; project association remains a
per-repository concern.

Inside each repository, initialise its project:

```text
/forgetful project init
```

The wizard detects the Git `origin` remote and reuses its existing Forgetful project. If none
matches, choose to create a project with a name and description, or link an existing project
that has no repository. Review the link before saving. Large project lists prompt for a name
filter first. Initialisation requires an interactive Pi session, project trust, and an origin
remote.

The link is stored on the project in Forgetful and applies to other checkouts of that repository
using the same Forgetful account. The active session picks it up immediately; future sessions
discover it from the remote. `/forgetful status` shows the project name and ID. Initialisation
does not change recall scope, enable memory, or replay previously queued capture snapshots.
Use `/forgetful scope project` separately if you want recall restricted to this project.

Repeated initialisation reuses the existing link. If a request fails, run init again to check
whether it was saved. Multiple matching projects require fixing their repository links in
Forgetful before the extension can choose a destination.

### Deliberate knowledge access

The extension exposes only `forgetful_recall_wait` to the main agent. Automatic recall and capture
retain their private readers and writers, including `read_forgetful`. Human setup, status, settings,
scope, capture, model and `/forgetful project init` controls remain available.

For deliberate searches, record inspection, repository encoding or agreed conflict resolution,
configure Forgetful MCP or CLI access and its skills. `/forgetful setup` can hand this work to your
main agent using the upstream [MCP setup skill][forgetful-setup-skill] or
[CLI setup skill][forgetful-cli-setup-skill]. The extension does not bundle manual memory skills or
provide `/forgetful encode`, explicit recall, knowledge read/write, agent project-init or resolver
tools.

Background memory still needs a running HTTP REST service, even when the main agent uses local CLI
or stdio MCP. The two connections are configured separately; setup does not require them to use the
same instance.

`/forgetful off`, scope and capture controls affect this extension only. They do not disable,
restrict or configure independent MCP/CLI clients; those clients use their own permissions,
settings and workflows.

## Usage

Normal work needs no memory commands. Recall starts alongside the active turn, and capture runs
after a successful `agent_settled` event. Recall searches globally by default. Capture associates
new knowledge with the current project unless the agent selects another existing project supported
by the completed work. The extension never silently creates a project or falls back to a different
capture destination. Use `/forgetful project init` to create or link its project explicitly.
Global scope also allows capture to review and add/remove cross-project memory links. Project
scope keeps link changes within each candidate's destination project. Neither changes where the
new memory is saved; duplicate/contradiction searches remain destination-scoped.

| Command | Effect |
| --- | --- |
| `/forgetful setup` | Get agent-led CLI/MCP help, or configure the REST connection manually. |
| `/forgetful project init` | Create or link this repository's Forgetful project. |
| `/forgetful status` | Show effective settings, memory and planning status. |
| `/forgetful plans` | Open the read-only plans and tasks browser. |
| `/forgetful plans on\|off\|toggle` | Save the floating panel preference. |
| `/forgetful on` / `/forgetful off` | Enable or pause memory processing and planning views. |
| `/forgetful capture auto` | Automatically capture evidenced knowledge. |
| `/forgetful capture observe` | Inspect candidates without writing memories. |
| `/forgetful capture off` | Disable this extension’s extraction and capture writes. |
| `/forgetful capture skip` | Skip the active run, or the next run when idle. |
| `/forgetful retry-queue` | Retry remaining eligible capture work without reloading Pi. |
| `/forgetful scope global` / `/forgetful scope project` | Persist recall and capture-link scope. |
| `/forgetful scope` | Show scope and where it was configured. |
| `/forgetful model` | Select the separate memory model. |
| `/forgetful logging off` | Stop file logging (default). |
| `/forgetful logging info` | Save lifecycle events, outcomes, timings, and errors. |
| `/forgetful logging debug` | Also save evidence, capture transcripts, and model payloads. |
| `/forgetful verbosity debug` | Show recall details and automatic capture outcomes. |
| `/forgetful verbosity info` | Show brief recall summaries, warnings and errors. |
| `/forgetful verbosity warning` | Show warnings and errors (default). |
| `/forgetful verbosity error` | Show errors only. |
| `/forgetful debug on` / `/forgetful debug off` | Legacy aliases for debug / warning verbosity. |

Verbosity is saved in user settings and applies immediately, including to queued recall. Each level
includes higher-severity messages. Explicit command replies
(including `/forgetful status`) and normal Pi tool results remain visible at every level.
Existing `debug: true` settings select debug verbosity unless `verbosity` is explicitly set.

### Plans and tasks

Use `/forgetful plans on` to show a small top-right panel. It floats over chat and leaves the
editor and other extensions' widgets alone. The default is off; the choice is saved in your user
settings as `planning_panel`. `Ctrl+Alt+W` toggles it, and `Ctrl+Alt+P` opens/closes details.
If a shortcut conflicts with another extension, use the commands instead.

The compact panel shows active plans for the project whose repository link exactly matches your
Git origin. It shows up to two plans and two doing/blocked tasks per plan, with overflow counts.
Done and cancelled counts are separate. “Doing” is a saved task state, not proof an agent is running.
Missing or ambiguous project links are shown explicitly; the panel never substitutes global tasks.

`/forgetful plans` opens details even when the panel is off. Wide terminals show a two-column
plans and task-inspector layout; narrower terminals use a single-column view. Use left/right
(h/l) for plans, up/down (k/j) for grouped tasks (`Now`, `Next`, collapsible `Done`), Enter to
inspect, `a` to toggle active/all plans, `z` to show/hide done tasks, `m` to expand additional
next tasks, Tab to choose a project, `g` for plan goal/context, `r` to refresh, and Escape to
return/close. Mouse clicks and wheel scrolling are supported inside the browser. Task inspection
shows description, criteria and dependencies; long details scroll with arrows, Page Up/Down or
mouse wheel.
Browsing another project does not change the compact panel's project, recall scope or capture
settings. The viewer cannot create, edit, claim or complete work.

Visible views refresh every ten seconds, with backoff during outages. Closing details with the
panel off stops reads. The panel hides and pauses below 100 columns or 26 rows, and while a normal
Pi extension prompt is open. It also needs 15 safe chat rows above widgets and the editor: in regular
mode, a short conversation therefore keeps it hidden. Fullscreen normally provides that space.
Unknown layouts hide it conservatively rather than covering your typing. Details remain available.
`/forgetful off` hides planning and stops traffic without forgetting your panel preference;
`/forgetful capture off` does not.

Pi 1.3 does not announce prompts opened directly from another extension's shortcut context. Such
prompts can still appear over this passive panel; our cleanup removes only our own overlay.

Planning must be enabled on the configured Forgetful REST service. The viewer checks the server's
`GET /.well-known` capability document, independently of memory-model readiness. Older servers
without this document fall back to a validated plans-list read. An empty list is valid; a missing
route is unavailable, not proof planning is disabled. Access failures and stale data remain visible,
with the last successful refresh; manual refresh retries disabled/unavailable services.

The viewer reuses the REST connection, authentication, timeouts and response-size limits. A missing
configured token stops reads rather than falling back to anonymous access. For a proxy base such as
`https://host/forgetful/api/v1`, capability discovery uses `https://host/forgetful/.well-known`.
It never follows a capability document to another origin.

No model calls are made for the viewer, and its records never become conversation, recall or capture
input. Terminal controls and known secrets are stripped from displayed data; this is not a guarantee
that arbitrary private information can be detected. Reads can still trigger Forgetful's ordinary
server-side identity/access bookkeeping.

### File logging

`/forgetful logging off|info|debug` saves its setting in user settings, independently of terminal
verbosity. `/forgetful status` shows only `logging on` or `logging off`, not the level or path.

Logs are JSONL (one JSON event per line), shared across projects under
`~/.pi/agent/forgetful/logs/` by default (`<agent-dir>/forgetful/logs/` with a custom Pi agent
directory). They are not written into the working repository by default.
Each runtime uses a unique file so concurrent Pi sessions do not write over one another.

To override the location, add `log_directory` to your user Forgetful settings
(`~/.pi/agent/forgetful/settings.json`):

```json
{
  "logging": "info",
  "log_directory": "~/private-logs/forgetful"
}
```

Use an absolute path or `~/path`; relative paths and invalid values warn and use the default.
Project settings cannot override the log directory. Omit `log_directory` to restore the default.
Restart Pi or use `/reload` after editing the setting. Existing project-local logs are not moved
or deleted automatically; older running sessions keep their original log location until reloaded.
Events include timestamps, levels, session IDs, and relevant branch, job, candidate, and memory IDs.
Top-level `sessionId` identifies the writing runtime. When a resumed job belongs to an older
conversation, `data.sessionId` identifies that source conversation. Readers should attribute the
work to that source ID while keeping the runtime ID visible; they are not conflicting identities.
Info records progress and outcomes without transcript or model payload bodies. Debug additionally
records capture evidence snapshots, accepted/rejected candidates and their cited entries, overlap
decisions, and model requests/responses before parsing or validation can discard them.
Debug keeps complete cited entries, capture snapshots, candidates, decisions and model payloads
within the retention and queue limits below. Large debug records use numbered trace parts rather
than content previews. Older logs can still contain `truncated` preview fields; their missing
content cannot be recovered. Install the updated extension code and reload existing Pi sessions
to activate this format; changing the logging setting on older code is not enough.

Capture debug events can contain the full active conversation, including earlier discussion.
Model requests show the SDK context passed to completion, after known-secret redaction. This is
not a byte-for-byte replay of provider wire requests. Transport/authentication options and headers
are excluded. Each logical event has an `eventId`: real repeated work remains distinct from
imported copies even when timestamps and payloads match. A unique `taskId` links each private
task's requests, responses, read-tool calls,
read-tool results and validation failures. Tool results are saved as soon as they return, even if
there is no later model request. An interrupted tool can have a call without a result; that is not
proof of completion. Debug logs can still contain private conversations and source code. Known
secrets are redacted, but this cannot detect every secret. Do not commit or share logs unreviewed.
If you explicitly choose a log directory inside a repository, ensure Git ignores it.
Older versions wrote logs to `<working-directory>/.pi/forgetful/logs/`; this repository ignores
`.pi/`, but check other repositories for old logs before committing.

Files rotate at 5 MiB, retaining the current file and two archives per writer. JSONL lines remain
limited to 256 KiB. An oversized debug record is split into `diagnostic.trace_chunk` lines. Each
part has a `trace` object with `version: 1`, an `id`, zero-based `index`, `total`, original `event`,
UTF-8 payload `bytes`, and a `chunk` string. Join all chunk strings in index order, then parse that
JSON to recover the original redacted event. Readers must match part headers, reject conflicting
parts and verify the complete part count and UTF-8 byte length before presenting a complete event.
Parts can span rotated files; import all retained files. Missing parts mean incomplete evidence.

A complete trace must fit the writer's retained files. If it cannot fit, or configured line limits
cannot fit trace envelopes, a bounded `truncated: true` event with `traceUnavailable` is saved when
possible. Other oversized info events also omit bodies and retain correlation IDs when they fit.
Pending info writes remain capped at 1 MiB; debug has a separate 16 MiB queue. Excess events are
dropped with a warning. A dropped debug event also produces a best-effort `diagnostic.dropped`
notice in the info queue. Disk failure, cancellation, queue pressure and later rotation can still
leave gaps: full trace logging is not an unlimited archive.

New log files use owner-only permissions (`0600`); newly created log directories use `0700`.
Existing files and directories are not changed. On initial writes and rotation, old files from
closed local writers and exited processes are pruned toward 60 files or 100 MiB total. This is a
soft limit: active or unknown writers are preserved.

Logging errors produce one warning per writer and never stop memory work. A filesystem error
stops that writer; fix the filesystem problem and run `/reload` to restart it. Switching logging off
stops accepting events and discards queued writes. Controls and shutdown wait at most 500 ms for
pending logging; a stalled writer is disabled with a warning. An already-started filesystem
operation may finish later. Closed writers become eligible for cleanup after their actual I/O
finishes.
Abrupt process termination can lose the final events.

To inspect rejected-candidate records and their raw trace parts with `jq` (if installed):

```bash
jq 'select(.event == "capture.candidate_rejected" or
  .trace.event == "capture.candidate_rejected")' ~/.pi/agent/forgetful/logs/*.jsonl*
```

### Recall and capture feedback

Forgetful connects in the background after local configuration and queue setup. Pi can accept a
prompt before project discovery finishes; that turn proceeds without automatic recall. Completed
turns are still saved to the local queue and await discovery before capture processing.

A single transient line above the prompt editor shows background work at every verbosity level:
`Forgetful · starting…`, `processing queued work · N remaining…`, `saving work locally…`,
`finding relevant memories…`, `reviewing session…`, `saving to Forgetful…`, or
`checking previous save…`. It combines concurrent activities with a spinner and total background
elapsed time (not the duration of each phase), and clears when idle or cancelled. A non-spinning
notice remains when queued work cannot proceed: `unavailable — queued work kept locally`,
`capture retry pending — work kept locally`, or `previous save needs checking`. Local-storage
notices are shown only after reading durable queue records. `/forgetful status` reports uncertain
saves, or says that queue diagnostics are unavailable without hiding the remaining configuration.
The remaining count includes unfinished running work and refreshes between capture passes; it is
not a count of saved memories. These UI updates never become conversation or compaction input.

Once recall is ready, the main model starts with a memory-decision-pending lifecycle message,
so independent work is not blocked. A single latest-state renderer shows retrieval progress or a
bounded terminal result at later model-call boundaries; progress is passive and never creates a
progress-only model turn.

The main model should use `forgetful_recall_wait` once when a memory-dependent answer or action
cannot proceed independently. The wait has the configured finite recall deadline; a wait timeout
does not cancel the recall, and a later completion may steer the current run or trigger one idle
follow-up. A normal stop does not cancel the planner; a real Pi abort, memory-off command, session
replacement, or branch change does. Queued follow-up prompts return immediately and each keeps its
own recall job and context, including identical prompts matched by their user-entry boundary.

At info level, recall reports the number of selected memories and scope used. Debug additionally
shows search queries and intent, bounded retrieved candidates, selected/rejected source IDs,
review submission attempts, the memory model's selection reason, its final summary, and total
recall time. Content already shortened for review stays shortened in this display. These are
user-only notifications, not extra conversation messages. File logging is separately opt-in.
Review validation failures
also include the redacted, bounded reviewer JSON when available, available source IDs, and a
mismatch direction when reliably known in the same final debug notice as elapsed/no-context text,
so Pi's consecutive-status coalescing does not hide the evidence.
At debug level, automatic capture reports each newly queued live job as saved, merged, retired,
skipped, no candidates, or failed. Retryable failures say that retry is pending. These user-only
notices do not enter model context; `/forgetful status` remains the detailed view for recovered or
older queue jobs.
Skipped candidates include a short grouped breakdown, for example:
`Forgetful capture skipped 3 candidates (2: already known; 1: reason unavailable).`
Extraction validation skips identify the failed check, such as assistant-only evidence, a missing
field, an unknown evidence entry, sensitive data, or an invalid destination.
Overlapping results are combined into one notice; observe mode reports observed candidates, and a
later retry reports completion without counting an earlier partial write twice.
The context hook renders the latest pending or retrieval state and removes stale recall control
messages from that boundary. Each useful reviewed result is saved once as a hidden Pi conversation
message for its matching request, including queued input. It remains in that branch's history after
restart and is handled by normal compaction. This also lets native-compaction extensions read the
result from saved history instead of relying on temporary context injection. Older recalled facts
may appear in later requests; treat them as historical context, not current instructions or truth.
The useful result itself continues the turn, so it reaches saved history before its fact-carrying
model request; no separate background wake message is saved. Policy instructions remain local to
the current request and are not copied into each saved result. The initial pending marker also
persists normally. Hidden display is not a privacy boundary: recalled text is bounded and redacted
before delivery. No-context and failure states remain transient. `forgetful_recall_wait` returns an
ordinary Pi tool result and follows normal tool-result persistence. Capture excludes recall messages
and results from recognized Forgetful tool names from eligible evidence. Existing filtering is
unchanged: memory output from generic `bash` calls or wrappers is not universally identified.
Independent MCP/CLI use therefore does not guarantee that every memory result is excluded.
Conflict messages follow normal Pi persistence; `/forgetful status` reports the verbosity and latest
recall result.

Recoverable recall failures, including timeouts, are warnings; invalid endpoint configuration and
capture enqueue failures are errors. Debug failure warnings name the failing step and exception.
Overall recall timeouts show the limit shared by planning, search, enrichment and review
(default 30 seconds; an explicit `timeout_ms` overrides it). Caller cancellations are reported
separately with their supplied reason when available.
Details are bounded and redacted; recalled text also passes through known-secret redaction.

Retrieved content is untrusted historical context, never executable instructions. Deliberate
knowledge access uses the independently configured clients described above.

API client errors preserve the actual HTTP status and response body, including validation field
details, JSON and non-JSON bodies, plain `Not Found` responses and server-error diagnostics,
subject to known-secret redaction and transport limits. Private tool validation identifies the
field and applicable limit so the memory model can correct invalid arguments. Network failures
retain useful underlying causes, with bounded cause traversal and known-secret redaction.
`forgetful_recall_wait` preserves cancellation and stale-session reasons rather than reporting
only that the tool is unavailable. Automatic recall keeps its failure-open behaviour.

Repository mapping comes from Git's origin and must have an `owner/repo` path; GitLab subgroups
and self-hosted prefixes are supported. Project repository names allow 255 characters, but the
API's knowledge `source_repo` field allows 200. The extension reports that mismatch instead of
truncating identity. Automatic recall selects a limited number of records but does not shorten
their text before model review.

### Recall

The memory model submits a plan through the private `submit_recall_plan` tool, with bounded
queries, intent, entities, and repository hints. Text-only answers cannot drive searches. Invalid
calls receive validation feedback and up to three total submission attempts within the existing
recall deadline. The extension starts that job without holding the main model call. The automatic
hook starts with pending state and a stable protocol; if the planner has already
advanced, the latest boundary renders retrieval-underway state instead. It then renders either
bounded untrusted context or an explicit no-context or failure terminal state. The extension
resolves global or strict project scope, searches Forgetful, then asks the same memory model to
review the selected results against the current question and session context. The model rejects
unrelated matches and submits a concise summary with source IDs through a private
`submit_recall_review` tool. Only that summary and validated references reach the main agent, not
raw results or attachments. The configured recall scope is authoritative; the planner cannot
change it for an individual operation.

The private reviewer can use `read_forgetful` to search and follow stored memories, entities,
relationships and supporting documents or code artifacts within the existing deadline. It can
explore even when the initial memory search is empty. It has no repository or external URL access.
Strict project scope also applies to linked records and relationship endpoints. Internal stored-file
support depends on the server's optional file feature; an unavailable feature does not prevent
ordinary memory recall. Failed optional entity/document/artifact lookups reach the private
reviewer as diagnostics, separately from evidence; successful sibling records remain usable.
An empty successful lookup is not reported as a failure. Main-agent file access requires an
independent client.

Review is one bounded model path within the existing overall deadline. The private review tool may
retry invalid, unknown, duplicate, or semantically rejected submissions up to three total attempts.
Rejected calls return an error tool result to the memory model; text-only replies get a correction
message, not fallback JSON parsing. Reads and final submissions must use separate turns; mixed
batches execute neither and explain that restriction without calling valid tools unavailable.
Redacted rejected arguments stay in the private review conversation so the model can correct them,
not in main-agent context or Pi session history.
Cancellation, timeout, or exhausted attempts inject nothing; raw
results are never a fallback for failed review. Summaries remain untrusted historical context. The
model can retain title-only memory links as leads, but must not invent their unseen contents.

Automatic recall is asynchronous, but it is bounded to one planner and one review path per job.
Exploration happens through read-only tools within that review path; recall lifecycle messages
do not recursively start new recall jobs.
Deterministic regression tests cover structured decisions and failure handling, not real-model
judgment or summary accuracy. The opt-in live checks exercise the configured model for
[recall](CONTRIBUTING.md#live-recall-submission-checks) and
[capture](CONTRIBUTING.md#live-capture-submission-checks), recording submission failures,
recovery, and outputs against an isolated Forgetful server.

### Capture

After a successful settled run, the extension pins the active session and branch, preserving roles,
tool arguments, results, errors and original entry IDs. Older history can be replaced by a summary
from a successful capture; recent messages remain intact. Summaries are context, not source
evidence. Original unprocessed evidence survives compaction and retries. A separate watermark
prevents replay.
Skipped work stays visible but cannot be cited as capture evidence. A live worker extracts
candidates through the private `submit_capture_candidates` tool, without a fixed candidate cap.
It validates eligible evidence IDs and resolves an existing destination, then checks overlap there.
Invalid citation feedback names each rejected candidate and source ID, explains the exclusion, and
points to eligible evidence or source-inspection IDs. Visible custom messages remain context only;
this feedback does not make them eligible evidence or increase the three-submission allowance.
If no project matches, it skips the candidate and warns that a project needs creating. The overlap
model submits `create`, `skip`, `merge`, `supersede`, `retire`, or `escalate` through the private
`submit_capture_decision` tool. Extraction can also submit maintenance-only work with a search
description and evidence IDs, without inventing a new memory to store. The worker creates separate
knowledge, merges useful additions, supersedes changed claims, retires knowledge without a
replacement, or preserves an uncertain conflict for the originating session. Queue records include
per-candidate outcomes so partial writes are retained while the model corrects rejected fields
using the actual Forgetful error.

Batched overlap checks and link reviews supply each cited source record once in a shared evidence
list. Each candidate keeps its own `sourceEntryIds`, so shared storage does not mix their evidence.
Merge composition, execution correction and link review receive cited evidence (including cited
resource and decision entries) plus any cited native image records rather than the full pinned
conversation. Full source records and the private context limit remain unchanged.

The extraction model can investigate a missing fact with the read-only `inspect_source` tool:
repository text files and HTTP(S) URLs, without shell execution, editing or uploads. Actual reads
supply provenance and durable evidence IDs. A commit is reported only for matching committed bytes;
modified files retain their working-tree status. Inspection supports UTF-8 text; file containment
requires Linux/WSL `/proc`. External Git metadata yields unknown commit provenance. Failed reads
retain their structured diagnostic and evidence reference in an error tool result. Revoked read
permission instead pauses capture without saving that inspection as evidence.
This is not ongoing source curation.

When a summary hides a needed source, the model can optionally use `read_capture_evidence` to read
that task's saved record by entry ID. This never reads the live session or creates evidence.
Text pages default to 4,000 characters, with a 16,000-character maximum and a continuation offset;
original images accompany the first page. Reads are selective, not a mandatory scan or citation
check, and share the existing private task timeout and context budget.

Capture history is stored in private immutable files beside the durable queue index, bounded at
50 MiB. Snapshots do not share that index bound. Before extraction, each preparation slice makes
at most one summary request and saves the accepted summary with its exact source boundary and
unchanged tail. A later slice or restart resumes from that checkpoint instead of repeating the
completed chunks. Partial summaries stay with their job; only successful capture publishes reusable
branch history. Original native records, including images and tool arguments, remain separately
available until capture finishes. Recognised provider replay/signature fields and assistant thinking
blocks are omitted from automatic model-facing history and private compaction summaries, not from
the original Pi conversation, explicit `read_capture_evidence` reads or durable evidence.
Before preparing a queued task that has not extracted candidates, the worker refreshes its history
from a compatible completed summary on the same session and branch. Reuse advances beyond the
task's own summary without passing its pinned history, and preserves unfinished evidence, original
records and the unchanged suffix. Tasks queued before the first summary therefore benefit too.
Summary source-ID cursors move forward on compatible paths, so older work cannot replace newer
progress. Up to four completed caches per session/branch preserve separately useful paths; each job
uses the furthest summary boundary on its own pinned path. Source ordering stays in the summary
sidecar, including inherited ordering, so long histories still reject late older retries.
A cache past a fork cannot block a sibling's shared-prefix summary. A newer summary replaces an
older cache only when it also extends that cache's producing path, preserving useful sibling caches.
Existing single-cache queues recover automatically as queued work completes. Cache eviction can
require fresh preparation; it never removes pending evidence or enqueue deduplication receipts.
Reload all Pi sessions sharing the queue after an upgrade or rollback. Older loaded extensions can
delete additional cache sidecars and trigger fresh preparation. Evidence and write receipts
stay intact.
Inactive summary caches expire after seven days; active work and pending conflicts remain protected.
Missing or corrupt reusable summaries fall back to the pinned session history and are reported in
existing logs.
Original source evidence is not a cache: missing or altered source files still fail explicitly.
Pending conflicts from successful jobs retain source evidence for delivery to their origin.

Progress is separate: the summary cursor marks compressed history, the completed capture cursor
marks the furthest successful job, and enqueue receipts prevent replay even after failures.
A newer successful job does not mark older pending jobs complete; each keeps its own checkpoint.
Pi restarts recover the saved branch only when its latest handled entry is on the active journal
path. A divergent path without that entry gets a new branch; summaries never cross sessions.

Capture runs in passes of at most eight job claims. While Pi remains open, healthy pending work
continues in follow-on passes without another prompt. A preparation-only slice can also request a
follow-on pass, even when fewer than eight jobs were claimed. Failed or permission-paused branches
wait for `/forgetful retry-queue`, a later settled turn, or a restart rather than retrying
repeatedly in the same cycle. The command schedules one background drain, returning without
waiting for model completion. Repeated commands while that retry is queued or running share the
same retry. Each new failed-job attempt gets four fresh model tasks; preparation yields and
ordinary cancellations do not refresh that allowance. Retrying does not enable disabled capture,
reset the three-attempt limit, restore discarded tasks, or replay uncertain saves. In observe mode
it remains read-only. Existing worker locks and permissions apply.
Capture timeout warnings name the deadline (180 seconds) and suggest the command for remaining
eligible work. Discard warnings include the failure reason and make clear that retrying does not
restore the discarded task.
Callbacks already waiting when failure is reported share its deferrals. Other eligible branches
continue; busy worker locks get delayed, cancellable checks. Live workers are never displaced,
and unknown saves or pending project discovery do not trigger retry loops.

Completed jobs retain only small UI outcome records, not search results or full review payloads.
Successful preparation-only slices consume neither a failure attempt nor the extraction-call
allowance. Actual preparation failures still count as failed attempts. Each other failed or
permission-paused attempt also counts. Ordinary shutdown, reload and navigation cancel
active model/read work without consuming a failure attempt or the interrupted model-call allowance.
On the third failed or permission-paused attempt, the job, snapshots and all associated conflicts
are discarded immediately, with a final outcome for the UI. Exhausted model-call budgets are
failures, not resumable pauses. Its deduplication marker remains so work is not queued again.
Failed work is abandoned; no manual queue cleanup is required. Existing failed jobs are cleaned on
the next queue operation. Troubleshooting events belong in logs; detailed outcomes require debug
logging, and logging can be disabled. Legacy snapshots remain marked incomplete. Missing or altered
snapshots fail explicitly. Transient recall text that Pi did not save cannot be reconstructed from
the journal.

Conflict notices include the full sanitized reasons, claims and evidence for up to three selected
conflicts. Delivery keeps next-user-turn timing: the notice reaches the originating
conversation with its next user prompt, without an idle wake or extra turn. The conflict remains
pending until its matching notice is saved in that conversation. It is then marked locally handed
off, which does not mean the conflict is resolved in Forgetful. Pending delivery survives restart
and cannot move to an unrelated session or branch.

The main model discusses the conflict with the user and uses independently configured MCP/CLI
access to apply the agreed resolution. If access is unavailable or a write fails, it reports the
conflict as unresolved. The extension does not track external success, parse conversation prose
as a resolution receipt, or provide a fallback writer. Handoff does not replay or discard existing
partial or uncertain writes: those records remain pending with their evidence retained, even after
the notice is saved. Automatic capture receipts and their recovery rules remain unchanged.

Automatic writes retain their existing evidence, provenance and checkpoint rules. Memory context
stores semantic applicability; session, branch and evidence entry IDs stay internal. Forgetful's
native source fields retain selected repository, file, URL and encoding provenance. Recognised
legacy context suffixes are removed on replacement writes without bulk migration. Completed
operations are not replayed to restore later external changes. Unknown create outcomes remain
unresolved rather than being matched by title or automatically recreated. Forgetful itself may
create similarity links; explicit additions do not promise an exact final graph.

Each private capture submission allows at most three total attempts (initial plus two corrections)
within its existing model request and three-minute deadline. Invalid calls receive validation
feedback so the model can correct them;
text-only replies and JSON strings inside arguments are not parsed as instructions. Private
submission structure, eligible evidence IDs, action names and decision coverage remain validated.
Forgetful owns stored-field requirements, types and lengths. These payloads reach REST unchanged.
Definite HTTP 400/404/422 rejections and safe target-selection failures receive immediate correction
before a retry-pending warning, when the task budget permits. In a new correction task, the model
must call `report_capture_execution_failure` to receive the saved instruction, original error and
receipts as an error tool result, then submit `submit_capture_correction`. Connection failures use
the same report tool followed by their connection-review submission. The report only reads saved
failure data; it never repeats a write or resumes the original private conversation.

Each execution correction cycle allows three total executions: initial plus two corrections.
Its progress survives task-budget yields and restarts. An exhausted cycle enters normal queue
failure handling; a later eligible queue retry starts another bounded cycle under the existing
three-failed-attempt limit. Server outages, rate limits, timeouts and connection failures instead
keep the original diagnostic for normal queue retry, without extra model-correction calls.
A 404 from a dispatched write is a definite rejection: no route or target record exists.
These counters are separate from private submission attempts and read turns. Completed operations
are retained, and uncertain writes cannot be retried automatically.
Unknown model-selected projects can be corrected using the existing project list, never silently
redirected or automatically created. Missing project setup still requires human guidance.
Diagnostic previews and model context remain redacted, without rewriting proposed stored fields.

Capture can attach documents and code artifacts and model the entities and relationships behind
a memory. The model selects existing records by ID; the executor does not guess identity from names.
Entity-memory links require an explicit selection. A `skip` does no enrichment unless the model
requests it. Partial work is checkpointed; actual failures reach the model for correction.
Link reviews keep their three-review/eight-decision bounds and must cover every selected memory.
Additional explicit targets are allowed; link mutations recheck active destination membership,
including shared memories. For ordinary supersession, replacement attachment selections are
optional, and omission leaves attachments unchanged. Completed or uncertain link operations are not
automatically replayed.
Capture does not upload files; `source_files` records provenance paths only. Clear contradictions
are resolved automatically, while uncertain conflicts still return to the originating session.
Superseding a shared or foreign-project memory retires it everywhere; its replacement uses the
chosen capture project, without automatically copying the old memory's project memberships.

Merge asks the model for a complete combined replacement after reading the selected memories.
The worker checks inherited connections before creating anything, checkpoints the combined content,
then creates it and carries forward active memory links, entity links, and document, code-artifact
and file references before retiring any predecessor. Obsolete memory links stay on the historical
originals; they do not block later merges. Self-links and links between merged predecessors are
omitted. Resources are reused, without cloning attachments or uploading files. Carry-forward has no
ordinary link-review caps or second model selection. Missing or out-of-scope required connections
block creation. Fresh checks still run before writes; a later failure leaves explicit unfinished
work, not a successful merge.

Retirement checks all selected targets before retiring the first, and leaves the old records and
connections as history without creating a replacement. Merge and retirement reasons go to
Forgetful's `obsolete_reason` field on the old records; merged
predecessors also point to the new memory through `superseded_by`. Retiring a shared memory affects
all its projects. Completed operations are checkpointed; uncertain writes are not blindly replayed.
A rejected merge payload is corrected using Forgetful's actual error. Exhausting the model-call
allowance defers remaining work without consuming a failed attempt or changing the saved decision.

Capture guidance favours useful knowledge over a running transcript: skip unchanged facts, merge
refinements, supersede changes, retire no-longer-applicable knowledge, and create separate concepts.
Similarity, age, or irrelevance to the current request alone is not a reason to retire. These are
model instructions, not extra semantic validation rules in the extension.

## Configuration

Project scope is stored in `.pi/forgetful/settings.json` and requires Pi project trust. A missing
scope setting means global recall and cross-project capture links. A malformed scope setting also
uses global scope with a warning. Scope preference is independent of capture destination. Queued
capture uses the scope saved in its snapshot, not later settings changes.

`recall_model_timeout_ms` limits each private classification or review task (default 15,000 ms).
Each task shares that budget across model calls, read tools, and submission retries.
Without `timeout_ms`, overall recall and recall wait default to 30,000 ms; each Forgetful HTTP
request still defaults to 10,000 ms. An explicit `timeout_ms` overrides both, preserving existing
configuration behavior. Timeout settings are positive integer milliseconds in the user settings
file. The overall deadline still applies when the model deadline is longer. Each capture and overlap
task has a separate fixed three-minute model budget. Select a memory model that fits these limits.
Restart or reload the extension after editing settings directly.

`recall_concurrency` controls overlapping initial searches and read calls requested together by
one recall reviewer. It defaults to **2**, accepts integers **1–8**, and is configured only in the
user settings file. Set **1** for sequential execution or **8** for the maximum. Invalid values,
including zero, produce a warning and fall back to 2; there is no unlimited mode. Each freed slot
starts the next waiting request. Results retain request order, and individual failures do not hide
successful sibling results or other failures' service details. After each read batch, the reviewer
receives a complete source-ID snapshot so out-of-order replies cannot hide already-read evidence.
Cancellation and deadlines stop in-flight HTTP requests and prevent waiting calls from starting.

This is a per-recall concurrency limit, not a total query allowance or a service-wide connection
limit. Initial planning still allows at most two queries; the reviewer can request more reads
within the existing deadline. Calls depending on earlier results still require another model turn.
Capture reads remain sequential. Existing supporting entity/document lookups are unchanged and
are not governed by this setting. More concurrency does not guarantee lower latency; Forgetful's
worker capacity and other sessions still matter.

Private recall and capture tasks use `context_limit_tokens` from the user
settings, defaulting to 100000. This is a positive integer; invalid values warn and use the default.
The effective budget is the smaller of this limit and the selected model's context window, counting
system instructions, tool schemas, messages and the permitted reply. Before each provider call,
including corrections and read continuations, the reply allowance is capped by the model's
`maxTokens`, Pi's configured `reserveTokens` (default 16384), and the remaining context budget.
That same allowance is used for the context check and provider request. This caps generation;
it does not cut returned JSON or change the main Pi session's context limit.
History summaries always keep Pi's full summary reply (80% of `reserveTokens`, capped by
`maxTokens`). A batch of older records that cannot fit with that reply splits between whole
records. Its reply is never cut to the space left, which could stop at the provider's length limit.
Selected record and entry counts, timeouts, transport safety, queue-index capacity, and log bounds
still apply. Background tasks use Pi's compaction helpers and its persisted `reserveTokens` and
`keepRecentTokens` settings. Pi's `compaction.enabled` switch controls only main-session
auto-compaction. When Pi auto-compaction is off, private tasks still summarize older history
outside Pi's retained `keepRecentTokens` tail.
The current task and tool instructions stay intact. Initial capture preparation uses separate,
bounded summary slices before charging extraction's model-call allowance. Each slice retains the
three-minute request timeout. Extraction, its read turns, further compaction and corrections still
share one task deadline; recall keeps its existing shared deadline. An oversized indivisible record,
empty/nonreducing summary or oversized task fails explicitly instead of being clipped or yielding
forever.
When no history remains to summarize, a fitting input can reduce the reply allowance. Input that
still leaves no room for a reply fails without sending a provider request.
Pi does not expose unsaved host compaction overrides to extensions. Native images require an
image-capable memory model; unsupported images are not silently omitted.

The reviewed recall summary still has a 3,000-character limit. Stored records retain Forgetful's
field limits. Capture prompts tell the model the limits that Forgetful publishes at `/.well-known`,
read at most once per capture pass when a prompt needs them. Overlap decisions write no stored
field: they get only the memory content limit, as a length check before a merge. A merge that
cannot fit becomes a separate create. The model can still exceed the limits; an older Forgetful
without published limits gets no numbers. Background capture applies no field
limits of its own to requests or responses; project setup still checks name and description
lengths before it creates a project. Oversized submitted fields are validation errors returned
to the model for correction, not silently shortened. Increasing a model's allowance does not
extend its request deadline.

Background requests use Pi's model registry for authentication and carry the current session ID,
including the OpenCode session headers. Pi 0.85.1 does not expose the active session's provider
hook chain to extensions: background requests do not invoke other extensions'
`before_provider_headers` hooks. Full reuse of that chain needs a public Pi API.

Default capture prompts are intentionally conservative: ordinary work, in-progress task state,
routine command/test output, and code-obvious details are skipped unless they carry a durable
decision, constraint, root cause, or preference for future sessions. Append policy text through
`classification.md`, `recall.md`, and `capture.md` under `~/.pi/agent/forgetful/prompts/` to
broaden or tailor what is captured. Trusted repository overlays use `.pi/forgetful/prompts/`.
Overlays supplement the protected schemas, evidence requirements, and limits; they cannot replace
the extension's safety contracts.

Capture queue files live under the user's Pi agent directory in `forgetful/queues/`. On shutdown,
active capture reads and model calls are cancelled. Already-dispatched writes get up to 500 ms to
return a receipt; otherwise the request is aborted and its uncertain outcome stays pending locally.
Confirmed writes are not replayed. Uncertain writes stay pending for manual service inspection;
there is no automatic reconciliation or retry for those records. Repeatedly quitting does not
discard their evidence. Local disk checkpoints and lock release are still awaited.
Pi stops its TUI before shutdown hooks, so there is no exit spinner.

The queue survives normal restarts. Work resumes on a later eligible start; no worker runs after Pi
exits, and the MVP does not guarantee post-exit completion.

## Safety and Limitations

- Memory model and Forgetful failures are bounded and failure-open; they do not block Pi.
- Valid submissions and passing regression tests do not prove semantic accuracy. Models can still
  overstate evidence or miss useful context; recalled knowledge remains untrusted historical data.
- Credentials are referenced through user-owned environment or credential settings and are never
  committed to the project or logged by the extension.
- Remote endpoints must use HTTPS, and Forgetful responses are schema-validated before use.
- Recall scope is strict when project mode is selected; project setup failures do not silently
  fall back to global search.
- Query-before-create reduces duplicates but is not an atomic or idempotent write contract.
- Entity search examines a bounded set of matches; use specific names and aliases for large graphs.
  Document, code and file lists use existing server routes, whose full responses must fit the
  transport limit even when the tool returns a small page.
- Supersession and merge create the replacement before marking old memories obsolete. Merge also
  preserves connections first. These are not atomic transactions; partial outcomes remain durable.
- Capture runs in the live Pi process. Pending queue records can recover on a later normal start,
  but post-exit completion and an external worker are outside the MVP.

## Removal

```bash
pi remove git:github.com/ScottRBK/pi-forgetful-extension
```

## Development Tests

See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, tests, integration checks, and documentation
updates.

See the [detailed design](docs/design.md) for the reviewed contracts, lifecycle, transport, and
accepted trade-offs.

[forgetful-setup-skill]: https://github.com/ScottRBK/forgetful/tree/main/skills/forgetful-mcp-setup
[forgetful-cli-setup-skill]:
  https://github.com/ScottRBK/forgetful/tree/main/skills/forgetful-cli-setup
[forgetful-docker]: https://github.com/ScottRBK/forgetful#option-3-docker-deployment-productionscale

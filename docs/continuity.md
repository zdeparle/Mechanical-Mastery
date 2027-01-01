# Saving, syncing and restoring a workspace

Start in guest mode. The browser saves work immediately. Open **Settings → Export my work** before clearing browser data, switching between preview and production, changing a schema or testing a repair. An export is a readable record of study activity, including answers and personal notes. Keep it private. Passwords, session cookies and recovery keys are outside the export.

## Moving between devices

1. Open **Workshop access** on the original device. Choose **Create** or **Sign in**. The default leaves guest work separate. **Copy guest work into my account** copies the active guest entries and leaves the originals in place.
2. Save the recovery key alongside the username in a password manager. The key is shown once. Losing both password and key prevents recovery. Using the key resets the password, invalidates other sessions and issues a replacement key. A signed-in learner with the current password can also replace a key.
3. Choose **Sync now** and check the timestamp and pending count. Sign in on the second device at the same site. Open **Sync now** there if the session was already open. The preview and production accounts are separate.
4. On a shared computer, use **Sign out & clear** while connected. This syncs outstanding edits before removing the active browser copy. **Keep a local copy & leave** switches to guest mode and queues revocation if offline. Use it only on a trusted device. Sign back into the same account in this browser to recover the pending edits.
5. **Remove this account** requires the password and explicit confirmation. It removes the private server document and this device’s account scope. Guest records, downloaded exports and other devices’ offline copies remain separate. Remove those copies on the corresponding devices.

### If the browser misses a reconnection

After an offline reload the browser can regain its connection without telling the open page. The visible page checks the browser’s local connection flag at intervals for up to 34 seconds. It checks again when you return to the page or use a key or pointer. These checks make no network requests while the flag remains offline. If the flag is stale, use **Sync now**. The service confirms the signed-in identity before sending any pending work. Sign back into the same account if the session has ended.

## Submitted work and saved readings

The clock on a timed chapter test or cumulative exam runs while the learner visits another page. A background listener submits expired sheets when the app is active or returns to the foreground. If the browser was closed or the device was asleep, the next session uses the original deadline for the report. Study mode and untimed sheets have no deadline. These are self-administered checks.

Placement reports store an optional unsure flag. A blank answer with low confidence is still blank. For older archives the matching saved question can supply the flag. Opening a solution on an unanswered item records that access separately. It does not alter the handed-in report. A correct answer marked as a guess counts in the test score and is excluded from independent evidence.

A learner can explicitly save the settings and run position from a coach question. Its lab link opens at the recorded value and offers a return link to the original activity. The replay and the ordinary lab have different workspace keys. Weekly investigations and open samples also have separate records. Only a submitted graded question can add independent evidence.

## Worked answers and changed text

The guided example and print article read the same `worked:<skill>:1` record. It stores one choice and whether it has been checked. It travels through export, import and account sync. Changing the choice never writes an assessment or extends a review interval. The paper version without JavaScript keeps the case, clue and worked reasoning available to read.

The [written edition table](../src/course/readingHistory.ts) lists the exact pairs of older and newer scene readers that share controls, frame positions and section order. Only a checked pair can carry notes forward. On the fifth section of 11-03 the question changed, so the previous answer remains visible beside its original question and the revised question starts blank. Old graded answers keep the question they were submitted against.

Progress reconstructs answer comparisons from saved submissions and graded responses. It adds no derived scores or separate history. Imported records, a late offline answer and a corrected clock all pass through the same evidence rules as new work.

## Reopening a revised week

Each reading keeps two independent records, one for the first argument and one for a revision. Both include the printed reference and original question. The reading identity covers the edition, section, purpose and prompt. A corrected page offset or a change in the example answer alone leaves the identity intact. If the assignment changes, the older note remains under its own question in the course list. PDF selections are local to the browser tab and stay out of the note records.

Run `node --import tsx scripts/check-reading-upgrade.ts /path/to/previous/dist dist` across the release that introduces margin notes. The [local rehearsal](../scripts/check-reading-upgrade.ts) opens a worked example and a measurement question on the earlier release, records the response to a flow limit and reloads offline. After switching builds, check the old attempts before entering a corrected flow. Both reading notes must survive another offline reload.

The [preview check](../scripts/preview-smoke.mjs) follows the same notes into a second browser. Use `--local --account` for the full local rehearsal or `--local --signed-only` to isolate account behavior in fresh profiles. Each run checks deletion and guest access. No shared preview link belongs in a command argument or report.

## Returning to earlier practice

The prerequisite check and scheduled exercise each keep both questions together by edition. Changing either prompt or its marking rules preserves the previous pair. The earlier question can still show a saved draft, confidence, hint or response. A new reference or a diagram that restates the same givens leaves the original mark intact.

Run [the return rehearsal](../scripts/check-return-upgrade.ts) against the previous and current build folders. It keeps the earlier series question open while another tab submits the revised one. On reopening the old tab, the learner can still change the old draft without moving that edit into the new record. After disconnecting, reopen both questions and confirm that the new nine-term argument and the older estimate still have separate histories. The same rehearsal checks that a design refresher opens its heat-transfer reference only after the new response.

## Returning to a two-part problem

A numerical limit can change the result even when a printed solution looks the same. In the reaction problem, the largest amount left by the material and energy balances is 0.267 mol. An earlier edition accepted 0.2670255 mol. The current edition rejects that excess and accepts 267 mmol. The earlier correct mark belongs to the older question.

Run [the case rehearsal](../scripts/check-case-upgrade.ts) with the older and newer build folders as the two arguments. It opens the former problem, checks both parts, saves the plan and disconnects. After the update, a second tab tries the new problem. Edit the plan in the old tab and disconnect again. Reopening each edition must restore its own inputs, marking rules and written work.

## Returning to a design review

Each saved project has its own notes and bookmarks, separate from the current draft. A paused comparison keeps both submission identifiers even when two designs use the same settings. If the linked review is unavailable, open the project from the shelf. The broken link leaves the previous resume point intact.

Trying a sensor position or replay control preserves an explanation. A change to a design variable can invalidate an earlier judgment. A revision shows the help used on the original submission and the support requested for the changed condition separately. Older reviews without a source identifier use their saved design and answers to check the original record.

### A reading that belongs to a film

A reader can follow the written explanation without fetching the video. The [edition builder](../scripts/text-edition.ts) groups the current text, film index and published chapter timings under the same content ID. An update to the film’s cut points therefore also changes the public path of the associated timings. Only visited resources are saved. The worker ignores unversioned timing requests, video ranges and account data.

The [offline checks](../tests/browser/offline.spec.ts) start with a fresh browser, open the pulley reading, save a note and disconnect. After reloading, the chapter control still has its original timing information. An earlier unversioned paragraph cannot replace the lesson. Watching a remote film still requires a connection.

## Local persistence and replay

`src/core/vault.ts` uses the `entries` store in version 2 of IndexedDB `mechanical-mastery-v2`. Keys have a guest or opaque account prefix. The synchronous `mm2:journal:` write protects an in-flight edit. The matching journal entry is removed after commit. Reload replays newer journal values. Browser storage events and BroadcastChannel relay edits and identity changes to adjacent tabs. A storage warning calls for an export before closing the tab. A private browsing session may discard all local data.

The public service worker caches a build-specific list of static resources and visited course material. It can reopen a saved test from the exact question snapshots in the vault. Initial installation and content never opened on this device can require a connection. API responses, movies, range requests and learner records stay out of the service worker cache. The browser also checks public requests that began before the worker took control and finished afterwards, including the calculator handbook. If a copy fails, the browser reports limited offline coverage and tries again when the connection returns. One prior public bundle is retained for open tabs.

The written chapters, film index and handbook share a content fingerprint. Changed text gets a new public path under `/readings/`. The active worker must confirm it knows the current entry script before the browser marks the offline copy ready. When control changes, the page checks resources it already loaded. One previous cache remains for a tab that is still open. No account data or learner answers enter this store.

Old `mm-theme` and `mm-best-scores` keys are untouched. Import accepts workshop archive versions 1 and 2. Version 1 entries without a revision get a deterministic revision. Validation checks the whole archive, entry types and bounds before merging. A future schema must have a reader and migration tests before any writer emits it. To recover a damaged workspace, export it first, test the last known good export in an isolated guest browser, verify a saved result and a note, then import into the intended scope. Keep both files until the resulting workspace has been checked.

## Calculator records

The eight general calculators save a separate draft per setup. A draft keeps the text as entered, its source units, menu choices, example number and an optional set of inputs for comparison. Both results are recalculated when the page opens. An unfinished number can be resumed. A display change never rewrites the stored coefficient. The unit converter is a scratch tool. Its link can specify the unit pair, while the typed quantity stays out of the URL, storage and account.

The camera handoff saves a separate lab record at `beam:06-03`. Copying a second setup into the lab replaces that particular record. The free lab, original shot, lesson exercise and inverse question each have their own settings. Returning a paused frame requires selecting **Use this frame** to apply it. To keep a run permanently, name and save it in the lab first.

## Leaving a moving experiment

In a lab or lesson, leaving while a machine is running saves the current frame. Returning opens it paused. The experiment inside a written scene has its own playhead. Closing the scene’s lab leaves the free lab untouched. Saving a baseline on the same screen can coexist with this delayed position update. A newer revision of that record from another tab, device or import cancels the pending position update. Switching or clearing accounts also cancels it. The deferred writer stays in memory and adds nothing to the saved record format.

## Camera experiments

A link from the camera to the scanner carries the orientation and instantaneous position. A link onward to the stop carries the two positions. Return destinations come from an allowlist. Apply the copied frame explicitly to replace settings on the new bench. Typed predictions, notes and saved comparisons stay out of these URLs. The displayed position rounds to six fractional millimeters while the calculation keeps the full value.

The `rail-survey`, `rail-stand` and `bracket-shop` records keep the reading pair and parking answer, support prediction and setup, and separate stock and custom orders respectively. The original solid rectangle has its own height, proof and limit. These records pass through the same validation as an account merge. [Saved projects](portfolio.md) separately check whether the installed model can reproduce each recorded result.

## Returning from the original site

A visit to `/#/tools` opens the nine engineering tools at `/tools`. Earlier calculator addresses such as `/#/tools/beam` go directly to the appropriate tool. The 48 lesson calculators remain under `/reference`. Recognized topic and experiment bookmarks open the related lesson, lab or reference entry. An ordinary section link still points to its heading. Bookmark handling never changes a browser storage key.

In a guest workspace on the original origin, **Settings → Earlier workshop on this browser** offers any recognized earlier theme and best quiz scores. Applying the theme requires a choice. The earlier quizzes stored only the highest rounded result on this browser. They cannot establish who took a quiz or which questions were answered. Those scores never appear as skill evidence, transfer with a guest copy or enter a normal archive. A protected preview on a separate origin cannot see the public site's local data.

## When a local entry cannot open

The reader verifies the workspace, key, revision and value of each stored entry and journal record. Messages from adjacent tabs pass the same payload checks. A malformed record from the current workspace stays separate from normal study data and sync. The reader preserves a local copy before replacing a damaged field with a usable edit. The count in Settings stays visible on the next visit.

1. Choose **Export my work** to keep the readable entries. Then choose **Download recovery file** to inspect the entries set aside on this device. Keep both files private.
2. The recovery file has its own `mechanical-mastery-recovery` format. Its entries identify the original field and whether it came from the database or journal. The omitted count records values that could not be safely represented. This file cannot be imported as coursework.
3. Check the ordinary export in an isolated guest browser before clearing anything. Read any recoverable notes as plain text. Re-enter information deliberately. If an entry belongs to a later edition, keep the files for that edition's reader.

## Sync contract

- The browser batches local edits and checks for changes on reconnect. A manual sync is available at any time. A transient failure preserves outstanding revisions for retry. Session expiry reopens the guest workspace and leaves unsent records scoped to that account.
- Distinct attempts have distinct keys. The latest edit time wins for a shared mutable record. Equal times break ties by revision. Device clock errors can affect which simultaneous edit wins. A null value records a deletion. The first hand-in accepted by the store wins for a test ID. Repeating an acknowledged revision has no further effect.
- Server revisions order delivery independently of learner clocks. Each upload carries at most 280 keys and 1,800,000 bytes including the envelope. Replies page outgoing records and confirm exact revisions. A new edit made in flight remains pending. Conditional writes retry a competing commit up to four attempts. The account document is capped at 35,000 records, 24 MiB uncompressed and 4 MiB compressed. Export before exceeding the limit.
- This is a formative course. Answer snapshots permit offline review. The learner’s own browser can read them. Never rely on this system for proctored assessment.

### A full course history on a second device

A download without pending uploads can request up to 4,096 entries per response. A byte budget normally stops a page first. A single valid large entry can still travel on its own. Upload limits and the format on disk stay the same. Older clients and servers can continue to use ordinary pages. A failed page never advances the saved cursor.

On a fresh connection with more than 280 entries, the two sides can compare the complete account after applying any pending changes that fit the first request. The [browser](../src/account/snapshot.ts) and authenticated [service](../server/sync.ts) compare digests that include the account, keys, revisions, contents and deletions. This check is transient. Every upload still needs an acknowledgement, and each changed document requires a successful conditional write. Conflicting, missing or unequal data take the ordinary download path. No digest permits access to an account.

The browser groups local writes in transactions of at most 128 different keys, splitting at repeated paths or 256,000 serialized characters. A single larger row travels alone. A failed group is retried one record at a time, keeping revision checks and the recovery journal active. See [measurements on a full course record](performance.md#syncing-a-course-record).

Open the pages you intend to use offline on each device before disconnecting. Sync transfers your work. A device also needs the page and its supporting files to display that work.

## Server and operations

`npm run dev` and `npm run preview` lazily open `.server/workshop.sqlite` on loopback using Node 24. The database file has owner-only permissions. Its `user_version` is 1. Stop local writers before copying the file for a migration test. Test a copy in a separate checkout. An unknown schema fails closed. Preserve the original file when restoring. Local development uses synthetic accounts only.

On Vercel, `api/workspace.ts` uses [private Blob](https://vercel.com/docs/vercel-blob/private-storage). Preserve the existing project connection and server-only `BLOB_READ_WRITE_TOKEN`. Never expose it as a Vite variable. The server reads a single compressed account document without the Blob cache, then uses the previous ETag for [conditional writes](https://vercel.com/docs/vercel-blob/using-blob-sdk). A compressed response can carry a weak HTTP validator. The adapter requests identity encoding and, if necessary, confirms a matching strong ETag from store metadata before a conditional mutation. A missing or changed revision forces a fresh read. Production and preview use separate prefixes under `workspace/v1/`. They share a store and its free allowance. Deploy only trusted server code to a project with this credential. Without configuration the endpoint reports unavailable and the workshop remains usable as a guest.

A salted scrypt verifier uses N = 131072, r = 8 and p = 1. The server stores fingerprints of random session secrets and one-time recovery keys. The hosted cookie is Secure, HttpOnly, SameSite Strict, host-bound and valid for up to 30 days. Up to eight live sessions are retained. State changes require a matching origin, JSON and a custom header. The service limits requests and simultaneous password work per function instance. These limits do not constitute a distributed rate limit. See OWASP’s [password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) and [session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) guidance.

For a health check, a signed-out GET to `/api/workspace` should return `mode: private` and `user: null` on the configured host. This confirms configuration only. Test actual storage with a throwaway account, two isolated contexts and deletion. Investigate a spike in 429 or 503 status counts using deployment metadata and quota totals. Keep request bodies, credentials, private paths, session data and responses out of logs. If a release breaks sync, preserve pending work, return to the last compatible build, then verify a two-device round trip before resuming. See [release recovery](release.md) and [usage planning](performance.md).

## Returning to a measurement

A saved [short session](sessions.md), coaching comparison, fault or written demonstration carries a route back to the question and a position in the experiment. The notebook link uses `at=reading`. The replay uses a separate working record keyed by skill and run identifier. If that working copy changes, the recorded observation stays available. **Restore the recorded reading** restores its controls and position. Opening a chapter design or the original camera shot still plays the corresponding run when motion is allowed.

## Keeping the question with the answer

A chapter review on the same machine can compare different candidates from one edition to the next. The earlier edition reconstructs the second proposal with its original rule. The second edition stores the settings for both alternatives. A pending answer is linked to its original inputs and candidate. Changing the working controls leaves the written notes in place and separates a stale answer from the new comparison. An invalid saved candidate cannot silently become a different question.

The two versions of each brief use separate `draft-review:` keys. The optional one-control exercise retains its own prediction, the settings held fixed, the typed test and the count last checked. Loading a test on the machine preserves the previous controls and replay position. **Restore my previous setup** returns there. Choosing a second test before restoring keeps the first return point. The guest archive and private account transport use the same validation.

A capstone draft also saves its working position when the learner navigates away during playback. A submitted project and the worked example each have a separate clock. Replacing a draft pauses the departing replay before the next one can use that clock.

## New ways to enter a quantity

A change to the accepted vocabulary can change the grade. A student might have saved a response the earlier form could not parse. A later form can accept that wording while leaving the earlier paper untouched. The written-unit change issued 28 updated papers. It preserved copies of the earlier prerequisite, return, weekly, investigation and two-part checks affected by the change. The earlier cart case can be reopened even after a new version has been checked. An old response on its own never supplies an independent check of the revised question.

## Two subjects, one machine

For a pair of linked questions, each answer belongs to the later course, the week in which the method is applied, the issued case and the question number. This lets a learner check an answer in one browser and finish the other on a second device. The draft can change after a check. The first result stays with the original wording and the record of any help. An export includes both entries. Printing a blank copy includes neither.

When the case changes, the reader can reopen earlier work from the current pair. A request for an unknown edition leaves the old answers untouched. Opening the current edition for the first time starts two fresh questions.

## Semester coursework

Each field in a weekly unit uses the same profile and export path as the workshop. A local draft is available to a guest on this device. A signed-in learner can reopen the assignment on a second device after synchronization. The problem key includes the subject, week, problem number and a digest of the question and scoring conditions. The first recorded outcome is retained when a learner revises a response. An edit to feedback alone does not invalidate it.

The assignment text and the state of the optional review are separate records. The review can be closed again. Neither writing a note nor reading the sample solution establishes independent performance.

Weekly and investigation problems save the first checked response in a separate record. The original number keeps the units the student entered. A choice uses the option index before display order is shuffled. If an older saved problem has only one check, its last submitted value is the original. Never infer an original from a draft or a record with several checks. A changed question keeps its earlier wording, choices and work under the previous edition.

Opening an assignment review saves the text at that moment for later comparison. A first copy made after a review was already seen is labeled accordingly. A student's correction, critique of a sample and evidence for individual criteria remain editable. Downloaded notes can include all of these responses. The generic print view excludes them.

Review questions keep separate records for their starting date, first opening, hint and answer. An edit to the weekly problem or a change to a later draft cannot replace the first check. The response record and current draft can arrive in either order. A review that appears on two devices only counts once after sync.

An older recall question can have a different answer rule from its replacement. Superseded questions appear under **Earlier versions** only when the active learner opened them. The page shows the original question, the saved answer or draft, and why the contract changed. Nothing on that page awards credit or reveals a second question that the student has yet to open.

Each guided example has a key for its course, week and question edition. The first and second decisions each have an editable choice and a separate, fixed response. Skipping stores an explicit empty choice. A second response received first during synchronization leaves the later steps closed until the first response arrives. A guided choice cannot register as an independent solution.

Course records read the active profile on demand. A shared syllabus link carries only the course identifier and the requested view. The downloadable study summary omits personal responses and the contents of open exams. It does not replace a full backup.

The review mark belongs to a course and week. Each distinct study-sheet prompt also has its own private note. The first prompt keeps the original note key. A changed question gets a suffix derived from its text. When someone has work on a previous prompt, **Earlier question and notes** shows both together and allows edits. Marks and notes stay separate from first-attempt scores. Return links and the two printable documents exclude private text. An archived prerequisite or review question retains its original wording, choices, units and response. When review prompts change, the scheduler can carry over the previous interval. A new pair starts with its own first question.

A formula problem is identified by course, week and edition. The question text, given equations, symbol definitions, positivity assumptions, target, units and expression determine the edition. The [formula record](../src/degree/algebra/record.ts) stores the first checked expression, whether it was correct and whether help had already been used. A hint and a derivation have separate fixed events. Rechecking updates only the latest check. A change to the input leaves the earlier result attached to the expression originally entered. Private working notes remain editable up to 2,400 characters. The exported study summary omits their contents and all entered expressions. A full progress export includes them.

Weekly section addresses are shared links. The number after `#idea-` identifies a heading within a particular week. Reordering that week never rewrites a student’s notes, answers or course position. The interactive reader and the script-free version both use the [original addresses](../scripts/reading-addresses.json). A change in the highlighted section while scrolling does not save any activity to the profile.

### Course plans and investigation links

The [study plan](../src/degree/advising/choose.ts) reads the current profile. It creates no attempt, never opens a lab stage and ignores unsubmitted exam answers. The link may name a week. The text download contains advice and public study paths without the student's response text or private exam run identifiers. The underlying record uses the original edition and check time when available. A prediction draft stays editable until the student opens the observations. Earlier readers could expose a full investigation in one action. On return, navigation honors that earlier access without inventing a forecast or a score.

### Private field notes

A [field record](../src/degree/field/progress.ts) includes the subject, edition and grid dimensions. Predictions, conclusions and follow-up notes use separate keys. Each set has its own editable grid, first comparison and latest comparison. An incomplete or invalid number can remain in a draft. The reader compares a complete table using the original method and saves the prediction that was current at that check. Editing a cell hides the result until the table matches a checked copy or the student compares it again.

The first comparison follows the same immutable merge rule as other first submissions. The [transport validator](../src/degree/field/validation.ts) accepts bounded strings and grids. It accepts neither an uploaded outcome nor a substituted grade. The reader recomputes the result from the numbers. A changed method needs a new edition and the original content kept beside it. Both the private export and the signed-in record can contain student notes. The blank printout and the synthetic example are built entirely from course content.

### End-of-term decisions

The [review record](../src/degree/termReview/record.ts) separates the first and revised conditions. Working answers and arguments can change after a check. The original entries and recommendation are kept independently, along with evidence that a hint or solution was used. A first check or a deliberate solution reveal opens the change in conditions. A second such action opens the comparison, writing checklist and extension. A later edit cannot remove earlier help, and none of this material becomes a course exam mark.

### An exam that crosses a release

A saved attempt has its own ID, course, form and edition. The [paper lookup](../src/degree/paper.ts) checks all four together with the duration and number of questions. A missing edition or a mismatched link leaves the saved work alone. The student can reconnect to check for an update. Only a new start can choose the current form. The issued paper archive contains course content. Personal answers remain in the learner’s profile.

To exercise a transition, build the two commits separately and keep their output folders. In the newer checkout, use `node --import tsx scripts/check-exam-upgrade.ts /path/to/earlier/dist /path/to/newer/dist`. The first test pair uses the computing midterm before and after its stopping-rule revision. Use a different fixture when testing a different change. The check serves both builds in succession on a private loopback address, disconnects twice, compares a draft including its flag and notes, and verifies submission from two tabs and the original grade after another sitting.

For the next change use the same command with `--slide` after the two directories. Build the earlier folder from `bda83059`. The earlier Mechanical Design Final A sets one dimension to 25.60 mm. The new paper gives 25.64 mm. A response of 35 μm keeps the original mark on the earlier paper. The current question needs 15 μm. The test also checks that the new diagram stays off the earlier edition.

A missing drawing or a failed reading request does not prevent a student from viewing the question, answering, submitting or reopening the report. The timer runs independently of optional figures.

To check the revised optics problem, build commit `9fd7c0ff` and run `node --import tsx scripts/check-exam-upgrade.ts /path/to/earlier/dist dist --aperture`. In the earlier Physics II paper, the marker accepts 3.17 mm. The new question specifies a coefficient and asks for the exact threshold under that model. The old submission keeps its score. Entering 3.17 mm on a fresh paper elicits a comment on diffraction. The equivalent 0.003172 m meets the stated limit.

### Two versions of a study question

Use the same two builds with `node --import tsx scripts/check-sheet-upgrade.ts /path/to/earlier/dist dist`. Start a note on three reference marks in Senior Design II, week 8. The new version asks about a set of calibration errors. The review mark stays on the week. A new note belongs to the new question. Open the earlier version to read the first draft. The test repeats the transition offline, checks the two open tabs and inspects a worked printout for private material.

### A textbook in the same browser

A local textbook stays outside the account. The [file selector](../src/degree/books/Locator.tsx) checks the PDF header, creates a browser object URL and keeps that URL in the page’s memory by book. The link can follow the same book from week to week inside the app. **Forget this PDF** revokes the URL. Changing profiles, clearing the desk or leaving the page revokes the links, including a selection still being opened. Reloading starts with no book connected. An open viewer may retain a copy until closed.

Neither the PDF nor its file name, object URL or page override goes into a workspace entry, export, study record, upload queue or service worker cache. The public syllabus contains ordinary bibliographic references and page numbers. The browser tests use a synthetic file and check for outgoing writes, persistent storage, revocation and reset on reload.

### Checking storage for long courses

Run `node --import tsx scripts/check-study-size.ts` to build a private, in-memory test set. The command uses the published course indexes and generated text. It makes no network calls, creates no accounts and uses no personal information. It validates an export, uploads batches into a temporary journal, then checks every returned revision through the same paging logic used by the server.

The estimate includes a first and a corrected check, both help events, an expression and an 800-character note for every formula problem. It also includes two choices and responses per published guided example, two checks per weekly and investigation problem, a 540-character note for every current and earlier study question and a review mark for each week, a 1,000-character assignment draft and a 1,200-character revision with a shared opening, 2,000-character reports, both stages of each extended problem, all four papers per subject and each available prerequisite, follow-up and writing guide. It reserves two forecasts per investigation. It omits workshop activity, additional attempts at exams, earlier graded editions and the separate senior design notebook. Compression depends on the answers and the random identifiers. This estimate describes a sample profile. Longer submissions and repeated exams can exceed it.

### Revising an argument over a term

The [weekly notebook](../src/degree/timetable/Question.tsx) keeps the first argument and the revision under separate keys. Each key includes the term, week and edition. Clearing one margin leaves the other intact. The download includes earlier notes under their original question. Printing a blank worksheet includes neither entry.

In the [paired problem check](../scripts/check-pair-upgrade.ts), begin with an earlier question, reconnect after an edit and compare both records. The [design review check](../scripts/check-review-upgrade.ts) also writes a late correction offline. Returning to an older review must retain its own drawings and limits, even if the newer review is already open elsewhere. A synchronized record must never reveal the second set of conditions on a fresh attempt.

## More than one correction to a paper

Senior Design II Final A has two successive corrections. [The history check](../tests/assessment/issueHistory.ts) steps back from the current edition through each recorded predecessor. A broken or circular chain fails verification. Each earlier form retains its own question wording, number formatting, diagrams and answer rules. A student returning to an open paper should see the same deadline and the exact problem they left. Opening a new sitting uses the current paper. The [assessment tests](../tests/assessment/limit-editions.test.ts) replay earlier entries that would now be outside the stated limit.

The 16 [retained weekly questions](../src/degree/earlier.json) in this revision also keep earlier work readable. A correction to an exercise or its numerical boundary never earns a new independent attempt on the student's behalf.

## Large exports and interrupted saves

Open **Settings → Export my work** before clearing a browser or moving to another device. If the export opens a list, save every numbered file and keep the set together. Each file contains at most 35,000 records and 32,000,000 bytes of UTF-8 JSON. A timed test and its original hand-in stay in the same file.

On the new device, open **Settings → Import a copy**. Check the destination before each merge. You can restore the files in any order in a guest workspace, including while offline once the app is available. Merge every file before opening an exercise. If the process stops, repeat the interrupted file. Repeating a file keeps the same attempts. Check a result and a saved note before erasing the earlier device.

If you see **Check browser storage**, keep the tab open and export your work. Free space or restore permission for the browser to save data. Retry the import or choose **Sync now**. When neither the journal nor the database accepts a write, a change may exist only in the open tab. A failure to keep a local copy stops the sync cursor at the last confirmed page.

The account limits remain 35,000 records, 24 MiB uncompressed and 4 MiB compressed. New study writes leave 8 KiB free at each byte limit for session changes and account recovery. Accounts already within that margin can reduce their size. On a very full older account, a new sign-in may close the oldest session to preserve the original records. Sign in again there if needed. If a sync reaches the limit, keep an export of work from the device with the latest changes.

The [recovery checks](../tests/browser/storage-recovery.spec.ts) restore downloaded files on a fresh guest profile, reload and compare every revision. [Server tests](../tests/account/capacity.test.ts) also keep earlier sessions and account recovery in view when a valid older record leaves almost no free space. These tests use generated data.

## Opening a saved answer during an update

An update installs only after the complete public shell passes the [worker checks](../scripts/service-worker.js). A redirected file, a sign-in document, an unexpected media type or an integrity failure leaves the working version in place. The new worker can read a previous release’s assets for an open tab. It keeps a single copy of shared files and carries forward optional readings. Account requests and video ranges bypass this cache.

If a new course bundle has yet to arrive when a connection drops, the recovery view can show an existing assignment as read-only text. Reconnect and reopen the week to edit it. Browser eviction or an unvisited lesson can leave a file unavailable. Keep an export for longer interruptions. The [browser tests](../tests/browser/offline-assignment.spec.ts) cover the written work separately from film playback.

The revised Calculus II week 12 bound and Physics II week 6 settling instructions include a note for returning writers. Only the two named ungraded guides use this compatibility rule. It preserves the submitted wording and the comparison copy. The scanner study saves the part number, load case, use of help and first calculations separately. A later note cannot alter the recorded attempt.

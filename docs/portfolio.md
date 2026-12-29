# Reading a project review

The project shelf covers Save the rover, Fix the ghost print and Keep the camera cool. Open a saved design in **Progress** to inspect the submitted settings. **Replay the decision** starts at the physical reading that mattered. A comparison keeps both submissions intact.

## Read the two scores separately

The design point measures the machine’s performance. A rail that passes the stress and sag limits can still earn only half a point if a lighter section works. A repair that keeps the module cool can also use more fan power than needed. The print project awards the whole design point to any choice that meets its limits.

The original review adds the physical explanation, calculation and self-assessed tradeoff to the design point. A passing machine with two wrong answers and no self-assessment earns 1 out of 4. The changed brief uses the same four checks. Divide that result by four for the adaptation point, then add it to the chosen original review. The two reviews keep separate records of worked help. Neither sets a skill’s mastery level.

The [project notes](projects.md) cover the models, assumptions and replay controls.

## When a review cannot open

| What you see                                                       | What you can do                                                                                                                                                                    |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A review from another edition                                      | Keep an export. Use the edition that recorded the decision if it is available. The current model does not grade that copy.                                                         |
| A setting outside the model range or an answer with unusable units | Check the original device. A copy with intact inputs can be merged in Settings. A failed numerical answer with valid units is still a playable review.                             |
| A revision with a saved copy of the original                       | Its original settings and answers can be checked directly. The separate review link appears only when the matching original is present.                                            |
| A revision and original that disagree                              | Both records remain in the export. The revision has no current grade until its original can be established.                                                                        |
| A link to a missing review                                         | Check the active profile and project. Opening a missing review leaves the working draft and the previous Today destination alone.                                                  |
| A damaged local entry set aside by the app                         | In **Settings → Your data**, use **Download recovery file** for that local copy. Keep it private. This file is for inspection and cannot be merged as an ordinary progress export. |

**Export my work** keeps the normal saved records, including intact envelopes from other editions. **Import a copy** validates the whole file before offering a merge. A malformed file changes nothing. When two copies have the same key, the newer edit wins, with a stable revision tie break. An older backup can be inspected in a separate empty profile without replacing work on the current device.

## How the records are read

- [The transport schema](../src/projects/schema.ts) is shared by the browser, file import and sync. It checks the project, record key, exact review route, required settings and nested answers. A draft can contain unfinished work. A submitted answer and the original copied into a revision must identify a choice and supply a numerical entry. The schema has no runtime imports.
- [The review reader](../src/projects/review.ts) checks settings against the active controls and parses quantities in the units of each brief. It rebuilds the title, route, summary and grade from the inputs. Stored result fields cannot select a destination or award credit.
- [The portfolio reader](../src/projects/portfolio.ts) checks revisions against any available original, including its settings, statement and recorded assistance. Earlier records without the optional original assistance or baseline ID still open. Matching control values alone cannot identify the author’s earlier reasoning.
- Progress, the project directory, submission counts and comparison menus share the playable rows. First and latest refer to saved times across both briefs of one project. Equal times use the stable submission ID. The original and revised briefs count attempts separately. Links and notes use the submission ID, so identical attempt numbers on separate devices cannot merge the reviews.
- The usual working key is `project:<project>`. If it contains an unavailable copy, edits use `project:<project>:studio-1`. All views resolve the newest readable draft. Removing an unavailable copy does not strand the other draft. Both remain exportable while present. If neither occupied slot can open, the editor leaves them untouched.
- Progress loads the project reader only for a profile with portfolio entries. Repeated reads reuse calculations for an unchanged vault entry. An import, edit or profile change supplies a different entry even when two IDs match.

## Verification

With a running local development server, run the focused checks from the project root.

```sh
node --import tsx --test tests/projects/*.test.ts tests/core/*.test.ts tests/account/*.test.ts
MM_TEST_URL=http://127.0.0.1:5274 npm run e2e -- tests/browser/portfolio.spec.ts tests/browser/project-notes.spec.ts
```

The fixtures exercise all three projects, both briefs, older archive fields, equivalent quantities, mismatched routes, unavailable records, a revision arriving before its original, and draft changes in both sync orders. Browser tests use temporary local profiles. They do not establish production account availability or verify a physical installation.

## Reviewing the first submission from a revision

Open the original responses in a revised project. The saved copy retains the design, explanation, typed calculation and tradeoff. The review reconstructs the original questions, choices and units using that brief, and checks the first four points again. It does not manufacture a separate attempt or a replay position when the first submission is missing. In an editable revision, inspecting the earlier settings preserves the answers to the changed brief. A submitted review remains read-only.

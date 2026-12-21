# EVF wait/delete research

**Status: STATIC ANALYSIS AND PLAN ONLY. No console was used for this set.
Nothing here is console-tested.**

Date: 2026-12-21. This is a shorter set rebuilt from the earlier chat. The
earlier draft files are not in this repository.

Target: the PS5 14.00 bench from the old payload test. The static model uses
the 13.60 dump and the 14.22 helpers and wrappers. The 14.00 wrapper and wait
helper were not available. The 14.00 behavior is inferred.

Grades:
- **[S]**: read from source or assembly.
- **[I]**: inferred.
- **[M]**: console record cited from the earlier notes.

## Short answer

The reviewed static path does not show a use-after-free (UAF) window.

- The 13.60 and 14.22 wrappers and helpers match. [S]
- Destroy sets the waiter cancel bit, wakes the waiter, and drain-waits on
  `+0x4c` before it frees the object. [S] 13.60 and 14.22; [I] 14.00.
- The first lookup uses the shared sx lock (`sx_slock`). Delete can pass this
  lock while a waiter sleeps. The free still waits for the drain gate and an
  exclusive re-lookup. [S]
- The reviewed path has no access to the object after free. [S] 13.60 and
  14.22; [I] 14.00.

## The old test is invalid

The old 14.00 notes said "EVF wait/delete race works" and "UAF OK". Those
claims are invalid.

- The old payload read `result[3]` to patch the syscall arguments. That slot
  held pipe fd 16, not the EVF handle.
- Both the parent 542 call and the child 539 call got 16. `evf_wait(16)`
  returned ESRCH (3) at once. No waiter blocked and no delete woke it. [M]
- `result[2]` was the `evf_create` return before extra calls were added.
  After the KASLR calls were added, `evf_create` moved to `result[8]`. The
  notes say the payload changed to source from `result[8]`, but the corrected
  test was never run. [M]

No clean record shows a blocked 542 call woken by 539.

## Prediction for the corrected retest

| Field | Expected |
|---|---|
| 538 `evf_create` return | valid handle (> 2, nonzero) |
| `wait_handle_arg` | same as 538 handle |
| `delete_handle_arg` | same as 538 handle |
| neither handle field | equals `pipe_fd` (old bug value 16) |
| 542 wait return | `0x0D` (ECANCELED) |
| 8-byte output | eight zero bytes (prefill `A5`x8 overwritten) |
| 539 delete return | `0` |
| `child_done` | `1` |

These are predictions from the static model. They are not console results.

## Stop rules

- Stop after one clean capture.
- Stop at once on any mismatch, error code, return `3` (ESRCH), missing
  output, crash, or 10 s hang.
- Hard cap: 3 attempts, one per boot. Use a retry only when the record is
  lost.
- Do not add spray, E1/E2/E3, or other escalation steps.

## Files

- [wait-delete-retest-plan.md](wait-delete-retest-plan.md) - corrected test,
  record fields, and decision table.
- [sys542-wrapper-analysis.md](sys542-wrapper-analysis.md) - 13.60 and 14.22
  wrapper and helper model.
- [payload-edits-draft.md](payload-edits-draft.md) - JS edit draft with anchor
  names. It needs local `payload.js` names before use.

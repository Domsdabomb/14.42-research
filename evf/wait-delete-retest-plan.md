# EVF wait/delete retest plan - corrected

**Status: PLAN ONLY. No console was used for this plan. Nothing here has been
run.**

Target: the PS5 14.00 bench from the old payload test. The static prediction
comes from the 13.60 dump and the 14.22 helpers and wrappers. The 14.00
wrapper and wait helper are not available, so this test checks the 14.00
behavior against the 13.60/14.22 model.

See also: [EVF README](README.md), [static model](sys542-wrapper-analysis.md),
[payload edit draft](payload-edits-draft.md).

## 1. Why the old test must be discarded

The earlier records show a wrong-handle bug in the old payload:

- The old pipe patch read `result[3]` to patch the syscall arguments. That
  slot held pipe fd 16, not the EVF handle.
- Both the parent 542 call and the child 539 call got 16. `evf_wait(16)`
  returns ESRCH (3) at once, because no EVF has ID 16.
- `result[2]` was the `evf_create` return before extra calls were added.
  After the KASLR calls were added, `evf_create` moved to `result[8]`. The
  notes say the payload changed to source from `result[8]`, but the corrected
  test was never run.

The old "EVF wait/delete race works" record has no clean observation of a
blocked 542 call woken by 539. Do not use it as proof.

Also fix the ABI error in the 2026-12-18 note:

- The note listed `542(evf_id, pattern, flags=0x11, 0, out)`. That swaps the
  last two arguments.
- The 13.60 wrapper reads argument 4 (`uap+0x18`) as the optional 8-byte
  output pointer, and argument 5 (`uap+0x20`) as the optional 4-byte timeout
  pointer. [S] `sys_542.c:606-674`, `sys_542.md`.

## 2. Corrected test shape

### 538 `evf_create` handle

- Use the result slot of the 538 call as the only handle source.
- Capture the slot index at build time. Do not hardcode `result[3]` or assume
  `result[8]` after call edits.
- Check that the call record at that index is syscall 538.
- Patch both the parent 542 arg0 slot and the child 539 arg0 slot from this
  one slot.

The payload draft uses:

```js
var EVF_CREATE_SLOT = calls.length;
// Add the 538 call here with the local payload's call-add form.
if (calls[EVF_CREATE_SLOT].rax !== 538) {
  throw new Error('EVF_CREATE_SLOT_NOT_538');
}
var EVF_CREATE_SRC = EVF_RES(EVF_CREATE_SLOT);
```

### 542 `evf_wait` arguments

Call `542` with these five arguments, in this order:

| Order | Value |
|---|---|
| 1 | handle from the 538 result slot |
| 2 | `1` (pattern) |
| 3 | `0x01` (mode) |
| 4 | pointer to the 8-byte output buffer (`EVF_OUT`) |
| 5 | `0` (timeout pointer, so the wait blocks) |

Do not pass the pipe fd as arg0. Do not swap arguments 4 and 5.

### 539 `evf_delete` in the child

- The child call must get the same handle as the 542 arg0.
- The parent patches the child 539 arg0 slot before it spawns the child.
- Remove the old child-chain pipe patch pair.
- Remove the old 4080-byte child chain fill. The new child chain must stay
  inside `malloc(0x1100)`.
- Stop the child from racing too early: the child blocks on a gate read, then
  sleeps 200 ms, then calls 539.

### 8-byte output buffer

- Use a mapped, 8-byte-aligned buffer: `EVF_OUT = stg + 0xE400`.
- Prefill it with `A5 A5 A5 A5 A5 A5 A5 A5` before the run.
- Include the 8 bytes in the final UDP record.
- After the wait is canceled, the model predicts eight zero bytes. The `A5`
  prefill must be overwritten. If it is not, the output copyout did not happen.

### Child gate

The old payload already had a child gate. Use this order:

1. The child blocks on a read from `EVF_GATE_RD`.
2. The parent writes one byte to `EVF_GATE_WR` and enters 542 at once.
3. The child wakes, sleeps 200 ms, then calls 539 with the patched handle.
4. The child stores the 539 return value and sets `child_done = 1`.
5. The child signals done to the parent. The parent sends the UDP record only
   after 542 returns and the child is done.

If the local payload has separate gate pipe fds, use them. If not, add a gate
pipe and a done signal pipe. The exact local fd names must come from the local
`payload.js`.

## 3. Recorded result fields

Send `stg + 0xE000` with length `0x440` (see the payload draft). The host
parser must use the slot indices in the record, not hardcoded result slots.

| Field | Size | Source | Pass check |
|---|---|---|---|
| `create_slot` | 4 | JS at build time | `create_slot * 8 < 0x400` |
| `wait_slot` | 4 | JS at build time | `wait_slot * 8 < 0x400` |
| `evf_create_ret` | 8 | result slot of 538 | valid handle (> 2, nonzero) |
| `wait_ret` | 8 | result slot of 542 | low 32 bits = `0x0000000D` |
| `wait_handle_arg` | 8 | value used for 542 arg0 | equals `evf_create_ret` |
| `delete_handle_arg` | 8 | value used for 539 arg0 | equals `evf_create_ret` |
| `pipe_fd` | 4 | local patch pipe fd | not equal to any handle field |
| `gate_rd` | 4 | local gate read fd | for the record |
| `gate_wr` | 4 | local gate write fd | for the record |
| `OUT` | 8 | 542 output buffer | eight zero bytes, not `A5` |
| `delete_ret` | 8 | 539 return in child | `0` |
| `child_done` | 8 | child writes `1` | `1` |

No handle field may equal `pipe_fd` (old bug value 16). No handle may come
from `result[3]`, a pipe fd, a thread id, or a hardcoded constant.

## 4. Offline preflight

Before a console run, check these items on the host only:

- The 538 slot check passes (`calls[EVF_CREATE_SLOT].rax === 538`).
- The 542 argument list is `[handle, 1, 0x01, EVF_OUT, 0]`.
- The 4th argument is `EVF_OUT`; the 5th argument is `0`.
- `EVF_OUT` is mapped, 8-byte aligned, and prefilled with `A5`x8.
- Both handle patch destinations use `EVF_CREATE_SRC`.
- No code path uses `result[3]` or pipe fd 16 as the handle.
- The new child chain fits in `malloc(0x1100)` and has no 4080-byte fill.
- The final UDP send uses `stg + EVF_RES_OFF` and `EVF_REC_LEN`.
- The JSON/record parser reads the slot indices from the record.

## 5. Expected model result

- 538 returns a valid handle (> 2, nonzero).
- 539 returns `0`.
- 542 returns `0x0D` (ECANCELED).
- The 8-byte output is all zero.
- `wait_handle_arg` and `delete_handle_arg` equal the 538 handle.
- No crash and no 10 s hang. The final UDP record arrives within 10 s.

These are model predictions. The run must confirm them.

## 6. Stop rules

- Stop after one clean capture.
- Stop at once on any mismatch, error code, return `3` (ESRCH), missing
  output, crash, or 10 s hang.
- Hard cap: 3 attempts, one per boot. Retry only when the record is lost.
- Do not add spray, E1/E2/E3, or other escalation steps.

## 7. Decision table

| Observation | Meaning | Action |
|---|---|---|
| `wait_ret = 0x0D`, `OUT = 00 x8`, `delete_ret = 0`, `child_done = 1`, handles equal 538 return, no crash or hang | Matches the static model | Clean capture. Stop. Do not escalate. |
| `wait_ret = 3` (ESRCH), or a handle field equals `pipe_fd` (old value 16) | Wrong handle path. This is the old bug. | Invalid test. Fix the handle source. Do not claim a race or a UAF. |
| `wait_ret = 0`, or `OUT` still holds `A5` or a nonzero pattern | Wait did not cancel as predicted. | Stop. Review the model and record. Do not claim a UAF. |
| `delete_ret != 0` or `child_done != 1` | Child call failed or did not finish. | Stop. Review the child chain and gate. |
| No UDP record within 10 s, crash, or hang | Run failed. | Stop. Do not escalate. Retry only under the lost-record rule. |

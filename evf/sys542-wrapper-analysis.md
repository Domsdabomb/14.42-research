# EVF sys542/sys539 static model

**Status: STATIC ONLY. Not console-tested.**

Inputs: 13.60 dump, plus the 14.22 helpers and wrappers. The 14.00 wrapper and
wait helper were not available. The 14.00 behavior is inferred from the 13.60
and 14.22 code, which match.

## Syscalls and ABI

- `538` = `evf_create`
- `539` = `evf_delete`
- `542` = `evf_wait`

The 13.60 wrapper for `542` takes five arguments:

| Argument | uap offset | Meaning |
|---|---|---|
| 1st (arg0) | - | EVF handle |
| 2nd (arg1) | - | pattern |
| 3rd (arg2) | - | mode |
| 4th (arg3) | `uap+0x18` | optional 8-byte output pointer |
| 5th (arg4) | `uap+0x20` | optional 4-byte timeout pointer |

Retest values: pattern `1`, mode `0x01`, timeout pointer `0`.

**ABI correction:** the 4th argument is the output pointer and the 5th
argument is the timeout pointer. The old 2026-12-18 note had these two
arguments swapped. [S]

Wrapper error paths:
- Missing handle -> return `3` (ESRCH).
- Invalid mode or pattern -> return `0x16`.
- Waiter canceled by destroy -> return `0x0D` (ECANCELED).

The wrapper copies out the output before the wait error replaces the status.
A canceled waiter can return `0x0D` and still have its output written. [S]

## Wait helper

- If the DESTROYED flag is set at entry, return `0x0D`.
- Timeout `0` uses the blocking cv wait `0x73e780(obj+0x28, obj+0x08, 0)`.
- Destroy sets the waiter cancel bit (`waiter+0x29 |= 2`) and broadcasts.
- Destroy then drain-waits for waiters on `+0x4c`.

## Delete, destroy, and lock order

- The first lookup uses the shared sx lock (`sx_slock`). Delete can pass this
  lock while a waiter sleeps.
- Destroy sets the cancel bit and wakes the waiter.
- Destroy drain-waits on `+0x4c` before it frees the object.
- The free path needs an exclusive re-lookup.
- The reviewed path does not access the object after free. [S] 13.60 and
  14.22; [I] 14.00.

## Related EVF calls

An earlier review of the set, cancel, poll, and close paths found no access
after free. Those paths use the same lock and sleep model. This rebuilt set
does not repeat that full review.

## 14.22 helper names

- `evf_trywait_dda870`
- `evf_set_dda940`
- `evf_cancel_ddab70`
- `evf_destroy_ddacb0`

## What this means for the old test

The old "race works" record cannot be used as proof. The old payload read
`result[3]` to patch the syscall arguments. That slot held pipe fd 16, not the
EVF handle. Both 542 and 539 got 16. `evf_wait(16)` returned ESRCH at once.
The test never blocked a waiter and never woke it with delete.

## Sources

The earlier analysis used these sources. They are not included in this repo.

- 13.60 dump: `details/kernel_handlers/decompiled/sys_542.c:606-674` and
  `details/kernel_handlers/analysis/sys_542.md`.
- 14.22 public ELF analysis: helper names above; ELF SHA-256
  `c2ee77967dfebe3b63d00670b3385ea7b3af264ebf2ff645fdb9ed4ec390b17d`.
- 14.00 wrapper and wait helper: not available.

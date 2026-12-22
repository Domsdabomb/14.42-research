# elnino K1 cross-check (14.42 port)

Reference: `BreadJS/elnino` (`src/native/boot.js`, `src/firmware/offsets/14.20.js`,
`14.22.js`, `14.23.js`; the same offsets are used for 14.20/14.22/14.23).
Read-only comparison; no 14.42 value is assumed from it.

## K1 trigger flow

- elnino packs the same fake graph at CF+`0x58` (`pack_callback_graph_stage`)
  and uses the same `W64(0xb0, callable - 1)` preset (`WeakHashSet::forEach`
  WeakPtr ref adds 1).
- Callable wrapper (14.20 `wk_function_ap 0x7162570`, `wk_function_slot2
  0x4800e00`, observer wrapper vtable `0x716a6f0`):
  `W+0` = callable table, `W+8` = one argument, `W+0x10` = function
  (`stage_write64(STAGE_K, targets.ap)`, `(STAGE_K+8, bufAddr)`,
  `(STAGE_K+16, fnAddr)`); slot2 is the thunk `call [W+0x10]([W+8])`.
- Every K1 trigger sets `target.sizeAdjust = next_size_adjust()` (`110%` /
  `111%`); `triggerK1(bufAddr, fnAddr)` is one helper so setjmp and longjmp
  calls share the same JS/C stack depth.
- The `jmp_buf` is a separate stage area (`JMPBUF_ORIG = 0x3000`, 0xc8 bytes),
  not the wrapper. FreeBSD amd64 layout: `+0x00` rip, `+0x08` rbx, `+0x10`
  rsp, `+0x18` rbp, `+0x20..+0x38` r12..r15, `+0x40` fpucw, `+0x44` mxcsr,
  `+0x48..` sigset.

## Offsets relative to VT (14.20 reference)

| Item | 14.20 delta | 14.42 candidate delta |
|---|---|---|
| wrapper vtable (`wk_function_ap` base) | `-0x36200` | `-0x366f8` |
| `wk_function_ap` | `-0x3e380` | `-0x3e878` |
| `wk_function_slot2` | `-0x299faf0` | `-0x29a9078` |
| table = wrapper vtable - `0x8180` | yes | yes (`-0x3e878`) |
| slot0 = empty stub / `wk_ret` | `-0x317f1a0` | `-0x31971c8` |
| slot2 - slot0 | `0x7df6b0` | `0x7df8b0` |

The 14.42 table at `-0x3e878` has slots `-0x31971c8`, `-0x30dbdf8`,
`-0x29a9078` (runs 8/9/10), repeated at `+0x40`/`+0x48`/`+0x50`. Slot0 is
the same empty stub as `wk_client_ap` slot 4 (as in elnino: `wk_ret`).

## GOT and libc

- 14.20 GOT: `setjmp` slot `0x3e38`, `longjmp` slot `0x2828`; the import
  cluster before `setjmp` ends at `0x3e08` (`setjmp` is `+0x30` past the
  tail). GOT base `0x1cf000` from VT.
- 14.42 GOT (base delta `0x1d0000`): 31-entry cluster `0x2930..0x2a38`
  (tail `0x2a38`). Candidate D: `longjmp` at slot `0x2a40` (libc+`0x5de70`),
  `setjmp` at slot `0x2a68` (libc+`0x5de20`, `+0x30` past the tail). Both in
  the libc band and `0x50` apart, which is elnino's pre-check
  (`in_lib(setjmp) && in_lib(longjmp) && longjmp - setjmp === 0x50`).
- libc RVAs match elnino's 14.20 libSceLibcInternal: `memcpy 0x5ad80`,
  `time 0x64cb0`, `strerror 0x7b5a0`. Candidate E hi (`0x7b5a0`/`0x7b5f0`)
  is `strerror`, so E is not setjmp/longjmp. Candidates G/H/I are one
  `0x50`-spaced family `0xdcfd0`, `0xdd020`, `0xdd0b0`, `0xdd100`, `0xdd150`.

These facts support candidate D. They do not prove it: step 2 must give
`ok=1` (a real FreeBSD jmp_buf) and step 3 must give `returned=1`.

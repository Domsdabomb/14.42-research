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

## Probe v10 run findings (14.42, runs 11/12)

- Both boots: `relay-ref ... arg10=0x21|c28=0x100|g78=0|g7c=512|gb0ok=1|cfOp=2|cfMax=1024`.
  `c28=0x100` is a balanced ref/deref pair (`Ref<Client>` ctor + vector
  dtor); `g7c` stays 512, so the fake observer `forEach` cleanup did not
  run; `g78=0`, so the observer callback did not run.
- `cfMax` stays 1024 and `cfOp=2` for one fake client: `computeSize()`
  (`removeNullReferences()`) wrote `op=0`, the loop `++` wrote `op=1`, and
  one more op took `op` to 2. 14.42 `CSSFontFace::Client` vtable is the old
  layout (slots 2/5 = empty stub, real `ref`/`deref` at slots 6/7) and
  `WeakHashSet` has 3 fields with `max` untouched by cleanup (pre-4d7698241f),
  so the extra op is not a 2.42 cleanup write.
- Hypothesis (not proven): 14.42 `iterateClients` has
  `if (clients.contains(client))` before the callback. Old-API
  `contains(value)` adds one op, then reads `value.weakPtrFactory().m_impl`
  at fake client+8 (`graph+0x20`, 0 in v10), gets null, and returns false.
  Probe v11 writes `W64(0x20, graph+0x80)` (fake `WeakPtrImpl` with
  `m_ptr = graph+0x18`), adds a control trigger with the real table
  (`MEASURE-K1-CTRL`), runs the callable step after step 1, and drops the
  4A..4E stage-vtable probes (4A killed both v10 boots).

## Run 13 (probe v11) and PS5 WebKit 1400 source check

- Control with the real client table: `key=4|size=8|opBefore=7|opAfter=6|
  maxAfter=1024` (3 live clients of 4 keys; one dead key was removed by
  `removeNullReferences`). 2 ops per live client (loop `++` plus a
  `contains` check) fits; hypothesis supported, not proven.
- `MEASURE-K1-ATTR hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `MEASURE-K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08`;
  `candTable 0x80f6ca570`; `W 0x10003aa400`, `WVT 0x10003aa600`,
  `BUF 0x10003aa800`, `ARG 0x10003aa900`.
- `K1-SYNC-1 step=1|relay-ref|kind=sa|W=0x00000010003aa400|cycles=130`, then
  no `K1-POST-1`, restore or result: v11 step 1 (stage vtable) killed the
  WebProcess after the fake client passed `contains` and the callback ran.
- `WebKit_1400.zip` (Sony OSS, 1.6 GB, last modified 2026-10-15) matches
  the binary layout: `CSSFontFace` has no vptr (`~CSSFontFace()` is
  non-virtual; a different snapshot has `virtual ~CSSFontFace()`),
  `m_clients` at +`0x58`, op +`0x60`, max +`0x64`, `m_wrapper` +`0x68`;
  `CSSFontFaceSet` `m_fontModifiedObservers` at +`0x58`, `m_fontEventClients`
  +`0x68`; `WeakHashSet::forEach` uses `map(m_set, ...)` (no WeakHashSet op
  change, so `g78` stays 0) and its `WeakPtr` ref adds 1; `HashTable::clear()`
  is null-safe. A backport of upstream 5aedb82710
  (`if (clients.contains(client)) callback(client);`, 2026-07-03) fits the
  old `WeakHashSet` API. The chain from `contains` to `Function::call` has
  no null fault, so the stage vtable at `W+0` is the likely fault: a vtable
  CFI check would reject a stage address point (`.text` is execute-only, so
  this is not proven). elnino and PR #415 always use the real callable table
  (`candTable = VT - 0x3e878`); probe v12 does the same and adds the
  empty-observer-set step.

## Probe v12 runs 14-43 (14.42): thirty-boot confirmation

Thirty boots confirm the K1 trigger path, the callable table and candidate D on
14.42 (`VERDICT MEASURE_OK`, total cycles 152/152/143/152/158/140/140/146/152/152/140/152/146/152/149/152/146/143/140/146/146/143/152/152/152/149/152/152/152/140). All VT-anchored
deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
`functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
`s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; `rip - VT = -0x16c175b`,
`r13 - VT = -0x1c598`; `cw=0x037f`, `mx=0x9fe1`, `returned=1`, restore `ok=1`.
Per-run details: `analysis/v12-runs.md`, `analysis/v12-runs-2.md`,
`analysis/v12-runs-3.md`, `analysis/v12-runs-4.md`, `analysis/v12-runs-5.md`,
`analysis/v12-runs-6.md`, `analysis/v12-runs-7.md`, `analysis/v12-runs-8.md`,
`analysis/v12-runs-9.md`, `analysis/v12-runs-10.md`,
`analysis/v12-runs-11.md`, `analysis/v12-runs-12.md`,
`analysis/v12-runs-13.md`, `analysis/v12-runs-14.md`,
`analysis/v12-runs-15.md`, `analysis/v12-runs-16.md`,
`analysis/v12-runs-17.md`, `analysis/v12-runs-18.md` and
`analysis/v12-runs-19.md`.

`calibrated: false` stays until the offset table is filled and the base
convention is settled.

## elnino 14.42 support (2026-12-24): placeholder only

- Commit `aa3434308d` ("firmware: Add support for PS5 firmware version
  14.42") only appends `'14.42'` to `SUPPORTED_FIRMWARES`.
- The 14.42 files come from `fbbbc814a3` ("Maybe 14.42 also works?"):
  `offsets/14.42.js` is `calibrated:false`. Most entries are old 14.20/14.23
  values (`wk_function_ap 0x7162570`, `wk_ret 0x4021750`, `wk_pivot
  0x6ad821e`, ...); `wk_client_ap 0x726dbd0`, `wk_fake_client_vtable
  0x726d948`, `wk_client_font_property_changed 0x4009c20` and
  `wk_function_slot2 0x47f7d70` are earlier 14.40 draft values with the old
  base bias. `0x726dbd0 - 0x3198de8 = +0x40d4de8`, not the `+0xccde8` that
  our 14.42 runs measure. There is no 14.42 console measurement.
- The merged 14.40 table (PR #39, `d53b08f329`, "measured on retail 14.40")
  agrees with our 14.42 K1 deltas from `vtable_css_font_accessor 0x3198de8`:
  `wk_client_ap 0x3265bd0` = `+0xccde8`, `wk_fake_client_vtable 0x3265948`
  = `+0xccb60`, `wk_function_ap 0x315a570` = `-0x3e878`,
  `wk_function_slot2 0x7efd70` = `-0x29a9078`. Its 11 shared gadget RVAs
  match galberik's `OFFSETS_14_40` (`wk_pivot 0x2acc47e`, `wk_ret 0x2bc4`,
  pops, `wk_store_rax_ret 0x413da`, `wk_errno_got 0x336a3c0`, `lk_errno
  0xf890`, `lk_notify 0x49a0`). This supports the 14.40 base; it does not
  prove the 14.42 gadget bytes. Galberik-only entries remain single-source.
- Probe v14 uses the galberik set, not the elnino 14.42 file.

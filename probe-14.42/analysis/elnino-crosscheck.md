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

## Run 14 (probe v12): candidate D works

- `MEASURE-K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x8202ca570`
  (VT `0x820308de8`; module slide `+0x10c00000` against run 13).
- Step 1 `emptyobs`: `K1-SYNC-1`, `K1-POST-1` and
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133). `contains`, the `fontPropertyChanged` entry and an empty
  `forEach` survived with no callable call.
- Step 1b `callable`: `MEASURE-K1-CALLABLE-TABLE shapeOk=1`
  (`s0=-0x31971c8`, `s2=-0x29a9078`); `K1-SYNC-1B`, `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=1024|err=ok` (cycles=139). The real callable table
  (`VT - 0x3e878`) and the elnino wrapper layout work on 14.42. v11 died
  with a stage vtable at `W+0`; v12 does not use one.
- Step 2 `setjmp`: `K1-SYNC-2` (`sj=0x82cb2de20|buf=0x10003aa800`);
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x81ec4768d|rbx=0x1003da7348|
  rsp=0x7efa8e818|rbp=0x7efa8e870|r12=1|r13=0x8202ec850|r14=0x1003da7350|
  r15=0x7efa8e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`. The host terminal cuts the preview at 300 chars;
  `K1-RESULT` gives `sjOk=1`, and step 3 ran, so `res.ok` was true. The
  jmp_buf has the FreeBSD amd64 shape: saved return address at +0, rbx at
  +8, rsp at +0x10, rbp at +0x18, r12..r15 at +0x20..+0x38, x87 cw at
  +0x40 (`0x037f`), mxcsr at +0x44 (`0x9fe1`).
- Step 3 `longjmp`: `MEASURE-K1-LJ-PRE` (`lj=0x82cb2de70`, same saved
  rip/rsp), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145). `longjmp` resumed the step-2 context and the `sizeAdjust`
  setter returned to JS.
- `MEASURE-K1-RESTORE table=0x1000894290|expect=0x1000894290|op=7|max=1024|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x82cb2de20|
  ljAddr=0x82cb2de70|sjOk=1|rip=0x81ec4768d|rsp=0x7efa8e818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT MEASURE_OK cycles=152`.

Candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`, `longjmp` libc+`0x5de70`
@ GOT+`0x2a40`) is a real `setjmp`/`longjmp` pair on 14.42. The other nine
candidates are untested. Run 15 (below) confirms these values on a second
boot. All stay `calibrated: false`.

## Run 15 (probe v12, second boot): cross-boot confirmation

- `MEASURE-K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003c5400|BUF=0x10003c5800|ARG=0x10003c5900|candTable=0x817332570`
  (VT `0x817370de8`); `CALLABLE-TABLE shapeOk=1`.
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B`, `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=512|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x83fdade20|buf=0x10003c5800`),
  `MEASURE-K1-SJ buf=0x10003c5800|rip=0x815caf68d|rbx=0x1003c3f3d8|
  rsp=0x7efb82818|rbp=0x7efb82870|r12=1|r13=0x817354850|r14=0x1003c3f3e0|
  r15=0x7efb82888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=139), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x83fdade70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x1000890290|expect=0x1000890290|op=7|max=512|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x83fdade20|
  ljAddr=0x83fdade70|sjOk=1|rip=0x815caf68d|rsp=0x7efb82818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT MEASURE_OK cycles=152`.

Cross-boot check against run 14:

- VT deltas agree: `stub -0x31971c8`, `s4 -0x16bebf8`, `s6 -0x28d9758`,
  `s7 -0x16beb08`, `candTable -0x3e878`, `functionAP -0x366f8`,
  `clientAP +0xccde8`, fake client vtable `+0xccb60`, `clientAP - fakeVt
  0x288`, `slot4 -0x31971c8`. Function-table candidate slots `s0 -0x31971c8`,
  `s1 -0x30dbdf8`, `s2 -0x29a9078` agree.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok` again; `max` is
  `512` here and `1024` in run 14 (`maxBefore`/`maxAfter` grow by doubling,
  so the absolute value depends on the boot's history; `op` steps agree).
- Step 1 `arg10=0|c28=0x100|g20ok=1|cfOp=2`, step 1b
  `arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|cfOp=2`, matching run
  14. `cfMax` follows the table `max` (`512` here).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `c28=0x100`, `cfOp=2` match.
  `rip` is `0x81ec4768d` in run 14 and `0x815caf68d` in run 15; both give
  `rip - VT = -0x16c175b` (module-like, inside the WebKit image band used by
  `fr_is_module_like`). `rsp`, `rbx`, `rbp`, `r13`..`r15` change with ASLR;
  `r13 - VT = -0x1c598` in both.
- ASLR slides against run 14: module band `-0x8f98000` (VT, candTable, rip),
  libc band `+0x13280000` (setjmp `0x82cb2de20` -> `0x83fdade20`, longjmp
  `0x82cb2de70` -> `0x83fdade70`).
- Heap addresses shift between boots (`table` `0x1000894290` ->
  `0x1000890290`, `backing` `0x10003a8000` -> `0x10003c3000`, `W`/`BUF`/`ARG`
  at backing+`0x2400`/`0x2800`/`0x2900`, graph at backing+`0x2000`). The
  relevant deltas are unchanged.

## Run 16 (probe v12, third boot): third confirmation

- rid `f1442-mxzldi3x-tgfi40`, `MEASURE-DONE cycles=143/256|beacons=354`.
- VT `0x82f10cde8`; CF `0x100027ae80`; table `0x1000894290`; face
  `0x10030e4b40`; `K1-LOCATE backing=0x10003a8000|vecSize=2|nonce=1`;
  graph `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x82f0ce570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81ace5e20|longjmpSlot=0x2a40|
  longjmp=0x81ace5e70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=110).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=124).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=1024|err=ok` (cycles=130).
- Step 2: `K1-SYNC-2` (`sj=0x81ace5e20|buf=0x10003aa800`),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x82da4b68d|rbx=0x10034aea20|
  rsp=0x7efd3a818|rbp=0x7efd3a870|r12=1|r13=0x82f0f0850|r14=0x10034aea28|
  r15=0x7efd3a888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=130), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81ace5e70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=136).
- `MEASURE-K1-RESTORE table=0x1000894290|expect=0x1000894290|op=7|max=1024|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x81ace5e20|
  ljAddr=0x81ace5e70|sjOk=1|rip=0x82da4b68d|rsp=0x7efd3a818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=143`; `VERDICT MEASURE_OK cycles=143`.

Cross-boot check against runs 14/15:

- VT deltas agree: `stub -0x31971c8`, `s4 -0x16bebf8`, `s6 -0x28d9758`,
  `s7 -0x16beb08`, `candTable -0x3e878`, `functionAP -0x366f8`,
  `clientAP +0xccde8`, fake client vtable `+0xccb60`, `clientAP - fakeVt
  0x288`, `slot4 -0x31971c8`. Function-table candidate slots `s0 -0x31971c8`,
  `s1 -0x30dbdf8`, `s2 -0x29a9078` agree. Fake client vtable slots
  `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`, `-0x16bebf8`,
  `-0x31971c8`, `-0x28d9758`, `-0x16beb08` agree. Function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318` agrees.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here, as in run 14 (512 in run 15), so `max` is not fixed. `cfMax` is
  `1024` in steps 1/1b/3 and follows the table `max`.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `c28=0x100`, `cfOp=2` match.
  `rip` gives `rip - VT = -0x16c175b` (module-like), and
  `r13 - VT = -0x1c598`, as in runs 14/15. `rsp`, `rbx`, `rbp`, `r14`,
  `r15` change with ASLR and heap layout.
- ASLR slides against run 15: module `+0x17d9c000` (VT, candTable, rip),
  libc `-0x250c8000` (setjmp `0x83fdade20` -> `0x81ace5e20`, longjmp
  `0x83fdade70` -> `0x81ace5e70`). Against run 14: module `+0xee04000`,
  libc `-0x11e48000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is the same hypothesis.
- Heap addresses repeat run 14 values in this boot (`table` `0x1000894290`,
  `backing` `0x10003a8000`, `W` `0x10003aa400`); `face` is `0x10030e4b40`
  and `set` is `0x10001ec7f8`.
- Per-boot timing and dump size vary: total cycles `143` here vs `152` in
  runs 14/15; each step cycle count is 9 lower (`K1-CTRL` 110 vs 119, steps
  124/130/136 vs 133/139/145). `MEASURE-GOT-DUMP-COUNT 1100` (1027 in run
  15), `MEASURE-GOT-PAIR50-COUNT 49` (47 in run 15),
  `MEASURE-GOT-EXTREST real=2|noise=144` (real=4 in run 15). The state
  values and deltas do not change.

## Run 17 (probe v12, fourth boot): fourth confirmation

- rid `f1442-mxzlpefs-9yrg3i`, `MEASURE-DONE cycles=152/256|beacons=346`.
- VT `0x8364d0de8`; CF `0x100027ae80`; table `0x100088c290`; set
  `0x10001ec7f8`; face `0x1002fe8600`; `K1-LOCATE backing=0x10003a8000|
  vecSize=2|nonce=1`; graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`.
- Client bucket order differs this boot: `CLIENT-0` is the dead client
  (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`), `CLIENT-1` is the live
  client (`0x10001ec4c8`, `vtable=0x83659d948`, `vtDelta=0xccb60`,
  `tableOk=1`), `CLIENT-2` is `0x1000a496a0` (`vtDelta=0xccde8`).
  `MEASURE-CLIENT-PICK` still picks `vtable=0x83659d948|delta=0xccb60|
  tableOk=1|cycles=38`.
- `FUNCTION-AP vt=0x83649a6f0|delta=-0x366f8|libLike=1`;
  `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x836492570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81e73de20|longjmpSlot=0x2a40|
  longjmp=0x81e73de70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=119).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x81e73de20|buf=0x10003aa800`),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x834e0f68d|rbx=0x1003d0f150|
  rsp=0x7eff1a818|rbp=0x7eff1a870|r12=1|r13=0x8364b4850|r14=0x1003d0f158|
  r15=0x7eff1a888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=139), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81e73de70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x100088c290|expect=0x100088c290|op=7|max=1024|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x81e73de20|
  ljAddr=0x81e73de70|sjOk=1|rip=0x834e0f68d|rsp=0x7eff1a818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT MEASURE_OK cycles=152`.

Cross-boot check against runs 14-16:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16, 512 in run 15). Total cycles are `152` again,
  as in runs 14/15; each step cycle count matches them (`K1-CTRL` 119, steps
  133/139/145). Run 16 gave `143`, with the same state values.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-16.
- ASLR slides against run 16: module `+0x73c4000` (VT, candTable, rip),
  libc `+0x3a58000` (setjmp `0x81ace5e20` -> `0x81e73de20`, longjmp
  `0x81ace5e70` -> `0x81e73de70`). Against run 14: module `+0x161c8000`,
  libc `-0xe3f0000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged.
- Heap: `backing`/`graph`/`W`/`BUF`/`ARG` repeat the run 14/16 addresses;
  `table` is a new value `0x100088c290`; `face` is `0x1002fe8600`;
  `WEAK-FACE` is `0x1000a496a0` and `WRAPPER-IMPL` is `0x1000a169b0`.
  `CLIENT-*` bucket order changed (live client at index 1), but
  `CLIENT-PICK` still selects `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1054` (1100 in run 16,
  1027 in run 15), `MEASURE-GOT-PAIR50-COUNT 44` (49 in run 16, 47 in run
  15), `MEASURE-GOT-EXTREST real=5|noise=144` (real=2 in run 16, real=4 in
  run 15). `MEASURE-GOT-WIN nonzero=109261|moduleLike=84040|ext=1203`.

Four boots now confirm the K1 trigger path, the callable table and candidate D
on 14.42. `calibrated: false` stays until the offset table is filled and the
base convention is settled.

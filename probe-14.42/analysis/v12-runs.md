# Probe v12 runs on 14.42 (runs 14-18)

Detailed logs for probe v12 (five boots). Reference material and the
summary are in `elnino-crosscheck.md`.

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

## Run 18 (probe v12, fifth boot): fifth confirmation

- rid `f1442-mxzlyiyx-fe7l3u`, `MEASURE-DONE cycles=158/256|beacons=381`.
- VT `0x830768de8`; CF `0x1000279740` (different from `0x100027ae80` in
  runs 14-17); table `0x10008d8560`; set `0x1002949fe0`; face
  `0x100336a4c0`; `K1-LOCATE backing=0x10003dd000|vecSize=2|nonce=1`;
  graph `0x10003df000`; `W`/`BUF`/`ARG` `0x10003df400`/`f800`/`f900`.
- `MEASURE-FA 0x10002293f0|strings=400|hitIdx=0|cand=1` (`hitIdx` is 0
  here and 15 in runs 14-17; Stage 1/2 still work).
- Client bucket order: `CLIENT-0` dead (`0x100027b558`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-1` is `0x1001fc4800` (`vtDelta=0xccde8`,
  `obsTable=0xc0000010c0000010`, `tableOk=0`); `CLIENT-2` is the live
  client (`0x1002963eb0`, `vtable=0x830835948`, `vtDelta=0xccb60`,
  `obsTable=0x10008d8290`, `keys=1|size=8|ent=1|tableOk=1`).
  `MEASURE-CLIENT-PICK` still picks `vtable=0x830835948|delta=0xccb60|
  tableOk=1|cycles=38`. `MEASURE-WEAK-FACE` is `0x1001fc4800`.
- `OBSERVER 0x100027b5d0`; `WRAPPER 0x10022772b0` (backptr
  `0x10022772c0`, `backOk=1`); `FUNCTION-AP vt=0x8307326f0|
  delta=-0x366f8|libLike=1|realSelector=0x100027b540`;
  `WRAPPER-IMPL 0x1002110660`.
- `K1-WIRE cf=0x1000279740|graph=0x10003df000|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x83072a570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81bc79e20|longjmpSlot=0x2a40|
  longjmp=0x81bc79e70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=125).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=139).
- Step 1b: `K1-SYNC-1B` (`W=0x10003df400|arg=0x10003df900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=1024|err=ok` (cycles=145).
- Step 2: `K1-SYNC-2` (`sj=0x81bc79e20|buf=0x10003df800`),
  `MEASURE-K1-SJ buf=0x10003df800|rip=0x82f0a768d|rbx=0x1003e0ea18|
  rsp=0x7eff12818|rbp=0x7eff12870|r12=1|r13=0x83074c850|r14=0x1003e0ea20|
  r15=0x7eff12888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=145), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81bc79e70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=151).
- `MEASURE-K1-RESTORE table=0x10008d8560|expect=0x10008d8560|op=7|max=1024|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x81bc79e20|
  ljAddr=0x81bc79e70|sjOk=1|rip=0x82f0a768d|rsp=0x7eff12818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=158`; `VERDICT MEASURE_OK cycles=158`.

Cross-boot check against runs 14-17:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here. Total cycles are `158` this boot (152 in runs 14/15/17, 143 in
  run 16); the step cycle counts are 6 higher than the 152 runs (`K1-CTRL`
  125, steps 139/145/151, restore 158).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-17.
- ASLR slides against run 17: module `-0x5d68000` (VT, candTable, rip),
  libc `-0x2ac4000` (setjmp `0x81e73de20` -> `0x81bc79e20`, longjmp
  `0x81e73de70` -> `0x81bc79e70`). Against run 14: module `+0x10460000`,
  libc `-0x10eb4000`. Against run 16: module `+0x165c000`, libc
  `+0xf94000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged.
- Heap layout changes more this boot: `CF` is `0x1000279740`, not
  `0x100027ae80`; `table` `0x10008d8560`; `backing` `0x10003dd000`;
  graph/`W`/`BUF`/`ARG` keep the same offsets from backing (`+0x2000`/
  `+0x2400`/`+0x2800`/`+0x2900`). `K1-RESTORE` reads back the new table
  and gives `ok=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1220` (1054 in run 17,
  1100 in run 16, 1027 in run 15), `MEASURE-GOT-PAIR50-COUNT 52` (44 in
  run 17, 49 in run 16, 47 in run 15), `MEASURE-GOT-EXTREST real=3|
  noise=143` (real=5 in run 17, real=2 in run 16, real=4 in run 15).
  `MEASURE-GOT-WIN nonzero=109269|moduleLike=83874|ext=1366`.

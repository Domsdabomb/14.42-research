# Probe v12 runs on 14.42 (runs 26-27)

Detailed logs for probe v12, runs 26-27. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 28-29 in
`v12-runs-6.md`, runs 30 onward in `v12-runs-7.md`; reference material
and the summary are in `elnino-crosscheck.md`.

## Run 26 (probe v12, thirteenth boot): thirteenth confirmation

- rid `f1442-mxzrgfj1-e0zqn8`, `MEASURE-DONE cycles=146/256|beacons=384`.
- VT `0x81fa58de8`; CF `0x100027ae80`; table `0x10001cb620` (new value);
  set `0x10001ec7f8`; face `0x10030fe340`; `K1-LOCATE
  backing=0x10003d1000|vecSize=2|nonce=1`; graph `0x10003d3000`;
  `W`/`BUF`/`ARG` `0x10003d3400`/`3800`/`3900`. `MEASURE-FA
  0x1000709140|strings=400|hitIdx=15|cand=1`; `ACTIVE-FA5 0x10002f1600`.
- Bucket order: `CLIENT-0` is `0x1000ab5df0` (`vtable=0x81fb25bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`);
  `CLIENT-1` is the live client (`0x10001ec4c8`, `vtable=0x81fb25948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e40:heap`); `CLIENT-2` is
  dead (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x81fb25948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007e1e40`; `WRAPPER
  0x10007e1e30` (backptr `0x10007e1e40`, `backOk=1`); `FUNCTION-AP
  vt=0x81fa226f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a128b0`; `WRAPPER weakFace=0x1000ab5df0|
  clientAP=0x81fb25bd0|clientAPDelta=0xccde8|backing=0x100027ae80|
  promise=0x10009e3c80|backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x81fa58de8`. `REAL-K` fields: `-0x0 0x81fa226f0`, `-0x8
  0x1000278f00`, `-0x10 0x3f00000002`, `-0x18 0x1000278f90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003d3000|graphPtr=0x10003d303c|
  origTable=0x10001cb620|table=0x10003d303c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=121`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003d3400|BUF=0x10003d3800|ARG=0x10003d3900|candTable=0x81fa1a570`;
  `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x835451e20|longjmpSlot=0x2a40|
  longjmp=0x835451e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=113`.
- Step 1: `K1-SYNC-1` (cycles=124), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=127).
- Step 1b: `K1-SYNC-1B` (`W=0x10003d3400|arg=0x10003d3900`, cycles=130),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=133).
- Step 2: `K1-SYNC-2` (`sj=0x835451e20|buf=0x10003d3800`, cycles=133),
  `MEASURE-K1-SJ buf=0x10003d3800|rip=0x81e39768d|rbx=0x1003e6ec18|
  rsp=0x7ef30e818|rbp=0x7ef30e870|r12=1|r13=0x81fa3c850|r14=0x1003e6ec20|
  r15=0x7ef30e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x835451e70`, same saved rip/rsp,
  cycles=136), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=139).
- `MEASURE-K1-RESTORE table=0x10001cb620|expect=0x10001cb620|op=7|max=1024|
  ok=1` (cycles=146); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x835451e20|ljAddr=0x835451e70|sjOk=1|rip=0x81e39768d|
  rsp=0x7ef30e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=146`; `VERDICT
  MEASURE_OK cycles=146`.

Cross-boot check against runs 14-25:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20/22/24/25/26, 512 in runs 15/19/21/23).
  Total cycles are `146` again (as run 21; 140 in runs 19/20/24, 152 in
  runs 14/15/17/22/23/25, 143 in run 16, 158 in run 18). The split is
  `K1-CTRL` 113, steps 124/127/130/133/136/139, restore 146.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-25.
  `rbx=0x1003e6ec18` and `rsp=0x7ef30e818` change per boot (run 25:
  `0x1003d7f310`/`0x7ef73e818`).
- ASLR slides against run 25: module `-0x11d30000` (VT, candTable, rip),
  libc `+0x2d604000` (setjmp `0x807e4de20` -> `0x835451e20`, longjmp
  `0x807e4de70` -> `0x835451e70`). Against run 14: module `-0x8b0000`,
  libc `+0x8924000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x8188b8000`.
- Heap: `CF` is `0x100027ae80` (as runs 14-17, 19-21, 23-25); `table`
  `0x10001cb620` (new; run 25 `0x10008942e0`); `backing` `0x10003d1000`
  (new; `0x10003a8000` in runs 14/16/17/19-21/23-25, `0x10003c3000` run
  15, `0x10003dd000` run 18, `0x10002a8000` run 22); graph/`W`/`BUF`/`ARG`
  keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live
  client is `CLIENT-1` (3rd time, after runs 17/20/21); `CLIENT-PICK` still
  gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1235` (the highest so
  far; 1220 run 18, 1047 run 25), `MEASURE-GOT-PAIR50-COUNT 52` (ties run
  18; 47 run 25), `MEASURE-GOT-PAIR-COUNT 24`, `MEASURE-GOT-EXTREST
  real=2|noise=144|noiseMin=0x800000000|noiseMax=0x800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (ties run 16; real=4 in run 25)
  (`EXTREST-0`: `0x1b268@0x8801ac740`, `0x27390@0x88015c020`).
  `MEASURE-GOT-WIN nonzero=109252|moduleLike=83858|ext=1381`: `nonzero` is
  the lowest so far (109260 in runs 24/25) and `ext` the highest (1366 run
  18, 1195 run 25); `moduleLike + ext` is 85239 (85242 in runs 24/25).
- Cluster set: the 31-entry/`0x478e0` cluster is back (`MEASURE-GOT-BEST
  n=31|span=0x478e0|first=0x83e722c90|firstSlotDelta=0x1d2980|
  last=0x83e76a570`; `GOT-CL-21 n=31`; `LK-CL-0..5` list 31 entries at
  slots `0x1d2930..0x1d2a38`). The 34-entry cluster is external
  (`GOT-CL-12 n=34|span=0x2c3a0|min=0x828b8c4f0|max=0x828bb8890|
  slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`): slide `+0x1e8dc000`
  against run 25 (`0x80a2b04f0..`), which is neither the module
  (`-0x11d30000`) nor the libc (`+0x2d604000`) slide, so it is in another
  image. The libc clusters are external again: `GOT-CL-16 n=160` (span
  `0x8a6c0`, `0x8353f4490..0x83547eb50`) and `GOT-CL-17 n=56` (span
  `0x4eb10`, `0x8354c5370..0x835513e80`); libc base hyp `0x8353f4000`
  (setjmp `0x835451e20` - `0x5de20`). `GOT-Q-MID` `lj=0x1d2828@
  0x83e313d90`, `errno=0x1d2950@0x83e733220`; `GOT-Q-HI`
  `strerror=0x1d2970@0x83e731180`; slots `0x1d2950`/`0x1d2970` are inside
  the 31-entry cluster and hold libkernel pointers (run 25
  `0x82a747220`/`0x82a745180`, slide `+0x13fec000`), not libc
  errno/strerror; `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0.

## Run 27 (probe v12, fourteenth boot): fourteenth confirmation

- rid `f1442-mxzrykwv-j515yf`, `MEASURE-DONE cycles=152/256|beacons=325`.
- VT `0x80ba00de8`; CF `0x100027ae80`; table `0x10008982e0` (new value);
  set `0x10001ec7f8`; face `0x100303b840`; `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=116`; graph `0x10003aa000`;
  `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`. `MEASURE-FA
  0x1000715140|strings=400|hitIdx=15|cand=1`; `ACTIVE-FA5 0x10002f1b00`.
- Bucket order: `CLIENT-0` is `0x1000a51658` (`vtable=0x80bacdbd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`);
  `CLIENT-1` is the live client (`0x10001ec4c8`, `vtable=0x80bacd948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1ea0:heap`); `CLIENT-2` is
  dead (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x80bacd948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007e1ea0`; `WRAPPER
  0x10007e1e90` (backptr `0x10007e1ea0`, `backOk=1`); `FUNCTION-AP
  vt=0x80b9ca6f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a228c0`; `WRAPPER weakFace=0x1000a51658|
  clientAP=0x80bacdbd0|clientAPDelta=0xccde8|clientAPLibLike=1|
  backing=0x100027ae80|promise=0x10009ffc80|backingIsCf=1`;
  `HANDOFF-BEGIN cf=0x100027ae80|vt=0x80ba00de8`. `REAL-K` fields: `-0x0
  0x80b9ca6f0`, `-0x8 0x1000278f00`, `-0x10 0x1400000002`, `-0x18
  0x1000278f90`; `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008982e0|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x80b9c2570`;
  `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x804a61e20|longjmpSlot=0x2a40|
  longjmp=0x804a61e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x804a61e20|buf=0x10003aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x80a33f68d|rbx=0x1003d7f2c0|
  rsp=0x7efa4e818|rbp=0x7efa4e870|r12=1|r13=0x80b9e4850|r14=0x1003d7f2c8|
  r15=0x7efa4e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x804a61e70`, same saved rip/rsp,
  cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10008982e0|expect=0x10008982e0|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x804a61e20|ljAddr=0x804a61e70|sjOk=1|rip=0x80a33f68d|
  rsp=0x7efa4e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-26:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20/22/24/25/26/27, 512 in runs
  15/19/21/23). Total cycles are `152` again (7th time; 140 in runs
  19/20/24, 146 in runs 21/26, 143 run 16, 158 run 18). The split matches
  run 25 (`K1-CTRL` 119, `K1-SYNC-1` 130, steps 133/136/139/142/145,
  restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-26.
  `rbx=0x1003d7f2c0` and `rsp=0x7efa4e818` change per boot (run 26:
  `0x1003e6ec18`/`0x7ef30e818`).
- ASLR slides against run 26: module `-0x14058000` (VT, candTable, rip),
  libc `-0x309f0000` (setjmp `0x835451e20` -> `0x804a61e20`, longjmp
  `0x835451e70` -> `0x804a61e70`). Against run 14: module `-0x14908000`,
  libc `-0x280cc000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x804860000`; libc base hyp
  `0x804a04000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100027ae80` (as runs 14-17, 19-21, 23-26); `table`
  `0x10008982e0` (new; run 26 `0x10001cb620`); `backing` `0x10003a8000`
  (as runs 14/16/17/19-21/23-25); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live client is
  `CLIENT-1` (4th time, after runs 17/20/21/26); `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 967` (825 run 24, 1047
  run 25, 1235 run 26), `MEASURE-GOT-PAIR50-COUNT 37` (33 run 24, 47 run
  25, 52 run 26), `MEASURE-GOT-PAIR-COUNT 24`, `MEASURE-GOT-EXTREST
  real=4|noise=144|noiseMin=0x800000000|noiseMax=0x800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (`EXTREST-0`: `0x1b268@
  0x880e2d020`, `0x272a8@0x880f26c40`, `0x272d0@0x880f24ba0`,
  `0x27390@0x880dd8020`). `MEASURE-GOT-WIN nonzero=109260|moduleLike=84127|
  ext=1115`: `moduleLike + ext` is 85242 again (as runs 24/25; 85239 run
  26); `ext` is 1115 (973 run 24, 1195 run 25, 1381 run 26).
- Cluster set: the external `MEASURE-GOT-BEST` is the 34-entry cluster
  again (`n=34|span=0x2c3a0|first=0x8219284f0|firstSlotDelta=0x1d2b88|
  last=0x821954890`; `GOT-CL-5`; `LK-CL-0..5` list 34 entries at slots
  `0x1d2ac0..0x1d2bc8`), slide `-0x7264000` against run 26
  (`0x828b8c4f0..`), not the module (`-0x14058000`) or libc
  (`-0x309f0000`) slide. The 31-entry/`0x478e0` cluster is present but
  module-like (not in the external list), as in run 25: the GOT dump
  reads `0x1d2980@0x832b4ec90` ... `0x1d29b0@0x832b96570` (slots
  `0x1d2930..0x1d2a38`), slide `-0xbbd4000` against run 26
  (`0x83e722c90..`). The 142-entry/`0x64c90` cluster is external again
  (`GOT-CL-1`, `0x80f3203b0..0x80f385040`), slide `-0x2efe0000` against
  run 26 (`0x83e3003b0..0x83e365040`); `GOT-LJ lj=0x1d2828@0x80f333d90`
  (same image). Slots `0x1d2950`/`0x1d2970` read `0x832b5f220`/
  `0x832b5d180`, inside the 31-entry cluster image (run 26
  `0x83e733220`/`0x83e731180`), not libc errno/strerror; no cluster near
  the libc base `0x804a04000` is external (as run 24, the libc slots read
  as module-like; not proven); `sj`/`req`/`memcpy` at
  `0x3e38`/`0x46f8`/`0x4fd0` read 0.

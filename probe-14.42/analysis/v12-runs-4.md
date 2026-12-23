# Probe v12 runs on 14.42 (runs 24-25)

Detailed logs for probe v12, runs 24-25. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 26 onward in `v12-runs-5.md`; reference material
and the summary are in `elnino-crosscheck.md`.

## Run 24 (probe v12, eleventh boot): eleventh confirmation

- rid `f1442-mxzpe4o3-bzmh0p`, `MEASURE-DONE cycles=140/256|beacons=296`.
- VT `0x822060de8`; CF `0x100027ae80`; table `0x1000894290`; set
  `0x10001ec7f8`; face `0x1003032580`; `K1-LOCATE backing=0x10003a8000|
  vecSize=2|nonce=1`; graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`. `MEASURE-FA 0x1000715008|strings=400|
  hitIdx=15|cand=1`; `ACTIVE-FA5 0x10002f2100`.
- Bucket order: `CLIENT-0` is `0x1000a516a0` (`vtable=0x82212dbd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`);
  `CLIENT-1` is dead (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`);
  `CLIENT-2` is the live client (`0x10001ec4c8`, `vtable=0x82212d948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e2180:heap`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x82212d948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `WRAPPER 0x10007e2170` (backptr
  `0x10007e2180`, `backOk=1`); `FUNCTION-AP vt=0x82202a6f0|
  delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a1e8b0`; `WRAPPER weakFace=0x1000a516a0|
  clientAP=0x82212dbd0|clientAPDelta=0xccde8|backing=0x100027ae80|
  promise=0x10009efc80|backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x822060de8`. `REAL-K` fields: `-0x0 0x82202a6f0`, `-0x8
  0x1000278f00`, `-0x10 0x1400000002`, `-0x18 0x1000278f90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|origTable=0x1000894290|
  op=7|max=1024|origOp=7|origMax=1024|wtest=0000003b,00000123|cycles=115`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x822022570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81c2b9e20|longjmpSlot=0x2a40|
  longjmp=0x81c2b9e70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=107).
- Step 1: `K1-SYNC-1` (cycles=118), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=121).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=124),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=127).
- Step 2: `K1-SYNC-2` (`sj=0x81c2b9e20|buf=0x10003aa800`, cycles=127),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x82099f68d|rbx=0x1003dfa7c0|
  rsp=0x7ef8e2818|rbp=0x7ef8e2870|r12=1|r13=0x822044850|r14=0x1003dfa7c8|
  r15=0x7ef8e2888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81c2b9e70`, same saved rip/rsp,
  cycles=130), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- `MEASURE-K1-RESTORE table=0x1000894290|expect=0x1000894290|op=7|max=1024|
  ok=1` (cycles=140); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x81c2b9e20|ljAddr=0x81c2b9e70|sjOk=1|rip=0x82099f68d|
  rsp=0x7ef8e2818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=140`; `VERDICT
  MEASURE_OK cycles=140`.

Cross-boot check against runs 14-23:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20/22, 512 in runs 15/19/21/23). Total
  cycles are `140` (3rd time, after runs 19/20; 152 in runs 14/15/17/22/23,
  143 in run 16, 158 in run 18, 146 in run 21). The split is `K1-CTRL` 107
  (as runs 19/20), `K1-SYNC-1` 118, steps 121/124/127/130/133, restore 140.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-23.
  `rbx=0x1003dfa7c0` and `rsp=0x7ef8e2818` change per boot (run 23:
  `0x1003cdb338`/`0x7ef5b2818`).
- ASLR slides against run 23: module `+0x9f30000` (VT, candTable, rip),
  libc `+0x748c000` (setjmp `0x814e2de20` -> `0x81c2b9e20`, longjmp
  `0x814e2de70` -> `0x81c2b9e70`). Against run 14: module `+0x1d58000`,
  libc `-0x10874000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x81aec0000`.
- Heap: `CF` is `0x100027ae80` (as runs 14-17, 19-21, 23); `table`
  `0x1000894290` (as runs 14, 16, 20); `backing` `0x10003a8000`; graph/`W`/
  `BUF`/`ARG` keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets.
  The live client is `CLIENT-2` (3rd time, after runs 18/22);
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 825` (the lowest so far;
  829 run 22, 1010 runs 19/23, 1050 run 21), `MEASURE-GOT-PAIR50-COUNT 33`
  (32 run 22, 40 run 23), `MEASURE-GOT-PAIR-COUNT 24`,
  `MEASURE-GOT-EXTREST real=4|noise=144|noiseMin=0x800000000|
  noiseMax=0x800000101|noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0`
  (`EXTREST-0`: `0x1b268@0x880c19080`, `0x272a8@0x880d513a0`,
  `0x272d0@0x880d03040`, `0x27390@0x880bc4020`). `MEASURE-GOT-WIN
  nonzero=109260|moduleLike=84269|ext=973`: `ext` is 973, the lowest so far
  (977 run 22, 1159 run 23).
  `MEASURE-GOT-BEST n=31|span=0x478e0|first=0x80161ec90|
  firstSlotDelta=0x1d2980|last=0x801666570`.

## Run 25 (probe v12, twelfth boot): twelfth confirmation

- rid `f1442-mxzq6pju-9rohkt`, `MEASURE-DONE cycles=152/256|beacons=343`.
- VT `0x831788de8`; CF `0x100027ae80`; table `0x10008942e0` (new value);
  set `0x10001ec7f8`; face `0x1003013f00`; `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1`; graph `0x10003aa000`;
  `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`. `MEASURE-FA
  0x100070cf38|strings=400|hitIdx=15|cand=1`; `ACTIVE-FA5 0x10007dda00`.
- Bucket order: `CLIENT-0` is `0x1000a350b8` (`vtable=0x831855bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`);
  `CLIENT-1` is dead (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`);
  `CLIENT-2` is the live client (`0x10001ec4c8`, `vtable=0x831855948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e70:heap`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x831855948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `WRAPPER 0x10007e1e60` (backptr
  `0x10007e1e70`, `backOk=1`); `FUNCTION-AP vt=0x8317526f0|
  delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a208b0`; `WRAPPER weakFace=0x1000a350b8|
  clientAP=0x831855bd0|clientAPDelta=0xccde8|backing=0x100027ae80|
  promise=0x10009fbb80|backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x831788de8`. `REAL-K` fields: `-0x0 0x8317526f0`, `-0x8
  0x1000278f00`, `-0x10 0x200000002`, `-0x18 0x1000278f90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|origTable=0x10008942e0|
  op=7|max=1024|origOp=7|origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x83174a570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x807e4de20|longjmpSlot=0x2a40|
  longjmp=0x807e4de70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=119).
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x807e4de20|buf=0x10003aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x8300c768d|rbx=0x1003d7f310|
  rsp=0x7ef73e818|rbp=0x7ef73e870|r12=1|r13=0x83176c850|r14=0x1003d7f318|
  r15=0x7ef73e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x807e4de70`, same saved rip/rsp,
  cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10008942e0|expect=0x10008942e0|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x807e4de20|ljAddr=0x807e4de70|sjOk=1|rip=0x8300c768d|
  rsp=0x7ef73e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-24:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20/22/24, 512 in runs 15/19/21/23). Total
  cycles are `152` again (6th time; 143 in run 16, 158 in run 18, 140 in
  runs 19/20/24, 146 in run 21). The split matches runs 22/23 (`K1-CTRL`
  119, steps 133/139/145, restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-24.
  `rbx=0x1003d7f310` and `rsp=0x7ef73e818` change per boot (run 24:
  `0x1003dfa7c0`/`0x7ef8e2818`).
- ASLR slides against run 24: module `+0xf728000` (VT, candTable, rip),
  libc `-0x1446c000` (setjmp `0x81c2b9e20` -> `0x807e4de20`, longjmp
  `0x81c2b9e70` -> `0x807e4de70`). Against run 14: module `+0x11480000`,
  libc `-0x24ce0000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x82a5e8000`.
- Heap: `CF` is `0x100027ae80` (as runs 14-17, 19-21, 23, 24); `table`
  `0x10008942e0` (new; run 24 `0x1000894290`); `backing` `0x10003a8000`;
  graph/`W`/`BUF`/`ARG` keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900`
  offsets. The live client is `CLIENT-2` (4th time, after runs 18/22/24);
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1047` (825 run 24, 829
  run 22, 1010 runs 19/23, 1050 run 21), `MEASURE-GOT-PAIR50-COUNT 47`
  (33 run 24, 47 run 19, 52 run 18), `MEASURE-GOT-PAIR-COUNT 24`,
  `MEASURE-GOT-EXTREST real=4|noise=144|noiseMin=0x800000000|
  noiseMax=0x800000101|noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0`
  (`EXTREST-0`: `0x1b268@0x880450740`, `0x272a8@0x880588740`,
  `0x272d0@0x880587c40`, `0x27390@0x880400020`). `MEASURE-GOT-WIN
  nonzero=109260|moduleLike=84047|ext=1195`: `moduleLike + ext` is 85242,
  as run 24 (`84269 + 973`); 222 entries moved from module-like to
  external. The libc clusters are external in this boot (`CL-2` 160,
  `CL-3` 56; libc base `0x807df0000`, setjmp `0x807e4de20`); run 24 libc
  base `0x81c25c000` was inside run 24's module-like window, so the
  cluster set depends on the `fr_is_module_like()` VT window (not proven
  for other modules). `MEASURE-GOT-BEST n=34|span=0x2c3a0|
  first=0x80a2b04f0|firstSlotDelta=0x1d2b88|last=0x80a2dc890`: not the
  31-entry/`0x478e0` cluster of runs 23/24; `LK-CL-0..5` list 34 entries
  at slots `0x1d2ac0..0x1d2bc8` (first `0x1d2b88`). Fixed `GOT-Q` slots
  still read `lj=0x1d2828@0x83252fd90`, `errno=0x1d2950@0x82a747220`,
  `strerror=0x1d2970@0x82a745180` (all three module-like, outside `ext`);
  `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0.

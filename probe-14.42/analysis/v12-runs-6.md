# Probe v12 runs on 14.42 (runs 28-29)

Detailed logs for probe v12, runs 28-29. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 30 onward in `v12-runs-7.md`; reference material
and the summary are in `elnino-crosscheck.md`.

## Run 28 (probe v12, fifteenth boot): fifteenth confirmation

- rid `f1442-mxzs9vyf-5s88r4`, `MEASURE-DONE cycles=149/256|beacons=366`.
- VT `0x83b02cde8`; CF `0x100027ae80`; table `0x100088c290` (new value);
  set `0x10001ec7f8`; face `0x1003169a40`; `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=113`; graph `0x10003aa000`;
  `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`. `MEASURE-FA
  0x1000709140|strings=400|hitIdx=15|cand=1`; `ACTIVE-FA5 0x10002f1600`.
- Bucket order: `CLIENT-0` is `0x1000a41658` (`vtable=0x83b0f9bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`);
  `CLIENT-1` is the live client (`0x10001ec4c8`, `vtable=0x83b0f9948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e90:heap`); `CLIENT-2` is
  dead (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x83b0f9948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007e1e90`; `WRAPPER
  0x10007e1e80` (backptr `0x10007e1e90`, `backOk=1`); `FUNCTION-AP
  vt=0x83aff66f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a108d0`; `WRAPPER weakFace=0x1000a41658|
  clientAP=0x83b0f9bd0|clientAPDelta=0xccde8|clientAPLibLike=1|
  backing=0x100027ae80|promise=0x10009f3c80|backingIsCf=1`;
  `HANDOFF-BEGIN cf=0x100027ae80|vt=0x83b02cde8`. `REAL-K` fields: `-0x0
  0x83aff66f0`, `-0x8 0x1000278f00`, `-0x10 0x1400000002`, `-0x18
  0x1000278f90`; `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x100088c290|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=124`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x83afee570`;
  `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x8318cde20|longjmpSlot=0x2a40|
  longjmp=0x8318cde70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=116`.
- Step 1: `K1-SYNC-1` (cycles=127), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=130).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=133),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=136).
- Step 2: `K1-SYNC-2` (`sj=0x8318cde20|buf=0x10003aa800`, cycles=136),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x83996b68d|rbx=0x1003ff6d98|
  rsp=0x7ef21a818|rbp=0x7ef21a870|r12=1|r13=0x83b010850|r14=0x1003ff6da0|
  r15=0x7ef21a888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x8318cde70`, same saved rip/rsp,
  cycles=139), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=142).
- `MEASURE-K1-RESTORE table=0x100088c290|expect=0x100088c290|op=7|max=1024|
  ok=1` (cycles=149); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x8318cde20|ljAddr=0x8318cde70|sjOk=1|rip=0x83996b68d|
  rsp=0x7ef21a818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=149`; `VERDICT
  MEASURE_OK cycles=149`.

Cross-boot check against runs 14-27:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20/22/24/25/26/27/28, 512 in runs
  15/19/21/23). Total cycles are `149` (first time; 152 in runs
  14/15/17/22/23/25/27, 140 in runs 19/20/24, 146 in runs 21/26, 143 run
  16, 158 run 18). The split is `K1-CTRL` 116, `K1-SYNC-1` 127, steps
  130/133/136/139/142, restore 149.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-27.
  `rbx=0x1003ff6d98` and `rsp=0x7ef21a818` change per boot (run 27:
  `0x1003d7f2c0`/`0x7efa4e818`).
- ASLR slides against run 27: module `+0x2f62c000` (VT, candTable, rip),
  libc `+0x2ce6c000` (setjmp `0x804a61e20` -> `0x8318cde20`, longjmp
  `0x804a61e70` -> `0x8318cde70`). Against run 14: module `+0x1ad24000`,
  libc `+0x4da0000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x833e8c000`; libc base hyp
  `0x831870000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100027ae80` (as runs 14-17, 19-21, 23-27); `table`
  `0x100088c290` (new; run 27 `0x10008982e0`); `backing` `0x10003a8000`
  (as runs 14/16/17/19-21/23-25/27); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live client is
  `CLIENT-1` (5th time, after runs 17/20/21/26/27); `CLIENT-PICK` still
  gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1160` (967 run 27, 1047
  run 25, 1235 run 26), `MEASURE-GOT-PAIR50-COUNT 48` (37 run 27, 47 run
  25, 52 runs 18/26), `MEASURE-GOT-PAIR-COUNT 24`, `MEASURE-GOT-EXTREST
  real=4|noise=144|noiseMin=0x800000000|noiseMax=0x800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (`EXTREST-0`: `0x1b268@
  0x880915080`, `0x272a8@0x880a4a7e0`, `0x272d0@0x880a4a0a0`,
  `0x27390@0x8808c0020`). `MEASURE-GOT-WIN nonzero=109260|moduleLike=83934|
  ext=1308`: `moduleLike + ext` is 85242 (as runs 24/25/27; 85239 run 26);
  `ext` is 1308 (1115 run 27, 1195 run 25, 1381 run 26).
- Cluster set: both the 31-entry and the 34-entry clusters are external
  again, as in run 26. `MEASURE-GOT-BEST` is the 31-entry/`0x478e0`
  cluster (`n=31|span=0x478e0|first=0x80e89ac90|firstSlotDelta=0x1d2980|
  last=0x80e8e2570`; `GOT-CL-3`; `LK-CL-0..5` list 31 entries at slots
  `0x1d2930..0x1d2a38`), slide `-0x242b4000` against run 27
  (`0x832b4ec90..`). The 34-entry cluster is `GOT-CL-2`
  (`n=34|span=0x2c3a0|min=0x80b1604f0|max=0x80b18c890|
  slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`), slide `-0x167c8000`
  against run 27 (`0x8219284f0..`). The 142-entry/`0x64c90` cluster is
  `GOT-CL-1` (`0x8019b43b0..0x801a19040`), slide `-0xd96c000` against run
  27 (`0x80f3203b0..`); `GOT-LJ lj=0x1d2828@0x8019c7d90` (same image).
  The libc clusters are external again: `GOT-CL-16 n=160` (span `0x8a6c0`,
  `0x831870490..0x8318fab50`) and `GOT-CL-17 n=56` (span `0x4eb10`,
  `0x831941370..0x83198fe80`), libc base hyp `0x831870000`. Slots
  `0x1d2950`/`0x1d2970` read `0x80e8ab220`/`0x80e8a9180`, inside the
  31-entry cluster image (run 27 `0x832b5f220`/`0x832b5d180`), not libc
  errno/strerror; `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0.

## Run 29 (probe v12, sixteenth boot): sixteenth confirmation

- rid `f1442-mxzsvqgz-b87fum`, `MEASURE-DONE cycles=152/256|beacons=384`.
- VT `0x819a4cde8`; CF `0x100037ee80`; table `0x10008953c0` (new value);
  set `0x10001ec7f8`; face `0x100315a580` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=116`; graph `0x10002aa000`;
  `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`. `MEASURE-FA
  0x1000704f38|strings=400|hitIdx=15|cand=1`; `ACTIVE-FA5 0x10003f5600`.
- Bucket order (same as run 22): `CLIENT-0` is dead (`0x100037cf18`,
  `vtable=0x819b19a38`, `vtDelta=0xccc50`, `tableOk=0`); `CLIENT-1` is
  `0x1000aad970` (`vtable=0x819b19bd0`, `vtDelta=0xccde8`, `obsTable=0xc`,
  `tableOk=0`; `WEAK-FACE`); `CLIENT-2` is the live client
  (`0x10001ec4c8`, `vtable=0x819b19948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|tableOk=1|
  first=0x10007e1e70:heap`). `obsTable` is new (`0x10001cb8f0` in runs
  19-28, `0x10008d8290` run 18; +`0x50` from `0x10001cb8f0`); the header
  still reads `keys=1|size=8|ent=1`. `MEASURE-CLIENT-PICK` still picks
  `vtable=0x819b19948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e1e70`; `WRAPPER
  0x10007e1e60` (backptr `0x10007e1e70`, `backOk=1`); `FUNCTION-AP
  vt=0x819a166f0|delta=-0x366f8|libLike=1|realSelector=0x100037cf00`;
  `WRAPPER-IMPL 0x10009d77d0`; `WRAPPER weakFace=0x1000aad970|
  clientAP=0x819b19bd0|clientAPDelta=0xccde8|clientAPLibLike=1|
  backing=0x100037ee80|promise=0x10009efc80|backingIsCf=1`;
  `HANDOFF-BEGIN cf=0x100037ee80|vt=0x819a4cde8`. `REAL-K` fields: `-0x0
  0x819a166f0`, `-0x8 0x100037cf00`, `-0x10 0x0000000200000002`
  (`0x1400000002` in runs 24/25/27/28, `0x3f00000002` run 26), `-0x18
  0x100037cf90`; `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10008953c0|table=0x10002aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x819a0e570|
  cycles=130`; `K1-VT-PRE addr=0x819b19948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x819a0e570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x838c29e20|longjmpSlot=0x2a40|
  longjmp=0x838c29e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x838c29e20|buf=0x10002aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x81838b68d|rbx=0x1003dd32c0|
  rsp=0x7ef04e818|rbp=0x7ef04e870|r12=1|r13=0x819a30850|r14=0x1003dd32c8|
  r15=0x7ef04e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x838c29e70`, same saved rip/rsp,
  cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10008953c0|expect=0x10008953c0|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x838c29e20|ljAddr=0x838c29e70|sjOk=1|rip=0x81838b68d|
  rsp=0x7ef04e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-28:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20/22/24-29, 512 in runs 15/19/21/23).
  Total cycles are `152` again (8th time; 140 in runs 19/20/24, 146 in
  runs 21/26, 143 run 16, 158 run 18, 149 run 28). The split matches runs
  25/27 (`K1-CTRL` 119, `K1-SYNC-1` 130, steps 133/136/139/142/145,
  restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-28.
  `rbx=0x1003dd32c0` and `rsp=0x7ef04e818` change per boot (run 28:
  `0x1003ff6d98`/`0x7ef21a818`).
- ASLR slides against run 28: module `-0x215e0000` (VT, candTable, rip),
  libc `+0x735c000` (setjmp `0x8318cde20` -> `0x838c29e20`, longjmp
  `0x8318cde70` -> `0x838c29e70`). Against run 14: module `-0x68bc000`,
  libc `+0xc0fc000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x8128ac000`; libc base hyp
  `0x838bcc000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100037ee80` (second time after run 22; `0x100027ae80` in
  runs 14-17/19-21/23-28, `0x1000279740` run 18); `table` `0x10008953c0`
  (new; run 28 `0x100088c290`); `backing` `0x10002a8000` (second time
  after run 22; `0x10003a8000` most runs, `0x10003c3000` run 15,
  `0x10003dd000` run 18, `0x10003d1000` run 26); graph/`W`/`BUF`/`ARG`
  keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live
  client is `CLIENT-2` (5th time after runs 18/22/24/25); the bucket
  order matches run 22 (dead, weak face, live; `OBSERVER 0x100037cf90`).
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1235` (ties run 26,
  highest; run 28 1160), `MEASURE-GOT-PAIR50-COUNT 52` (ties runs 18/26;
  run 28 48), `MEASURE-GOT-PAIR-COUNT 24`, `MEASURE-GOT-EXTREST
  real=4|noise=143|noiseMin=0x800000000|noiseMax=0x800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=143 as run 18;
  144 in runs 19-28; `EXTREST-0`: `0x1b268@0x880ced020`,
  `0x272a8@0x880df70c0`, `0x272d0@0x880df84a0`, `0x27390@0x880c98020`).
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=83859|ext=1382|cycles=71`:
  `moduleLike + ext` is 85241 (new; 85242 in runs 24/25/27/28, 85239 run
  26); `ext` is 1382 (new high; 1381 run 26, 1366 run 18, 1308 run 28).
- Cluster set: 31-entry, 34-entry, 142-entry and both libc clusters are
  external. `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x805aaac90|firstSlotDelta=0x1d2980|
  last=0x805af2570`; `GOT-CL-5`; `LK-CL-0..5` list 31 entries at slots
  `0x1d2930..0x1d2a38`), slide `-0x8df0000` against run 28
  (`0x80e89ac90..`). The 34-entry cluster is `GOT-CL-17`
  (`n=34|span=0x2c3a0|min=0x83dcb44f0|max=0x83dce0890|
  slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`), slide `+0x32b54000`
  against run 28 (`0x80b1604f0..`), distinct from the module
  (`-0x215e0000`) and libc (`+0x735c000`) slides. The 142-entry/`0x64c90`
  cluster is `GOT-CL-12` (`n=142|span=0x64c90|min=0x8337e83b0|
  max=0x83384d040`), slide `+0x31e34000` against run 28
  (`0x8019b43b0..`); `GOT-LJ lj=0x1d2828@0x8337fbd90` (same slide). The
  libc clusters are external again: `GOT-CL-14 n=160` (span `0x8a6c0`,
  `0x838bcc490..0x838c56b50`) and `GOT-CL-15 n=56` (span `0x4eb10`,
  `0x838c9d370..0x838cebe80`), libc base hyp `0x838bcc000`; both slide
  `+0x735c000` against run 28. Slots `0x1d2950`/`0x1d2970` read
  `0x805abb220`/`0x805ab9180`, slide `-0x8df0000` = the 31-entry cluster
  slide (inside its image), not libc errno/strerror; `sj`/`req`/`memcpy`
  at `0x3e38`/`0x46f8`/`0x4fd0` read 0.

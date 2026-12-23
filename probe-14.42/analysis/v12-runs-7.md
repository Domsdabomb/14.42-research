# Probe v12 runs on 14.42 (runs 30-31)

Detailed logs for probe v12, runs 30-31. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`; runs 32 onward are in
`v12-runs-8.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 30 (probe v12, seventeenth boot): seventeenth confirmation

- rid `f1442-mxzt64mk-yh2v4y`, `MEASURE-DONE cycles=146/256|beacons=327`.
- VT `0x80722cde8`; CF `0x100037ee80`; table `0x10008a9690` (new value);
  set `0x10001ec7f8`; face `0x1002f3b900` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=110`; graph `0x10002aa000`;
  `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`. `MEASURE-FA
  0x1000719140|strings=400|hitIdx=15|cand=1`; `ACTIVE-FA5 0x10007dd900`
  (as run 23).
- Bucket order: `CLIENT-0` is dead (`0x100037cf18`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-1` is the live client (`0x10001ec4c8`,
  `vtable=0x8072f9948`, `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e80:heap`); `CLIENT-2` is
  `0x1000ac1850` (`vtable=0x8072f9bd0`, `vtDelta=0xccde8`, `obsTable=0xc`,
  `tableOk=0`; `WEAK-FACE`). `obsTable` is `0x10001cb940` again (as run
  29). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x8072f9948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e1e80`; `WRAPPER
  0x10007e1e70` (backptr `0x10007e1e80`, `backOk=1`); `FUNCTION-AP
  vt=0x8071f66f0|delta=-0x366f8|libLike=1|realSelector=0x100037cf00`;
  `WRAPPER-IMPL 0x1000a28840`; `WRAPPER weakFace=0x1000ac1850|
  clientAP=0x8072f9bd0|clientAPDelta=0xccde8|clientAPLibLike=1|
  backing=0x100037ee80|promise=0x1000807c40|backingIsCf=1`;
  `HANDOFF-BEGIN cf=0x100037ee80|vt=0x80722cde8`. `REAL-K` fields: `-0x0
  0x8071f66f0`, `-0x8 0x100037cf00`, `-0x10 0x0000000200000002` (as run
  29), `-0x18 0x100037cf90`; `RELATIONS clientAP-fakeVt=0x288|
  clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10008a9690|table=0x10002aa03c|op=7|max=512|origOp=7|
  origMax=512|wtest=0000003b,00000123|cycles=121`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x8071ee570|
  cycles=124`; `K1-VT-PRE addr=0x8072f9948|cycles=121`;
  `K1-CALLABLE-TABLE table=0x8071ee570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=130`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81ef89e20|longjmpSlot=0x2a40|
  longjmp=0x81ef89e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=512|opAfter=6|
  maxAfter=512|err=ok|cycles=113`.
- Step 1: `K1-SYNC-1` (cycles=124), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=127).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=130),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=512|err=ok` (cycles=133).
- Step 2: `K1-SYNC-2` (`sj=0x81ef89e20|buf=0x10002aa800`, cycles=133),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x805b6b68d|rbx=0x1003ca6cf0|
  rsp=0x7ef292818|rbp=0x7ef292870|r12=1|r13=0x807210850|r14=0x1003ca6cf8|
  r15=0x7ef292888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81ef89e70`, same saved rip/rsp,
  cycles=136), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=139).
- `MEASURE-K1-RESTORE table=0x10008a9690|expect=0x10008a9690|op=7|max=512|
  ok=1` (cycles=146); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x81ef89e20|ljAddr=0x81ef89e70|sjOk=1|rip=0x805b6b68d|
  rsp=0x7ef292818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=146`; `VERDICT
  MEASURE_OK cycles=146`.

Cross-boot check against runs 14-29:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `512`
  here (512 in runs 15/19/21/23/30; 1024 in runs
  14/16/17/18/20/22/24-29). Total cycles are `146` again (3rd time, as
  runs 21/26; 152 in runs 14/15/17/22/23/25/27/29, 140 in runs 19/20/24,
  143 run 16, 158 run 18, 149 run 28). The split matches run 26
  (`K1-CTRL` 113, `K1-SYNC-1` 124, steps 127/130/133/136/139, restore
  146).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-29.
  `rbx=0x1003ca6cf0` and `rsp=0x7ef292818` change per boot (run 29:
  `0x1003dd32c0`/`0x7ef04e818`).
- ASLR slides against run 29: module `-0x12820000` (VT, candTable, rip),
  libc `-0x19ca0000` (setjmp `0x838c29e20` -> `0x81ef89e20`, longjmp
  `0x838c29e70` -> `0x81ef89e70`). Against run 14: module `-0x190dc000`,
  libc `-0xdba4000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x80008c000`; libc base hyp
  `0x81ef2c000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100037ee80` (3rd time after runs 22/29; `0x100027ae80`
  in runs 14-17/19-21/23-28, `0x1000279740` run 18); `table` `0x10008a9690`
  (new; run 29 `0x10008953c0`); `backing` `0x10002a8000` (3rd time after
  runs 22/29; `0x10003a8000` most runs, `0x10003c3000` run 15,
  `0x10003dd000` run 18, `0x10003d1000` run 26); graph/`W`/`BUF`/`ARG`
  keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live
  client is `CLIENT-1` (6th time, after runs 17/20/21/26/27/28); the
  bucket order is dead, live, weak face (`OBSERVER 0x100037cf90`).
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 977` (run 24 825, run
  27 967, run 28 1160, run 29 1235), `MEASURE-GOT-PAIR50-COUNT 35` (run
  24 33, run 27 37, run 28 48, run 29 52), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109261|moduleLike=84261|ext=982|cycles=71`:
  `nonzero` 109261 is new (109260 in runs 24/25/27-29); `moduleLike +
  ext` is 85243 (new high; 85242 in runs 24/25/27/28, 85241 run 29,
  85239 run 26); `ext` is 982 (973 run 24, 1115 run 27, 1308 run 28,
  1382 run 29).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=5|noise=0|
  noiseMin=0|noiseMax=0|noiseSlotMin=0|noiseSlotMax=0` (first time with
  noise=0; 143 in runs 18/29, 144 otherwise; real=5 as runs 17/23);
  `EXTREST-0`: `0x1b268@0x8805dc740`, `0x272a8@0x88069b620`,
  `0x272d0@0x880727900`, `0x27390@0x88058c020`, `0x27580@0x880715360`
  (new slot; `GOT-CL-18..21`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x7ff82cde8, 0x80862cde8)` covers
  `0x800000000..0x800000101`, so those values count as module-like (not
  external) this boot. `ext` fell by 400 (1382 -> 982) and `moduleLike`
  rose by 402 (83859 -> 84261); the 34-entry/`0x2c3a0` cluster is not in
  the external list (the 22 `GOT-CL` clusters sum to 982), so it is most
  likely inside the module-like window this boot (not proven; no slide).
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x824292c90|firstSlotDelta=0x1d2980|
  last=0x8242da570`; `GOT-CL-12`; `LK-CL-0..5` list 31 entries at slots
  `0x1d2930..0x1d2a38`), slide `+0x1e7e8000` against run 29
  (`0x805aaac90..`). `GOT-CL-13` is one entry `0x82437b1e0` at slot
  `0x1d2990` (slot inside the 31-entry slot range, value outside its
  image; run 29 had `0x805b931e0` there). The 142-entry/`0x64c90` cluster
  is `GOT-CL-3` (`n=142|span=0x64c90|min=0x81e3403b0|max=0x81e3a5040`),
  slide `-0x154a8000` against run 29 (`0x8337e83b0..`); `GOT-LJ
  lj=0x1d2828@0x81e353d90` (same slide). The libc clusters are external
  again: `GOT-CL-7 n=160` (span `0x8a6c0`, `0x81ef2c490..0x81efb6b50`)
  and `GOT-CL-8 n=56` (span `0x4eb10`, `0x81effd370..0x81f04be80`), libc
  base hyp `0x81ef2c000`; both slide `-0x19ca0000` against run 29. Slots
  `0x1d2950`/`0x1d2970` read `0x8242a3220`/`0x8242a1180`, inside the
  31-entry cluster image (offsets `0x10590`/`0xe4f0`), slide `+0x1e7e8000`,
  not libc errno/strerror; `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/
  `0x4fd0` read 0.

## Run 31 (probe v12, eighteenth boot): eighteenth confirmation

- rid `f1442-mxztjxmt-hx5m4l`, `MEASURE-DONE cycles=143/256|beacons=384`.
- VT `0x805170de8`; CF `0x100037ee80`; table `0x10008a93c0` (new value);
  set `0x10001ec7f8`; face `0x100315e640` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=107`; graph `0x10002aa000`;
  `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`. `MEASURE-FA
  0x1000718f38|strings=400|hitIdx=15|cand=1` (new value); `ACTIVE-FA5
  0x10007dd900` (as runs 23/30).
- Bucket order (live, dead, weak face): `CLIENT-0` is the live client
  (`0x10001ec4c8`, `vtable=0x80523d948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|tableOk=1|
  first=0x10007e1e70:heap`); `CLIENT-1` is dead (`0x100037cf18`,
  `vtable=0x80523da38`, `vtDelta=0xccc50`, `tableOk=0`); `CLIENT-2` is
  `0x1000a55730` (`vtable=0x80523dbd0`, `vtDelta=0xccde8`, `obsTable=0xc`,
  `tableOk=0`; `WEAK-FACE`). `obsTable` is `0x10001cb940` again (as runs
  29/30). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x80523d948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e1e70`; `WRAPPER
  0x10007e1e60` (backptr `0x10007e1e70`, `backOk=1`); `FUNCTION-AP
  vt=0x80513a6f0|delta=-0x366f8|libLike=1|realSelector=0x100037cf00`;
  `WRAPPER-IMPL 0x1000a208c0`; `WRAPPER weakFace=0x1000a55730|
  clientAP=0x80523dbd0|clientAPDelta=0xccde8|clientAPLibLike=1|
  backing=0x100037ee80|promise=0x1000807c80|backingIsCf=1`;
  `HANDOFF-BEGIN cf=0x100037ee80|vt=0x805170de8`. `REAL-K` fields: `-0x0
  0x80513a6f0`, `-0x8 0x100037cf00`, `-0x10 0x0000000200000002` (as runs
  29/30), `-0x18 0x100037cf90`; `RELATIONS clientAP-fakeVt=0x288|
  clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10008a93c0|table=0x10002aa03c|op=7|max=512|origOp=7|
  origMax=512|wtest=0000003b,00000123|cycles=118`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x805132570|
  cycles=121`; `K1-VT-PRE addr=0x80523d948|cycles=118`;
  `K1-CALLABLE-TABLE table=0x805132570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=127`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x825df9e20|longjmpSlot=0x2a40|
  longjmp=0x825df9e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=512|opAfter=6|
  maxAfter=512|err=ok|cycles=110`.
- Step 1: `K1-SYNC-1` (cycles=121), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=124).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=127),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=512|err=ok` (cycles=130).
- Step 2: `K1-SYNC-2` (`sj=0x825df9e20|buf=0x10002aa800`, cycles=130),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x803aaf68d|rbx=0x1003ef6a60|
  rsp=0x7effa6818|rbp=0x7effa6870|r12=1|r13=0x805154850|r14=0x1003ef6a68|
  r15=0x7effa6888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x825df9e70`, same saved rip/rsp,
  cycles=133), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=136).
- `MEASURE-K1-RESTORE table=0x10008a93c0|expect=0x10008a93c0|op=7|max=512|
  ok=1` (cycles=143); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x825df9e20|ljAddr=0x825df9e70|sjOk=1|rip=0x803aaf68d|
  rsp=0x7effa6818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=143`; `VERDICT
  MEASURE_OK cycles=143`.

Cross-boot check against runs 14-30:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `512`
  again (6th time, as runs 15/19/21/23/30; 1024 in runs
  14/16/17/18/20/22/24-29). Total cycles are `143` again (2nd time, as run
  16; split `K1-CTRL` 110, `K1-SYNC-1` 121, steps 124/127/130/130/133/136,
  restore 143). Timing list: 152 in runs 14/15/17/22/23/25/27/29, 140 in
  runs 19/20/24, 146 in runs 21/26/30, 158 run 18, 149 run 28.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-30.
  `rbx=0x1003ef6a60` and `rsp=0x7effa6818` change per boot (run 30:
  `0x1003ca6cf0`/`0x7ef292818`).
- ASLR slides against run 30: module `-0x20bc000` (VT, candTable, rip),
  libc `+0x6e70000` (setjmp `0x81ef89e20` -> `0x825df9e20`, longjmp
  `0x81ef89e70` -> `0x825df9e70`). Against run 14: module `-0x1b198000`,
  libc `-0x6d34000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x7fdfd0000`; libc base hyp
  `0x825d9c000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100037ee80` (4th time, after runs 22/29/30;
  `0x100027ae80` in runs 14-17/19-21/23-28, `0x1000279740` run 18);
  `table` `0x10008a93c0` (new; run 30 `0x10008a9690`); `backing`
  `0x10002a8000` (4th time, after runs 22/29/30; `0x10003a8000` most runs,
  `0x10003c3000` run 15, `0x10003dd000` run 18, `0x10003d1000` run 26);
  graph/`W`/`BUF`/`ARG` keep the backing+`0x2000`/`0x2400`/`0x2800`/
  `0x2900` offsets. The live client is `CLIENT-0` (3rd time, after runs
  19/23); the bucket order is live, dead, weak face (`OBSERVER
  0x100037cf90`). `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1235` (ties runs 26/29;
  run 30 977), `MEASURE-GOT-PAIR50-COUNT 52` (ties runs 18/26/29; run 30
  35), `MEASURE-GOT-PAIR-COUNT 24`. `MEASURE-GOT-WIN
  nonzero=109260|moduleLike=84003|ext=1239|cycles=71`: `nonzero` 109260 (as
  runs 24/25/27-29; run 30 109261); `moduleLike + ext` is 85242 again (as
  runs 24/25/27/28; run 30 85243, run 29 85241, run 26 85239); `ext` is
  1239 (run 30 982, run 29 1382, run 28 1308).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=0|noiseMin=0|
  noiseMax=0|noiseSlotMin=0|noiseSlotMax=0` (noise=0 again, as run 30;
  143 in runs 18/29, 144 otherwise); `EXTREST-0`: `0x1b268@0x880a45020`,
  `0x272a8@0x880b4f700`, `0x272d0@0x880b557a0`, `0x27390@0x8809f0020`
  (4 entries; `GOT-CL-23` `0x880a45020` slot `0x1eb268`, `GOT-CL-22`
  `0x8809f0020` slot `0x1f7390`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x7fd770de8, 0x806570de8)` covers
  `0x800000000..0x800000101`, so noise stays 0. The 34-entry, 101-entry
  (`GOT-CL-18`), 51-entry (`GOT-CL-19`) and 72-entry (`GOT-CL-20`)
  clusters are external again (none was listed in run 30).
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x80876ac90|firstSlotDelta=0x1d2980|
  last=0x8087b2570`; `GOT-CL-0`; `LK-CL-0..5` list 31 entries at slots
  `0x1d2930..0x1d2a38`), slide `-0x1bb28000` against run 30
  (`0x824292c90..`). `GOT-CL-1` is one entry `0x8088531e0` at slot
  `0x1d2990` (slot inside the 31-entry slot range, value outside its
  image; run 30 had `0x82437b1e0`, run 29 `0x805b931e0`). The 34-entry
  cluster is external again (`GOT-CL-5 n=34|span=0x2c3a0|
  min=0x814e0c4f0|max=0x814e38890|slotMinDelta=0x1d2b88|
  slotMaxDelta=0x1d2bc0`), slide `-0x28ea8000` against run 29 (its last
  external listing `0x83dcb44f0..`), distinct from the module
  (`-0x20bc000`), libc (`+0x6e70000`) and 31-entry (`-0x1bb28000`)
  slides. The 142-entry/`0x64c90` cluster is `GOT-CL-15`
  (`n=142|span=0x64c90|min=0x82c7f03b0|max=0x82c855040`), slide
  `+0xe4b0000` against run 30 (`0x81e3403b0..`); `GOT-LJ
  lj=0x1d2828@0x82c803d90` (same slide). The libc clusters are external
  again: `GOT-CL-8 n=160` (span `0x8a6c0`, `0x825d9c490..0x825e26b50`)
  and `GOT-CL-9 n=56` (span `0x4eb10`, `0x825e6d370..0x825ebbe80`), libc
  base hyp `0x825d9c000`; both slide `+0x6e70000` against run 30. Slots
  `0x1d2950`/`0x1d2970` read `0x80877b220`/`0x808779180`, inside the
  31-entry cluster image (offsets `0x10590`/`0xe4f0`), slide `-0x1bb28000`,
  not libc errno/strerror; `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/
  `0x4fd0` read 0. The 24 logged `GOT-CL` clusters sum to 1237; the two
  remaining external entries are `0x272a8`/`0x272d0` (a 2-entry cluster).

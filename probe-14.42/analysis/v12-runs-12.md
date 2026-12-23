# Probe v12 runs on 14.42 (run 36)

Detailed logs for probe v12, run 36. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, runs 37+ in
`v12-runs-13.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 36 (probe v12, twenty-third boot): twenty-third confirmation

- rid `f1442-mxzylj6j-7yr2dk`, `MEASURE-DONE vt=0x832678de8|cycles=152/256|
  beacons=335`. Clean host log (fresh download; host did not regenerate
  the certificate).
- VT `0x832678de8`; CF `0x100027ae80`; table `0x10008a84c0` (new value);
  set `0x10001ec7f8`; face `0x100304bd80` (new value); `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=116`; graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000715140|strings=400|hitIdx=15|cand=1` (4th time, after
  runs 21/27/34); `ACTIVE-FA5 0x10002f1b00` (3rd time, after runs
  27/34).
- Bucket order (dead, weak face, live): `CLIENT-0` is dead
  (`0x1000278f18`, `vtable=0x832745a38`, `vtDelta=0xccc50`, `tableOk=0`);
  `CLIENT-1` is the weak face (`0x1000abd808`, `vtable=0x832745bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`); `CLIENT-2` is the live
  client (`0x10001ec4c8`, `vtable=0x832745948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|tableOk=1|
  first=0x10007dde60:heap`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x832745948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde60`; `WRAPPER
  0x10007dde50` (backptr `0x10007dde60`, `backOk=1`); `FUNCTION-AP
  vt=0x8326426f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00|
  cycles=50`; `WRAPPER-IMPL 0x10009e73a0` (new value); `WRAPPER
  weakFace=0x1000abd808|clientAP=0x832745bd0|clientAPDelta=0xccde8|
  clientAPLibLike=1|backing=0x100027ae80|promise=0x10009ffc40|
  backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|vt=0x832678de8`.
  `REAL-K` fields: `-0x0 0x8326426f0`, `-0x8 0x1000278f00`, `-0x10
  0x0000001400000002` (8th time, after runs 24/25/27/28/32/33/34;
  `0x0000000200000002` in runs 29/30/31/35, `0x3f00000002` run 26),
  `-0x18 0x1000278f90`; `RELATIONS clientAP-fakeVt=0x288|
  clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008a84c0|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x83263a570|
  cycles=130`; `K1-VT-PRE addr=0x832745948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x83263a570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x823e01e20|longjmpSlot=0x2a40|
  longjmp=0x823e01e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x823e01e20|buf=0x10003aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x830fb768d|rbx=0x1003def3d0|
  rsp=0x7efeda818|rbp=0x7efeda870|r12=1|r13=0x83265c850|r14=0x1003def3d8|
  r15=0x7efeda888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x823e01e70`, same saved rip/rsp,
  cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10008a84c0|expect=0x10008a84c0|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x823e01e20|ljAddr=0x823e01e70|sjOk=1|rip=0x830fb768d|
  rsp=0x7efeda818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-35:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318` (s3..s5 = `-VT`);
  client vtable `-0x1650d88`, `-0x1650d58`, `-0x31971c8`, `-0x1650698`,
  `-0x31971c8`, `-0x31971c8`, `-0x19f8298`, `-0x1650518`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  again (16th time, after runs 14/16/17/18/20/22/24-29/33-35; 512 in
  runs 15/19/21/23/30-32). Total cycles are `152` again (9th time, after
  runs 14/15/17/22/23/25/27/29; 146 in runs 21/26/30/33/34, 140 in runs
  19/20/24/32, 143 in runs 16/31/35, 158 run 18, 149 run 28). The split
  matches run 27 (`K1-CTRL` 119, `K1-SYNC-1` 130, steps
  133/136/139/139/142/145, restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-35.
  `rbx=0x1003def3d0` and `rsp=0x7efeda818` change per boot (run 35:
  `0x100349aa20`/`0x7ef142818`).
- ASLR slides against run 35: module `+0x7940000` (VT, candTable, rip),
  libc `+0x122c4000` (setjmp `0x811b3de20` -> `0x823e01e20`, longjmp
  `0x811b3de70` -> `0x823e01e70`). Against run 34: module `+0xef4c000`,
  libc `+0x158cc000`. Against run 14: module `+0x12370000`, libc
  `-0x8d2c000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x82b4d8000`; libc base hyp
  `0x823da4000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100027ae80` again (17th time: runs
  14-17/19-21/23-28/32/34-36; `0x100037ee80` in runs 22/29-31/33;
  `0x1000279740` run 18); `table` `0x10008a84c0` (new; run 35
  `0x10008a04c0`); `face` `0x100304bd80` (new; run 35 `0x1002850900`);
  `K1-LOCATE` cycles 116 (run 35 107, run 34 110, run 32 104); `backing`
  `0x10003a8000` (as most runs); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x1000715140` and `ACTIVE-FA5 0x10002f1b00` repeat runs 27/34. The live
  client is `CLIENT-2` (8th time, after runs 18/22/24/25/29/33/34); the
  bucket order is dead, weak face, live (`OBSERVER 0x1000278f90`).
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR
  0x10007dde60` and `WRAPPER 0x10007dde50` repeat runs 32/34;
  `WRAPPER-IMPL 0x10009e73a0` and `weakFace 0x1000abd808` are new;
  `promise 0x10009ffc40` repeats run 34.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1011` (1011 + 4 real +
  144 noise = 1159 = `ext`; run 35 1094, run 34 1169),
  `MEASURE-GOT-PAIR50-COUNT 36` (run 35 46; 35 in runs 20/30, 37 run
  27), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=84083|ext=1159|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34/35; 109261 in runs
  30/32/33); `moduleLike` 84083 is new (run 35 84000, run 34 83925);
  `moduleLike + ext` is 85242 (as runs 24/25/27/28/31/34/35); `ext` is
  1159 (2nd time, after run 23; 1242 run 35, 1317 run 34, 1240 run 33,
  1360 run 32, 1239 run 31, 982 run 30).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs 32/34/35;
  0 in runs 30/31/33, 143 runs 18/29). `EXTREST-0`: `0x1b268@0x8805ad020`,
  `0x272a8@0x880697240`, `0x272d0@0x8806a4b40`, `0x27390@0x880558020`
  (`GOT-CL-21` slot `0x1eb268`, `GOT-CL-22` n=2 slots
  `0x1f72a8`/`0x1f72d0`, `GOT-CL-20` slot `0x1f7390`). `GOT-CL-0` is the
  noise cluster (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x82b678de8, 0x836678de8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x806d26c90|firstSlotDelta=0x1d2980|
  last=0x806d6e570`; `GOT-CL-1`, slots `0x1d2980..0x1d29b0`; `LK-CL-0..5`
  list all 31 entries), slide `-0x28f60000` against run 35
  (`0x82fc86c90..`), distinct from module, libc and 34-entry slides.
  `GOT-CL-2` is one entry `0x806e0f1e0` at slot `0x1d2990` (value outside
  the 31-entry image; run 35 had `0x82fd6f1e0` there). Slots
  `0x1d2950`/`0x1d2970` read `0x806d37220`/`0x806d35180` = first +
  `0x10590`/`0xe4f0` (same offsets as run 35); the 14.20 errno/strerror
  guesses stay 31-entry-image pointers, not libc. The 34-entry cluster is
  external again: `GOT-CL-13 n=34|span=0x2c3a0|min=0x8297e04f0|
  max=0x82980c890|slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`, slide
  `-0x14a4c000` against run 35 (`0x83e22c4f0..`), distinct from the module
  (`+0x7940000`), libc (`+0x122c4000`) and 31-entry (`-0x28f60000`)
  slides. `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0. The
  142-entry/`0x64c90` cluster is `GOT-CL-5` (`n=142|span=0x64c90|
  min=0x8105483b0|max=0x8105ad040`, slots `0x1d37d0..0x1d2858`), slide
  `-0x2085c000` against run 35 (`0x830da43b0..`); `GOT-LJ
  lj=0x1d2828@0x81055bd90` (offset `0x139e0`, same slide). The libc
  clusters are external: `GOT-CL-8 n=160` (span `0x8a6c0`,
  `0x823da4490..0x823e2eb50`) and `GOT-CL-9 n=56` (span `0x4eb10`,
  `0x823e75370..0x823ec3e80`), libc base hyp `0x823da4000`; both slide
  `+0x122c4000` against run 35. Other clusters: `GOT-CL-3 n=83`
  (`0x80aca4ef0..0x80acbc7f0`), `GOT-CL-4 n=83`
  (`0x80cf0c7a0..0x80cf811d0`), `GOT-CL-6 n=181`
  (`0x812137d20..0x812213780`), `GOT-CL-7 n=14`
  (`0x812855190..0x812856c10`), `GOT-CL-10 n=9`
  (`0x823f305f0..0x823f68f20`), `GOT-CL-11 n=9`
  (`0x8276d4b70..0x8276d7530`), `GOT-CL-12 n=9`
  (`0x827d30d20..0x827d40c90`), `GOT-CL-14 n=10`
  (`0x829a83e70..0x829a87810`), `GOT-CL-15 n=5`
  (`0x829ade040..0x829b166c0`), `GOT-CL-16 n=100`
  (`0x8398ac7b0..0x83990efa0`), `GOT-CL-17 n=39`
  (`0x839a38db0..0x839a885c0`), `GOT-CL-18 n=2`
  (`0x839b47348..0x839b47350`), `GOT-CL-19 n=43`
  (`0x83e7a00d0..0x83e7a35c0`), and `GOT-CL-20/21/22` (the `0x88...`
  band). The 22 non-noise clusters sum to 1015; with 144 noise entries
  that is 1159 = `ext`.

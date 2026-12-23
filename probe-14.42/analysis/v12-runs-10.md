# Probe v12 runs on 14.42 (run 34)

Detailed logs for probe v12, run 34. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 35+ in `v12-runs-11.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 34 (probe v12, twenty-first boot): twenty-first confirmation

- rid `f1442-mxzwjg99-1b673u`, `MEASURE-DONE vt=0x82372cde8|cycles=146/256|
  beacons=370`. Clean host log (starts at `GET /index.html`; the host
  regenerated `certs/localhost.pem`, fresh download (21)).
- VT `0x82372cde8`; CF `0x100027ae80`; table `0x10008a4510` (new value);
  set `0x10001ec7f8`; face `0x1003175c80` (new value); `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=110`; graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000715140|strings=400|hitIdx=15|cand=1` (new value);
  `ACTIVE-FA5 0x10002f1b00` (new value).
- Bucket order (dead, weak face, live): `CLIENT-0` is dead
  (`0x1000278f18`, `vtable=0x8237f9a38`, `vtDelta=0xccc50`, `tableOk=0`);
  `CLIENT-1` is the weak face (`0x1000abd850`, `vtable=0x8237f9bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`); `CLIENT-2` is the live
  client (`0x10001ec4c8`, `vtable=0x8237f9948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|tableOk=1|
  first=0x10007dde60:heap`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x8237f9948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde60`; `WRAPPER
  0x10007dde50` (backptr `0x10007dde60`, `backOk=1`); `FUNCTION-AP
  vt=0x8236f66f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00|
  cycles=50`; `WRAPPER-IMPL 0x1000a24740` (new value); `WRAPPER
  weakFace=0x1000abd850|clientAP=0x8237f9bd0|clientAPDelta=0xccde8|
  clientAPLibLike=1|backing=0x100027ae80|promise=0x10009ffc40|
  backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|vt=0x82372cde8`.
  `REAL-K` fields: `-0x0 0x8236f66f0`, `-0x8 0x1000278f00`, `-0x10
  0x0000001400000002` (as runs 24/25/27/28/32/33), `-0x18 0x1000278f90`;
  `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008a4510|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=121`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x8236ee570|
  cycles=124`; `K1-VT-PRE addr=0x8237f9948|cycles=121`;
  `K1-CALLABLE-TABLE table=0x8236ee570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=130`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x80e535e20|longjmpSlot=0x2a40|
  longjmp=0x80e535e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=113`.
- Step 1: `K1-SYNC-1` (cycles=124), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=127).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=130),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=133).
- Step 2: `K1-SYNC-2` (`sj=0x80e535e20|buf=0x10003aa800`, cycles=133),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x82206b68d|rbx=0x1003e9ec68|
  rsp=0x7ef0fa818|rbp=0x7ef0fa870|r12=1|r13=0x823710850|r14=0x1003e9ec70|
  r15=0x7ef0fa888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x80e535e70`, same saved rip/rsp,
  cycles=136), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=139).
- `MEASURE-K1-RESTORE table=0x10008a4510|expect=0x10008a4510|op=7|max=1024|
  ok=1` (cycles=146); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x80e535e20|ljAddr=0x80e535e70|sjOk=1|rip=0x82206b68d|
  rsp=0x7ef0fa818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=146`; `VERDICT
  MEASURE_OK cycles=146`.

Cross-boot check against runs 14-33:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318` (s3..s5 = `-VT`).
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  again (14th time, after runs 14/16/17/18/20/22/24-29 and 33; 512 in
  runs 15/19/21/23/30-32). Total cycles are `146` again (5th time, after
  runs 21/26/30/33; 152 in runs 14/15/17/22/23/25/27/29, 140 in runs
  19/20/24/32, 143 in runs 16/31, 158 run 18, 149 run 28). The split
  matches runs 21/26/30/33 (`K1-CTRL` 113, `K1-SYNC-1` 124, steps
  127/130/133/133/136/139, restore 146).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-33.
  `rbx=0x1003e9ec68` and `rsp=0x7ef0fa818` change per boot (run 33:
  `0x1003ddad18`/`0x7ef24e818`).
- ASLR slides against run 33: module `+0x1cff4000` (VT, candTable, rip),
  libc `-0x2cd14000` (setjmp `0x83b249e20` -> `0x80e535e20`, longjmp
  `0x83b249e70` -> `0x80e535e70`). Against run 32: module `+0xae10000`,
  libc `+0x3cf0000`. Against run 31: module `+0x1e5bc000`, libc
  `-0x178c4000`. Against run 14: module `+0x3424000`, libc `-0x1e5f8000`.
  `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x81c58c000`; libc base hyp
  `0x80e4d8000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100027ae80` again (15th time: runs 14-17/19-21/23-28
  and 32; `0x100037ee80` in runs 22/29-31/33; `0x1000279740` run 18);
  `table` `0x10008a4510` (new; run 33 `0x10008a5370`); `face`
  `0x1003175c80` (new; run 33 `0x1003182ac0`); `K1-LOCATE` cycles 110
  (as runs 23/30/33; run 32 104, run 31 107); `backing` `0x10003a8000`
  (as most runs; run 33 `0x10002a8000`); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x1000715140` and `ACTIVE-FA5 0x10002f1b00` are new values (run 33:
  `0x1000710fa0`/`0x10007dc400`). The live client is `CLIENT-2` (7th
  time, after runs 18/22/24/25/29/33); the bucket order is dead, weak
  face, live (`OBSERVER 0x1000278f90`). `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007dde60` and `WRAPPER
  0x10007dde50` repeat run 32; `WRAPPER-IMPL 0x1000a24740`, `weakFace
  0x1000abd850` and `promise 0x10009ffc40` are new.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1169` (1169 + 4 real +
  144 noise = 1317 = `ext`), `MEASURE-GOT-PAIR50-COUNT 51` (run 33 52,
  run 32 52), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=83925|ext=1317|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31; 109261 in runs 30/32/33);
  `moduleLike + ext` is 85242 (as runs 24/25/27/28/31; 85243 in runs
  30/32/33); `ext` is 1317 (new; 1360 run 32, 1240 run 33, 1239 run 31,
  982 run 30, 1382 run 29).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as run 32; 0 in
  runs 30/31/33, 143 runs 18/29). `EXTREST-0`: `0x1b268@0x8805e0740`,
  `0x272a8@0x8806def00`, `0x272d0@0x8806d0620`, `0x27390@0x880590020`
  (`GOT-CL-21` slot `0x1eb268`, `GOT-CL-22` n=2 slots
  `0x1f72d0`/`0x1f72a8`, `GOT-CL-20` slot `0x1f7390`). `GOT-CL-0` is the
  noise cluster (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x81bd2cde8, 0x824b2cde8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: `MEASURE-GOT-BEST` is the 39-entry/`0x4f810` cluster
  (`n=39|span=0x4f810|first=0x83cafcdb0|firstSlotDelta=0x1d3320|
  last=0x83cb4c5c0`; `GOT-CL-15`, slots `0x1d3320..0x1d2350`; `LK-CL-0..5`
  list 36 entries), slide `+0x1ca60000` against run 33
  (`0x82009cdb0..`). Neither the 31-entry nor the 34-entry cluster is in
  the external list. Slots `0x1d2950`/`0x1d2970` read
  `0x81fc1b220`/`0x81fc19180`, which match the 31-entry image offsets
  `0x10590`/`0xe4f0` from derived first `0x81fc0ac90`; that lies inside
  the module-like window, so the 31-entry cluster is module-like this
  boot (as runs 25/27; not directly listed). The 34-entry cluster is also
  absent from `ext`; likely module-like too (not proven).
  `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0. The 142-entry
  cluster is `GOT-CL-1` (`n=142|span=0x64c90|min=0x800b003b0|
  max=0x800b65040`, slots `0x1d37d0..0x1d2858`), slide `-0x1ed5c000`
  against run 33 (`0x81f85c3b0..`); `GOT-LJ lj=0x1d2828@0x800b13d90`
  (offset `0x139e0`, same slide). The libc clusters are external:
  `GOT-CL-7 n=160` (span `0x8a6c0`, `0x80e4d8490..0x80e562b50`) and
  `GOT-CL-8 n=56` (span `0x4eb10`, `0x80e5a9370..0x80e5f7e80`), libc base
  hyp `0x80e4d8000`. Other clusters: `GOT-CL-4 n=181`
  (`0x80628bd20..0x806367780`), `GOT-CL-5 n=83` (`0x80bb70ef0..0x80bb887f0`),
  `GOT-CL-6 n=83` (`0x80cfa87a0..0x80d01d1d0`), `GOT-CL-13 n=14`
  (`0x83c149190..0x83c14ac10`), `GOT-CL-14 n=100`
  (`0x83c9707b0..0x83c9d2fa0`), `GOT-CL-16 n=2`
  (`0x83cc0b348..0x83cc0b350`), `GOT-CL-17 n=101`
  (`0x83dff8430..0x83e0d73b0`), `GOT-CL-18 n=51`
  (`0x83e11cc10..0x83e16cce0`), `GOT-CL-19 n=72`
  (`0x83e228670..0x83e259250`), `GOT-CL-9 n=9`
  (`0x80e6645f0..0x80e69cf20`), `GOT-CL-2 n=9` (`0x802270b70..0x802273530`),
  `GOT-CL-3 n=9` (`0x802358d20..0x802368c90`), `GOT-CL-10 n=43`
  (`0x815cc80d0..0x815ccb5c0`), `GOT-CL-11 n=10`
  (`0x83588be70..0x83588f810`), `GOT-CL-12 n=5`
  (`0x8358e6040..0x83591e6c0`), and `GOT-CL-20/21/22` (the `0x88...`
  band). The 23 logged clusters sum to 1317 = `ext`.

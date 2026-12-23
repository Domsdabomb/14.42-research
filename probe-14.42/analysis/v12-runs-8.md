# Probe v12 runs on 14.42 (run 32)

Detailed logs for probe v12, run 32. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, runs 33 onward in `v12-runs-9.md`; reference material
and the summary are in `elnino-crosscheck.md`.

## Run 32 (probe v12, nineteenth boot): nineteenth confirmation

- rid `f1442-mxztxaxo-aj0fel`, `MEASURE-DONE cycles=140/256|beacons=379`.
  The first host start was stopped before any request; the second start
  served this run (one run only). `GET /hb.js -> 404` as usual.
- VT `0x81891cde8`; CF `0x100027ae80`; table `0x10008a0510` (new value);
  set `0x10001ec7f8`; face `0x10030164c0` (new value); `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=104` (new low); graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x100070d140|strings=400|hitIdx=15|cand=1` (new value);
  `ACTIVE-FA5 0x10007d9a00` (new value).
- Bucket order (dead, live, weak face): `CLIENT-0` is dead
  (`0x1000278f18`, `vtable=0x8189e9a38`, `vtDelta=0xccc50`, `tableOk=0`);
  `CLIENT-1` is the live client (`0x10001ec4c8`, `vtable=0x8189e9948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|
  tableOk=1|first=0x10007dde60:heap`); `CLIENT-2` is `0x1000a45658`
  (`vtable=0x8189e9bd0`, `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`;
  `WEAK-FACE`). `obsTable` is `0x10001cb940` again (as runs 29-31).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x8189e9948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde60`; `WRAPPER
  0x10007dde50` (backptr `0x10007dde60`, `backOk=1`); `FUNCTION-AP
  vt=0x8188e66f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00|
  cycles=50`; `WRAPPER-IMPL 0x1000a149c0` (as run 23); `WRAPPER
  weakFace=0x1000a45658|clientAP=0x8189e9bd0|clientAPDelta=0xccde8|
  clientAPLibLike=1|backing=0x100027ae80|promise=0x10009fbc80|
  backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|vt=0x81891cde8`.
  `REAL-K` fields: `-0x0 0x8188e66f0`, `-0x8 0x1000278f00`, `-0x10
  0x0000001400000002` (as runs 24/25/27/28), `-0x18 0x1000278f90`;
  `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008a0510|table=0x10003aa03c|op=7|max=512|origOp=7|
  origMax=512|wtest=0000003b,00000123|cycles=115`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x8188de570|
  cycles=118`; `K1-VT-PRE addr=0x8189e9948|cycles=115`;
  `K1-CALLABLE-TABLE table=0x8188de570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=124`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x80a845e20|longjmpSlot=0x2a40|
  longjmp=0x80a845e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=512|opAfter=6|
  maxAfter=512|err=ok|cycles=107`.
- Step 1: `K1-SYNC-1` (cycles=118), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=121).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=124),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=512|err=ok` (cycles=127).
- Step 2: `K1-SYNC-2` (`sj=0x80a845e20|buf=0x10003aa800`, cycles=127),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x81725b68d|rbx=0x1003e8e688|
  rsp=0x7efe8a818|rbp=0x7efe8a870|r12=1|r13=0x818900850|r14=0x1003e8e690|
  r15=0x7efe8a888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x80a845e70`, same saved rip/rsp,
  cycles=130), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=133).
- `MEASURE-K1-RESTORE table=0x10008a0510|expect=0x10008a0510|op=7|max=512|
  ok=1` (cycles=140); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x80a845e20|ljAddr=0x80a845e70|sjOk=1|rip=0x81725b68d|
  rsp=0x7efe8a818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=140`; `VERDICT
  MEASURE_OK cycles=140`.

Cross-boot check against runs 14-31:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318` (s3..s5 = `-VT`).
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `512`
  again (7th time, as runs 15/19/21/23/30/31; 1024 in runs
  14/16/17/18/20/22/24-29). Total cycles are `140` again (4th time, after
  runs 19/20/24; 152 in runs 14/15/17/22/23/25/27/29, 146 in runs 21/26/30,
  143 in runs 16/31, 158 run 18, 149 run 28). The split matches runs
  19/20/24 (`K1-CTRL` 107, `K1-SYNC-1` 118, steps 121/124/127/127/130/133,
  restore 140).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-31.
  `rbx=0x1003e8e688` and `rsp=0x7efe8a818` change per boot (run 31:
  `0x1003ef6a60`/`0x7effa6818`).
- ASLR slides against run 31: module `+0x137ac000` (VT, candTable, rip),
  libc `-0x1b5b4000` (setjmp `0x825df9e20` -> `0x80a845e20`, longjmp
  `0x825df9e70` -> `0x80a845e70`). Against run 14: module `-0x79ec000`,
  libc `-0x222e8000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x81177c000`; libc base hyp
  `0x80a7e8000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100027ae80` again (14th time: runs
  14-17/19-21/23-28 and 32; `0x1000279740` run 18, `0x100037ee80` runs
  22/29-31); `table` `0x10008a0510` (new; run 31 `0x10008a93c0`); `face`
  `0x10030164c0` (new; run 31 `0x100315e640`); `K1-LOCATE` cycles 104 (new
  low; run 31 107, run 30 110); `backing` `0x10003a8000` (most runs; runs
  30/31 had `0x10002a8000`); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x100070d140` and `ACTIVE-FA5 0x10007d9a00` are new values (run 31:
  `0x1000718f38`/`0x10007dd900`). The live client is `CLIENT-1` (8th time,
  after runs 17/20/21/26/27/28/30); the bucket order is dead, live, weak
  face (`OBSERVER 0x1000278f90`, under the same CF). `CLIENT-PICK` still
  gives `delta=0xccb60|tableOk=1`. `WRAPPER-IMPL 0x1000a149c0` as run 23;
  `weakFace 0x1000a45658` and `promise 0x10009fbc80` are new.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1211` (run 31 1235, run
  30 977), `MEASURE-GOT-PAIR50-COUNT 52` (ties runs 18/26/29/31; run 30
  35), `MEASURE-GOT-PAIR-COUNT 24`. `MEASURE-GOT-WIN
  nonzero=109261|moduleLike=83883|ext=1360|cycles=71`: `nonzero` 109261 (as
  run 30; 109260 in runs 24/25/27-29/31); `moduleLike + ext` is 85243 again
  (ties the run 30 high; 85242 in runs 24/25/27/28/31, 85241 run 29, 85239
  run 26); `ext` is 1360 (high; 1382 run 29, 1381 run 26).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=5|noise=144|
  noiseMin=0x800000000|noiseMax=0x800000101|noiseSlotMin=0xa8b0|
  noiseSlotMax=0x2a0a0` (noise=144 again; it was 0 in runs 30/31);
  `EXTREST-0`: `0x1b268@0x880f44740`, `0x272a8@0x88108cf80`,
  `0x272d0@0x88107dca0`, `0x27390@0x880ef4020`, `0x27580@0x881042bc0`
  (5 entries; `GOT-CL-21` `0x1eb268`, `GOT-CL-20` `0x1f7390`, `GOT-CL-22`
  3 entries slots `0x1f7580..0x1f72a8`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x810f1cde8, 0x819d1cde8)` does not
  cover `0x800000000..0x800000101`, so these values count as external
  noise again (`GOT-CL-0 n=144`, slots `0x1f2388..0x1f3858`). This
  confirms the window explanation for runs 30/31.
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x80983ec90|firstSlotDelta=0x1d2980|
  last=0x809886570`; `GOT-CL-5`; `LK-CL-0..5` list 31 entries at slots
  `0x1d2930..0x1d2a38`), slide `+0x10d4000` against run 31
  (`0x80876ac90..`). `GOT-CL-6` is one entry `0x8099271e0` at slot
  `0x1d2990` (slot inside the 31-entry slot range, value outside its
  image; run 31 had `0x8088531e0`). The 34-entry cluster is external
  again (`GOT-CL-14 n=34|span=0x2c3a0|min=0x82b1bc4f0|max=0x82b1e8890|
  slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`), slide `+0x163b0000`
  against run 31 (`0x814e0c4f0..`), distinct from the module
  (`+0x137ac000`), libc (`-0x1b5b4000`) and 31-entry (`+0x10d4000`)
  slides. The 142-entry/`0x64c90` cluster is `GOT-CL-4`
  (`n=142|span=0x64c90|min=0x8053f83b0|max=0x80545d040`), slide
  `-0x273f8000` against run 31 (`0x82c7f03b0..`); `GOT-LJ
  lj=0x1d2828@0x80540bd90` (same slide). The libc clusters are external
  again: `GOT-CL-7 n=160` (span `0x8a6c0`, `0x80a7e8490..0x80a872b50`)
  and `GOT-CL-8 n=56` (span `0x4eb10`, `0x80a8b9370..0x80a907e80`), libc
  base hyp `0x80a7e8000`; both slide `-0x1b5b4000` against run 31. Slots
  `0x1d2950`/`0x1d2970` read `0x80984f220`/`0x80984d180`, inside the
  31-entry cluster image (offsets `0x10590`/`0xe4f0`), slide `+0x10d4000`,
  not libc errno/strerror; `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/
  `0x4fd0` read 0. The 23 logged `GOT-CL` clusters sum to 1360 = `ext`.

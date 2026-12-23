# Probe v12 runs on 14.42 (run 33)

Detailed logs for probe v12, run 33. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 34 in
`v12-runs-10.md`, runs 35+ in `v12-runs-11.md`; reference material and
the summary are in
`elnino-crosscheck.md`.

## Run 33 (probe v12, twentieth boot): twentieth confirmation

- rid `f1442-mxzvodcn-3poo82`, `MEASURE-DONE cycles=146/256|beacons=384`.
  The host log starts with a partial block of beacons from an earlier page
  (before the first `GET /index.html`); the run's own page load follows
  (`/index.html`, `src/*` with `?v=...`, `GET /hb.js -> 404`) and
  `MEASURE-ENV rid=f1442-mxzvodcn-3poo82`.
- VT `0x806738de8`; CF `0x100037ee80`; table `0x10008a5370` (new value);
  set `0x10001ec7f8`; face `0x1003182ac0` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=110`; graph
  `0x10002aa000`; `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000710fa0|strings=400|hitIdx=15|cand=1` (new value);
  `ACTIVE-FA5 0x10007dc400` (new value).
- Bucket order (dead, weak face, live): `CLIENT-0` is dead
  (`0x100037cf18`, `vtable=0x806805a38`, `vtDelta=0xccc50`, `tableOk=0`);
  `CLIENT-1` is the weak face (`0x1000ab9928`, `vtable=0x806805bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`); `CLIENT-2` is the live
  client (`0x10001ec4c8`, `vtable=0x806805948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|tableOk=1|
  first=0x10007e1e50:heap`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x806805948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e1e50`; `WRAPPER
  0x10007e1e40` (backptr `0x10007e1e50`, `backOk=1`); `FUNCTION-AP
  vt=0x8067026f0|delta=-0x366f8|libLike=1|realSelector=0x100037cf00|
  cycles=50`; `WRAPPER-IMPL 0x1000a18740` (new value); `WRAPPER
  weakFace=0x1000ab9928|clientAP=0x806805bd0|clientAPDelta=0xccde8|
  clientAPLibLike=1|backing=0x100037ee80|promise=0x10009fbc80|
  backingIsCf=1`; `HANDOFF-BEGIN cf=0x100037ee80|vt=0x806738de8`.
  `REAL-K` fields: `-0x0 0x8067026f0`, `-0x8 0x100037cf00`, `-0x10
  0x0000001400000002` (as runs 24/25/27/28/32), `-0x18 0x100037cf90`;
  `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10008a5370|table=0x10002aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=121`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x8066fa570|
  cycles=124`; `K1-VT-PRE addr=0x806805948|cycles=121`;
  `K1-CALLABLE-TABLE table=0x8066fa570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=130`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x83b249e20|longjmpSlot=0x2a40|
  longjmp=0x83b249e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=113`.
- Step 1: `K1-SYNC-1` (cycles=124), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=127).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=130),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=133).
- Step 2: `K1-SYNC-2` (`sj=0x83b249e20|buf=0x10002aa800`, cycles=133),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x80507768d|rbx=0x1003ddad18|
  rsp=0x7ef24e818|rbp=0x7ef24e870|r12=1|r13=0x80671c850|r14=0x1003ddad20|
  r15=0x7ef24e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x83b249e70`, same saved rip/rsp,
  cycles=136), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=139).
- `MEASURE-K1-RESTORE table=0x10008a5370|expect=0x10008a5370|op=7|max=1024|
  ok=1` (cycles=146); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x83b249e20|ljAddr=0x83b249e70|sjOk=1|rip=0x80507768d|
  rsp=0x7ef24e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=146`; `VERDICT
  MEASURE_OK cycles=146`.

Cross-boot check against runs 14-32:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318` (s3..s5 = `-VT`).
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  again (13th time, after runs 14/16/17/18/20/22/24-29; 512 in runs
  15/19/21/23/30-32). Total cycles are `146` again (4th time, after runs
  21/26/30; 152 in runs 14/15/17/22/23/25/27/29, 140 in runs
  19/20/24/32, 143 in runs 16/31, 158 run 18, 149 run 28). The split
  matches runs 21/26/30 (`K1-CTRL` 113, `K1-SYNC-1` 124, steps
  127/130/133/133/136/139, restore 146).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-32.
  `rbx=0x1003ddad18` and `rsp=0x7ef24e818` change per boot (run 32:
  `0x1003e8e688`/`0x7efe8a818`).
- ASLR slides against run 32: module `-0x121e4000` (VT, candTable, rip),
  libc `+0x30a04000` (setjmp `0x80a845e20` -> `0x83b249e20`, longjmp
  `0x80a845e70` -> `0x83b249e70`). Against run 31: module `+0x15c8000`,
  libc `+0x15450000`. Against run 14: module `-0x19bd0000`, libc
  `+0xe71c000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x7ff598000`; libc base hyp
  `0x83b1ec000` (setjmp - `0x5de20`).
- Heap: `CF` is `0x100037ee80` again (5th time: runs 22/29-31 and 33;
  `0x100027ae80` in runs 14-17/19-21/23-28 and 32; `0x1000279740` run
  18); `table` `0x10008a5370` (new; run 32 `0x10008a0510`); `face`
  `0x1003182ac0` (new; run 32 `0x10030164c0`); `K1-LOCATE` cycles 110
  (as run 30; run 32 104, run 31 107); `backing` `0x10002a8000` (5th time,
  after runs 22/29-31; `0x10003a8000` most runs); graph/`W`/`BUF`/`ARG`
  keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets.
  `MEASURE-FA 0x1000710fa0` and `ACTIVE-FA5 0x10007dc400` are new values
  (run 32: `0x100070d140`/`0x10007d9a00`). The live client is `CLIENT-2`
  (6th time, after runs 18/22/24/25/29); the bucket order is dead, weak
  face, live (`OBSERVER 0x100037cf90`, as runs 30/31); `CLIENT-PICK`
  still gives `delta=0xccb60|tableOk=1`. `WRAPPER-IMPL 0x1000a18740`,
  `weakFace 0x1000ab9928`, `OBSERVER-WEAKPTR 0x10007e1e50` and `WRAPPER
  0x10007e1e40` are new; `promise 0x10009fbc80` repeats run 32.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1235` (ties runs
  26/29/31; run 32 1211, run 30 977), `MEASURE-GOT-PAIR50-COUNT 52` (ties
  runs 18/26/29/31/32; run 30 35), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109261|moduleLike=84003|ext=1240|cycles=71`:
  `nonzero` 109261 (as runs 30/32; 109260 in runs 24/25/27-29/31);
  `moduleLike + ext` is 85243 again (as runs 30/32; 85242 in runs
  24/25/27/28/31, 85241 run 29, 85239 run 26); `ext` is 1240 (new; 1360
  run 32, 1239 run 31, 982 run 30, 1382 run 29).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=5|noise=0|
  noiseMin=0x0000000000000000|noiseMax=0x0000000000000000|
  noiseSlotMin=0x0|noiseSlotMax=0x0` (noise=0 again, as runs 30/31; 144
  run 32, 143 runs 18/29). `EXTREST-0`: `0x1b268@0x880b11020`,
  `0x272a8@0x880bf5900`, `0x272d0@0x880c0a2a0`, `0x27390@0x880abc020`,
  `0x27580@0x880c03e40` (5 entries, same slots as run 32; `GOT-CL-23`
  slot `0x1eb268`, `GOT-CL-22` slot `0x1f7390`; the other three form an
  unlogged 3-entry cluster because the list stops at 24). The module-like
  window `[VT-0x7a00000, VT+0x1400000)` = `[0x7fed38de8, 0x807b38de8)`
  covers `0x800000000..0x800000101`, so those values count as module-like
  and noise stays 0 (as runs 30/31).
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x835d8ec90|firstSlotDelta=0x1d2980|
  last=0x835dd6570`; `GOT-CL-10`; `LK-CL-0..5` list 31 entries at slots
  `0x1d2930..0x1d2a38`), slide `+0x2c550000` against run 32
  (`0x80983ec90..`). `GOT-CL-11` is one entry `0x835e771e0` at slot
  `0x1d2990` (slot inside the 31-entry slot range, value outside its
  image; run 32 had `0x8099271e0` there). The 34-entry cluster is
  external again (`GOT-CL-14 n=34|span=0x2c3a0|min=0x839d6c4f0|
  max=0x839d98890|slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`), slide
  `+0xebb0000` against run 32 (`0x82b1bc4f0..`), distinct from the module
  (`-0x121e4000`), libc (`+0x30a04000`) and 31-entry (`+0x2c550000`)
  slides. The 142-entry/`0x64c90` cluster is `GOT-CL-1`
  (`n=142|span=0x64c90|min=0x81f85c3b0|max=0x81f8c1040`), slide
  `+0x1a464000` against run 32 (`0x8053f83b0..`); `GOT-LJ
  lj=0x1d2828@0x81f86fd90` (same slide). The libc clusters are external
  again: `GOT-CL-16 n=160` (span `0x8a6c0`, `0x83b1ec490..0x83b276b50`)
  and `GOT-CL-17 n=56` (span `0x4eb10`, `0x83b2bd370..0x83b30be80`), libc
  base hyp `0x83b1ec000`; both slide `+0x30a04000` against run 32. Slots
  `0x1d2950`/`0x1d2970` read `0x835d9f220`/`0x835d9d180`, inside the
  31-entry cluster image (offsets `0x10590`/`0xe4f0`), slide `+0x2c550000`,
  not libc errno/strerror; `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/
  `0x4fd0` read 0. The 24 logged `GOT-CL` clusters sum to 1237; the
  remaining 3 external entries are the unlogged `0x880bf5900`/
  `0x880c03e40`/`0x880c0a2a0` cluster (slots `0x1f72a8`/`0x1f7580`/`0x1f72d0`), so 1237 + 3 = 1240 = `ext`.

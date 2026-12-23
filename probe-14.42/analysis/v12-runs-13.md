# Probe v12 runs on 14.42 (run 37)

Detailed logs for probe v12, run 37. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, runs 38+ in `v12-runs-14.md`; reference material and the
summary are in `elnino-crosscheck.md`.

## Run 37 (probe v12, twenty-fourth boot): twenty-fourth confirmation

- rid `f1442-mxzzbewf-3sawg8`, `MEASURE-DONE vt=0x804568de8|cycles=152/256|
  beacons=384`. Clean host log (fresh download (23); host regenerated
  `certs/localhost.pem`).
- VT `0x804568de8`; CF `0x100037ee80`; table `0x10001c9690` (new value);
  set `0x10001ec7f8`; face `0x1003162580` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=116`; graph
  `0x10002aa000`; `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`.
  `MEASURE-FA 0x100070d070|strings=400|hitIdx=15|cand=1` (new value);
  `ACTIVE-FA5 0x10007e2900` (new value).
- Bucket order (weak face, dead, live): `CLIENT-0` is the weak face
  (`0x1000a28f08`, `vtable=0x804635bd0`, `vtDelta=0xccde8`,
  `obsTable=0xc`, `tableOk=0`); `CLIENT-1` is dead (`0x100037cf18`,
  `vtable=0x804635a38`, `vtDelta=0xccc50`, `tableOk=0`); `CLIENT-2` is
  the live client (`0x10001ec4c8`, `vtable=0x804635948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|
  tableOk=1|first=0x10007e6000:heap`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x804635948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e6000`; `WRAPPER
  0x10007e5ff0` (backptr `0x10007e6000`, `backOk=1`); `FUNCTION-AP
  vt=0x8045326f0|delta=-0x366f8|libLike=1|realSelector=0x100037cf00|
  cycles=50`; `WRAPPER-IMPL 0x1000a168e0` (new value); `WRAPPER
  weakFace=0x1000a28f08|clientAP=0x804635bd0|clientAPDelta=0xccde8|
  clientAPLibLike=1|backing=0x100037ee80|promise=0x10009e7c80|
  backingIsCf=1`; `HANDOFF-BEGIN cf=0x100037ee80|vt=0x804568de8`.
  `REAL-K` fields: `-0x0 0x8045326f0`, `-0x8 0x100037cf00`, `-0x10
  0x0000000200000002` (5th time, after runs 29/30/31/35;
  `0x0000001400000002` in runs 24/25/27/28/32-34/36, `0x3f00000002` run
  26), `-0x18 0x100037cf90`; `RELATIONS clientAP-fakeVt=0x288|
  clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10001c9690|table=0x10002aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x80452a570|
  cycles=130`; `K1-VT-PRE addr=0x804635948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x80452a570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x809d25e20|longjmpSlot=0x2a40|
  longjmp=0x809d25e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x809d25e20|buf=0x10002aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x802ea768d|rbx=0x1003dc32c0|
  rsp=0x7ef1e6818|rbp=0x7ef1e6870|r12=1|r13=0x80454c850|r14=0x1003dc32c8|
  r15=0x7ef1e6888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x809d25e70`, same saved rip/rsp,
  cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10001c9690|expect=0x10001c9690|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x809d25e20|ljAddr=0x809d25e70|sjOk=1|rip=0x802ea768d|
  rsp=0x7ef1e6818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-36:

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
  again (17th time, after runs 14/16/17/18/20/22/24-29/33-36; 512 in
  runs 15/19/21/23/30-32). Total cycles are `152` again (10th time, after
  runs 14/15/17/22/23/25/27/29/36; 146 in runs 21/26/30/33/34, 140 in
  runs 19/20/24/32, 143 in runs 16/31/35, 158 run 18, 149 run 28). The
  split matches runs 27/36 (`K1-CTRL` 119, `K1-SYNC-1` 130, steps
  133/136/139/139/142/145, restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-36.
  `rbx=0x1003dc32c0` and `rsp=0x7ef1e6818` change per boot (run 36:
  `0x1003def3d0`/`0x7efeda818`).
- ASLR slides against run 36: module `-0x2e110000` (VT, candTable, rip),
  libc `-0x1a0dc000` (setjmp `0x823e01e20` -> `0x809d25e20`, longjmp
  `0x823e01e70` -> `0x809d25e70`). Against run 14: module `-0x1bda0000`,
  libc `-0x22e08000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x7fd3c8000`; libc base hyp
  `0x809cc8000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100037ee80` again (6th time: runs 22/29-31/33/37;
  `0x100027ae80` in runs 14-17/19-21/23-28/32/34-36; `0x1000279740` run
  18); `table` `0x10001c9690` (new; run 36 `0x10008a84c0`); `face`
  `0x1003162580` (new; run 36 `0x100304bd80`); `K1-LOCATE` cycles 116
  (as runs 35/36; run 34 110, run 32 104); `backing` `0x10002a8000` (6th
  time, after runs 22/29-31/33; `0x10003a8000` most runs); graph/`W`/
  `BUF`/`ARG` keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900`
  offsets. `MEASURE-FA 0x100070d070` and `ACTIVE-FA5 0x10007e2900` are
  new values (run 36: `0x1000715140`/`0x10002f1b00`). The live client is
  `CLIENT-2` (9th time, after runs 18/22/24/25/29/33/34/36); the bucket
  order is weak face, dead, live (`OBSERVER 0x100037cf90`). `CLIENT-PICK`
  still gives `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007e6000`,
  `WRAPPER 0x10007e5ff0`, `WRAPPER-IMPL 0x1000a168e0`, `weakFace
  0x1000a28f08` and `promise 0x10009e7c80` are new.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1235` (ties runs
  26/29/31/33; run 36 1011, run 35 1094, run 34 1169),
  `MEASURE-GOT-PAIR50-COUNT 52` (ties runs 18/26/29/31-33; run 36 36,
  run 35 46), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109252|moduleLike=84001|ext=1237|cycles=71`:
  `nonzero` 109252 (2nd time, after run 26; 109260 in runs
  24/25/27-29/31/34-36, 109261 in runs 30/32/33); `moduleLike` 84001 is
  new (run 36 84083, run 35 84000, run 34 83925); `moduleLike + ext` is
  85238 (new low; 85242 in runs 24/25/27/28/31/34-36, 85243 in runs
  30/32/33, 85241 run 29, 85239 run 26); `ext` is 1237 (new; 1159 run 36,
  1242 run 35, 1317 run 34, 1240 run 33, 1360 run 32, 1239 run 31, 982
  run 30).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=2|noise=0|noiseMin=0x0|
  noiseMax=0x0|noiseSlotMin=0x0|noiseSlotMax=0x0` (noise=0, as runs
  30/31/33; 144 in runs 32/34-36, 143 runs 18/29). `EXTREST-0`:
  `0x1b268@0x880c69020`, `0x27390@0x880c14020` (`GOT-CL-23` slot
  `0x1eb268`, `GOT-CL-22` slot `0x1f7390`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x7fcb68de8, 0x805968de8)` covers
  `0x800000000..0x800000101`, so those values count as module-like and
  noise stays 0.
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x80c1f2c90|firstSlotDelta=0x1d2980|
  last=0x80c23a570`; `GOT-CL-8`, slots `0x1d2980..0x1d29b0`; `LK-CL-0..5`
  list all 31 entries), slide `+0x54cc000` against run 36
  (`0x806d26c90..`), distinct from module, libc and 34-entry slides.
  `GOT-CL-9` is one entry `0x80c2db1e0` at slot `0x1d2990` (value outside
  the 31-entry image; run 36 had `0x806e0f1e0` there). Slots
  `0x1d2950`/`0x1d2970` read `0x80c203220`/`0x80c201180` = first +
  `0x10590`/`0xe4f0` (same offsets as run 36); the 14.20 errno/strerror
  guesses stay 31-entry-image pointers, not libc. The 34-entry cluster is
  external again: `GOT-CL-6 n=34|span=0x2c3a0|min=0x80ad3c4f0|
  max=0x80ad68890|slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`, slide
  `-0x1eaa4000` against run 36 (`0x8297e04f0..`), distinct from the module
  (`-0x2e110000`), libc (`-0x1a0dc000`) and 31-entry (`+0x54cc000`)
  slides. `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0. The
  142-entry/`0x64c90` cluster is `GOT-CL-16` (`n=142|span=0x64c90|
  min=0x825a943b0|max=0x825af9040`, slots `0x1d37d0..0x1d2858`), slide
  `+0x1554c000` against run 36 (`0x8105483b0..`); `GOT-LJ
  lj=0x1d2828@0x825aa7d90` (offset `0x139e0`, same slide). The libc
  clusters: `GOT-CL-3 n=160` (span `0x8a6c0`,
  `0x809cc8490..0x809d52b50`) and `GOT-CL-4 n=56` (span `0x4eb10`,
  `0x809d99370..0x809de7e80`), libc base hyp `0x809cc8000`; both slide
  `-0x1a0dc000` against run 36. Other clusters: `GOT-CL-0 n=101`
  (`0x8064dc430..0x8065bb3b0`), `GOT-CL-1 n=51`
  (`0x806600c10..0x806650ce0`), `GOT-CL-2 n=72`
  (`0x80670c670..0x80673d250`), `GOT-CL-5 n=9`
  (`0x809e545f0..0x809e8cf20`), `GOT-CL-7 n=83`
  (`0x80bb5c7a0..0x80bbd11d0`), `GOT-CL-10 n=100`
  (`0x8182107b0..0x818272fa0`), `GOT-CL-11 n=39`
  (`0x81839cdb0..0x8183ec5c0`), `GOT-CL-12 n=2`
  (`0x8184ab348..0x8184ab350`), `GOT-CL-13 n=9`
  (`0x81d12cd20..0x81d13cc90`), `GOT-CL-14 n=9`
  (`0x82116cb70..0x82116f530`), `GOT-CL-15 n=43`
  (`0x824d800d0..0x824d835c0`), `GOT-CL-17 n=181`
  (`0x82e8dbd20..0x82e9b7780`), `GOT-CL-18 n=10`
  (`0x82f2e3e70..0x82f2e7810`), `GOT-CL-19 n=5`
  (`0x82f33e040..0x82f3766c0`), `GOT-CL-20 n=83`
  (`0x834ffcef0..0x8350147f0`), `GOT-CL-21 n=14`
  (`0x839425190..0x839426c10`), `GOT-CL-22 n=1` (`0x880c14020`),
  `GOT-CL-23 n=1` (`0x880c69020`). The 24 logged clusters sum to 1237 =
  `ext` (2 external entries + 1235 in the dump).

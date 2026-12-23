# Probe v12 runs on 14.42 (run 43)

Detailed logs for probe v12, run 43. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, run 37 in `v12-runs-13.md`, run 38 in `v12-runs-14.md`,
run 39 in `v12-runs-15.md`, run 40 in `v12-runs-16.md`, run 41 in
`v12-runs-17.md`, run 42 in `v12-runs-18.md`; reference material and the
summary are in `elnino-crosscheck.md`.

## Run 43 (probe v12, thirtieth boot): thirtieth confirmation

- rid `f1442-my03gotv-xvxgta`, `MEASURE-DONE vt=0x816cd0de8|cycles=140/256|
  beacons=335`. Clean host log (fresh download (1); host regenerated
  `certs/localhost.pem`).
- VT `0x816cd0de8`; CF `0x100027b600` (new value); table `0x10008c8ec0`
  (new value); set `0x10001ec7f8`; face `0x1002f47d80` (new value);
  `K1-LOCATE backing=0x10003a8000|vecSize=2|nonce=1|cycles=104` (2nd
  time, after run 32); graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`. `MEASURE-FA 0x10007154c0|strings=400|
  hitIdx=15|cand=1` (new value); `ACTIVE-FA5 0x10002f0f00` (new value).
- Bucket order (weak face, live, dead; new order, the 6th permutation):
  `CLIENT-0` is the weak face (`0x1000ab9928` (3rd time, after runs
  33/39), `vtable=0x816d9dbd0`, `vtDelta=0xccde8`, `obsTable=0xc`,
  `tableOk=0`); `CLIENT-1` is the live client (`0x10001ec4c8`,
  `vtable=0x816d9d948`, `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007dde70:heap`); `CLIENT-2` is
  dead (`0x1000278f18`, `vtable=0x816d9da38`, `vtDelta=0xccc50`,
  `tableOk=0`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x816d9d948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde70`; `WRAPPER
  0x10007dde60` (backptr `0x10007dde70`, `backOk=1`) (pair 3rd time,
  after runs 41/42); `FUNCTION-AP vt=0x816c9a6f0|delta=-0x366f8|libLike=1|
  realSelector=0x1000278f00|cycles=50`; `WRAPPER-IMPL 0x1000a16920` (new
  value); `WRAPPER weakFace=0x1000ab9928|clientAP=0x816d9dbd0|
  clientAPDelta=0xccde8|clientAPLibLike=1|backing=0x100027b600|
  promise=0x1000aafc00|backingIsCf=1` (new promise value); `HANDOFF-BEGIN
  cf=0x100027b600|vt=0x816cd0de8`. `REAL-K` fields: `-0x0 0x816c9a6f0`,
  `-0x8 0x1000278f00`, `-0x10 0x0000000200000002` (10th time, after runs
  29/30/31/35/37/38/40/41/42; `0x0000001400000002` in runs
  24/25/27/28/32-34/36/39, `0x3f00000002` run 26), `-0x18 0x1000278f90`;
  `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027b600|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008c8ec0|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=115`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x816c92570|
  cycles=118`; `K1-VT-PRE addr=0x816d9d948|cycles=115`;
  `K1-CALLABLE-TABLE table=0x816c92570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=124`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81190de20|longjmpSlot=0x2a40|
  longjmp=0x81190de70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=107`.
- Step 1: `K1-SYNC-1` (cycles=118), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=121).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=124),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=127).
- Step 2: `K1-SYNC-2` (`sj=0x81190de20|buf=0x10003aa800`, cycles=127),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x81560f68d|rbx=0x1003c529c0|
  rsp=0x7ef6b2818|rbp=0x7ef6b2870|r12=1|r13=0x816cb4850|r14=0x1003c529c8|
  r15=0x7ef6b2888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81190de70|buf=0x10003aa800|
  rip=0x81560f68d|rsp=0x7ef6b2818`, cycles=130), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- `MEASURE-K1-RESTORE table=0x10008c8ec0|expect=0x10008c8ec0|op=7|max=1024|
  ok=1` (cycles=140); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x81190de20|ljAddr=0x81190de70|sjOk=1|rip=0x81560f68d|
  rsp=0x7ef6b2818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=140`; `VERDICT
  MEASURE_OK cycles=140`.

Cross-boot check against runs 14-42:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318` (s3..s5 = `-VT`);
  client vtable `-0x1650d88`, `-0x1650d58`, `-0x31971c8`, `-0x1650698`,
  `-0x31971c8`, `-0x31971c8`, `-0x19f8298`, `-0x1650518`; table candidate
  slots at `-0x80..-0x70`, `-0x40..-0x30` and `0x0/8/16`, `0x40/48/50`
  match runs 8-10.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  again (23rd time, after runs 14/16/17/18/20/22/24-29/33-42; 512 in runs
  15/19/21/23/30-32). Total cycles are `140` again (5th time, after runs
  19/20/24/32; 152 in runs 14/15/17/22/23/25/27/29/36-38/40-42, 149 in
  runs 28/39, 146 in runs 21/26/30/33/34, 143 in runs 16/31/35, 158 run
  18). The stage split matches run 32: `K1-LOCATE` 104, `K1-WIRE` 115,
  `K1-VT-PRE` 115, `K1-VT` 118, callable table 124, `K1-CTRL` 107,
  `K1-SYNC-1` 118, steps 121/124/127/127/130/133, restore 140.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-42.
  `rbx=0x1003c529c0` and `rsp=0x7ef6b2818` change per boot (run 42:
  `0x1003d0b2e8`/`0x7ef52e818`).
- ASLR slides against run 42: module `+0x9810000` (VT, candTable, rip),
  libc `+0x103f8000` (setjmp `0x801515e20` -> `0x81190de20`, longjmp
  `0x801515e70` -> `0x81190de70`). Against run 14: module `-0x9638000`,
  libc `-0x1b220000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x80fb30000`; libc base hyp
  `0x8118b0000` (setjmp - `0x5de20`). Libc base is VT - `0x5420de8`, so it
  lies inside the module-like window `[VT-0x7a00000, VT+0x1400000)` =
  `[0x80f2d0de8, 0x8180d0de8)`: libc pointers count as `moduleLike`, not
  `ext` (no 160/56-entry clusters in the ext cluster list this boot).
- Heap: `CF` is `0x100027b600` (new; run 42 `0x100027ae80`; earlier
  `0x100037ee80` in runs 22/29-31/33/37-39, `0x1000279740` in run 18);
  `table` `0x10008c8ec0` is new (run 42 `0x100089d780`); `face`
  `0x1002f47d80` is new (run 42 `0x1003172400`); `K1-LOCATE` cycles 104;
  `backing` `0x10003a8000` (as runs 40-42); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x10007154c0` is new (run 41 `0x1000715140`, runs 32/42 `0x100070d140`);
  `ACTIVE-FA5 0x10002f0f00` is new (runs 27/34/36/41 `0x10002f1b00`). The
  live client is `CLIENT-1` (9th time, after runs 17/20/21/26/27/28/30/32).
  The bucket order is weak face, live, dead. Runs 22/29/34/36/40/41 were
  dead, weak face, live; runs 37/42 weak face, dead, live; runs 35/38/39
  live, weak face, dead; run 30 dead, live, weak face; run 31 live, dead,
  weak face. With run 43, all six orders are seen. `OBSERVER
  0x1000278f90`; `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
  `OBSERVER-WEAKPTR 0x10007dde70` and `WRAPPER 0x10007dde60` repeat runs
  41/42; `weakFace 0x1000ab9928` repeats runs 33/39;
  `WRAPPER-IMPL 0x1000a16920` and `promise 0x1000aafc00` are new (run 42
  `0x1000a147c0`/`0x10009f7c80`).
- Dump size: `MEASURE-GOT-DUMP-COUNT 1010` (1010 + 144 noise + 5 real =
  1159 = `ext`; run 42 1221, run 41 1145, run 40 1071, run 39 1226, run 38
  820), `MEASURE-GOT-PAIR50-COUNT 40` (run 42 51, run 41 49, run 40 45),
  `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109263|moduleLike=84085|ext=1159|cycles=71`:
  `nonzero` 109263 is new (109260 in runs 24/25/27-29/31/34-36/38-42;
  109261 in runs 30/32/33, 109252 in runs 26/37); `moduleLike` 84085 is
  new (run 42 83873, run 41 83949, run 40 84023); `moduleLike + ext` is
  85244 (new high; 85242 in runs 24/25/27/28/31/34-36/38-42, 85243 in
  runs 30/32/33, 85241 run 29, 85239 run 26, 85238 run 37); `ext` is 1159
  (ties run 36; run 42 1369, run 41 1293, run 40 1219, run 39 1374,
  run 38 968).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=5|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs
  32/34-36/38-43; 0 in runs 30/31/33/37, 143 runs 18/29; real=5, as runs
  17/23/33/39; 4 in runs 18/20/22/24-32/34-36/38/40-42). `EXTREST-0`:
  `0x1b268@0x8808d4740`, `0x272a8@0x8809d3120`, `0x272d0@0x8809e1cc0`,
  `0x27390@0x880884020`, `0x27580@0x8809e18a0` (slot deltas here are
  from GOT base; cluster slots are +`0x1d0000`). `GOT-CL-0` is the noise
  cluster (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[0x80f2d0de8, 0x8180d0de8)` does not cover `0x800000000..0x800000101`,
  so those values count as noise.
- Cluster set: 23 logged `GOT-CL` clusters (CL-0..CL-22), below the
  24-cluster log cap, and they cover all `ext` entries: CL-0 noise (144);
  CL-1..CL-19 hold 1010 entries (= `DUMP-COUNT`); CL-20
  (`0x880884020`, slot `0x1f7390`), CL-21 (`0x8808d4740`, slot `0x1eb268`)
  and CL-22 (`n=3`, `0x8809d3120..0x8809e1cc0`, span `0xeba0`, slots
  `0x1f72a8..0x1f72d0`) hold the 5 real external entries. The 144 + 1010 +
  5 = 1159 = `ext`.
- `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster (`GOT-CL-8`):
  `n=31|span=0x478e0|first=0x80e93ac90|firstSlotDelta=0x1d2980|
  last=0x80e982570`; slide `-0x2be88000` against run 42
  (`0x83a7c2c90..`). `LK-CL-0..5` list its entries. `GOT-CL-9` is one
  entry `0x80ea231e0` at slot `0x1d2990` (outside the 31-entry image,
  first + `0xe8550`; same slide; run 42 `0x83a8ab1e0`). Slots
  `0x1d2950`/`0x1d2970` read `0x80e94b220`/`0x80e949180` = first +
  `0x10590`/`0xe4f0` (same offsets as runs 37-42). The 31-entry image
  lies below the module-like window (`0x80e93ac90` < `0x80f2d0de8`), so it
  is external and in the dump. `sj`/`req`/`memcpy` at
  `0x3e38`/`0x46f8`/`0x4fd0` read 0.
- The 34-entry/`0x2c3a0` cluster (`GOT-CL-10`): `n=34|span=0x2c3a0|
  min=0x8239944f0|max=0x8239c0890|slotMinDelta=0x1d2b88|
  slotMaxDelta=0x1d2bc0`, slide `-0xd4dc000` against run 42
  (`0x830e704f0..`). It is not `GOT-BEST` because the 31-entry cluster is
  present.
- The 142-entry/`0x64c90` cluster (`GOT-CL-18`): `n=142|span=0x64c90|
  min=0x8350883b0|max=0x8350ed040|slotMinDelta=0x1d37d0|
  slotMaxDelta=0x1d2858`, slide `+0x5890000` against run 42
  (`0x82f7f83b0..`); `GOT-LJ lj=0x1d2828@0x83509bd90` (offset `0x139e0`,
  same slide), so it counts in the dump, not in `moduleLike` or `ext`.
- Other clusters and their slides against run 42: `GOT-CL-1 n=10`
  (`0x80102fe70..0x801033810`, span `0x39a0`, slots `0x1d2a58..0x1d2a80`;
  `-0x36174000`) and `GOT-CL-2 n=5` (`0x80108a040..0x8010c26c0`, span
  `0x38680`, slots `0x1d2a88..0x1d2a50`; same slide) are back (run 42
  `0x8371a3e70..`/`0x8371fe040..`); `GOT-CL-3 n=9` (`0x801ed0d20..
  0x801ee0c90`, span `0xff70`, slots `0x1d28d0..0x1d27e0`;
  `-0x2425c000`); `GOT-CL-4 n=100` (`0x8081707b0..0x8081d2fa0`, span
  `0x627f0`, slots `0x1d17c0..0x1d3808`; `+0x5780000`); `GOT-CL-5 n=39`
  (`0x8082fcdb0..0x80834c5c0`, slots `0x1d3320..0x1d2350`; `+0x5780000`);
  `GOT-CL-6 n=2` (`0x80840b348..0x80840b350`, slots
  `0x1d1538`/`0x1d1530`; `+0x5780000`); `GOT-CL-7 n=83` (span `0x17900`,
  `0x8098fcef0..0x8099147f0`, slots `0x1d1850..0x1d32e0`;
  `-0x1a35c000`); `GOT-CL-11 n=9` (`0x8247d0b70..0x8247d3530`, span
  `0x29c0`, slots `0x1d2c10..0x1d2bf8`; `-0x15590000`); `GOT-CL-12 n=181`
  (span `0xdba60`, `0x824a97d20..0x824b73780`, slots
  `0x1d2cd8..0x1d25b0`; `+0x2c64000`); `GOT-CL-13 n=14` (span `0x1a80`,
  `0x82550d190..0x82550ec10`, slots `0x1d2328..0x1d3af8`; back, run 41
  `0x825121190..`, `+0x3ec000`, absent in run 42); `GOT-CL-14 n=101`
  (`0x82d030430..0x82d10f3b0`, span `0xdef80`, slots
  `0x1d13e0..0x1d1a00`; `-0x6ed8000`); `GOT-CL-15 n=51`
  (`0x82d154c10..0x82d1a4ce0`, span `0x500d0`, slots
  `0x1d1b40..0x1d1a20`; `-0x6ed8000`); `GOT-CL-16 n=72`
  (`0x82d260670..0x82d291250`, span `0x30be0`, slots
  `0x1d3470..0x1d34b0`; `-0x6ed8000`); `GOT-CL-17 n=43`
  (`0x83395c0d0..0x83395f5c0`, span `0x34f0`, slots
  `0x1d26a0..0x1d28a0`; `+0x302d0000`); `GOT-CL-19 n=83` (span `0x74a30`,
  `0x83afdc7a0..0x83b0511d0`, slots `0x1d2490..0x1d1540`; `+0x1b624000`).

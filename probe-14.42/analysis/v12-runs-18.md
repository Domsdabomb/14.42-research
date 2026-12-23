# Probe v12 runs on 14.42 (run 42)

Detailed logs for probe v12, run 42. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, run 37 in `v12-runs-13.md`, run 38 in `v12-runs-14.md`,
run 39 in `v12-runs-15.md`, run 40 in `v12-runs-16.md`, run 41 in
`v12-runs-17.md`, run 43 in `v12-runs-19.md`; reference material and the
summary are in `elnino-crosscheck.md`.

## Run 42 (probe v12, twenty-ninth boot): twenty-ninth confirmation

- rid `f1442-my02vei4-erptyq`, `MEASURE-DONE vt=0x80d4c0de8|cycles=152/256|
  beacons=382`. Clean host log (fresh download (1); host regenerated
  `certs/localhost.pem`).
- VT `0x80d4c0de8`; CF `0x100027ae80`; table `0x100089d780` (new value);
  set `0x10001ec7f8`; face `0x1003172400` (new value); `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=116`; graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x100070d140|strings=400|hitIdx=15|cand=1` (2nd time, after
  run 32); `ACTIVE-FA5 0x10007d9a00` (3rd time, after runs 32/40).
- Bucket order (weak face, dead, live; 2nd time, after run 37): `CLIENT-0`
  is the weak face (`0x1000a49730` (new value), `vtable=0x80d58dbd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`); `CLIENT-1` is dead
  (`0x1000278f18`, `vtable=0x80d58da38`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-2` is the live client (`0x10001ec4c8`,
  `vtable=0x80d58d948`, `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007dde70:heap`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x80d58d948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde70`; `WRAPPER
  0x10007dde60` (backptr `0x10007dde70`, `backOk=1`) (repeats run 41);
  `FUNCTION-AP vt=0x80d48a6f0|delta=-0x366f8|libLike=1|
  realSelector=0x1000278f00|cycles=50`; `WRAPPER-IMPL 0x1000a147c0` (new
  value); `WRAPPER weakFace=0x1000a49730|clientAP=0x80d58dbd0|
  clientAPDelta=0xccde8|clientAPLibLike=1|backing=0x100027ae80|
  promise=0x10009f7c80|backingIsCf=1` (new value); `HANDOFF-BEGIN
  cf=0x100027ae80|vt=0x80d4c0de8`. `REAL-K` fields: `-0x0 0x80d48a6f0`,
  `-0x8 0x1000278f00`, `-0x10 0x0000000200000002` (9th time, after runs
  29/30/31/35/37/38/40/41; `0x0000001400000002` in runs
  24/25/27/28/32-34/36/39, `0x3f00000002` run 26), `-0x18 0x1000278f90`;
  `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x100089d780|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x80d482570|
  cycles=130`; `K1-VT-PRE addr=0x80d58d948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x80d482570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x801515e20|longjmpSlot=0x2a40|
  longjmp=0x801515e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x801515e20|buf=0x10003aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x80bdff68d|rbx=0x1003d0b2e8|
  rsp=0x7ef52e818|rbp=0x7ef52e870|r12=1|r13=0x80d4a4850|r14=0x1003d0b2f0|
  r15=0x7ef52e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x801515e70|buf=0x10003aa800|
  rip=0x80bdff68d|rsp=0x7ef52e818`, cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x100089d780|expect=0x100089d780|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x801515e20|ljAddr=0x801515e70|sjOk=1|rip=0x80bdff68d|
  rsp=0x7ef52e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-41:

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
  again (22nd time, after runs 14/16/17/18/20/22/24-29/33-41; 512 in runs
  15/19/21/23/30-32). Total cycles are `152` again (14th time, after runs
  14/15/17/22/23/25/27/29/36/37/38/40/41; 149 in runs 28/39, 146 in runs
  21/26/30/33/34, 140 in runs 19/20/24/32, 143 in runs 16/31/35, 158 run
  18). Every stage is the same as in runs 40/41: `K1-LOCATE` 116,
  `K1-WIRE` 127, `K1-VT-PRE` 127, `K1-VT` 130, callable table 136,
  `K1-CTRL` 119, `K1-SYNC-1` 130, steps 133/136/139/139/142/145, restore
  152.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-41.
  `rbx=0x1003d0b2e8` and `rsp=0x7ef52e818` change per boot (run 41:
  `0x1003d1b2c8`/`0x7ef28a818`).
- ASLR slides against run 41: module `-0x2cc08000` (VT, candTable, rip),
  libc `-0x21c28000` (setjmp `0x82313de20` -> `0x801515e20`, longjmp
  `0x82313de70` -> `0x801515e70`). Against run 14: module `-0x12e48000`,
  libc `-0x2b618000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x806320000`; libc base hyp
  `0x8014b8000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100027ae80` again (20th time: runs
  14-17/19-21/23-28/32/34-36/40-42; `0x100037ee80` in runs
  22/29-31/33/37-39; `0x1000279740` run 18); `table` `0x100089d780` is new
  (run 41 `0x10008a4510`); `face` `0x1003172400` is new (run 41
  `0x100316d680`); `K1-LOCATE` cycles 116; `backing` `0x10003a8000` (as
  runs 40/41); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x100070d140` repeats run 32 (run 41 `0x1000715140`); `ACTIVE-FA5
  0x10007d9a00` repeats runs 32/40 (run 41 `0x10002f1b00`). The live
  client is `CLIENT-2` (12th time, after runs
  18/22/24/25/29/33/34/36/37/40/41); the bucket order is weak face, dead,
  live (2nd time, after run 37; runs 22/29/34/36/40/41 were dead, weak
  face, live; `OBSERVER 0x1000278f90`). `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007dde70` and
  `WRAPPER 0x10007dde60` repeat run 41; `weakFace 0x1000a49730` and
  `WRAPPER-IMPL 0x1000a147c0` are new; `promise 0x10009f7c80` is new (run
  41 `0x10009ffc80`, run 40 `0x10009f7c40`, run 37 `0x10009e7c80`).
- Dump size: `MEASURE-GOT-DUMP-COUNT 1221` (1221 + 144 noise + 4 real =
  1369 = `ext`; run 41 1145, run 40 1071, run 39 1226, run 38 820),
  `MEASURE-GOT-PAIR50-COUNT 51` (ties run 34; run 41 49, run 40 45),
  `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=83873|ext=1369|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34-36/38-41; 109261 in runs
  30/32/33, 109252 in runs 26/37); `moduleLike` 83873 is new (run 39
  83868, run 40 84023, run 41 83949); `moduleLike + ext` is 85242 (as runs
  24/25/27/28/31/34-36/38-41; 85243 in runs 30/32/33, 85241 run 29, 85239
  run 26, 85238 run 37); `ext` is 1369 (new; run 41 1293, run 40 1219,
  run 39 1374, run 38 968, run 37 1237, run 36 1159).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs
  32/34-36/38-42; 0 in runs 30/31/33/37, 143 runs 18/29). `EXTREST-0`:
  `0x1b268@0x88062b980`, `0x272a8@0x88072ade0`, `0x272d0@0x880701d80`,
  `0x27390@0x8805dc020`. `GOT-CL-0` is the noise cluster
  (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x805ac0de8, 0x80e8c0de8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: 24 logged `GOT-CL` clusters (CL-0..CL-23). This is the
  first boot to reach the 24-cluster log limit in `got-scan-v6.js`
  (`i < 24`). CL-0 is noise (144); CL-1..CL-21 hold 1221 entries
  (= `DUMP-COUNT`); CL-22 (0x8805dc020, slot 0x1f7390) and CL-23
  (0x88062b980, slot 0x1eb268) are 2 of the 4 external entries; the
  logged clusters sum to 1367. The other 2 external entries
  (slots `0x1f72a8`/`0x1f72d0` = `0x880701d80`/`0x88072ade0`) are not
  logged: in value order they come after CL-23 with a gap `0xd6400` >
  `0x40000` (new cluster) and span `0x29060` (n=2), so they are CL-24
  beyond the log cap.
- `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster (`GOT-CL-20`):
  `n=31|span=0x478e0|first=0x83a7c2c90|firstSlotDelta=0x1d2980|
  last=0x83a80a570`; slide `+0xd854000` against run 40
  (`0x82cf6ec90..`); `LK-CL-0..5` list its entries. `GOT-CL-21` is one
  entry `0x83a8ab1e0` at slot `0x1d2990` (outside the 31-entry image,
  first + `0xe8550`; same slide; run 40 `0x82d0571e0`). Slots
  `0x1d2950`/`0x1d2970` read `0x83a7d3220`/`0x83a7d1180` = first +
  `0x10590`/`0xe4f0` (same offsets as runs 37-41). The 31-entry image
  lies above the module-like window, so it is external and in the dump.
  `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0.
- The 34-entry/`0x2c3a0` cluster (`GOT-CL-13`): `n=34|span=0x2c3a0|
  min=0x830e704f0|max=0x830e9c890|slotMinDelta=0x1d2b88|
  slotMaxDelta=0x1d2bc0`, slide `+0x27d30000` against run 41
  (`0x8091404f0..`) and `-0xc21c000` against run 40 (`0x83d08c4f0..`).
  It is not `GOT-BEST` this boot because the 31-entry cluster is present.
- The 142-entry/`0x64c90` cluster (`GOT-CL-12`): `n=142|span=0x64c90|
  min=0x82f7f83b0|max=0x82f85d040|slotMinDelta=0x1d37d0|
  slotMaxDelta=0x1d2858`, slide `-0xe90000` against run 41
  (`0x8306883b0..`); `GOT-LJ lj=0x1d2828@0x82f80bd90` (offset `0x139e0`,
  same slide), so it counts in the dump, not in `moduleLike` or `ext`.
- The libc clusters are in-dump: `GOT-CL-1 n=160` (span `0x8a6c0`,
  `0x8014b8490..0x801542b50`, slots `0x1d19b8..0x1d18a0`) and
  `GOT-CL-2 n=56` (span `0x4eb10`, `0x801589370..0x8015d7e80`, slots
  `0x1d3c10..0x1d16e0`), libc base hyp `0x8014b8000`; both slide
  `-0x21c28000` against run 41. `GOT-CL-3 n=9|span=0x38930|
  min=0x8016445f0|max=0x80167cf20|slotMinDelta=0x1d1368|
  slotMaxDelta=0x1d1410` is libc+`0x18c5f0..0x1c4f20`; it matches run
  37's 9-entry cluster (`GOT-CL-5 n=9`, `0x809e545f0..0x809e8cf20`,
  slide `-0x8810000` = libc slide). In run 41 these 9 entries were part
  of the 109-entry cluster.
- Other clusters: `GOT-CL-4 n=100` (`0x8029f07b0..0x802a52fa0`, span
  `0x627f0`, slots `0x1d17c0..0x1d3808`; matches run 37's `GOT-CL-10
  n=100` `0x8182107b0..0x818272fa0`, slide `-0x15820000`), `GOT-CL-5
  n=39` (`0x802b7cdb0..0x802bcc5c0`, slots `0x1d3320..0x1d2350`;
  `-0x208b8000`), `GOT-CL-6 n=2` (`0x802c8b348..0x802c8b350`, slots
  `0x1d1538`/`0x1d1530`; `-0x208b8000`), `GOT-CL-7 n=43`
  (`0x80368c0d0..0x80368f5c0`, slots `0x1d26a0..0x1d28a0`), `GOT-CL-8
  n=83` (span `0x74a30`, `0x81f9b87a0..0x81fa2d1d0`, slots
  `0x1d2490..0x1d1540`; `-0x9290000`), `GOT-CL-9 n=181` (span `0xdba60`,
  `0x821e33d20..0x821f0f780`, slots `0x1d2cd8..0x1d25b0`;
  `+0xac98000`), `GOT-CL-10 n=83` (span `0x17900`,
  `0x823c58ef0..0x823c707f0`, slots `0x1d1850..0x1d32e0`;
  `-0x8be8000`), `GOT-CL-11 n=9` (`0x82612cd20..0x82613cc90`, slots
  `0x1d28d0..0x1d27e0`; `+0x8524000`), `GOT-CL-14 n=101`
  (`0x833f08430..0x833fe73b0`, slots `0x1d13e0..0x1d1a00`;
  `+0x5b90000`), `GOT-CL-15 n=51` (`0x83402cc10..0x83407cce0`, slots
  `0x1d1b40..0x1d1a20`; `+0x5b90000`), `GOT-CL-16 n=72`
  (`0x834138670..0x834169250`, slots `0x1d3470..0x1d34b0`;
  `+0x5b90000`), `GOT-CL-17 n=10` (`0x8371a3e70..0x8371a7810`, slots
  `0x1d2a58..0x1d2a80`), `GOT-CL-18 n=5` (`0x8371fe040..0x8372366c0`,
  slots `0x1d2a88..0x1d2a50`), `GOT-CL-19 n=9` (`0x839d60b70..0x839d63530`,
  slots `0x1d2c10..0x1d2bf8`; `+0x32de4000`), `GOT-CL-22 n=1`
  (`0x8805dc020`) and `GOT-CL-23 n=1` (`0x88062b980`).

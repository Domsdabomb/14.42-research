# Probe v12 runs on 14.42 (run 38)

Detailed logs for probe v12, run 38. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, run 37 in `v12-runs-13.md`, runs 39+ in
`v12-runs-15.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 38 (probe v12, twenty-fifth boot): twenty-fifth confirmation

- rid `f1442-my004cie-e0cw7b`, `MEASURE-DONE vt=0x8114b0de8|cycles=152/256|
  beacons=296`. Clean host log (fresh download (4); host regenerated
  `certs/localhost.pem`).
- VT `0x8114b0de8`; CF `0x100037ee80`; table `0x10008a0510` (2nd time, after
  run 32); set `0x10001ec7f8`; face `0x1002e46580` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=116`; graph
  `0x10002aa000`; `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000711140|strings=400|hitIdx=15|cand=1` (2nd time, after
  run 23); `ACTIVE-FA5 0x10007dc400` (2nd time, after run 33).
- Bucket order (live, weak face, dead; 2nd time, after run 35):
  `CLIENT-0` is the live client (`0x10001ec4c8`, `vtable=0x81157d948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e80:heap`); `CLIENT-1` is
  the weak face (`0x1000a4d6e8` (new value), `vtable=0x81157dbd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`); `CLIENT-2` is dead
  (`0x100037cf18`, `vtable=0x81157da38`, `vtDelta=0xccc50`, `tableOk=0`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x81157d948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e1e80`; `WRAPPER
  0x10007e1e70` (backptr `0x10007e1e80`, `backOk=1`) (as runs 21/23/30);
  `FUNCTION-AP vt=0x81147a6f0|delta=-0x366f8|libLike=1|
  realSelector=0x100037cf00|cycles=50`; `WRAPPER-IMPL 0x1000a18840` (new
  value); `WRAPPER weakFace=0x1000a4d6e8|clientAP=0x81157dbd0|
  clientAPDelta=0xccde8|clientAPLibLike=1|backing=0x100037ee80|
  promise=0x10009fbc80|backingIsCf=1`; `HANDOFF-BEGIN
  cf=0x100037ee80|vt=0x8114b0de8`. `REAL-K` fields: `-0x0 0x81147a6f0`,
  `-0x8 0x100037cf00`, `-0x10 0x0000000200000002` (6th time, after runs
  29/30/31/35/37; `0x0000001400000002` in runs 24/25/27/28/32-34/36,
  `0x3f00000002` run 26), `-0x18 0x100037cf90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10008a0510|table=0x10002aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x811472570|
  cycles=130`; `K1-VT-PRE addr=0x81157d948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x811472570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x81915de20|longjmpSlot=0x2a40|
  longjmp=0x81915de70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x81915de20|buf=0x10002aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x80fdef68d|rbx=0x1003c873f8|
  rsp=0x7efe36818|rbp=0x7efe36870|r12=1|r13=0x811494850|r14=0x1003c87400|
  r15=0x7efe36888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x81915de70`, same saved rip/rsp,
  cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10008a0510|expect=0x10008a0510|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x81915de20|ljAddr=0x81915de70|sjOk=1|rip=0x80fdef68d|
  rsp=0x7efe36818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-37:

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
  again (18th time, after runs 14/16/17/18/20/22/24-29/33-37; 512 in
  runs 15/19/21/23/30-32). Total cycles are `152` again (11th time, after
  runs 14/15/17/22/23/25/27/29/36/37; 146 in runs 21/26/30/33/34, 140 in
  runs 19/20/24/32, 143 in runs 16/31/35, 158 run 18, 149 run 28). The
  split matches runs 27/36/37 (`K1-CTRL` 119, `K1-SYNC-1` 130, steps
  133/136/139/139/142/145, restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-37.
  `rbx=0x1003c873f8` and `rsp=0x7efe36818` change per boot (run 37:
  `0x1003dc32c0`/`0x7ef1e6818`).
- ASLR slides against run 37: module `+0xcf48000` (VT, candTable, rip),
  libc `+0xf438000` (setjmp `0x809d25e20` -> `0x81915de20`, longjmp
  `0x809d25e70` -> `0x81915de70`). Against run 14: module `-0xee58000`,
  libc `-0x139d0000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x80a310000`; libc base hyp
  `0x819100000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100037ee80` again (7th time: runs 22/29-31/33/37/38;
  `0x100027ae80` in runs 14-17/19-21/23-28/32/34-36; `0x1000279740` run
  18); `table` `0x10008a0510` (2nd time, after run 32); `face`
  `0x1002e46580` (new; run 37 `0x1003162580`); `K1-LOCATE` cycles 116 (as
  runs 36/37; run 35 107, run 34 110, run 32 104); `backing` `0x10002a8000`
  (7th time, after runs 22/29-31/33/37; `0x10003a8000` most runs);
  graph/`W`/`BUF`/`ARG` keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900`
  offsets. `MEASURE-FA 0x1000711140` repeats run 23; `ACTIVE-FA5
  0x10007dc400` repeats run 33. The live client is `CLIENT-0` (5th time,
  after runs 19/23/31/35); the bucket order is live, weak face, dead (2nd
  time, after run 35; `OBSERVER 0x100037cf90`). `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007e1e80` and `WRAPPER
  0x10007e1e70` repeat runs 21/23/30; `WRAPPER-IMPL 0x1000a18840` and
  `weakFace 0x1000a4d6e8` are new; `promise 0x10009fbc80` repeats runs
  32/33.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 820` (820 + 144 noise +
  4 real = 968 = `ext`; new low; run 37 1235, run 36 1011, run 35 1094),
  `MEASURE-GOT-PAIR50-COUNT 39` (run 37 52, run 36 36, run 35 46),
  `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=84274|ext=968|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34-36; 109261 in runs 30/32/33,
  109252 in runs 26/37); `moduleLike` 84274 is a new high (run 37 84001,
  run 36 84083, run 24 84269); `moduleLike + ext` is 85242 (as runs
  24/25/27/28/31/34-36; 85243 in runs 30/32/33, 85241 run 29, 85239 run
  26, 85238 run 37); `ext` is 968 (new low; 982 run 30, 973 run 24, 1159
  run 36, 1237 run 37).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs 32/34-36;
  0 in runs 30/31/33/37, 143 runs 18/29). `EXTREST-0`:
  `0x1b268@0x880dfd020`, `0x272a8@0x880ecefe0`, `0x272d0@0x880ed04a0`,
  `0x27390@0x880da8020` (`GOT-CL-20` slot `0x1eb268`, `GOT-CL-21` n=2 slots
  `0x1f72a8`/`0x1f72d0`, `GOT-CL-19` slot `0x1f7390`). `GOT-CL-0` is the
  noise cluster (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x809ab0de8, 0x8128b0de8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: 22 logged `GOT-CL` clusters (CL-0..CL-21) sum to 968 = `ext`
  (CL-0 noise 144; `CL-19`/`CL-20` n=1 and `CL-21` n=2 are the 4 external
  entries; the other 18 clusters, 820 entries, are the dump).
  `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x81b656c90|firstSlotDelta=0x1d2980|
  last=0x81b69e570`; `GOT-CL-13`, slots `0x1d2980..0x1d29b0`; `LK-CL-0..5`
  list all 31 entries), slide `+0xf464000` against run 37
  (`0x80c1f2c90..`), distinct from module (`+0xcf48000`), libc
  (`+0xf438000`) and 34-entry (`+0x28494000`) slides. `GOT-CL-14` is one
  entry `0x81b73f1e0` at slot `0x1d2990` (outside the 31-entry image, first
  + `0xe8550`; run 37 had `0x80c2db1e0` there). Slots
  `0x1d2950`/`0x1d2970` read `0x81b667220`/`0x81b665180` = first +
  `0x10590`/`0xe4f0` (same offsets as run 37); the 14.20 errno/strerror
  guesses stay 31-entry-image pointers, not libc. The 34-entry cluster is
  external again: `GOT-CL-17 n=34|span=0x2c3a0|min=0x8331d04f0|
  max=0x8331fc890|slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`, slide
  `+0x28494000` against run 37 (`0x80ad3c4f0..`), distinct from the module
  (`+0xcf48000`), libc (`+0xf438000`) and 31-entry (`+0xf464000`) slides.
  `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0. The
  142-entry/`0x64c90` cluster is not in the logged cluster set this boot:
  `GOT-LJ lj=0x1d2828@0x80ddf3d90` lies inside the module-like window
  `[0x809ab0de8, 0x8128b0de8)`, so it counts in `moduleLike`, not `ext`
  (run 37 lj `0x825aa7d90`, slide `-0x17cb4000`). The libc clusters are
  in-dump: `GOT-CL-7 n=160` (span `0x8a6c0`,
  `0x819100490..0x81918ab50`) and `GOT-CL-8 n=56` (span `0x4eb10`,
  `0x8191d1370..0x81921fe80`), libc base hyp `0x819100000`; both slide
  `+0xf438000` against run 37. Other clusters: `GOT-CL-1 n=9`
  (`0x802bb8d20..0x802bc8c90`), `GOT-CL-2 n=10`
  (`0x81350be70..0x81350f810`), `GOT-CL-3 n=5`
  (`0x813566040..0x81359e6c0`), `GOT-CL-4 n=100`
  (`0x815e387b0..0x815e9afa0`), `GOT-CL-5 n=39`
  (`0x815fc4db0..0x8160145c0`), `GOT-CL-6 n=2`
  (`0x8160d3348..0x8160d3350`), `GOT-CL-9 n=9`
  (`0x81928c5f0..0x8192c4f20`), `GOT-CL-10 n=101`
  (`0x819354430..0x8194333b0`), `GOT-CL-11 n=51`
  (`0x819478c10..0x8194c8ce0`), `GOT-CL-12 n=72`
  (`0x819584670..0x8195b5250`), `GOT-CL-15 n=43`
  (`0x82ecb80d0..0x82ecbb5c0`), `GOT-CL-16 n=83`
  (`0x8320a8ef0..0x8320c07f0`), `GOT-CL-18 n=14`
  (`0x83692d190..0x83692ec10`), `GOT-CL-19 n=1` (`0x880da8020`),
  `GOT-CL-20 n=1` (`0x880dfd020`), and `GOT-CL-21 n=2`
  (`0x880ecefe0..0x880ed04a0`).

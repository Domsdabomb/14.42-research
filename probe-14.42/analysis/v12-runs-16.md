# Probe v12 runs on 14.42 (run 40)

Detailed logs for probe v12, run 40. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, run 37 in `v12-runs-13.md`, run 38 in `v12-runs-14.md`,
run 39 in `v12-runs-15.md`, run 41 in `v12-runs-17.md`; reference
material and the summary are in `elnino-crosscheck.md`.

## Run 40 (probe v12, twenty-seventh boot): twenty-seventh confirmation

- rid `f1442-my01awq1-4wlxo8`, `MEASURE-DONE vt=0x836684de8|cycles=152/256|
  beacons=348`. Clean host log (fresh download (25); host regenerated
  `certs/localhost.pem`).
- VT `0x836684de8`; CF `0x100027ae80`; table `0x100089c4c0` (new value);
  set `0x10001ec7f8`; face `0x1002f8c540` (new value); `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=116`; graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x100070ce68|strings=400|hitIdx=15|cand=1` (new value);
  `ACTIVE-FA5 0x10007d9a00` (2nd time, after run 32).
- Bucket order (dead, weak face, live; as runs 22/29/34/36): `CLIENT-0` is
  dead (`0x1000278f18`, `vtable=0x836751a38`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-1` is the weak face (`0x1000ab5808` (new value),
  `vtable=0x836751bd0`, `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`);
  `CLIENT-2` is the live client (`0x10001ec4c8`, `vtable=0x836751948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007dde80:heap`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x836751948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde80`; `WRAPPER
  0x10007dde70` (backptr `0x10007dde80`, `backOk=1`) (as run 35);
  `FUNCTION-AP vt=0x83664e6f0|delta=-0x366f8|libLike=1|
  realSelector=0x1000278f00|cycles=50`; `WRAPPER-IMPL 0x1000a187a0` (new
  value); `WRAPPER weakFace=0x1000ab5808|clientAP=0x836751bd0|
  clientAPDelta=0xccde8|clientAPLibLike=1|backing=0x100027ae80|
  promise=0x10009f7c40|backingIsCf=1`; `HANDOFF-BEGIN
  cf=0x100027ae80|vt=0x836684de8`. `REAL-K` fields: `-0x0 0x83664e6f0`,
  `-0x8 0x1000278f00`, `-0x10 0x0000000200000002` (7th time, after runs
  29/30/31/35/37/38; `0x0000001400000002` in runs 24/25/27/28/32-34/36/39,
  `0x3f00000002` run 26), `-0x18 0x1000278f90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x100089c4c0|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x836646570|
  cycles=130`; `K1-VT-PRE addr=0x836751948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x836646570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x82cdf9e20|longjmpSlot=0x2a40|
  longjmp=0x82cdf9e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x82cdf9e20|buf=0x10003aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x834fc368d|rbx=0x1003d4f318|
  rsp=0x7efc22818|rbp=0x7efc22870|r12=1|r13=0x836668850|r14=0x1003d4f320|
  r15=0x7efc22888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x82cdf9e70|buf=0x10003aa800|
  rip=0x834fc368d|rsp=0x7efc22818`, cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x100089c4c0|expect=0x100089c4c0|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x82cdf9e20|ljAddr=0x82cdf9e70|sjOk=1|rip=0x834fc368d|
  rsp=0x7efc22818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-39:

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
  again (20th time, after runs 14/16/17/18/20/22/24-29/33-39; 512 in
  runs 15/19/21/23/30-32). Total cycles are `152` again (12th time, after
  runs 14/15/17/22/23/25/27/29/36/37/38; 149 in runs 28/39, 146 in runs
  21/26/30/33/34, 140 in runs 19/20/24/32, 143 in runs 16/31/35, 158 run
  18). Every stage is 3 cycles higher than in run 39: `K1-LOCATE` 116 (vs
  113), `K1-WIRE` 127 (vs 124), `K1-VT-PRE` 127 (vs 124), `K1-VT` 130 (vs
  127), callable table 136 (vs 133), `K1-CTRL` 119 (vs 116), `K1-SYNC-1`
  130 (vs 127), steps 133/136/139/139/142/145 (vs 130/133/136/136/139/142),
  restore 152 (vs 149). The split matches runs 27/36/37/38.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-39.
  `rbx=0x1003d4f318` and `rsp=0x7efc22818` change per boot (run 39:
  `0x1003d83080`/`0x7ef99e818`).
- ASLR slides against run 39: module `-0x8600000` (VT, candTable, rip),
  libc `+0x8350000` (setjmp `0x824aa9e20` -> `0x82cdf9e20`, longjmp
  `0x824aa9e70` -> `0x82cdf9e70`). Against run 14: module `+0x1637c000`,
  libc `+0x2cc000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x82f4e4000`; libc base hyp
  `0x82cd9c000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100027ae80` again (18th time: runs
  14-17/19-21/23-28/32/34-36/40; `0x100037ee80` in runs 22/29-31/33/37-39;
  `0x1000279740` run 18); `table` `0x100089c4c0` (new; run 39
  `0x10008a1690`); `face` `0x1002f8c540` (new; run 39 `0x1003166580`);
  `K1-LOCATE` cycles 116 (run 39 113); `backing` `0x10003a8000` (run 39
  `0x10002a8000`); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x100070ce68` is new (run 39 `0x1000711140`); `ACTIVE-FA5 0x10007d9a00`
  repeats run 32. The live client is `CLIENT-2` (10th time, after runs
  18/22/24/25/29/33/34/36/37); the bucket order is dead, weak face, live
  (as runs 22/29/34/36; `OBSERVER 0x1000278f90`). `CLIENT-PICK` still
  gives `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007dde80` and
  `WRAPPER 0x10007dde70` repeat run 35; `weakFace 0x1000ab5808` (run 35
  `0x1000ab9808`), `WRAPPER-IMPL 0x1000a187a0` and `promise 0x10009f7c40`
  (run 39 `0x10009fbc80`) are new.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1071`
  (1071 + 144 noise + 4 real = 1219 = `ext`; run 39 1226, run 38 820),
  `MEASURE-GOT-PAIR50-COUNT 45` (ties run 22; run 39 52),
  `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=84023|ext=1219|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34-36/38/39; 109261 in runs
  30/32/33, 109252 in runs 26/37); `moduleLike` 84023 is new (run 38
  84274, run 39 83868); `moduleLike + ext` is 85242 (as runs
  24/25/27/28/31/34-36/38/39; 85243 in runs 30/32/33, 85241 run 29, 85239
  run 26, 85238 run 37); `ext` is 1219 (new; run 39 1374, run 38 968, run
  37 1237, run 36 1159).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs
  32/34-36/38/39; 0 in runs 30/31/33/37, 143 runs 18/29). `EXTREST-0`:
  `0x1b268@0x880ba8740`, `0x272a8@0x880cee4c0`, `0x272d0@0x880c7dd40`,
  `0x27390@0x880b58020` (`GOT-CL-18` slot `0x1eb268`, `GOT-CL-20` slot
  `0x1f72a8`, `GOT-CL-19` slot `0x1f72d0`, `GOT-CL-17` slot `0x1f7390`;
  all four are logged this boot). `GOT-CL-0` is the noise cluster
  (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x82ec84de8, 0x837a84de8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: 21 logged `GOT-CL` clusters (CL-0..CL-20) sum to 1219 =
  `ext`: CL-0 is noise (144), CL-17..CL-20 are the 4 external entries,
  and the other 16 clusters hold 1071 entries (= `DUMP-COUNT`). The
  2-entry (`0x1d1538`/`0x1d1530`) and 14-entry clusters are not in the
  logged set this boot.
  `MEASURE-GOT-BEST` is the 34-entry/`0x2c3a0` cluster
  (`n=34|span=0x2c3a0|first=0x83d08c4f0|firstSlotDelta=0x1d2b88|
  last=0x83d0b8890`; `GOT-CL-16`; `LK-CL-0..5` list all 34 entries), slide
  `+0x2a078000` against run 39 (`0x8130144f0..`) and `+0x32350000` against
  run 37 (`0x80ad3c4f0..`), distinct from module (`-0x8600000`), libc
  (`+0x8350000`), 31-entry (`-0x1740000`), 142-entry (`+0x30124000`) and
  181-entry (`+0x1e7cc000`) slides.
- The 31-entry/`0x478e0` cluster has no `GOT-CL` line of its own: it is
  merged with the 9-entry cluster in `GOT-CL-11 n=40|span=0x8df80|
  min=0x82cf285f0|max=0x82cfb6570|slotMinDelta=0x1d1368|slotMaxDelta=0x1d29b0`.
  The 9-entry part (first `0x82cf285f0`, slot `0x1d1368`) slides
  `+0x8350000` as libc; the 31-entry part is `0x82cf6ec90..0x82cfb6570`
  (slots `0x1d2980..0x1d29b0`; `GOT-DUMP-119`), slide `-0x1740000`
  against run 39 (`0x82e6aec90..`) and `+0x20d7c000` against run 37
  (`0x80c1f2c90..`), distinct from module, libc and 34-entry. `GOT-CL-12`
  is one entry `0x82d0571e0` at slot `0x1d2990` (outside the 31-entry
  image, first + `0xe8550`; run 39 `0x82e7971e0`). Slots
  `0x1d2950`/`0x1d2970` read `0x82cf7f220`/`0x82cf7d180` = first +
  `0x10590`/`0xe4f0` (same offsets as runs 37-39); the 14.20
  errno/strerror guesses stay 31-entry-image pointers, not libc.
  `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0.
- The 142-entry/`0x64c90` cluster is in-dump: `GOT-CL-14 n=142|span=0x64c90|
  min=0x83b0ec3b0|max=0x83b151040|slotMinDelta=0x1d37d0|
  slotMaxDelta=0x1d2858`, slide `+0x30124000` against run 39
  (`0x80afc83b0..`); `GOT-LJ lj=0x1d2828@0x83b0ffd90` (offset `0x139e0`,
  same slide), so it counts in the dump, not in `moduleLike` or `ext`.
  The libc clusters are in-dump: `GOT-CL-9 n=160` (span `0x8a6c0`,
  `0x82cd9c490..0x82ce26b50`, slots `0x1d19b8..0x1d18a0`) and
  `GOT-CL-10 n=56` (span `0x4eb10`, `0x82ce6d370..0x82cebbe80`, slots
  `0x1d3c10..0x1d16e0`), libc base hyp `0x82cd9c000`; both slide
  `+0x8350000` against run 39. Other clusters: `GOT-CL-1 n=83`
  (span `0x74a30`, `0x801de87a0..0x801e5d1d0`, slots
  `0x1d2490..0x1d1540`; slide `-0x31154000`), `GOT-CL-2 n=83`
  (span `0x17900`, `0x803ba8ef0..0x803bc07f0`, slots `0x1d1850..0x1d32e0`;
  slide `-0x23e64000`), `GOT-CL-3 n=9` (`0x807020d20..0x807030c90`, slots
  `0x1d28d0..0x1d27e0`; slide `-0x14770000`), `GOT-CL-4 n=101`
  (`0x8265b0430..0x82668f3b0`, slots `0x1d13e0..0x1d1a00`; slide
  `+0xdf38000`), `GOT-CL-5 n=51` (`0x8266d4c10..0x826724ce0`, slots
  `0x1d1b40..0x1d1a20`; `+0xdf38000`), `GOT-CL-6 n=72`
  (`0x8267e0670..0x826811250`, slots `0x1d3470..0x1d34b0`; `+0xdf38000`),
  `GOT-CL-7 n=10` (`0x8288abe70..0x8288af810`, slots `0x1d2a58..0x1d2a80`;
  `+0x25200000`), `GOT-CL-8 n=5` (`0x828906040..0x82893e6c0`, slots
  `0x1d2a88..0x1d2a50`; `+0x25200000`), `GOT-CL-13 n=43`
  (`0x82ea080d0..0x82ea0b5c0`, slots `0x1d26a0..0x1d28a0`;
  `-0x114c0000`), `GOT-CL-15 n=181` (span `0xdba60`,
  `0x83c22bd20..0x83c307780`, slots `0x1d2cd8..0x1d25b0`;
  `+0x1e7cc000`), `GOT-CL-17 n=1` (`0x880b58020`), `GOT-CL-18 n=1`
  (`0x880ba8740`), `GOT-CL-19 n=1` (`0x880c7dd40`) and `GOT-CL-20 n=1`
  (`0x880cee4c0`).

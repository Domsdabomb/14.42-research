# Probe v12 runs on 14.42 (run 39)

Detailed logs for probe v12, run 39. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, run 37 in `v12-runs-13.md`, run 38 in `v12-runs-14.md`,
runs 40+ in `v12-runs-16.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 39 (probe v12, twenty-sixth boot): twenty-sixth confirmation

- rid `f1442-my00ugno-cshdcw`, `MEASURE-DONE vt=0x83ec84de8|cycles=149/256|
  beacons=383`. Clean host log (fresh download (24); host regenerated
  `certs/localhost.pem`).
- VT `0x83ec84de8`; CF `0x100037ee80`; table `0x10008a1690` (new value);
  set `0x10001ec7f8`; face `0x1003166580` (new value); `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1|cycles=113`; graph
  `0x10002aa000`; `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000711140|strings=400|hitIdx=15|cand=1` (3rd time, after
  runs 23/38); `ACTIVE-FA5 0x10007dc400` (3rd time, after runs 33/38).
- Bucket order (live, weak face, dead; 3rd time, after runs 35/38):
  `CLIENT-0` is the live client (`0x10001ec4c8`, `vtable=0x83ed51948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e90:heap`); `CLIENT-1` is
  the weak face (`0x1000ab9928` (as run 33), `vtable=0x83ed51bd0`,
  `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`); `CLIENT-2` is dead
  (`0x100037cf18`, `vtable=0x83ed51a38`, `vtDelta=0xccc50`, `tableOk=0`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x83ed51948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `OBSERVER-WEAKPTR 0x10007e1e90`; `WRAPPER
  0x10007e1e80` (backptr `0x10007e1e90`, `backOk=1`) (as run 28);
  `FUNCTION-AP vt=0x83ec4e6f0|delta=-0x366f8|libLike=1|
  realSelector=0x100037cf00|cycles=50`; `WRAPPER-IMPL 0x1000a18830` (new
  value); `WRAPPER weakFace=0x1000ab9928|clientAP=0x83ed51bd0|
  clientAPDelta=0xccde8|clientAPLibLike=1|backing=0x100037ee80|
  promise=0x10009fbc80|backingIsCf=1`; `HANDOFF-BEGIN
  cf=0x100037ee80|vt=0x83ec84de8`. `REAL-K` fields: `-0x0 0x83ec4e6f0`,
  `-0x8 0x100037cf00`, `-0x10 0x0000001400000002` (9th time, after runs
  24/25/27/28/32-34/36; `0x0000000200000002` in runs 29/30/31/35/37/38,
  `0x3f00000002` run 26), `-0x18 0x100037cf90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|graphPtr=0x10002aa03c|
  origTable=0x10008a1690|table=0x10002aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=124`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10002aa400|BUF=0x10002aa800|ARG=0x10002aa900|candTable=0x83ec46570|
  cycles=127`; `K1-VT-PRE addr=0x83ed51948|cycles=124`;
  `K1-CALLABLE-TABLE table=0x83ec46570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=133`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x824aa9e20|longjmpSlot=0x2a40|
  longjmp=0x824aa9e70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=116`.
- Step 1: `K1-SYNC-1` (cycles=127), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=130).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`, cycles=133),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=136).
- Step 2: `K1-SYNC-2` (`sj=0x824aa9e20|buf=0x10002aa800`, cycles=136),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x83d5c368d|rbx=0x1003d83080|
  rsp=0x7ef99e818|rbp=0x7ef99e870|r12=1|r13=0x83ec68850|r14=0x1003d83088|
  r15=0x7ef99e888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x824aa9e70|buf=0x10002aa800|
  rip=0x83d5c368d|rsp=0x7ef99e818`, cycles=139), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=142).
- `MEASURE-K1-RESTORE table=0x10008a1690|expect=0x10008a1690|op=7|max=1024|
  ok=1` (cycles=149); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x824aa9e20|ljAddr=0x824aa9e70|sjOk=1|rip=0x83d5c368d|
  rsp=0x7ef99e818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=149`; `VERDICT
  MEASURE_OK cycles=149`.

Cross-boot check against runs 14-38:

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
  again (19th time, after runs 14/16/17/18/20/22/24-29/33-38; 512 in
  runs 15/19/21/23/30-32). Total cycles are `149` again (2nd time, after
  run 28; 152 in runs 14/15/17/22/23/25/27/29/36-38, 146 in runs
  21/26/30/33/34, 140 in runs 19/20/24/32, 143 in runs 16/31/35, 158 run
  18). Every stage is 3 cycles lower than in run 38: `K1-LOCATE` 113 (vs
  116; ties run 28), `K1-WIRE` 124 (vs 127), `K1-VT-PRE` 124 (vs 127),
  `K1-VT` 127 (vs 130), callable table 133 (vs 136), `K1-CTRL` 116 (vs
  119; new low), `K1-SYNC-1` 127 (vs 130), steps 130/133/136/136/139/142
  (vs 133/136/139/139/142/145), restore 149 (vs 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-38.
  `rbx=0x1003d83080` and `rsp=0x7ef99e818` change per boot (run 38:
  `0x1003c873f8`/`0x7efe36818`).
- ASLR slides against run 38: module `+0x2d7d4000` (VT, candTable, rip),
  libc `+0xb94c000` (setjmp `0x81915de20` -> `0x824aa9e20`, longjmp
  `0x81915de70` -> `0x824aa9e70`). Against run 14: module `+0x1e97c000`,
  libc `-0x8084000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x837ae4000`; libc base hyp
  `0x824a4c000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100037ee80` again (8th time: runs 22/29-31/33/37-39;
  `0x100027ae80` in runs 14-17/19-21/23-28/32/34-36; `0x1000279740` run
  18); `table` `0x10008a1690` (new; run 38 `0x10008a0510`); `face`
  `0x1003166580` (new; run 38 `0x1002e46580`); `K1-LOCATE` cycles 113
  (ties run 28; run 38 116); `backing` `0x10002a8000` (8th time, after
  runs 22/29-31/33/37-39; `0x10003a8000` most runs); graph/`W`/`BUF`/`ARG`
  keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets.
  `MEASURE-FA 0x1000711140` and `ACTIVE-FA5 0x10007dc400` repeat runs
  23/38 and 33/38. The live client is `CLIENT-0` (6th time, after runs
  19/23/31/35/38); the bucket order is live, weak face, dead (3rd time,
  after runs 35/38; `OBSERVER 0x100037cf90`). `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007e1e90` and `WRAPPER
  0x10007e1e80` repeat run 28; `weakFace 0x1000ab9928` repeats run 33;
  `WRAPPER-IMPL 0x1000a18830` is new (run 38 `0x1000a18840`); `promise
  0x10009fbc80` repeats runs 32/33/38.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1226`
  (1226 + 144 noise + 4 real = 1374 = `ext`;
  run 38 820, run 37 1235), `MEASURE-GOT-PAIR50-COUNT 52` (ties runs
  18/26/29/31-33/37; run 38 39), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=83868|ext=1374|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34-36/38; 109261 in runs
  30/32/33, 109252 in runs 26/37); `moduleLike` 83868 (run 27 83858, run
  29 83859, run 38 84274); `moduleLike + ext` is 85242 (as runs
  24/25/27/28/31/34-36/38; 85243 in runs 30/32/33, 85241 run 29, 85239
  run 26, 85238 run 37); `ext` is 1374 (run 29 1382, run 27 1381, run 38
  968, run 37 1237).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs 32/34-36/38;
  0 in runs 30/31/33/37, 143 runs 18/29). `EXTREST-0`:
  `0x1b268@0x8804f9080`, `0x272a8@0x8805cb000`, `0x272d0@0x8805cc520`,
  `0x27390@0x8804a4020` (`GOT-CL-23` slot `0x1eb268`, `GOT-CL-22` slot
  `0x1f7390`; the two middle entries have no `GOT-CL` line). `GOT-CL-0` is
  the noise cluster (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x837284de8, 0x840084de8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: 24 logged `GOT-CL` clusters (CL-0..CL-23) sum to 1372 of
  `ext` 1374: CL-0 is noise (144), CL-22/CL-23 are 2 of the 4 external
  entries, the 21 in-dump clusters hold 1226 entries (= `DUMP-COUNT`), and
  the other 2 external entries (`0x272a8`/`0x272d0`) are unlogged.
  `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x82e6aec90|firstSlotDelta=0x1d2980|
  last=0x82e6f6570`; `GOT-CL-18`, slots `0x1d2980..0x1d29b0`; `LK-CL-0..5`
  list all 31 entries), slide `+0x13058000` against run 38
  (`0x81b656c90..`) and `+0x224bc000` against run 37 (`0x80c1f2c90..`),
  distinct from module (`+0x2d7d4000`), libc (`+0xb94c000`) and 34-entry
  (`-0x201bc000`) slides. `GOT-CL-19` is one entry `0x82e7971e0` at slot
  `0x1d2990` (outside the 31-entry image, first + `0xe8550`; run 38
  `0x81b73f1e0`). Slots `0x1d2950`/`0x1d2970` read
  `0x82e6bf220`/`0x82e6bd180` = first + `0x10590`/`0xe4f0` (same offsets
  as runs 37/38); the 14.20 errno/strerror guesses stay 31-entry-image
  pointers, not libc. The 34-entry cluster is external again: `GOT-CL-7
  n=34|span=0x2c3a0|min=0x8130144f0|max=0x813040890|slotMinDelta=0x1d2b88|
  slotMaxDelta=0x1d2bc0`, slide `-0x201bc000` against run 38 (`0x8331d04f0..`)
  and `+0x82d8000` against run 37 (`0x80ad3c4f0..`), distinct from the
  module, libc and 31-entry slides. `sj`/`req`/`memcpy` at
  `0x3e38`/`0x46f8`/`0x4fd0` read 0. The 142-entry/`0x64c90` cluster is
  back in-dump: `GOT-CL-6 n=142|span=0x64c90|min=0x80afc83b0|
  max=0x80b02d040|slotMinDelta=0x1d37d0|slotMaxDelta=0x1d2858`, slide
  `-0x1aacc000` against run 37 (`0x825a943b0..`); `GOT-LJ
  lj=0x1d2828@0x80afdbd90` (offset `0x139e0`, same slide), so it counts
  in the dump, not in `moduleLike` or `ext`. The libc clusters are in-dump:
  `GOT-CL-14 n=160` (span `0x8a6c0`, `0x824a4c490..0x824ad6b50`, slots
  `0x1d19b8..0x1d18a0`) and `GOT-CL-15 n=56` (span `0x4eb10`,
  `0x824b1d370..0x824b6be80`, slots `0x1d3c10..0x1d16e0`), libc base hyp
  `0x824a4c000`; both slide `+0xb94c000` against run 38. Other clusters:
  `GOT-CL-1 n=10` (`0x8036abe70..0x8036af810`), `GOT-CL-2 n=5`
  (`0x803706040..0x80373e6c0`), `GOT-CL-3 n=100`
  (`0x8054187b0..0x80547afa0`), `GOT-CL-4 n=39`
  (`0x8055a4db0..0x8055f45c0`), `GOT-CL-5 n=2`
  (`0x8056b3348..0x8056b3350`), `GOT-CL-8 n=14`
  (`0x816799190..0x81679ac10`), `GOT-CL-9 n=101`
  (`0x818678430..0x8187573b0`), `GOT-CL-10 n=51`
  (`0x81879cc10..0x8187ecce0`), `GOT-CL-11 n=72`
  (`0x8188a8670..0x8188d9250`), `GOT-CL-12 n=9`
  (`0x81b790d20..0x81b7a0c90`), `GOT-CL-13 n=181` (span `0xdba60`,
  `0x81da5fd20..0x81db3b780`, slots `0x1d2cd8..0x1d25b0`; slide
  `-0x10e7c000` against run 37), `GOT-CL-16 n=9`
  (`0x824bd85f0..0x824c10f20`), `GOT-CL-17 n=83` (span `0x17900`,
  `0x827a0cef0..0x827a247f0`, slots `0x1d1850..0x1d32e0`; slide
  `-0xd5f0000` against run 37), `GOT-CL-20 n=43`
  (`0x82fb540d0..0x82fb575c0`), `GOT-CL-21 n=83` (span `0x74a30`,
  `0x832f3c7a0..0x832fb11d0`, slots `0x1d2490..0x1d1540`; slide
  `+0x273e0000` against run 37), `GOT-CL-22 n=1` (`0x8804a4020`) and
  `GOT-CL-23 n=1` (`0x8804f9080`).

# Probe v12 runs on 14.42 (run 41)

Detailed logs for probe v12, run 41. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, run 35 in `v12-runs-11.md`, run 36 in
`v12-runs-12.md`, run 37 in `v12-runs-13.md`, run 38 in `v12-runs-14.md`,
run 39 in `v12-runs-15.md`, run 40 in `v12-runs-16.md`, run 42 in
`v12-runs-18.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 41 (probe v12, twenty-eighth boot): twenty-eighth confirmation

- rid `f1442-my028a4v-x8q0jy`, `MEASURE-DONE vt=0x83a0c8de8|cycles=152/256|
  beacons=362`. Clean host log (fresh download (1); host regenerated
  `certs/localhost.pem`).
- VT `0x83a0c8de8`; CF `0x100027ae80`; table `0x10008a4510` (2nd time,
  after run 34); set `0x10001ec7f8`; face `0x100316d680` (new value);
  `K1-LOCATE backing=0x10003a8000|vecSize=2|nonce=1|cycles=116`; graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000715140|strings=400|hitIdx=15|cand=1` (5th time, after
  runs 21/27/34/36); `ACTIVE-FA5 0x10002f1b00` (4th time, after runs
  27/34/36).
- Bucket order (dead, weak face, live; as runs 22/29/34/36/40): `CLIENT-0`
  is dead (`0x1000278f18`, `vtable=0x83a195a38`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-1` is the weak face (`0x1000abd928` (new value),
  `vtable=0x83a195bd0`, `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`);
  `CLIENT-2` is the live client (`0x10001ec4c8`, `vtable=0x83a195948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb940`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007dde70:heap`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x83a195948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde70`; `WRAPPER
  0x10007dde60` (backptr `0x10007dde70`, `backOk=1`) (new pair; run 40
  `0x10007dde80`/`0x10007dde70`; runs 32/34/36 `0x10007dde60`/
  `0x10007dde50`); `FUNCTION-AP vt=0x83a0926f0|delta=-0x366f8|libLike=1|
  realSelector=0x1000278f00|cycles=50`; `WRAPPER-IMPL 0x1000a1c830` (new
  value); `WRAPPER weakFace=0x1000abd928|clientAP=0x83a195bd0|
  clientAPDelta=0xccde8|clientAPLibLike=1|backing=0x100027ae80|
  promise=0x10009ffc80|backingIsCf=1` (promise 2nd time, after run 27);
  `HANDOFF-BEGIN cf=0x100027ae80|vt=0x83a0c8de8`. `REAL-K` fields:
  `-0x0 0x83a0926f0`, `-0x8 0x1000278f00`, `-0x10 0x0000000200000002`
  (8th time, after runs 29/30/31/35/37/38/40; `0x0000001400000002` in
  runs 24/25/27/28/32-34/36/39, `0x3f00000002` run 26),
  `-0x18 0x1000278f90`; `RELATIONS
  clientAP-fakeVt=0x288|clientAPDelta=0xccde8|fakeClientVtDelta=0xccb60|
  functionApDelta=-0x366f8|clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008a4510|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x83a08a570|
  cycles=130`; `K1-VT-PRE addr=0x83a195948|cycles=127`;
  `K1-CALLABLE-TABLE table=0x83a08a570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=136`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x82313de20|longjmpSlot=0x2a40|
  longjmp=0x82313de70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=119`.
- Step 1: `K1-SYNC-1` (cycles=130), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=136),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x82313de20|buf=0x10003aa800`, cycles=139),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x838a0768d|rbx=0x1003d1b2c8|
  rsp=0x7ef28a818|rbp=0x7ef28a870|r12=1|r13=0x83a0ac850|r14=0x1003d1b2d0|
  r15=0x7ef28a888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x82313de70|buf=0x10003aa800|
  rip=0x838a0768d|rsp=0x7ef28a818`, cycles=142), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10008a4510|expect=0x10008a4510|op=7|max=1024|
  ok=1` (cycles=152); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x82313de20|ljAddr=0x82313de70|sjOk=1|rip=0x838a0768d|
  rsp=0x7ef28a818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT
  MEASURE_OK cycles=152`.

Cross-boot check against runs 14-40:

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
  again (21st time, after runs 14/16/17/18/20/22/24-29/33-40; 512 in runs
  15/19/21/23/30-32). Total cycles are `152` again (13th time, after runs
  14/15/17/22/23/25/27/29/36/37/38/40; 149 in runs 28/39, 146 in runs
  21/26/30/33/34, 140 in runs 19/20/24/32, 143 in runs 16/31/35, 158 run
  18). Every stage is the same as in run 40: `K1-LOCATE` 116, `K1-WIRE`
  127, `K1-VT-PRE` 127, `K1-VT` 130, callable table 136, `K1-CTRL` 119,
  `K1-SYNC-1` 130, steps 133/136/139/139/142/145, restore 152. The split
  matches run 40.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-40.
  `rbx=0x1003d1b2c8` and `rsp=0x7ef28a818` change per boot (run 40:
  `0x1003d4f318`/`0x7efc22818`).
- ASLR slides against run 40: module `+0x3a44000` (VT, candTable, rip),
  libc `-0x9cbc000` (setjmp `0x82cdf9e20` -> `0x82313de20`, longjmp
  `0x82cdf9e70` -> `0x82313de70`). Against run 14: module `+0x19dc0000`,
  libc `-0x99f0000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x832f28000`; libc base hyp
  `0x8230e0000` (setjmp - `0x5de20`; 160-entry cluster base+`0x490` ..
  base+`0x8ab50`; 56-entry cluster base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100027ae80` again (19th time: runs
  14-17/19-21/23-28/32/34-36/40-41; `0x100037ee80` in runs
  22/29-31/33/37-39; `0x1000279740` run 18); `table` `0x10008a4510`
  repeats run 34 (run 40 `0x100089c4c0`); `face` `0x100316d680` is new
  (run 40 `0x1002f8c540`); `K1-LOCATE` cycles 116; `backing`
  `0x10003a8000` (as run 40); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x1000715140` repeats runs 21/27/34/36 (run 40 `0x100070ce68`);
  `ACTIVE-FA5 0x10002f1b00` repeats runs 27/34/36 (run 40 `0x10007d9a00`).
  The live client is `CLIENT-2` (11th time, after runs
  18/22/24/25/29/33/34/36/37/40); the bucket order is dead, weak face,
  live (as runs 22/29/34/36/40; `OBSERVER 0x1000278f90`). `CLIENT-PICK`
  still gives `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR 0x10007dde70`
  and `WRAPPER 0x10007dde60` are a new pair (run 40
  `0x10007dde80`/`0x10007dde70`; runs 32/34/36
  `0x10007dde60`/`0x10007dde50`); `weakFace 0x1000abd928` and
  `WRAPPER-IMPL 0x1000a1c830` are new; `promise 0x10009ffc80` repeats run 27.
- Dump size: `MEASURE-GOT-DUMP-COUNT 1145` (1145 + 144 noise + 4 real =
  1293 = `ext`; run 40 1071, run 39 1226, run 38 820),
  `MEASURE-GOT-PAIR50-COUNT 49` (ties run 16; run 40 45, run 39 52),
  `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=83949|ext=1293|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34-36/38-40; 109261 in runs
  30/32/33, 109252 in runs 26/37); `moduleLike` 83949 is new (run 39
  83868, run 40 84023); `moduleLike + ext` is 85242 (as runs
  24/25/27/28/31/34-36/38-40; 85243 in runs 30/32/33, 85241 run 29, 85239
  run 26, 85238 run 37); `ext` is 1293 (new; run 40 1219, run 39 1374,
  run 38 968, run 37 1237, run 36 1159).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs
  32/34-36/38-41; 0 in runs 30/31/33/37, 143 runs 18/29). `EXTREST-0`:
  `0x1b268@0x880270740`, `0x272a8@0x880369ea0`, `0x272d0@0x88036f4a0`,
  `0x27390@0x880220020` (`GOT-CL-18` slot `0x1eb268`, `GOT-CL-19` slots
  `0x1f72a8`/`0x1f72d0`, `GOT-CL-17` slot `0x1f7390`; all four are logged
  this boot). `GOT-CL-0` is the noise cluster
  (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x8330c8de8, 0x83b48cde8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: 20 logged `GOT-CL` clusters (CL-0..CL-19) sum to 1293 =
  `ext`: CL-0 is noise (144), CL-17..CL-19 are the 4 external entries,
  and the other 16 clusters hold 1145 entries (= `DUMP-COUNT`).
  `MEASURE-GOT-BEST` is the 34-entry/`0x2c3a0` cluster (`GOT-CL-2`):
  `n=34|span=0x2c3a0|first=0x8091404f0|firstSlotDelta=0x1d2b88|
  last=0x80916c890`; slide `-0x33f4c000` against run 40
  (`0x83d08c4f0..`), `-0x1bfc000` against run 37 (`0x80ad3c4f0..`),
  distinct from the module (`+0x3a44000`), libc (`-0x9cbc000`),
  142-entry (`-0xaa64000`), 181-entry (`-0x25090000`) and
  101/51/72-entry (`+0x7dc8000`) slides. The 31-entry cluster is not in
  the logged set this boot: the 14.20 errno/strerror slot guesses read
  `0x833417220`/`0x833415180` = 31-entry image first `0x833406c90` +
  `0x10590`/`0xe4f0` (same offsets as runs 37-40); that image lies
  inside the module-like window, so it fits the `moduleLike` count.
  `sj`/`req`/`memcpy` at `0x3e38`/`0x46f8`/`0x4fd0` read 0.
- The 142-entry/`0x64c90` cluster is in-dump: `GOT-CL-16 n=142|span=0x64c90|
  min=0x8306883b0|max=0x8306ed040|slotMinDelta=0x1d37d0|
  slotMaxDelta=0x1d2858`, slide `-0xaa64000` against run 40
  (`0x83b0ec3b0..`); `GOT-LJ lj=0x1d2828@0x83069bd90` (offset `0x139e0`,
  same slide), so it counts in the dump, not in `moduleLike` or `ext`.
  The libc clusters are in-dump: `GOT-CL-5 n=160` (span `0x8a6c0`,
  `0x8230e0490..0x82316ab50`, slots `0x1d19b8..0x1d18a0`) and
  `GOT-CL-6 n=56` (span `0x4eb10`, `0x8231b1370..0x8231ffe80`, slots
  `0x1d3c10..0x1d16e0`), libc base hyp `0x8230e0000`; both slide
  `-0x9cbc000` against run 40. `GOT-CL-7 n=109|span=0x9e9b0|
  min=0x82326c5f0|max=0x82330afa0|slotMinDelta=0x1d1368|
  slotMaxDelta=0x1d3808` is a new logged size; its first (slot `0x1d1368`)
  is run 40's merged 9-entry first `0x82cf285f0` plus the libc slide, and
  its values slide `-0x9cbc000` too. The 2-entry cluster (`GOT-CL-9 n=2`,
  `0x823543348..0x823543350`, slots `0x1d1538`/`0x1d1530`; run 39
  `0x8056b3348..0x8056b3350`) and 14-entry cluster (`GOT-CL-10 n=14`,
  `0x825121190..0x825122c10`, slots `0x1d2328..0x1d3af8`; run 39
  `0x816799190..0x81679ac10`) are back (run 40 had neither). Other
  clusters: `GOT-CL-1 n=9` (`0x806f7cb70..0x806f7f530`, slots
  `0x1d2c10..0x1d2bf8`; new), `GOT-CL-3 n=181` (span `0xdba60`,
  `0x81719bd20..0x817277780`, slots `0x1d2cd8..0x1d25b0`;
  `-0x25090000`), `GOT-CL-4 n=9` (`0x81dc08d20..0x81dc18c90`, slots
  `0x1d28d0..0x1d27e0`; `+0x16be8000`), `GOT-CL-8 n=39` (span `0x4f810`,
  `0x823434db0..0x8234845c0`, slots `0x1d3320..0x1d2350`),
  `GOT-CL-11 n=83` (`0x828c487a0..0x828cbd1d0`, slots
  `0x1d2490..0x1d1540`; `+0x26e60000`), `GOT-CL-12 n=83`
  (`0x82c840ef0..0x82c8587f0`, slots `0x1d1850..0x1d32e0`;
  `+0x28c98000`), `GOT-CL-13 n=101` (`0x82e378430..0x82e4573b0`, slots
  `0x1d13e0..0x1d1a00`; `+0x7dc8000`), `GOT-CL-14 n=51`
  (`0x82e49cc10..0x82e4ecce0`, slots `0x1d1b40..0x1d1a20`;
  `+0x7dc8000`), `GOT-CL-15 n=72` (`0x82e5a8670..0x82e5d9250`, slots
  `0x1d3470..0x1d34b0`; `+0x7dc8000`), `GOT-CL-17 n=1` (`0x880220020`),
  `GOT-CL-18 n=1` (`0x880270740`) and `GOT-CL-19 n=2`
  (`0x880369ea0..0x88036f4a0`).

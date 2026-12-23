# Probe v12 runs on 14.42 (run 35)

Detailed logs for probe v12, run 35. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`, runs 21-23 in
`v12-runs-3.md`, runs 24-25 in `v12-runs-4.md`, runs 26-27 in
`v12-runs-5.md`, runs 28-29 in `v12-runs-6.md`, runs 30-31 in
`v12-runs-7.md`, run 32 in `v12-runs-8.md`, run 33 in `v12-runs-9.md`,
run 34 in `v12-runs-10.md`, runs 36+ in `v12-runs-12.md`; reference
material and the summary are in `elnino-crosscheck.md`.

## Run 35 (probe v12, twenty-second boot): twenty-second confirmation

- rid `f1442-mxzxyd7d-bgmmzs`, `MEASURE-DONE vt=0x82ad38de8|cycles=143/256|
  beacons=354`. Clean host log (starts at `GET /index.html`; the host
  regenerated `certs/localhost.pem`, fresh download (22)).
- VT `0x82ad38de8`; CF `0x100027ae80`; table `0x10008a04c0` (new value);
  set `0x10001ec7f8`; face `0x1002850900` (new value); `K1-LOCATE
  backing=0x10003a8000|vecSize=2|nonce=1|cycles=107`; graph
  `0x10003aa000`; `W`/`BUF`/`ARG` `0x10003aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000710e68|strings=400|hitIdx=15|cand=1` (new value);
  `ACTIVE-FA5 0x10007d9900` (new value).
- Bucket order (live, weak face, dead): `CLIENT-0` is the live client
  (`0x10001ec4c8`, `vtable=0x82ae05948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb940`, `keys=1|size=8|ent=1|tableOk=1|
  first=0x10007dde80:heap`); `CLIENT-1` is the weak face (`0x1000ab9808`,
  `vtable=0x82ae05bd0`, `vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`);
  `CLIENT-2` is dead (`0x1000278f18`, `vtable=0x82ae05a38`,
  `vtDelta=0xccc50`, `tableOk=0`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x82ae05948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `OBSERVER-WEAKPTR 0x10007dde80`; `WRAPPER
  0x10007dde70` (backptr `0x10007dde80`, `backOk=1`); `FUNCTION-AP
  vt=0x82ad026f0|delta=-0x366f8|libLike=1|realSelector=0x1000278f00|
  cycles=50`; `WRAPPER-IMPL 0x1000a1c7b0` (new value); `WRAPPER
  weakFace=0x1000ab9808|clientAP=0x82ae05bd0|clientAPDelta=0xccde8|
  clientAPLibLike=1|backing=0x100027ae80|promise=0x10009fbc40|
  backingIsCf=1`; `HANDOFF-BEGIN cf=0x100027ae80|vt=0x82ad38de8`.
  `REAL-K` fields: `-0x0 0x82ad026f0`, `-0x8 0x1000278f00`, `-0x10
  0x0000000200000002` (4th time, after runs 29/30/31; `0x1400000002` in
  runs 24/25/27/28/32-34, `0x3f00000002` run 26), `-0x18 0x1000278f90`;
  `RELATIONS clientAP-fakeVt=0x288|clientAPDelta=0xccde8|
  fakeClientVtDelta=0xccb60|functionApDelta=-0x366f8|
  clientSlot4Delta=-0x31971c8|cycles=68`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|graphPtr=0x10003aa03c|
  origTable=0x10008a04c0|table=0x10003aa03c|op=7|max=1024|origOp=7|
  origMax=1024|wtest=0000003b,00000123|cycles=118`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  W=0x10003aa400|BUF=0x10003aa800|ARG=0x10003aa900|candTable=0x82acfa570|
  cycles=121`; `K1-VT-PRE addr=0x82ae05948|cycles=118`;
  `K1-CALLABLE-TABLE table=0x82acfa570|s0=-0x31971c8|s1=-0x30dbdf8|
  s2=-0x29a9078|expect2=-0x29a9078|shapeOk=1|cycles=127`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x811b3de20|longjmpSlot=0x2a40|
  longjmp=0x811b3de70|delta=0x50|lib=1|cycles=74`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok|cycles=110`.
- Step 1: `K1-SYNC-1` (cycles=121), `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=124).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`, cycles=127),
  `K1-POST-1B`, `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|
  gb0ok=1|g20ok=1|cfOp=2|cfMax=1024|err=ok` (cycles=130).
- Step 2: `K1-SYNC-2` (`sj=0x811b3de20|buf=0x10003aa800`, cycles=130),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x82967768d|rbx=0x100349aa20|
  rsp=0x7ef142818|rbp=0x7ef142870|r12=1|r13=0x82ad1c850|r14=0x100349aa28|
  r15=0x7ef142888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2`, then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x811b3de70`, same saved rip/rsp,
  cycles=133), `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=136).
- `MEASURE-K1-RESTORE table=0x10008a04c0|expect=0x10008a04c0|op=7|max=1024|
  ok=1` (cycles=143); `MEASURE-K1-RESULT cand=D|callOk=1|
  sjAddr=0x811b3de20|ljAddr=0x811b3de70|sjOk=1|rip=0x82967768d|
  rsp=0x7ef142818|cw=0x037f|mx=0x9fe1|ljTried=1|cycles=143`; `VERDICT
  MEASURE_OK cycles=143`.

Cross-boot check against runs 14-34:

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
  again (15th time, after runs 14/16/17/18/20/22/24-29/33/34; 512 in
  runs 15/19/21/23/30-32). Total cycles are `143` again (3rd time, after
  runs 16/31; 152 in runs 14/15/17/22/23/25/27/29, 140 in runs
  19/20/24/32, 158 run 18, 149 run 28, 146 in runs 21/26/30/33/34). The
  split matches runs 16/31 (`K1-CTRL` 110, `K1-SYNC-1` 121, steps
  124/127/130/130/133/136, restore 143).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-34.
  `rbx=0x100349aa20` and `rsp=0x7ef142818` change per boot (run 34:
  `0x1003e9ec68`/`0x7ef0fa818`).
- ASLR slides against run 34: module `+0x760c000` (VT, candTable, rip),
  libc `+0x3608000` (setjmp `0x80e535e20` -> `0x811b3de20`, longjmp
  `0x80e535e70` -> `0x811b3de70`). Against run 32: module `+0x127e0000`,
  libc `+0x72f9000`. Against run 14: module `+0xaa30000`, libc
  `-0x1af70000` (runs 14-15 share a VT). `MEASURE-GOT-BASE
  delta=0x1d0000|vtRvaHyp=0x71a0de8|gotRvaHyp=0x7370de8` is unchanged;
  base hyp `0x823b98000`; libc base hyp `0x811ae0000` (setjmp - `0x5de20`;
  160-entry cluster base+`0x490` .. base+`0x8ab50`; 56-entry cluster
  base+`0xd1370` .. base+`0x11fe80`).
- Heap: `CF` is `0x100027ae80` again (16th time: runs
  14-17/19-21/23-28/32/34/35; `0x100037ee80` in runs 22/29-31/33;
  `0x1000279740` run 18); `table` `0x10008a04c0` (new; run 34
  `0x10008a4510`); `face` `0x1002850900` (new; run 34 `0x1003175c80`);
  `K1-LOCATE` cycles 107 (as run 31; run 34 110, run 32 104); `backing`
  `0x10003a8000` (as most runs); graph/`W`/`BUF`/`ARG` keep the
  backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. `MEASURE-FA
  0x1000710e68` and `ACTIVE-FA5 0x10007d9900` are new values (run 34:
  `0x1000715140`/`0x10002f1b00`). The live client is `CLIENT-0` (4th
  time, after runs 19/23/31); the bucket order is live, weak face, dead
  (run 34: dead, weak face, live; `OBSERVER 0x1000278f90` as run 34).
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`. `OBSERVER-WEAKPTR
  0x10007dde80` and `WRAPPER 0x10007dde70` are new (run 34:
  `0x10007dde60`/`0x10007dde50`); `WRAPPER-IMPL 0x1000a1c7b0`, `weakFace
  0x1000ab9808` and `promise 0x10009fbc40` are new.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1094` (1094 + 4 real +
  144 noise = 1242 = `ext`), `MEASURE-GOT-PAIR50-COUNT 46` (run 34 51,
  run 33 52, run 32 52), `MEASURE-GOT-PAIR-COUNT 24`.
  `MEASURE-GOT-WIN nonzero=109260|moduleLike=84000|ext=1242|cycles=71`:
  `nonzero` 109260 (as runs 24/25/27-29/31/34); `moduleLike + ext` is
  85242 (as runs 24/25/27/28/31/34); `ext` is 1242 (new; 1360 run 32,
  1317 run 34, 1240 run 33, 1239 run 31, 982 run 30, 1382 run 29).
- Out-of-window entries: `MEASURE-GOT-EXTREST real=4|noise=144|
  noiseMin=0x0000000800000000|noiseMax=0x0000000800000101|
  noiseSlotMin=0xa8b0|noiseSlotMax=0x2a0a0` (noise=144, as runs 32/34; 0
  in runs 30/31/33, 143 runs 18/29). `EXTREST-0`: `0x1b268@0x8801fb980`,
  `0x272a8@0x8802e33a0`, `0x272d0@0x8802d4a60`, `0x27390@0x8801ac020`
  (`GOT-CL-21` slot `0x1eb268`, `GOT-CL-22` n=2 slots
  `0x1f72d0`/`0x1f72a8`, `GOT-CL-20` slot `0x1f7390`). `GOT-CL-0` is the
  noise cluster (`n=144|span=0x101|min=0x800000000|max=0x800000101|
  slotMinDelta=0x1f2388|slotMaxDelta=0x1f3858`). The module-like window
  `[VT-0x7a00000, VT+0x1400000)` = `[0x823338de8, 0x82c138de8)` does not
  cover `0x800000000..0x800000101`, so those values count as noise.
- Cluster set: `MEASURE-GOT-BEST` is the 31-entry/`0x478e0` cluster
  (`n=31|span=0x478e0|first=0x82fc86c90|firstSlotDelta=0x1d2980|
  last=0x82fcce570`; `GOT-CL-15`, slots `0x1d2980..0x1d29b0`; `LK-CL-0..5`
  list all 31 entries), slide `+0x1007c000` against the run 34 derived
  first `0x81fc0ac90`. Slots `0x1d2950`/`0x1d2970` read
  `0x82fc97220`/`0x82fc95180` = first + `0x10590`/`0xe4f0` (same offsets
  as run 34); the 14.20 errno/strerror guesses stay 31-entry-image
  pointers, not libc. The 34-entry cluster is external this boot too:
  `GOT-CL-19 n=34|span=0x2c3a0|min=0x83e22c4f0|max=0x83e258890|
  slotMinDelta=0x1d2b88|slotMaxDelta=0x1d2bc0`. `sj`/`req`/`memcpy` at
  `0x3e38`/`0x46f8`/`0x4fd0` read 0. The 142-entry cluster is `GOT-CL-17`
  (`n=142|span=0x64c90|min=0x830da43b0|max=0x830e09040`, slots
  `0x1d37d0..0x1d2858`), slide `+0x302a4000` against run 34
  (`0x800b003b0..`); `GOT-LJ lj=0x1d2828@0x830db7d90` (offset `0x139e0`,
  same slide). The libc clusters are external: `GOT-CL-7 n=160` (span
  `0x8a6c0`, `0x811ae0490..0x811b6ab50`) and `GOT-CL-8 n=56` (span
  `0x4eb10`, `0x811bb1370..0x811bffe80`), libc base hyp `0x811ae0000`.
  Other clusters: `GOT-CL-1 n=181` (`0x8008f3d20..0x8009cf780`),
  `GOT-CL-2 n=14` (`0x804e1d190..0x804e1ec10`), `GOT-CL-3 n=9`
  (`0x807b4cd20..0x807b5cc90`), `GOT-CL-4 n=101`
  (`0x80a75c430..0x80a83b3b0`), `GOT-CL-5 n=51`
  (`0x80a880c10..0x80a8d0ce0`), `GOT-CL-6 n=72`
  (`0x80a98c670..0x80a9bd250`), `GOT-CL-9 n=9`
  (`0x811c6c5f0..0x811ca4f20`), `GOT-CL-10 n=83`
  (`0x811f68ef0..0x811f807f0`), `GOT-CL-11 n=43`
  (`0x8137d80d0..0x8137db5c0`), `GOT-CL-12 n=83`
  (`0x817be87a0..0x817c5d1d0`), `GOT-CL-13 n=10`
  (`0x81929fe70..0x8192a3810`), `GOT-CL-14 n=5`
  (`0x8192fa040..0x8193326c0`), `GOT-CL-16 n=1` (`0x82fd6f1e0`),
  `GOT-CL-18 n=9` (`0x832cecb70..0x832cef530`), and `GOT-CL-20/21/22`
  (the `0x88...` band). The 22 non-noise clusters sum to 1098; with 144
  noise entries that is 1242 = `ext`.

# Probe v12 runs on 14.42 (run 19 on)

Detailed logs for probe v12, run 19 onward. Runs 14-18 are in
`v12-runs.md`; reference material and the summary are in
`elnino-crosscheck.md`.

## Run 19 (probe v12, sixth boot): sixth confirmation

- rid `f1442-mxznevsh-1rmay4`, `MEASURE-DONE cycles=140/256|beacons=336`.
- VT `0x8387a8de8`; CF `0x100027ae80`; table `0x10001cb620`; set
  `0x10001ec7f8`; face `0x1002e28e40`; `K1-LOCATE backing=0x10003a8000|
  vecSize=2|nonce=1`; graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`. `MEASURE-FA 0x100070cf38|strings=400|
  hitIdx=15|cand=1` (`hitIdx` is 15 again after 0 in run 18).
- Live client is `CLIENT-0` again: `0x10001ec4c8`, `vtable=0x838875948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`, `keys=1|size=8|ent=1|
  tableOk=1|first=0x10007e1e70:heap`. `CLIENT-1` is `0x1000278f18`
  (`vtDelta=0xccc50`, `tableOk=0`); `CLIENT-2` is `0x1000a310b8`
  (`vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`).
  `MEASURE-CLIENT-PICK` still picks `vtable=0x838875948|delta=0xccb60|
  tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `WRAPPER 0x10007e1e60` (backptr
  `0x10007e1e70`, `backOk=1`); `FUNCTION-AP vt=0x8387726f0|
  delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a1c9b0`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x8387a8de8`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|op=7|max=512|origOp=7|
  origMax=512|wtest=0000003b,00000123`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x83876a570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x814e31e20|longjmpSlot=0x2a40|
  longjmp=0x814e31e70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=512|opAfter=6|
  maxAfter=512|err=ok` (cycles=107).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=121).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=512|err=ok` (cycles=127).
- Step 2: `K1-SYNC-2` (`sj=0x814e31e20|buf=0x10003aa800`),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x8370e768d|rbx=0x1003da2718|
  rsp=0x7ef682818|rbp=0x7ef682870|r12=1|r13=0x83878c850|r14=0x1003da2720|
  r15=0x7ef682888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=127), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x814e31e70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=133).
- `MEASURE-K1-RESTORE table=0x10001cb620|expect=0x10001cb620|op=7|max=512|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x814e31e20|
  ljAddr=0x814e31e70|sjOk=1|rip=0x8370e768d|rsp=0x7ef682818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=140`; `VERDICT MEASURE_OK cycles=140`.

Cross-boot check against runs 14-18:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `512`
  here, as in run 15 (1024 in runs 14/16/17/18). Total cycles are `140`
  this boot, the lowest so far (143 in run 16, 152 in runs 14/15/17, 158
  in run 18); the step counts are 3 lower than run 16 (`K1-CTRL` 107,
  steps 121/127/133, restore 140).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-18.
- ASLR slides against run 18: module `+0x8040000` (VT, candTable, rip),
  libc `-0x6e48000` (setjmp `0x81bc79e20` -> `0x814e31e20`, longjmp
  `0x81bc79e70` -> `0x814e31e70`). Against run 14: module `+0x184a0000`,
  libc `-0x17cfc000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged.
- Heap: `CF` is `0x100027ae80` again (run 18 had `0x1000279740`); `table`
  `0x10001cb620`, `backing` `0x10003a8000`, graph/`W`/`BUF`/`ARG` keep
  the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live client
  is `CLIENT-0` (runs 17/18 had `CLIENT-1`/`CLIENT-2`); `CLIENT-PICK`
  still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1010` (the lowest so
  far; 1220 in run 18, 1054 in run 17, 1100 in run 16, 1027 in run 15),
  `MEASURE-GOT-PAIR50-COUNT 47` (52 run 18, 44 run 17, 49 run 16, 47 run
  15), `MEASURE-GOT-EXTREST real=4|noise=144` (real=3 run 18, 5 run 17,
  2 run 16, 4 run 15). `MEASURE-GOT-WIN nonzero=109260|moduleLike=84084|
  ext=1158`.

## Run 20 (probe v12, seventh boot): seventh confirmation

- rid `f1442-mxznz1tk-f7yc7b`, `MEASURE-DONE cycles=140/256|beacons=331`.
- VT `0x83cab4de8`; CF `0x100027ae80`; table `0x1000890290`; set
  `0x10001ec7f8`; face `0x1002f17d80`; `K1-LOCATE backing=0x10003a8000|
  vecSize=2|nonce=1`; graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`. `MEASURE-FA 0x1000705140|strings=400|
  hitIdx=15|cand=1`.
- Bucket order changes again: `CLIENT-0` is `0x1000a45730`
  (`vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`);
  `CLIENT-1` is the live client (`0x10001ec4c8`, `vtable=0x83cb81948`,
  `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`, `keys=1|size=8|ent=1|
  tableOk=1|first=0x10007e2560:heap`); `CLIENT-2` is dead (`0x1000278f18`,
  `vtDelta=0xccc50`, `tableOk=0`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x83cb81948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `WRAPPER 0x10007e2550` (backptr
  `0x10007e2560`, `backOk=1`); `FUNCTION-AP vt=0x83ca7e6f0|
  delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x10009a34c0`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x83cab4de8`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|origTable=0x1000890290|
  op=7|max=1024|origOp=7|origMax=1024|wtest=0000003b,00000123`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x83ca76570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x810cc9e20|longjmpSlot=0x2a40|
  longjmp=0x810cc9e70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=107).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=121).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=1024|err=ok` (cycles=127).
- Step 2: `K1-SYNC-2` (`sj=0x810cc9e20|buf=0x10003aa800`),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x83b3f368d|rbx=0x1003ede608|
  rsp=0x7ef4aa818|rbp=0x7ef4aa870|r12=1|r13=0x83ca98850|r14=0x1003ede610|
  r15=0x7ef4aa888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=127), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x810cc9e70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- `MEASURE-K1-RESTORE table=0x1000890290|expect=0x1000890290|op=7|max=1024|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x810cc9e20|
  ljAddr=0x810cc9e70|sjOk=1|rip=0x83b3f368d|rsp=0x7ef4aa818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=140`; `VERDICT MEASURE_OK cycles=140`.

Cross-boot check against runs 14-19:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18, 512 in runs 15/19). Total cycles are
  `140` again, as in run 19 (143 in run 16, 152 in runs 14/15/17, 158 in
  run 18); the step counts match run 19 (`K1-CTRL` 107, steps
  121/127/133, restore 140).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-19.
- ASLR slides against run 19: module `+0x430c000` (VT, candTable, rip),
  libc `-0x4168000` (setjmp `0x814e31e20` -> `0x810cc9e20`, longjmp
  `0x814e31e70` -> `0x810cc9e70`). Against run 14: module `+0x1c7ac000`,
  libc `-0x1be64000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged.
- Heap: `CF` is `0x100027ae80`; `table` `0x1000890290` (as run 15);
  `backing` `0x10003a8000`; graph/`W`/`BUF`/`ARG` keep the backing+
  `0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live client is
  `CLIENT-1` (run 19 had `CLIENT-0`); `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 997` (the lowest so far;
  1010 in run 19, 1220 in run 18), `MEASURE-GOT-PAIR50-COUNT 35` (the
  lowest so far; 47 in run 19, 52 in run 18), `MEASURE-GOT-EXTREST
  real=4|noise=144` (real=4 in run 19, 3 in run 18). `MEASURE-GOT-WIN
  nonzero=109260|moduleLike=84097|ext=1145`.

## Run 21 (probe v12, eighth boot): eighth confirmation

- rid `f1442-mxzobi7f-n7bwhx`, `MEASURE-DONE cycles=146/256|beacons=346`.
- VT `0x824ac4de8`; CF `0x100027ae80`; table `0x1000898290`; set
  `0x10001ec7f8`; face `0x1002fd0600`; `K1-LOCATE backing=0x10003a8000|
  vecSize=2|nonce=1`; graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`. `MEASURE-FA 0x1000715140|strings=400|
  hitIdx=15|cand=1`.
- Bucket order: `CLIENT-0` is dead (`0x1000278f18`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-1` is the live client (`0x10001ec4c8`,
  `vtable=0x824b91948`, `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e80:heap`); `CLIENT-2` is
  `0x1000a3d0b8` (`vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`;
  `WEAK-FACE`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x824b91948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `WRAPPER 0x10007e1e70` (backptr
  `0x10007e1e80`, `backOk=1`); `FUNCTION-AP vt=0x824a8e6f0|
  delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a288b0`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x824ac4de8`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|origTable=0x1000898290|
  op=7|max=512|origOp=7|origMax=512|wtest=0000003b,00000123`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x824a86570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x835f1de20|longjmpSlot=0x2a40|
  longjmp=0x835f1de70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=512|opAfter=6|
  maxAfter=512|err=ok` (cycles=113).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=127).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=512|err=ok` (cycles=133).
- Step 2: `K1-SYNC-2` (`sj=0x835f1de20|buf=0x10003aa800`),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x82340368d|rbx=0x1003d12ba8|
  rsp=0x7ef04a818|rbp=0x7ef04a870|r12=1|r13=0x824aa8850|r14=0x1003d12bb0|
  r15=0x7ef04a888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=133), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x835f1de70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=139).
- `MEASURE-K1-RESTORE table=0x1000898290|expect=0x1000898290|op=7|max=512|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x835f1de20|
  ljAddr=0x835f1de70|sjOk=1|rip=0x82340368d|rsp=0x7ef04a818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=146`; `VERDICT MEASURE_OK cycles=146`.

Cross-boot check against runs 14-20:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `512`
  here (1024 in runs 14/16/17/18/20, 512 in runs 15/19). Total cycles are
  `146` this boot (152 in runs 14/15/17, 143 in run 16, 158 in run 18,
  140 in runs 19/20); the step counts are 6 higher than runs 19/20
  (`K1-CTRL` 113, steps 127/133/139, restore 146).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-20.
- ASLR slides against run 20: module `-0x17ff0000` (VT, candTable, rip),
  libc `+0x25254000` (setjmp `0x810cc9e20` -> `0x835f1de20`, longjmp
  `0x810cc9e70` -> `0x835f1de70`). Against run 14: module `+0x47bc000`,
  libc `+0x93f0000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged.
- Heap: `CF` is `0x100027ae80`; `table` `0x1000898290`; `backing`
  `0x10003a8000`; graph/`W`/`BUF`/`ARG` keep the backing+
  `0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live client is
  `CLIENT-1` (as run 20); `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1050` (997 in run 20,
  1010 in run 19), `MEASURE-GOT-PAIR50-COUNT 45` (35 in run 20, 47 in run
  19), `MEASURE-GOT-EXTREST real=4|noise=144` (real=4 in run 20, 3 in run
  18). `MEASURE-GOT-WIN nonzero=109260|moduleLike=84044|ext=1198`.

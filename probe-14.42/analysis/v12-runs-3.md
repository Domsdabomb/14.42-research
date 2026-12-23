# Probe v12 runs on 14.42 (run 21 on)

Detailed logs for probe v12, run 21 onward. Runs 14-18 are in
`v12-runs.md`, runs 19-20 in `v12-runs-2.md`; reference material and the
summary are in `elnino-crosscheck.md`.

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

## Run 22 (probe v12, ninth boot): ninth confirmation

- rid `f1442-mxzop30d-z60iku`, `MEASURE-DONE cycles=152/256|beacons=296`.
- VT `0x832bc0de8`; CF `0x100037ee80` (new value); table `0x10001cb620` (as
  run 19); set `0x10001ec7f8`; face `0x1003016040`; `K1-LOCATE
  backing=0x10002a8000|vecSize=2|nonce=1` (new backing); graph
  `0x10002aa000`; `W`/`BUF`/`ARG` `0x10002aa400`/`a800`/`a900`.
  `MEASURE-FA 0x1000710ed0|strings=400|hitIdx=15|cand=1`.
- Bucket order: `CLIENT-0` is dead (`0x100037cf18`, `vtDelta=0xccc50`,
  `tableOk=0`); `CLIENT-1` is `0x1000a4d730` (`vtDelta=0xccde8`,
  `obsTable=0xc`, `tableOk=0`; `WEAK-FACE`); `CLIENT-2` is the live client
  (`0x10001ec4c8`, `vtable=0x832c8d948`, `vtDelta=0xccb60`,
  `obsTable=0x10001cb8f0`, `keys=1|size=8|ent=1|tableOk=1|first=0x10007e5e80:heap`).
  `MEASURE-CLIENT-PICK` still picks
  `vtable=0x832c8d948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x100037cf90`; `WRAPPER 0x10007e5e70` (backptr
  `0x10007e5e80`, `backOk=1`); `FUNCTION-AP vt=0x832b8a6f0|
  delta=-0x366f8|libLike=1|realSelector=0x100037cf00`;
  `WRAPPER-IMPL 0x1000a1a8b0`; `HANDOFF-BEGIN cf=0x100037ee80|
  vt=0x832bc0de8`.
- `K1-WIRE cf=0x100037ee80|graph=0x10002aa000|origTable=0x10001cb620|
  op=7|max=1024|origOp=7|origMax=1024|wtest=0000003b,00000123`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x832b82570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x82f635e20|longjmpSlot=0x2a40|
  longjmp=0x82f635e70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=1024|opAfter=6|
  maxAfter=1024|err=ok` (cycles=119).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=1024|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10002aa400|arg=0x10002aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=1024|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x82f635e20|buf=0x10002aa800`),
  `MEASURE-K1-SJ buf=0x10002aa800|rip=0x8314ff68d|rbx=0x1003c132f8|
  rsp=0x7ef422818|rbp=0x7ef422870|r12=1|r13=0x832ba4850|r14=0x1003c13300|
  r15=0x7ef422888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=139), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x82f635e70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=1024|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10001cb620|expect=0x10001cb620|op=7|max=1024|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x82f635e20|
  ljAddr=0x82f635e70|sjOk=1|rip=0x8314ff68d|rsp=0x7ef422818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT MEASURE_OK cycles=152`.

Cross-boot check against runs 14-21:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `1024`
  here (1024 in runs 14/16/17/18/20, 512 in runs 15/19/21). Total cycles
  are `152` again (152 in runs 14/15/17, 143 in run 16, 158 in run 18,
  140 in runs 19/20, 146 in run 21); `K1-CTRL` takes 119 cycles here (125
  in run 18, 113 in run 21, 107 in runs 19/20), and the later steps add
  14/6/6/7 (`K1-CTRL` 119, steps 133/139/145, restore 152).
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-21.
- ASLR slides against run 21: module `+0xe0fc000` (VT, candTable, rip),
  libc `-0x68e8000` (setjmp `0x835f1de20` -> `0x82f635e20`, longjmp
  `0x835f1de70` -> `0x82f635e70`). Against run 14: module `+0x128b8000`,
  libc `+0x2b08000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged.
- Heap: `CF` is `0x100037ee80` (first new value after `0x100027ae80` and
  `0x1000279740`); `table` `0x10001cb620` (as run 19); `backing`
  `0x10002a8000` (first new value after `0x10003a8000`/`0x10003c3000`/
  `0x10003dd000`); graph/`W`/`BUF`/`ARG` keep the backing+
  `0x2000`/`0x2400`/`0x2800`/`0x2900` offsets. The live client is
  `CLIENT-2` (as run 18); `CLIENT-PICK` still gives
  `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 829` (the lowest so far;
  997 in run 20, 1010 in run 19, 1050 in run 21),
  `MEASURE-GOT-PAIR50-COUNT 32` (the lowest so far; 35 in run 20, 45 in
  run 21), `MEASURE-GOT-EXTREST real=4|noise=144` (real=4 in runs 19-21,
  3 in run 18). `MEASURE-GOT-WIN nonzero=109260|moduleLike=84265|ext=977`
  (ext is the lowest so far; 1145 run 20, 1198 run 21).

## Run 23 (probe v12, tenth boot): tenth confirmation

- rid `f1442-mxzp22r3-bojiy1`, `MEASURE-DONE cycles=152/256|beacons=336`.
- VT `0x818130de8`; CF `0x100027ae80`; table `0x10001cb620`; set
  `0x10001ec7f8`; face `0x1003043d80`; `K1-LOCATE backing=0x10003a8000|
  vecSize=2|nonce=1`; graph `0x10003aa000`; `W`/`BUF`/`ARG`
  `0x10003aa400`/`a800`/`a900`. `MEASURE-FA 0x1000711140|strings=400|
  hitIdx=15|cand=1`; `ACTIVE-FA5 0x10007dd900`.
- Bucket order: `CLIENT-0` is the live client (`0x10001ec4c8`,
  `vtable=0x8181fd948`, `vtDelta=0xccb60`, `obsTable=0x10001cb8f0`,
  `keys=1|size=8|ent=1|tableOk=1|first=0x10007e1e80:heap`); `CLIENT-1` is
  dead (`0x1000278f18`, `vtDelta=0xccc50`, `tableOk=0`); `CLIENT-2` is
  `0x1000a4d730` (`vtDelta=0xccde8`, `obsTable=0xc`, `tableOk=0`;
  `WEAK-FACE`). `MEASURE-CLIENT-PICK` still picks
  `vtable=0x8181fd948|delta=0xccb60|tableOk=1|cycles=38`.
- `OBSERVER 0x1000278f90`; `WRAPPER 0x10007e1e70` (backptr
  `0x10007e1e80`, `backOk=1`); `FUNCTION-AP vt=0x8180fa6f0|
  delta=-0x366f8|libLike=1|realSelector=0x1000278f00`;
  `WRAPPER-IMPL 0x1000a149c0`; `HANDOFF-BEGIN cf=0x100027ae80|
  vt=0x818130de8`.
- `K1-WIRE cf=0x100027ae80|graph=0x10003aa000|origTable=0x10001cb620|
  op=7|max=512|origOp=7|origMax=512|wtest=0000003b,00000123|cycles=127`.
- `K1-VT stub=-0x31971c8|s4=-0x16bebf8|s6=-0x28d9758|s7=-0x16beb08|
  candTable=0x8180f2570`; `K1-CALLABLE-TABLE shapeOk=1`; `K1-ATTR
  hasSA=1|throw=SyntaxError|back=100%|hasDisplay=1|hasUR=1`.
- `K1-GOT cand=D|setjmpSlot=0x2a68|setjmp=0x814e2de20|longjmpSlot=0x2a40|
  longjmp=0x814e2de70|delta=0x50|lib=1`.
- `K1-CTRL kind=sa|key=4|size=8|opBefore=7|maxBefore=512|opAfter=6|
  maxAfter=512|err=ok` (cycles=119).
- Step 1: `K1-SYNC-1`, `K1-POST-1`,
  `MEASURE-K1-EMPTY-OBS arg10=0|c28=0x100|g20ok=1|cfOp=2|cfMax=512|err=ok`
  (cycles=133).
- Step 1b: `K1-SYNC-1B` (`W=0x10003aa400|arg=0x10003aa900`), `K1-POST-1B`,
  `MEASURE-K1-CALLABLE arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|
  cfOp=2|cfMax=512|err=ok` (cycles=139).
- Step 2: `K1-SYNC-2` (`sj=0x814e2de20|buf=0x10003aa800`),
  `MEASURE-K1-SJ buf=0x10003aa800|rip=0x816a6f68d|rbx=0x1003cdb338|
  rsp=0x7ef5b2818|rbp=0x7ef5b2870|r12=1|r13=0x818114850|r14=0x1003cdb340|
  r15=0x7ef5b2888|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|
  cfOp=2` (cycles=139), then `K1-POST-2`.
- Step 3: `MEASURE-K1-LJ-PRE` (`lj=0x814e2de70`, same saved rip/rsp),
  `K1-SYNC-3`, `K1-POST-3`,
  `MEASURE-K1-LJ-POST returned=1|c28=0x100|cfOp=2|cfMax=512|err=ok`
  (cycles=145).
- `MEASURE-K1-RESTORE table=0x10001cb620|expect=0x10001cb620|op=7|max=512|
  ok=1`; `MEASURE-K1-RESULT cand=D|callOk=1|sjAddr=0x814e2de20|
  ljAddr=0x814e2de70|sjOk=1|rip=0x816a6f68d|rsp=0x7ef5b2818|cw=0x037f|
  mx=0x9fe1|ljTried=1|cycles=152`; `VERDICT MEASURE_OK cycles=152`.

Cross-boot check against runs 14-22:

- VT deltas agree: `clientAP +0xccde8`, fake client vtable `+0xccb60`,
  `functionAP -0x366f8`, `candTable -0x3e878`, `stub -0x31971c8`,
  `s4 -0x16bebf8`, `s6 -0x28d9758`, `s7 -0x16beb08`; callable table slots
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x29a9078`; fake client vtable
  slots `-0x16c33b8`, `-0x16c3058`, `-0x31971c8`, `-0x16bed88`,
  `-0x16bebf8`, `-0x31971c8`, `-0x28d9758`, `-0x16beb08`; function vtable
  `s0 -0x31971c8`, `s1 -0x30dbdf8`, `s2 -0x16b1318`.
- `K1-CTRL`: `key=4|size=8|opBefore=7|opAfter=6|err=ok`; `max` is `512`
  here (1024 in runs 14/16/17/18/20/22, 512 in runs 15/19/21). Total cycles
  are `152` again (5th time; 143 in run 16, 158 in run 18, 140 in runs
  19/20, 146 in run 21); the cycle split is the same as run 22 (`K1-CTRL`
  119, steps 133/139/145, restore 152) even though `max` is 512.
- `K1-SJ`/`K1-LJ-POST`: `cw=0x037f`, `mx=0x9fe1`, `c28=0x100`, `r12=1`,
  `q8=0x00009fe10000037f`, `returned=1`, `cfOp=2` match.
  `rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`, as in runs 14-22.
  `rbx=0x1003cdb338` and `rsp=0x7ef5b2818` change per boot (run 22:
  `0x1003c132f8`/`0x7ef422818`).
- ASLR slides against run 22: module `-0x1aa90000` (VT, candTable, rip),
  libc `-0x1a808000` (setjmp `0x82f635e20` -> `0x814e2de20`, longjmp
  `0x82f635e70` -> `0x814e2de70`). Against run 14: module `-0x81d8000`,
  libc `-0x17d00000`. `MEASURE-GOT-BASE delta=0x1d0000|vtRvaHyp=0x71a0de8|
  gotRvaHyp=0x7370de8` is unchanged; base hyp `0x810f90000`.
- Heap: `CF` is `0x100027ae80` (as runs 14-17, 19-21); `table`
  `0x10001cb620` (as runs 19, 22); `backing` `0x10003a8000`; graph/`W`/
  `BUF`/`ARG` keep the backing+`0x2000`/`0x2400`/`0x2800`/`0x2900` offsets.
  The live client is `CLIENT-0` (second time, after run 19);
  `CLIENT-PICK` still gives `delta=0xccb60|tableOk=1`.
- Dump size varies again: `MEASURE-GOT-DUMP-COUNT 1010` (as run 19; 829
  run 22, 997 run 20, 1050 run 21), `MEASURE-GOT-PAIR50-COUNT 40` (32 run
  22, 35 run 20, 45 run 21, 47 run 19), `MEASURE-GOT-PAIR-COUNT 24`,
  `MEASURE-GOT-EXTREST real=5|noise=144` (real=5 in run 17, 4 in runs
  19-22, 3 in run 18). `MEASURE-GOT-WIN
  nonzero=109261|moduleLike=84084|ext=1159`: `nonzero` is 1 higher than
  the 109260 of runs 14-22; `ext` is 1159 (977 run 22, 1145 run 20, 1198
  run 21). `MEASURE-GOT-BEST n=31|span=0x478e0|first=0x82c18ac90|
  firstSlotDelta=0x1d2980|last=0x82c1d2570`.

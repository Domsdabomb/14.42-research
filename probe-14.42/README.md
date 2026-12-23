# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not calibrated yet (`calibrated: false`).**
Forty-three 14.42 console runs are done. Runs 5/6 completed Stage 1/2, the
object-graph walk and the 1 MiB GOT scan (`VERDICT MEASURE_OK cycles=71`).
Runs 7-13 (v7-v11) ported the K1 trigger. Runs 14-43
(v12, 30 boots) passed all steps (`VERDICT MEASURE_OK`, cycles 140-158):
the empty-observer step survived, the callable step hit
(`arg10=0x22`), and candidate D `setjmp`/`longjmp` worked (`sjOk=1`,
`cw=0x037f`, `mx=0x9fe1`, `returned=1`, `ljTried=1`); CF+`0x58` was
restored (`ok=1`).
Runs 44+ use probe v13: step 4 tests `setjmp+0x1b` as G1 and a new scan
looks for a `setcontext` pointer in the readable GOT (not run yet).

History: runs 8-10 died with stage vtable copies; runs 11/12 (v10) missed
the callable; run 13 (v11) died after `K1-SYNC-1`; v12 uses the elnino
callable table (`VT - 0x3e878`).

Text scan is disabled (`.text` is execute-only; runs 3/4 died on the first
text read).
`src/main.js` loads `core.js`, the firmware tables, `fontseg-1442.js`,
`got-scan-v6.js`, `setctx-scan-v1.js`, `k1-fixture-v7.js`, `k1-locate-v7.js`,
`k1-diag-v9.js`, `k1-test-v9.js` (the v8 files are not loaded).
`k1-test-v9.js` overrides `fr_sync_cycle` (captures the cycle-5 target
FontFace) and `fr_scan_got` (v6 scan, `setcontext` scan, K1 test with
step 4).

This bundle uses the same `CSSSegmentedFontFace::fontRanges()` UAF entry as
PR #415 (`payloads/14.20-full`), but stops after calibration values and one
setjmp/longjmp test. It does **not** run the 14.20 native chain (needs
14.42 kernel offsets).

## What the probe does

1. Runs Stage 1 and Stage 2 of the 14.20 `fontRanges` entry unchanged in
   size (848-byte bucket / 824-char LChar string / P45 fake vector).
   `MEASURE-FA` is the Stage-1 leak; `MEASURE-VT` is the Stage-2
   `CSSFontAccessor` vtable pointer, the anchor for all offsets below.
2. Walks the live `CSSFontFace` client / observer / wrapper / function
   graph without a hardcoded 14.20 vtable RVA, accepting the CSSFontFaceSet
   client whose observer HashTable header is valid.
3. Reads the client, fake-client and wrapper vtables and their slots;
   dumps the callable table candidate `0x8180` below the wrapper vtable
   (`MEASURE-FUNCTION-TABLE-CAND`).
4. Scans the VT-anchored GOT window (`VT + 0x100000 .. VT + 0x200000`, one
   1 MiB chunk) for pointers into `0x800000000..0x900000000` outside the
   WebKit image. Logs the libkernel cluster, 14.20 GOT qwords (base
   delta `0x1d0000`), out-of-range entries, `0x50` pairs.
5. **No text scan.** `.text` reads fault and kill the WebProcess; the probe
   logs `MEASURE-TEXT-SKIP` and finishes the scan at about 71 cycles.
6. **K1 trigger test (probe v13, files `k1-diag-v9.js`/`k1-test-v9.js`).**
   On top of v6: reads candidate D slots, builds the `0x20000`
   stage buffer (14.20 TTF, signature `0x300`, nonce `0x2d0`), adds the stage
   and target FontFaces to `font_sets[1]`, locates the stage backing through
   CF+`0x58`, probes `FontFace.sizeAdjust` (`MEASURE-K1-ATTR`), fires one
   control trigger with the real client table (`MEASURE-K1-CTRL`), writes the
   14.20 fake graph at CF+`0x58` (counts restored) and reads it back
   (`MEASURE-K1-WIRE`). The K1 wrapper follows elnino:
   `W` = stage `g+0x400`, `W+0` = callable table (`VT - 0x3e878`, no stage
   vtable), `W+8` = argument, `W+0x10` = function; `jmp_buf` at stage
   `g+0x800` (`0xc8` bytes), separate from `W`. Graph presets:
   `W64(0xb0, W - 1)` (`WeakPtr` ref in `forEach` adds 1) and
   `W64(0x20, graph+0x80)` (fake client `weakPtrFactory.m_impl` -> fake
   `WeakPtrImpl` at `g+0x80`, `m_ptr` = fake client `g+0x18`). Hypothesis
   (not proven): 14.42 `iterateClients` checks `clients.contains(client)`
   (one op; fails on a null factory). `k1_exec` calls `k1_do_fire` at one
   call site for steps 1-4. All steps use trigger `sa` (`sizeAdjust`
   `'110%'`/`'111%'`).
   - Step 0 `MEASURE-K1-CTRL` (before the graph is wired): real client
     table header `key`/`size`, `opBefore`/`maxBefore`, `opAfter`/`maxAfter`;
     `opAfter=2*key` = one extra op per client, `1*key` = loop `++` only.
   - Step 1 `MEASURE-K1-EMPTY-OBS`: the fake observer set (client+`0x58` =
     `graph+0x70`) is emptied (table word `0`), so `fontPropertyChanged`
     runs `m_cache.clear()` and `forEach` on an empty set, no callable call.
     Runs 14-43: `arg10=0|c28=0x100|g20ok=1|cfOp=2`.
   - Step 1b `MEASURE-K1-CALLABLE-TABLE`/`-CALLABLE`: gates the callable
     table at `VT - 0x3e878` (slot0 = stub, slot2 = `VT - 0x29a9078`).
     `W+8` = fake object at `g+0x900` (`+0x10` = `0x21`), `W+0x10` =
     client `ref`; `arg10=0x22` = table and wrapper work. Runs 14-43:
     `shapeOk=1`, `arg10=0x22`; a miss logs `MEASURE-K1-SKIP`.
   - Step 2 `MEASURE-K1-SJ`: `W+8` = `jmp_buf` at `g+0x800`, `W+0x10` =
     candidate `setjmp`; writes the FreeBSD jmp_buf (`+0` rip, `+8` rbx,
     `+0x10` rsp, `+0x18` rbp, `+0x20..+0x38` r12..r15, `+0x40` cw, `+0x44`
     mxcsr). Runs 14-43: `ok=1`, `cw=0x037f`, `mx=0x9fe1`,
     `rip=VT-0x16c175b`.
   - Step 3 `MEASURE-K1-LJ-PRE`/`-LJ-POST`: `W+8` = same `jmp_buf`,
     `W+0x10` = candidate `longjmp`; `returned=1` = `longjmp` resumed the
     step-2 context and the setter returned to JS (runs 14-43).
   - Step 4 `MEASURE-K1-G1-PRE`/`-G1` (v13): `J1` at stage `g+0xa00` is a
     copy of the step-2 jmp_buf with `RIP = setjmp+0x1b` (G1) and `RSP =
     savedRsp-0x10`, pre-written at `savedRsp-8`; candidate D `longjmp` is
     called with `W+8 = J1`. If `setjmp+0x1b` is G1, G1 pops `rdi = J1`,
     saves a jmp_buf at J1 and returns to `savedRip` (setter returns,
     `returned=1`, `q0=savedRip`, `q2=savedRsp`, `cw=0x037f`, `ok=1`).
     `K1-SYNC-4` is sent before and `K1-POST-4` + `MEASURE-K1-G1` after.
   - `setcontext` scan (`MEASURE-SC-LK/NEAR/PRED/LOW-*`) runs on the v6 GOT
     window before the K1 steps (no new redirect): libkernel cluster, near
     pointers, low-12 hits, and 14.40-shape predictions anchored at the
     cluster first (hypotheses; the 14.42 cluster low-12 set differs).
   - Sync-XHR marks `K1-SYNC-*`/`K1-POST-*` go to
     `/beacon/<tag>` before and after each trigger; the last mark stays in
     the host log on a crash.
   CF+`0x58` is restored after. Do not set `target.family` while the graph
   is live: `CSSFontFace::setFamilies` calls `fontPropertyChanged(face,
   oldFamily)` even for the same string and touches `graph+0x40`.

The corrupted string has `m_length ~0x10FFFF`: one P45 redirect reads at
most ~1 MiB. The 256-cycle limit covers scans and K1. No
ELF-base scan: reads below the base crash the WebView; the base RVA
is a guess.

## Files

```
probe-14.42/
  host.py                 DNS + HTTPS + beacon sink (from 14.20 host.py)
  index.html              probe page
  src/main.js             firmware gate (14.42 only) and loader
  src/core.js             runtime helpers (from 14.20 full chain)
  src/firmware/offsets/14.42.js       placeholders, calibrated:false
  src/firmware/calibration/14.42.js   placeholders, calibrated:false
  src/measure/fontseg-1442.js         Stage 1/2 + measuring
  src/measure/got-scan-v6.js          v6 fr_scan_got() override
  src/measure/setctx-scan-v1.js       probe v13 setcontext GOT scan
  src/measure/k1-fixture-v7.js        probe v7 K1 fixtures, 10 pairs
  src/measure/k1-locate-v7.js         probe v7/v11 K1 helpers, graph, locate
  src/measure/k1-test-v7.js           probe v7 test (not loaded)
  src/measure/k1-diag-v8.js           probe v12 diag (not loaded in v13)
  src/measure/k1-test-v8.js           probe v12 test (not loaded in v13)
  src/measure/k1-diag-v9.js           probe v13 attr probe, sync marks, steps 1-4
  src/measure/k1-test-v9.js           probe v13 control, steps 1-4, candidate D
  analysis/analyze.py                 run 5 GOT dump analyzer
  analysis/elnino-crosscheck.md       elnino K1/GOT/libc comparison
  analysis/got-runs.md                run 5/6 GOT table, 10 pairs
  analysis/v13-g1-setcontext-plan.md  probe v13 plan, G1 test, no-.text route
  analysis/v12-runs.md                runs 14-18 details
  analysis/v12-runs-2.md              runs 19-20 details
  analysis/v12-runs-3.md              runs 21-23 details
  analysis/v12-runs-4.md              runs 24-25 details
  analysis/v12-runs-5.md              runs 26-27 details
  analysis/v12-runs-6.md              runs 28-29 details
  analysis/v12-runs-7.md              runs 30-31 details
  analysis/v12-runs-8.md              run 32 details
  analysis/v12-runs-9.md              run 33 details
  analysis/v12-runs-10.md             run 34 details
  analysis/v12-runs-11.md             run 35 details
  analysis/v12-runs-12.md             run 36 details
  analysis/v12-runs-13.md             run 37 details
  analysis/v12-runs-14.md             run 38 details
  analysis/v12-runs-15.md             run 39 details
  analysis/v12-runs-16.md             run 40 details
  analysis/v12-runs-17.md             run 41 details
  analysis/v12-runs-18.md             run 42 details
  analysis/v12-runs-19.md             run 43 details
  LICENSE                 MIT (14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html` and Stage 1/2 are from
PR #415 (`payloads/14.20-full`, MIT); the rest is new.

## Requirements and quick start

- Retail PS5 on **firmware 14.42 only** (other versions refused).
- PC on the same LAN: Python 3, `openssl`, root/sudo for UDP 53/TCP 443;
  PS5 DNS points at the PC. No PSN account needed.

```sh
cd probe-14.42
sudo python3 host.py            # --ip <PC-LAN-IP> if the IP is wrong
```

On the PS5: Settings > Network > Set Up Internet Connection > Advanced
Settings > DNS Settings: Primary DNS = PC LAN IP, Secondary = `0.0.0.0`.
Open Settings > User's Guide and accept the certificate. Keep
the page open until `MEASURE_OK ...` or `MEASURE_FAIL ...` shows
(5-minute timeout). The host prints each beacon and appends JSON lines
to `probe-14.42/beacons.log`; send `beacons.log` back. `host.py` creates
`certs/localhost.pem` with `openssl` on first start.

## Beacons to review

| Beacon | Meaning |
|---|---|
| `MEASURE-VT` / `MEASURE-ANCHOR`, `MEASURE-FA`, `MEASURE-CF` | Stage-2 anchor, Stage-1 leak, `CSSFontFace` backing (absolute). |
| `MEASURE-CLIENT-*`, `MEASURE-OBSERVER*`, `MEASURE-WRAPPER*`, `MEASURE-REAL-K-*` | Client objects, vtable pointers, `vtDelta`, observer/wrapper walk, `REAL-K` fields. |
| `MEASURE-FUNCTION-AP`, `-CLIENT-VTABLE`, `-FAKE-CLIENT-VTABLE`, `-FUNCTION-VTABLE`, `-FUNCTION-TABLE-CAND`, `MEASURE-RELATIONS` | `clientAP`, 8/8/6 vtable slots (VT deltas), callable table (`functionAP - 0x8180`), summary. |
| `MEASURE-GOT-WIN/CHUNK/CL-*/EXT-*`, `-BEST`, `-Q-*`, `-BASE`, `-LK-CL-*`, `-DUMP-*`, `-EXTREST*`, `-PAIR*`, `-PAIR50*`, `-LJ` | GOT window, clusters, `slotDelta@value`, libkernel cluster, 14.20 slots, dump, outside entries, pairs. |
| `MEASURE-TEXT-SKIP` | Text scan disabled (`.text` is execute-only). |
| `MEASURE-K1-GOT`, `-LOCATE`, `-ATTR` | Candidate D slots; stage backing via CF+`0x58`; `sizeAdjust` exposure (`hasSA`), setter check (`throw`), `back`, `hasDisplay`, `hasUR`. |
| `MEASURE-K1-CTRL` | Control trigger, real client table: `key`/`size` (header), `opBefore`/`maxBefore`, `opAfter`/`maxAfter`, `err`. `opAfter=2*key` = one extra op per client. |
| `MEASURE-K1-WIRE`, `-RESTORE`, `-VT` | Fake graph written/read back (counts restored); final restore; stub delta, fake client s4/s6/s7, `W`, `BUF`, `ARG`, `candTable`. |
| `K1-SYNC-1`, `K1-POST-1`, `MEASURE-K1-EMPTY-OBS` | Empty observer set: `arg10` (`0` = no callable ran), `c28`, `g20ok`, `cfOp`/`cfMax`, `err`. `K1-POST-1` = `contains` and the callback entry survived. |
| `MEASURE-K1-CALLABLE-TABLE`, `K1-SYNC-1B`, `K1-POST-1B`, `MEASURE-K1-CALLABLE` | Callable table candidate: `s0`, `s1`, `s2`, `expect2`, `shapeOk`; step 1b call `ref(W+8)`: `arg10` (`0x22` = table and wrapper work), `c28`, `g78`/`g7c`, `gb0ok`, `g20ok`, `cfOp`/`cfMax`, `err`. |
| `K1-SYNC-2`, `K1-POST-2`, `MEASURE-K1-SJ` | setjmp: `buf`, `rip`, `rbx`, `rsp`, `rbp`, `r12`..`r15`, `q8`, `cw`, `mx`, `c28`, `cfOp`/`cfMax`, `ok`, `err`. |
| `MEASURE-K1-LJ-PRE`, `K1-SYNC-3`, `K1-POST-3`, `MEASURE-K1-LJ-POST` | longjmp: `lj`, `buf`, saved `rip`/`rsp`, then `returned=1`, `c28`, `cfOp`/`cfMax`, `err`. |
| `MEASURE-K1-G1-PRE`, `K1-SYNC-4`, `K1-POST-4`, `MEASURE-K1-G1` | Step 4 G1 test: `lj`, `g1`, `buf`, `sjRip`, `sjRsp`, `fakeRsp`; then `returned=1`, `q0..q8`, `cw`, `mx`, `wantRip`, `wantRsp`, `ok` (`1` = G1), `c28`, `cfOp`/`cfMax`, `err`. |
| `MEASURE-SC-LK`, `-NEAR-*`, `-PRED`, `-LOW-*`, `-ABORT` | `setcontext` GOT scan: cluster + `syscallCand`, near pointers, 14.40-shape predictions and GOT slots (`none`), low-12 hits; scan error. |
| `MEASURE-K1-SKIP` | Step 1b miss (`reason=callable_not_ok`) or setjmp `ok=0` (`reason=setjmp_not_ok`). |
| `MEASURE-K1-RESULT`, `-ABORT`, `MEASURE-DONE`, `VERDICT` | Final K1 summary (`callOk`, `sjOk`, `rip`, `rsp`, `cw`, `mx`, `ljTried`, `g1Tried`, `g1Ok`); failed step; final cycles/result. |

## 14.20 reference deltas

Sanity check only (verified 14.20 bundle, **not** 14.42; VT `0x71a08f0`):
`wk_client_ap 0xcd2a0`, fake vtable `0xcd018`, slot 4 `-0x317f1a0`, wrapper
vtable `-0x36200`, `wk_function_ap -0x3e380`, slot2 `-0x299faf0`, GOT
`0x1cf000`. The probe assumes none.

elnino (`BreadJS/elnino`) uses the same K1 flow: 14.20 `wk_function_ap` is
`0x8180` below the wrapper vtable and GOT `setjmp` `0x3e38` is `+0x30` past
cluster tail `0x3e08`; 14.42 matches (`-0x3e878`, `0x2a68` vs `0x2a38`), and
libc `memcpy 0x5ad80`/`time 0x64cb0`/`strerror 0x7b5a0` agree.
Candidate D is proven: runs 14-43 gave `ok=1` (step 2) and `returned=1`
(step 3).

## 14.42 measured deltas so far

Runs 5/6/8/10/13 and 14-43 agree on VT deltas.

Per-run details are in `analysis/v12-runs*.md` (runs 14-43). `K1-CTRL`
`max` is 1024 or 512 (varies per boot).

All thirty boots give `K1-CTRL key=4|size=8|opBefore=7|opAfter=6|err=ok`,
step 1 `arg10=0|c28=0x100|g20ok=1|cfOp=2`, step 1b
`arg10=0x22|g78=0|g7c=512|gb0ok=1|g20ok=1|cfOp=2`, `K1-SJ r12=1|q8=
0x00009fe10000037f|cw=0x037f|mx=0x9fe1`, `K1-LJ-POST returned=1`,
`K1-RESTORE op=7|ok=1`, `K1-RESULT cand=D|callOk=1|sjOk=1|ljTried=1`,
`rip - VT = -0x16c175b`, `r13 - VT = -0x1c598`. Heap offsets follow
backing: graph = backing + `0x2000`, `W`/`BUF`/`ARG` = backing +
`0x2400`/`0x2800`/`0x2900` (`rsp`/`rbx` vary per boot). CF is
`0x100027ae80` in most runs, `0x100027b600` in run 43, `0x1000279740`
in run 18, `0x100037ee80` in runs 22/29-31/33/37-39. Latest ASLR
slides: run 43 vs 42 module `+0x9810000`, libc `+0x103f8000`; the live
client is `CLIENT-0/1/2` (all seen); `CLIENT-PICK` gives
`delta=0xccb60|tableOk=1`.

| Field | 14.42 delta from VT |
|---|---|
| `wk_client_ap` | `+0xccde8` |
| fake client vtable (`CSSFontFaceSet`) | `+0xccb60` |
| `clientAP - fakeVt` | `0x288` |
| observer wrapper vtable (`fr_function_ap`) | `-0x366f8` |
| slot 4 (`wk_client_font_property_changed` / `wk_ret`) | `-0x31971c8` |
| callable table candidate (`functionAP - 0x8180`) | `-0x3e878` |
| callable table slots 0 / 1 / 2 | `-0x31971c8` / `-0x30dbdf8` / `-0x29a9078` |

GOT scan: the 31-entry cluster (span `0x478e0`, as 14.20) sits at VT slots
`0x1d2930..0x1d2a38` (found in runs 23/24/26/28-31/33/35-40/42-43; the
34-entry `0x2c3a0` cluster is also listed in most; run 42 hit the cluster
cap; run 34 lists neither). Slots `0x1d2950`/`0x1d2970` hold 31-entry-image
pointers; the 31-entry, 34-entry, 142-entry (`lj` slot `0x1d2828`) and
libc clusters slide apart. `ext` varies with ASLR (968 run 38, 1374 run
39, 1219 run 40, 1293 run 41, 1369 run 42, 1159 run 43); `noise=144`
except runs 30/31/33/37 (`0`). GOT base delta `0x1d0000` puts the cluster
at GOT+`0x2930..0x2a38`; setjmp slot `0x3e38` reads 0, so the probe
searches the GOT.

## Run 5 and run 6 GOT facts (14.42)

Probe v6 ran on two boots (libc base `0x800808000` / `0x80e888000`); the
cluster, bands and 10 libc-band `0x50` pairs agree (`analysis/got-runs.md`).
Candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`, `longjmp` libc+`0x5de70`
@ GOT+`0x2a40`) works (runs 14-43). Candidate E hi is `strerror`. The
14.40 libkernel RVAs (`getpid 0x1ba50`, `errno 0xf890`, `setcontext
0x1c9c0`, `sigreturn 0x1cfd0`) are hypotheses in the v13 scan.

## Risks and limits

- **Runs 5-8 and 14-43 passed restoration** (`ok=1`, `op=7`).
  Runs 9-13 died in a trigger (stage vtable copies; v11 relay step).
- **FontRanges entry may be patched.** If 14.42 patched the reentrancy bug,
  Stage 1/2 stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`.
- **Text is execute-only.** `.text` reads kill the WebProcess, so gadget
  RVAs cannot be measured here. The libkernel syscall gadget is
  `lowest libkernel import + 7` (as in 14.20; unproven on 14.42).
- **GOT base is a candidate.** `0x1d0000` comes from the libkernel cluster.
- **Candidate D and the callable table worked in runs 14-43 (30 boots).**
  The other nine libc-band pairs are untested (`0x50` apart; change
  `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js`). A wrong table or
  pair can kill it; the last sync mark names the step.
- **WebProcess is one-shot.** Reopen the User's Guide page for a new run.

## Next steps after the log

1. **Done in runs 14-43 (v12, 30 boots).** The K1 trigger, callable
   table, candidate D `setjmp`/`longjmp` and CF+`0x58` restore are proven
   on 14.42.
2. **Probe v13 (runs 44+).** Read `K1-SYNC-4`/`MEASURE-K1-G1` (`ok=1` =
   `setjmp+0x1b` behaves like G1) and `MEASURE-SC-*` (`setcontext` GOT
   scan). Plan and route: `analysis/v13-g1-setcontext-plan.md`.
3. Fill `src/firmware/offsets/14.42.js` with the VT-anchored deltas (runs
   5-43 agree). Keep `calibrated: false` until the base and remaining
   values are confirmed.
4. Get 14.42 WebKit gadget RVAs from a readable image or other code-pointer
   source (`.text` is execute-only), or use the G1/setcontext route that
   skips WebKit `.text` gadgets (needs a setcontext address and a
   libkernel syscall anchor).
5. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention,
   then to 14.42 kernel offsets.

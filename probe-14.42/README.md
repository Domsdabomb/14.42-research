# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not calibrated yet (`calibrated: false`).**
Twenty-one 14.42 console runs are done. Runs 5/6 completed Stage 1/2, the
object-graph walk and the 1 MiB GOT scan (`VERDICT MEASURE_OK cycles=71`).
Runs 7-13 (v7-v11) ported the K1 trigger step by step. Runs 14-21
(probe v12, eight boots) passed all steps (`VERDICT MEASURE_OK`, cycles
152/152/143/152/158/140/140/146): the empty-observer step survived, the callable step hit
(`arg10=0x22`), and candidate D `setjmp`/`longjmp` worked (`sjOk=1`,
`cw=0x037f`, `mx=0x9fe1`, `returned=1`, `ljTried=1`); CF+`0x58` was
restored (`ok=1`).

History: runs 8-10 died with stage vtable copies (run 10
showed `WeakHashSet::forEach` ref adds 1 at `graph+0xb0`, preset `W-1`).
Runs 11/12 (v10) survived `contains` but missed the callable
(`arg10=0x21`). Run 13 (v11) died after `K1-SYNC-1`; its stage vtable at
`W+0` is the likely fault (not proven). Probe v12 uses the elnino
callable table (`VT - 0x3e878`) for every step, adds the
empty-observer step, and has no stage vtable.

Text scanning is disabled (`.text` is execute-only; runs 3/4 died on the
first text read).
`src/main.js` loads `core.js`, the firmware tables, `fontseg-1442.js`,
`got-scan-v6.js`, `k1-fixture-v7.js`, `k1-locate-v7.js`, `k1-diag-v8.js`,
`k1-test-v8.js`. `got-scan-v6.js` replaces `fr_scan_got()` (external entries
outside the dump window, all `0x50` pairs, the `0x50` partners of `0x2828`,
value clusters). `k1-test-v8.js` overrides `fr_sync_cycle` (captures the
cycle-5 target FontFace) and `fr_scan_got` (v6 scan, then the K1 test).
`k1-test-v7.js` is not loaded. No 14.42 calibration is committed yet. All
placeholders stay `calibrated: false`.

This bundle uses the same `CSSSegmentedFontFace::fontRanges()` UAF entry as
PR #415 (`payloads/14.20-full`), but stops after calibration values and one
setjmp/longjmp test. It does **not** run the 14.20 native chain; that needs
14.42 kernel offsets.

## What the probe does

1. Runs Stage 1 and Stage 2 of the 14.20 `fontRanges` entry unchanged in
   size (848-byte bucket / 824-char LChar string / P45 fake vector).
   `MEASURE-FA` is the Stage-1 leak; `MEASURE-VT` is the Stage-2
   `CSSFontAccessor` vtable pointer, the anchor for all offsets below.
2. Walks the live `CSSFontFace` client / observer / wrapper / function
   graph without a hardcoded 14.20 vtable RVA, accepting the CSSFontFaceSet
   client whose observer HashTable header is valid.
3. Reads the client, fake-client and wrapper vtables and their slots, and
   dumps the callable table candidate `0x8180` below the wrapper vtable
   (`MEASURE-FUNCTION-TABLE-CAND`).
4. Scans the VT-anchored GOT window (`VT + 0x100000 .. VT + 0x200000`, one
   1 MiB chunk) for pointers into `0x800000000..0x900000000` outside the
   WebKit image (`VT + 0x200000` crashed on run 1). Logs the
   libkernel cluster, 14.20 GOT qwords (base delta `0x1d0000`), external
   pointers, out-of-range entries and `0x50` pairs.
5. **No text scan.** `.text` reads fault and kill the WebProcess; the probe
   logs `MEASURE-TEXT-SKIP` and finishes the scan at about 71 cycles.
6. **K1 trigger test (probe v12, files `k1-diag-v8.js`/`k1-test-v8.js`).**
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
   call site for steps 1-3. All steps use trigger `sa` (`sizeAdjust`
   `'110%'`/`'111%'`).
   - Step 0 `MEASURE-K1-CTRL` (before the graph is wired): real client
     table header `key`/`size`, `opBefore`/`maxBefore` and `opAfter`/
     `maxAfter`; `opAfter=2*key` = one extra op per client,
     `1*key` = loop `++` only.
   - Step 1 `MEASURE-K1-EMPTY-OBS`: graph as above, but the fake observer
     set (client+`0x58` = `graph+0x70`) is emptied (table word `0`), so
     `fontPropertyChanged` runs `m_cache.clear()` and `forEach` on an empty
     set and returns with no callable call. Logs `arg10` (0), `c28`, `g20ok`,
     `cfOp`/`cfMax` (`2`/`1024` if the fake walk ran). A `K1-POST-1` mark
     means `contains` and the callback entry are safe (runs 14-21:
     `K1-POST-1`, `arg10=0|c28=0x100|g20ok=1|cfOp=2`; `cfMax`
     1024/512/1024/1024/1024/512/1024/512).
   - Step 1b `MEASURE-K1-CALLABLE-TABLE`/`-CALLABLE`: runs after step 1.
     Requires the callable table at `VT - 0x3e878` to have
     slot0 = stub and slot2 = `VT - 0x29a9078`; a mismatch aborts
     `K1_CALLABLE_TABLE` before any trigger. `W+8` = fake object at `g+0x900`
     (`+0x10` = `0x21`), `W+0x10` = client `ref`: slot2 calls `ref(W+8)`;
     `arg10` `0x22` = table and wrapper layout work. Logs `g78`/`g7c` (stay
     `0`/`512`), `gb0ok`, `g20ok`. A miss logs `MEASURE-K1-SKIP libc=1`.
     Runs 14-21: `shapeOk=1` and `arg10=0x22` (hit).
   - Step 2 `MEASURE-K1-SJ` (if step 1b hits): `W+8` = `jmp_buf` at
     `g+0x800`, `W+0x10` = candidate `setjmp`; `setjmp(W+8)` writes the
     FreeBSD jmp_buf (`+0` rip, `+8` rbx, `+0x10` rsp, `+0x18` rbp,
     `+0x20..+0x38` r12..r15, `+0x40` cw, `+0x44` mxcsr). `ok=1` if rip is
     module-like, rsp/mxcsr nonzero, cw `0x037f` or `0x0340..`. Runs 14-21:
     `ok=1`, `cw=0x037f`, `mx=0x9fe1`, `rip=VT-0x16c175b` (`rsp` changes per boot).
   - Step 3 `MEASURE-K1-LJ-PRE`/`-LJ-POST` (if step 2 gives `ok=1`): `W+8`
     = same `jmp_buf`, `W+0x10` = candidate `longjmp`; `returned=1` means
     `longjmp` resumed the step-2 context and the setter returned to JS
     (runs 14-21).
   - Sync-XHR marks `K1-SYNC-*`/`K1-POST-*` go to
     `/beacon/<tag>` before and after each trigger: the host log keeps the
     last mark on a crash.
   CF+`0x58` is restored after. Do not set `target.family` while the graph
   is live: `CSSFontFace::setFamilies` calls `fontPropertyChanged(face,
   oldFamily)` even for the same string and touches `graph+0x40`.

The corrupted string has `m_length ~0x10FFFF`: one P45 redirect reads at
most about 1 MiB. The 256-cycle limit covers scans and the K1 test. No
ELF-base scan is done: reads below the base crash the WebView; the 14.42
base RVA is a guess.

## Files

```
probe-14.42/
  host.py                 DNS + HTTPS + beacon sink (based on 14.20 host.py)
  index.html              probe page
  src/main.js             firmware gate (14.42 only) and loader
  src/core.js             runtime helpers (from 14.20 full chain)
  src/firmware/offsets/14.42.js       placeholders, calibrated:false
  src/firmware/calibration/14.42.js   placeholders, calibrated:false
  src/measure/fontseg-1442.js         Stage 1/2 + measurement code
  src/measure/got-scan-v6.js          probe v6 fr_scan_got() override
  src/measure/k1-fixture-v7.js        probe v7 K1 fixtures + 10 pairs
  src/measure/k1-locate-v7.js         probe v7/v11 K1 helpers, graph pack, locate_stage
  src/measure/k1-test-v7.js           probe v7 test (not loaded)
  src/measure/k1-diag-v8.js           probe v12 attr probe, sync marks, step helpers
  src/measure/k1-test-v8.js           probe v12 control + steps + candidate D
  analysis/analyze.py                 run 5 GOT dump analyzer
  analysis/elnino-crosscheck.md       elnino K1 / GOT / libc comparison
  analysis/got-runs.md                run 5/6 GOT table + 10 pairs
  analysis/v12-runs.md                probe v12 runs 14-18 details
  analysis/v12-runs-2.md              probe v12 runs 19-21 details
  LICENSE                 MIT (14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html` and Stage 1/2 come
from PR #415 (`payloads/14.20-full`, MIT); the measurement walk, GOT scan,
K1 port and test are new.

## Requirements and quick start

- Retail PS5 on **firmware 14.42 only** (the page refuses other versions).
- PC on the same LAN: Python 3, `openssl`, root/sudo for UDP 53 and TCP 443;
  PS5 DNS points at the PC. No PSN account needed.

```sh
cd probe-14.42
sudo python3 host.py            # --ip <PC-LAN-IP> if the IP is wrong
```

On the PS5: Settings > Network > Set Up Internet Connection > Advanced
Settings > DNS Settings: Primary DNS = PC LAN IP, Secondary = `0.0.0.0`.
Open Settings > User's Guide and accept the self-signed certificate. Keep
the page open until the top bar shows `MEASURE_OK ...` or `MEASURE_FAIL
...` (5-minute timeout). The host prints each beacon and appends JSON lines
to `probe-14.42/beacons.log`; send `beacons.log` back. `host.py` creates
`certs/localhost.pem` with `openssl` on first start.

## Beacons to review

| Beacon | Meaning |
|---|---|
| `MEASURE-VT` / `MEASURE-ANCHOR`, `MEASURE-FA`, `MEASURE-CF` | Stage-2 anchor, Stage-1 leak, `CSSFontFace` backing (absolute). |
| `MEASURE-CLIENT-*`, `MEASURE-OBSERVER*`, `MEASURE-WRAPPER*`, `MEASURE-REAL-K-*` | Client objects, vtable pointers, `vtDelta`, observer/wrapper walk, `REAL-K` fields. |
| `MEASURE-FUNCTION-AP`, `-CLIENT-VTABLE`, `-FAKE-CLIENT-VTABLE`, `-FUNCTION-VTABLE`, `-FUNCTION-TABLE-CAND`, `MEASURE-RELATIONS` | `clientAP`, 8/8/6 vtable slots (deltas from VT), callable table candidate (`functionAP - 0x8180`), summary. |
| `MEASURE-GOT-WIN/CHUNK/CL-*/EXT-*`, `-BEST`, `-Q-*`, `-BASE`, `-LK-CL-*`, `-DUMP-*`, `-EXTREST*`, `-PAIR*`, `-PAIR50*`, `-LJ` | GOT window, clusters, entries `slotDelta@value`, libkernel cluster, 14.20 slots, dump, outside entries, value pairs, 0x50 pairs. |
| `MEASURE-TEXT-SKIP` | Text scan disabled (`.text` is execute-only). |
| `MEASURE-K1-GOT`, `-LOCATE`, `-ATTR` | Candidate D slots; stage backing via CF+`0x58`; `sizeAdjust` exposure (`hasSA`), setter check (`throw`), `back`, `hasDisplay`, `hasUR`. |
| `MEASURE-K1-CTRL` | Control trigger, real client table: `key`/`size` (header), `opBefore`/`maxBefore`, `opAfter`/`maxAfter`, `err`. `opAfter=2*key` = one extra op per client. |
| `MEASURE-K1-WIRE`, `-RESTORE`, `-VT` | Fake graph written/read back (counts restored); final restore; stub delta, fake client s4/s6/s7, `W`, `BUF`, `ARG`, `candTable`. |
| `K1-SYNC-1`, `K1-POST-1`, `MEASURE-K1-EMPTY-OBS` | Empty observer set: `arg10` (`0` = no callable ran), `c28`, `g20ok`, `cfOp`/`cfMax`, `err`. `K1-POST-1` = `contains` and the callback entry survived. |
| `MEASURE-K1-CALLABLE-TABLE`, `K1-SYNC-1B`, `K1-POST-1B`, `MEASURE-K1-CALLABLE` | Callable table candidate: `s0`, `s1`, `s2`, `expect2`, `shapeOk`; step 1b call `ref(W+8)`: `arg10` (`0x22` = table and wrapper work), `c28`, `g78`/`g7c`, `gb0ok`, `g20ok`, `cfOp`/`cfMax`, `err`. |
| `K1-SYNC-2`, `K1-POST-2`, `MEASURE-K1-SJ` | setjmp: `buf`, `rip`, `rbx`, `rsp`, `rbp`, `r12`..`r15`, `q8`, `cw`, `mx`, `c28`, `cfOp`/`cfMax`, `ok`, `err`. |
| `MEASURE-K1-LJ-PRE`, `K1-SYNC-3`, `K1-POST-3`, `MEASURE-K1-LJ-POST` | longjmp: `lj`, `buf`, saved `rip`/`rsp`, then `returned=1`, `c28`, `cfOp`/`cfMax`, `err`. |
| `MEASURE-K1-SKIP` | Step 1b miss (`libc=1|reason=callable_not_ok`, steps 2/3 skipped) or setjmp `ok=0` (`longjmp=1|reason=setjmp_not_ok`, step 3 skipped). |
| `MEASURE-K1-RESULT`, `-ABORT`, `MEASURE-DONE`, `VERDICT` | Final K1 summary (`callOk`, `sjOk`, `rip`, `rsp`, `cw`, `mx`, `ljTried`); failed step; final cycles/result. |

All deltas are from `MEASURE-VT` (`hit - VT`); negative is below VT.

## 14.20 reference deltas

Sanity check only (verified 14.20 bundle, **not** 14.42; VT `0x71a08f0`):
`wk_client_ap 0xcd2a0`, fake vtable `0xcd018`, slot 4 `-0x317f1a0`, wrapper
vtable `-0x36200`, `wk_function_ap -0x3e380`, slot2 `-0x299faf0`, GOT
`0x1cf000`. The probe assumes none for 14.42.

elnino (`BreadJS/elnino`) uses the same K1 flow. Its
14.20 `wk_function_ap` is `0x8180` below the wrapper vtable and its GOT
`setjmp` slot `0x3e38` is `+0x30` past cluster tail `0x3e08`; 14.42 matches
(`-0x3e878`, `0x2a68` vs `0x2a38`) and libc RVAs `memcpy 0x5ad80`, `time
0x64cb0`, `strerror 0x7b5a0` agree. Details: `analysis/elnino-crosscheck.md`.
Candidate D is proven: runs 14-21 gave `ok=1` (step 2) and `returned=1`
(step 3).

## 14.42 measured deltas so far

Console runs 5, 6, 8, 10, 13 and 14-21 agree on VT deltas; all are deltas
from `VT`.

| Field | Run 14 | Run 15 | Run 16 | Run 17 | Run 18 | Run 19 | Run 20 | Run 21 |
|---|---|---|---|---|---|---|---|---|
| VT | `0x820308de8` | `0x817370de8` | `0x82f10cde8` | `0x8364d0de8` | `0x830768de8` | `0x8387a8de8` | `0x83cab4de8` | `0x824ac4de8` |
| table | `0x1000894290` | `0x1000890290` | `0x1000894290` | `0x100088c290` | `0x10008d8560` | `0x10001cb620` | `0x1000890290` | `0x1000898290` |
| backing | `0x10003a8000` | `0x10003c3000` | `0x10003a8000` | `0x10003a8000` | `0x10003dd000` | `0x10003a8000` | `0x10003a8000` | `0x10003a8000` |
| setjmp / longjmp | `0x82cb2de20` / `0x82cb2de70` | `0x83fdade20` / `0x83fdade70` | `0x81ace5e20` / `0x81ace5e70` | `0x81e73de20` / `0x81e73de70` | `0x81bc79e20` / `0x81bc79e70` | `0x814e31e20` / `0x814e31e70` | `0x810cc9e20` / `0x810cc9e70` | `0x835f1de20` / `0x835f1de70` |
| `K1-SJ` `rip` | `0x81ec4768d` | `0x815caf68d` | `0x82da4b68d` | `0x834e0f68d` | `0x82f0a768d` | `0x8370e768d` | `0x83b3f368d` | `0x82340368d` |
| `K1-CTRL` `max` | `1024` | `512` | `1024` | `1024` | `1024` | `512` | `1024` | `512` |
| total cycles | `152` | `152` | `143` | `152` | `158` | `140` | `140` | `146` |

All eight boots give `K1-CTRL key=4|size=8|opBefore=7|opAfter=6|err=ok` (one
op per client; `max` is not fixed), step 1
`arg10=0|c28=0x100|g20ok=1|cfOp=2`, step 1b
`arg10=0x22|c28=0x100|g78=0|g7c=512|gb0ok=1|g20ok=1|cfOp=2` (`shapeOk=1`),
`K1-SJ r12=1|q8=0x00009fe10000037f|cw=0x037f|mx=0x9fe1|c28=0x100|cfOp=2`,
`K1-LJ-POST returned=1|c28=0x100|cfOp=2`, `K1-RESTORE op=7|ok=1`, and
`K1-RESULT cand=D|callOk=1|sjOk=1|ljTried=1`. `rip - VT = -0x16c175b` and
`r13 - VT = -0x1c598` in all eight. CF is `0x100027ae80` in runs 14-17 and
19-21, and `0x1000279740` in run 18. Heap offsets follow backing: graph =
backing + `0x2000`, `W`/`BUF`/`ARG` = backing + `0x2400`/`0x2800`/`0x2900`
(`rsp` and `r13` vary per boot; see `analysis/v12-runs.md` and
`analysis/v12-runs-2.md`).
ASLR slides: run 15 vs 14 module `-0x8f98000`, libc `+0x13280000`; run 16
vs 15 module `+0x17d9c000`, libc `-0x250c8000`; run 17 vs 16 module
`+0x73c4000`, libc `+0x3a58000`; run 18 vs 17 module `-0x5d68000`, libc
`-0x2ac4000`; run 19 vs 18 module `+0x8040000`, libc `-0x6e48000`; run 20
vs 19 module `+0x430c000`, libc `-0x4168000`; run 21 vs 20 module
`-0x17ff0000`, libc `+0x25254000`.
Live client: `CLIENT-0` (run 19), `CLIENT-1` (runs 17, 20, 21), `CLIENT-2`
(run 18); `CLIENT-PICK` gives `delta=0xccb60|tableOk=1`.

| Field | 14.42 delta from VT |
|---|---|
| `wk_client_ap` | `+0xccde8` |
| fake client vtable (`CSSFontFaceSet`) | `+0xccb60` |
| `clientAP - fakeVt` | `0x288` |
| observer wrapper vtable (`fr_function_ap`) | `-0x366f8` |
| slot 4 (`wk_client_font_property_changed` / `wk_ret`) | `-0x31971c8` |
| callable table candidate (`functionAP - 0x8180`) | `-0x3e878` |
| callable table slots 0 / 1 / 2 | `-0x31971c8` / `-0x30dbdf8` / `-0x29a9078` |

GOT scan: the 31-entry libkernel cluster has span `0x478e0` (same as 14.20)
at VT slots `0x1d2930..0x1d2a38` (first `0x1d2980`, values change with
ASLR). With GOT base delta `0x1d0000` it sits at GOT+`0x2930..0x2a38`, near
the 14.20 errno slot `0x2950`/strerror `0x2970`. The 14.20 setjmp slot
`0x3e38` reads 0, so the probe searches the GOT.

## Run 5 and run 6 GOT facts (14.42)

Probe v6 ran on two boots (libc base `0x800808000` / `0x80e888000`); the
cluster, bands and 10 libc-band `0x50` pairs agree (`analysis/got-runs.md`).
Candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`, `longjmp` libc+`0x5de70`
@ GOT+`0x2a40`) is the pair probe v12 tested; it works (runs 14-21).
Candidate E hi is `strerror`.

## Risks and limits

- **Runs 5-8 and 14-21 passed restoration** (runs 14-21: `ok=1`, `op=7`).
  Runs 9-13 died in a trigger (stage vtable copies; v11 relay step).
- **FontRanges entry may be patched.** If 14.42 patched the reentrancy bug,
  Stage 1/2 stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`.
- **Text is execute-only.** `.text` reads kill the WebProcess, so gadget RVAs
  cannot be measured here. The libkernel syscall gadget can still come from
  the lowest libkernel import pointer plus 7, as in 14.20.
- **GOT base is a candidate.** `0x1d0000` comes from the libkernel cluster.
- **Candidate D and the callable table worked in runs 14-21 (eight boots).**
  The other nine libc-band pairs are untested (`0x50` apart; change
  `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js`). A wrong table or
  pair can kill the WebProcess; the last sync mark names the step.
- **WebProcess is one-shot.** Reopen the User's Guide page for a new run.

## Next steps after the log

1. **Done in runs 14-21 (probe v12, eight boots).** The K1 trigger, callable
   table, candidate D `setjmp`/`longjmp` and CF+`0x58` restore are proven
   on 14.42; v12 needs no code change.
2. Fill `src/firmware/offsets/14.42.js` with the VT-anchored deltas (runs
   5-21 agree). Keep `calibrated: false` until the base and remaining
   values are confirmed.
3. Get 14.42 WebKit gadget RVAs from a readable image or other code-pointer
   source (`.text` is execute-only).
4. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention,
   then to 14.42 kernel offsets.

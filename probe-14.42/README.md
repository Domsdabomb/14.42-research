# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not calibrated yet (`calibrated: false`).**
Ten 14.42 console runs completed Stage 1/2 and the object-graph walk. Runs
5 and 6 (probe v6) completed the 1 MiB GOT scan (`VERDICT MEASURE_OK
cycles=71`). Probe v7 (`k1-fixture-v7.js`, `k1-locate-v7.js`,
`k1-test-v7.js`) ported the 14.20 K1 trigger (stage buffer, `locate_stage`,
fake graph at CF+`0x58`, callable object) and tested one libc-band
setjmp/longjmp pair (candidate D). Run 7 reached the K1 test: no jmp_buf
(`MEASURE-K1-SJ ok=0`), CF+0x58 restored ok. Run 8 (probe v7 plus the `time`
self-test) gave `MEASURE-K1-DIAG time=0`, abort `K1_DIAG_NO_CALL`. Run 9
(probe v8) stopped after `MEASURE-K1-DIAG-GOT` (`time=0x8002f4cb0`,
cycles=118) and all 1109 GOT dumps; v8 also preset `m_callback` to
`callable` exact, which is wrong: WebKit 2.42 `WeakHashSet::forEach` builds
a `WeakPtr` whose ref adds 1 at `graph+0xb0`. Run 10 (probe v9) stopped
after `K1-SYNC-REACH kind=sa|cycles=121`: the WebProcess died inside the
first reach trigger (fake client vtable copy at `graph+0x500`). Runs 9 and
10 died with a stage vtable copy; run 8 with the real fake client vtable
(`fr_fake_client_vt`) survived the trigger. Probe v10 keeps the file names
`k1-diag-v8.js`/`k1-test-v8.js`, uses only the real fake client vtable, and
tests the relay without a libc call: callable slot 2 is the real client
`ref`, so a hit moves a stage word from `0x21` to `0x22`.

Text scanning is disabled: WebKit `.text` is execute-only, so every text read
kills the WebProcess (runs 3 and 4 stopped at the first text chunk).
`src/main.js` loads `core.js`, the firmware tables, `fontseg-1442.js`,
`got-scan-v6.js`, `k1-fixture-v7.js`, `k1-locate-v7.js`, `k1-diag-v8.js`,
`k1-test-v8.js`. `got-scan-v6.js` replaces `fr_scan_got()` (external entries
outside the dump window, all `0x50` pairs, the `0x50` partners of `0x2828`,
value clusters). `k1-test-v8.js` overrides `fr_sync_cycle` (captures the
cycle-5 target FontFace) and `fr_scan_got` (v6 scan, then the K1 test).
`k1-test-v7.js` stays in the repo but is not loaded. No 14.42 calibration is
committed yet. All placeholders stay `calibrated: false`.

This bundle uses the same `CSSSegmentedFontFace::fontRanges()` UAF entry as
PR #415 (`payloads/14.20-full`), but stops after calibration values and one
setjmp/longjmp test. It does **not** run the 14.20 native chain; that needs
14.42 kernel offsets and gate checks.

## What the probe does

1. Runs Stage 1 and Stage 2 of the 14.20 `fontRanges` entry unchanged in
   size (848-byte bucket / 824-char LChar string / P45 fake vector).
   `MEASURE-FA` is the Stage-1 leak; `MEASURE-VT` is the Stage-2
   `CSSFontAccessor` vtable pointer, the anchor for all offsets below.
2. Walks the live `CSSFontFace` client / observer / wrapper / function object
   graph without a hardcoded 14.20 vtable RVA. It accepts the CSSFontFaceSet
   client whose observer HashTable header is valid.
3. Reads the FontFace client vtable, CSSFontFaceSet client vtable, observer
   wrapper vtable and their slots, and dumps the candidate callable function
   table `0x8180` below the observer wrapper vtable
   (`MEASURE-FUNCTION-TABLE-CAND`).
4. Scans the VT-anchored GOT window (`VT + 0x100000 .. VT + 0x200000`, one
   1 MiB chunk) for pointers into `0x800000000..0x900000000` outside the
   WebKit image (`VT + 0x200000` crashed the WebProcess on run 1 and is not
   scanned). It logs the libkernel cluster, the 14.20 GOT qwords for base
   delta `0x1d0000`, external pointers in GOT+`0x0..0x6000`, entries outside
   that range and `0x50` value pairs. No extra cycles.
5. **No text scan.** `.text` reads fault and kill the WebProcess; the probe
   logs `MEASURE-TEXT-SKIP` and finishes the scan at about 71 cycles.
6. **K1 trigger test (probe v10, files `k1-diag-v8.js`/`k1-test-v8.js`).**
   On top of the v6 scan: reads candidate D slots fresh, builds the `0x20000`
   stage buffer (14.20 TTF, signature `0x300`, nonce `0x2d0`), adds the stage
   and target FontFaces to `font_sets[1]`, locates the stage backing through
   CF+`0x58`, probes `FontFace.sizeAdjust` (`MEASURE-K1-ATTR`), writes the
   14.20 fake graph at CF+`0x58` (counts restored) and reads it back
   (`MEASURE-K1-WIRE`). No libc call before the setjmp step. Callable wrapper
   `W` = stage `g+0x400`; its fake vtable = stage `g+0x600` (slot0/slot1 =
   empty stub `-0x31971c8`, slot2 = callee). The graph keeps
   `W64(0xb0, W - 1)`: the `WeakPtr` ref in `WeakHashSet::forEach` adds 1, so
   `m_callback` = `W` during the callback.
   - Step 1 `MEASURE-K1-RELAY-REF` (trigger `sa`): real fake client vtable
     `fr_fake_client_vt`, call slot2 = real client `ref` (slot 6). A hit
     runs `observer()` -> `Function::call` -> `ref(rdi=W)` and moves the u32
     at `W+0x10` from `0x21` to `0x22` (`arg10=0x22`). Also: `c28` = fake
     client `m_refCount` (`graph+0x28`), `g78`/`g7c` = fake observers
     op/max (`512` -> `2`, `0` -> `1` if `forEach` ran), `cfOp`/`cfMax` =
     CF+`0x60`/`0x64` read through P45 (`1`/`2` if `iterateClients` ran),
     `gb0ok=1` if the preset is back to `W - 1`.
   - Step 2 `MEASURE-K1-SJ` (trigger `display`): call slot2 = candidate
     `setjmp`; `setjmp(rdi=W)` writes the FreeBSD jmp_buf at `W` (`+0` rip,
     `+8` rbx, `+0x10` rsp, `+0x18` rbp, `+0x20..+0x38` r12..r15, `+0x40`
     x87 cw, `+0x44` mxcsr, `+0x48..` sigset). `ok=1` if rip is module-like
     or lib, rsp and mxcsr are non-zero, cw is `0x037f` or `0x0340..`.
   - Step 3 `MEASURE-K1-LJ-PRE`/`-LJ-POST` (trigger `display`, same JS helper
     `k1_do_fire`, so the saved stack is reused): call slot2 = candidate
     `longjmp`, jmp_buf at `W` kept. `returned=1` means the setter returned
     to JS. Step 3 is skipped (`MEASURE-K1-SKIP`) if step 2 gave `ok=0`.
   - Fallback (`MEASURE-K1-PROBE` 4A..4E, only if step 1 misses): stage
     vtable copy at `g+0x600`: all-stub (4A), slot7 = real `deref` (4B),
     slot4 = `ref` (4C), slot6 = `ref` (4D), slot4+slot6 = `ref` (4E);
     triggers `display`, `display`, `ur`, `sa`, `display`. Expected `c28`:
     4A `0x100`, 4B `0xFF`, 4C `0x101`, 4D `0x101`, 4E `0x102`.
   - Sync-XHR marks `K1-SYNC-1`/`K1-POST-1`, `-2`/`-POST-2`, `-3`/`-POST-3`
     and `K1-SYNC-4A`..`K1-POST-4E` go to `/beacon/<tag>` before and after
     each trigger: the host log keeps the last mark on a crash.
   Triggers: `sizeAdjust` `'110%'`/`'111%'`, `display` `'block'`/`'swap'`,
   `unicodeRange` `'U+0-10FFFF'`/`'U+1-10FFFE'`; each setter calls
   `fontPropertyChanged(face)`. CF+`0x58` is restored after. Do not set
   `target.family` while the packed graph is live: WebKit 2.42
   `CSSFontFace::setFamilies` calls `fontPropertyChanged(face, oldFamily)`
   even for the same string, which touches the fake `m_facesLookupTable`
   (`graph+0x40`, value `0x10`).

The corrupted string has `m_length ~0x10FFFF`: one P45 redirect reads at
most about 1 MiB. The 256-cycle limit covers the scans and the K1 test
(run 8 reached `fr_stage=133`). No ELF-base scan is done: reads below the
base crash the WebView, and the 14.42 base RVA is a guess.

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
  src/measure/k1-locate-v7.js         probe v7 K1 helpers + locate_stage
  src/measure/k1-test-v7.js           probe v7 test (not loaded)
  src/measure/k1-diag-v8.js           probe v10 attr probe, sync marks, step helpers
  src/measure/k1-test-v8.js           probe v10 test + candidate D
  analysis/analyze.py                 run 5 GOT dump analyzer
  LICENSE                 MIT (14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html` and the Stage 1/2
mechanics come from PR #415 (`payloads/14.20-full`, MIT); the measurement
walk, GOT scan, K1 port and candidate test are new for 14.42.

## Requirements and quick start

- Retail PS5 on **firmware 14.42 only** (the page refuses other versions).
- PC on the same LAN: Python 3, `openssl`, root/sudo for UDP 53 and TCP 443;
  PS5 DNS points at the PC. No PSN account or server is needed.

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
| `MEASURE-K1-GOT`, `-LOCATE`, `-ATTR` | Candidate D slots; stage backing via CF+`0x58`; `sizeAdjust` exposure (`hasSA`), setter check (`throw`), `hasDisplay`, `hasUR`. |
| `MEASURE-K1-WIRE`, `-RESTORE`, `-VT` | Fake graph written/read back (counts restored); final restore; stub delta, fake client s4/s6/s7, `W`, stage vtable. |
| `K1-SYNC-1`, `K1-POST-1`, `MEASURE-K1-RELAY-REF` | Relay (real fake client vtable, slot2 = client `ref`): `arg10` (`0x22` = relay works), `c28`, `g78`/`g7c`, `gb0ok`, `cfOp`/`cfMax`, `err`. |
| `K1-SYNC-2`, `K1-POST-2`, `MEASURE-K1-SJ` | setjmp: `rip`, `rbx`, `rsp`, `rbp`, `r12`..`r15`, `q8`, `cw`, `mx`, `c28`, `cfOp`/`cfMax`, `ok`, `err`. |
| `MEASURE-K1-LJ-PRE`, `K1-SYNC-3`, `K1-POST-3`, `MEASURE-K1-LJ-POST` | longjmp: saved `rip`/`rsp`, then `returned=1`, `c28`, `cfOp`/`cfMax`, `err`. |
| `MEASURE-K1-SKIP`, `K1-SYNC-4A`..`K1-POST-4E`, `MEASURE-K1-PROBE` | `setjmp ok=0` skip; fallback stage-vtable probes (`c28`, `cfOp`/`cfMax`, `err`). |
| `MEASURE-K1-RESULT`, `-ABORT`, `MEASURE-DONE`, `VERDICT` | Final K1 summary (`relayOk`, `sjOk`, `rip`, `rsp`, `cw`, `mx`, `ljTried`); failed step; final cycles/result. |

All deltas are relative to the `MEASURE-VT` pointer (`hit - VT`). Negative
deltas mean the address is below VT.

## 14.20 reference deltas

Sanity check only (verified 14.20 bundle, **not** 14.42; VT `0x71a08f0`):
`wk_client_ap 0xcd2a0`, `wk_fake_client_vtable 0xcd018` (gap `0x288`), slot 4
`wk_ret -0x317f1a0`, wrapper vtable `-0x36200`, `wk_function_ap -0x3e380`,
`wk_function_slot2 -0x299faf0`, `GOT_OFFSET 0x1cf000`. The probe assumes none
of these for 14.42.

## 14.42 measured deltas so far

From the 2026-12-22 console runs (walk plus GOT scan; runs 5, 6, 8 and 10
agree). All are deltas from `VT`.

Run 10 (probe v9) facts: VT `0x8218f8de8`; CF `0x100027b3c0`; stage table
`0x10008910a0`, `vecSize=2`; `K1-WIRE` origOp 7 / origMax 1024;
`K1-DIAG-GOT` time `0x839118cb0` (libc base `0x8390b4000`); `K1-GOT` setjmp
`0x839111e20` / longjmp `0x839111e70`; `K1-VT` stub `-0x31971c8`;
`K1-SYNC-REACH` cycles=121, then no K1 beacon.

| Field | 14.42 delta from VT |
|---|---|
| `wk_client_ap` | `+0xccde8` |
| fake client vtable (`CSSFontFaceSet`) | `+0xccb60` |
| `clientAP - fakeVt` | `0x288` |
| observer wrapper vtable (`fr_function_ap`) | `-0x366f8` |
| slot 4 (`wk_client_font_property_changed` / `wk_ret`) | `-0x31971c8` |
| callable table candidate (`functionAP - 0x8180`) | `-0x3e878` |
| callable table slots 0 / 1 / 2 | `-0x31971c8` / `-0x30dbdf8` / `-0x29a9078` |

GOT scan: the 31-entry libkernel import cluster has span `0x478e0` (same as
14.20) at VT slots `0x1d2930..0x1d2a38` (first entry `0x1d2980`); values
change with ASLR per boot. With GOT base delta `0x1d0000` it sits at
GOT+`0x2930..0x2a38`, around the 14.20 errno slot `0x2950` and strerror
slot `0x2970`. 14.42 does not use the 14.20 setjmp slot `0x3e38` (reads 0)
or longjmp slot `0x2828` (another band, not libc), so the probe searches the
GOT for the real pair.

## Run 5 and run 6 GOT facts (14.42)

All slot numbers are relative to GOT base delta `0x1d0000` from VT. Run 6
is probe v6 on a new boot (VT `0x83a2ccde8`).

| Item | Run 5 | Run 6 |
|---|---|---|
| external entries in GOT+`0x0..0x6000`; last entry | 996; GOT+`0x3c20` | 1054; GOT+`0x3c20` |
| noise entries (`0x8000000xx`); outside-window real entries | 144; 4 | 144; 4 |
| libc base (candidate, from known RVAs) | `0x800808000` | `0x80e888000` |
| lowest libc / memcpy / time | `0x490`@`0x19b8` / `0x5ad80`@`0x3bf0` / `0x64cb0`@`0x2018` | same |
| libc value clusters | 160 + 56 | 160 + 56 |
| `0x50` value pairs (all / libc band) | 34 unique, 36 slot pairs / 10 | 42 unique, 44 slot pairs / 10 |
| slot `0x2828` (14.20 longjmp) | `0x82e653d90` | `0x80a1d3d90` |
| slots `0x3e38`, `0x46f8`, `0x4fd0`; slot `0x3428` | 0; not libkernel | 0; not libkernel |

Run 6 extra external entries: `0x1b268@0x880858740`,
`0x272a8@0x880997dc0`, `0x272d0@0x880995b00`, `0x27390@0x880808020`.
Counts differ per boot: `fr_is_module_like()` drops a library near WebKit
(ASLR). The cluster, bands and 10 pairs agree in both runs.

Libc-band `0x50` pairs (lo RVA@GOT slot -> hi RVA@GOT slot): A
`0x4ef0@0x1918` -> `0x4f40@0x3a88`; B `0x167e0@0x1960` -> `0x16830@0xbc0`,
`0x1570`; C `0x427d0@0x1930` -> `0x42820@0x2198`; D `0x5de20@0x2a68` ->
`0x5de70@0x1438`, `0x2a40`; E `0x7b5a0@0x15f8` -> `0x7b5f0@0x1998`; F
`0xda410@0x2158` -> `0xda460@0x2180`; G `0xdcfd0@0x1808` -> `0xdd020@0x2110`;
H `0xdd0b0@0x15a8` -> `0xdd100@0x1580`; I `0xdd100@0x1580` -> `0xdd150@0x2220`;
J `0xdf000@0x3ad0` -> `0xdf050@0x2298`.

Notes:

- The 14.42 libc band fits `libSceLibcInternal`: 14.00 memcpy RVA `0x5ad80`,
  text size `0x128000`; the 14.20 WebKit setjmp/longjmp imports sit in that
  module. The 10 pairs are in this band.
- PS5 `libc` setjmp/longjmp pairs are `0x50` apart: 14.10 `libc.prx`
  `0xb0020`/`0xb0070`, 14.20 GOT slots `0x3e38`/`0x2828` (verified by
  behavior). The 14.42 `libc.prx` offsets are not known; the GOT table has
  1058 real entries and ends at `0x3c20`. The 14.00/14.23 JSC low12 hint
  (`0x530`/`0xf20`) matches no libc-band value.

## Risks and limits

- **Runs 5, 6, 7 and 8 passed restoration.** Run 8 ran probe v7 to
  `K1_DIAG_NO_CALL` (`time=0`, `cycles=133`, restore ok=1). Run 9 (probe v8)
  stopped after `MEASURE-K1-DIAG-GOT` (cycles=118); run 10 (probe v9)
  stopped after `K1-SYNC-REACH kind=sa|cycles=121`. Both used a stage copy
  of the client vtable; probe v10 uses one only in the fallback.
- **FontRanges entry may be patched.** If 14.42 patched the reentrancy bug,
  Stage 1/2 stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`.
- **Text is execute-only.** `.text` reads kill the WebProcess, so gadget RVAs
  cannot be measured here. The libkernel syscall gadget can still come from
  the lowest libkernel import pointer plus 7, as in 14.20.
- **GOT base is a candidate.** `0x1d0000` is inferred from the libkernel
  cluster; the dump and pair search should confirm it.
- **setjmp/longjmp pair is not confirmed.** Ten libc-band pairs are `0x50`
  apart. Probe v10 tests candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`,
  `longjmp` libc+`0x5de70` @ GOT+`0x2a40`): step 2 must write a plausible
  FreeBSD jmp_buf at `W` (rip module-like or lib, rsp nonzero, x87 cw
  `0x037f`, mxcsr nonzero), then step 3 must return to JS
  (`MEASURE-K1-LJ-POST returned=1`). A wrong candidate can kill the
  WebProcess; the last `K1-SYNC-*`/`K1-POST-*` mark names the step. Change
  `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js` for another pair.
- **SVG/WebView process is one-shot.** Close the User's Guide page after the
  run to tear down the WebProcess; reload the page for a new run.
- **No kernel work.** This probe never touches the kernel. It gives userland
  WebKit pointers, GOT candidates and one setjmp/longjmp test only.

## Next steps after the log

1. Run probe v10 (copy `k1-locate-v7.js`, `k1-diag-v8.js` and
   `k1-test-v8.js` to the PC folder) and send `beacons.log`. Read in order:
   `K1-VT`, `MEASURE-K1-RELAY-REF`/`K1-POST-1` (`arg10`, `c28`, `g78`,
   `g7c`, `cfOp`, `cfMax`), `MEASURE-K1-SJ`/`K1-POST-2` (`rip`, `rsp`,
   `cw`, `mx`, `ok`), `MEASURE-K1-LJ-POST`/`K1-POST-3`,
   `MEASURE-K1-PROBE`/`K1-POST-4A`..`4E`, `K1-RESTORE`, `K1-RESULT`. The
   last `K1-SYNC-*` or `K1-POST-*` mark names the trigger that killed the
   WebProcess.
   - `arg10=0x22`: the observer relay and the callable work.
   - `arg10=0x21` with `cfOp=1|cfMax=2`: `iterateClients` reached the fake
     client; the observer step did not call the callable.
   - `arg10=0x21` with `cfOp`/`cfMax` unchanged: the trigger did not run
     `iterateClients`. Fallback `4A`..`4E` `c28` values show which client
     slots are called.
2. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or RVAs
   once the base is confirmed) after cross-boot agreement.
3. Get 14.42 WebKit gadget RVAs from a readable image or another code-pointer
   source (`.text` is execute-only).
4. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention,
   then to 14.42 kernel offsets (separate kernel measurement needed).

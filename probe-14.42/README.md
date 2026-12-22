# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not calibrated yet (`calibrated: false`).**
Eight 14.42 console runs completed Stage 1/2 and the object-graph walk. Runs
5 and 6 (probe v6) completed the 1 MiB GOT scan and ended with `VERDICT
MEASURE_OK cycles=71`. Probe v7 (`k1-fixture-v7.js`, `k1-locate-v7.js`,
`k1-test-v7.js`) ported the 14.20 K1 trigger (stage buffer, `locate_stage`,
fake graph at CF+`0x58`, callable object) and tested one libc-band
setjmp/longjmp pair (candidate D). Run 7 reached the K1 test: candidate D
gave no jmp_buf (`MEASURE-K1-SJ ok=0`), CF+0x58 restored ok. Run 8 (probe v7
plus the `time` self-test) gave `MEASURE-K1-DIAG time=0`, abort
`K1_DIAG_NO_CALL`, restore ok=1: the trigger did not reach the callable.
Probe v8 (`k1-diag-v8.js`, `k1-test-v8.js`) isolates where the trigger
stops before the setjmp test. v8 is committed, not yet run.

Facts from runs 5 and 6:

- 31-entry libkernel import cluster: VT-relative slots `0x1d2930..0x1d2a38`.
  With GOT base delta `0x1d0000` (14.20: `0x1cf000`) that is GOT+
  `0x2930..0x2a38`. External import table ends at GOT+`0x3c20`.
- 14.42 libc band: base `0x800808000` (run 5) / `0x80e888000` (run 6), two
  value clusters (160 + 56). Known RVAs: libc+`0x490` @ `0x19b8`,
  libc+`0x5ad80` (memcpy) @ `0x3bf0`, libc+`0x64cb0` (time) @ `0x2018`;
  fits `libSceLibcInternal` (14.00 memcpy `0x5ad80`, text `0x128000`).
- 10 libc-band `0x50` pairs (A-J below), repeated in run 6. None confirmed.
- 14.20 slots that moved or read zero in 14.42: `0x2828` holds a pointer in
  another band with no `0x50` partner; `0x3e38`, `0x46f8`, `0x4fd0` read 0;
  `0x3428` is not a libkernel pointer.

Text scanning is disabled: WebKit `.text` is execute-only, so every text read
with this primitive kills the WebProcess (runs 3 and 4 stopped at the first
text chunk). `src/main.js` loads, in order: `core.js`,
`firmware/offsets/14.42.js`, `firmware/calibration/14.42.js`,
`measure/fontseg-1442.js`, `measure/got-scan-v6.js`, `measure/k1-fixture-v7.js`,
`measure/k1-locate-v7.js`, `measure/k1-diag-v8.js`, `measure/k1-test-v8.js`.
Probe v6 adds `got-scan-v6.js`: it replaces `fr_scan_got()` and logs the real
external entries outside the dump window, all `0x50` pairs over all external
entries, the `0x50` partner slots of the `0x2828` value, and all value
clusters. Probe v8 overrides `fr_sync_cycle` (captures the cycle-5 target
FontFace) and `fr_scan_got` (runs the v6 scan, then the K1 test).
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
   WebKit image (the next window, `VT + 0x200000`, crashed the WebProcess on
   run 1, so it is not scanned). From the same bytes it logs the libkernel
   cluster, the 14.20 GOT qwords for base delta `0x1d0000`, external
   pointers in GOT+`0x0..0x6000`, entries outside that range and `0x50`
   value pairs. No extra cycles.
5. **No text scan.** `.text` reads fault and kill the WebProcess; the probe
   logs `MEASURE-TEXT-SKIP` and finishes the scan at about 71 cycles.
6. **K1 trigger test (probe v8).** On top of the v6 scan: reads candidate D
   slots fresh, builds the `0x20000` stage buffer (14.20 TTF, signature at
   `0x300`, nonce at `0x2d0`), adds the stage FontFace and target FontFace to
   `font_sets[1]`, locates the stage backing through CF+`0x58`, probes
   `FontFace.sizeAdjust` (`MEASURE-K1-ATTR`: `hasSA`, setter parse check),
   writes the 14.20 fake callback graph at CF+`0x58` (counts restored),
   checks callable slot 2 (`apTable + 0x10`, delta `-0x29a9078`), reads libc
   `time` at GOT+`0x2018`, and runs two diagnostics in `k1-diag-v8.js`:
   - `MEASURE-K1-REACH`: stage copy of the fake client vtable (`graph+0x500`),
     slot4/slot6 = empty stub (`-0x31971c8`), slot7 = `time`. `time` runs as
     the client `deref` with `rdi = client` and writes the epoch at
     `graph+0x18`; `reached=1` proves `iterateClients` used the fake client.
   - `MEASURE-K1-RELAY`: real fake client vtable, observer `m_callback` =
     `callable` exact (not `callable - 1`), working trigger (`display`,
     fallback `sizeAdjust`); `time(buf)` must write the epoch at
     `K1_JMPBUF_ORIG`; `ok=1` proves the callable table and relay.
   Triggers: `display` `'block'`/`'swap'`, `unicodeRange`
   `'U+0-10FFFF'`/`'U+1-10FFFE'`, `sizeAdjust` `'110%'`/`'111%'` (only when
   exposed); each setter calls `fontPropertyChanged(face)`. No relay →
   abort `K1_RELAY_FAIL`. After a relay hit, the setjmp step repacks the
   graph with `m_callback = callable`, callable `[0]=apTable`, `[8]=bufAddr`,
   `[0x10]=sjAddr`, fires the trigger (`MEASURE-K1-PRE` → `MEASURE-K1-SJ`),
   then writes `ljAddr` and fires again (`MEASURE-K1-LJ-PRE`/`-POST`).
   CF+`0x58` is restored after. Do not set `target.family` while the packed
   graph is live: WebKit 2.42 `CSSFontFace::setFamilies` calls
   `fontPropertyChanged(face, oldFamily)` even for the same string, which
   touches the fake `m_facesLookupTable` (`graph+0x40`, value `0x10`).
   Run 8 facts (vtable slots, `time=0x83f390cb0`) are in the comments of
   `src/firmware/offsets/14.42.js`.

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
  src/measure/k1-diag-v8.js           probe v8 attr probe, reach/relay tests
  src/measure/k1-test-v8.js           probe v8 test + candidate D
  analysis/analyze.py                 run 5 GOT dump analyzer
  LICENSE                 MIT (14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html`, and the Stage 1/2
mechanics come from PR #415 (`payloads/14.20-full`, MIT). The measurement
walk, GOT scan, K1 port, and candidate test are new for 14.42.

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
...` (5-minute timeout). The host prints every beacon and appends JSON lines
to `probe-14.42/beacons.log`; send `beacons.log` back. `host.py` creates
`certs/localhost.pem` with `openssl` on first start.

## Beacons to review

| Beacon | Meaning |
|---|---|
| `MEASURE-VT` / `MEASURE-ANCHOR` | Stage-2 anchor pointer (absolute). |
| `MEASURE-FA`, `MEASURE-CF` | Stage-1 leak and `CSSFontFace` backing pointer. |
| `MEASURE-CLIENT-*`, `MEASURE-CLIENT-PICK` | Client objects, vtable pointers, `vtDelta`, observer table shape, pick. |
| `MEASURE-OBSERVER*`, `MEASURE-WRAPPER*`, `MEASURE-REAL-K-*` | Observer/wrapper walk; `REAL-K` fields. |
| `MEASURE-FUNCTION-AP`, `MEASURE-WRAPPER` | Observer wrapper vtable, `clientAP`, `clientAPDelta`, backing/promise. |
| `MEASURE-CLIENT-VTABLE`, `MEASURE-FAKE-CLIENT-VTABLE`, `MEASURE-FUNCTION-VTABLE` | 8/8/6 vtable slots as deltas from VT; client slot 4 is the `wk_client_font_property_changed` candidate. |
| `MEASURE-FUNCTION-TABLE-CAND` | Non-zero qwords around the candidate callable table (`functionAP - 0x8180`), deltas from VT. |
| `MEASURE-RELATIONS` | Summary: `clientAP - fakeClientVt`, slot-4 delta, function-vtable delta. |
| `MEASURE-GOT-WIN/CHUNK/CL-*/EXT-*`, `MEASURE-GOT-BEST`, `MEASURE-LK-CL-*` | GOT window summary, clusters, entries `slotDelta@value`, libkernel cluster. |
| `MEASURE-GOT-Q-LOW/MID/HI`, `MEASURE-GOT-BASE` | Qwords at 14.20 GOT slots, base delta candidate. |
| `MEASURE-GOT-DUMP-*`, `MEASURE-GOT-EXTREST*`, `MEASURE-GOT-PAIR*`, `MEASURE-GOT-PAIR50*`, `MEASURE-GOT-LJ` | GOT dump, outside-window entries, value pairs, 0x50 pairs, `0x2828` partner slots. |
| `MEASURE-TEXT-SKIP` | Text scan disabled because WebKit `.text` is execute-only. |
| `MEASURE-K1-GOT` | Candidate D slots read fresh: setjmp `0x2a68`, longjmp `0x2a40`, delta, lib flag. |
| `MEASURE-K1-LOCATE` | Stage backing located through CF+`0x58`: table/set/face/backing, nonce check. |
| `MEASURE-K1-ATTR` | `sizeAdjust` exposure (`hasSA`), setter parse check (`throw`), `hasDisplay`, `hasUR`. |
| `MEASURE-K1-WIRE`, `MEASURE-K1-RESTORE` | Fake graph written at CF+`0x58` (counts restored) and read back; final restore check. |
| `MEASURE-K1-DIAG-GOT` | `time` at GOT+`0x2018`. |
| `MEASURE-K1-REACH`, `-REACH-UR`, `-REACH-SA` | Fake client vtable probe: `v` = qword at `graph+0x18` after the trigger, `reached=1` if it is an epoch. |
| `MEASURE-K1-RELAY`, `-RELAY-SA` | Real fake client vtable, `m_callback = callable` exact: `w` (offset), `time` at `buf`, `src`, `ok`. |
| `MEASURE-K1-PRE` | Before the setjmp trigger: candidate, buffer, callable, apTable, slot2. |
| `MEASURE-K1-SJ` | Captured jmp_buf: rip, rsp, rbx, rbp, x87 cw, mxcsr, slot2, `rip-slot2`, `ok`. |
| `MEASURE-K1-LJ-PRE`, `-LJ-POST` | Before the longjmp trigger, and after the setter returns to JS. |
| `MEASURE-K1-RESULT`, `-ABORT` | Final K1 summary, or the failed step (`K1_RELAY_FAIL` = no relay; `K1_SJ_CAPTURE` = candidate miss). |
| `MEASURE-DONE` / `VERDICT` | Final cycle count and result. |

All deltas are relative to the `MEASURE-VT` pointer (`hit - VT`). Negative
deltas mean the address is below VT.

## 14.20 reference deltas

For sanity checking only (from the verified 14.20 bundle; **not** 14.42
values; VT `0x71a08f0`): `wk_client_ap 0xcd2a0`, `wk_fake_client_vtable
0xcd018` (gap `0x288`), slot 4 `wk_ret -0x317f1a0`, observer wrapper vtable
`-0x36200`, offset table `wk_function_ap -0x3e380`, `wk_function_slot2
-0x299faf0`, `GOT_OFFSET 0x1cf000`. 14.20 gadget deltas (not repeated here)
come from the PR #415 bundle. The probe does not assume these match 14.42.

## 14.42 measured deltas so far

From the 2026-12-22 console runs (walk plus GOT scan; runs 5, 6 and 8 agree).
All are deltas from `VT`.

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
14.20) and occupies VT-relative slots `0x1d2930..0x1d2a38` (first entry at
`0x1d2980`). Its values change with ASLR per boot. With GOT base delta
`0x1d0000`, the cluster sits at GOT+`0x2930..0x2a38`, around the 14.20 errno
slot `0x2950` and strerror slot `0x2970`. 14.42 does not use the 14.20
setjmp slot `0x3e38` (reads 0) or longjmp slot `0x2828` (holds a pointer in
another band, not libc), so the probe searches the GOT for the real pair.

Hypothesis: VT RVA `0x71a0de8` gives `wk_client_ap 0x726dbd0`, fake vtable
`0x726d948`, wrapper vtable `0x716a6f0`, slot 4 `0x4009c20`, callable table
`0x7162570`, GOT `0x7370de8`. Not verified.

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
Counts differ per boot because `fr_is_module_like()` drops a library near
WebKit (ASLR). The cluster, bands and 10 pairs agree in both runs.

Libc-band `0x50` pairs (lo = setjmp candidate, hi = longjmp candidate):

| ID | lo RVA, slot | hi RVA, slot |
|---|---|---|
| A | `0x4ef0` @ `0x1918` | `0x4f40` @ `0x3a88` |
| B | `0x167e0` @ `0x1960` | `0x16830` @ `0xbc0`, `0x1570` |
| C | `0x427d0` @ `0x1930` | `0x42820` @ `0x2198` |
| D | `0x5de20` @ `0x2a68` | `0x5de70` @ `0x1438`, `0x2a40` |
| E | `0x7b5a0` @ `0x15f8` | `0x7b5f0` @ `0x1998` |
| F | `0xda410` @ `0x2158` | `0xda460` @ `0x2180` |
| G | `0xdcfd0` @ `0x1808` | `0xdd020` @ `0x2110` |
| H | `0xdd0b0` @ `0x15a8` | `0xdd100` @ `0x1580` |
| I | `0xdd100` @ `0x1580` | `0xdd150` @ `0x2220` |
| J | `0xdf000` @ `0x3ad0` | `0xdf050` @ `0x2298` |

Notes:

- The 14.42 libc band fits `libSceLibcInternal`: 14.00 memcpy RVA `0x5ad80`
  and text size `0x128000`; the 14.20 WebKit setjmp/longjmp imports sit in
  that module. The 10 pairs are in this band.
- Measured PS5 `libc` pairs are `0x50` apart: 14.10 `libc.prx` setjmp
  `0xb0020` / longjmp `0xb0070`, and 14.20 GOT slots `0x3e38` / `0x2828`
  (verified by behavior). The 14.42 `libc.prx` offsets are not known. The
  14.42 GOT table has 1058 real entries and ends at `0x3c20`. The
  14.00/14.23 JSC low12 hint (`0x530`/`0xf20`) matches no libc-band value.

## Risks and limits

- **Runs 5, 6 and 8 passed restoration.** Run 8 ran probe v7 to
  `K1_DIAG_NO_CALL` (`time=0`, `cycles=133`, restore ok=1).
- **FontRanges entry may be patched.** If 14.42 patched the reentrancy bug,
  Stage 1/2 stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`.
- **Text is execute-only.** `.text` reads kill the WebProcess, so gadget RVAs
  cannot be measured here. The libkernel syscall gadget can still come from
  the lowest libkernel import pointer plus 7, as in 14.20.
- **GOT base is a candidate.** `0x1d0000` is inferred from the libkernel
  cluster position; the dump and pair search are meant to confirm it.
- **setjmp/longjmp pair is not confirmed.** Ten libc-band pairs are `0x50`
  apart. Probe v8 tests candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`,
  `longjmp` libc+`0x5de70` @ GOT+`0x2a40`) through the K1 trigger: `setjmp`
  must write a plausible FreeBSD jmp_buf (rip near slot2, rsp nonzero, x87
  cw `0x037f`, mxcsr nonzero), then `longjmp` on the same buffer must return
  to JS (`MEASURE-K1-LJ-POST`). A wrong candidate can kill the WebProcess;
  the last `MEASURE-K1-*` beacon names the step that ran. To test another
  pair, change `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js`.
- **SVG/WebView process is one-shot.** After the run, close the User's Guide
  page to tear down the WebProcess. Reload the page for repeated runs.
- **No kernel work.** This probe never touches the kernel. It gives userland
  WebKit pointers, GOT candidates, and one setjmp/longjmp test only.

## Next steps after the log

1. Run probe v8 (copy `src/main.js`, `src/measure/k1-diag-v8.js`,
   `src/measure/k1-test-v8.js` to the PC folder) and send `beacons.log`.
   Read in order: `K1-ATTR` (`hasSA`), `K1-REACH` (`reached`), `K1-RELAY`
   (`ok`), `K1-PRE`, `K1-SJ`, `K1-LJ-PRE`/`-POST`, `K1-RESULT`.
   `REACH reached=0` means the fake client was not used; `RELAY ok=0` means
   the client was reached but the callable did not run (check `w`, `time`,
   `err`).
2. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or RVAs
   once the base is confirmed) after cross-boot agreement.
3. Get 14.42 WebKit gadget RVAs from a readable image or another code-pointer
   source (`.text` is execute-only).
4. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention
   and then to 14.42 kernel offsets (needs separate kernel measurement).

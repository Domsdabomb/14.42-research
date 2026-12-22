# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not calibrated yet (`calibrated: false`).**
Six 14.42 console runs completed Stage 1/2 and the object-graph walk. Run 5
and run 6 (probe v6) completed the 1 MiB GOT scan and ended with `VERDICT
MEASURE_OK cycles=71` (run 6: 331 beacons). Run 6 repeated the run 5 facts
on a new boot (VT `0x83a2ccde8`). Probe v7 (`k1-fixture-v7.js`,
`k1-locate-v7.js`, `k1-test-v7.js`) ports the 14.20 K1 trigger (stage
buffer, `locate_stage`, fake graph at CF+`0x58`, callable object) and tests
one libc-band setjmp/longjmp pair (candidate D). Run 7 reached the K1 test:
candidate D gave no jmp_buf (`MEASURE-K1-SJ ok=0`); CF+0x58 restored ok. A
`time` self-test was added after that run, not yet run.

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
with this primitive kills the WebProcess. Probe v6 adds
`src/measure/got-scan-v6.js`. `src/main.js` loads it after `fontseg-1442.js`;
it replaces `fr_scan_got()` and logs the real external entries outside the
dump window, all `0x50` pairs over all external entries, the `0x50` partner
slots of the `0x2828` value, and all value clusters. Probe v7 adds
`k1-fixture-v7.js`, `k1-locate-v7.js` and `k1-test-v7.js` (loaded after v6).
It overrides `fr_sync_cycle` (captures the cycle-5 target FontFace) and
`fr_scan_got` (runs the v6 scan, then the K1 test). No 14.42 calibration is
committed yet. All placeholders stay `calibrated: false`.

This bundle uses the same `CSSSegmentedFontFace::fontRanges()` UAF entry as
PR #415 (`payloads/14.20-full`), but stops after calibration values and one
setjmp/longjmp test. It does **not** run the 14.20 native chain (ROP/SROP,
GPU fd reclaim, ucred, sandbox, jitshm, elfldr); those need 14.42 kernel
offsets and gate checks.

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
   WebKit image. The next window (`VT + 0x200000`) crashed the WebProcess on
   the first 14.42 walk, so it is not scanned. From the same bytes it logs
   the libkernel cluster, the 14.20 GOT qwords for base delta `0x1d0000`,
   all external pointers in GOT+`0x0..0x6000`, entries outside that range,
   and `0x50`-apart value pairs. No extra cycles.
5. **No text scan.** WebKit `.text` is mapped execute-only on PS5, so a
   string-oracle read of code pages faults and kills the WebProcess (runs 3
   and 4 stopped at the first text chunk). The probe logs `MEASURE-TEXT-SKIP`
   and finishes at about 71 cycles.
6. **K1 trigger test (probe v7).** On top of the v6 scan: reads candidate D
   slots fresh, builds the `0x20000` stage buffer (14.20 TTF, signature at
   `0x300`, nonce at `0x2d0`), adds the stage FontFace and target FontFace to
   `font_sets[1]`, locates the stage backing through CF+`0x58`, writes the
   14.20 fake callback graph at CF+`0x58` (with counts restored), and calls
   the candidate through the callable object (`apTable` = `functionAP-0x8180`,
   slot 2 thunk). First a self-test calls libc `time` (GOT+`0x2018`) with
   `buf`; a non-zero qword at `buf` proves the callable ran with `rdi = buf`.
   `MEASURE-K1-SJ` shows the captured jmp_buf; the same trigger
   is then repacked with the longjmp candidate and run again
   (`MEASURE-K1-LJ-PRE` / `MEASURE-K1-LJ-POST`). CF+`0x58` is restored after.

The corrupted string has `m_length ~0x10FFFF`: one P45 redirect reads at
most about 1 MiB. The 256-cycle limit covers the scans and the K1 test
(about 71 cycles before K1).

No ELF-base scan is done: reads below the base crash the WebView, and the
14.42 base RVA is a guess. Deltas from VT avoid both.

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
  src/measure/k1-test-v7.js           probe v7 K1 trigger + candidate D test
  analysis/analyze.py                 offline run 5 GOT dump analyzer
  LICENSE                 MIT (from the 14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html`, and the Stage 1/2
mechanics come from PR #415 (`payloads/14.20-full`, MIT). The measurement
walk, GOT scan, K1 port, and candidate test are new for 14.42.

## Requirements

- Retail PS5 on **firmware 14.42 only** (the page refuses other versions).
- PC on the same LAN with Python 3, `openssl`, and root/sudo for UDP 53 and
  TCP 443; PS5 DNS points at the PC. No PSN account or server is needed.

## Quick start

```sh
cd probe-14.42
sudo python3 host.py
```

If the detected IP is wrong, run `sudo python3 host.py --ip <PC-LAN-IP>`.

On the PS5:

1. Settings > Network > Set Up Internet Connection > Advanced Settings >
   DNS Settings.
2. Primary DNS = PC LAN IP, Secondary DNS = `0.0.0.0`.
3. Open Settings > User's Guide. Accept the self-signed certificate prompt.
4. Keep the page open until the top bar shows `MEASURE_OK ...` or
   `MEASURE_FAIL ...` (5-minute timeout).

The host prints every beacon and appends JSON lines to
`probe-14.42/beacons.log`. Send `beacons.log` back for calibration.

`host.py` creates `certs/localhost.pem` with `openssl` on first start.

## Beacons to review

| Beacon | Meaning |
|---|---|
| `MEASURE-VT` / `MEASURE-ANCHOR` | Stage-2 anchor pointer (absolute). |
| `MEASURE-FA`, `MEASURE-CF` | Stage-1 leak and `CSSFontFace` backing pointer. |
| `MEASURE-CLIENT-0..3` | Client objects, vtable pointer, `vtDelta`, observer table shape. |
| `MEASURE-CLIENT-PICK` | Selected CSSFontFaceSet client vtable and delta. |
| `MEASURE-OBSERVER*`, `MEASURE-WRAPPER*`, `MEASURE-REAL-K-*` | Observer/wrapper walk; `REAL-K` fields. |
| `MEASURE-FUNCTION-AP` | Observer wrapper vtable pointer and `delta` from VT. |
| `MEASURE-WRAPPER` | `clientAP` (FontFace wrapper vtable), `clientAPDelta`, backing/promise. |
| `MEASURE-CLIENT-VTABLE` | 8 slots of `clientAP` as deltas from VT; slot 4 is the `wk_client_font_property_changed` candidate. |
| `MEASURE-FAKE-CLIENT-VTABLE` | 8 slots of the CSSFontFaceSet vtable as deltas from VT. |
| `MEASURE-FUNCTION-VTABLE` | 6 slots of the observer wrapper vtable as deltas from VT. |
| `MEASURE-FUNCTION-TABLE-CAND` | Non-zero qwords around the candidate callable table (`functionAP - 0x8180`), deltas from VT. |
| `MEASURE-RELATIONS` | Summary: `clientAP - fakeClientVt`, slot-4 delta, function-vtable delta. |
| `MEASURE-GOT-WIN`, `MEASURE-GOT-CHUNK`, `MEASURE-GOT-CL-*`, `MEASURE-GOT-EXT-*` | GOT window summary, chunk progress, clusters, entries `slotDelta@value`. |
| `MEASURE-GOT-BEST`, `MEASURE-LK-CL-*` | Selected libkernel import cluster and all 31 entries. |
| `MEASURE-GOT-Q-LOW/MID/HI` | Qwords at the 14.20 GOT slots for base delta `0x1d0000`. |
| `MEASURE-GOT-BASE` | GOT base delta candidate and inferred VT/GOT RVAs. |
| `MEASURE-GOT-DUMP-COUNT`, `MEASURE-GOT-DUMP-*` | External pointers in GOT+0x0..0x6000 as `gotOffset@value`. |
| `MEASURE-GOT-EXTREST`, `MEASURE-GOT-EXTREST-*` | Noise vs real external entries outside the dump window; real ones as `slotDelta@value`. |
| `MEASURE-GOT-PAIR50-COUNT`, `MEASURE-GOT-PAIR50-*` | All external entries 0x50 apart; up to 64 slot pairs, 4 per line. |
| `MEASURE-GOT-PAIR-*` | GOT entries (dump window) whose values are within 0x80. |
| `MEASURE-GOT-LJ` | Value at slot `0x2828` and slots that hold `lj-0x50` / `lj+0x50`. |
| `MEASURE-TEXT-SKIP` | Text scan disabled because WebKit `.text` is execute-only. |
| `MEASURE-K1-GOT` | Candidate D slots read fresh: setjmp `0x2a68`, longjmp `0x2a40`, delta, lib flag. |
| `MEASURE-K1-LOCATE` | Stage backing located through CF+`0x58`: table/set/face/backing, nonce check. |
| `MEASURE-K1-WIRE`, `MEASURE-K1-RESTORE` | Fake graph written at CF+`0x58` (counts restored) and read back; final restore check. |
| `MEASURE-K1-DIAG-GOT`, `MEASURE-K1-DIAG` | `time` self-test: slot `0x2018` value, then qword at `buf` after the trigger (`time` written = callable ran with `rdi = buf`). |
| `MEASURE-K1-PRE` | Before the setjmp trigger: candidate, buffer, callable, apTable, slot2 delta. |
| `MEASURE-K1-SJ` | Captured jmp_buf: rip, rsp, rbx, rbp, x87 cw, mxcsr, slot2, `rip-slot2`, `ok`. |
| `MEASURE-K1-LJ-PRE`, `MEASURE-K1-LJ-POST` | Before the longjmp trigger, and after the setter returns to JS. |
| `MEASURE-K1-RESULT`, `MEASURE-K1-ABORT` | Final K1 summary, or the step that failed. |
| `MEASURE-DONE` / `VERDICT` | Final cycle count and result. |

All deltas are relative to the `MEASURE-VT` pointer (`hit - VT`). Negative
deltas mean the address is below VT.

## 14.20 reference deltas

For sanity checking only (from the verified 14.20 bundle; **not** 14.42
values):

| Field | 14.20 RVA | 14.20 delta from VT (`0x71a08f0`) |
|---|---|---|
| `wk_client_ap` | `0x726db90` | `0xcd2a0` |
| `wk_fake_client_vtable` | `0x726d908` | `0xcd018` |
| `wk_client_ap - wk_fake_client_vtable` | - | `0x288` |
| slot 4 / `wk_ret` (`wk_client_font_property_changed`) | `0x4021750` | `-0x317f1a0` |
| observer wrapper vtable (`fontranges-entry`) | `0x716a6f0` | `-0x36200` |
| offset table `wk_function_ap` | `0x7162570` | `-0x3e380` |
| `wk_function_slot2` | `0x4800e00` | `-0x299faf0` |
| `GOT_OFFSET` | `0x736f8f0` | `0x1cf000` |

14.20 gadget deltas from VT: `wk_capture -0x6c86f5`, `wk_pivot -0x6c86d2`,
`wk_pop_rax_ret -0x31441d2`, `wk_pop_rdi_ret -0x315803e`,
`wk_pop_rsi_ret -0x3161a76`, `wk_pop_rdx_ret -0x2eec6e4`,
`wk_pop_rcx_ret -0x31003b9`, `wk_pop_r8_ret -0x30f3ad4`,
`wk_pop_r9_ret -0x31003ba`, `wk_store_rax_ret -0x3148341`,
`wk_pop_rsp_ret -0x30df468`.

The probe does not assume these match 14.42.

## 14.42 measured deltas so far

From the 2026-12-22 console runs (walk plus GOT scan; runs 5 and 6 agree).
All are deltas from `VT`.

| Field | 14.42 delta from VT |
|---|---|
| `wk_client_ap` | `+0xccde8` |
| fake client vtable (`CSSFontFaceSet`) | `+0xccb60` |
| `clientAP - fakeVt` | `0x288` |
| observer wrapper vtable | `-0x366f8` |
| slot 4 (`wk_client_font_property_changed` / `wk_ret`) | `-0x31971c8` |
| callable table candidate (`functionAP - 0x8180`) | `-0x3e878` |
| callable table slot 0 | `-0x31971c8` (same as slot 4) |
| callable table slot 2 candidate | `-0x29a9078` |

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
| external entries in GOT+`0x0..0x6000` | 996 | 1054 |
| last external entry | GOT+`0x3c20` | GOT+`0x3c20` |
| noise entries (`0x8000000xx`) | 144 | 144 |
| real external entries outside dump window | 4 (not logged) | 4 (see below) |
| libc base (candidate, from known RVAs) | `0x800808000` | `0x80e888000` |
| lowest libc import | libc+`0x490` @ `0x19b8` | same |
| memcpy | libc+`0x5ad80` @ `0x3bf0` | same |
| time | libc+`0x64cb0` @ `0x2018` | same |
| libc value clusters | 160 + 56 entries | 160 + 56 entries |
| `0x50`-apart value pairs (all external) | 34 unique / 36 slot pairs | 42 unique / 44 slot pairs |
| `0x50`-apart value pairs (libc band) | 10 | 10 (same RVAs) |
| slot `0x2828` (14.20 longjmp) | `0x82e653d90` | `0x80a1d3d90` |
| slots `0x3e38`, `0x46f8`, `0x4fd0` | 0 | 0 |
| slot `0x3428` (14.20 mprotect) | not libkernel | not libkernel |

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
  14.42 GOT table has 1058 real entries and ends at `0x3c20`.
- The 14.00/14.23 JSC low12 hint (`0x530`/`0xf20`) matches no libc-band
  value; not used.
- `0x2828` holds a value in another band with no `0x50` partner slot, so the
  14.20 longjmp slot is gone.

## Risks and limits

- **Runs 5 and 6 passed** with `MEASURE_OK cycles=71`. Run 7 ran probe v7
  to the K1 test and restored CF+0x58 (`cycles=131`); the new `time`
  self-test is not run yet.
- **FontRanges entry may be patched.** If 14.42 patched the reentrancy bug,
  Stage 1/2 stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`.
- **Text is execute-only.** WebKit `.text` cannot be read with this primitive;
  any read kills the WebProcess. Gadget RVAs (`wk_pop_*`, `wk_store_rax_ret`,
  `wk_capture`, `wk_pivot`) cannot be measured here. The libkernel syscall
  gadget can still come from the lowest libkernel import pointer plus 7, as
  in 14.20.
- **GOT base is a candidate.** `0x1d0000` is inferred from the libkernel
  cluster position. The dump and pair search are meant to confirm it.
- **setjmp/longjmp pair is not confirmed.** Ten libc-band pairs are `0x50`
  apart. Probe v7 tests candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`,
  `longjmp` libc+`0x5de70` @ GOT+`0x2a40`) through the K1 trigger: `setjmp`
  must write a plausible FreeBSD jmp_buf (rip near slot2, rsp nonzero, x87
  cw `0x037f`, mxcsr nonzero), then `longjmp` on the same buffer must return
  to JS (`MEASURE-K1-LJ-POST`). A wrong candidate can kill the WebProcess;
  the last `MEASURE-K1-*` beacon names the step that ran. To test another
  pair, change `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js`. Run 7
  tested D: no jmp_buf (`ok=0`), so the new `MEASURE-K1-DIAG` self-test runs
  first to show if the trigger/callable works at all.
- **SVG/WebView process is one-shot.** After the run, close the User's Guide
  page to tear down the WebProcess. Reload the page for repeated runs.
- **No kernel work.** This probe never touches the kernel. It gives userland
  WebKit pointers, GOT candidates, and one setjmp/longjmp test only.

## Next steps after the log

1. Run probe v7 and send `beacons.log`. Check `MEASURE-K1-DIAG`: `time` zero
   means the trigger/callable did not run; `time` non-zero means the
   callable works, so a failed `MEASURE-K1-SJ` is the candidate. Change
   `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js` for another pair.
2. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or RVAs
   once the base is confirmed) after cross-boot agreement.
3. Confirm `MEASURE-RELATIONS` and gate-check the `wk_function_ap` /
   `wk_function_slot2` pair.
4. Get 14.42 WebKit gadget RVAs from a readable image or another code-pointer
   source (`.text` is execute-only).
5. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention
   and then to 14.42 kernel offsets (needs separate kernel measurement).

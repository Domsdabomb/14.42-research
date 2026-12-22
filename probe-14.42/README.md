# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not yet completed on a 14.42 console.**
The 14.42 run completed Stage 1/2, the object-graph walk, and the 1 MiB GOT
scan. It found the 31-entry libkernel import cluster. The text scan then
crashed the WebProcess before the first chunk log: the old SLOT4 window
started 0x400000 below slot4, which is below the mapped text start near RVA
0x4000000. This revision starts SLOT4 at slot4, ends TAIL at delta
-0x6c1000, and logs full libkernel cluster slots, GOT base candidates, and
setjmp/longjmp-like GOT pairs. No 14.42 calibration is committed yet. All
placeholders stay `calibrated: false`.

This bundle is the first step of the 14.42 port. It uses the same
`CSSSegmentedFontFace::fontRanges()` UAF entry as the public 14.20 full chain
(upstream PR #415, `payloads/14.20-full`), but stops after collecting the
values needed to calibrate a 14.42 offsets table. It does **not** run the
14.20 native chain (ROP/SROP, GPU fd reclaim, ucred, sandbox escape, jitshm,
elfldr). Those stages still need 14.42 kernel offsets and gate checks.

## What the probe does

1. Runs Stage 1 and Stage 2 of the 14.20 `fontRanges` entry unchanged in
   size (848-byte bucket / 824-char LChar string / P45 fake vector).
   - `MEASURE-FA`: Stage-1 leak.
   - `MEASURE-VT`: Stage-2 `CSSFontAccessor` vtable pointer. This pointer is
     used as the anchor for every offset below.
2. Walks the live `CSSFontFace` client / observer / wrapper / function object
   graph without comparing any hardcoded 14.20 vtable RVA. It accepts the
   CSSFontFaceSet client whose observer HashTable header is valid.
3. Reads the FontFace client vtable, CSSFontFaceSet client vtable, observer
   wrapper function vtable, and their slots. It also dumps the candidate
   callable function table 0x8180 below the observer wrapper vtable
   (`MEASURE-FUNCTION-TABLE-CAND`).
4. Scans the VT-anchored GOT window (`VT + 0x100000 .. VT + 0x200000`, one
   1 MiB chunk) for pointers into `0x800000000..0x900000000` outside the
   WebKit image, and logs clusters and entries. The 14.20 GOT is at
   `VT + 0x1cf000`. The next window at `VT + 0x200000` crashed the
   WebProcess on the first 14.42 walk, so it is not scanned. From the
   bytes already read it also logs the full 31-entry libkernel cluster,
   tests GOT base candidates `0x1ce000..0x1d2000` at the 14.20 slot offsets
   (low slots, `0x2828` longjmp, `0x2950` errno, `0x2970` strerror, `0x3e38`
   setjmp, `0x46f8` requirements marker, `0x4fd0` memcpy), and searches for
   setjmp/longjmp pairs (value difference `0x50`, slot difference `0x1610`).
   This costs no extra cycles.
5. Scans two text windows in 1 MiB chunks for x86-64 gadget patterns:
   `pop rax/rdi/rsi/rdx/rcx/r8/r9/rsp; ret`, `store rax`, `syscall; ret`,
   stack pivot/capture candidates. Each hit is logged as a delta from VT
   plus an 8-byte context hex string.
   - `SLOT4`: `slot4 .. (slot4 + 0x400000)`, where `slot4` is the measured
     `clientAP + 0x20` code pointer (the 14.20
     `wk_client_font_property_changed` candidate). It covers the 14.20
     pop/store gadgets (`slot4 + 0x1d72a .. slot4 + 0x292abc`) in 4
     chunks. It must not go below slot4: 14.42 slot4 is RVA `0x4009c20`,
     and the old `slot4 - 0x400000` start (`0x3c09c20`) is below the text
     segment, which crashed the WebProcess.
   - `TAIL`: `(VT - 0x740000) .. (VT - 0x6c1000)`, one chunk of `0x7f000`
     bytes ending near the 14.20 text end. In 14.20 this holds `wk_capture`
     at `-0x6c86f5` and `wk_pivot` at `-0x6c86d2`.

The corrupted string has `m_length ~0x10FFFF`, so one P45 redirect can read
at most about 1 MiB. The scans use 1 MiB chunks. The text scan yields
between chunks so the WebProcess stays responsive. The budget check skips
remaining chunks if the 256-cycle limit is close.

No ELF-base scan is performed. Reading below the ELF base crashes the
WebView, and guessing the 14.42 base RVA is not safe. Deltas from VT avoid
both problems.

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
  LICENSE                 MIT (from the 14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html`, and the Stage 1/2
mechanics come from PR #415 (`payloads/14.20-full`, MIT). The measurement
walk, GOT scan, and gadget scan are new for 14.42.

## Requirements

- Retail PS5 on **firmware 14.42 only** (the page refuses other versions).
- PC on the same LAN with Python 3, `openssl`, and root/sudo for UDP 53 and
  TCP 443.
- DNS settings on the PS5 pointing at the PC (see below).
- No PSN account, game, or external server is needed.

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
`probe-14.42/beacons.log`. Send `beacons.log` back for offset calibration.

The TLS certificate prompt requires a fresh certificate per host; `host.py`
creates `certs/localhost.pem` on first start with `openssl`.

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
| `MEASURE-CLIENT-VTABLE` | 8 slots of `clientAP` vtable as deltas from VT; slot 4 is the `wk_client_font_property_changed` candidate. |
| `MEASURE-FAKE-CLIENT-VTABLE` | 8 slots of the CSSFontFaceSet vtable as deltas from VT. |
| `MEASURE-FUNCTION-VTABLE` | 6 slots of the observer wrapper vtable as deltas from VT. |
| `MEASURE-FUNCTION-TABLE-CAND` | Non-zero qwords around the candidate callable table (`functionAP - 0x8180`), as deltas from VT. |
| `MEASURE-RELATIONS` | Summary: `clientAP - fakeClientVt`, slot-4 delta, function-vtable delta. |
| `MEASURE-GOT-WIN`, `MEASURE-GOT-CHUNK`, `MEASURE-GOT-CL-*`, `MEASURE-GOT-EXT-*` | GOT window summary, chunk progress, external pointer clusters, and entries `slotDelta@value`. |
| `MEASURE-GOT-BEST`, `MEASURE-LK-CL-*` | Selected libkernel import cluster summary and all 31 entries `slotDelta@value`. |
| `MEASURE-GOT-CAND-0x*` | Per GOT base candidate: qwords at the 14.20 slot offsets and `ljMinusSj`. |
| `MEASURE-GOT-PAIR-STRICT-*`, `MEASURE-GOT-PAIR-*` | GOT entries with close values and nearby slots; strict pairs have `dv=0x50` and `ds=0x1610`. |
| `MEASURE-TEXT-WIN`, `MEASURE-TEXT-CHUNK`, `MEASURE-TEXT-SKIP` | Text scan window bounds, chunk progress, and cycle-budget skips. |
| `MEASURE-GADGET-COUNT-*`, `MEASURE-GADGET-*-<win>-*`, `MEASURE-GADGET-TOTAL-*` | Per-window gadget hits `delta:ctx` and final total counts. |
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
| `wk_capture` | `0x6ad81fb` | `-0x6c86f5` |
| `wk_pivot` | `0x6ad821e` | `-0x6c86d2` |
| `wk_pop_rax_ret` | `0x405c71e` | `-0x31441d2` |
| `wk_pop_rdi_ret` | `0x40488b2` | `-0x315803e` |
| `wk_pop_rsi_ret` | `0x403ee7a` | `-0x3161a76` |
| `wk_pop_rdx_ret` | `0x42b420c` | `-0x2eec6e4` |
| `wk_pop_rcx_ret` | `0x40a0537` | `-0x31003b9` |
| `wk_pop_r8_ret` | `0x40ace1c` | `-0x30f3ad4` |
| `wk_pop_r9_ret` | `0x40a0536` | `-0x31003ba` |
| `wk_store_rax_ret` | `0x40585af` | `-0x3148341` |
| `wk_pop_rsp_ret` | `0x40c1488` | `-0x30df468` |

The probe does not assume these match 14.42. Use them to compare against
the beacon output and to spot which layout regions moved.

## 14.42 measured deltas so far

From the 2026-12-22 console run (one full walk plus the GOT scan). The
object-graph deltas are the same on three boots. All are deltas from `VT`.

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
14.20), values `0x80242ec90..0x802476570`, and first slot delta `0x1d2980`.
The GOT base and the setjmp/longjmp slots are not confirmed yet.

If `VT` has RVA `0x71a0de8` (14.20 value `0x71a08f0` plus `0x4f8`), then the
module base `VT - 0x71a0de8` is page-aligned and the measured deltas give:
`wk_client_ap 0x726dbd0`, fake vtable `0x726d948`, observer wrapper vtable
`0x716a6f0`, slot 4 `0x4009c20`, and callable table candidate `0x7162570`.
These RVAs are an inference, not yet verified.

## Risks and limits

- **Not completed on hardware.** The 14.42 run walked the object graph and
  scanned the 1 MiB GOT window, then crashed at the first SLOT4 text chunk.
  This revision fixes the SLOT4 and TAIL windows and has not run on the
  console yet.
- **FontRanges entry may be patched.** If 14.42 patched the
  `CSSSegmentedFontFace::fontRanges()` reentrancy bug, Stage 1 or Stage 2
  stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`. That is an
  answer, not a crash.
- **Layout assumptions for the text scan.** `TAIL` starts at
  `VT - 0x740000` and ends at `VT - 0x6c1000`. The 14.20 VT is `0x71a08f0`
  from the image base; 14.42 is expected to be similar. `SLOT4` starts at
  the measured slot-4 code pointer and goes forward 4 MiB, all inside the
  mapped text region if the 14.42 layout is close to 14.20. If a window
  lands in an unmapped page, the WebView can crash. Close the User's Guide
  to recover; the console is not modified persistently. The scan logs
  `MEASURE-TEXT-SKIP` if cycles run low.
- **SVG/WebView process is one-shot.** After the run, close the User's Guide
  page to tear down the WebProcess. Repeated runs should reload the page.
- **No kernel work.** This probe never touches the kernel. It gives userland
  WebKit pointers, GOT candidates, and gadget candidates only.

## Next steps after the log

1. Compare `MEASURE-VT` across boots to confirm the ASLR slide behavior.
2. Review the rerun log for `MEASURE-TEXT-CHUNK`, `MEASURE-GADGET-*`, and
   `MEASURE-DONE`, and for `MEASURE-LK-CL-*`, `MEASURE-GOT-CAND-*`, and
   `MEASURE-GOT-PAIR-*`.
3. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or
   convert to RVA once the base is confirmed) after cross-boot agreement.
4. Confirm `MEASURE-RELATIONS` matches the expected `clientAP - fakeClientVt`
   relation and gate-check the `wk_function_ap` / `wk_function_slot2` pair.
5. Identify `setjmp`/`longjmp`, `memcpy`, and the GOT base in the GOT data.
6. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention
   and then to 14.42 kernel offsets. That requires separate kernel
   measurement and is not part of this probe.

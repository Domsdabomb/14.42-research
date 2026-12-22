# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not yet completed on a 14.42 console.**
The corrected 14.42 run completed Stage 1/2 and the object-graph walk, then
stopped after GOT chunk 0 when the next 1 MiB window crashed the WebProcess.
This revision limits the GOT scan to the working chunk and yields between
text-scan chunks. No 14.42 calibration is committed yet. All placeholders
stay `calibrated: false`.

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
   WebProcess on the first 14.42 walk, so it is not scanned.
5. Scans two text windows in 1 MiB chunks for x86-64 gadget patterns:
   `pop rax/rdi/rsi/rdx/rcx/r8/r9/rsp; ret`, `store rax`, `syscall; ret`,
   stack pivot/capture candidates. Each hit is logged as a delta from VT
   plus an 8-byte context hex string.
   - `SLOT4`: `(slot4 - 0x400000) .. (slot4 + 0x1000000)`, where `slot4`
     is the measured `clientAP + 0x20` code pointer (the 14.20
     `wk_client_font_property_changed` candidate). In 14.20 this window
     holds the pop/store gadgets and sits at delta `-0x357f1a0 ..
     -0x217f1a0`.
   - `TAIL`: `(VT - 0x740000) .. (VT - 0x640000)`, the end of text near VT.
     In 14.20 this holds `wk_capture` at `-0x6c86f5` and `wk_pivot` at
     `-0x6c86d2`.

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

## Risks and limits

- **Not completed on hardware.** The corrected 14.42 run walked the object
  graph, then crashed after GOT chunk 0. This revision limits that window
  and has not run on the console yet.
- **FontRanges entry may be patched.** If 14.42 patched the
  `CSSSegmentedFontFace::fontRanges()` reentrancy bug, Stage 1 or Stage 2
  stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`. That is an
  answer, not a crash.
- **Layout assumptions for the text scan.** `TAIL` starts at
  `VT - 0x740000`. The 14.20 VT is `0x71a08f0` from the image base; 14.42 is
  expected to be similar. `SLOT4` starts `0x400000` below the measured
  slot-4 code pointer. If either start lands in an unmapped page, the
  WebView can crash. Close the User's Guide to recover; the console is not
  modified persistently. The scan logs `MEASURE-TEXT-SKIP` if cycles run
  low.
- **SVG/WebView process is one-shot.** After the run, close the User's Guide
  page to tear down the WebProcess. Repeated runs should reload the page.
- **No kernel work.** This probe never touches the kernel. It gives userland
  WebKit pointers, GOT candidates, and gadget candidates only.

## Next steps after the log

1. Compare `MEASURE-VT` across boots to confirm the ASLR slide behavior.
2. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or
   convert to RVA once an ELF base is obtained) after cross-boot agreement.
3. Confirm `MEASURE-RELATIONS` matches the expected `clientAP - fakeClientVt`
   relation and identify the `wk_function_ap` / `wk_function_slot2` pair
   from the vtable slots.
4. Identify `setjmp`/`longjmp`, `memcpy`, and the libkernel cluster in the
   GOT entries.
5. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention
   and then to 14.42 kernel offsets. That requires separate kernel
   measurement and is not part of this probe.

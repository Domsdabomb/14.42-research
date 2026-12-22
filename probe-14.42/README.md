# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not yet completed on a 14.42 console.**
Four 14.42 runs completed Stage 1/2, the object-graph walk, and the 1 MiB
GOT scan. The 31-entry libkernel import cluster is at VT-relative slots
0x1d2930..0x1d2a38. That fits GOT+0x2930..0x2a38 (around the 14.20 errno
and strerror slots) only with a GOT base delta of 0x1d0000, so 0x1d0000 is
the working GOT base candidate. Text scanning is now disabled: WebKit
`.text` is execute-only, so every text read with this primitive kills the
WebProcess. This revision dumps the external pointers in GOT+0x0..0x6000
and searches for 0x50-apart setjmp/longjmp pairs in that range. No 14.42
calibration is committed yet. All placeholders stay `calibrated: false`.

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
   bytes already read it logs the full 31-entry libkernel cluster, the
   qwords at GOT+0x60/0x70/0x80/0xa0/0xa80/0xc40 and the 14.20 slots
   `0x2828`, `0x2950`, `0x2970`, `0x3e38`, `0x46f8`, `0x4fd0` for GOT base
   delta `0x1d0000`, dumps all external pointers in GOT+0x0..0x6000, and
   searches for value pairs 0x50 apart inside that GOT range. This costs no
   extra cycles.
5. **No text scan.** WebKit `.text` is mapped execute-only on PS5, so a
   string-oracle read of code pages faults and kills the WebProcess. Runs 3
   and 4 stopped at the first text chunk with no `MEASURE-TEXT-CHUNK`. The
   probe now logs `MEASURE-TEXT-SKIP` and finishes at about 71 cycles.

To find x86-64 gadget offsets for 14.42, use a readable 14.42 WebKit image
or another code-pointer source. This probe cannot read code pages.

The corrupted string has `m_length ~0x10FFFF`, so one P45 redirect can read
at most about 1 MiB. The GOT scan uses one 1 MiB chunk. The budget check
skips scans if the 256-cycle limit is close.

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
| `MEASURE-GOT-Q-LOW`, `MEASURE-GOT-Q-MID`, `MEASURE-GOT-Q-HI` | Qwords at the 14.20 GOT slot offsets for base delta `0x1d0000`, split across three lines. |
| `MEASURE-GOT-BASE` | GOT base delta candidate and the matching inferred VT/GOT RVAs. |
| `MEASURE-GOT-DUMP-COUNT`, `MEASURE-GOT-DUMP-*` | External pointers in GOT+0x0..0x6000 as `gotOffset@value`. |
| `MEASURE-GOT-PAIR50-*`, `MEASURE-GOT-PAIR-*` | GOT entries whose values are 0x50 apart (setjmp/longjmp candidates) or within 0x80. |
| `MEASURE-TEXT-SKIP` | Text scan disabled because WebKit `.text` is execute-only. |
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

From the 2026-12-22 console runs (full walk plus GOT scan). The
object-graph deltas are the same on all four boots. All are deltas from `VT`.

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
| GOT base candidate | `+0x1d0000` |
| libkernel cluster slots (31 entries) | `0x1d2930..0x1d2a38` |

GOT scan: the 31-entry libkernel import cluster has span `0x478e0` (same as
14.20) and occupies VT-relative slots `0x1d2930..0x1d2a38` (first entry at
`0x1d2980`). Its values change with ASLR per boot. With GOT base delta
`0x1d0000`, the cluster sits at GOT+`0x2930..0x2a38`, around the 14.20 errno
slot `0x2950` and strerror slot `0x2970`. 14.42 does not use the 14.20
setjmp slot `0x3e38` (reads 0) or longjmp slot `0x2828` (reads a WebKit
pointer), so the probe now searches the GOT range for the real pair.

If `VT` has RVA `0x71a0de8` (14.20 value `0x71a08f0` plus `0x4f8`), then the
module base `VT - 0x71a0de8` is page-aligned and the measured deltas give:
`wk_client_ap 0x726dbd0`, fake vtable `0x726d948`, observer wrapper vtable
`0x716a6f0`, slot 4 `0x4009c20`, callable table candidate `0x7162570`, and
GOT `0x7370de8`. These RVAs are an inference, not yet verified.

## Risks and limits

- **Not completed on hardware.** The last 14.42 run walked the object graph
  and scanned the 1 MiB GOT window, then died at the first text chunk. Text
  scanning is now disabled; the rerun should end with `MEASURE_OK`. This
  revision has not run on the console yet.
- **FontRanges entry may be patched.** If 14.42 patched the
  `CSSSegmentedFontFace::fontRanges()` reentrancy bug, Stage 1 or Stage 2
  stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`. That is an
  answer, not a crash.
- **Text is execute-only.** WebKit `.text` cannot be read with this
  primitive; any read crashes the WebProcess. Gadget RVAs (`wk_pop_*`,
  `wk_store_rax_ret`, `wk_capture`, `wk_pivot`) cannot be measured by this
  probe. The libkernel syscall gadget can still come from the lowest
  libkernel import pointer plus 7, as in 14.20, once the cluster is
  confirmed.
- **GOT base is a candidate.** `0x1d0000` is inferred from the libkernel
  cluster position. The GOT range dump and setjmp/longjmp pair search are
  meant to confirm it.
- **SVG/WebView process is one-shot.** After the run, close the User's Guide
  page to tear down the WebProcess. Repeated runs should reload the page.
- **No kernel work.** This probe never touches the kernel. It gives userland
  WebKit pointers, GOT candidates, and gadget candidates only.

## Next steps after the log

1. Compare `MEASURE-VT` across boots to confirm the ASLR slide behavior.
2. Review the rerun log for `MEASURE_DONE`/`MEASURE_OK`, `MEASURE-TEXT-SKIP`,
   `MEASURE-GOT-BASE`, `MEASURE-GOT-Q-*`, `MEASURE-GOT-DUMP-*`, and
   `MEASURE-GOT-PAIR50-*`.
3. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or
   convert to RVA once the base is confirmed) after cross-boot agreement.
4. Confirm `MEASURE-RELATIONS` matches the expected `clientAP - fakeClientVt`
   relation and gate-check the `wk_function_ap` / `wk_function_slot2` pair.
5. Identify the setjmp/longjmp pair and other imports from `beacons.log`
   (host.py prints only the first 300 chars of each beacon; the full line is
   stored in `beacons.log`).
6. Get 14.42 WebKit gadget RVAs from a readable 14.42 WebKit image or
   another code-pointer source, because `.text` is execute-only.
7. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention
   and then to 14.42 kernel offsets. That requires separate kernel
   measurement and is not part of this probe.

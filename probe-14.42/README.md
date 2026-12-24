# PS5 14.42 fontRanges probe (v14: galberik userland chain port)

Status: **probe only. Not calibrated yet (`calibrated: false`).** Forty-three
14.42 console runs are done. Runs 5/6 completed Stage 1/2, the object-graph
walk and the 1 MiB GOT scan (`VERDICT MEASURE_OK cycles=71`). Runs 7-13
(v7-v11) ported the K1 trigger. Runs 14-43 (v12, 30 boots) passed all K1
steps (`VERDICT MEASURE_OK`, cycles 140-158): empty-observer survives, the
callable step hits (`arg10=0x22`), candidate D `setjmp`/`longjmp` works
(`sjOk=1`, `cw=0x037f`, `mx=0x9fe1`, `returned=1`, `ljTried=1`) and
CF+`0x58` restores (`ok=1`).

Probe v13 (step 4 `setjmp+0x1b` G1 test + setcontext GOT scan) was committed
but never run. **Runs 44+ use probe v14**: a port of the full userland chain
from <https://github.com/Andrew-dll/galberik-userland-2.0> (MIT, by
Andriushka.exe / Andrew-dll) for 14.42.

**Run 44 (v14, 2026-12-24) passed:** `VERDICT MEASURE_OK pid=613 nret=0`.
The chain ran from the UAF trigger through the 38-qword ROP and returned
cleanly; the host log is in `analysis/v14-run-44.md`. This is one boot; the
on-screen notification is not in the host log.

The v14 port uses the same `CSSSegmentedFontFace::fontRanges()` UAF entry,
then runs the galberik chain end to end: leak the 0x350 chunk, corrupt the
StringImpl (OOB string), leak the `CSSFontAccessor` vtable and WebKit base,
build fake `Font`/`GlyphPage`/`CSSFontAccessor`/cairo cache state, pivot the
stack at `wk_pivot`, run the 38-qword ROP (`getpid` +
`sceKernelSendNotificationRequest` with `POC, Hi my PS5!`), and return
cleanly to JavaScript. It is **userland only**: no kernel stage, no root.

Details, offset evidence, ROP table and log guide:
`analysis/v14-galberik-port.md`.

History: runs 8-10 died with stage vtable copies; run 13 (v11) died after
`K1-SYNC-1`; v12 uses the elnino callable table (`VT - 0x3e878`); v13
files stay in the tree but are not loaded by v14. Text scan is disabled
(`.text` reads kill the WebProcess; webkit gadget RVAs come from the
galberik profile, not from our scans).

## Probe v14 (runs 44+)

`src/main.js` loads `core.js`, the firmware placeholder tables, then
`src/measure/galberik-prims-v1.js`, `galberik-rop-v1.js` and
`galberik-test-v1.js`, and calls `galberik_probe_main()`. It runs the
galberik chain from a clean WebContent state; `fontseg-1442.js`,
`got-scan-v6.js`, `setctx-scan-v1.js` and the k1 files are not loaded.
Run 44 passed with these files; see `analysis/v14-run-44.md`.

14.42 profile: `GB_OFFSETS_14_42` copies the galberik `OFFSETS_14_40` set
(its `PROFILES['14.42']`). Two anchors agree with our runs:

- `vtable_css_font_accessor 0x3198de8`: run 43 VT `0x816cd0de8` minus
  `0x3198de8` = WebKit base `0x813b38000` (page aligned; low-12 `0xde8`).
- `wk_errno_got 0x336a3c0 = VT + 0x1d15d8 = GOT + 0x15d8`: run 5 dump
  `GOT+0x15d8 = 0x827bfb890 = libkernel_web + 0xf890` (`lk_errno`);
  `GOT+0x15e0 = 0x827c07a50 = lkb + 0x1ba50` (`lk_getpid`);
  `GOT+0x2058 = 0x827c08b80 = lkb + 0x1cb80` (`mprotect` check). So
  `libkernel_web` base = `[wk_errno_got] - 0xf890` and the 14.40
  `lk_*` RVAs carry. This supersedes the v13 `SC-PRED` anchor (the 31-entry
  cluster is not `libkernel_web`).

elnino added a 14.42 entry on 2026-12-24 (`BreadJS/elnino` commit
`aa34343`), but it is a placeholder: `calibrated:false`, old 14.20/14.23
values plus 14.40 draft values that do not match our deltas. The probe does
not use it. The merged elnino 14.40 table matches our 14.42 K1 deltas and
the shared galberik gadget RVAs; see `analysis/elnino-crosscheck.md`.

No `.text` gadget RVA is measured by us. The other WebKit RVAs
(`wk_pivot 0x2acc47e`, pop/store/leave gadgets, etc.) come from the
galberik profile; its README says 14.42 was validated on device (author's
claim). `src/firmware/offsets/14.42.js` stays `calibrated:false` and is not
consumed by the port.

### v14 beacons and sync marks

Sync marks (`GB-SYNC-*`) are synchronous XHR POSTs to `/beacon/<tag>` so the
last mark survives a WebProcess kill.

| Stage | Beacons |
|---|---|
| env, trigger | `MEASURE-GB-ENV`; `MEASURE-GB-TRIGGER` (`getterCalls`); `GB-SYNC-TRIGGER` |
| leak round | `GB-SYNC-LEAK`; `MEASURE-GB-LEAK` (`ok`, `hitIdx`, `chunk`, `getterCalls`, `sprayLen`, `changed`); miss: `MEASURE-GB-LEAK-DIAG`, abort `GB_LEAK_FAIL` |
| OOB write 1 / read | `MEASURE-GB-OOB-START`; `GB-SYNC-WRITE`; `MEASURE-GB-WRITE label=oob1`; `MEASURE-GB-OOB-PTR` (`ptr`, `len`) |
| OOB write 2 | `GB-SYNC-WRITE`; `MEASURE-GB-WRITE label=oob2`; `MEASURE-GB-OOB-READY` (`base`, `len`) |
| WebKit base | `MEASURE-GB-BASE` (`oob0`, `wantLow`, `lowOk`, `base`, `alignOk`); abort `GB_VTABLE_SHAPE` / `GB_BASE_ALIGN` |
| ROP build | `MEASURE-GB-ROP` (`n=38`, `bytes=304`, `base`, `chunk`, `req`, `pivot`, `errnoGot`, RVA fields); `MEASURE-GB-ROP-Q-0..3` (qword values) |
| final spray / round | `MEASURE-GB-FINAL-SPRAY` (`count=64`, `chars=828`); `GB-SYNC-FINAL`; `MEASURE-GB-FINAL-ROUND` (`ok`, `hit`, `target`); miss: `MEASURE-GB-FINAL-DIAG` |
| ROP return / end | `MEASURE-GB-RESULT` (`returned=1`, `finalHit`, `pid`, `pidHex`, `nret`, `hitIdx`, `triggerErr`); `MEASURE-GB-DONE`; `VERDICT` |

- `VERDICT MEASURE_OK pid=<n> nret=<n>`: the final trigger returned, the
  ROP stored `getpid` at `U+0x134` and the notify return at `U+0x13c`.
  `nret=0` means `sceKernelSendNotificationRequest` accepted the request;
  the PS5 then shows `POC, Hi my PS5!`. The page stays alive.
- `MEASURE-GB-RESULT returned=1 ... pid=none`: trigger returned but no PID
  was stored; check `finalHit`, `triggerErr`, ROP-Q lines.
- `GB-SYNC-FINAL` with no `MEASURE-GB-FINAL-ROUND`: WebProcess died in the
  final trigger, pivot or ROP.
- `MEASURE-GB-ABORT` + `VERDICT MEASURE_FAIL <reason>`: earlier stage
  failed; the abort data has the diag fields (see the analysis doc).

## Earlier probe work (runs 5-43)

- Runs 5/6 (v6): Stage 1 leak (`MEASURE-FA`), Stage 2 VT anchor
  (`MEASURE-VT`, `MEASURE-ANCHOR`), CF/client/observer/wrapper walk
  (`MEASURE-CLIENT-*`, `MEASURE-CF`, `MEASURE-FUNCTION-AP`), 1 MiB GOT scan
  (`MEASURE-GOT-WIN`, `-CL-*`, `-BEST`, `-DUMP-*`, `-PAIR*`), no text scan.
- Runs 14-43 (v12, 30 boots): K1 trigger through the CF+`0x58` fake graph,
  elnino callable wrapper `W` = stage `g+0x400`,
  `W+0 = VT - 0x3e878` (slot2 calls `[W+0x10]([W+8])`), `W+8` = arg,
  `W+0x10` = fn. Step 0 control with the real client table
  (`MEASURE-K1-CTRL`, `key=4|size=8|opBefore=7|opAfter=6`), step 1 empty
  observer, step 1b callable (`MEASURE-K1-CALLABLE arg10=0x22`), step 2
  candidate D `setjmp` (`MEASURE-K1-SJ ok=1`, `rip=VT-0x16c175b`,
  `rsp` per boot, `cw=0x037f`, `mx=0x9fe1`), step 3 `longjmp`
  (`MEASURE-K1-LJ-POST returned=1`), restore `MEASURE-K1-RESTORE ok=1`.
  Candidate D: `setjmp = libc+0x5de20 @ GOT+0x2a68`,
  `longjmp = libc+0x5de70 @ GOT+0x2a40`.
- v13 (not run): step 4 forged `J1` at `g+0xa00` tests `setjmp+0x1b` as
  G1 (`MEASURE-K1-G1-PRE`, `K1-SYNC-4`, `K1-POST-4`, `MEASURE-K1-G1`,
  `ok=1`; result `g1Tried/g1Ok`); `setctx-scan-v1.js` logs `MEASURE-SC-*`
  on the v6 GOT window. Plan: `analysis/v13-g1-setcontext-plan.md`.

The probe v5-v13 chain is measurement-only: it stops after calibration and
the K1 test; it does **not** run the 14.20 native chain.

## Files

```
probe-14.42/
  host.py                 DNS + HTTPS + beacon sink
  index.html              probe page (v14 title/verdict)
  src/main.js             firmware gate (14.42 only) and v14 loader
  src/core.js             runtime helpers (from 14.20 full chain)
  src/firmware/offsets/14.42.js       placeholders, calibrated:false
  src/firmware/calibration/14.42.js   placeholders, calibrated:false
  src/measure/galberik-prims-v1.js    v14: profile, UAF leak/write/OOB/base
  src/measure/galberik-rop-v1.js      v14: ROP builder, fake font/cairo, final round
  src/measure/galberik-test-v1.js     v14: flow, beacons, verdict
  src/measure/fontseg-1442.js         v5-v13 Stage 1/2 (not loaded in v14)
  src/measure/got-scan-v6.js          v6 GOT scan (not loaded in v14)
  src/measure/setctx-scan-v1.js       v13 setcontext scan (not loaded)
  src/measure/k1-fixture-v7.js        v7 K1 fixtures, 10 pairs (not loaded)
  src/measure/k1-locate-v7.js         v7/v11 K1 helpers (not loaded)
  src/measure/k1-diag-v8.js           v12 diag (not loaded)
  src/measure/k1-test-v8.js           v12 test (not loaded)
  src/measure/k1-diag-v9.js           v13 attr probe, sync marks, steps 1-4
  src/measure/k1-test-v9.js           v13 control, steps 1-4 (not loaded in v14)
  analysis/v14-galberik-port.md       v14 port, offsets, ROP, log guide
  analysis/v14-run-44.md              run 44: v14 chain works (MEASURE_OK pid=613)
  analysis/v13-g1-setcontext-plan.md  v13 plan (not run)
  analysis/analyze.py, run5_dump.txt  run 5 GOT analyzer + raw dump
  analysis/elnino-crosscheck.md       elnino K1/GOT/libc comparison
  analysis/got-runs.md                run 5/6 GOT table, 10 pairs
  analysis/v12-runs*.md               runs 14-43 details
  LICENSE                 MIT (14.20 full chain)
```

Provenance: `host.py`, `src/core.js`, `index.html` and the Stage 1/2
approach come from PR #415 (`payloads/14.20-full`, MIT). The v14 chain is
ported from galberik-userland-2.0 (MIT, Andriushka.exe / Andrew-dll; see
<https://github.com/Andrew-dll/galberik-userland-2.0>); credit and link are
required for redistributed derivatives. The rest is new.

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
Open Settings > User's Guide and accept the certificate. Keep the page open
until `MEASURE_OK ...` or `MEASURE_FAIL ...` shows (5-minute timeout). The
host prints each beacon and appends JSON lines to
`probe-14.42/beacons.log`; send `beacons.log` back. `host.py` creates
`certs/localhost.pem` with `openssl` on first start.

## 14.20 reference deltas

Sanity check only (verified 14.20 bundle, **not** 14.42; VT `0x71a08f0`):
`wk_client_ap 0xcd2a0`, fake vtable `0xcd018`, slot 4 `-0x317f1a0`, wrapper
vtable `-0x36200`, `wk_function_ap -0x3e380`, slot2 `-0x299faf0`, GOT
`0x1cf000`. The probe assumes none.

elnino (`BreadJS/elnino`) uses the same K1 flow: 14.20 `wk_function_ap` is
`0x8180` below the wrapper vtable and GOT `setjmp` `0x3e38` is `+0x30` past
cluster tail `0x3e08`; 14.42 matches (`-0x3e878`, `0x2a68` vs `0x2a38`), and
libc `memcpy 0x5ad80`/`time 0x64cb0`/`strerror 0x7b5a0` agree. Candidate D
is proven: runs 14-43 gave `ok=1` (step 2) and `returned=1` (step 3).

## 14.42 measured deltas so far

Runs 5/6/8/10/13 and 14-43 agree on VT deltas.

Per-run details are in `analysis/v12-runs*.md` (runs 14-43). `K1-CTRL`
`max` is 1024 or 512 (varies per boot). All thirty boots give `K1-CTRL
key=4|size=8|opBefore=7|opAfter=6|err=ok`, step 1
`arg10=0|c28=0x100|g20ok=1|cfOp=2`, step 1b
`arg10=0x22|g78=0|g7c=512|gb0ok=1|g20ok=1|cfOp=2`, `K1-SJ r12=1`,
`q8=0x00009fe10000037f`, `cw=0x037f`, `mx=0x9fe1`,
`K1-LJ-POST returned=1`, `K1-RESTORE op=7|ok=1`, `K1-RESULT
cand=D|callOk=1|sjOk=1|ljTried=1`, `rip - VT = -0x16c175b`,
`r13 - VT = -0x1c598`. Heap offsets follow backing: graph/`W`/`BUF`/`ARG` =
backing + `0x2000`/`0x2400`/`0x2800`/`0x2900`.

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
`0x1d2930..0x1d2a38` (found in most runs; run 34 lists neither; run 42 hit
the cluster cap). Slots `0x1d2950`/`0x1d2970` hold 31-entry-image pointers;
the 31-entry, 34-entry, 142-entry (`lj` slot `0x1d2828`) and libc clusters
slide apart. GOT base delta `0x1d0000` puts the cluster at
GOT+`0x2930..0x2a38`; setjmp slot `0x3e38` reads 0, so the probe searches
the GOT. `ext` varies with ASLR (968..1374 in runs 38-43).

## Run 5 and run 6 GOT facts (14.42)

Probe v6 ran on two boots (libc base `0x800808000` / `0x80e888000`); the
cluster, bands and 10 libc-band `0x50` pairs agree (`analysis/got-runs.md`).
Candidate D (`setjmp` libc+`0x5de20` @ GOT+`0x2a68`, `longjmp` libc+`0x5de70`
@ GOT+`0x2a40`) works (runs 14-43). Candidate E hi is `strerror`.

14.42 `libkernel_web` anchor (run 5): GOT+`0x15d8` = `0x827bfb890` =
`0x827bec000 + 0xf890` (`lk_errno`); GOT+`0x15e0` = `0x827c07a50` =
`+0x1ba50` (`lk_getpid`); GOT+`0x2058` = `0x827c08b80` = `+0x1cb80`
(`mprotect`). These confirm the galberik 14.42/14.40 `lk_*` offsets.

## Risks and limits

- **v14 passed one boot (run 44).** One boot proves the chain on that
  ASLR/heap layout. A second boot should confirm it across boots.
- **FontRanges entry is open on 14.42.** Run 44 triggered and leaked; the
  check stays for other boots (`getterCalls=0` means the trigger changed).
- **Text is execute-only for reads.** `.text` reads kill the WebProcess;
  the WebKit gadget RVAs are not measured here. Run 44 executed the ROP
  through `wk_pivot` and `wk_leave_ret` and returned cleanly.
- **Heap calibration in run 44** (`keysInGetter=5`, `spray=32`,
  `finalSpray=64`, same as the galberik repo): leak hit at index 11, final
  hit at `1:1`. A miss gives the diag rows; tune only from a log.
- **GOT base is a candidate** (`0x1d0000` from the libkernel cluster); the
  v14 chain does not depend on it (it reads `wk_errno_got` directly).
- **Userland only.** No kernel read/write, no root, no ELF loader; a
  notification is the end of this chain. A full jailbreak needs a separate
  kernel stage; 14.42 kernel offsets are not public.
- **WebProcess is one-shot after a fatal step.** Reopen the User's Guide
  page for a new run; the sync mark and beacons name the last good step.

## Next steps after the log

1. **Run probe v14 again (run 45)** to confirm the chain on a second boot.
   Check the PS5 screen for the notification `POC, Hi my PS5!`.
2. Record each new run in `analysis/v14-run-<n>.md`.
3. Optional follow-up: fill `src/firmware/offsets/14.42.js` with the
   values run 44 confirmed (WebKit base anchor `0x3198de8`, `wk_errno_got
  0x336a3c0`, libkernel offsets) without marking it calibrated until more
   boots agree.
4. A kernel stage is still separate work (14.42 kernel values are not
   public). This chain is userland only.

# PS5 14.42 fontRanges calibration probe

Status: **measurement probe only. Not calibrated yet (`calibrated: false`).**
Ten 14.42 console runs completed Stage 1/2 and the object-graph walk; runs 5
and 6 (probe v6) completed the 1 MiB GOT scan (`VERDICT MEASURE_OK
cycles=71`). Probe v7 ported the 14.20 K1 trigger (stage buffer,
`locate_stage`, fake graph at CF+`0x58`, callable object) and candidate D
(`setjmp`/`longjmp`). Run 7 reached the K1 test: no jmp_buf
(`MEASURE-K1-SJ ok=0`), CF+0x58 restored ok. Runs 8-10 used stage copies of
the client vtable and died inside a trigger (run 8: abort `K1_DIAG_NO_CALL`;
run 9: after `MEASURE-K1-DIAG-GOT`; run 10: after `K1-SYNC-REACH
kind=sa|cycles=121`). Run 10 also showed the v8 `m_callback` preset was
wrong: WebKit 2.42 `WeakHashSet::forEach` builds a `WeakPtr` whose ref adds 1
at `graph+0xb0`. Probe v10 (`k1-diag-v8.js`/`k1-test-v8.js`) uses the real
fake client vtable and elnino's K1 wrapper layout (`W+0` = callable table,
`W+8` = argument, `W+0x10` = function): step 1 relay (fake stage vtable,
call slot 2 = real client `ref`, `0x21` -> `0x22`), step 1b callable table
candidate, step 2 setjmp, step 3 longjmp (`jmp_buf` at stage `g+0x800`).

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
   (`MEASURE-K1-WIRE`). The K1 wrapper follows elnino 14.20/14.22/14.23:
   `W` = stage `g+0x400`, `W+0` = callable table (or fake vtable in step 1),
   `W+8` = argument, `W+0x10` = function; the `jmp_buf` is at stage
   `g+0x800` (`0xc8` bytes), separate from `W` (`+0` is saved RIP and must
   not overlap the wrapper vtable word). The graph keeps `W64(0xb0, W - 1)`
   (the `WeakPtr` ref in `forEach` adds 1). `k1_exec` calls `k1_do_fire` at
   one call site for every step, so setjmp and longjmp use the same JS/C
   stack chain.
   - Step 1 `MEASURE-K1-RELAY-REF` (`sa`): fake stage vtable at `g+0x600`
     (slot0/1 = stub `-0x31971c8`, slot2 = real client `ref`), `W+0` =
     vtable, `W+0x10` = `0x21`; a hit runs `observer()` -> `Function::call`
     -> `ref(W)` and `arg10` becomes `0x22`. Also logs `c28` (fake client
     `m_refCount`), `g78`/`g7c` (fake observer op/max, `512` -> `2`/`0` ->
     `1`), `gb0ok`, `cfOp`/`cfMax` (`1`/`2` if `iterateClients` ran).
   - Step 1b `MEASURE-K1-CALLABLE-TABLE`/`-CALLABLE` (`sa`): reads the
     callable table at `VT - 0x3e878` and requires slot0 = stub and slot2 =
     `VT - 0x29a9078`; a mismatch aborts `K1_CALLABLE_TABLE` before any
     trigger. Then `W+0` = table, `W+8` = fake object at `g+0x900` (`+0x10`
     = `0x21`), `W+0x10` = client `ref`: slot2 calls `ref(W+8)`; `arg10`
     `0x22` = table and wrapper layout work.
   - Step 2 `MEASURE-K1-SJ` (`sa`): `W+8` = `jmp_buf` at `g+0x800`,
     `W+0x10` = candidate `setjmp`; `setjmp(W+8)` writes the FreeBSD jmp_buf
     (`+0` rip, `+8` rbx, `+0x10` rsp, `+0x18` rbp, `+0x20..+0x38` r12..r15,
     `+0x40` cw, `+0x44` mxcsr, `+0x48..` sigset). `ok=1` if rip is
     module-like or lib, rsp/mxcsr nonzero, cw `0x037f` or `0x0340..`.
   - Step 3 `MEASURE-K1-LJ-PRE`/`-LJ-POST` (`sa`, same call site): `W+8` =
     same `jmp_buf`, `W+0x10` = candidate `longjmp`; `returned=1` means
     `longjmp` resumed the step-2 context and the setter returned to JS.
     Dropped (`MEASURE-K1-SKIP`) if step 1b misses or step 2 gives `ok=0`.
   - Fallback (`4A..4E`, only if step 1 misses): stage vtable copy as fake
     client vtable: all-stub, slot7 = `deref`, slot4 = `ref`, slot6 = `ref`,
     slot4+slot6 = `ref`; triggers `display`, `display`, `ur`, `sa`,
     `display`; expected `c28` `0x100`, `0xFF`, `0x101`, `0x101`, `0x102`.
   - Sync-XHR marks `K1-SYNC-*`/`K1-POST-*` (`1`, `1B`, `2`, `3`, `4A`..`4E`)
     go to `/beacon/<tag>` before and after each trigger: the host log keeps
     the last mark on a crash.
   Triggers 1-3: `sizeAdjust` `'110%'`/`'111%'` only (as in elnino). Fallback
   also uses `display` `'block'`/`'swap'`, `unicodeRange` `'U+0-10FFFF'`/
   `'U+1-10FFFE'`. CF+`0x58` is restored after. Do not set `target.family`
   while the graph is live: WebKit 2.42 `CSSFontFace::setFamilies` calls
   `fontPropertyChanged(face, oldFamily)` even for the same string, which
   touches the fake `m_facesLookupTable` (`graph+0x40`, value `0x10`).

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
  analysis/elnino-crosscheck.md       elnino K1 / GOT / libc comparison
  analysis/got-runs.md                run 5/6 GOT table + 10 pairs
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
| `K1-SYNC-1`, `K1-POST-1`, `MEASURE-K1-RELAY-REF` | Relay (real fake client vtable, stage vtable slot2 = client `ref`): `arg10` (`0x22` = relay works), `c28`, `g78`/`g7c`, `gb0ok`, `cfOp`/`cfMax`, `err`. |
| `MEASURE-K1-CALLABLE-TABLE`, `K1-SYNC-1B`, `K1-POST-1B`, `MEASURE-K1-CALLABLE` | Callable table candidate: `s0`, `s1`, `s2`, `expect2`, `shapeOk`; step 1b call `ref(W+8)`: `arg10` (`0x22` = table and wrapper layout work), `c28`, `cfOp`/`cfMax`, `err`. |
| `K1-SYNC-2`, `K1-POST-2`, `MEASURE-K1-SJ` | setjmp: `buf`, `rip`, `rbx`, `rsp`, `rbp`, `r12`..`r15`, `q8`, `cw`, `mx`, `c28`, `cfOp`/`cfMax`, `ok`, `err`. |
| `MEASURE-K1-LJ-PRE`, `K1-SYNC-3`, `K1-POST-3`, `MEASURE-K1-LJ-POST` | longjmp: `lj`, `buf`, saved `rip`/`rsp`, then `returned=1`, `c28`, `cfOp`/`cfMax`, `err`. |
| `MEASURE-K1-SKIP`, `K1-SYNC-4A`..`K1-POST-4E`, `MEASURE-K1-PROBE` | Step 1b miss (`libc=1|reason=callable_not_ok`) or setjmp `ok=0` skip; fallback stage-vtable probes (`c28`, `cfOp`/`cfMax`, `err`). |
| `MEASURE-K1-RESULT`, `-ABORT`, `MEASURE-DONE`, `VERDICT` | Final K1 summary (`relayOk`, `callOk`, `sjOk`, `rip`, `rsp`, `cw`, `mx`, `ljTried`); failed step; final cycles/result. |

All deltas are relative to the `MEASURE-VT` pointer (`hit - VT`). Negative
deltas mean the address is below VT.

## 14.20 reference deltas

Sanity check only (verified 14.20 bundle, **not** 14.42; VT `0x71a08f0`):
`wk_client_ap 0xcd2a0`, `wk_fake_client_vtable 0xcd018` (gap `0x288`), slot 4
`wk_ret -0x317f1a0`, wrapper vtable `-0x36200`, `wk_function_ap -0x3e380`,
`wk_function_slot2 -0x299faf0`, `GOT_OFFSET 0x1cf000`. The probe assumes none
of these for 14.42.

elnino (`BreadJS/elnino`, 14.20/14.22/14.23, `src/native/boot.js`) uses the
same K1 flow: graph at CF+`0x58`, wrapper `W+0` = `wk_function_ap`,
`W+8` = argument, `W+0x10` = function, slot2 thunk `call-[W+0x10]([W+8])`,
`sizeAdjust` triggers, separate `jmp_buf`. Its 14.20 `wk_function_ap` is
`0x8180` below the observer wrapper vtable (slot0 = `wk_ret`) and its GOT
`setjmp` slot `0x3e38` is `0x30` past the import cluster tail `0x3e08`.
14.42 has the same table shape and candidate D `setjmp` `0x2a68` is `+0x30`
past tail `0x2a38`; libc RVAs `memcpy 0x5ad80`, `time 0x64cb0`,
`strerror 0x7b5a0` agree. Details: `analysis/elnino-crosscheck.md`. This
supports candidate D; 14.42 is proven only when step 2 gives `ok=1` and
step 3 gives `returned=1`.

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

Probe v6 ran on two boots (run 5 libc base `0x800808000`, run 6
`0x80e888000`); the cluster, bands and 10 libc-band `0x50` pairs agree.
Entries in GOT+`0x0..0x6000`: 996 (run 5) / 1054 (run 6), last at GOT+`0x3c20`.
Lowest libc / memcpy / time: `0x490`@`0x19b8` / `0x5ad80`@`0x3bf0` /
`0x64cb0`@`0x2018` in both. Slot `0x2828` (14.20 longjmp) is another band;
slots `0x3e38`, `0x46f8`, `0x4fd0` read 0. Full table, the 10 pairs (A-J)
and notes: `analysis/got-runs.md`. Candidate D (`setjmp` libc+`0x5de20` @
GOT+`0x2a68`, `longjmp` libc+`0x5de70` @ GOT+`0x2a40`) is the pair probe v10
tests; candidate E hi is `strerror` (`0x7b5a0`).

## Risks and limits

- **Runs 5, 6, 7 and 8 passed restoration.** Run 8 ran probe v7 to
  `K1_DIAG_NO_CALL` (`time=0`, `cycles=133`, restore ok=1); runs 9 and 10
  died in a trigger that used a stage vtable copy (see top). Probe v10 uses
  one only in the fallback.
- **FontRanges entry may be patched.** If 14.42 patched the reentrancy bug,
  Stage 1/2 stops with `MEASURE-ABORT stage1-no-leak` or `stage2-no-OOB`.
- **Text is execute-only.** `.text` reads kill the WebProcess, so gadget RVAs
  cannot be measured here. The libkernel syscall gadget can still come from
  the lowest libkernel import pointer plus 7, as in 14.20.
- **GOT base is a candidate.** `0x1d0000` is inferred from the libkernel
  cluster; the dump and pair search should confirm it.
- **setjmp/longjmp pair and callable table are not confirmed.** Ten
  libc-band pairs are `0x50` apart. Probe v10 tests candidate D (`setjmp`
  libc+`0x5de20` @ GOT+`0x2a68`, `longjmp` libc+`0x5de70` @ GOT+`0x2a40`)
  through the callable table candidate (`VT - 0x3e878`). A wrong table or
  pair can kill the WebProcess; the last `K1-SYNC-*`/`K1-POST-*` mark names
  the step. Change `K1_CANDIDATE_INDEX` in `src/measure/k1-fixture-v7.js`
  for another pair.
- **WebProcess is one-shot.** Close and reopen the User's Guide page for a
  new run.
- **No kernel work.** Userland WebKit pointers, GOT candidates and one
  setjmp/longjmp test only.

## Next steps after the log

1. Run probe v10 (copy the updated `k1-diag-v8.js` and `k1-test-v8.js` to
   the PC folder) and send `beacons.log`. Read in order:
   `K1-VT`, `MEASURE-K1-RELAY-REF`/`K1-POST-1` (`arg10`, `c28`, `g78`,
   `g7c`, `cfOp`, `cfMax`), `MEASURE-K1-CALLABLE-TABLE`,
   `MEASURE-K1-CALLABLE`/`K1-POST-1B` (`arg10`, `c28`),
   `MEASURE-K1-SJ`/`K1-POST-2` (`buf`, `rip`, `rsp`, `cw`, `mx`, `ok`),
   `MEASURE-K1-LJ-POST`/`K1-POST-3`, `MEASURE-K1-PROBE`/`K1-POST-4A`..`4E`,
   `K1-RESTORE`, `K1-RESULT`. The last `K1-SYNC-*` or `K1-POST-*` mark names
   the trigger that killed the WebProcess.
   - Relay `arg10=0x22`: the fake graph, observer and `Function::call` work.
     `arg10=0x21` with `cfOp=1|cfMax=2`: `iterateClients` reached the fake
     client but the observer did not call the callable; unchanged
     `cfOp`/`cfMax`: the trigger did not run `iterateClients`. Fallback
     `4A`..`4E` `c28` values show which client slots are called.
   - Callable `arg10=0x22`: table and elnino wrapper layout work;
     `arg10=0x21` drops steps 2/3 (`MEASURE-K1-SKIP`); `K1_CALLABLE_TABLE`
     aborts before the trigger if the table shape differs.
   - `sjOk=1` with `cw=0x037f`: candidate D setjmp wrote a FreeBSD jmp_buf;
     `ljTried=1` and `returned=1`: candidate D longjmp resumed the step-2
     context.
2. Fill `src/firmware/offsets/14.42.js` with VT-anchored deltas (or RVAs
   once the base is confirmed) after cross-boot agreement.
3. Get 14.42 WebKit gadget RVAs from a readable image or another code-pointer
   source (`.text` is execute-only).
4. Port the 14.20 native stage (`boot.fast.js`) to the VT-anchor convention,
   then to 14.42 kernel offsets (separate kernel measurement needed).

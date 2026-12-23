# Probe v13 plan: 14.42 G1 test, setcontext GOT scan, no-WebKit-.text route

Status: design only. The console has not run probe v13 yet. Every 14.42
result below is a hypothesis until the next host log arrives.

## 1. Probe v13 changes (not yet run)

Loader (`src/main.js`): `got-scan-v6.js`, `setctx-scan-v1.js`,
`k1-fixture-v7.js`, `k1-locate-v7.js`, `k1-diag-v9.js`, `k1-test-v9.js`.
The v8 files stay in the tree but are not loaded. Probe v13 keeps steps
0-3 of probe v12 and adds:

- step 4 `g1` (`k1-diag-v9.js`, `k1-test-v9.js`): test whether candidate D
  `setjmp+0x1b` behaves like the 14.40 G1 gadget.
- `setctx-scan-v1.js`: scan the readable GOT window for a `setcontext`
  pointer after the v6 scan (no new P45 redirect, no cycles).

### 1.1 Step 4 G1 test

Facts from runs 14-43 (proven):

- Candidate D: `setjmp = GOT+0x2a68 = libc+0x5de20`, `longjmp =
  GOT+0x2a40 = libc+0x5de70`, delta `0x50`.
- Step 2 gives a valid FreeBSD jmp_buf: `rip = VT-0x16c175b` (`R` below is
  the saved `rsp`), `rbx`, `rbp`, `r12..r15`, `cw=0x037f`, `mx=0x9fe1`.
- Step 3 `longjmp` restores it and the setter returns (`returned=1`).

FreeBSD 13/14 `setjmp.S` (the byte shape matches 14.23 PR #412 and 14.40
G1):

- `setjmp+0x1b`: `pop rdi; mov rcx,rdi; mov rdx,[rsp]; mov [rcx],rdx;
  mov [rcx+8],rbx; mov [rcx+0x10],rsp; mov [rcx+0x18],rbp;
  mov [rcx+0x20..0x38],r12..r15; fnstcw [rcx+0x40]; stmxcsr [rcx+0x44];
  xor eax,eax; ret` = G1.
- `setjmp+0x48` = `xor eax,eax; ret` (entry at the last stmxcsr byte) and
  `setjmp+0x4c` = `ret`.
- `longjmp` (setjmp.S) pushes `rdi`/`rsi`, calls `__libc_sigprocmask`,
  loads the jmp_buf, writes RIP at `[RSP]` and `ret`s.
- 14.40 G1 = `GOT[640]+0x1b` works via `longjmp` (p1178/p1190), but that
  `longjmp` (GOT[635]) is not the setjmp.S companion (it sits `0x3c850`
  below GOT[640] in 14.40). Do not use its jump tail to predict 14.42.

Step 4 design:

- `J1` at stage `g+0xa00` = copy of the step-2 jmp_buf; `J1+0x00 =
  setjmp+0x1b` (G1), `J1+0x10 = R-0x10`; all other fields and the sigmask
  copy from step 2.
- Pre-write `J1` at `R-8` with a P45 pointer write (3 cycles, `K1-G1-STK`).
- Trigger through the same `k1_do_fire` call site: `W+8 = J1`,
  `W+0x10 = candidate D longjmp`.
- Expected chain: `longjmp` pushes `rdi` = J1 at `R-8`, restores RSP =
  J1.rsp = `R-0x10`, writes G1 at `[R-0x10]`, `ret` -> G1 with RSP =
  `R-8`. G1 pops `rdi = [R-8] = J1`, reads `rdx = [R] = savedRip` (the
  trigger call return address), writes the jmp_buf at J1, `ret` ->
  savedRip with RSP = `R+8` (the step-2 return state). The setter returns
  to JS.
- The `R-8` pre-write makes the chain work also if candidate D `longjmp`
  has no `push rdi` but still uses the FreeBSD `mov [rsp],rcx; ret` tail.

Beacons:

- `MEASURE-K1-G1-PRE`: `step=4|g1|kind=sa|lj|g1|buf|sjRip|sjRsp|fakeRsp`.
- `K1-SYNC-4` (before the trigger), `K1-POST-4` and `MEASURE-K1-G1`
  (after): `returned=1|buf|q0..q8|cw|mx|wantRip|wantRsp|ok|c28|cfOp|cfMax|err`.
- `ok=1` = returned to JS with `q0 = savedRip` (J1+0 changed from G1),
  `q2 = R` (J1+0x10 changed from R-0x10) and `cw=0x037f`. This proves G1
  ran `pop rdi`, the save body and `ret` back into the K1 callback.
- No `K1-POST-4` after `K1-SYNC-4`: the WebProcess died in step 4
  (`setjmp+0x1b` is not G1, or candidate D `longjmp` does not use the
  FreeBSD tail). `K1-POST-4` with `ok=0`: it returned but the fields differ.
- `MEASURE-K1-RESULT` adds `g1Tried` and `g1Ok`.
- Cost: 3 cycles for the P45 pre-write + 3 cycles for the step-4 counts
  (expect about 146/256 total on the console).

### 1.2 setcontext GOT scan

`setctx-scan-v1.js` runs on `fr_corrupted` right after v6 `fr_scan_got()`
and before the K1 test. It finds the libkernel-like cluster (14.20 shape:
`n=31`, `span=0x478e0`; filter 10..70 entries, span `0x40000..0x50000`),
takes `first` = lowest value, and logs (slots are GOT-relative, base delta
`0x1d0000`):

- `MEASURE-SC-LK`: `found|n|span|first|firstSlot|last|near|syscallCand|
  ext|cycles`; `syscallCand = first+7` (elnino 14.20/14.23 rule: lowest
  libkernel import + 7 = `mov r10,rcx; syscall; ret`; not proven on 14.42).
- `MEASURE-SC-NEAR-*`: external entries in
  `[first-0x30000, first+0x100000]` outside the cluster, as `slot@value|d=`.
- `MEASURE-SC-PRED`: 14.40-shape prediction with `first = getpid =
  lkb+0x1ba50`: `setctx = first+0xf70` (`lkb+0x1c9c0`), `sigret =
  first+0x1580` (`lkb+0x1cfd0`), `mprot = first+0x1130` (`lkb+0x1cb80`),
  `errno = first-0xc1c0` (`lkb+0xf890`). Each logs the predicted value and
  its exact GOT slot(s), or `none`.
- `MEASURE-SC-LOW-0/1`: low-12 matches (`0x9c0` setcontext, `0xfd0`
  sigreturn, `0x890` errno, `0xa50` getpid, `0xc10`, `0x760` mprotect) in
  the same value range, up to 3 slots each.

Limits:

- On 14.40 `setcontext` was not in the GOT; it was computed as
  `lkb+0x1c9c0` from the errno GOT pointer (`lkb = errno-0xf890`).
- The 14.42 31-entry cluster low-12 set (`c90,e00,f20,...,570`) does not
  match the 14.40 libkernel low-12 set (`a50` getpid, `890` errno, `9c0`
  setcontext, `fd0` sigreturn, `c10/760` mprotect). The 14.42 libkernel
  build likely differs, so `SC-PRED` is a shape hypothesis only.
- In the run 5 dump there are 32 external entries near `first`: the 31
  cluster entries and slot `0x2990` = `first+0xe8550` (low-12 `0x1e0`).
  No GOT value equals the 14.40 predictions. If a predicted value is
  present, it joins the cluster value range and `n` rises above 31.
- A `none` result means no such pointer is in the readable GOT; setcontext
  then must be computed from a libkernel base anchor (still missing for
  14.42).

## 2. Reading the next log

| Next log | Meaning | Next step |
|---|---|---|
| `MEASURE-K1-G1 ... ok=1` | 14.42 `setjmp+0x1b` = G1 (like 14.40) | keep G1; probe v14 can test `setcontext` |
| `K1-SYNC-4` but no `K1-POST-4` | step 4 died: not G1 or longjmp tail differs | do not use `setjmp+0x1b` in a chain |
| `MEASURE-K1-G1 ... ok=0` | returned but fields differ | compare `q0/q2` with `wantRip/wantRsp` |
| `MEASURE-SC-PRED ... setctxSlot != none` | GOT has a 14.40-shape setcontext pointer | verify it with a probe v14 call |
| `SC-PRED` all `none`, `SC-NEAR` lists libkernel pointers | libkernel build differs; GOT has no setcontext | derive lkb from a 14.42 anchor; use `SC-NEAR` deltas |
| `MEASURE-SC-LK found=0` | cluster missing on this boot (ASLR filter) | rerun or use raw `GOT-BEST` data |

## 3. Route without WebKit `.text` gadgets (if G1 and setcontext work)

Current 14.42 facts: `.text` is XOM (runs 3/4 died on reads); no WebKit
gadget RVAs are readable. The K1 callback trigger (steps 1b-3) and the
captured return state are proven.

### 3.1 Primitives that need no WebKit `.text`

1. **K1 trigger**: the callable wrapper (`W+0` = `VT-0x3e878`, slot2 calls
   `[W+0x10]([W+8])`) calls one function with `rdi = [W+8]`. No `.text`
   gadget, no stage vtable.
2. **G1** (if step 4 `ok=1`): `pop rdi;` save body at `[rdi]`; `ret`. It
   also writes `rbx, rbp, r12..r15, rsp, rip, cw, mxcsr` to `[rdi+8..]`.
3. **setcontext(U)** (if the GOT scan or a libkernel-base anchor gives its
   address): `W+0x10 = setcontext`, `W+8 = U` calls it directly with
   `rdi = U` (no Math.cos trampoline; 14.42 has the live callback).
   The 14.40 probes p1188/p1190 prove this layout for a forged FreeBSD
   ucontext at `U` (mcontext at `U+0x40`); the other register fields are
   inferred from FreeBSD `mcontext_t` and are not yet tested:

   | field | offset | field | offset |
   |---|---|---|---|
   | `rdi` | `+0x48` | `rax` | `+0x78` |
   | `rsi` | `+0x50` | `rbx` | `+0x80` |
   | `rdx` | `+0x58` | `rbp` | `+0x88` |
   | `rcx` | `+0x60` | `r10` | `+0x90` |
   | `r8` | `+0x68` | `r11` | `+0x98` |
   | `r9` | `+0x70` | `r12..r15` | `+0xa0..+0xb8` |
   | `fs`/`gs` | `+0xc4`/`+0xc6` | `flags`/`es`/`ds` | `+0xd0`/`+0xd4`/`+0xd6` |
   | `rip` | `+0xe0` | `cs` | `+0xe8` |
   | `rflags` | `+0xf0` | `rsp` | `+0xf8` |
   | `ss` | `+0x100` | | |

   Constants used by p1188/p1190: `cs=0x43`, `ss=0x3b`, `rflags=0x202`,
   `fs=0x13`, `gs=0x1b`, `es=ds=0x3b`, `flags=1`, `+0x108=0x480`,
   `+0x110=0x10000`, `+0x118=0x20001`. `setcontext` in 14.40 was reached
   through the `Math.cos` trampoline, which pre-reads `[m_scope+0x38]`;
   the K1 callable wrapper does not, so `U+0x38` is free when called via
   `W`.
4. **Syscall**: `rip = syscallCand` (`first+7`), `rax = syscall number`,
   args in `rdi, rsi, rdx, r10` (or `rcx` for the wrapper's `mov r10,rcx`),
   and `rsp = chain` with `[chain]` = next RIP (the stub ends in `ret`).
   Unproven on 14.42; test it before use.
5. **Return to JS**: setcontext frame with `rip = savedRip`
   (`VT-0x16c175b`, module RVA `0x5adf68d` with the VT RVA hypothesis
   `0x71a0de8`; same as the 14.40 albatrosify callback RVA), `rsp =
   savedRsp+8`, `cs=0x43`, `ss=0x3b`, `rflags=0x202`. It resumes the proven
   step-2 K1 callback return. `longjmp` to the step-2 jmp_buf (step 3) is
   the other proven return path.
6. **Loop**: JS trigger -> `setcontext(U0)` -> syscalls/G1 chain ->
   return-to-JS -> JS reads stage memory -> next trigger. All pointers live
   in libc/libkernel (known or scanned) or in the captured return state;
   no WebKit `.text` gadget.

### 3.2 Open items before the kernel stage

- **`store_rax` replacement**: G1 and setcontext do not store `rax`.
  Syscalls that write to memory (`pipe`, `read`, `gettimeofday`, etc.)
  cover buffer results and can return to JS for read-back. A scalar `rax`
  result still needs one of: a memory-output syscall, a libc helper that
  stores `rax` (libc base = `setjmp-0x5de20`; no such offset is known), or
  another chain trick. 14.23 PR #412 reports `sigreturn(417)` OOM; 14.42
  `sigreturn(417)` is untested.
- **setcontext address**: GOT slot from probe v13, or computed from a
  14.42 libkernel base anchor (`lkb + 0x1c9c0` if the 14.40 offset
  carries).
- **Syscall wrapper**: `first+7` must be tested (probe v14: setcontext
  frame with `rax=getpid`, `rip=syscallCand`, `rsp=chain`; `[chain] =
  G1` -> `setcontext` -> return-to-JS).
- **14.42 kernel offsets**: the data-only kernel patch chain still needs
  14.42 kernel values (`security_flags`, `allproc`, `gvmspace`,
  `kdata_base`, `pipe_ops`, `cr_prison`); not public for 14.42.
- **If setcontext is unavailable**: G1 alone gives `pop rdi`/save/`ret`;
  `longjmp` restores `rbx, rbp, r12..r15, rsp, rip` but not `rsi/rdx/rax`.
  Without setcontext or a libkernel syscall anchor, the chain cannot yet
  reach syscalls without a `.text` pivot.

## 4. Probe v14 sketch (after the v13 log)

If step 4 `ok=1` and a setcontext address is known:

1. Forge `U` at stage `g+0x1000`: fill the 14.40 p1188 fields, set
   `U+0x48 = &stage_slot`, `U+0xE0 = libc time` (`GOT+0x2018`, known from
   runs 8-10), `U+0xF8 = CH`, `[CH] = G1`, `[CH+8] = T`,
   `[CH+0x10] = captured savedRip` (check RSP handling: after G1's `ret`,
   RSP = CH+0x18; test the return-to-JS frame separately first).
2. Call it through the K1 wrapper (`W+8 = U`, `W+0x10 = setcontext`).
   `time(&stage_slot)` writes an epoch value: JS read-back proves
   setcontext loaded `rdi`, `rip` and `rsp`; `returned=1` proves the
   stack chain.
3. Test `rax` through the syscall wrapper (`rax = getpid`, `rip =
   syscallCand`, `[CH] = G1` ...), then a buffer-output syscall
   (`pipe(fds)` writes two fds to stage).
4. Then add the return-to-JS frame (`rip = savedRip`, `rsp = savedRsp+8`)
   and build the JS-driven loop.

No probe v14 code is written yet; it depends on the v13 log.

// PS5 firmware 14.42 offsets.
//
// PLACEHOLDER. NOT CALIBRATED ON 14.42. calibrated:false.
//
// No 14.42 WebKit/kernel offset is public. The probe in
// src/measure/fontseg-1442.js derives candidate values at runtime and
// beacons them; fill this table only after reviewing a console log.
// Keep calibrated:false until every field the native stage consumes is
// measured and verified.
//
// Console measurements (ten runs, 2026-12-22; the object-graph deltas are
// the same on all runs). All values are deltas from the Stage-2 vtable
// pointer VT. They are candidates until the native chain is gate-verified.
const MEASURED_FROM_VT = {
  wk_client_ap: 0xccde8,
  wk_client_ap_minus_fake_vtable: 0x288,
  wk_fake_client_vtable: 0xccb60,
  wk_client_font_property_changed: -0x31971c8, // vtable slot 4 / wk_ret
  observer_wrapper_vtable: -0x366f8,
  // Candidate callable table at functionAP-0x8180 (elnino 14.20:
  // wk_function_ap = observer wrapper vtable - 0x8180). Run 8/9/10 slots
  // (deltas): 0x0 -0x31971c8 (empty stub = wk_client_ap slot 4 / wk_ret),
  // 0x8 -0x30dbdf8, 0x10 -0x29a9078 (call thunk), repeated at 0x40/0x48/0x50.
  // Slot2 - slot0 = 0x7df8b0 (14.20 0x7df6b0). elnino's K1 wrapper layout:
  // W+0 = table, W+8 = argument, W+0x10 = function; slot2 calls
  // [W+0x10]([W+8]). Probe v10 step 1b gates on these slots before use.
  // Setjmp/longjmp candidate D (libc+0x5de20 at GOT+0x2a68, libc+0x5de70
  // at GOT+0x2a40): elnino 14.20 has setjmp slot 0x3e38 = 0x30 past its
  // import cluster tail 0x3e08; 14.42 has setjmp at 0x2a68 = 0x30 past the
  // cluster tail 0x2a38, longjmp at 0x2a40, and libc RVAs memcpy 0x5ad80,
  // time 0x64cb0, strerror 0x7b5a0 match elnino's 14.20 libc (candidate E
  // hi = strerror+0x50). Still not confirmed. Run 7 gave no jmp_buf
  // (MEASURE-K1-SJ ok=0), run 8 gave MEASURE-K1-DIAG time=0 (abort
  // K1_DIAG_NO_CALL), run 9 (v8) stopped after MEASURE-K1-DIAG-GOT (cycles=118)
  // and run 10 (v9) stopped after K1-SYNC-REACH kind=sa|cycles=121; both used
  // a stage copy of the client vtable. Probe v10 uses the real fake client
  // vtable and no libc call before step 2: step 1 relay (stage fake vtable,
  // call slot2 = client ref, W+0x10 0x21 -> 0x22), step 1b callable table
  // gate + client ref call (W+8 arg, W+0x10 fn; arg+0x10 0x21 -> 0x22), step
  // 2 setjmp (jmp_buf at stage g+0x800, separate from W), step 3 longjmp
  // (same trigger kind, same k1_do_fire call site and jmp_buf as step 2),
  // then fallback stage-vtable probes 4A..4E only if step 1 misses. The pack
  // keeps W64(0xb0, callable - 1) (the WeakPtr ref in forEach adds 1).
  wk_function_ap_cand: -0x3e878,
  wk_function_slot2_cand: -0x29a9078,
  // Run 8/9 object slots (deltas from VT): fake client vtable s0 -0x16c33b8,
  // s1 -0x16c3058, s2 stub (-0x31971c8), s3 -0x16bed88, s4 -0x16bebf8,
  // s5 stub, s6 -0x28d9758, s7 -0x16beb08. libc time at GOT+0x2018 was
  // 0x83f390cb0 (run 8), 0x8002f4cb0 (run 9) and 0x839118cb0 (run 10):
  // RVA 0x64cb0. Run 10: VT 0x8218f8de8, CF 0x100027b3c0, stage table
  // 0x10008910a0, libc base 0x8390b4000, candidate D setjmp 0x839111e20 /
  // longjmp 0x839111e70, orig m_clients counts op 7 / max 1024.
  // GOT scan: 31-entry libkernel import cluster (span 0x478e0) at slots
  // 0x1d2930..0x1d2a38. It sits around GOT+0x2950/0x2970 only if the GOT
  // base delta from VT is 0x1d0000 (14.20 was 0x1cf000). Still a candidate.
  got_base_cand: 0x1d0000,
  lk_cluster_first_slot: 0x1d2980,
  lk_cluster_slot_min: 0x1d2930,
  lk_cluster_slot_max: 0x1d2a38,
  // GOT facts from run 5 and run 6 (probe v6). Slots are GOT-relative with
  // got_base_cand. Run 6 (VT 0x83a2ccde8) repeated the run 5 object-graph
  // deltas and all 10 libc-band pairs on a new boot. The external table
  // ends at GOT+0x3c20.
  got_ext_table_end: 0x1d3c20,
  got_dump_entries: 1054, // run 6; run 5: 996
  got_pair50_unique_pairs: 42, // run 6; run 5: 34
  got_pair50_slot_pairs: 44, // run 6; run 5: 36
  // The count differs per boot because fr_is_module_like() uses a window
  // around VT, so a library that lands near WebKit is dropped (ASLR).
  // 144 0x8000000xx noise entries sit at VT slots 0x1f2388..0x1f3858.
  // 4 real external entries are outside the dump window (run 6 values):
  // GOT+0x1b268 @ 0x880858740, GOT+0x272a8 @ 0x880997dc0,
  // GOT+0x272d0 @ 0x880995b00, GOT+0x27390 @ 0x880808020.
  // 14.42 libc band (candidate base 0x800808000 run 5, 0x80e888000 run 6).
  // Values are ASLR-slid, so only the RVAs and slots are stable facts.
  // Exact matches to the 14.00-14.23 libc layout RVAs: libc+0x490 (lowest
  // import) at GOT+0x19b8, libc+0x5ad80 (memcpy) at GOT+0x3bf0,
  // libc+0x64cb0 (time) at GOT+0x2018. The band fits libSceLibcInternal
  // (14.00 memcpy 0x5ad80, text size 0x128000), the module that holds the
  // 14.20 setjmp/longjmp imports. 10 libc-band 0x50 pairs (A-J) are
  // setjmp/longjmp candidates; none is confirmed. Run 6 repeated all 10
  // with the same RVAs. Slot 0x2828 (14.20 longjmp) holds a pointer in
  // another band (run 5 0x82e64.., run 6 0x80a1c..); slots 0x3e38, 0x46f8,
  // 0x4fd0 read 0; slot 0x3428 (14.20 mprotect) is not a libkernel pointer.
  got_memcpy_slot: 0x1d3bf0,
  got_time_slot: 0x1d2018,
  got_libc_lowest_import_slot: 0x1d19b8,
};

//#region 14.42
const OFFSETS = {
  firmware: '14.42',
  calibrated: false,

  wk_client_ap: 0,
  wk_client_font_property_changed: 0,
  wk_function_ap: 0,
  wk_function_slot2: 0,
  wk_fake_client_vtable: 0,
  wk_pivot: 0,
  wk_capture: 0,
  wk_ret: 0,
  wk_pop_rax_ret: 0,
  wk_pop_rdi_ret: 0,
  wk_pop_rsi_ret: 0,
  wk_pop_rdx_ret: 0,
  wk_pop_rcx_ret: 0,
  wk_pop_r8_ret: 0,
  wk_pop_r9_ret: 0,
  wk_store_rax_ret: 0,
  wk_pop_rsp_ret: 0,
};
//#endregion

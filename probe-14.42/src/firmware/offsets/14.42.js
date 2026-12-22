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
// Console measurements (four runs, 2026-12-22; the object-graph deltas are
// the same on all runs). All values are deltas from the Stage-2 vtable
// pointer VT. They are candidates until the native chain is gate-verified.
const MEASURED_FROM_VT = {
  wk_client_ap: 0xccde8,
  wk_client_ap_minus_fake_vtable: 0x288,
  wk_fake_client_vtable: 0xccb60,
  wk_client_font_property_changed: -0x31971c8, // vtable slot 4 / wk_ret
  observer_wrapper_vtable: -0x366f8,
  // Candidate callable table at functionAP-0x8180. Slot 0 equals slot 4,
  // slot 2 is the wk_function_slot2 candidate. Not yet gate-verified.
  wk_function_ap_cand: -0x3e878,
  wk_function_slot2_cand: -0x29a9078,
  // GOT scan: 31-entry libkernel import cluster (span 0x478e0) at slots
  // 0x1d2930..0x1d2a38. It sits around GOT+0x2950/0x2970 only if the GOT
  // base delta from VT is 0x1d0000 (14.20 was 0x1cf000). Still a candidate.
  got_base_cand: 0x1d0000,
  lk_cluster_first_slot: 0x1d2980,
  lk_cluster_slot_min: 0x1d2930,
  lk_cluster_slot_max: 0x1d2a38,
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

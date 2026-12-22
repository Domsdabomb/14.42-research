// PS5 firmware 14.42 offsets.
//
// PLACEHOLDER. NOT MEASURED ON 14.42. calibrated:false.
//
// No 14.42 WebKit/kernel offset is public. The probe in
// src/measure/fontseg-1442.js derives candidate values at runtime and
// beacons them; fill this table only after reviewing a console log.
// Keep calibrated:false until every field the native stage consumes is
// measured and verified.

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

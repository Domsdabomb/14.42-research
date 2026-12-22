// PS5 firmware 14.42 heap geometry placeholders.
//
// PLACEHOLDER. NOT MEASURED ON 14.42. calibrated:false.
//
// The 14.42 fontRanges probe does not use these anchors (they belong to
// the legacy FontFace arw.js path). They are kept only so the probe bundle
// has the same file structure as the 14.20 full chain. Do not mark
// calibrated:true without console evidence.

//#region 14.42
const GEOMETRY = {
  firmware: '14.42',
  calibrated: false,
  early_string_index: 0,
  early_dash_index: 0,
  stage_bias_cells: 0,
  winner_anchor: 0,
  expected: null,
};
//#endregion

//#region Errors
window.onerror = function (message, source, line, column, error) {
  let msg = message;

  if (error && error.stack) {
    msg += `\n${error.stack}`;
  } else {
    msg += `\n@${source}:${line}:${column}`;
  }

  logger.error(msg);
  return true;
};

window.onunhandledrejection = function (event) {
  const err = event.reason;

  let msg = err && err.message ? err.message : String(err);

  if (err && err.stack) {
    msg += `\n${err.stack}`;
  }

  logger.error(msg);
};
//#endregion

//#region Loader
const LOAD_TIMEOUT_MS = 15000;
const CACHE_TAG = String(Date.now());

function load_script(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const timer = setTimeout(() => {
      cleanup();
      reject(new Error(`Timeout loading script: ${src}`));
    }, LOAD_TIMEOUT_MS);

    function cleanup() {
      clearTimeout(timer);
      script.onload = null;
      script.onerror = null;
      script.remove();
    }

    script.src = src.includes('?') ? src : `${src}?v=${CACHE_TAG}`;
    script.onload = () => {
      cleanup();
      resolve();
    };
    script.onerror = () => {
      cleanup();
      reject(new Error(`Failed to load script: ${src}`));
    };

    document.head.appendChild(script);
  });
}
//#endregion

//#region Bootstrap
async function main() {
  await load_script('src/core.js');
  logger.init();

  version.init();

  if (version.console !== 5) throw new Error(`Unsupported console ${version.console}`);
  if (FW_VERSION !== '14.42') {
    throw new Error(`Unsupported firmware ${FW_VERSION}; this probe supports PS5 firmware 14.42 only`);
  }

  await load_script(`src/firmware/offsets/${FW_VERSION}.js`);
  if (typeof OFFSETS === 'undefined' || OFFSETS.firmware !== FW_VERSION) {
    throw new Error(`Offsets do not match firmware ${FW_VERSION}`);
  }
  if (OFFSETS.calibrated !== false) {
    throw new Error('14.42 offsets must stay calibrated:false until measured on the console');
  }
  logger.info('offsets: 14.42 placeholders (calibrated:false); probe does not consume them');

  await load_script(`src/firmware/calibration/${FW_VERSION}.js`);
  if (typeof GEOMETRY === 'undefined' || GEOMETRY.firmware !== FW_VERSION) {
    throw new Error(`Calibration does not match firmware ${FW_VERSION}`);
  }
  if (GEOMETRY.calibrated !== false) {
    throw new Error('14.42 geometry must stay calibrated:false until measured on the console');
  }
  logger.info('geometry: 14.42 placeholders (calibrated:false); fontRanges probe does not use them');

  await load_script('src/measure/fontseg-1442.js');
  await load_script('src/measure/got-scan-v6.js');
  await load_script('src/measure/setctx-scan-v1.js');
  await load_script('src/measure/k1-fixture-v7.js');
  await load_script('src/measure/k1-locate-v7.js');
  await load_script('src/measure/k1-diag-v9.js');
  await load_script('src/measure/k1-test-v9.js');
  await fontseg_measure_main();
}
//#endregion

main().catch((error) => logger.error((error && error.stack) || error));

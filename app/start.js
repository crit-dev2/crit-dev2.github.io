import init, * as bindings from './ag-ui.js';
const wasm = await init({ module_or_path: './ag-ui_bg.wasm' });


window.wasmBindings = bindings;


dispatchEvent(new CustomEvent("TrunkApplicationStarted", {detail: {wasm}}));

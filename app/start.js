import init, * as bindings from './crit-ui.js';
const wasm = await init({ module_or_path: './crit-ui_bg.wasm' });


window.wasmBindings = bindings;


dispatchEvent(new CustomEvent("TrunkApplicationStarted", {detail: {wasm}}));

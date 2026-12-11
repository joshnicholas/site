import * as universal from '../entries/pages/_page.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+page.js";
export const imports = ["_app/immutable/nodes/2.QrxEno0W.js","_app/immutable/chunks/H6BN262_.js","_app/immutable/chunks/DkJIDtG0.js","_app/immutable/chunks/D6g0s87d.js","_app/immutable/chunks/DNbvW9T2.js","_app/immutable/chunks/CJM3TCyh.js","_app/immutable/chunks/DpvLl3rD.js","_app/immutable/chunks/kVCkZ1VV.js","_app/immutable/chunks/BPdYoBS1.js","_app/immutable/chunks/3TX_4Ftn.js","_app/immutable/chunks/DwKFAJBb.js","_app/immutable/chunks/Vc5UEEZC.js","_app/immutable/chunks/ilNiupHu.js"];
export const stylesheets = ["_app/immutable/assets/radio.CXLNCSi6.css","_app/immutable/assets/2.CQgHCNYz.css"];
export const fonts = [];

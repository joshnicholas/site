import * as universal from '../entries/pages/journalism/_page.js';

export const index = 5;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/journalism/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/journalism/+page.js";
export const imports = ["_app/immutable/nodes/5.Dv2JT8Ii.js","_app/immutable/chunks/C1FmrZbK.js","_app/immutable/chunks/H6BN262_.js","_app/immutable/chunks/DkJIDtG0.js","_app/immutable/chunks/kVCkZ1VV.js","_app/immutable/chunks/DNbvW9T2.js","_app/immutable/chunks/CJM3TCyh.js","_app/immutable/chunks/DpvLl3rD.js","_app/immutable/chunks/BPdYoBS1.js","_app/immutable/chunks/3TX_4Ftn.js","_app/immutable/chunks/DwKFAJBb.js"];
export const stylesheets = ["_app/immutable/assets/radio.CXLNCSi6.css","_app/immutable/assets/5.B_uMFwZQ.css"];
export const fonts = [];

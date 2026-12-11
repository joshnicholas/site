import * as universal from '../entries/pages/about/_page.js';

export const index = 3;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/about/_page.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/about/+page.js";
export const imports = ["_app/immutable/nodes/3.C5XXuy36.js","_app/immutable/chunks/H6BN262_.js","_app/immutable/chunks/DkJIDtG0.js","_app/immutable/chunks/BawzQbNd.js","_app/immutable/chunks/3TX_4Ftn.js","_app/immutable/chunks/Vc5UEEZC.js","_app/immutable/chunks/DN-7MO70.js","_app/immutable/chunks/BPdYoBS1.js","_app/immutable/chunks/DNbvW9T2.js","_app/immutable/chunks/DwKFAJBb.js"];
export const stylesheets = ["_app/immutable/assets/3.CnVjr-KN.css"];
export const fonts = [];

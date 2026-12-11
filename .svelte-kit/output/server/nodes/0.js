import * as universal from '../entries/pages/_layout.js';

export const index = 0;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_layout.svelte.js')).default;
export { universal };
export const universal_id = "src/routes/+layout.js";
export const imports = ["_app/immutable/nodes/0.CLCSO_T6.js","_app/immutable/chunks/H6BN262_.js","_app/immutable/chunks/DkJIDtG0.js","_app/immutable/chunks/DpvLl3rD.js","_app/immutable/chunks/BawzQbNd.js","_app/immutable/chunks/3TX_4Ftn.js","_app/immutable/chunks/Vc5UEEZC.js","_app/immutable/chunks/DwKFAJBb.js"];
export const stylesheets = ["_app/immutable/assets/0.bXlh8PUM.css"];
export const fonts = [];

// Single source of truth for the page background colour, shared by TopBar
// and Navvy so both can take it as a literal prop (see their comments)
// instead of each independently reading `var(--color-background)` from
// app.css. Keep this in sync with the --color-background value in app.css.
export const bg = '#5c506f';

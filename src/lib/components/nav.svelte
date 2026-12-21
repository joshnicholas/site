<script>
    import { onMount } from 'svelte'

    export let upDown = 'down'
    // A literal colour, not `var(--color-background)` — the 'down' case is
    // a `position: sticky` bar that paints before app.css's bundled
    // stylesheet (or a page's own <svelte:head> override) is guaranteed to
    // have applied, so a custom-property reference here used to briefly
    // resolve to nothing and show the page's default background through.
    // Callers should pass the actual colour (see $lib/theme.js, or the
    // page's own override colour if it sets one).
    export let background = '#5c506f'

    // No margin-top on the 'down' (sticky bottom bar) case: this nav sits in
    // a sticky, solid-background wrapper now, and that margin used to leave
    // a gap above the border line where the page background showed through
    // instead of the bar. The border line should be the top edge of the bar.
    //
    // Both reactive (`$:`), not plain `let` — this component lives in the
    // root layout and is only ever created once per full page load, then
    // reused across every client-side navigation. A plain `let` would freeze
    // these at whatever `background`/`upDown` was passed in on that first
    // mount, so the bar would keep showing the first page's colour until a
    // hard refresh re-created it.
    $: csso = upDown.toLowerCase() == 'down' ? 'border-top: 2px solid var(--color-ui-accent);padding-top:0.5rem;display:inline-block;' : 'border-bottom: 2px solid var(--color-ui-accent);margin-bottom:1.25rem;padding-bottom:0.5rem;display:inline-block;'
    // iOS Safari's address/toolbar chrome collapses after the page first
    // paints, which grows the visual viewport — during that resize a strip
    // below this bar's actual box can briefly show the page's own background
    // instead of the bar before `sticky` positioning catches up, reading as a
    // flash of the page "underneath" the nav. The `::after` below (see
    // <style>) paints this bar's colour into a block that starts exactly at
    // its bottom edge and extends well past it, so that strip is already
    // covered the instant the real viewport grows into it. (A box-shadow
    // offset was tried first, but an offset shadow is a *duplicate* of the
    // box shifted down, not a continuous fill — it left an uncovered gap
    // right at the edge where the flash actually happens.)
    $: wrapStyle = upDown.toLowerCase() == 'down' ? `background:${background};` : ''

    // Belt-and-braces alongside the `::after` bleed above: the bleed only
    // helps if the browser repaints this bar into its new bounds the
    // instant the toolbar-collapse resize happens. If that repaint itself
    // lags a frame (the actual mechanism some reports of this flash come
    // down to), force one by nudging a layer-promoting style property on
    // every `visualViewport` resize — reading `offsetHeight` in between
    // forces the browser to apply it synchronously rather than batching it
    // past the frame we're trying to catch.
    let navEl
    onMount(() => {
        if (!window.visualViewport) return
        const repaint = () => {
            if (!navEl) return
            navEl.style.transform = 'translateZ(0)'
            void navEl.offsetHeight
            navEl.style.transform = ''
        }
        window.visualViewport.addEventListener('resize', repaint)
        return () => window.visualViewport.removeEventListener('resize', repaint)
    })
</script>

<!-- <div class='text-center'>
<div id='navblock' class='block' style={csso}>
    <ul id='navynav' class='space-x-6 flex justify-center text-l font-semibold'>
        <li class="mr-0">
            <a href='/'>scribbles</a>
        </li >
        <li class="mr-0">
            <a href='http://joshnicholas.blog/' rel="me">blog</a>
        </li >
        <li class="mr-0">
            <a href='/journalism'>journalism</a>
        </li >
        <li class="mr-0">
            <a href='/about'>about</a>
        </li >
    </ul>
</div>
</div> -->


<div class="nav-wrap pb-2" style={wrapStyle} bind:this={navEl}>
  <div class="navblock" style={csso}>
    <ul class="navlinks">
      <li><a rel="me" href="/">scribbles</a></li>
      <!-- <li><a href="https://links.joshnicholas.com/">links</a></li> -->
      <li><a rel="me" href="http://joshnicholas.blog/">blog</a></li>
      <li><a rel="me" href="/journalism">journalism</a></li>
      <li><a rel="me" href="/about">about</a></li>
      <!-- <li><a href="https://links.joshnicholas.com/rss">links rss</a></li>
      <li><a rel='me' href="https://joshnicholas.blog/feed">blog rss</a></li> -->
    </ul>
  </div>
</div>

  <style>
      .nav-wrap {
          text-align: center;
          /* Pinned to the bottom of the screen — the image feed scrolls
             underneath it rather than pushing it off screen. */
          position: sticky;
          bottom: 0;
          z-index: 30;
          /* Cancels the layout's `.m-5` bottom margin (1.25rem), which otherwise
             leaves a gap below the bar — invisible on long pages where you scroll
             past it, but visible as a solid-colour strip on short pages like /about
             where the page fits in one viewport. Mirrors the homepage top bar's
             `margin-top: -1.25rem` for the same `.m-5`. */
          margin-bottom: -1.25rem;
      }

      /* See the `wrapStyle` comment above — bleeds this bar's own background
         colour below the viewport's bottom edge, to pre-cover the strip iOS
         Safari's toolbar-collapse resize briefly reveals. `background:
         inherit` forces inheritance of a property (`background`) that isn't
         inherited by default, picking up `.nav-wrap`'s inline colour.
         `position: fixed` (anchored to the viewport, via `bottom` instead of
         `top: 100%`) rather than `absolute` — an absolutely-positioned
         descendant still counts toward its scrolling ancestor's scrollable
         overflow even though it doesn't affect normal-flow sizing, which on
         short pages like /about added 200px of extra scroll room and let
         the sticky nav scroll away from the bottom once the page was
         scrolled into that invisible overflow. A `fixed` element is
         excluded from that calculation entirely, so it can't do that. */
      .nav-wrap::after {
          content: '';
          position: fixed;
          left: 0;
          right: 0;
          bottom: -200px;
          height: 200px;
          background: inherit;
          pointer-events: none;
      }

      .navblock {
          display: inline-block;
      }

      ul {
          list-style: none;
          padding-left: 0;
      }

      .navlinks {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1.1rem;
          font-weight: 600;
          font-size: var(--bar-font-size);
      }
  </style>
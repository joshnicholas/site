<script>
    export let upDown = 'down'

    // No margin-top on the 'down' (sticky bottom bar) case: this nav sits in
    // a sticky, solid-background wrapper now, and that margin used to leave
    // a gap above the border line where the page background showed through
    // instead of the bar. The border line should be the top edge of the bar.
    let csso = upDown.toLowerCase() == 'down' ? 'border-top: 2px solid var(--color-ui-accent);padding-top:0.5rem;display:inline-block;' : 'border-bottom: 2px solid var(--color-ui-accent);margin-bottom:1.25rem;padding-bottom:0.5rem;display:inline-block;'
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


<div class="nav-wrap pb-2">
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
          background: var(--color-background);
          /* Cancels the layout's `.m-5` bottom margin (1.25rem), which otherwise
             leaves a gap below the bar — invisible on long pages where you scroll
             past it, but visible as a solid-colour strip on short pages like /about
             where the page fits in one viewport. Mirrors the homepage top bar's
             `margin-top: -1.25rem` for the same `.m-5`. */
          margin-bottom: -1.25rem;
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
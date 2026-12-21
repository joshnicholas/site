<!-- Invisible marker that calls onIntersect when it scrolls into view.
     Used to grow the rendered image feed in batches instead of mounting
     everything at once. -->
<script>
  import { onMount, tick } from 'svelte';

  let { onIntersect, rootMargin = '800px 0px 800px 0px' } = $props();

  // The bottom margin of `rootMargin`, used to manually re-check this
  // element's position after each load (see `checkAndLoad` below). Assumes
  // the "Npx 0px Npx 0px" shape the default (and only current caller) uses.
  const marginPx = parseInt(rootMargin.split(' ')[2]) || 0;

  let el = $state();

  // A plain enter/exit IntersectionObserver only fires on a true/false
  // crossing. When one batch adds less height than the viewport+rootMargin
  // zone — e.g. the desktop multi-column image grid, where a batch splits
  // across 3 short columns instead of stacking into one tall one — the
  // sentinel can land fully inside that zone and then just sit there as
  // more batches load, never crossing out and back in. That stalls the
  // feed partway through with plenty of data left (it reads as the page
  // "getting cut off"). So after every load, re-check its actual position
  // directly and keep loading while it's still within range.
  async function checkAndLoad() {
    const grew = onIntersect();
    if (grew === false) return;
    await tick();
    if (!el) return;
    if (el.getBoundingClientRect().top <= window.innerHeight + marginPx) {
      checkAndLoad();
    }
  }

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) checkAndLoad();
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  });
</script>

<div bind:this={el} aria-hidden="true" style="height:1px;"></div>

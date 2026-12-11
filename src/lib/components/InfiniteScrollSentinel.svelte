<!-- Invisible marker that calls onIntersect when it scrolls into view.
     Used to grow the rendered image feed in batches instead of mounting
     everything at once. -->
<script>
  import { onMount } from 'svelte';

  let { onIntersect, rootMargin = '800px 0px 800px 0px' } = $props();

  let el = $state();

  onMount(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) onIntersect();
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  });
</script>

<div bind:this={el} aria-hidden="true" style="height:1px;"></div>

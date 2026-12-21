<!-- Pagination Component (Svelte 5) -->
<script>
  import Card from '$lib/components/card.svelte'
  // import IndexSlider from '$lib/components/IndexSlider.svelte' // slider removed from the page, kept for possible reuse
  import InfiniteScrollSentinel from '$lib/components/InfiniteScrollSentinel.svelte'

  let { datah, pageLimit, isSortTime = false } = $props();

  let firstImage = $state(0);
  let lastImage = $state(Math.min(pageLimit, datah?.length ?? 0));
  let lenno = $state(datah?.length ?? 0);
  let scrolly = $state();
  let scrollBottom = $state();
  let currentIndex = $state(0);

  // Infinite scroll: render images in growing batches instead of all at
  // once. The component itself is recreated on sort change (see the {#key}
  // in +page.svelte), so a fresh batch size on mount is enough — no need to
  // watch `datah` for changes here.
  const INFINITE_BATCH = pageLimit;
  let renderCount = $state(Math.min(INFINITE_BATCH, datah?.length ?? 0));
  let rows = $derived(datah ? datah.slice(0, renderCount) : []);

  // Returns whether it actually grew `renderCount` — lets the sentinel know
  // when to stop re-checking (see InfiniteScrollSentinel.svelte).
  function loadMore() {
    if (datah && renderCount < datah.length) {
      renderCount = Math.min(renderCount + INFINITE_BATCH, datah.length);
      return true;
    }
    return false;
  }

  // Split rows into 3 columns round-robin for staggered desktop layout
  const columns = $derived([
    rows.map((row, i) => ({ row, i })).filter((_, i) => i % 3 === 0),
    rows.map((row, i) => ({ row, i })).filter((_, i) => i % 3 === 1),
    rows.map((row, i) => ({ row, i })).filter((_, i) => i % 3 === 2),
  ]);

  // Random stagger offsets (relative to the top-aligned row) — re-roll whenever rows changes.
  // Columns are assigned to three non-overlapping bands (shuffled) with jitter kept small enough
  // that adjacent bands can never touch, so the columns can never all land flush with each other.
  let columnOffsets = $state([0, 0, 0]);
  // Reserved space above/below the row so the most-offset column (translateY doesn't affect
  // layout) never overlaps the bar above it or the nav below it.
  let clusterClearance = $state(0);
  $effect(() => {
    // Rolled once on mount (the component is recreated on sort change via the
    // {#key} in +page.svelte, so a fresh roll there is enough). Previously
    // this depended on `rows` directly, which re-rolled — and visibly
    // shifted every already-loaded column — every time the infinite-scroll
    // batch grew.
    const max = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--column-stagger')) || 20;
    const min = 10; // smallest allowed |offset| — no column should ever land visually flush with the rest
    const bandCenters = [-max / 2, 0, max / 2].sort(() => Math.random() - 0.5);
    const jitter = max / 12; // max drift toward a neighboring band is max/12 + max/12 = max/6, well under the max/2 band spacing
    columnOffsets = bandCenters.map((center) => {
      const offset = center + (Math.random() * 2 - 1) * jitter;
      // The middle band (and a jittered outer band, on a small enough --column-stagger)
      // can otherwise dip under the minimum — clamp up to it, keeping the sign.
      return Math.abs(offset) < min ? Math.sign(offset || 1) * min : offset;
    });
    clusterClearance = max / 2 + jitter; // largest possible |offset|
  });

  // Derived values
  const isFirstPage = $derived(lastImage - pageLimit == 0);
  const hasNextPage = $derived(lastImage < lenno);
  const showPrev = $derived(isFirstPage ? "hidden" : 'visible');
  const showNext = $derived(!hasNextPage ? 'hidden' : "visible");

  // Update rows when firstImage, lastImage, or datah changes
  // $effect(() => {
  //   if (datah) {
  //     lenno = datah.length;
  //     rows = datah.slice(firstImage, lastImage);
  //   }
  // });

  // Superseded by the `renderCount`-driven `rows` derived above — `rows` is
  // no longer a plain $state that can be reassigned here.
  // onMount(() => {
  //   if (datah) {
  //     lenno = datah.length;
  //     rows = datah.slice(firstImage, lastImage);
  //   }
  // });

  function handlePrevClick() {
    firstImage -= pageLimit;
    lastImage -= pageLimit;
    scrolly?.scrollIntoView(false);
  }

  function handleNextClick() {
    firstImage += pageLimit;
    lastImage += pageLimit;
    scrolly?.scrollIntoView(false);
  }


  //   $effect(() => {
  //   console.log('Index changed to:', currentIndex);
  // });


// Superseded by infinite scroll (`renderCount` + InfiniteScrollSentinel below).
// This drove `rows` off the IndexSlider's `currentIndex`, which no longer
// applies now that the slider/prev-next controls are out of the page flow.
// $effect(() => {
//   if (!datah || typeof currentIndex !== 'number') return;
//
//   const totalLength = datah.length;
//   const imagesPerPage = pageLimit;
//
//   if (totalLength <= imagesPerPage) {
//     // If we have pageLimit or fewer total images, show them all
//     lenno = totalLength;
//     rows = datah;
//     firstImage = 0;
//     lastImage = totalLength;
//     return;
//   }
//
//   // Simple approach: start index equals currentIndex, show pageLimit consecutive images
//   const startIndex = currentIndex;
//   const endIndex = Math.min(currentIndex + pageLimit, totalLength);
//
//   // If we can't show pageLimit full images from currentIndex, shift back
//   const finalStartIndex = endIndex - startIndex < pageLimit ? Math.max(0, totalLength - pageLimit) : startIndex;
//   const finalEndIndex = finalStartIndex + pageLimit;
//
//   // Update state variables
//   lenno = totalLength;
//   rows = datah.slice(finalStartIndex, finalEndIndex);
//   firstImage = finalStartIndex;
//   lastImage = finalEndIndex;
// });

</script>

<div bind:this={scrolly}></div>

<!-- <div id='pagination' class='mx-auto flex items-center justify-between text-xl pb-5 pt-5'>
  <button 
    id='left' 
    onclick={handlePrevClick}
    style='visibility: {showPrev}'
  >
    Prev
  </button>

  <span class='text-xs font-semibold'>{lastImage}/{lenno}</span>

  <button 
    id='right' 
    onclick={handleNextClick}
    style='visibility: {showNext}'
  >
    Next
  </button>
</div> -->

<!-- Replaced by infinite scroll — kept here rather than deleted in case we
     want a scrubber back for jumping to a specific image.
<div class="container mx-auto pb-2.5">

<IndexSlider sortedData={datah} bind:selectedIndex={currentIndex} {scrolly} />
</div>
-->

<!-- Mobile: single column -->
<div class="container mx-auto md:hidden">
  {#each rows as row, index (row.webp_path)}
    <div class="mb-5">
      <Card {index} {row} eager={index < pageLimit} {currentIndex} selected={currentIndex === (firstImage + index)}/>
    </div>
  {/each}
</div>

<!-- Desktop: 3 explicit staggered columns -->
<div
  class="container mx-auto hidden md:flex gap-5 items-start"
  style="padding-top: {clusterClearance}px; padding-bottom: {clusterClearance}px"
>
  {#each columns as col, c}
    <div class="flex-1" style="transform: translateY({columnOffsets[c]}px)">
      {#each col as { row, i } (row.webp_path)}
        <div class="mb-5">
          <Card index={i} {row} eager={i < pageLimit} {currentIndex} selected={currentIndex === (firstImage + i)}/>
        </div>
      {/each}
    </div>
  {/each}
</div>


<!-- Replaced by infinite scroll — kept here rather than deleted in case we
     want manual paging back as a fallback.
<div class="container mx-auto pb-2.5">

<div class="mt-1.5 w-full flex items-center justify-between py-2.5">
  <button
    class="cursor-pointer hover:opacity-70 select-none font-medium"
    onclick={() => {
      if (currentIndex > 0) {
        currentIndex = Math.max(currentIndex - pageLimit, 0);
        setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 0);
      }
    }}
    disabled={currentIndex <= 0}
  >
    Prev
  </button>

  <button
    class="cursor-pointer hover:opacity-70 select-none font-medium"
    onclick={() => {
      if (currentIndex < datah.length - 1) {
        currentIndex = Math.min(currentIndex + pageLimit, datah.length - 1);
        setTimeout(() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }), 0);
      }
    }}
    disabled={currentIndex >= datah.length - 1}
  >
    Next
  </button>
</div>

</div>
-->

<!-- Grows `renderCount` in batches as this comes into view, instead of
     rendering every image in the set up front. -->
<InfiniteScrollSentinel onIntersect={loadMore} />

<!-- <div id='pagination' class='mx-auto flex items-center justify-between text-xl pt-10'>
  <button
    id='left'
    onclick={handlePrevClick}
    style='visibility: {showPrev}'
  >
    Prev
  </button>

  <span class='text-xs font-semibold'>{lastImage}/{lenno}</span>

  <button
    id='right'
    onclick={handleNextClick}
    style='visibility: {showNext}'
  >
    Next
  </button>
</div> -->

<style>
/* The Modal (background) */

/* Modal Content/Box */

  button {
    color: var(--color-ui-accent);
  }

  button:disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

</style>
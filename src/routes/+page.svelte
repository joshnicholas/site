<script>
import { onMount } from 'svelte';
/** @type {{ data: import('./$types').PageData }} */

let { data, imageDataArray } = $props();

// console.log("data: ", data)

import { setContext } from 'svelte';

import Radio from '$lib/components/radio.svelte'
import { shuffle, descending, ascending } from 'd3-array';
import { timeParse } from 'd3-time-format'

let mounted = $state(false);
onMount(() => { mounted = true; });

let dateparser = timeParse("%Y-%m-%d")

import Imageset from '$lib/components/imageSet.svelte'
import Seo from '$lib/components/Seo.svelte'


let pageLimit = 9
// let sortBy = $state({'Random'})
let sortBy = $state()
sortBy = 'Random'

// Switching sort order swaps out the whole feed (see the {#key} below), so
// jump back to the top rather than leaving the view scrolled deep into a
// now-unrelated set of images.
let previousSortBy = sortBy;
$effect(() => {
  if (mounted && sortBy !== previousSortBy) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  previousSortBy = sortBy;
});

// const options = ['Random', 'Newest', 'Oldest', 'Favs']
const options = ['Random', 'Date', 'Select']

// let containerWidth = $state();


// <img class="cardy w-full h-auto block s-WkVf_r6iowHw" decoding="async" style="border-color:#789DBC;border-width:var(--image-border-width);border-style:solid;" id="0" width="340" height="453" src="/images/bafkreig6xiy7mjocxtdfwanw7k3jskg5lr7dvrmu7mykcdy7vnucgifur4.webp" alt="How's Perth, you ask #scribble" fetchpriority="high">

let removed = ["240725_sending-a-whoooooole_0.jpg",'bafkreiarmnd426qm2jj2cpsyafegwkunnq3qu2ugs2nqpihzlp7272hcm4.webp', 'bafkreiarmnd426qm2jj2cpsyafegwkunnq3qu2ugs2nqpihzlp7272hcm4.jpg',
    'bafkreihj62fpumwbo6oyegyimtwqvh42xjchanogk6v5i7r2zg2jfb3npa.jpg',
    'bafkreig6xiy7mjocxtdfwanw7k3jskg5lr7dvrmu7mykcdy7vnucgifur4.webp',
    'bafkreig6xiy7mjocxtdfwanw7k3jskg5lr7dvrmu7mykcdy7vnucgifur4.jpg',
    'http://localhost:5173/images/rgxummhtp7miwr2h2z75gnego2a8kae5ivcr1odghybefp0yub9fip237pc.webp',
'http://localhost:5173/images/oz45njtul6s74csqfx69qqwfvyn90dost48ta9yx6wv58wtr3w4mrzfa1vu.webp',
'http://localhost:5173/images/dk3nrr4vba8fcuj8w8tbe2gxe71876roi2dvr1hwnvdqh6ddgx1am9fi3wg.webp',
]



let feature = ["240711_last-full-day_0.jpg","240714_escaping-the-hu_0.jpg","240117-misty-sydney-cbd.jpg",
        "240719_pretty-sparkling-day_0.jpg","uncle_e.jpg","240425_its-getting-cold_0.jpg",
        '240711_last-full-day_0.jpg','40402_decided-to-challenge_counter.jpg','230620-escaping-the-heat.jpeg',
        '231008_streetball.jpeg','240124-sydney-ferry.jpg','purple_head.jpg',
        '230613-ipoh-french-patisserie.jpeg', '230621-penang-town-hall.jpeg',
        '230623-the-hotel.jpeg','240726_food-here-has_0.jpg','240710_had-another-crack_0.jpg',
        'bafkreielepiii3lhuzunv6bhhrgc3kstq2ta7azgks7bywkf3w27gu7ine.jpg',
        'bafkreiamgekie2fpvpehuynwfaic3ck5jbvnubebls37gmivgnrcew2mdu.jpg','bafkreib64zsamf3z2s23bmrigo457riaqgpzj7zvihwbwjl5yvftljo6zq.jpg',
        'bafkreicmocizke57lx7km6s3jgq22bzyuwsnaplbqrsa5crgdykctmxeza.jpg',
        'bafkreictzaz4oeshhzwuyzbz55qtieuopnatijpqbknebn5nfsycyxaqry.jpg','bafkreickngshyrlldojxnacpksidqihsmb4misoyecwauwpeckjttml6zi.jpg',
        'bafkreidcm772nxcggw75zkao4rvgdyg5s4or3227ijbkqv3utlt4a7fkqy.jpg','bafkreidpxkyafq2q37ae66tumqdgyiymzxyipsk2amrq4gx2jphdg7ti5i.jpg',
        'bafkreig7mwkri7cii4lsf2d7b5y45ricnpyqsleun2p4tbjs3zwpxs6j7a.jpg','bafkreihhzksklqyyz5dh444fwwuvbm5shpaaqyma7tszc43e4ji4jcgbiu.jpg',
        'bafkreifjqcy2tfifsiasvvfp5ti5mvdjiueuvov247xnbi5bkkc6abupwa.jpg',
        'oz45njtul6s74csqfx69qqwfvyn90dost48ta9yx6wv58wtr3w4mrzfa1vu.jpg',
'60h4n9f5endq6naxrkeqxnslmpb86oii8rd0z9flklsqkipwtk60sogy2g1.jpg'
        ]

        // http://localhost:5173/images/bafkreiebe4cdzj5eoovpgpf25yri6a3gcbe3pz4bepvd6ibquy22ihyb2u.webp

// Filter out removed images first
let filteredData = $derived(data.data.filter(item => !removed.includes(item.img_path)))

function sorter(array, how){
    // console.log("how: ", how)
    if (how.toLowerCase() == 'random'){
        // console.log(`${how}: `, array)
        return mounted ? shuffle([...array]) : [...array]
    }

    else if (how.toLowerCase() == 'date'){
        // console.log(`:${how}`, array)
        let outty = array.sort(function(a, b) {
        return descending(dateparser(a['Date']), dateparser(b['Date']))
    })
    return outty
        // return shuffle(array)        
    } 
    
    // else if (how.toLowerCase() == 'oldest'){
    //     // console.log(`:${how}`, array)
    //     let outty = array.sort(function(a, b) {
    //     return ascending(dateparser(a['Date']), dateparser(b['Date']))
    // })
    // return outty
    //     // return shuffle(array)        
    // } 
    
    // else if (how.toLowerCase() == 'newest'){
    //     // console.log(`:${how}`, array)
    //     let outty = array.sort(function(a, b) {
    //     return descending(dateparser(a['Date']), dateparser(b['Date']))
    // })
    // return outty
    
    // } 
    
    
    else if (how.toLowerCase() == 'select'){
        
        let keep = [... new Set(feature.map(d => d))]
        // console.log("keep: ", keep)

        return shuffle(array.filter(row => keep.includes(row['img_path'])))
    
}
}



</script>

<Seo
	title="Josh Nicholas — Scribbles"
	description="A growing collection of daily sketches and scribbles by Josh Nicholas, data journalist."
	path="/"
/>

<!-- <div id='Biggest' bind:clientWidth={containerWidth}> -->

<div class="container mx-auto top-bar pb-2">
    <Radio {options} bind:sortBy={sortBy}/>
</div>
    {#key `${sortBy}-${mounted}`}
    <Imageset {pageLimit} datah={sorter(filteredData, sortBy)} />
    {/key}

<style>
    /* Images scroll underneath this bar; it stays pinned to the top of the
       screen instead of scrolling away with the feed. */
    .top-bar {
        position: sticky;
        top: 0;
        z-index: 30;
        /* Cancels the layout's `.m-5` top margin (1.25rem), which otherwise
           leaves a gap above the bar on first paint that only goes away
           once you scroll far enough for sticky positioning to kick in. */
        margin-top: -1.25rem;
        background: var(--color-background);
        border-bottom: 2px solid var(--color-ui-accent);
    }
</style>


<!-- </div> -->


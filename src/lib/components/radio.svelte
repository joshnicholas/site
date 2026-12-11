<script>
  
    export let options;
    export let sortBy

      
      const uniqueID = Math.floor(Math.random() * 100)
  
    const slugify = (str = "") =>
      str.toLowerCase().replace(/ /g, "-").replace(/\./g, "");

      // $:console.log(userSelected)
  </script>

<div id='sortRow' class="flex justify-between font-semibold px-10" style='padding-top:0.5rem;'>

  {#each options as option}
  <!-- <div> -->
  <input
    class="sr-only mr-2"
    type="radio"
    id={slugify(option)}
    bind:group={sortBy}
    value={option} />
  <label for={slugify(option)}> {option} </label>
  <!-- </div> -->
{/each}
</div>
  
  


  
  <style>

#sortRow {
  /* border-bottom: 2px solid */
  /* Matches the bottom nav's link size — was previously `text-l`, which
     isn't a real Tailwind utility, so this never actually had an explicit
     size before. */
  font-size: var(--bar-font-size);
}



              :root {
          --accent-color: var(--color-ui-accent);
          --gray: var(--color-ui-accent);
      }
      

    label {
      user-select: none;
      cursor: pointer;
      color: var(--color-ui-accent);
      /* padding-right:0.5em; */

    }
  
    .sr-only {
      position: absolute;
      clip: rect(1px, 1px, 1px, 1px);
      padding: 0;
      border: 0;
      height: 1px;
      width: 1px;
      overflow: hidden;
    }
  
    input[type="radio"] {
      position: absolute;
    }
  
    input[type="radio"] + label {
      display: block;
      position: relative;
      text-align: left;
    }
  
    input[type="radio"] + label::before {
        content: "";
        position: relative;
        display: inline-block;
        margin-right: 0.5em;
        width: 1em;
        height: 1em;
        background: transparent;
        border: 1px solid var(--gray, #ccc);
        border-radius: 50%;
        top: 0.2em;
    }
  
    input[type="radio"]:checked + label::before {
      border: 1px solid var(--gray, #ccc);
      border-radius: 50%;
    }
  
    input[type="radio"] + label::after {
      content: "";
      position: absolute;
      display: inline-block;
      width: 0.6em;
      height: 0.6em;
      top: 0.5em;
      left: 0.215em;
      background: var(--accent-color, #282828);
      border: 1px solid var(--accent-color, #282828);
      border-radius: 50%;
      transform: scale(0);
    }
  
    input[type="radio"]:checked + label::after {
      opacity: 1;
      transform: scale(1);
    }
  
    input[type="radio"]:focus + label::before {
      /* box-shadow: 0 0 0 1px var(--accent-color, #282828); */
      border-radius: 50%;
    }  
    
    input[type="radio"]:disabled + label {
      color: #999;
    }
  
    input[type="radio"]:disabled + label::before {
      background: var(--black, #ccc);
    } 
    /* gravy */
  
  
    input[type="radio"] + label::before {
        transition: background 0.3s ease-out;
    }

/* Pulse animation removed per design request — kept here, disabled, in case
   it's wanted back.
@keyframes radio-pulse {
  from {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--accent-color) 80%, transparent);
  }
  to {
    box-shadow: 0 0 0 8px color-mix(in srgb, var(--accent-color) 0%, transparent);
  }
}

input[type="radio"]:checked + label::before {
  border: 1px solid var(--gray, #ccc);
  border-radius: 50%;
  animation: radio-pulse 1.6s ease-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  input[type="radio"]:checked + label::before {
    animation: none;
  }
}
*/
  
    input[type="radio"] + label::after {
      transition: transform 0.2s ease-out;
    }
  
    input[type="radio"]:checked + label::after {
      transition: transform 0.2s ease-in;
    }
  
    input[type="radio"]:focus + label::before {
      /* box-shadow: 0 0px 8px var(--accent-color, #282828); */
      border-radius: 50%;
    }
  
  </style>
  
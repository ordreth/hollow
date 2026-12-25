// What the anatomy and the playground show. Drawn here: nothing is asked of another host. The examples draw their
// own, so that each is whole as it is shown.
export const portrait = `data:image/svg+xml,${encodeURIComponent(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96" width="96" height="96">
  <rect width="96" height="96" fill="#1b1f4b"/>
  <path d="M14 96c2-22 16-32 34-32s32 10 34 32z" fill="#3a4fd8"/>
  <circle cx="48" cy="46" r="20" fill="#8d5a3b"/>
  <path d="M25 44c0-16 10-25 23-25s23 9 23 25z" fill="#ef476f"/>
  <circle cx="48" cy="28" r="6" fill="#ffd166"/>
  <path d="M38 49h6m8 0h6M40 57q8 7 16 0" stroke="#fff" stroke-width="3" fill="none"/>
</svg>`)}`;

// three bytes of nothing: no picture can be made of them
export const torn = "data:image/png;base64,AAAA";

// Home-page logo intro: plays once per browser tab session, about 4 seconds, skippable.
// Pure SVG + CSS (styles in public/assets/styles.css under "Logo intro"), no video download.
const pieces = [
  // [points, slide-in x, slide-in y] in the 1254px logo grid of ha-logo.png
  ['240,460 368,380 368,905 240,978', 0, 260],
  ['552,757 647,757 647,932 552,985', 0, 260],
  ['368,687 773,687 808,757 368,757', -320, 0],
  ['557,358 692,275 692,408 557,630', 190, -117],
  ['552,687 738,380 738,572 674,687', -150, 250],
  ['738,380 1035,887 1035,965 903,884 738,572', 210, 360],
];

export const introHead = `<script>try{if(sessionStorage.getItem('ha-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('no-intro');else sessionStorage.setItem('ha-intro','1')}catch(e){document.documentElement.classList.add('no-intro')}</script>`;

export function intro() {
  const lines = pieces.map(([p]) => `<polygon points="${p}" pathLength="1"/>`).join('');
  const fills = pieces.map(([p, x, y]) => `<polygon points="${p}" style="--x:${x}px;--y:${y}px"/>`).join('');
  const clip = pieces.map(([p]) => `<polygon points="${p}"/>`).join('');
  const name = [...'HANZLA AMJAD'].map((c, i) => `<span style="--i:${i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  return `<div class="ha-intro" aria-hidden="true"><div class="ha-intro-inner"><svg class="ha-intro-mark" viewBox="230 265 815 730" width="220" height="197" focusable="false"><defs><linearGradient id="haIntroSweep" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#ffe9c4" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><clipPath id="haIntroClip">${clip}</clipPath></defs><g class="ha-intro-lines">${lines}</g><g class="ha-intro-fill">${fills}</g><g clip-path="url(#haIntroClip)"><g transform="skewX(-22)"><rect class="ha-intro-sweep" x="0" y="200" width="220" height="900" fill="url(#haIntroSweep)"/></g></g></svg><p class="ha-intro-name">${name}</p><p class="ha-intro-tag">GoHighLevel Expert · AI Automation</p></div></div>`;
}

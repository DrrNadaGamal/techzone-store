// Original SVG device art — one file per product, gradient by hue
function G(id,h){return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0" stop-color="hsl(${h},92%,62%)"/><stop offset="1" stop-color="hsl(${(h+45)%360},88%,50%)"/></linearGradient>
 <linearGradient id="${id}s" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0" stop-color="hsl(${h},70%,26%)"/><stop offset="1" stop-color="hsl(${(h+45)%360},70%,16%)"/></linearGradient></defs>`}
const glass=(x,y,w,h,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="rgba(255,255,255,.10)"/>`;

const ART = {
 phone:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="62" y="22" width="76" height="156" rx="18" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="68" y="28" width="64" height="144" rx="13" fill="url(#g${id}s)"/>
  <rect x="86" y="33" width="28" height="7" rx="3.5" fill="#0d1117"/>
  <circle cx="100" cy="100" r="26" fill="url(#g${id})" opacity=".28"/>
  <circle cx="100" cy="100" r="13" fill="url(#g${id})" opacity=".55"/>
  ${glass(74,40,20,80,10)}</svg>`,
 laptop:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="42" y="52" width="116" height="76" rx="8" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="48" y="58" width="104" height="64" rx="5" fill="url(#g${id}s)"/>
  <circle cx="100" cy="90" r="17" fill="url(#g${id})" opacity=".5"/>
  <path d="M30 134 L170 134 L182 150 Q183 156 174 156 L26 156 Q17 156 18 150 Z" fill="#151b29" stroke="url(#g${id})" stroke-width="2"/>
  <rect x="82" y="139" width="36" height="7" rx="3.5" fill="url(#g${id})" opacity=".7"/></svg>`,
 tablet:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="48" y="42" width="104" height="130" rx="14" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="55" y="49" width="90" height="116" rx="9" fill="url(#g${id}s)"/>
  <circle cx="100" cy="107" r="24" fill="url(#g${id})" opacity=".3"/>
  <rect x="86" y="60" width="28" height="6" rx="3" fill="url(#g${id})"/>
  <rect x="130" y="150" width="34" height="6" rx="3" fill="url(#g${id})" transform="rotate(-38 130 150)"/></svg>`,
 buds:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="55" y="95" width="90" height="64" rx="20" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="55" y="112" width="90" height="4" fill="url(#g${id})" opacity=".6"/>
  <circle cx="82" cy="70" r="17" fill="url(#g${id})"/><rect x="75" y="78" width="13" height="30" rx="6.5" fill="url(#g${id})"/>
  <circle cx="118" cy="70" r="17" fill="url(#g${id})" opacity=".75"/><rect x="111" y="78" width="13" height="30" rx="6.5" fill="url(#g${id})" opacity=".75"/>
  <circle cx="100" cy="132" r="5" fill="hsl(${h},92%,62%)"/></svg>`,
 headphones:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <path d="M52 118 v-16 a48 48 0 0 1 96 0 v16" fill="none" stroke="url(#g${id})" stroke-width="9" stroke-linecap="round"/>
  <rect x="40" y="112" width="26" height="48" rx="12" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="134" y="112" width="26" height="48" rx="12" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="45" y="120" width="16" height="32" rx="8" fill="url(#g${id})" opacity=".5"/>
  <rect x="139" y="120" width="16" height="32" rx="8" fill="url(#g${id})" opacity=".5"/></svg>`,
 charger:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="58" y="68" width="84" height="84" rx="20" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <path d="M104 86 L88 114 h13 L96 138 L116 106 h-13 Z" fill="url(#g${id})"/>
  <rect x="78" y="44" width="9" height="24" rx="4" fill="hsl(${h},60%,55%)"/>
  <rect x="113" y="44" width="9" height="24" rx="4" fill="hsl(${h},60%,55%)"/></svg>`,
 powerbank:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="56" y="58" width="88" height="100" rx="16" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="68" y="74" width="44" height="10" rx="5" fill="url(#g${id})"/>
  <rect x="68" y="92" width="30" height="10" rx="5" fill="url(#g${id})" opacity=".6"/>
  <path d="M118 116 L106 134 h9 L112 150 L126 128 h-9 Z" fill="hsl(${h},92%,62%)"/>
  <rect x="86" y="46" width="28" height="12" rx="6" fill="#151b29" stroke="url(#g${id})" stroke-width="2"/></svg>`,
 cable:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <path d="M60 150 C 60 100, 140 150, 140 100 S 100 60, 100 60" fill="none" stroke="url(#g${id})" stroke-width="8" stroke-linecap="round"/>
  <rect x="86" y="30" width="28" height="32" rx="7" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="93" y="22" width="14" height="12" rx="3" fill="url(#g${id})"/>
  <rect x="46" y="146" width="28" height="32" rx="7" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="53" y="174" width="14" height="12" rx="3" fill="url(#g${id})"/></svg>`,
 camera:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="36" y="66" width="128" height="86" rx="16" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="70" y="52" width="34" height="16" rx="6" fill="#151b29" stroke="url(#g${id})" stroke-width="2"/>
  <circle cx="100" cy="109" r="30" fill="url(#g${id}s)" stroke="url(#g${id})" stroke-width="3"/>
  <circle cx="100" cy="109" r="15" fill="url(#g${id})" opacity=".8"/>
  <circle cx="107" cy="102" r="5" fill="#fff" opacity=".75"/>
  <rect x="140" y="76" width="14" height="8" rx="4" fill="hsl(${h},92%,62%)"/></svg>`,
 lens:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="66" y="42" width="68" height="116" rx="12" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="66" y="60" width="68" height="10" fill="url(#g${id})" opacity=".7"/>
  <rect x="66" y="128" width="68" height="10" fill="url(#g${id})" opacity=".45"/>
  <circle cx="100" cy="98" r="22" fill="url(#g${id}s)" stroke="url(#g${id})" stroke-width="2"/>
  <circle cx="100" cy="98" r="10" fill="url(#g${id})" opacity=".85"/>
  <circle cx="105" cy="93" r="3.5" fill="#fff" opacity=".8"/></svg>`,
 console:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="52" y="70" width="96" height="60" rx="12" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="60" y="80" width="80" height="7" rx="3.5" fill="url(#g${id})" opacity=".55"/>
  <circle cx="74" cy="110" r="7" fill="url(#g${id})"/>
  <circle cx="126" cy="110" r="7" fill="url(#g${id})" opacity=".7"/>
  <path d="M100 40 v18 M91 49 h18" stroke="hsl(${h},92%,62%)" stroke-width="5" stroke-linecap="round"/>
  <rect x="46" y="140" width="108" height="9" rx="4.5" fill="#151b29" stroke="url(#g${id})" stroke-width="1.6"/></svg>`,
 game:(id,h)=>`<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" role="img">${G("g"+id,h)}
  <rect x="44" y="44" width="112" height="112" rx="18" fill="#0d1117" stroke="url(#g${id})" stroke-width="2.5"/>
  <rect x="52" y="52" width="96" height="96" rx="12" fill="url(#g${id}s)"/>
  <path d="M78 96 v24 M66 108 h24" stroke="url(#g${id})" stroke-width="7" stroke-linecap="round"/>
  <circle cx="122" cy="102" r="7" fill="url(#g${id})"/>
  <circle cx="134" cy="114" r="7" fill="url(#g${id})" opacity=".7"/></svg>`,
};
function artSVG(p,i){ return (ART[p.art]||ART.phone)(i,p.hue); }
function artBg(h){ return `radial-gradient(circle at 30% 20%, hsla(${h},85%,60%,.20), transparent 60%), radial-gradient(circle at 75% 85%, hsla(${(h+45)%360},85%,55%,.16), transparent 60%), #0e1320`; }
module.exports = {artSVG, artBg};

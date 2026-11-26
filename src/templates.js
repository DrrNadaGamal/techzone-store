const {artBg} = require("./art");
const {categories: CATS} = require("./data-site");

const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const money = (p,sar) => `${p.toLocaleString("en-US")} <small>${sar}</small>`;
const stars = r => "★".repeat(Math.round(r)) + "☆".repeat(5-Math.round(r));
function badgeOf(p,S){
  if(!p.badge) return "";
  if(p.badge==="new") return `<span class="prod-badge new">${S.dir==="rtl"?"جديد":"New"}</span>`;
  if(p.badge==="hot") return `<span class="prod-badge hot">${S.dir==="rtl"?"الأكثر مبيعاً":"Best seller"}</span>`;
  if(p.badge==="sale"&&p.old){const off=Math.round((1-p.price/p.old)*100);return `<span class="prod-badge sale">${S.dir==="rtl"?`خصم ${off}%`:`-${off}%`}</span>`;}
  return "";
}
const LOGO = `<svg class="logo-mark" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b35"/><stop offset="1" stop-color="#ffb454"/></linearGradient></defs><rect x="3" y="3" width="42" height="42" rx="12" fill="url(#lg)"/><path d="M26 10 L15 27 h8 L21 38 L34 21 h-9 Z" fill="#241200"/></svg>`;

function layout(o){
  const {S,L,pre,title,desc,active,altPath,body,tzExtra,catName} = o;
  const cats = CATS;
  const tz = Object.assign({strings:{sar:S.sar,added:S.added,results:S.results,noResults:S.noResults,addCart:S.added?S.addCart:S.addCart,cartEmpty:S.cartEmpty,browse:S.browse,remove:S.remove,freeShip:S.freeShip,demoCheckout:S.demoCheckout},productsUrl:pre+"/products"}, tzExtra||{});
  return `<!DOCTYPE html>
<html lang="${S.lang}" dir="${S.dir}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="${esc(desc)}">
<title>${esc(title)}</title>
<link rel="icon" href="/assets/logo.svg" type="image/svg+xml">
<link rel="alternate" hreflang="${S.lang}" href="${pre||"/"}">
<link rel="stylesheet" href="/assets/fonts.css">
<link rel="stylesheet" href="/assets/styles.css">
</head>
<body>
<div class="announce">${S.announce}</div>
<nav class="nav"><div class="container">
  <a class="logo" href="${pre}/">${LOGO}<span><span class="logo-name">${S.brand}</span><br><span class="logo-sub">${S.brandSub}</span></span></a>
  <ul class="nav-links">
    <li><a class="nav-link${active==="home"?" active":""}" href="${pre}/">${S.nav.home}</a></li>
    <li><a class="nav-link${active==="products"?" active":""}" href="${pre}/products">${S.nav.products}</a></li>
    <li class="has-menu"><a class="nav-link${active==="cats"?" active":""}" href="${pre}/products">${S.nav.cats}</a>
      <div class="dropdown">${cats.map(c=>`<a href="${pre}/category/${c.slug}"><span class="ic">${c.icon}</span>${catName(c)}</a>`).join("")}</div>
    </li>
    <li><a class="nav-link${active==="deals"?" active":""}" href="${pre}/deals">${S.nav.deals}</a></li>
    <li><a class="nav-link${active==="brands"?" active":""}" href="${pre}/brands">${S.nav.brands}</a></li>
    <li><a class="nav-link${active==="support"?" active":""}" href="${pre}/support">${S.nav.support}</a></li>
  </ul>
  <div class="nav-tools">
    <form class="nav-search" id="navSearch"><input id="navSearchInput" type="text" placeholder="${S.searchPh}"><button aria-label="search"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg></button></form>
    <a class="icon-btn" href="${pre}/cart" title="${S.nav.cart}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg><span class="badge" id="cartCount">0</span></a>
    <a class="lang-switch" href="${altPath}">${S.otherLabel}</a>
    <button class="burger" id="burger" aria-label="menu"><span></span><span></span><span></span></button>
  </div>
</div></nav>
<div class="mobile-menu" id="mobileMenu">
  <a href="${pre}/">${S.nav.home}</a>
  <a href="${pre}/products">${S.nav.products}</a>
  <div class="mm-label">${S.nav.catsMenu}</div>
  ${cats.map(c=>`<a href="${pre}/category/${c.slug}">${c.icon} ${catName(c)}</a>`).join("")}
  <a href="${pre}/deals">${S.nav.deals}</a>
  <a href="${pre}/brands">${S.nav.brands}</a>
  <a href="${pre}/support">${S.nav.support}</a>
  <a href="${pre}/about">${S.nav.about}</a>
  <a href="${pre}/contact">${S.nav.contact}</a>
</div>
${body}
<footer>
  <div class="container">
    <div class="foot-grid">
      <div class="foot-about">
        <a class="logo" href="${pre}/">${LOGO}<span><span class="logo-name">${S.brand}</span><br><span class="logo-sub">${S.brandSub}</span></span></a>
        <p>${S.foot.about}</p>
        <h4>${S.foot.pay}</h4>
        <div class="pay-row">${["مدى","Visa","Mastercard","Apple Pay","Tamara","Tabby"].map(p=>`<span class="pay-chip">${p}</span>`).join("")}</div>
      </div>
      <div><h4>${S.foot.shop}</h4><ul>${cats.map(c=>`<li><a href="${pre}/category/${c.slug}">${catName(c)}</a></li>`).join("")}</ul></div>
      <div><h4>${S.foot.company}</h4><ul>
        <li><a href="${pre}/about">${S.nav.about}</a></li>
        <li><a href="${pre}/products">${S.nav.products}</a></li>
        <li><a href="${pre}/deals">${S.nav.deals}</a></li>
        <li><a href="${pre}/brands">${S.nav.brands}</a></li>
      </ul></div>
      <div><h4>${S.foot.help}</h4><ul>
        <li><a href="${pre}/support">${S.nav.support}</a></li>
        <li><a href="${pre}/contact">${S.nav.contact}</a></li>
        <li><a href="${pre}/cart">${S.nav.cart}</a></li>
      </ul></div>
    </div>
    <div class="foot-bottom"><span>${S.foot.rights}</span><span>${S.foot.pay}: مدى · Visa · Apple Pay · Tamara · Tabby</span></div>
  </div>
  <div class="demo-bar">${S.foot.demo}</div>
</footer>
<div class="toast" id="toast"></div>
<script>window.TZ=${JSON.stringify(tz)}</script>
<script src="/assets/app.js" defer></script>
</body></html>`;
}

function prodCard(p,S,pre,catLabel){
  const old = p.old?`<span class="old-price">${p.old.toLocaleString("en-US")} ${S.sar}</span>`:"";
  return `<article class="prod-card reveal">
  <a class="prod-art" href="${pre}/product/${p.slug}" style="background:${artBg(p.hue)}">${badgeOf(p,S)}<img src="/assets/art/${p.slug}.svg" alt="${esc(p.name)}" loading="lazy" width="300" height="225"></a>
  <div class="prod-body"><span class="prod-cat">${catLabel}</span>
  <h3 class="prod-name"><a href="${pre}/product/${p.slug}">${esc(p.name)}</a></h3>
  <div class="stars"><span class="st">${stars(p.rating)}</span><span>${p.rating} (${p.reviews.toLocaleString("en-US")})</span></div>
  <div class="price-row"><span class="price">${money(p.price,S.sar)}</span>${old}
  <button class="add-btn" data-add="${p.slug}" aria-label="${S.addCart}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>`;
}

function ctaBand(S,pre){
  return `<section class="section"><div class="container"><div class="cta-band reveal">
  <div><h2>${S.ctaH}</h2><p>${S.ctaP}</p></div>
  <a class="btn-dark" href="${pre}/products">${S.ctaB}</a></div></div></section>`;
}
function crumbs(S,pre,items){
  return `<div class="crumbs"><a href="${pre}/">${S.crumbsHome}</a> ${items.map(i=>`/ ${i.href?`<a href="${i.href}">${esc(i.label)}</a>`:esc(i.label)}`).join(" ")}</div>`;
}
module.exports = {layout,prodCard,ctaBand,crumbs,esc,money,stars,badgeOf,LOGO};

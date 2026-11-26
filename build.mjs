// TechZone static site generator — writes dist/
import fs from "fs";
import path from "path";
import {fileURLToPath} from "url";
import {artSVG, artBg} from "./src/art.js";
import {layout, prodCard, ctaBand, crumbs, esc, money, stars, badgeOf, LOGO} from "./src/templates.js";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(ROOT, "dist");
const products = (await import("./src/data-products.js")).default;
const SITE = (await import("./src/data-site.js")).default;
const I18N = (await import("./src/i18n.js")).default;

const rm = p => fs.rmSync(p,{recursive:true,force:true});
const w = (rel,content) => { const f=path.join(DIST,rel); fs.mkdirSync(path.dirname(f),{recursive:true}); fs.writeFileSync(f,content); };
const cp = (a,b) => fs.copyFileSync(a,b);

rm(DIST); fs.mkdirSync(DIST,{recursive:true});

// ---- static assets ----
w("assets/styles.css", fs.readFileSync(path.join(ROOT,"src/styles.css"),"utf8"));
w("assets/fonts.css", fs.readFileSync(path.join(ROOT,"src/fonts.css"),"utf8"));
w("assets/app.js", fs.readFileSync(path.join(ROOT,"src/app.js"),"utf8"));
fs.mkdirSync(path.join(DIST,"assets/fonts"),{recursive:true});
for(const f of fs.readdirSync(path.join(ROOT,"src/fonts"))) cp(path.join(ROOT,"src/fonts",f), path.join(DIST,"assets/fonts",f));
const logoSVG = `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6b35"/><stop offset="1" stop-color="#ffb454"/></linearGradient></defs><rect x="3" y="3" width="42" height="42" rx="12" fill="url(#lg)"/><path d="M26 10 L15 27 h8 L21 38 L34 21 h-9 Z" fill="#241200"/></svg>`;
w("assets/logo.svg", logoSVG);
products.forEach((p,i)=> w(`assets/art/${p.slug}.svg`, artSVG(p,i)));

w("robots.txt", "User-agent: *\nDisallow: /\n");
w("vercel.json", JSON.stringify({
  cleanUrls:true, trailingSlash:false,
  headers:[{source:"/(.*)",headers:[{key:"X-Robots-Tag",value:"noindex, nofollow, noarchive"}]}]
},null,2));

// ---- shared data ----
const bySlug = Object.fromEntries(products.map(p=>[p.slug,p]));
const catOf = slug => SITE.categories.find(c=>c.slug===slug);
const off = p => p.old?Math.round((1-p.price/p.old)*100):0;

function badgeInfo(p,S){
  if(!p.badge) return {b:null,bt:null};
  if(p.badge==="new") return {b:S.dir==="rtl"?"جديد":"New",bt:"new"};
  if(p.badge==="hot") return {b:S.dir==="rtl"?"الأكثر مبيعاً":"Best seller",bt:"hot"};
  if(p.badge==="sale"&&p.old) return {b:S.dir==="rtl"?`خصم ${off(p)}%`:`-${off(p)}%`,bt:"sale"};
  return {b:null,bt:null};
}
function dealCard(d,S,pre){
  const p = bySlug[d.slug]; const catLabel = L=>L==="ar"?catOf(p.cat).ar:catOf(p.cat).en;
  const pct = Math.round(d.sold/(d.sold+d.stock)*100);
  const offPct = p.old?off(p):d.off;
  const oldHtml = p.old?`<span class="old-price">${p.old.toLocaleString("en-US")} ${S.sar}</span>`:"";
  return `<div class="deal-card reveal">
   <div class="deal-top"><span class="deal-off">${S.dir==="rtl"?`خصم ${offPct}%`:`-${offPct}%`}</span><span class="deal-ic">${d.icon}</span></div>
   <h3><a href="${pre}/product/${p.slug}">${esc(p.name)}</a></h3>
   <div class="deal-prices"><span class="price">${money(p.price,S.sar)}</span>${oldHtml}</div>
   <div class="stock-line">${d.sold} ${S.sold} · ${d.stock} ${S.left}</div>
   <div class="stock-bar"><i style="width:${pct}%"></i></div>
   <button class="btn btn-primary btn-sm" data-add="${p.slug}">${S.addCart}</button></div>`;
}

// ---- render one locale ----
function renderLocale(L){
  const S = I18N[L], pre = L==="ar"?"":"/en", other = L==="ar"?"/en":"";
  const out = (rel,html) => w(L==="ar"?rel:`en/${rel}`, html);
  const catName = c => L==="ar"?c.ar:c.en;
  const base = {S,L,pre,catName};
  const page = (rel,{title,desc,active,body,tzExtra}) => {
    const samePath = rel==="index.html"?"/":"/"+rel.replace(/\.html$/,"").replace(/\/index$/,"");
    out(rel, layout({...base,title:`${title} | ${S.brand}`,desc,active,altPath:(other+samePath).replace(/\/$/,"")||"/",body,tzExtra}));};

  // home
  const feat = ["iphone-15-pro-max","macbook-pro-16","airpods-pro-2","ps5-slim","galaxy-s24-ultra","ipad-pro-129","sony-wh-1000xm5","canon-eos-r5"].map(s=>bySlug[s]);
  const flash3 = SITE.deals.filter(d=>d.flash);
  page("index.html",{title:L==="ar"?"متجر الأجهزة الإلكترونية":"Electronics Store",desc:S.hero.lead,active:"home",body:`
<header class="hero"><div class="container">
  <div>
    <span class="eyebrow">${S.hero.eyebrow}</span>
    <h1>${S.hero.h1a} <span class="grad-text">${S.hero.h1b}</span></h1>
    <p class="lead">${S.hero.lead}</p>
    <div class="hero-cta"><a class="btn btn-primary" href="${pre}/products">${S.hero.cta1}</a><a class="btn btn-ghost" href="${pre}/deals">${S.hero.cta2}</a></div>
  </div>
  <div class="hero-art"><div class="art-glow"></div>${artSVG(bySlug["iphone-15-pro-max"],99)}
    <div class="hero-chip chip-1"><span class="dot"></span><span>${S.hero.chip1a}<small>${S.hero.chip1b}</small></span></div>
    <div class="hero-chip chip-2">🛡️<span>${S.hero.chip2a}<small>${S.hero.chip2b}</small></span></div>
  </div>
</div></header>
<section class="stats"><div class="container">${S.stats.map(([b,l])=>`<div class="stat reveal"><b>${b}</b><span>${l}</span></div>`).join("")}</div></section>
<section class="section alt"><div class="container">
  <div class="sec-head reveal"><h2>${S.sec.catsH}</h2><p>${S.sec.catsP}</p></div>
  <div class="cat-grid">${SITE.categories.map(c=>`<a class="cat-card reveal" href="${pre}/category/${c.slug}"><span class="cat-ic">${c.icon}</span><span><h3>${catName(c)}</h3><p>${L==="ar"?c.dAr:c.dEn}</p></span><span class="go">›</span></a>`).join("")}</div>
</div></section>
<section class="section"><div class="container">
  <div class="sec-row reveal"><div><h2>${S.sec.featH}</h2><p>${S.sec.featP}</p></div><a class="link-more" href="${pre}/products">${S.more} ←</a></div>
  <div class="prod-grid">${feat.map(p=>prodCard(p,S,pre,catName(catOf(p.cat)))).join("")}</div>
</div></section>
<section class="section alt"><div class="container">
  <div class="sec-row reveal"><div><h2>${S.sec.dealsH}</h2><p>${S.sec.dealsP}</p></div><a class="link-more" href="${pre}/deals">${S.more} ←</a></div>
  <div class="deal-grid">${flash3.map(d=>dealCard(d,S,pre)).join("")}</div>
</div></section>
<section class="section"><div class="container">
  <div class="sec-head reveal"><h2>${S.sec.brandsH}</h2><p>${S.sec.brandsP}</p></div>
  <div class="brand-grid">${SITE.brands.slice(0,10).map(b=>`<div class="brand-tile reveal"><span class="brand-letter">${b[0]}</span><b>${b}</b></div>`).join("")}</div>
</div></section>
<section class="section alt"><div class="container">
  <div class="sec-head reveal"><h2>${S.sec.revH}</h2><p>${S.sec.revP}</p></div>
  <div class="rev-grid">${SITE.reviews.slice(0,3).map(r=>`<div class="rev-card reveal"><span class="st">${"★".repeat(r.stars)}${"☆".repeat(5-r.stars)}</span><p>"${L==="ar"?r.text.ar:r.text.en}"</p><div class="rev-who"><span class="avatar">${L==="ar"?r.init:r.initEn}</span><span><b>${L==="ar"?r.name.ar:r.name.en}</b><span>✓ ${L==="ar"?"عملية شراء موثقة":"Verified purchase"}</span></span></div></div>`).join("")}</div>
</div></section>
${ctaBand(S,pre)}`});

  // products
  const tzProducts = products.map(p=>{const bi=badgeInfo(p,S);return{s:p.slug,n:p.name,c:p.cat,brand:p.brand,cl:catName(catOf(p.cat)),p:p.price,o:p.old,r:p.rating,rv:p.reviews,b:bi.b,bt:bi.bt,u:`${pre}/product/${p.slug}`,img:`/assets/art/${p.slug}.svg`,bg:artBg(p.hue)};});
  page("products.html",{title:S.productsH,desc:S.productsP,active:"products",tzExtra:{products:tzProducts},body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.productsH}])}<h1>${S.productsH}</h1><p>${S.productsP}</p></div></section>
<section class="section" style="padding-top:10px"><div class="container">
  <div class="filters reveal"><div class="f-search"><input id="fSearch" type="text" placeholder="${S.searchPh}"></div>
   <select id="fSort"><option value="featured">${S.sortFeatured}</option><option value="price-asc">${S.sortPriceAsc}</option><option value="price-desc">${S.sortPriceDesc}</option><option value="rating">${S.sortRating}</option><option value="name">${S.sortName}</option></select></div>
  <div class="cat-pills"><button class="pill on" data-cat="all">${S.filterAll}</button>${SITE.categories.map(c=>`<button class="pill" data-cat="${c.slug}">${c.icon} ${catName(c)}</button>`).join("")}</div>
  <div class="results-note" id="resultsNote"></div>
  <div class="prod-grid cols-3" id="prodGrid"></div>
</div></section>`});

  // category pages
  for(const c of SITE.categories){
    const list = products.filter(p=>p.cat===c.slug);
    page(`category/${c.slug}.html`,{title:catName(c),desc:L==="ar"?c.dAr:c.dEn,active:"cats",body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{href:`${pre}/products`,label:S.nav.products},{label:catName(c)}])}<h1>${c.icon} ${catName(c)}</h1><p>${L==="ar"?c.dAr:c.dEn} — ${list.length} ${S.results}</p></div></section>
<section class="section" style="padding-top:10px"><div class="container"><div class="prod-grid cols-3">${list.map(p=>prodCard(p,S,pre,catName(c))).join("")}</div></div></section>
${ctaBand(S,pre)}`});
  }

  // product details
  for(const p of products){
    const rel = products.filter(x=>x.cat===p.cat&&x.slug!==p.slug).slice(0,3);
    const cName = catName(catOf(p.cat));
    page(`product/${p.slug}.html`,{title:p.name,desc:p.tag[L],active:"products",body:`
<section class="page-hero" style="padding-bottom:0"><div class="container">${crumbs(S,pre,[{href:`${pre}/products`,label:S.nav.products},{href:`${pre}/category/${p.cat}`,label:cName},{label:p.name}])}</div></section>
<div class="container"><div class="pd">
  <div class="pd-art" style="background:${artBg(p.hue)}">${badgeOf(p,S)}<img src="/assets/art/${p.slug}.svg" alt="${esc(p.name)}" width="420" height="420"></div>
  <div class="pd-info">
    <div class="brand-line">${L==="ar"?"العلامة":"Brand"}: <b>${p.brand}</b> · ${cName}</div>
    <h1>${esc(p.name)}</h1>
    <div class="stars"><span class="st">${stars(p.rating)}</span><span>${p.rating} · ${p.reviews.toLocaleString("en-US")} ${L==="ar"?"تقييم":"reviews"}</span></div>
    <p class="pd-tag">${p.tag[L]}</p>
    <div class="feat-chips">${p.specs.map(s=>`<span class="feat-chip">${esc(s[L==="ar"?1:3])}</span>`).join("")}</div>
    <div class="pd-price-box"><span class="pd-price">${money(p.price,S.sar)}</span>
      ${p.old?`<span class="pd-old">${p.old.toLocaleString("en-US")} ${S.sar}</span><span class="pd-save">${S.save} ${off(p)}%</span>`:""}
      <span class="pd-save" style="background:rgba(53,197,255,.1);color:var(--cyan);border-color:rgba(53,197,255,.3)">✓ ${S.inStock}</span></div>
    <div class="qty-row"><div class="qty"><button data-q="1">+</button><output id="qtyOut">1</output><button data-q="-1">−</button></div>
      <button class="btn btn-primary" id="pdAdd" data-add="${p.slug}" data-qty="1">${S.addCart}</button></div>
    <div class="trust-row">${S.trust.map(t=>`<div class="trust-item"><span class="ic">${t[0]}</span><b>${t[1]}</b><br><span>${t[2]}</span></div>`).join("")}</div>
    <div class="spec-table"><h3>${S.specs}</h3><table>${p.specs.map(s=>`<tr><td>${esc(s[L==="ar"?0:2])}</td><td>${esc(s[L==="ar"?1:3])}</td></tr>`).join("")}</table></div>
  </div>
</div></div>
<section class="section alt"><div class="container"><div class="sec-row reveal"><div><h2>${S.related}</h2></div></div>
  <div class="prod-grid cols-3">${rel.map(x=>prodCard(x,S,pre,cName)).join("")}</div></div></section>`});
  }

  // deals
  page("deals.html",{title:S.dealsPageH,desc:S.dealsPageP,active:"deals",body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.dealsPageH}])}<h1>${S.dealsPageH}</h1><p>${S.dealsPageP}</p>
  <div style="margin-top:22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap"><b style="color:var(--amber)">⚡ ${S.flash} — ${S.endsIn}</b>
  <div class="countdown" id="countdown"><span class="cd-cell"><b id="cdH">00</b><span>${L==="ar"?"ساعة":"hrs"}</span></span><span class="cd-cell"><b id="cdM">00</b><span>${L==="ar"?"دقيقة":"min"}</span></span><span class="cd-cell"><b id="cdS">00</b><span>${L==="ar"?"ثانية":"sec"}</span></span></div></div>
</div></section>
<section class="section" style="padding-top:10px"><div class="container"><div class="deal-grid">${SITE.deals.map(d=>dealCard(d,S,pre)).join("")}</div></div></section>
${ctaBand(S,pre)}`});

  // brands
  page("brands.html",{title:S.brandsPageH,desc:S.brandsPageP,active:"brands",body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.brandsPageH}])}<h1>${S.brandsPageH}</h1><p>${S.brandsPageP}</p></div></section>
<section class="section" style="padding-top:10px"><div class="container"><div class="brand-grid">${SITE.brands.map(b=>`<div class="brand-tile reveal"><span class="brand-letter">${b[0]}</span><b>${b}</b><span>${products.filter(p=>p.brand===b).length||""} ${products.some(p=>p.brand===b)?S.results:""}</span></div>`).join("")}</div></div></section>
${ctaBand(S,pre)}`});

  // about
  page("about.html",{title:S.aboutH,desc:S.aboutP,active:"about",body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.aboutH}])}<h1>${S.aboutH}</h1><p>${S.aboutP}</p></div></section>
<section class="section" style="padding-top:10px"><div class="container">
  <div class="about-grid">
    <div>${S.aboutBody.map(t=>`<p style="font-size:1.05rem">${t}</p>`).join("")}</div>
    <div class="art-panel" style="background:${artBg(24)}">${artSVG({art:"headphones",hue:24},7)}</div>
  </div>
</div></section>
<section class="section alt"><div class="container">
  <div class="sec-head reveal"><h2>${L==="ar"?"قيمنا":"Our values"}</h2></div>
  <div class="val-grid">${S.values.map(v=>`<div class="val-card reveal"><span class="ic">${v[0]}</span><b>${v[1]}</b><span>${v[2]}</span></div>`).join("")}</div>
</div></section>
${ctaBand(S,pre)}`});

  // support (FAQ)
  page("support.html",{title:S.supportH,desc:S.supportP,active:"support",body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.supportH}])}<h1>${S.supportH}</h1><p>${S.supportP}</p></div></section>
<section class="section" style="padding-top:10px"><div class="container">
  <div class="sec-head reveal"><h2>${S.faqH}</h2></div>
  <div class="faq-list">${SITE.faq.map((f,i)=>`<div class="faq-item"><button class="faq-q">${f[L][0]}<span class="plus">+</span></button><div class="faq-a"><div>${f[L][1]}</div></div></div>`).join("")}</div>
  <div style="text-align:center;margin-top:34px"><a class="btn btn-primary" href="${pre}/contact">${S.contactH}</a></div>
</div></section>`});

  // contact
  page("contact.html",{title:S.contactH,desc:S.contactP,active:"contact",body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.contactH}])}<h1>${S.contactH}</h1><p>${S.contactP}</p></div></section>
<section class="section" style="padding-top:10px"><div class="container"><div class="contact-grid">
  <div class="info-card reveal">${S.contactInfo.map(i=>`<div class="info-line"><span class="ic">${i[0]}</span><span><b>${i[1]}</b><span>${i[2]}</span></span></div>`).join("")}</div>
  <div class="form-card reveal">
    <form id="contactForm" novalidate>
      <div class="form-row">
        <div class="field"><label for="cfName">${S.form.name}</label><input id="cfName" type="text"><span class="err">${S.form.errs.name}</span></div>
        <div class="field"><label for="cfEmail">${S.form.email}</label><input id="cfEmail" type="email" dir="ltr"><span class="err">${S.form.errs.email}</span></div>
      </div>
      <div class="field"><label for="cfTopic">${S.form.topic}</label><select id="cfTopic">${S.form.topics.map(t=>`<option>${t}</option>`).join("")}</select></div>
      <div class="field"><label for="cfMsg">${S.form.msg}</label><textarea id="cfMsg"></textarea><span class="err">${S.form.errs.msg}</span></div>
      <button class="btn btn-primary" type="submit" style="width:100%;justify-content:center">${S.form.send}</button>
    </form>
    <div class="form-ok" id="formOk">✓ ${S.form.ok}</div>
  </div>
</div></div></section>`});

  // cart
  const cartData = Object.fromEntries(products.map(p=>[p.slug,{n:p.name,cl:catName(catOf(p.cat)),p:p.price,u:`${pre}/product/${p.slug}`,img:`/assets/art/${p.slug}.svg`,bg:artBg(p.hue)}]));
  page("cart.html",{title:S.cartH,desc:S.cartH,active:"cart",tzExtra:{cartData},body:`
<section class="page-hero"><div class="container">${crumbs(S,pre,[{label:S.cartH}])}<h1>🛒 ${S.cartH}</h1></div></section>
<section class="section" style="padding-top:10px"><div class="container"><div class="cart-grid">
  <div class="cart-items" id="cartItems"></div>
  <div class="cart-sum" id="cartSum"><h3>${S.total}</h3>
    <div class="sum-line"><span>${S.subtotal}</span><span id="sumSub"></span></div>
    <div class="sum-line"><span>${S.shipping}</span><span id="sumShip"></span></div>
    <div class="sum-total"><span>${S.total}</span><span class="price" id="sumTotal"></span></div>
    <button class="btn btn-primary" id="checkoutBtn" style="width:100%;justify-content:center;margin-top:16px">${S.checkout}</button>
    <div class="demo-note">${S.foot.demo}</div>
  </div>
</div></div></section>`});

  // 404
  out("404.html", layout({...base,title:S.notFound.h+" | "+S.brand,desc:S.notFound.h,active:"",altPath:`${other}/`,body:`
<section class="page-hero"><div class="container" style="text-align:center;padding:60px 0">
  <div style="font-size:4rem;margin-bottom:10px">🔌</div>
  <h1>404 — ${S.notFound.h}</h1><p style="margin:10px auto 24px">${S.notFound.p}</p>
  <a class="btn btn-primary" href="${pre}/">${S.notFound.b}</a></div></section>`}));
}

renderLocale("ar");
renderLocale("en");

// count pages
let n=0; (function walk(d){for(const f of fs.readdirSync(d)){const p=path.join(d,f); if(fs.statSync(p).isDirectory()) walk(p); else if(f.endsWith(".html")) n++;}})(DIST);
console.log("Built", n, "HTML pages →", DIST);

/* TechZone storefront interactions — reads window.TZ injected per page */
(function(){
"use strict";
var TZ = window.TZ || {strings:{}};
var S = TZ.strings || {};
var CART_KEY = "tz_cart_v1";
var DEAL_KEY = "tz_deal_end_v1";

function $(s,r){return (r||document).querySelector(s)}
function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}

/* ---------- cart store ---------- */
function readCart(){ try{return JSON.parse(localStorage.getItem(CART_KEY))||{}}catch(e){return{}} }
function writeCart(c){ localStorage.setItem(CART_KEY,JSON.stringify(c)); updateBadge(); }
function cartCount(){ var c=readCart(),n=0; for(var k in c) n+=c[k]; return n; }
function updateBadge(){ var b=$("#cartCount"); if(b) b.textContent=cartCount(); }
updateBadge();

/* ---------- toast ---------- */
var toastEl=$("#toast"), toastT=null;
function toast(msg){
  if(!toastEl) return;
  toastEl.innerHTML='<span class="ok">✓</span> '+msg;
  toastEl.classList.add("show");
  clearTimeout(toastT); toastT=setTimeout(function(){toastEl.classList.remove("show")},2200);
}

/* ---------- add to cart ---------- */
$all("[data-add]").forEach(function(btn){
  btn.addEventListener("click",function(e){
    e.preventDefault();
    var slug=btn.getAttribute("data-add");
    var qty=parseInt(btn.getAttribute("data-qty")||"1",10)||1;
    var c=readCart(); c[slug]=(c[slug]||0)+qty; writeCart(c);
    btn.classList.add("added");
    setTimeout(function(){btn.classList.remove("added")},1200);
    toast(S.added||"Added to cart");
  });
});

/* ---------- mobile menu ---------- */
var burger=$("#burger"), mmenu=$("#mobileMenu");
if(burger&&mmenu){
  burger.addEventListener("click",function(){
    burger.classList.toggle("open"); mmenu.classList.toggle("open");
  });
}

/* ---------- nav search -> products page ---------- */
var ns=$("#navSearch");
if(ns){
  ns.addEventListener("submit",function(e){
    e.preventDefault();
    var q=($("#navSearchInput")||{}).value||"";
    location.href=(TZ.productsUrl||"/products")+(q?("?q="+encodeURIComponent(q)):"");
  });
}

/* ---------- reveal on scroll ---------- */
var io=("IntersectionObserver" in window)?new IntersectionObserver(function(es){
  es.forEach(function(en){ if(en.isIntersecting){en.target.classList.add("in"); io.unobserve(en.target);} });
},{threshold:.12}):null;
$all(".reveal").forEach(function(el){ io?io.observe(el):el.classList.add("in"); });

/* ---------- FAQ accordion ---------- */
$all(".faq-item").forEach(function(item){
  var q=$(".faq-q",item), a=$(".faq-a",item);
  if(!q||!a) return;
  q.addEventListener("click",function(){
    var open=item.classList.contains("open");
    $all(".faq-item.open").forEach(function(o){o.classList.remove("open"); $(".faq-a",o).style.maxHeight="0";});
    if(!open){ item.classList.add("open"); a.style.maxHeight=a.scrollHeight+"px"; }
  });
});

/* ---------- products listing ---------- */
var grid=$("#prodGrid");
if(grid && TZ.products){
  var pills=$all(".pill[data-cat]");
  var input=$("#fSearch"), sortSel=$("#fSort"), note=$("#resultsNote");
  var state={cat:"all",q:"",sort:"featured"};
  var params=new URLSearchParams(location.search);
  if(params.get("q")) state.q=params.get("q");
  if(params.get("cat")) state.cat=params.get("cat");
  if(input) input.value=state.q;

  function stars(r){ var f=Math.round(r); var s=""; for(var i=0;i<5;i++) s+=(i<f?"★":"☆"); return s; }
  function card(p){
    var badge=p.bt?('<span class="prod-badge '+p.bt+'">'+p.b+'</span>'):"";
    var old=p.o?('<span class="old-price">'+p.o.toLocaleString("en-US")+" "+S.sar+"</span>"):"";
    return '<article class="prod-card">'+
      '<a class="prod-art" href="'+p.u+'" style="background:'+p.bg+'">'+badge+
      '<img src="'+p.img+'" alt="'+p.n+'" loading="lazy" width="300" height="225"></a>'+
      '<div class="prod-body"><span class="prod-cat">'+p.cl+'</span>'+
      '<h3 class="prod-name"><a href="'+p.u+'">'+p.n+'</a></h3>'+
      '<div class="stars"><span class="st">'+stars(p.r)+'</span><span>'+p.r+' ('+p.rv+')</span></div>'+
      '<div class="price-row"><span class="price">'+p.p.toLocaleString("en-US")+' <small>'+S.sar+'</small></span>'+old+
      '<button class="add-btn" data-add="'+p.s+'" aria-label="'+(S.addCart||"add")+'"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg></button></div></div></article>';
  }
  function bindAdd(){
    $all("[data-add]",grid).forEach(function(btn){
      btn.addEventListener("click",function(e){
        e.preventDefault();
        var slug=btn.getAttribute("data-add");
        var c=readCart(); c[slug]=(c[slug]||0)+1; writeCart(c);
        btn.classList.add("added"); setTimeout(function(){btn.classList.remove("added")},1200);
        toast(S.added||"Added to cart");
      });
    });
  }
  function render(){
    var list=TZ.products.filter(function(p){
      var okC=state.cat==="all"||p.c===state.cat;
      var q=state.q.trim().toLowerCase();
      var okQ=!q||p.n.toLowerCase().indexOf(q)>-1||(p.brand&&p.brand.toLowerCase().indexOf(q)>-1);
      return okC&&okQ;
    });
    if(state.sort==="price-asc") list.sort(function(a,b){return a.p-b.p});
    else if(state.sort==="price-desc") list.sort(function(a,b){return b.p-a.p});
    else if(state.sort==="rating") list.sort(function(a,b){return b.r-a.r});
    else if(state.sort==="name") list.sort(function(a,b){return a.n.localeCompare(b.n)});
    if(note) note.textContent=list.length+" "+(S.results||"products");
    if(!list.length){
      grid.innerHTML='<div class="empty-state" style="grid-column:1/-1"><div class="big">🔍</div><p>'+(S.noResults||"No products match your search")+'</p></div>';
      return;
    }
    grid.innerHTML=list.map(card).join("");
    bindAdd();
  }
  pills.forEach(function(p){
    if(p.getAttribute("data-cat")===state.cat) p.classList.add("on"); else if(state.cat!=="all"&&p.getAttribute("data-cat")==="all") p.classList.remove("on");
    p.addEventListener("click",function(){
      pills.forEach(function(x){x.classList.remove("on")}); p.classList.add("on");
      state.cat=p.getAttribute("data-cat"); render();
    });
  });
  if(input) input.addEventListener("input",function(){state.q=input.value; render();});
  if(sortSel) sortSel.addEventListener("change",function(){state.sort=sortSel.value; render();});
  render();
}

/* ---------- quantity on product page ---------- */
var qtyOut=$("#qtyOut");
if(qtyOut){
  var q=1;
  $all("[data-q]").forEach(function(b){
    b.addEventListener("click",function(){
      q=Math.max(1,Math.min(9,q+parseInt(b.getAttribute("data-q"),10)));
      qtyOut.textContent=q;
      var add=$("#pdAdd"); if(add) add.setAttribute("data-qty",q);
    });
  });
}

/* ---------- cart page ---------- */
var cartWrap=$("#cartItems");
if(cartWrap && TZ.cartData){
  function money(n){return n.toLocaleString("en-US")+" "+S.sar}
  function renderCart(){
    var c=readCart(), slugs=Object.keys(c).filter(function(k){return TZ.cartData[k]});
    if(!slugs.length){
      cartWrap.innerHTML='<div class="cart-empty"><div class="big">🛒</div><p>'+(S.cartEmpty||"Your cart is empty")+'</p><br><a class="btn btn-primary" href="'+(TZ.productsUrl||"/products")+'">'+(S.browse||"Browse products")+'</a></div>';
      var sum0=$("#cartSum"); if(sum0) sum0.style.display="none";
      return;
    }
    var html="",sub=0;
    slugs.forEach(function(slug){
      var p=TZ.cartData[slug], qty=c[slug], line=p.p*qty; sub+=line;
      html+='<div class="cart-item">'+
        '<a class="ci-art" href="'+p.u+'" style="background:'+p.bg+'"><img src="'+p.img+'" alt="'+p.n+'" width="86" height="86"></a>'+
        '<div class="ci-info"><span class="ci-cat">'+p.cl+'</span><b>'+p.n+'</b>'+
        '<div class="qty" style="margin-top:8px;transform:scale(.86);transform-origin:right">'+
        '<button data-cq="'+slug+'|-1">−</button><output>'+qty+'</output><button data-cq="'+slug+'|1">+</button></div></div>'+
        '<div style="text-align:end"><span class="ci-price">'+money(line)+'</span><br><button class="ci-remove" data-rm="'+slug+'">'+(S.remove||"Remove")+'</button></div></div>';
    });
    cartWrap.innerHTML=html;
    var ship=sub>=200?0:25;
    var el1=$("#sumSub"),el2=$("#sumShip"),el3=$("#sumTotal");
    if(el1) el1.textContent=money(sub);
    if(el2) el2.textContent=ship===0?(S.freeShip||"Free"):money(ship);
    if(el3) el3.textContent=money(sub+ship);
    $all("[data-cq]",cartWrap).forEach(function(b){
      b.addEventListener("click",function(){
        var parts=b.getAttribute("data-cq").split("|"), slug=parts[0], d=parseInt(parts[1],10);
        var cc=readCart(); cc[slug]=(cc[slug]||0)+d; if(cc[slug]<=0) delete cc[slug]; writeCart(cc); renderCart();
      });
    });
    $all("[data-rm]",cartWrap).forEach(function(b){
      b.addEventListener("click",function(){ var cc=readCart(); delete cc[b.getAttribute("data-rm")]; writeCart(cc); renderCart(); });
    });
  }
  renderCart();
  var ck=$("#checkoutBtn");
  if(ck) ck.addEventListener("click",function(){ toast(S.demoCheckout||"Demo store — checkout is disabled"); });
}

/* ---------- deal countdown ---------- */
var cd=$("#countdown");
if(cd){
  var end=parseInt(localStorage.getItem(DEAL_KEY)||"0",10);
  if(!end||end<Date.now()){ end=Date.now()+2*3600*1000; localStorage.setItem(DEAL_KEY,String(end)); }
  var eh=$("#cdH"),em=$("#cdM"),es=$("#cdS");
  function pad(n){return (n<10?"0":"")+n}
  function tick(){
    var d=Math.max(0,end-Date.now());
    var h=Math.floor(d/3600000), m=Math.floor(d%3600000/60000), s=Math.floor(d%60000/1000);
    if(eh)eh.textContent=pad(h); if(em)em.textContent=pad(m); if(es)es.textContent=pad(s);
  }
  tick(); setInterval(tick,1000);
}

/* ---------- contact form ---------- */
var form=$("#contactForm");
if(form){
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var ok=true;
    function check(id,test){
      var f=$("#"+id), wrap=f?f.closest(".field"):null;
      if(!wrap) return;
      var good=test((f.value||"").trim());
      wrap.classList.toggle("bad",!good); if(!good) ok=false;
    }
    check("cfName",function(v){return v.length>=2});
    check("cfEmail",function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)});
    check("cfMsg",function(v){return v.length>=10});
    if(!ok) return;
    try{
      var box=JSON.parse(localStorage.getItem("tz_msgs")||"[]");
      box.push({t:Date.now(),name:$("#cfName").value,email:$("#cfEmail").value,topic:($("#cfTopic")||{}).value,msg:$("#cfMsg").value});
      localStorage.setItem("tz_msgs",JSON.stringify(box));
    }catch(err){}
    form.style.display="none";
    var okEl=$("#formOk"); if(okEl) okEl.classList.add("show");
  });
}
})();

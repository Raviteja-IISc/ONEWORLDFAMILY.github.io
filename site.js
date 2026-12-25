(function(){
'use strict';
const $=id=>document.getElementById(id);
const menu=document.querySelector('.menu-toggle'),nav=$('nav-links');
if(menu&&nav){const close=()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('is-open');};
 menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('is-open'))));
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){close();menu.focus();}});
}
document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
const model=window.WellnessModel;
if(!model||!window.OWF_CONTENT)return;
let data;
try{data=model.normalize(window.OWF_CONTENT);const errors=model.errors(data);if(errors.length)throw Error(errors.join('; '));}catch(e){console.warn('Content validation failed, showing preview only.',e.message);return;}
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const link=(text,href,cls='text-link')=>{let a=el('a',cls,text);a.href=href;return a;};
const get=key=>key.split('.').reduce((v,k)=>v?.[k],data);
const classes={'Mat kit':'mat-kit','Dumbbells':'dumbbells','Plant bowl':'plant-bowl','Yoga practice':'yoga-practice','Strength training':'strength-training','Journal':'journal'};
function photo(theme,alt,custom=''){
 const src=model.safeImage(custom);
 const built=()=>{const n=el('div','photo '+(classes[theme]||'journal'));n.setAttribute('role','img');n.setAttribute('aria-label',alt+' — illustrative photo');return n;};
 if(!src)return built();
 const n=el('img','custom-photo');n.src=src;n.alt=alt;n.loading='lazy';n.decoding='async';n.addEventListener('error',()=>n.replaceWith(built()));return n;
}
function badge(status){return el('span','badge'+(status==='Preview'?' preview':status==='Out of stock'?' out':''),status);}
function productCard(r){
 const status=model.visibleStatus(data,r),a=el('article','product-card'),image=el('div','product-image-wrap'),body=el('div','card-body'),meta=el('div','product-meta');
 image.append(photo(r.image,r.title,r.customImage));meta.append(el('span','category',r.category+' · '+r.kind),badge(status));
 const foot=el('div','product-footer'),cost=el('div');cost.append(el('span','price',model.formatPrice(r)),el('span','price-note',status==='Available'?'Listed price':status==='Out of stock'?'Currently unavailable':'Illustrative price'));
 foot.append(cost,link(status==='Available'?'Order now':'View details','checkout.html?product='+encodeURIComponent(r.id),'button secondary'));
 body.append(meta,el('h3','',r.title),el('p','',r.description),foot);a.append(image,body);return a;
}
function empty(message){return el('p','empty',message);}
function productsInto(node,rows){node.replaceChildren(...(rows.length?rows.map(productCard):[empty('No matching products. Try another category or search.')]));}
function resourceCard(r){
 const a=el('article','resource-card'),body=el('div','card-body');body.append(el('span','category',r.category),el('h3','',r.title),el('p','',r.description));
 const url=model.safeLink(r.link);if(url)body.append(link((r.linkLabel||'Read more')+' ↗',url));a.append(photo(r.image,r.title),body);return a;
}
function galleryCard(r){
 const a=el('figure','gallery-item'),im=el('img');im.src=model.safeImage(r.image);im.alt=r.title;im.loading='lazy';im.decoding='async';
 im.addEventListener('error',()=>{im.hidden=true;});
 const cap=el('figcaption');cap.append(el('strong','',r.title),el('span','',r.caption));a.append(im,cap);return a;
}
document.querySelectorAll('[data-bind]').forEach(n=>{n.textContent=get(n.dataset.bind)||'';});
document.querySelectorAll('[data-image-bind]').forEach(n=>{const src=model.safeImage(get(n.dataset.imageBind));if(src)n.src=src;});
document.querySelectorAll('[data-store-label]').forEach(n=>n.textContent=data.brand.checkoutMode==='Live'?'Store':'Store preview');
document.querySelectorAll('[data-payment-notice]').forEach(n=>{
 n.textContent=data.brand.checkoutMode==='Live'?'Available products can be purchased using a secure hosted checkout. Review the final price and delivery terms with the payment provider.':data.brand.paymentNotice||'Store preview. Payments are not enabled.';
});
const social=$('social-links');
if(social){
 if(model.validEmail(data.brand.email))social.append(link('Email support','mailto:'+data.brand.email,''));
 for(const [key,label] of [['instagram','Instagram'],['youtube','YouTube'],['linkedin','LinkedIn']]){const url=model.safeLink(data.brand[key]);if(url)social.append(link(label,url,''));}
}
const gallery=$('gallery-grid');if(gallery)gallery.replaceChildren(...(data.gallery.length?data.gallery.map(galleryCard):[empty('Gallery will be updated soon.')]));
const featured=$('featured-grid');if(featured)productsInto(featured,model.filterProducts(data).slice(0,3));
for(const n of document.querySelectorAll('[data-category-grid]'))productsInto(n,model.filterProducts(data,n.dataset.categoryGrid));
const resources=$('resource-grid');if(resources){const rows=data.resources.filter(r=>r.category===resources.dataset.category);resources.replaceChildren(...(rows.length?rows.map(resourceCard):[empty('Resources will be added here.')]));}
const faq=$('faq-list');if(faq)faq.replaceChildren(...data.faqs.map(r=>{const n=el('details');n.append(el('summary','',r.question),el('p','',r.answer));return n;}));
const grid=$('product-grid');
if(grid){
 let selected=new URLSearchParams(location.search).get('category')||'All';
 const buttons=[...document.querySelectorAll('[data-filter]')];
 if(!buttons.some(n=>n.dataset.filter===selected))selected='All';
 const update=()=>{
  for(const b of buttons)b.setAttribute('aria-pressed',String(selected===b.dataset.filter));
  const rows=model.filterProducts(data,selected,$('search').value,$('sort').value);
  productsInto(grid,rows);$('result-count').textContent=rows.length+' product'+(rows.length===1?'':'s');
 };
 buttons.forEach(b=>b.addEventListener('click',()=>{selected=b.dataset.filter;update();}));
 $('search').addEventListener('input',update);$('sort').addEventListener('change',update);update();
}
const checkout=$('checkout-content');
if(checkout){
 const id=new URLSearchParams(location.search).get('product'),r=data.products.find(r=>r.id===id&&r.status!=='Hidden');
 if(r){
  const status=model.visibleStatus(data,r),available=model.canBuy(data,r);
  const summary=el('article','checkout-card'),details=el('article','checkout-card');
  summary.append(photo(r.image,r.title,r.customImage),el('div','badges'));
  const badges=summary.lastChild;badges.append(el('span','category',r.category+' · '+r.kind),badge(status));
  summary.append(el('h2','',r.title),el('p','',r.description),el('h3','','Product details'),el('p','',r.details),el('h3','','Delivery or access'),el('p','',r.fulfillment));
  if(!model.safeImage(r.customImage))summary.append(el('p','secure-note','The product image is an illustrative concept photo.'));
  details.append(el('h2','','Order review'),el('p','','One item · '+r.title));
  const price=el('div','checkout-price');price.append(el('span','',available?'Listed price':'Illustrative price'),el('strong','price',model.formatPrice(r)));details.append(price);
  if(available){
   const href=model.safePayment(r.paymentLink,true);
   details.append(el('p','','The payment provider confirms the final amount, eligible payment methods, taxes and delivery charges. Check the merchant name and product before paying.'));
   const provider=new URL(href).hostname==='buy.stripe.com'?'Stripe':'Razorpay';
   details.append(link('Continue to '+provider+' checkout ↗',href,'button primary'));
   details.append(el('p','secure-note','Payment is handled on the provider’s hosted page. This website does not collect card information or verify completed transactions.'));
  }else{
   const message=status==='Out of stock'?'This product is currently unavailable.':'This product is in preview. No payment will be collected.';
   details.append(el('p','store-notice',message));
   const b=el('button','button primary',status==='Out of stock'?'Out of stock':'Checkout not yet available');b.disabled=true;details.append(b);
  }
  details.append(el('p','secure-note','Review our policies before ordering.'),link('Shipping, returns & privacy ↗','policies.html','text-link'));
  if(model.validEmail(data.brand.email))details.append(el('p','secure-note','Questions?'),link('Contact customer support','mailto:'+data.brand.email,'text-link'));
  checkout.replaceChildren(summary,details);
  document.title=r.title+' | '+data.brand.name;
 }else if(id){
  const card=el('div','checkout-card');card.append(el('h2','','Product unavailable'),el('p','','This product could not be found in the current collection.'),link('Browse the collection','products.html','button primary'));checkout.replaceChildren(card);
 }
}
})();

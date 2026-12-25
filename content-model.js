/* Safe, editable ONEWORLDFAMILY content schema. */
(function(global){
'use strict';
const sections=[
  {
    "key": "brand",
    "label": "Brand & payment settings",
    "fields": [
      {
        "key": "name",
        "label": "Brand name",
        "type": "text",
        "options": []
      },
      {
        "key": "tagline",
        "label": "Tagline",
        "type": "text",
        "options": []
      },
      {
        "key": "email",
        "label": "Public customer support email",
        "type": "email",
        "options": []
      },
      {
        "key": "instagram",
        "label": "Instagram",
        "type": "url",
        "options": []
      },
      {
        "key": "youtube",
        "label": "YouTube",
        "type": "url",
        "options": []
      },
      {
        "key": "linkedin",
        "label": "LinkedIn",
        "type": "url",
        "options": []
      },
      {
        "key": "checkoutMode",
        "label": "Storefront mode",
        "type": "select",
        "options": [
          "Preview",
          "Live"
        ]
      },
      {
        "key": "paymentNotice",
        "label": "Storefront payment notice",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "home",
    "label": "Homepage",
    "fields": [
      {
        "key": "eyebrow",
        "label": "Intro line",
        "type": "text",
        "options": []
      },
      {
        "key": "headline",
        "label": "Main headline",
        "type": "text",
        "options": []
      },
      {
        "key": "accent",
        "label": "Accent headline",
        "type": "text",
        "options": []
      },
      {
        "key": "description",
        "label": "Intro description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "heroImage",
        "label": "Hero photo path",
        "type": "image",
        "options": []
      },
      {
        "key": "cta",
        "label": "Primary button label",
        "type": "text",
        "options": []
      },
      {
        "key": "secondary",
        "label": "Secondary link label",
        "type": "text",
        "options": []
      },
      {
        "key": "pillarTitle",
        "label": "Pillars headline",
        "type": "text",
        "options": []
      },
      {
        "key": "collectionTitle",
        "label": "Collection headline",
        "type": "text",
        "options": []
      },
      {
        "key": "aboutTitle",
        "label": "About headline",
        "type": "text",
        "options": []
      },
      {
        "key": "aboutDescription",
        "label": "About description",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "pages",
    "label": "Page headings",
    "fields": [
      {
        "key": "yogaTitle",
        "label": "Yoga heading",
        "type": "text",
        "options": []
      },
      {
        "key": "yogaDescription",
        "label": "Yoga intro",
        "type": "textarea",
        "options": []
      },
      {
        "key": "gymTitle",
        "label": "Gym heading",
        "type": "text",
        "options": []
      },
      {
        "key": "gymDescription",
        "label": "Gym intro",
        "type": "textarea",
        "options": []
      },
      {
        "key": "nutritionTitle",
        "label": "Nutrition heading",
        "type": "text",
        "options": []
      },
      {
        "key": "nutritionDescription",
        "label": "Nutrition intro",
        "type": "textarea",
        "options": []
      },
      {
        "key": "productsTitle",
        "label": "Products heading",
        "type": "text",
        "options": []
      },
      {
        "key": "productsDescription",
        "label": "Products intro",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "products",
    "label": "Products & programs",
    "fields": [
      {
        "key": "title",
        "label": "Product name",
        "type": "text",
        "options": []
      },
      {
        "key": "id",
        "label": "Unique product ID (use lowercase words and hyphens)",
        "type": "text",
        "options": []
      },
      {
        "key": "category",
        "label": "Category",
        "type": "select",
        "options": [
          "Yoga",
          "Gym",
          "Nutrition",
          "Lifestyle"
        ]
      },
      {
        "key": "kind",
        "label": "Product type",
        "type": "select",
        "options": [
          "Physical product",
          "Digital guide",
          "Online program",
          "Service",
          "Other"
        ]
      },
      {
        "key": "price",
        "label": "Price (numbers only, e.g. 49.00)",
        "type": "text",
        "options": []
      },
      {
        "key": "currency",
        "label": "Currency (3-letter ISO code, e.g. SGD, INR, USD)",
        "type": "text",
        "options": []
      },
      {
        "key": "status",
        "label": "Availability",
        "type": "select",
        "options": [
          "Preview",
          "Available",
          "Out of stock",
          "Hidden"
        ]
      },
      {
        "key": "image",
        "label": "Built-in illustration",
        "type": "select",
        "options": [
          "Mat kit",
          "Dumbbells",
          "Plant bowl",
          "Yoga practice",
          "Strength training",
          "Journal"
        ]
      },
      {
        "key": "customImage",
        "label": "Actual product photo (optional, HTTPS or images/ path)",
        "type": "image",
        "options": []
      },
      {
        "key": "description",
        "label": "Short description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "details",
        "label": "Full product details",
        "type": "textarea",
        "options": []
      },
      {
        "key": "paymentLink",
        "label": "Hosted Stripe or Razorpay payment link",
        "type": "payment",
        "options": []
      },
      {
        "key": "fulfillment",
        "label": "Shipping or digital access details",
        "type": "textarea",
        "options": []
      }
    ],
    "item": "product"
  },
  {
    "key": "resources",
    "label": "Resources & external courses",
    "fields": [
      {
        "key": "title",
        "label": "Title",
        "type": "text",
        "options": []
      },
      {
        "key": "category",
        "label": "Category",
        "type": "select",
        "options": [
          "Yoga",
          "Gym",
          "Nutrition",
          "Lifestyle"
        ]
      },
      {
        "key": "description",
        "label": "Description",
        "type": "textarea",
        "options": []
      },
      {
        "key": "link",
        "label": "Link (optional)",
        "type": "url",
        "options": []
      },
      {
        "key": "linkLabel",
        "label": "Button text",
        "type": "text",
        "options": []
      },
      {
        "key": "image",
        "label": "Built-in photo",
        "type": "select",
        "options": [
          "Mat kit",
          "Dumbbells",
          "Plant bowl",
          "Yoga practice",
          "Strength training",
          "Journal"
        ]
      }
    ],
    "item": "resource"
  },
  {
    "key": "gallery",
    "label": "Yoga practice gallery",
    "item": "photo",
    "fields": [
      {
        "key": "title",
        "label": "Pose or photo title",
        "type": "text",
        "options": []
      },
      {
        "key": "caption",
        "label": "Caption (optional)",
        "type": "text",
        "options": []
      },
      {
        "key": "image",
        "label": "Picture (HTTPS or images/ path)",
        "type": "image",
        "options": []
      }
    ]
  },
  {
    "key": "policies",
    "label": "Shipping, returns & privacy",
    "fields": [
      {
        "key": "shipping",
        "label": "Shipping & delivery policy",
        "type": "textarea",
        "options": []
      },
      {
        "key": "returns",
        "label": "Cancellation, returns & refunds",
        "type": "textarea",
        "options": []
      },
      {
        "key": "privacy",
        "label": "Privacy & payment information",
        "type": "textarea",
        "options": []
      },
      {
        "key": "wellbeing",
        "label": "Wellbeing educational note",
        "type": "textarea",
        "options": []
      }
    ]
  },
  {
    "key": "faqs",
    "label": "Questions & answers",
    "fields": [
      {
        "key": "question",
        "label": "Question",
        "type": "text",
        "options": []
      },
      {
        "key": "answer",
        "label": "Answer",
        "type": "textarea",
        "options": []
      }
    ],
    "item": "question"
  }
];
 function safeLink(v){
  if(typeof v!=='string'||!v.trim())return '';
  const x=v.trim();
  if(/^https:\/\//i.test(x)){
   try {const u=new URL(x);return u.protocol==='https:'&&!u.username&&!u.password?u.href:'';}catch{return '';}
  }
  // Only simple local paths / fragments. No traversal, executable schemes or protocol-relative URLs.
  if(/^(?:[a-zA-Z0-9_.-]+\/)*[a-zA-Z0-9_.-]+(?:#[a-zA-Z0-9_.-]+)?$/.test(x)&&!x.split('/').some(part=>part==='..'||part==='.'))return x;
  if(/^#[a-zA-Z0-9_.-]+$/.test(x))return x;
  return '';
 }
 function safeImage(v){const s=safeLink(v);return s&&(/^https:\/\//i.test(s)||/^images\/[a-zA-Z0-9_./-]+\.(?:jpe?g|png|webp|gif|avif)$/i.test(s))?s:'';}
 function validEmail(v){return typeof v==='string'&&/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(v)&&!/[?&#;]/.test(v);}
 function blank(section){return Object.fromEntries(section.fields.map(field=>[field.key,field.type==='select'?field.options[0]:'']));}
 function normalize(input){
  if(!input||typeof input!=='object'||Array.isArray(input))throw Error('Expected the ONEWORLDFAMILY content object.');
  const out={};
  for(const s of sections){
   if(!(s.key in input))throw Error('Content file is missing the '+s.label+' section.');
   const block=input[s.key];
   function row(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('Invalid entry in '+s.label+'.');
    const rec={};
    for(const fld of s.fields){
     const v=raw[fld.key]??'';
     if(typeof v!=='string')throw Error(s.label+': '+fld.label+' must be text.');
     if(v.length>15000)throw Error(s.label+': '+fld.label+' is too long.');
     rec[fld.key]=v;
    }
    return rec;
   }
   if(s.item){if(!Array.isArray(block)||block.length>300)throw Error('Invalid list in '+s.label+'.');out[s.key]=block.map(row);}
   else out[s.key]=row(block);
  }
  return out;
 }
 // Only supported HTTPS payment providers. No arbitrary URLs, credentials, or custom redirects.
 function safePayment(v,live=false){
  if(typeof v!=='string'||!v.trim())return '';
  try{
   const u=new URL(v.trim());
   const hosts=['buy.stripe.com','rzp.io','pages.razorpay.com','pay.razorpay.com'];
   if(u.protocol!=='https:'||u.username||u.password||u.port||!hosts.includes(u.hostname)||u.pathname==='/'||!u.pathname)return '';
   if(live&&u.hostname==='buy.stripe.com'&&/\/test_/i.test(u.pathname))return '';
   return u.href;
  }catch{return '';}
 }
 const validPrice=v=>typeof v==='string'&&/^\d{1,8}(?:\.\d{1,2})?$/.test(v.trim())&&Number(v)>0;
 function validCurrency(v){if(typeof v!=='string'||!/^[A-Z]{3}$/.test(v))return false;try{return Intl.supportedValuesOf?Intl.supportedValuesOf('currency').includes(v):!!new Intl.NumberFormat('en',{style:'currency',currency:v}).format(1);}catch{return false;}}
 function formatPrice(r){return validPrice(r.price)&&validCurrency(r.currency)?r.currency+' '+new Intl.NumberFormat('en',{minimumFractionDigits:0,maximumFractionDigits:2}).format(Number(r.price)):'Price to be confirmed';}
 function canBuy(data,r){return data.brand.checkoutMode==='Live'&&r.status==='Available'&&validPrice(r.price)&&validCurrency(r.currency)&&!!safePayment(r.paymentLink,true)&&validEmail(data.brand.email)&&[data.policies.shipping,data.policies.returns,data.policies.privacy,r.fulfillment].every(v=>v.trim()&&!/before (?:the shop|orders|launch)|will be (?:published|confirmed)/i.test(v));}
 function visibleStatus(data,r){if(r.status==='Out of stock')return 'Out of stock';return canBuy(data,r)?'Available':'Preview';}
 function filterProducts(data,category='All',query='',sort='featured'){
  const terms=query.trim().toLowerCase();
  const rows=data.products.filter(r=>r.status!=='Hidden'&&(category==='All'||r.category===category)&&(!terms||(r.title+' '+r.description+' '+r.details+' '+r.category+' '+r.kind).toLowerCase().includes(terms)));
  if(sort==='az'||sort==='za')rows.sort((a,b)=>(sort==='az'?1:-1)*a.title.localeCompare(b.title));
  return rows;
 }
 function errors(data){
  const issues=[],ids=new Set();
  for(const s of sections){
   const rows=s.item?data[s.key]:[data[s.key]];
   rows.forEach((r,i)=>{
    const label=s.label+(s.item?' · '+(i+1):'');
    if(s.item&&!r[s.fields[0].key].trim())issues.push(label+': title is required.');
    for(const field of s.fields){
     const v=r[field.key].trim();
     if(field.type==='select'&&!field.options.includes(v))issues.push(label+': choose a valid '+field.label+'.');
     if(!v)continue;
     if(field.type==='url'&&!safeLink(v))issues.push(label+': invalid HTTPS or relative URL.');
     if(field.type==='email'&&!validEmail(v))issues.push(label+': enter a valid email.');
     if(field.type==='image'&&!safeImage(v))issues.push(label+': image must use HTTPS or images/ path.');
     if(field.type==='payment'&&!safePayment(v,data.brand.checkoutMode==='Live'&&r.status==='Available'))issues.push(label+': use a supported provider payment URL (no test Stripe link for live checkout).');
    }
    if(s.key==='products'){
     if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(r.id)||ids.has(r.id))issues.push(label+': enter a unique lowercase product ID with hyphens.');
     ids.add(r.id);
     if(r.price&&!validPrice(r.price))issues.push(label+': enter a positive numeric price using at most two decimal places.');
     if(!validCurrency(r.currency))issues.push(label+': enter a supported uppercase ISO currency code.');
     if(data.brand.checkoutMode==='Live'&&r.status==='Available'&&!canBuy(data,r))issues.push(label+': live checkout requires a valid payment link, price, customer support email and final shipping/refund/privacy and delivery terms.');
    }
    if(s.key==='gallery'&&!safeImage(r.image))issues.push(label+': enter the image path.');
   });
  }
  if(!data.brand.name.trim()||!data.home.headline.trim())issues.push('Brand name and hero headline are required.');
  if(!safeImage(data.home.heroImage))issues.push('Homepage: set a valid hero image.');
  if(data.brand.checkoutMode==='Live'&&!validEmail(data.brand.email))issues.push('Brand & payment settings: enter your customer support email before live checkout.');
  return issues;
 }
 function serialize(content){return 'window.OWF_CONTENT = '+JSON.stringify(normalize(content),null,2)+';\n';}
 function parse(text){
  if(typeof text!=='string'||text.length>2e6)throw Error('Choose a content.js file under 2 MB.');
  const match=text.replace(/^\uFEFF/,'').trim().match(/^window\.OWF_CONTENT\s*=\s*([\s\S]+);$/);
  const raw=match?match[1]:text;
  let parsed;try{parsed=JSON.parse(raw);}catch{throw Error('Not a valid ONEWORLDFAMILY content.js or JSON file.');}
  return normalize(parsed);
 }
 global.WellnessModel={sections,safeLink,safeImage,safePayment,validEmail,blank,normalize,errors,serialize,parse,canBuy,formatPrice,visibleStatus,filterProducts};
})(typeof window!=='undefined'?window:globalThis);


"use strict";
/* ============================================================
   GRAMSICO FURNISHING, content & prices
   PRICES: edit the "price" value on each product below.
   The client can change every price here; the site, member
   price (10% off) and Custom Studio estimate update together.
   PHOTOS: each colour has its own photo; each product shows
   3 angles. Replace the image paths with final photos and
   nothing else needs to change.
   ============================================================ */
var FB = "https://www.facebook.com/gramsicofurnishingbd";
var EMAIL = "gramsicofurnishing@gmail.com";
var HELPLINE = "01327 286076";
var WA = "https://wa.me/8801327286076";

var CATS = {
  curtains:{en:"Curtains", bn:"পর্দা"},
  blinds:{en:"Blinds", bn:"ব্লাইন্ডস"},
  sheer:{en:"Sheers", bn:"শিয়ার"},
  sofa:{en:"Sofa Fabrics", bn:"সোফার ফেব্রিক"},
  accessories:{en:"Accessories & Hardware", bn:"আনুষঙ্গিক ও হার্ডওয়্যার"},
  rugs:{en:"Rugs & Carpets", bn:"রাগ ও কার্পেট"},
  foam:{en:"Foam", bn:"ফোম"},
  bedding:{en:"Bed Sheets & Bedding", bn:"বেড শিট ও বেডিং"},
  net:{en:"Net Fabrics", bn:"নেট ফেব্রিক"}
};

var PRODUCTS = [
 {id:"feathernew", cat:"curtains", tag:"new", price:1850, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"New Collection, Feather Emboss", bn:"নতুন কালেকশন, ফেদার এমবস",
  sub:{en:"Ivory, gold feather weave, eyelet top", bn:"আইভরি, সোনালি ফেদার বুনন, আইলেট টপ"},
  desc:{en:"From our newest Facebook collection, photographed in the showroom: an ivory curtain with a soft gold feather woven through it, hung on eyelet rings. Calm in daylight, warm under evening light.",
        bn:"আমাদের সবচেয়ে নতুন ফেসবুক কালেকশন থেকে, শোরুমে তোলা ছবি: আইভরি পর্দার ভেতর দিয়ে নরম সোনালি ফেদারের বুনন, আইলেট রিংয়ে ঝোলানো। দিনের আলোয় শান্ত, সন্ধ্যার আলোয় উষ্ণ।"},
  colours:[
   {en:"Ivory Gold",bn:"আইভরি গোল্ড",hex:"#e8e0cd",img:"assets/bd1db29e2cf6a742.webp"},
   {en:"Cream Beige",bn:"ক্রিম বেজ",hex:"#e6dcc8",img:"assets/265dd40579064b26.webp"},
   {en:"Soft White",bn:"নরম সাদা",hex:"#f4f1ea",img:"assets/b040175403acdc55.webp"}]},
 {id:"neutralnew", cat:"curtains", tag:"new", price:1650, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"New Collection, Neutral Panels", bn:"নতুন কালেকশন, নিউট্রাল প্যানেল",
  sub:{en:"Beige, grey, cream and pale blue", bn:"বেজ, ধূসর, ক্রিম আর হালকা নীল"},
  desc:{en:"Also from the newest collection, photographed in the showroom: floor length panels in beige, patterned grey, cream and pale blue, hanging side by side so the colour can be chosen against the light.",
        bn:"সবচেয়ে নতুন কালেকশন থেকেই, শোরুমে তোলা ছবি: বেজ, নকশা ধূসর, ক্রিম আর হালকা নীল মেঝে পর্যন্ত লম্বা প্যানেল পাশাপাশি ঝুলছে, যাতে আলোর বিপরীতে রঙ বেছে নেওয়া যায়।"},
  colours:[
   {en:"Beige to Pale Blue",bn:"বেজ থেকে হালকা নীল",hex:"#c8bda6",img:"assets/e0de83150619b9a3.webp"},
   {en:"Patterned Grey",bn:"নকশা ধূসর",hex:"#9aa0a3",img:"assets/b8a70ad6db484e8c.webp"},
   {en:"Cream",bn:"ক্রিম",hex:"#e6dcc8",img:"assets/1ff95c77304791f7.webp"}]},
 {id:"c9722", cat:"curtains", tag:"new", price:1850, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Design C9722, Floral Jacquard", bn:"ডিজাইন C9722, ফ্লোরাল জ্যাকার্ড",
  sub:{en:"Light grey, white floral weave", bn:"হালকা ধূসর, সাদা ফুলের বুনন"},
  desc:{en:"Our signature new arrival. A light grey jacquard with a soft white floral woven through it, also in a cream and beige colourway. Hung on eyelet rings, it falls in calm, even folds.",
        bn:"আমাদের সিগনেচার নতুন ডিজাইন। হালকা ধূসর জ্যাকার্ডের ভেতর দিয়ে নরম সাদা ফুলের বুনন, ক্রিম ও বেজ রঙেও পাওয়া যায়। আইলেট রিংয়ে ঝুলালে শান্ত, সমান ভাঁজে নেমে আসে।"},
  colours:[
   {en:"Light Grey",bn:"হালকা ধূসর",hex:"#c9c9c7",img:"assets/1ff95c77304791f7.webp"},
   {en:"Cream Beige",bn:"ক্রিম বেজ",hex:"#e6dcc8",img:"assets/265dd40579064b26.webp"},
   {en:"Soft White",bn:"নরম সাদা",hex:"#f4f1ea",img:"assets/b040175403acdc55.webp"}]},
 {id:"teal", cat:"curtains", tag:"best", price:2400, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Deep Teal Luxury Curtain", bn:"ডিপ টিল লাক্সারি পর্দা",
  sub:{en:"Heavy drape, jewel tone", bn:"ভারী ড্রেপ, গভীর রঙ"},
  desc:{en:"A heavy luxury curtain in deep teal, made for drawing rooms that want drama without darkness. The weight of the cloth does the work, long, liquid folds from rod to floor.",
        bn:"গভীর টিল রঙের ভারী লাক্সারি পর্দা, ড্রয়িং রুমের জন্য যেখানে চাই নাটকীয়তা, অন্ধকার নয়। কাপড়ের ওজনই কাজটা করে, রড থেকে মেঝে পর্যন্ত লম্বা, তরল ভাঁজ।"},
  colours:[
   {en:"Deep Teal",bn:"ডিপ টিল",hex:"#0e4f4a",img:"assets/6df35b13d484e716.webp"},
   {en:"Royal Blue",bn:"রয়্যাল ব্লু",hex:"#1c3f8f",img:"assets/a741d73087ea033f.webp"},
   {en:"Satin Gold",bn:"সাটিন গোল্ড",hex:"#b98a2e",img:"assets/265dd40579064b26.webp"}]},
 {id:"gold", cat:"curtains", tag:"best", price:2550, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Satin Gold Drape", bn:"সাটিন গোল্ড ড্রেপ",
  sub:{en:"Embossed floral, warm sheen", bn:"এমবসড ফুল, উষ্ণ ঝিলিক"},
  desc:{en:"Satin sheen gold with an embossed floral catching the evening light. The curtain our customers choose when the room has to feel royal.",
        bn:"সাটিনের মতো সোনালি, এমবসড ফুলে সন্ধ্যার আলো ধরা পড়ে। ঘরটাকে রাজকীয় লাগাতে চাইলে আমাদের কাস্টমাররা এই পর্দাটাই বেছে নেন।"},
  colours:[
   {en:"Satin Gold",bn:"সাটিন গোল্ড",hex:"#b98a2e",img:"assets/265dd40579064b26.webp"},
   {en:"Deep Teal",bn:"ডিপ টিল",hex:"#0e4f4a",img:"assets/6df35b13d484e716.webp"},
   {en:"Ivory Floral",bn:"আইভরি ফুল",hex:"#e6dcc8",img:"assets/1ff95c77304791f7.webp"}]},
 {id:"royal", cat:"curtains", tag:"best", price:2200, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Royal Blue Heavy Curtain", bn:"রয়্যাল ব্লু ভারী পর্দা",
  sub:{en:"Solid colour, full fall", bn:"একরঙা, পূর্ণ ঝুল"},
  desc:{en:"A solid royal blue from the Best Collection, no pattern, just colour and weight. Beautiful against white walls and tall windows.",
        bn:"বেস্ট কালেকশনের একরঙা রয়্যাল ব্লু, কোনো নকশা নেই, শুধু রঙ আর ওজন। সাদা দেয়াল আর উঁচু জানালার পাশে অসাধারণ।"},
  colours:[
   {en:"Royal Blue",bn:"রয়্যাল ব্লু",hex:"#1c3f8f",img:"assets/a741d73087ea033f.webp"},
   {en:"Deep Teal",bn:"ডিপ টিল",hex:"#0e4f4a",img:"assets/6df35b13d484e716.webp"},
   {en:"Charcoal",bn:"চারকোল",hex:"#2e2e33",img:"assets/0ef85e72191b162f.webp"}]},
 {id:"blackout", cat:"curtains", tag:null, price:1650, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Blackout Bedroom Panels", bn:"ব্ল্যাকআউট বেডরুম প্যানেল",
  sub:{en:"Dark, quiet, cool", bn:"অন্ধকার, শান্ত, ঠান্ডা"},
  desc:{en:"Heavy blackout panels, often layered with a sheer so the bedroom can be bright at noon and truly dark at night.",
        bn:"ভারী ব্ল্যাকআউট প্যানেল, প্রায়ই শিয়ারের সঙ্গে স্তর করে লাগানো হয়, যাতে দুপুরে ঘর উজ্জ্বল থাকে, রাতে সত্যিই অন্ধকার।"},
  colours:[
   {en:"Charcoal",bn:"চারকোল",hex:"#2e2e33",img:"assets/0ef85e72191b162f.webp"},
   {en:"Royal Blue",bn:"রয়্যাল ব্লু",hex:"#1c3f8f",img:"assets/a741d73087ea033f.webp"},
   {en:"Deep Teal",bn:"ডিপ টিল",hex:"#0e4f4a",img:"assets/6df35b13d484e716.webp"}]},
 {id:"office", cat:"blinds", tag:null, price:1450, unit:{en:"per sq ft, fitted",bn:"প্রতি বর্গফুট, ফিটিংসহ"}, fabric:false,
  en:"Office Blinds & Curtains", bn:"অফিস ব্লাইন্ডস ও পর্দা",
  sub:{en:"Clean lines for workspaces", bn:"কর্মক্ষেত্রের জন্য পরিষ্কার লাইন"},
  desc:{en:"Understated blinds and curtains for offices and studios, measured and finished to the glass you actually have. Corporate and government projects welcome.",
        bn:"অফিস ও স্টুডিওর জন্য সংযত ব্লাইন্ডস ও পর্দা, আপনার আসল কাচের মাপ অনুযায়ী তৈরি। কর্পোরেট ও সরকারি প্রজেক্টে স্বাগতম।"},
  colours:[
   {en:"Stone Grey",bn:"স্টোন ধূসর",hex:"#b9bcc0",img:"assets/b8a70ad6db484e8c.webp"},
   {en:"White Sheer",bn:"সাদা শিয়ার",hex:"#ffffff",img:"assets/2c5bcfbf6208945e.webp"},
   {en:"Charcoal",bn:"চারকোল",hex:"#2e2e33",img:"assets/0ef85e72191b162f.webp"}]},
 {id:"sheer", cat:"sheer", tag:"best", price:950, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"White Sheer", bn:"সাদা শিয়ার",
  sub:{en:"Light in, eyes out", bn:"আলো আসবে, চোখ নয়"},
  desc:{en:"The quiet essential. A white sheer that softens Dhaka daylight and keeps the room private, alone or layered under a heavy curtain.",
        bn:"নীরব অপরিহার্য। সাদা শিয়ার ঢাকার দিনের আলো নরম করে, ঘরের গোপনীয়তা রাখে, একা কিংবা ভারী পর্দার নিচে স্তর করে।"},
  colours:[
   {en:"White",bn:"সাদা",hex:"#ffffff",img:"assets/2c5bcfbf6208945e.webp"},
   {en:"Floral Voile",bn:"ফুলের ভয়েল",hex:"#f7f1e2",img:"assets/b040175403acdc55.webp"},
   {en:"Ivory",bn:"আইভরি",hex:"#e6dcc8",img:"assets/1ff95c77304791f7.webp"}]},
 {id:"sheerfloral", cat:"sheer", tag:"new", price:1250, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Embroidered Floral Sheer", bn:"এমব্রয়ডারি ফ্লোরাল শিয়ার",
  sub:{en:"White floral voile", bn:"সাদা ফুলের ভয়েল"},
  desc:{en:"Sheer voile with white floral embroidery and a finished edge, the panel that turns a plain window into the prettiest wall in the house.",
        bn:"সাদা ফুলের এমব্রয়ডারি আর ফিনিশড কিনারাসহ শিয়ার ভয়েল, যে প্যানেল সাধারণ জানালাকে ঘরের সবচেয়ে সুন্দর দেয়ালে বদলে দেয়।"},
  colours:[
   {en:"Floral White",bn:"ফুলের সাদা",hex:"#f7f1e2",img:"assets/b040175403acdc55.webp"},
   {en:"Plain White",bn:"সাদামাটা সাদা",hex:"#ffffff",img:"assets/2c5bcfbf6208945e.webp"},
   {en:"Cream",bn:"ক্রিম",hex:"#e6dcc8",img:"assets/265dd40579064b26.webp"}]},
 {id:"netfabric", cat:"net", tag:"new", price:1250, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Net Fabric, Floral Voile", bn:"নেট ফেব্রিক, ফ্লোরাল ভয়েল",
  sub:{en:"Fine net, white floral weave", bn:"মিহি নেট, সাদা ফুলের বুনন"},
  desc:{en:"Fine net fabric with a white floral weave and a finished edge, for a soft layer of daylight with privacy, alone or behind a heavy curtain.",
        bn:"সাদা ফুলের বুনন আর ফিনিশড কিনারাসহ মিহি নেট ফেব্রিক, দিনের আলো নরম করে গোপনীয়তা রাখতে, একা কিংবা ভারী পর্দার পেছনে।"},
  colours:[
   {en:"Floral White",bn:"ফুলের সাদা",hex:"#f7f1e2",img:"assets/b040175403acdc55.webp"},
   {en:"Plain White",bn:"সাদামাটা সাদা",hex:"#ffffff",img:"assets/2c5bcfbf6208945e.webp"},
   {en:"Cream",bn:"ক্রিম",hex:"#e6dcc8",img:"assets/265dd40579064b26.webp"}]},
 {id:"sofa", cat:"sofa", tag:"new", price:2100, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:false,
  en:"Casaroca Sofa Fabrics", bn:"কাসারোকা সোফার ফেব্রিক",
  sub:{en:"Premium upholstery books", bn:"প্রিমিয়াম আপহোলস্টারি বুক"},
  desc:{en:"The premium Casaroca sofa fabric collection, neutrals, blues, greens, pinks and patterned weaves, chosen from the sample books in store.",
        bn:"প্রিমিয়াম কাসারোকা সোফার ফেব্রিক কালেকশন, নিউট্রাল, নীল, সবুজ, গোলাপি আর নকশাদার বুনন, শোরুমের স্যাম্পল বুক থেকে বেছে নেওয়া।"},
  colours:[
   {en:"Terracotta",bn:"টেরাকোটা",hex:"#c96f3b",img:"assets/91efcf83c67d2e87.webp"},
   {en:"Sage Green",bn:"সেজ সবুজ",hex:"#7a8b5a",img:"assets/05332273dc0f6f5f.webp"},
   {en:"Sand",bn:"বালি",hex:"#d9c6a5",img:"assets/1c531883470156a7.webp"}]},
 {id:"rolls", cat:"sofa", tag:null, price:1750, unit:{en:"per yard",bn:"প্রতি গজ"}, fabric:true,
  en:"Imported Curtain & Sofa Fabrics", bn:"আমদানি করা পর্দা ও সোফার ফেব্রিক",
  sub:{en:"Jacquard and chenille, by the yard", bn:"জ্যাকার্ড ও শেনিল, গজ হিসেবে"},
  desc:{en:"Fully imported fabrics from China, India, Turkey, Indonesia and Bangladesh, 100% QC controlled, cut and stitched to your measurement.",
        bn:"চীন, ভারত, তুরস্ক, ইন্দোনেশিয়া ও বাংলাদেশ থেকে সম্পূর্ণ আমদানি করা ফেব্রিক, ১০০% QC নিয়ন্ত্রিত, আপনার মাপে কেটে সেলাই করা।"},
  colours:[
   {en:"Teal Roll",bn:"টিল রোল",hex:"#14665e",img:"assets/05332273dc0f6f5f.webp"},
   {en:"Upholstery Mix",bn:"আপহোলস্টারি মিক্স",hex:"#c96f3b",img:"assets/91efcf83c67d2e87.webp"},
   {en:"Jacquard Grey",bn:"জ্যাকার্ড ধূসর",hex:"#c9c9c7",img:"assets/1ff95c77304791f7.webp"}]},
 {id:"carpet", cat:"rugs", tag:"best", price:8500, unit:{en:"from, per piece",bn:"থেকে শুরু, প্রতি পিস"}, fabric:false,
  en:"Imported Rugs & Carpets", bn:"আমদানি করা রাগ ও কার্পেট",
  sub:{en:"Turkey · India · China · Iran", bn:"তুরস্ক · ভারত · চীন · ইরান"},
  desc:{en:"Rugs and carpets imported from Turkey, India, China and Iran, the ground the whole room stands on, chosen beside your curtain so the colours agree.",
        bn:"তুরস্ক, ভারত, চীন ও ইরান থেকে আমদানি করা রাগ ও কার্পেট, পুরো ঘরটা যার ওপর দাঁড়িয়ে, পর্দার পাশে রেখে বাছুন যাতে রঙ মিলে যায়।"},
  colours:[
   {en:"Terracotta Medallion",bn:"টেরাকোটা মেডেলিয়ন",hex:"#9a4a32",img:"assets/cb60a5c2092f4601.webp"},
   {en:"Sand",bn:"বালি",hex:"#d9c6a5",img:"assets/1c531883470156a7.webp"},
   {en:"Slate",bn:"স্লেট",hex:"#3f4a5a",img:"assets/b8a70ad6db484e8c.webp"}]},
 {id:"cushion", cat:"accessories", tag:null, price:650, unit:{en:"per piece",bn:"প্রতি পিস"}, fabric:false,
  en:"Cushions & Curtain Accessories", bn:"কুশন ও পর্দার আনুষঙ্গিক",
  sub:{en:"Rods, rings, tiebacks, cushions", bn:"রড, রিং, টাইব্যাক, কুশন"},
  desc:{en:"Everything that finishes the window, rods, eyelet rings, tiebacks and cushions in the colour your fabric started.",
        bn:"জানালা শেষ করার সবকিছু, রড, আইলেট রিং, টাইব্যাক আর আপনার ফেব্রিকের রঙে কুশন।"},
  colours:[
   {en:"Rose",bn:"গোলাপি",hex:"#d6455a",img:"assets/1c531883470156a7.webp"},
   {en:"Upholstery Mix",bn:"আপহোলস্টারি মিক্স",hex:"#c96f3b",img:"assets/91efcf83c67d2e87.webp"},
   {en:"Sand",bn:"বালি",hex:"#d9c6a5",img:"assets/cb60a5c2092f4601.webp"}]},
 {id:"foam", cat:"foam", tag:null, price:3200, unit:{en:"from, per piece",bn:"থেকে শুরু, প্রতি পিস"}, fabric:false,
  en:"Foam for Sofa & Bed", bn:"সোফা ও বিছানার ফোম",
  sub:{en:"Cut to your furniture", bn:"আপনার আসবাবের মাপে কাটা"},
  desc:{en:"Foam cut to the exact size of your sofa or bed, paired with our sofa fabrics so the seat feels as good as it looks.",
        bn:"আপনার সোফা বা বিছানার ঠিক মাপে কাটা ফোম, আমাদের সোফার ফেব্রিকের সঙ্গে মিলিয়ে, বসতে যেমন আরাম, দেখতেও তেমন।"},
  colours:[
   {en:"White",bn:"সাদা",hex:"#ffffff",img:"assets/c8fcc506a065e2dd.webp"},
   {en:"Sand",bn:"বালি",hex:"#d9c6a5",img:"assets/1c531883470156a7.webp"},
   {en:"Stone",bn:"স্টোন",hex:"#b9bcc0",img:"assets/b8a70ad6db484e8c.webp"}]},
 {id:"bed", cat:"bedding", tag:"new", price:2800, unit:{en:"per set",bn:"প্রতি সেট"}, fabric:false,
  en:"Bed Sheets & Bedding", bn:"বেড শিট ও বেডিং",
  sub:{en:"Soft, plain, hotel calm", bn:"নরম, সাদামাটা, হোটেলের শান্তি"},
  desc:{en:"Bed sheets, pillows and bedding from the same shelves as our curtains, so the bedroom is dressed in one visit, not five.",
        bn:"পর্দার একই তাক থেকে বেড শিট, বালিশ আর বেডিং, যাতে বেডরুমটা একবারেই সাজানো হয়, পাঁচবারে নয়।"},
  colours:[
   {en:"Hotel White",bn:"হোটেল সাদা",hex:"#ffffff",img:"assets/c8fcc506a065e2dd.webp"},
   {en:"Rose",bn:"গোলাপি",hex:"#d6455a",img:"assets/1c531883470156a7.webp"},
   {en:"Ivory",bn:"আইভরি",hex:"#e8e2d4",img:"assets/2c5bcfbf6208945e.webp"}]}
];

var SHOWROOMS = [
 {id:"mirpur", city:{en:"Dhaka",bn:"ঢাকা"}, en:"Mirpur", bn:"মিরপুর",
  addr:{en:"617 Aziz Point (Ground Floor), Begum Rokeya Sarani, West Kazipara, beside Metro Station Pillar 278, Mirpur, Dhaka 1216",
        bn:"৬১৭ আজিজ পয়েন্ট (নিচতলা), বেগম রোকেয়া সরণি, পশ্চিম কাজীপাড়া, মেট্রো স্টেশন ২৭৮ নম্বর পিলারের পাশে, মিরপুর, ঢাকা ১২১৬"},
  note:{en:"Branch showroom.", bn:"শাখা শোরুম।"},
  hours:{en:"Monday to Saturday, 10:00 AM to 9:00 PM · Sunday closed", bn:"সোমবার থেকে শনিবার, সকাল ১০টা থেকে রাত ৯টা · রবিবার বন্ধ"},
  tel:"+8801706965962", telShow:"01706 965962"},
 {id:"elephant", city:{en:"Dhaka · Head Office",bn:"ঢাকা · প্রধান কার্যালয়"}, en:"Elephant Road", bn:"এলিফ্যান্ট রোড",
  addr:{en:"235/1 Mohsin Tower, Elephant Road, Bata Signal, Dhaka", bn:"২৩৫/১ মহসিন টাওয়ার, এলিফ্যান্ট রোড, বাটা সিগন্যাল, ঢাকা"},
  note:{en:"Head office and the original Gramsico Furnishing Studio.", bn:"প্রধান কার্যালয় ও আসল গ্রামসিকো ফার্নিশিং স্টুডিও।"},
  hours:{en:"Every day, 10:00 AM to 9:30 PM", bn:"প্রতিদিন, সকাল ১০টা থেকে রাত ৯:৩০"},
  tel:"+8801799777452", telShow:"01799 777452"},
 {id:"chattogram", city:{en:"Chattogram",bn:"চট্টগ্রাম"}, en:"GEC More, Dampara", bn:"GEC মোড়, দামপাড়া",
  addr:{en:"820/A C.D.A Avenue, Dampara, O.R. Nizam Road, Chattogram", bn:"৮২০/এ সি.ডি.এ অ্যাভিনিউ, দামপাড়া, ও.আর. নিজাম রোড, চট্টগ্রাম"},
  note:{en:"Branch showroom.", bn:"শাখা শোরুম।"},
  hours:{en:"Sunday to Thursday and Saturday, 10:00 AM to 9:00 PM", bn:"রবিবার থেকে বৃহস্পতিবার ও শনিবার, সকাল ১০টা থেকে রাত ৯টা"},
  tel:"+8801799777454", telShow:"01799 777454"}
];

var state = {
  lang:"en", view:"home", cat:"all", query:"", sort:"featured", product:null,
  colour:0, angle:0, menu:false, cardColour:{},
  finder:{room:"living", light:"soft", cloth:"heavy"},
  studio:{fabric:"c9722", colour:0, opening:"window",
          wFt:"5", wIn:"0", hFt:"7", hIn:"0",
          panels:"2", heading:"eyelet", hardware:"rod", sheer:"yes", tieback:"no", open:18,
          room:"mirpur", name:"", phone:"", note:""},
  brief:null, member:null, info:null, priceShown:false,
  orderContext:null, orderConfirmation:null, orders:[], cart:[], cartOpen:false,
  orderForm:{name:"", mobile:"", address:"", area:"dhaka", payment:"bkash", note:""},
  book:{type:"consult", step:0, answers:{}, name:"", phone:"", area:"", note:""},
  ai:[], aiBusy:false, aiLang:null, uploadPreview:null, waOpen:false
};

function L(en, bn){ return state.lang === "bn" ? bn : en; }
function T(o){ return o ? (state.lang === "bn" ? o.bn : o.en) : ""; }
function esc(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function byId(id){ for (var i=0;i<PRODUCTS.length;i++) if (PRODUCTS[i].id===id) return PRODUCTS[i]; return PRODUCTS[0]; }
function roomById(id){ for (var i=0;i<SHOWROOMS.length;i++) if (SHOWROOMS[i].id===id) return SHOWROOMS[i]; return SHOWROOMS[0]; }
function taka(n){ return "৳" + Math.round(n).toLocaleString("en-IN"); }
function priceHtml(p){
  return '<div class="price-row"><span class="price">' + taka(p.price) +
    ' <small>' + esc(T(p.unit)) + " · " + L("indicative","আনুমানিক") + '</small></span></div>';
}
function tagLabel(p){
  if (p.tag === "new") return L("New Arrival","নতুন এসেছে");
  if (p.tag === "best") return L("Best Seller","বেস্ট সেলার");
  return "";
}

/* ---------------- header / footer ---------------- */
var SEARCH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
var USER_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.6 4.2-5.4 7.5-5.4s6.1 1.8 7.5 5.4"/></svg>';
var CART_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 8h13l-1.1 12h-10.8L5.5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>';
var WA_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1.1 2.2 1.4 2.5 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1Z"/></svg>';

function headerHtml(){
  return '<header id="hdr"><div class="hwrap">' +
    '<button class="logo" data-act="go" data-view="home" aria-label="Gramsico Furnishing, home">' +
      '<img class="logo-main" src="assets/2f9eda06250ea11a.png" fetchpriority="low" alt="Gramsico Furnishing">' +
      '<img class="logo-hero" src="assets/c7d205c2687aa3da.png" fetchpriority="high" alt="" aria-hidden="true"></button>' +
    '<nav class="main" aria-label="Main">' +
      '<button data-act="cat" data-cat="all">' + L("Shop","শপ") + '</button>' +
      '<button class="book-link" data-act="go" data-view="bookpage">' + L("Book","বুক করুন") + '</button>' +
      '<button data-act="go" data-view="discountpage">' + L("Special Prices","স্পেশাল প্রাইস") + '</button>' +
      '<button data-act="go" data-view="aboutpage">' + L("About","আমাদের সম্পর্কে") + '</button>' +
      '<button data-act="go" data-view="assistant">' + L("AI Assistant","AI সহকারী") + '</button>' +
      '<button class="studio-link" data-act="go" data-view="studio">' + L("Custom Studio","কাস্টম স্টুডিও") + '</button>' +
    '</nav>' +
    '<div class="hact">' +
      '<button class="cart-btn" data-act="cart-open" aria-label="' +
        L("Open cart","কার্ট খুলুন") + '">' + CART_SVG +
        '<span class="cart-lab">' + L("Cart","কার্ট") + '</span>' +
        '<span class="cart-count" id="cartCount"' + (cartCount() ? '' : ' hidden') + '>' +
          cartCount() + '</span></button>' +
      '<button class="iconbtn" data-act="search" aria-label="' + L("Search the collection","কালেকশনে খুঁজুন") + '">' + SEARCH_SVG + '</button>' +
      '<button class="signin-btn" data-act="jump" data-to="membership" aria-label="' +
        L("Join or sign in, membership, 10% off","জয়েন বা সাইন ইন, মেম্বারশিপে ১০% ছাড়") + '" title="' +
        L("Join / Sign in","জয়েন / সাইন ইন") + '">' + USER_SVG +
        '<span class="si-lab">' + L("Sign in","সাইন ইন") + '</span></button>' +
      '<button class="langbtn" data-act="lang">' + (state.lang === "bn" ? "EN" : "বাংলা") + '</button>' +
      '<button class="burger" data-act="menu" aria-label="' + L("Menu","মেনু") + '" aria-expanded="' + state.menu + '"><span></span><span></span><span></span></button>' +
    '</div></div>' +
    '<div class="mobilemenu' + (state.menu ? " open" : "") + '">' +
      '<button data-act="cat" data-cat="all"><span>' + L("Shop the Collection","কালেকশন দেখুন") + '</span></button>' +
      '<button class="book-link" data-act="go" data-view="bookpage"><span>' + L("Book a consultation, technician or sample","বুক করুন, পরামর্শ, টেকনিশিয়ান, স্যাম্পল") + '</span></button>' +
      '<button data-act="go" data-view="discountpage"><span>' + L("Special Prices","স্পেশাল প্রাইস") + '</span></button>' +
      '<button data-act="go" data-view="aboutpage"><span>' + L("About Gramsico","গ্রামসিকো সম্পর্কে") + '</span></button>' +
      '<button data-act="go" data-view="finder"><span>' + L("Curtain Finder","পর্দা খোঁজার সহায়ক") + '</span></button>' +
      '<button data-act="go" data-view="assistant"><span>' + L("AI Assistant, ask anything","AI সহকারী, যেকোনো প্রশ্ন করুন") + '</span></button>' +
      '<button data-act="jump" data-to="showrooms"><span>' + L("Showrooms","শোরুম") + '</span></button>' +
      '<button data-act="jump" data-to="membership"><span>' + L("Join / Sign in, 10% off","জয়েন / সাইন ইন, ১০% ছাড়") + '</span></button>' +
      '<button class="studio-link" data-act="go" data-view="studio"><span>' + L("Custom Studio, order by measurement","কাস্টম স্টুডিও, মাপ অনুযায়ী অর্ডার") + '</span></button>' +
      '<span class="mm-tel">' + L("Helpline & WhatsApp","হেল্পলাইন ও হোয়াটসঅ্যাপ") +
        ' · <a href="tel:+8801327286076">' + HELPLINE + '</a></span>' +
    '</div></header>';
}

function footerHtml(){
  return '<footer><div class="wrap">' +
    '<div class="fcore">' +
      '<div class="fcore-brand"><img src="assets/2f9eda06250ea11a.png" alt="Gramsico Furnishing"></div>' +
      '<p class="fcore-copy">' + L("© 2026 Gramsico Furnishing BD. All rights reserved.",
        "© ২০২৬ গ্রামসিকো ফার্নিশিং বিডি। সর্বস্বত্ব সংরক্ষিত।") +
        '<span class="devby">' + L("Developed by","তৈরি করেছে") +
        ' <a href="https://zauqin.com/" target="_blank" rel="noopener">ZAUQIN</a></span></p>' +
      '<div class="fcore-info">' +
        '<a class="fcore-wa" href="' + WA + '" target="_blank" rel="noopener">' +
          '<span class="wa-lab">' + L("WhatsApp","হোয়াটসঅ্যাপ") + '</span>' +
          '<span class="wa-sep"> · </span><span class="wa-num">' + HELPLINE + '</span></a>' +
        '<span class="fcore-loc">' + L("Mirpur · Elephant Road · Chattogram","মিরপুর · এলিফ্যান্ট রোড · চট্টগ্রাম") + '</span>' +
      '</div></div>' +
    '<details class="footer-more"><summary>' + L("More information","আরও তথ্য") + '</summary>' +
    '<div class="fgrid">' +
    '<div class="fbrand">' +
      '<p>' + L("A one stop interior furnishing house since November 2014, curtains, blinds, sheer, sofa fabrics, accessories, rugs, foam and bedding, finished to your measurement.",
                "নভেম্বর ২০১৪ থেকে ওয়ান স্টপ ইন্টেরিয়র ফার্নিশিং, পর্দা, ব্লাইন্ডস, শিয়ার, সোফার ফেব্রিক, আনুষঙ্গিক, রাগ, ফোম আর বেডিং, আপনার মাপে তৈরি।") + '</p></div>' +
    '<div><h4>' + L("Collection","কালেকশন") + '</h4><div class="flinks">' +
      Object.keys(CATS).map(function(k){
        return '<button data-act="cat" data-cat="' + k + '">' + esc(T(CATS[k])) + '</button>';
      }).join("") +
    '</div></div>' +
    '<div><h4>' + L("Information","তথ্য") + '</h4><div class="flinks">' +
      '<button data-act="info" data-topic="terms">' + L("Terms & Conditions","শর্তাবলি") + '</button>' +
      '<button data-act="info" data-topic="payment">' + L("Payment","পেমেন্ট") + '</button>' +
      '<button data-act="info" data-topic="services">' + L("Services","সেবা") + '</button>' +
      '<button data-act="info" data-topic="delivery">' + L("Delivery & Fitting","ডেলিভারি ও ফিটিং") + '</button>' +
      '<button data-act="info" data-topic="care">' + L("Wash, Repair & Care","ধোয়া, মেরামত ও যত্ন") + '</button>' +
      '<button data-act="info" data-topic="ordering">' + L("How Ordering Works","অর্ডার যেভাবে হয়") + '</button>' +
      '<button data-act="go" data-view="finder">' + L("Curtain Finder","পর্দা খোঁজার সহায়ক") + '</button>' +
      '<button data-act="go" data-view="assistant">' + L("AI Assistant","AI সহকারী") + '</button>' +
      '<button data-act="go" data-view="studio">' + L("Custom Studio","কাস্টম স্টুডিও") + '</button>' +
      '<button data-act="book" data-type="consult">' + L("Book a Free Consultation","ফ্রি পরামর্শ বুক করুন") + '</button>' +
      '<button data-act="book" data-type="tech">' + L("Book a Technician","টেকনিশিয়ান বুক করুন") + '</button>' +
      '<button data-act="book" data-type="sample">' + L("Book for Sample","স্যাম্পলের জন্য বুক করুন") + '</button>' +
      '<button data-act="book" data-type="b2b">' + L("B2B Partner Join","B2B পার্টনার জয়েন") + '</button>' +
      '<button data-act="go" data-view="bookpage">' + L("Book Everything","সবকিছু বুক করুন") + '</button>' +
      '<button data-act="go" data-view="discountpage">' + L("Special Prices","স্পেশাল প্রাইস") + '</button>' +
      '<button data-act="go" data-view="aboutpage">' + L("About Gramsico","গ্রামসিকো সম্পর্কে") + '</button>' +
      '<button data-act="info" data-topic="coming">' + L("Coming Soon","শীঘ্রই আসছে") + '</button>' +
      '<button data-act="jump" data-to="membership">' + L("Join / Sign in, 10% off","জয়েন / সাইন ইন, ১০% ছাড়") + '</button>' +
      '<button data-act="go" data-view="orders">' + L("Orders (Demo)","অর্ডার (ডেমো)") + '</button>' +
    '</div></div>' +
    '<div><h4>' + L("Contact","যোগাযোগ") + '</h4><div class="flinks">' +
      '<a href="tel:+8801327286076">' + L("Helpline","হেল্পলাইন") + " · " + HELPLINE + '</a>' +
      '<a href="' + WA + '" target="_blank" rel="noopener">WhatsApp · ' + HELPLINE + '</a>' +
      '<a href="tel:+8801706965962">Mirpur · 01706 965962</a>' +
      '<a href="tel:+8801799777454">Chattogram · 01799 777454</a>' +
      '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a>' +
      '<a href="' + FB + '" target="_blank" rel="noopener">Facebook · @gramsicofurnishingbd</a>' +
    '</div></div>' +
  '</div>' +
  '</details></div></footer>' +
  waFloatHtml() + cartDrawerHtml();
}


/* Floating WhatsApp: tap opens ready-made questions; tapping one
   opens WhatsApp with that exact question already typed. */
function waQuestions(){
  return state.lang === "bn" ? [
    "আসসালামু আলাইকুম, পর্দার দাম জানতে চাই।",
    "আমার জানালার মাপ অনুযায়ী কত গজ কাপড় লাগবে, হিসাব করে দেবেন?",
    "বাসায় বসে ফেব্রিকের স্যাম্পল দেখতে চাই, কীভাবে অর্ডার করব?",
    "টেকনিশিয়ান বুক করতে চাই, মাপ নেওয়া ও ফিটিংয়ের জন্য।",
    "আপনাদের শোরুম কোথায়, আর কখন খোলা থাকে?",
    "এখন কোন কোন প্রোডাক্টে ডিসকাউন্ট চলছে?"
  ] : [
    "Assalamu alaikum, I would like to know your curtain prices.",
    "Can you calculate how many yards of fabric I need for my window measurement?",
    "I would like to see fabric samples at home, how do I order them?",
    "I would like to book a technician for measurement and fitting.",
    "Where are your showrooms, and what are the opening hours?",
    "Which products are on special prices right now?"
  ];
}
function waFloatHtml(){
  return '<div class="wa-wrap' + (state.waOpen ? " open" : "") + '" id="waWrap">' +
    '<div class="wa-menu" role="menu" aria-label="WhatsApp">' +
      '<div class="wa-menu-head"><b>' + L("Ask on WhatsApp","WhatsApp এ প্রশ্ন করুন") +
        '<span>' + L("Tap a question, it opens in WhatsApp, ready to send.",
                     "একটি প্রশ্নে চাপ দিন, WhatsApp এ তৈরি হয়ে খুলবে, পাঠালেই হবে।") + '</span></b>' +
        '<button type="button" class="wa-close" data-act="wa-close" aria-label="' +
          L("Close","বন্ধ করুন") + '">×</button></div>' +
      '<div class="wa-qs">' + waQuestions().map(function(q){
        return '<a role="menuitem" href="' + WA + '?text=' + encodeURIComponent(q) +
          '" target="_blank" rel="noopener"><span>' + esc(q) + '</span></a>';
      }).join("") + '</div>' +
    '</div>' +
    '<button type="button" class="wa-float" data-act="wa-toggle" aria-expanded="' +
      (state.waOpen ? "true" : "false") + '" aria-label="' +
      L("Chat with us on WhatsApp","WhatsApp এ আমাদের সঙ্গে চ্যাট করুন") + '">' +
      '<span class="wa-bubble" aria-hidden="true">' +
        WA_SVG + '</span></button>' +
  '</div>';
}

/* ---------------- footer information (terms, payment, services…) ---------------- */
function infoTopics(){
  return {
    terms:{title:L("Terms & Conditions","শর্তাবলি"), body:
      '<ul>' +
      '<li>' + L("50% advance on confirmation, 50% before delivery & installation.","নিশ্চিতকরণে ৫০% অগ্রিম, ডেলিভারি ও ইনস্টলেশনের আগে ৫০%।") + '</li>' +
      '<li>' + L("Confirmed orders cannot be cancelled or returned; advance is not refundable.","নিশ্চিত অর্ডার বাতিল বা ফেরত হয় না; অগ্রিম ফেরতযোগ্য নয়।") + '</li>' +
      '<li>' + L("Goods remain the supplier\u2019s property until full payment.","পুরো পেমেন্ট না হওয়া পর্যন্ত পণ্য সরবরাহকারীর সম্পত্তি।") + '</li>' +
      '<li>' + L("Final rate is confirmed from the real measurement taken by our technician.","চূড়ান্ত রেট আমাদের টেকনিশিয়ানের নেওয়া আসল মাপ থেকে নিশ্চিত হয়।") + '</li></ul>'},
    payment:{title:L("Payment","পেমেন্ট"), body:
      '<p><b>' + L("bKash · Nagad · NPSB · Bank deposit · Cash · Card · EMI","বিকাশ · নগদ · NPSB · ব্যাংক ডিপোজিট · নগদ টাকা · কার্ড · EMI") + '</b></p>' +
      '<p>' + L("Your order is confirmed with 50% advance; the remaining 50% is payable before delivery and installation.","৫০% অগ্রিমে অর্ডার নিশ্চিত হয়; বাকি ৫০% ডেলিভারি ও ইনস্টলেশনের আগে দিতে হয়।") + '</p>' +
      '<p>' + L("Cheques and work orders are accepted from corporate partners only. Partnerships are open to corporate clients, architects, interior designers, suppliers and government projects.","চেক ও ওয়ার্ক অর্ডার শুধু কর্পোরেট পার্টনারদের কাছ থেকে নেওয়া হয়। পার্টনারশিপ খোলা কর্পোরেট ক্লায়েন্ট, আর্কিটেক্ট, ইন্টেরিয়র ডিজাইনার, সাপ্লায়ার ও সরকারি প্রজেক্টের জন্য।") + '</p>'},
    services:{title:L("Services","সেবা"), body:
      '<ul>' +
      '<li>' + L("Custom curtains cut and stitched to your window or door measurement.","আপনার জানালা বা দরজার মাপে কেটে সেলাই করা কাস্টম পর্দা।") + '</li>' +
      '<li>' + L("Home service & online orders, samples and catalogues at your location.","হোম সার্ভিস ও অনলাইন অর্ডার, আপনার ঠিকানায় স্যাম্পল ও ক্যাটালগ।") + '</li>' +
      '<li>' + L("Free consultancy at the showroom or your home, book by website, WhatsApp or phone.","শোরুমে বা বাসায় ফ্রি পরামর্শ, ওয়েবসাইট, হোয়াটসঅ্যাপ বা ফোনে বুক করুন।") + '</li>' +
      '<li>' + L("Wash & repair (charge applicable).","ধোয়া ও মেরামত (চার্জ প্রযোজ্য)।") + '</li>' +
      '<li>' + L("Urgent delivery possible, by discussion.","জরুরি ডেলিভারি সম্ভব, আলোচনা সাপেক্ষে।") + '</li></ul>'},
    delivery:{title:L("Delivery & Fitting","ডেলিভারি ও ফিটিং"), body:
      '<ul>' +
      '<li>' + L("Delivery in 7 days, anywhere in Bangladesh; worldwide by courier if needed.","সারা বাংলাদেশে ৭ দিনে ডেলিভারি; প্রয়োজনে কুরিয়ারে বিশ্বজুড়ে।") + '</li>' +
      '<li>' + L("On booking, our technician visits and takes the final measurement at your window or door.","বুকিংয়ে আমাদের টেকনিশিয়ান এসে আপনার জানালা বা দরজার চূড়ান্ত মাপ নেন।") + '</li>' +
      '<li>' + L("Pick up from the store, or we deliver and install after full payment. Conveyance, delivery and fitting charges depend on location and quantity.","শোরুম থেকে নিয়ে যান, কিংবা পুরো পেমেন্টের পর আমরা ডেলিভারি ও ইনস্টল করি। যাতায়াত, ডেলিভারি ও ফিটিং চার্জ এলাকা ও পরিমাণ অনুযায়ী।") + '</li>' +
      '<li>' + L("Accessories are installed if needed.","প্রয়োজনে আনুষঙ্গিকও লাগানো হয়।") + '</li></ul>'},
    care:{title:L("Wash, Repair & Care","ধোয়া, মেরামত ও যত্ন"), body:
      '<p>' + L("We look after what we made, for years after fitting. Wash & repair is available from the showroom (charge applicable), call or WhatsApp ","আমরা যা বানিয়েছি তার যত্ন নিই, ফিটিংয়ের বছর পরেও। শোরুম থেকে ধোয়া ও মেরামত পাওয়া যায় (চার্জ প্রযোজ্য), কল বা হোয়াটসঅ্যাপ করুন ") + HELPLINE + '.</p>' +
      '<p>' + L("Guarantee terms differ by fabric and fitting, so please confirm the guarantee for your piece with the showroom before ordering, it will be stated plainly on your order.","গ্যারান্টির শর্ত ফেব্রিক ও ফিটিং অনুযায়ী আলাদা হয়, তাই অর্ডারের আগে আপনার পিসের গ্যারান্টি শোরুম থেকে নিশ্চিত করে নিন, অর্ডারে তা স্পষ্টভাবে লেখা থাকবে।") + '</p>'},
    ordering:{title:L("How Ordering Works","অর্ডার যেভাবে হয়"), body:
      '<ol>' +
      '<li>' + L("Choose the fabric, in store, at home with our samples, or here on the website.","ফেব্রিক বাছুন, শোরুমে, বাসায় আমাদের স্যাম্পল দেখে, কিংবা এখানে ওয়েবসাইটে।") + '</li>' +
      '<li>' + L("Rate by measurement: 1 yard of fabric per foot of window width. A 5 ft \u00d7 7 ft window takes 5 yards, 2 curtains, 8 folds each.","মাপ অনুযায়ী রেট: জানালার প্রস্থের প্রতি ফুটে ১ গজ কাপড়। ৫ ফুট \u00d7 ৭ ফুট জানালায় ৫ গজ, ২টি পর্দা, প্রতিটিতে ৮ ভাঁজ।") + '</li>' +
      '<li>' + L("50% advance confirms the order.","৫০% অগ্রিমে অর্ডার নিশ্চিত হয়।") + '</li>' +
      '<li>' + L("Our technician takes the final measurement; the final bill is calculated from it.","আমাদের টেকনিশিয়ান চূড়ান্ত মাপ নেন; সেই মাপ থেকেই চূড়ান্ত বিল হয়।") + '</li>' +
      '<li>' + L("Delivery & fitting in 7 days, after the remaining payment.","বাকি পেমেন্টের পর ৭ দিনে ডেলিভারি ও ফিটিং।") + '</li></ol>' +
      '<button class="btn" data-act="go" data-view="studio">' + L("Order by Measurement","মাপ অনুযায়ী অর্ডার করুন") + '</button>'},
    coming:{title:L("Coming Soon","শীঘ্রই আসছে"), body:
      '<p>' + L("Gramsico is growing with your home. On the way:","গ্রামসিকো আপনার ঘরের সঙ্গেই বাড়ছে। আসছে:") + '</p>' +
      '<ul>' +
      '<li><b>' + L("Fabric Wholesale","ফেব্রিক পাইকারি") + '</b>, ' + L("curtain and sofa fabrics at wholesale, for shops, tailors and projects.","পর্দা ও সোফার ফেব্রিক পাইকারি দামে, দোকান, দর্জি ও প্রজেক্টের জন্য।") + '</li>' +
      '<li><b>' + L("Furniture","আসবাব") + '</b>, ' + L("sofas and seating dressed in the fabrics you choose here.","এখানে বেছে নেওয়া ফেব্রিকেই সাজানো সোফা ও বসার আসবাব।") + '</li>' +
      '<li><b>' + L("Home Décor","হোম ডেকর") + '</b>, ' + L("cushions and finishing pieces that complete the room.","কুশন আর শেষ ছোঁয়ার জিনিস, যা ঘরটাকে সম্পূর্ণ করে।") + '</li>' +
      '<li><b>' + L("Interior Design Services","ইন্টেরিয়র ডিজাইন সেবা") + '</b>, ' + L("architects and designers on the team, for homes and commercial spaces.","দলে আর্কিটেক্ট ও ডিজাইনার, বাসা ও বাণিজ্যিক জায়গার জন্য।") + '</li></ul>'}
  };
}
function infoModalHtml(){
  if (!state.info) return "";
  var topics = infoTopics();
  var cur = topics[state.info] || topics.terms;
  return '<div class="info-overlay" data-act="info-backdrop" role="presentation">' +
    '<div class="info-panel" role="dialog" aria-modal="true" aria-label="' + esc(cur.title) + '">' +
      '<div class="info-head"><h2>' + esc(cur.title) + '</h2>' +
        '<button class="info-close" data-act="info-close" aria-label="' + L("Close","বন্ধ করুন") + '">\u00d7</button></div>' +
      '<div class="info-tabs">' + Object.keys(topics).map(function(k){
        return '<button data-act="info" data-topic="' + k + '"' +
          (k === state.info ? ' class="on" aria-current="true"' : '') + '>' + esc(topics[k].title) + '</button>';
      }).join("") + '</div>' +
      '<div class="info-body">' + cur.body + '</div>' +
    '</div></div>';
}

/* ---------------- cards ----------------
   ONE card renderer for every product card on the site, homepage
   Best Selling and Discounts, the Discounts page, Collection/Shop,
   search results, AI suggested, Custom Studio Best Selling and the
   product page's "You may also love". Every card therefore carries
   the same colour-select dots: tapping a dot swaps that card's photo
   to the chosen colourway, rings the dot in Gramsico green, names
   the colour beside the dots and carries it into the order page.
   Discount cards pass their % off and gain the badge + old price. */
function dotsHtml(p, sel, act){
  return '<div class="dots" role="group" aria-label="' + L("Colour","রঙ") + '">' +
    p.colours.map(function(col, i){
      return '<button type="button" class="dot' + (i === sel ? " on" : "") +
        '" data-act="' + act + '" data-id="' + p.id + '" data-i="' + i +
        '" style="--dot:' + col.hex + '" aria-pressed="' + (i === sel) +
        '" aria-label="' + esc(T(p)) + ", " + esc(T(col)) +
        '" title="' + esc(T(col)) + '"></button>'; }).join("") +
    '<span class="dot-name" aria-live="polite">' + esc(T(p.colours[sel] || p.colours[0])) + '</span></div>';
}

/* Where the fabric itself sits in each photograph, so the hover
   close-up lands on cloth, weave and pattern, not the room. */
var DETAIL_FOCUS = {
  "assets/bd1db29e2cf6a742.webp":"50% 45%",
  "assets/e0de83150619b9a3.webp":"50% 50%",
  "assets/1ff95c77304791f7.webp":"38% 45%",
  "assets/6df35b13d484e716.webp":"30% 42%",
  "assets/265dd40579064b26.webp":"78% 45%",
  "assets/a741d73087ea033f.webp":"22% 45%",
  "assets/0ef85e72191b162f.webp":"38% 42%",
  "assets/b8a70ad6db484e8c.webp":"38% 45%",
  "assets/2c5bcfbf6208945e.webp":"35% 45%",
  "assets/b040175403acdc55.webp":"35% 50%",
  "assets/91efcf83c67d2e87.webp":"38% 45%",
  "assets/05332273dc0f6f5f.webp":"25% 55%",
  "assets/cb60a5c2092f4601.webp":"48% 68%",
  "assets/1c531883470156a7.webp":"55% 62%",
  "assets/c8fcc506a065e2dd.webp":"55% 55%"
};
function cardHtml(p, off){
  var sel = state.cardColour[p.id] || 0;
  if (sel < 0 || sel >= p.colours.length) sel = 0;
  var c = p.colours[sel];
  var old = off ? Math.round(p.price / (1 - off / 100) / 10) * 10 : 0;
  return '<article class="card" data-card="' + p.id + '"' + (off ? ' data-off="' + off + '"' : '') + '>' +
    '<button class="ph" data-act="product" data-id="' + p.id + '" aria-label="' + esc(T(p)) + '">' +
      (off ? '<span class="off-badge">' + off + '% off</span>' : '') +
      '<img class="ph-main" src="' + c.img + '" alt="' + esc(T(p)) + ", " + esc(T(c)) + '" loading="lazy">' +
      '<img class="ph-detail" src="' + c.img + '" alt="" aria-hidden="true" loading="lazy" style="transform-origin:' +
        (DETAIL_FOCUS[c.img] || "50% 50%") + '"></button>' +
    '<div class="bd"><h3>' + esc(T(p)) + '</h3>' +
      '<div class="price-row"><span class="price">' +
      (off ? '<span class="old">' + taka(old) + '</span>' : '') + taka(p.price) +
      ' <small>' + esc(T(p.unit)) + ' · ' + L("indicative","আনুমানিক") + '</small></span></div>' +
      dotsHtml(p, sel, "card-colour") +
      '<div class="card-actions"><button class="card-view" data-act="product" data-id="' + p.id + '">' +
        L("View","দেখুন") + '</button>' +
      '<button type="button" class="card-order" data-act="order-product" data-id="' + p.id +
        '" data-off="' + (off || 0) + '">' + L("Order Now","এখনই অর্ডার করুন") + '</button></div>' +
    '</div></article>';
}
function cardsHtml(ids){ return ids.map(function(id){ return cardHtml(byId(id)); }).join(""); }

/* ---------------- finder ---------------- */
function finderPick(){
  var f = state.finder;
  if (f.cloth === "blackout") return byId("blackout");
  if (f.cloth === "sheer") return f.light === "bright" ? byId("sheer") : byId("sheerfloral");
  if (f.room === "office") return byId("office");
  if (f.room === "drawing") return byId("gold");
  if (f.room === "bedroom") return f.light === "dark" ? byId("blackout") : byId("c9722");
  return f.light === "bright" ? byId("royal") : byId("teal");
}
var FINDER_OPTS = {
  room:[
    {v:"living",  en:"Living room",  bn:"লিভিং রুম",   img:"assets/6df35b13d484e716.webp",     pos:"center"},
    {v:"drawing", en:"Drawing room", bn:"ড্রয়িং রুম",  img:"assets/265dd40579064b26.webp",     pos:"center"},
    {v:"bedroom", en:"Bedroom",      bn:"বেডরুম",       img:"assets/0ef85e72191b162f.webp", pos:"center"},
    {v:"office",  en:"Office",       bn:"অফিস",         img:"assets/b8a70ad6db484e8c.webp",   pos:"center"}
  ],
  light:[
    {v:"bright", en:"Bright all day", bn:"সারাদিন উজ্জ্বল", img:"assets/2c5bcfbf6208945e.webp", pos:"center 62%"},
    {v:"soft",   en:"Soft and calm",  bn:"নরম ও শান্ত",     img:"assets/2c5bcfbf6208945e.webp", pos:"center 62%"},
    {v:"dark",   en:"Truly dark",     bn:"সত্যিই অন্ধকার",  img:"assets/2c5bcfbf6208945e.webp", pos:"center 62%"}
  ],
  cloth:[
    {v:"heavy",    en:"Heavy curtain", bn:"ভারী পর্দা", img:"assets/a741d73087ea033f.webp",   pos:"center"},
    {v:"sheer",    en:"Sheer",         bn:"শিয়ার",     img:"assets/b040175403acdc55.webp", pos:"18% center"},
    {v:"blackout", en:"Blackout",      bn:"ব্ল্যাকআউট", img:"assets/0ef85e72191b162f.webp",     pos:"center 18%"}
  ]
};
function finderOpt(key, val){
  var list = FINDER_OPTS[key];
  for (var i = 0; i < list.length; i++) if (list[i].v === val) return list[i];
  return list[0];
}
function vRow(key, no, title, cols){
  return '<div class="frow"><div class="frow-head">' +
      '<p class="q"><b>' + no + '</b>' + title + '</p>' +
      '<span class="qsel">' + esc(T(finderOpt(key, state.finder[key]))) + '</span></div>' +
    '<div class="vgrid vg-' + key + ' ' + cols + '">' + FINDER_OPTS[key].map(function(o){
      var on = state.finder[key] === o.v;
      return '<button class="vtile' + (key === "light" ? " tone-" + o.v : "") + (on ? " on" : "") +
        '" data-act="find" data-key="' + key + '" data-val="' + o.v + '" aria-pressed="' + on + '">' +
        '<span class="vimg"><img src="' + o.img + '" alt="" loading="lazy" style="object-position:' + o.pos + '">' +
        '<span class="vcheck" aria-hidden="true">✓</span></span>' +
        '<span class="vlab">' + esc(T(o)) + '</span></button>';
    }).join("") + '</div></div>';
}
function finderBodyHtml(){
  var f = state.finder, pick = finderPick();
  var pickSel = state.cardColour[pick.id] || 0;
  if (pickSel < 0 || pickSel >= pick.colours.length) pickSel = 0;
  var pickCol = pick.colours[pickSel];
  var scene = [T(finderOpt("room", f.room)), T(finderOpt("light", f.light)), T(finderOpt("cloth", f.cloth))].join(" · ");
  return '<div class="finder-grid">' +
    '<div class="fstage light-' + f.light + '" data-card="' + pick.id + '">' +
      '<img src="' + pickCol.img + '" alt="' + esc(T(pick)) + ", " + esc(T(pickCol)) + '">' +
      '<span class="flight" aria-hidden="true"></span>' +
      '<div class="fcap"><p class="scene"><i></i>' + esc(scene) + '</p>' +
        '<p class="name">' + esc(T(pick)) + '</p></div>' +
    '</div>' +
    '<div class="fcontrols">' +
      vRow("room", "01", L("The room","ঘরটি"), "c4") +
      vRow("light", "02", L("The light","আলো"), "c3") +
      vRow("cloth", "03", L("The cloth","কাপড়"), "c3") +
      '<div class="fresult"><span class="rk">' + L("We would start here","আমরা এখান থেকে শুরু করতাম") + '</span>' +
        '<p>' + esc(T(pick.desc)) + '</p>' + priceHtml(pick) +
        '<div data-card="' + pick.id + '">' + dotsHtml(pick, pickSel, "card-colour") + '</div>' +
        '<div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:22px">' +
          '<button class="btn" data-act="product" data-id="' + pick.id + '">' + L("View Piece","দেখুন") + '</button>' +
          (pick.fabric ? '<button class="btn ghost" data-act="studio-with" data-id="' + pick.id + '">' +
            L("Make it to my measurement","আমার মাপে বানান") + '</button>' : '') +
        '</div></div>' +
    '</div></div>';
}

/* Curtain Finder page, kept off the homepage, reached from the menu/footer */
function finderHtml(){
  return '<section class="finder-sec"><div class="wrap">' +
    '<div class="sec-head"><p class="crumbs"><button data-act="go" data-view="home">' +
      L("Home","হোম") + '</button> · ' + L("Curtain Finder","পর্দা খোঁজার সহায়ক") + '</p>' +
      '<h2>' + L("Curtain Finder","পর্দা খোঁজার সহায়ক") + '</h2>' +
      '<p>' + L("Touch a room, the light you live in, and the cloth. The picture changes with you, so the curtain is seen before it is chosen.",
                "একটি ঘর, আপনার আলো আর কাপড়ে ছোঁয়া দিন। ছবিটা আপনার সঙ্গেই বদলে যাবে, যাতে বেছে নেওয়ার আগেই পর্দাটা দেখা হয়ে যায়।") + '</p></div>' +
    '<div id="finderBody">' + finderBodyHtml() + '</div>' +
  '</div></section>' +
  membershipHtml() +
  mainReviewsHtml(false, false);
}

/* ---------------- home ---------------- */
var CAT_ORDER = ["curtains","sheer","blinds","sofa","rugs","accessories","foam","bedding","net"];
var CLIENTS = "Asian University for Women · Dhaka Boat Club · Chittagong Boat Club · Forex Group · Sanmar · " +
  "Ocean Paradise Hotel, Cox's Bazar · Dot Dimension · Hotel Royal Enclaf, Cox's Bazar · Hotel Agrabad, Chattogram · " +
  "Rangamati DC Office · Padma Bridge Project · BLS International · IDB (Interior Designers Bangladesh) · Chittagong Marine Academy";


/* ---- Custom Studio teaser (home): an animated invitation.
   No fabric, measurement or estimate controls here, the curtain
   opens and closes over changing fabrics to draw the visitor
   into the studio, where the whole experience lives. ---- */
function teaserHtml(){
  return '<section class="editorial" id="customTeaser"><div class="ed-grid">' +
    '<div class="ed-ph"><button type="button" class="teaser-stage" data-act="go" data-view="studio" aria-label="' +
      L("Open the Custom Studio","কাস্টম স্টুডিও খুলুন") + '">' +
      '<span class="ts-scene" aria-hidden="true">' +
        '<span class="ts-window"><span class="ts-sheer"></span></span>' +
        '<span class="ts-light"></span>' +
        '<span class="ts-panel left"></span><span class="ts-panel right"></span>' +
        '<span class="ts-rod"></span>' +
        '<span class="ts-measure"><b>5 ft</b><i>7 ft</i></span>' +
        '<span class="ts-fabric"><small>' + L("Now showing","এখন দেখছেন") + '</small>' +
          '<span class="ts-names">' +
            '<span class="n1">' + L("Deep Teal","ডিপ টিল") + '</span>' +
            '<span class="n2">' + L("Satin Gold","সাটিন গোল্ড") + '</span>' +
            '<span class="n3">' + L("Sage Green","সেজ সবুজ") + '</span>' +
          '</span></span>' +
        '<span class="teaser-live"><i></i>' +
          L("See your curtain come alive","আপনার পর্দাকে জীবন্ত দেখুন") + '</span>' +
      '</span>' +
    '</button></div>' +
    '<div class="ed-panel"><div class="ed-copy">' +
      '<p class="gm-label">' + L("Custom Studio","কাস্টম স্টুডিও") + '</p>' +
      '<h2>' + L("Your window. Your fabric. Your measurement.","আপনার জানালা। আপনার ফেব্রিক। আপনার মাপ।") + '</h2>' +
      '<p>' + L("Step inside and watch your own curtain take shape, choose the fabric and colour, give your measurement, open and close it on the window, and see it made exactly for your room. It takes a minute, and it is the best part of choosing.",
                "ভেতরে এসে নিজের পর্দাটাকে তৈরি হতে দেখুন, ফেব্রিক আর রঙ বাছুন, নিজের মাপ দিন, জানালায় খুলুন আর বন্ধ করুন, আর দেখুন ঠিক আপনার ঘরের জন্যই তৈরি হচ্ছে। এক মিনিট লাগবে, আর বেছে নেওয়ার সবচেয়ে মজার অংশটাই এটা।") + '</p>' +
      '<div class="teaser-steps" aria-hidden="true">' +
        '<span><b>1</b>' + L("Fabric & colour","ফেব্রিক ও রঙ") + '</span>' +
        '<span><b>2</b>' + L("Measurement","আপনার মাপ") + '</span>' +
        '<span><b>3</b>' + L("Open, close, order","খুলুন, বন্ধ করুন, অর্ডার করুন") + '</span>' +
      '</div>' +
      '<button type="button" class="studio-btn" data-act="go" data-view="studio">' +
        '<span>' + L("Start in the Custom Studio","কাস্টম স্টুডিওতে শুরু করুন") + '</span>' +
        '</button>' +
      '<p class="teaser-note">' + L("Made to your measurement, delivered and fitted in 7 days, anywhere in Bangladesh.",
                                    "আপনার মাপে তৈরি, সারা বাংলাদেশে ৭ দিনে ডেলিভারি ও ফিটিং।") + '</p>' +
    '</div></div></div></section>';
}

/* ---- AI chat card, shared by home section and the assistant page:
   one conversation, one context, wherever it is opened ---- */
function aiCardHtml(){
  var chatting = state.ai.some(function(m){ return m.who === "me"; });
  return '<div class="ai-card' + (chatting ? " chatting" : "") + '">' +
      '<div class="ai-head"><span class="ai-ava" aria-hidden="true">G</span>' +
        '<span class="ai-who"><b>' + L("Gramsico Assistant","গ্রামসিকো সহকারী") + '</b>' +
        '<span>' + L("Showroom team · Bangla & English","শোরুম টিম · বাংলা ও ইংরেজি") + '</span></span>' +
        '<span class="ai-lang" role="group" aria-label="Chat language">' +
          '<button data-act="ai-lang" data-lang="bn" class="' + (aiLangEff() === "bn" ? "on" : "") + '">বাংলা</button>' +
          '<button data-act="ai-lang" data-lang="en" class="' + (aiLangEff() === "en" ? "on" : "") + '">EN</button>' +
        '</span></div>' +
      '<div class="ai-log" id="aiLog" aria-live="polite">' + aiLogHtml() + '</div>' +
      '<div class="ai-chips">' + aiChips().map(function(c){
        return '<button data-act="ai-chip" data-q="' + esc(c) + '">' + esc(c) + '</button>';
      }).join("") + '</div>' +
      '<form class="ai-form" id="aiForm">' +
        '<input id="aiInput" type="text" autocomplete="off" dir="auto" placeholder="' +
          (aiLangEff() === "bn" ? "বাংলায় লিখুন, পর্দা, দাম, ডেলিভারি…" : "Ask in Bangla or English, curtains, price, delivery…") + '" aria-label="' +
          L("Your question","আপনার প্রশ্ন") + '">' +
        '<button class="btn" type="submit">' + (aiLangEff() === "bn" ? "পাঠান" : "Send") + '</button>' +
      '</form>' +
    '</div>';
}
function assistantHtml(){
  var topics = aiLangEff() === "bn" ? [
    ["মাপ ও বাজেট","আমার জানালা ৫ ফুট চওড়া, ৭ ফুট উঁচু। একটু সস্তা পর্দা চাই, কোনটা ভালো হবে আর কত গজ লাগবে?"],
    ["বেডরুম","বেডরুমে সকালে আলো আসে, ঘুম ভেঙে যায়। কোন পর্দা নিলে ঘর অন্ধকার থাকবে?"],
    ["ড্রয়িং রুম","ড্রয়িং রুমের জন্য রাজকীয় লুকের পর্দা চাই। কোনটা সাজেস্ট করবেন, দাম কেমন?"],
    ["অর্ডার ও ডেলিভারি","অর্ডার করলে কতদিনে ডেলিভারি পাব, আর অগ্রিম কত দিতে হয়?"],
    ["শোরুম","আমার বাসা মিরপুরে। কাছের শোরুম কোথায়, কখন খোলা থাকে?"],
    ["সোফার ফেব্রিক","সোফার কাপড় বদলাতে চাই। কী কী ফেব্রিক আছে, গজ কত করে?"]
  ] : [
    ["Measurement & budget","My window is 5 feet wide and 7 feet high. I want a cheaper curtain, which one is good for me, and how many yards will I need?"],
    ["Bedroom","Morning light wakes me in the bedroom. Which curtain will keep the room truly dark?"],
    ["Drawing room","I want a royal look for the drawing room. What would you suggest, and what does it cost?"],
    ["Order & delivery","If I order, how many days for delivery, and how much advance do I pay?"],
    ["Showroom","I live in Mirpur. Where is the nearest showroom, and when is it open?"],
    ["Sofa fabric","I want to change my sofa fabric. What fabrics do you have, and what is the price per yard?"]
  ];
  return '<div class="pagehead"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("AI Assistant","AI সহকারী") + '</p>' +
      '<h1>' + L("AI Assistant","AI সহকারী") + '</h1>' +
      '<p>' + L("Talk it through properly, in your own words, Bangla, Roman Bangla or English, typos and all. Give a room and a measurement and you will get a specific answer: fabric, yards, panels, folds and an indicative cost.",
                "নিজের ভাষায় ভালো করে কথা বলুন, বাংলা, রোমান বাংলা বা ইংরেজি, ভুল বানানসহই। ঘর আর মাপ দিলে specific উত্তর পাবেন: ফেব্রিক, গজ, প্যানেল, ভাঁজ আর আনুমানিক খরচ।") + '</p>' +
    '</div></div>' +
    '<section class="ai-page" style="padding-top:44px"><div class="wrap"><div class="ai-page-grid">' +
      '<div><h2 style="font-size:clamp(26px,3vw,36px)">' +
        L("Start with a real question","আসল প্রশ্ন দিয়েই শুরু করুন") + '</h2>' +
        '<p class="lead">' + L("Tap one, or type your own in the chat. The conversation continues from wherever you left it on the home page.",
                              "একটিতে চাপ দিন, কিংবা chat-এ নিজের প্রশ্ন লিখুন। হোম পেজে যেখানে ছেড়েছিলেন, কথোপকথন সেখান থেকেই চলবে।") + '</p>' +
        '<div class="ai-topics">' + topics.map(function(t){
          return '<button data-act="ai-topic" data-q="' + esc(t[1]) + '"><b>' + esc(t[0]) + '</b>' + esc(t[1]) + '</button>';
        }).join("") + '</div>' +
        '<div class="ai-human-card"><p>' +
          L("Prefer a person? Helpline & WhatsApp ","মানুষের সঙ্গে কথা বলতে চান? হেল্পলাইন ও হোয়াটসঅ্যাপ ") + HELPLINE +
          L(", the showroom team confirms fabric, final bill and fitting by phone.",
            ", শোরুম টিম ফোনে ফেব্রিক, চূড়ান্ত বিল আর ফিটিং নিশ্চিত করবেন।") + '</p>' +
          '<a class="btn ghost" href="' + WA + '" target="_blank" rel="noopener">WhatsApp · ' + HELPLINE + '</a></div>' +
      '</div>' +
      aiCardHtml() +
    '</div></div></section>' +
    '<section class="suggest-sec surface"><div class="wrap">' +
      '<div class="gm-head"><h2>' + L("Suggested for you","আপনার জন্য সাজেশন") + '</h2>' +
        '<p>' + L("Pieces customers ask the assistant about most, view one, or order it here in a minute.",
                  "যে পিসগুলো নিয়ে কাস্টমাররা সহকারীকে সবচেয়ে বেশি জিজ্ঞাসা করেন, দেখুন, কিংবা এখানেই এক মিনিটে অর্ডার করুন।") + '</p></div>' +
      '<div class="grid">' + ["feathernew","blackout","sheer","carpet"].map(function(id){
        return cardHtml(byId(id)); }).join("") + '</div>' +
    '</div></section>' +
    membershipHtml() +
    mainReviewsHtml(false, false);
}


/* ---------------- book everything + discounts + B2B ---------------- */
var BOOK_CARDS = [
 {type:"consult", img:"assets/47485866bbefaac9.webp", pos:"68% 50%", pagePos:"58% 42%",
  en:"Book a Free Consultation", bn:"ফ্রি পরামর্শ বুক করুন",
  den:"Residential or commercial, a few easy questions, then straight to WhatsApp.",
  dbn:"আবাসিক বা বাণিজ্যিক, কয়েকটা সহজ প্রশ্ন, তারপর সরাসরি হোয়াটসঅ্যাপে।"},
 {type:"tech", img:"assets/215bbdad613d9f29.webp", pos:"44% 50%", pagePos:"40% 50%",
  en:"Book a Technician", bn:"টেকনিশিয়ান বুক করুন",
  den:"Measurement, fitting, repair or wash & care, tell us what you need.",
  dbn:"মাপ, ফিটিং, মেরামত বা ধোয়া ও যত্ন, আপনার দরকারটা বলুন।"},
 {type:"sample", img:"assets/11efdd81316d5b5c.webp", pos:"32% 50%", pagePos:"40% 48%",
  en:"Book for Sample", bn:"স্যাম্পলের জন্য বুক করুন",
  den:"See fabrics at home first. Choose with the cloth in your own light.",
  dbn:"আগে বাসায় ফেব্রিক দেখুন। নিজের আলোয় কাপড় দেখে বেছে নিন।"},
 {type:"b2b", img:"assets/7bb05ed628819566.webp", pos:"14% 50%", pagePos:"38% 46%",
  en:"B2B Partner Join", bn:"B2B পার্টনার জয়েন",
  den:"Architects and Interior Designers: join and get partner discount on Gramsico items.",
  dbn:"আর্কিটেক্ট ও ইন্টেরিয়র ডিজাইনার: জয়েন করে গ্রামসিকোর পণ্যে পার্টনার ছাড় নিন।"}
];

var REVIEWS_DATA = [
    {room:{en:"Living Room · Sheer + Heavy", bn:"লিভিং রুম · শিয়ার + হেভি"},
     text:{en:"She bought sheer and heavy curtains for her living room, and posted that the new curtains completely changed the look of the windows.",
           bn:"লিভিং রুমের জন্য শিয়ার আর হেভি পর্দা কিনে পোস্ট করেছেন, নতুন পর্দা জানালার লুকটাই একদম বদলে দিয়েছে।"},
     who:"Mst Nur Jahan", when:{en:"Facebook post · 30 November 2026", bn:"ফেসবুক পোস্ট · ৩০ নভেম্বর ২০২৬"}},
    {room:{en:"Drawing Room · Royal Look", bn:"ড্রয়িং রুম · রাজকীয় লুক"},
     text:{en:"He was looking for a royal look for the drawing room, and found the design he wanted at Gramsico.",
           bn:"ড্রয়িং রুমের জন্য রাজকীয় লুকের পর্দা খুঁজছিলেন, পছন্দের নকশাটা পেলেন গ্রামসিকোতে।"},
     who:"Jihad Sekh", when:{en:"Facebook post · 1 December 2026", bn:"ফেসবুক পোস্ট · ১ ডিসেম্বর ২০২৬"}},
    {room:{en:"Home Curtains · Fabric & Design", bn:"বাসার পর্দা · ফেব্রিক ও নকশা"},
     text:{en:"He bought curtains for his home and posted that both the fabric quality and the design were very good, and the shopping experience pleasant.",
           bn:"বাসার জন্য পর্দা কিনে পোস্ট করেছেন, ফেব্রিকের মান আর নকশা দুটোই খুব ভালো লেগেছে, কেনাকাটার অভিজ্ঞতাও ছিল আনন্দের।"},
     who:"Saimun Hasan Sami", when:{en:"Facebook post · 1 December 2026", bn:"ফেসবুক পোস্ট · ১ ডিসেম্বর ২০২৬"}},
    {room:{en:"Home Curtains · After Installation", bn:"বাসার পর্দা · লাগানোর পর"},
     text:{en:"After searching a long time for curtains she liked, she found her design at Gramsico, and posted that they look very nice once installed at home.",
           bn:"অনেকদিন ধরে পছন্দের পর্দা খুঁজছিলেন, নকশাটা পেলেন গ্রামসিকোতে, বাসায় লাগানোর পর খুব সুন্দর লাগছে বলে পোস্ট করেছেন।"},
     who:"Saida Islam Setu", when:{en:"Facebook post · 1 December 2026", bn:"ফেসবুক পোস্ট · ১ ডিসেম্বর ২০২৬"}},
    {room:{en:"Curtains · Finishing & Design", bn:"পর্দা · ফিনিশিং ও নকশা"},
     text:{en:"He posted that he genuinely liked the curtains after buying them from Gramsico, the fabric finishing is beautiful, and the designs quite tasteful and refined.",
           bn:"গ্রামসিকো থেকে পর্দা নেওয়ার পর সত্যিই ভালো লেগেছে বলে পোস্ট করেছেন, ফেব্রিকের ফিনিশিং সুন্দর, নকশাগুলো বেশ রুচিশীল।"},
     who:"Nahid Hasan", when:{en:"Facebook post · 1 December 2026", bn:"ফেসবুক পোস্ট · ১ ডিসেম্বর ২০২৬"}},
    {room:{en:"Home Curtains · Material & Design", bn:"বাসার পর্দা · উপাদান ও নকশা"},
     text:{en:"He bought curtains from Gramsico Furnishing BD and posted that he was satisfied with both the material quality and the design.",
           bn:"গ্রামসিকো ফার্নিশিং বিডি থেকে পর্দা নিয়ে পোস্ট করেছেন, উপাদানের মান আর নকশা, দুটোতেই তিনি সন্তুষ্ট।"},
     who:"Rakibul Islam Likhon", when:{en:"Facebook post · 1 December 2026", bn:"ফেসবুক পোস্ট · ১ ডিসেম্বর ২০২৬"}},
    {room:{en:"Home Curtains · Fabric & Design", bn:"বাসার পর্দা · ফেব্রিক ও নকশা"},
     text:{en:"She bought curtains for her home from Gramsico Furnishing BD, and posted that both the fabric quality and the design were very good.",
           bn:"গ্রামসিকো ফার্নিশিং বিডি থেকে বাসার জন্য পর্দা নিয়ে পোস্ট করেছেন, ফেব্রিকের মান আর নকশা দুটোই খুব ভালো লেগেছে।"},
     who:"Jaima Rohoman", when:{en:"Facebook post · 30 November 2026", bn:"ফেসবুক পোস্ট · ৩০ নভেম্বর ২০২৬"}}
  ];
function bestSellingHtml(surface, extraClass){
  var ids = ["teal","gold","royal","sheer","feathernew","c9722","blackout","carpet",
             "neutralnew","sheerfloral","sofa","rolls","cushion","bed","office","foam"];
  var row1 = ids.slice(0,8), row2 = ids.slice(8);
  return '<section class="best-selling' + (surface ? " surface" : "") +
    (extraClass ? " " + extraClass : "") + '" id="best-selling"><div class="wrap">' +
    '<div class="gm-head"><h2>' + L("Best Selling","সবচেয়ে বেশি বিক্রি") + '</h2>' +
      '<p>' + L("The pieces customers choose most, slide to see more, view one, or order it here in a minute.",
                "যে পিসগুলো কাস্টমাররা সবচেয়ে বেশি বেছে নেন, স্লাইড করে আরও দেখুন, দেখুন, কিংবা এখানেই এক মিনিটে অর্ডার করুন।") + '</p></div>' +
    '<div class="bs-tools">' +
      '<span class="bs-swipe">' + L("Drag or swipe to slide","টেনে বা সোয়াইপ করে স্লাইড করুন") + '</span>' +
    '</div>' +
    '<div class="bs-rows" id="bsRows">' +
      '<div class="bs-row">' + cardsHtml(row1) + '</div>' +
      '<div class="bs-row">' + cardsHtml(row2) + '</div>' +
    '</div>' +
    '</div></section>';
}
function mainReviewsHtml(includeInvite, surface){
  var reviewCards = REVIEWS_DATA.map(function(r){
    return '<article class="review">' +
      '<p class="r-room">' + esc(T(r.room)) + '</p>' +
      '<p class="r-text">' + esc(T(r.text)) + '</p>' +
      '<p class="r-who"><i class="r-ava" aria-hidden="true">' + esc(r.who.charAt(0)) + '</i>' +
      '<span class="r-name">' + esc(r.who) + '<span>' + esc(T(r.when)) + '</span></span></p></article>';
  }).join("");
  return '<section id="reviews" class="main-reviews' + (surface ? " surface" : "") + '"><div class="wrap">' +
    '<div class="reviews-head"><h2>' + L("In their own homes","তাঁদের নিজের ঘরে") + '</h2>' +
      '<p>' + L("A selection of customers who bought from Gramsico and posted about it themselves, on Facebook.",
                "গ্রামসিকো থেকে কিনে নিজেরাই ফেসবুকে পোস্ট করেছেন, এমন কয়েকজন কাস্টমার।") + '</p>' +
      '<a class="reviews-fb" href="' + FB + '" target="_blank" rel="noopener">' +
        L("Read more customer posts on our Facebook page","আমাদের ফেসবুক পেজে আরও কাস্টমার পোস্ট পড়ুন") + '</a>' +
      '</div></div>' +
    '<div class="review-marquee" id="reviewMarquee"><div class="review-track">' +
      '<div class="review-set">' + reviewCards + '</div>' +
      '<div class="review-set" aria-hidden="true">' + reviewCards + '</div>' +
    '</div></div>' +
    '<div class="review-controls"><button class="review-pause" id="reviewPause" type="button" aria-pressed="false">' +
      '<span class="rp-ic" aria-hidden="true">❚❚</span><span class="rp-label">' +
      L("Pause reviews","রিভিউ থামান") + '</span></button></div>' +
    (includeInvite
      ? '<div class="wrap"><div class="review-invite">' +
          '<h3>' + L("Show us your room","আপনার ঘরটা দেখান") + '</h3>' +
          '<p>' + L("Installed a Gramsico curtain? Add a photo of it in your room and send it to us, we feature our favourite homes, with your permission.",
                    "গ্রামসিকোর পর্দা লাগিয়েছেন? আপনার ঘরের ছবি যোগ করে পাঠান, অনুমতি নিয়ে আমাদের পছন্দের ঘরগুলো আমরা তুলে ধরি।") + '</p>' +
          (state.uploadPreview ? '<img class="preview" src="' + state.uploadPreview + '" alt="' +
            L("Your installed curtain","আপনার লাগানো পর্দা") + '">' : '') +
          '<input type="file" id="reviewPhoto" accept="image/*">' +
          '<div class="review-actions">' +
            '<label class="btn ghost" for="reviewPhoto" style="cursor:pointer">' +
              (state.uploadPreview ? L("Choose another photo","অন্য ছবি বাছুন") : L("Add your photo","ছবি যোগ করুন")) + '</label>' +
            '<a class="btn" href="' + WA + '?text=' + encodeURIComponent(L(
              "Assalamu alaikum, I installed a Gramsico curtain and would like to share a photo of my room.",
              "আসসালামু আলাইকুম, আমি গ্রামসিকোর পর্দা লাগিয়েছি, আমার ঘরের ছবি শেয়ার করতে চাই।")) +
              '" target="_blank" rel="noopener">' + L("Send on WhatsApp","হোয়াটসঅ্যাপে পাঠান") + '</a>' +
          '</div></div></div>'
      : '') +
  '</section>';
}
/* Become a member, 10% off. One section, shared by the homepage
   and the foot of the Book page, exactly as it appears at home. */
function membershipHtml(){
  return '<section class="surface" id="membership"><div class="wrap"><div class="member">' +
    '<div class="split member-split">' +
    '<div><p class="big10">10%<small> ' + L("OFF","ছাড়") + '</small></p>' +
      '<h2>' + L("Become a member","মেম্বার হোন") + '</h2>' +
      '<p class="lead">' + L("Register once and take 10% off every order, curtains, fabrics, carpets, everything. Leave your name and mobile; the showroom confirms your membership by phone. Already a member? Just give your mobile number when ordering and the 10% applies.",
                             "একবার রেজিস্টার করুন, প্রতিটি অর্ডারে ১০% ছাড় নিন, পর্দা, ফেব্রিক, কার্পেট, সবকিছুতে। নাম আর মোবাইল দিন; শোরুম ফোনে মেম্বারশিপ নিশ্চিত করবে। ইতিমধ্যে মেম্বার হলে অর্ডারের সময় মোবাইল নম্বরটাই বলুন, ১০% ছাড় প্রযোজ্য হবে।") + '</p></div>' +
    '<div>' +
      '<div class="f2">' +
        '<div class="field"><label class="fl" for="mName">' + L("Your name","আপনার নাম") + '</label>' +
          '<input class="fi" id="mName" type="text" autocomplete="name"></div>' +
        '<div class="field"><label class="fl" for="mPhone">' + L("Mobile","মোবাইল") + '</label>' +
          '<input class="fi" id="mPhone" type="tel" autocomplete="tel" placeholder="01XXXXXXXXX"></div>' +
      '</div>' +
      '<div class="field"><label class="fl" for="mArea">' + L("Your area","আপনার এলাকা") + '</label>' +
        '<input class="fi" id="mArea" type="text" placeholder="' + L("Mirpur, Dhaka","মিরপুর, ঢাকা") + '"></div>' +
      '<button class="btn" data-act="member" style="width:100%">' + L("Register for 10% off","১০% ছাড়ের জন্য রেজিস্টার করুন") + '</button>' +
      '<p class="err" id="memberErr"></p>' +
      '<div id="memberOut">' + (state.member ? briefHtml(state.member, L("Membership request","মেম্বারশিপ অনুরোধ")) : '') + '</div>' +
    '</div></div></div></div></section>';
}
function bookSectionHtml(){
  return '<section id="book"><div class="wrap">' +
    '<div class="gm-head"><h2>' + L("Book Everything","সবকিছু বুক করুন") + '</h2>' +
      '<p>' + L("Consultation, technician, samples or a B2B partnership, answer a few easy questions and send it to us on WhatsApp.",
                "পরামর্শ, টেকনিশিয়ান, স্যাম্পল বা B2B পার্টনারশিপ, কয়েকটা সহজ প্রশ্নের উত্তর দিয়ে হোয়াটসঅ্যাপে পাঠিয়ে দিন।") + '</p></div>' +
    '<div class="book-grid">' + BOOK_CARDS.map(function(c){
      return '<button class="book-card" data-act="book" data-type="' + c.type + '">' +
        '<span class="bc-ph"><img src="' + c.img + '" alt="" loading="lazy" style="object-position:' + c.pos + '"></span>' +
        '<span class="bc-body"><span class="bc-t"><h3>' + esc(T(c)) + '</h3><p>' +
          esc(state.lang === "bn" ? c.dbn : c.den) + '</p></span>' +
        '<span class="bc-ar" aria-hidden="true">→</span></span></button>';
    }).join("") + '</div>' +
    '<div class="sec-more"><button class="textlink" data-act="go" data-view="bookpage">' +
      L("See all booking options","সব বুকিং অপশন দেখুন") + ' →</button></div>' +
    '</div></section>';
}
var DISCOUNTS = [["gold",20],["carpet",15],["cushion",25],["bed",20],
  ["teal",15],["royal",10],["blackout",20],["sheer",15],
  ["sofa",10],["rolls",15],["office",10],["foam",20],
  ["feathernew",10],["neutralnew",15],["sheerfloral",10],["c9722",10]];
function discountHtml(headless){
  var row1 = DISCOUNTS.slice(0,8), row2 = DISCOUNTS.slice(8);
  function dCards(list){ return list.map(function(d){ return cardHtml(byId(d[0]), d[1]); }).join(""); }
  return '<section class="surface' + (headless ? ' discount-page' : '') +
    '" id="discounts"><div class="wrap">' +
    (headless ? '' : '<div class="gm-head"><h2>' + L("Special Prices","স্পেশাল প্রাইস") + '</h2>' +
      '<p class="sp-limited">' + L("For a limited time","সীমিত সময়ের জন্য") + '</p>' +
      '<p>' + L("Selected pieces from our year round and earlier stock, at a lower price while they last, slide to see more. Prices are indicative; the showroom confirms today\u2019s stock and final price.",
                "সারা বছরের ও আগের স্টক থেকে বেছে নেওয়া কিছু পিস, থাকা পর্যন্ত কম দামে, স্লাইড করে আরও দেখুন। দাম আনুমানিক; আজকের স্টক ও চূড়ান্ত দাম শোরুম নিশ্চিত করবে।") + '</p></div>') +
    '<div class="bs-tools">' +
      '<span class="bs-swipe">' + L("Drag or swipe to slide","টেনে বা সোয়াইপ করে স্লাইড করুন") + '</span>' +
    '</div>' +
    '<div class="bs-rows discount-rows">' +
      '<div class="bs-row">' + dCards(row1) + '</div>' +
      '<div class="bs-row">' + dCards(row2) + '</div>' +
    '</div>' +
    (headless ? '' : '<div class="sec-more"><button class="textlink" data-act="go" data-view="discountpage">' +
      L("Open the Special Prices page","স্পেশাল প্রাইস পেজ খুলুন") + '</button></div>') +
    '</div></section>';
}
function b2bHtml(){
  /* Desktop and tablet keep the full copy (.b2b-desk). Phones get
     the simplified partner desk (.b2b-phone): short headline, one
     brief line, the who line, the same photo, three two line
     points and one button. No trusted projects list on phones. */
  return '<section id="b2b" class="b2b-sec"><div class="wrap"><div class="b2b-panel">' +
    '<div class="b2b-top">' +
      '<div class="b2b-copy"><p class="b2b-label b2b-desk"><span></span>' +
          L("Partner Desk · For Business","পার্টনার ডেস্ক · ব্যবসার জন্য") + '</p>' +
        '<p class="b2b-label b2b-phone">' +
          L("Partner desk for business","ব্যবসার জন্য পার্টনার ডেস্ক") + '</p>' +
        '<h2>' + L('<span class="ln b2b-desk">Your projects deserve a <em>partner,</em></span><span class="ln b2b-desk">not just a supplier.</span>' +
                   '<span class="ln b2b-phone">Your projects deserve</span><span class="ln b2b-phone">a partner.</span>',
                   '<span class="ln b2b-desk">আপনার প্রজেক্টের প্রাপ্য একজন <em>পার্টনার,</em></span><span class="ln b2b-desk">শুধু সরবরাহকারী নয়।</span>' +
                   '<span class="ln b2b-phone">আপনার প্রজেক্টের প্রাপ্য</span><span class="ln b2b-phone">একজন পার্টনার।</span>') + '</h2>' +
        '<p class="b2b-lead b2b-desk">' +
          L("Partner pricing, one house for the whole project, and our team measuring and fitting under yours.",
            "পার্টনার দাম, পুরো প্রজেক্টের জন্য একই ঘর, আর আপনার অধীনে আমাদের টিমের মাপ ও ফিটিং।") + '</p>' +
        '<p class="b2b-lead b2b-phone">' +
          L("Partner pricing, and one team for your whole project.",
            "পার্টনার দাম, আর পুরো প্রজেক্টের জন্য একই টিম।") + '</p>' +
        '<p class="b2b-who b2b-desk"><b>' + L("For","যাদের জন্য") + '</b> &nbsp;' +
          L("Architects and Interior Designers, Hotels and Offices",
            "আর্কিটেক্ট ও ইন্টেরিয়র ডিজাইনার, হোটেল ও অফিস") + '</p>' +
        '<p class="b2b-who b2b-phone">' +
          L("For Architects and Interior Designers, Hotels and Offices",
            "আর্কিটেক্ট ও ইন্টেরিয়র ডিজাইনার, হোটেল ও অফিসের জন্য") + '</p>' +
      '</div>' +
      '<div class="b2b-ph"><img src="assets/7bb05ed628819566.webp" style="object-position:38% 40%" alt="' +
        L("A designer and a Gramsico partner planning a project over fabric books and drawings",
          "ফেব্রিক বই ও ড্রয়িং নিয়ে প্রজেক্টের পরিকল্পনা করছেন একজন ডিজাইনার ও গ্রামসিকো পার্টনার") + '" loading="lazy"></div>' +
    '</div>' +
    '<div class="b2b-benefits">' +
      '<div><span class="b2b-no">01</span><h3><span class="b2b-desk">' + L("Partner pricing","পার্টনার দাম") + '</span>' +
        '<span class="b2b-phone">' + L('<span class="ln">Partner</span><span class="ln">pricing</span>',
          '<span class="ln">পার্টনার</span><span class="ln">দাম</span>') + '</span></h3>' +
        '<p><span class="b2b-desk">' + L("Confirmed personally for your business.","আপনার ব্যবসার জন্য ব্যক্তিগতভাবে নিশ্চিত।") + '</span>' +
        '<span class="b2b-phone">' + L('<span class="ln">Trade rates on</span><span class="ln">every order</span>',
          '<span class="ln">প্রতিটি অর্ডারে</span><span class="ln">ট্রেড রেট</span>') + '</span></p></div>' +
      '<div><span class="b2b-no">02</span><h3><span class="b2b-desk">' + L("One house, whole project","একই ঘর, পুরো প্রজেক্ট") + '</span>' +
        '<span class="b2b-phone">' + L('<span class="ln">Full project</span><span class="ln">one team</span>',
          '<span class="ln">পুরো প্রজেক্ট</span><span class="ln">একই টিম</span>') + '</span></h3>' +
        '<p><span class="b2b-desk">' + L("Curtains to bedding, one team.","পর্দা থেকে বেডিং, একই টিম।") + '</span>' +
        '<span class="b2b-phone">' + L('<span class="ln">Curtains to</span><span class="ln">carpets</span>',
          '<span class="ln">পর্দা থেকে</span><span class="ln">কার্পেট</span>') + '</span></p></div>' +
      '<div><span class="b2b-no">03</span><h3><span class="b2b-desk">' + L("Measure & fit","মাপ ও ফিটিং") + '</span>' +
        '<span class="b2b-phone">' + L('<span class="ln">Measure</span><span class="ln">and fit</span>',
          '<span class="ln">মাপ ও</span><span class="ln">ফিটিং</span>') + '</span></h3>' +
        '<p><span class="b2b-desk">' + L("Our technicians, under your project.","আমাদের টেকনিশিয়ান, আপনার প্রজেক্টের অধীনে।") + '</span>' +
        '<span class="b2b-phone">' + L('<span class="ln">We measure,</span><span class="ln">make, install</span>',
          '<span class="ln">আমরা মাপি,</span><span class="ln">বানাই, লাগাই</span>') + '</span></p></div>' +
    '</div>' +
    '<div class="b2b-foot">' +
      '<p class="b2b-trust b2b-desk"><span>' + L("Trusted on projects for","প্রজেক্টে আস্থা রেখেছেন") + '</span>' +
        'Asian University for Women · Dhaka & Chattogram Boat Club · Hotel Agrabad · Ocean Paradise, Cox\u2019s Bazar · Padma Bridge Project · Chattogram Marine Academy</p>' +
      '<div class="b2b-cta"><button class="btn b2b-btn" data-act="book" data-type="b2b">' +
        '<span class="b2b-desk">' + L("Join as a B2B partner","B2B পার্টনার হিসেবে জয়েন করুন") + '</span>' +
        '<span class="b2b-phone">' + L("Become a partner","পার্টনার হোন") + '</span></button></div>' +
    '</div>' +
  '</div></div></section>';
}


/* ---- separate pages: Book, Discounts, About ---- */
function bookPageHtml(){
  var rows = BOOK_CARDS.map(function(c, i){
    var f = BOOK_FLOWS[c.type];
    return '<div class="bookrow' + (i % 2 ? " rev" : "") + '">' +
      '<div class="br-ph"><img src="' + c.img + '" alt="' + esc(T(c)) + '" loading="lazy" style="object-position:' + (c.pagePos || c.pos) + '"></div>' +
      '<div class="br-copy"><span class="br-no">0' + (i + 1) + ' · ' +
        L("Book","বুক করুন") + '</span>' +
        '<h2>' + esc(T(c)) + '</h2>' +
        '<p>' + esc(T(f.sub)) + '</p>' +
        '<ol class="br-qs">' + f.qs.map(function(qq, n){
          return '<li><b>Q' + (n + 1) + '</b><span>' + esc(T(qq)) + '</span></li>';
        }).join("") + '</ol>' +
        '<button class="btn" data-act="book" data-type="' + c.type + '">' +
          esc(T(c)) + ' →</button>' +
      '</div></div>';
  }).join("");
  return '<div class="pagehead"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("Book","বুক করুন") + '</p>' +
      '<h1>' + L("Book Everything","সবকিছু বুক করুন") + '</h1>' +
      '<p>' + L("Four ways to start, each with a few easy questions. Answer top to bottom, then send it straight to us on WhatsApp, the showroom confirms the rest by phone.",
                "শুরু করার চারটি উপায়, প্রতিটিতে কয়েকটা সহজ প্রশ্ন। উপর থেকে নিচে উত্তর দিন, তারপর সরাসরি হোয়াটসঅ্যাপে পাঠিয়ে দিন, বাকিটা শোরুম ফোনে নিশ্চিত করবে।") + '</p>' +
      '<div class="bookpage-steps">' +
        '<div><b>' + L("1 · Choose","১ · বাছুন") + '</b><span>' +
          L("Consultation, technician, sample or B2B partnership.","পরামর্শ, টেকনিশিয়ান, স্যাম্পল বা B2B পার্টনারশিপ।") + '</span></div>' +
        '<div><b>' + L("2 · Answer","২ · উত্তর দিন") + '</b><span>' +
          L("A few tap to answer questions, nothing to type until the end.","চাপ দিয়ে উত্তর দেওয়ার কয়েকটা প্রশ্ন, শেষের আগে কিছু লিখতে হয় না।") + '</span></div>' +
        '<div><b>' + L("3 · Send","৩ · পাঠান") + '</b><span>' +
          L("One tap sends it on WhatsApp, prefilled and ready.","এক চাপে হোয়াটসঅ্যাপে পাঠানো হয়, আগে থেকে লেখা ও তৈরি।") + '</span></div>' +
      '</div></div></div>' +
    '<section style="padding-top:8px"><div class="wrap">' + rows + '</div></section>' +
    /* foot of the Book page: Become a member (10% off), then the main
       sliding review section from the homepage, then the footer */
    membershipHtml() +
    mainReviewsHtml(false, false);
}
function discountPageHtml(){
  return '<div class="pagehead"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("Special Prices","স্পেশাল প্রাইস") + '</p>' +
      '<h1>' + L("Special Prices","স্পেশাল প্রাইস") + '</h1>' +
      '<p class="sp-limited">' + L("For a limited time","সীমিত সময়ের জন্য") + '</p>' +
      '<p>' + L("Selected pieces from our year round and earlier stock, at a lower price while they last. Prices are indicative, the showroom confirms today\u2019s stock and final price on WhatsApp.",
                "সারা বছরের ও আগের স্টক থেকে বেছে নেওয়া কিছু পিস, থাকা পর্যন্ত কম দামে। দাম আনুমানিক, আজকের স্টক ও চূড়ান্ত দাম হোয়াটসঅ্যাপে শোরুম নিশ্চিত করবে।") + '</p>' +
    '</div></div>' +
    discountHtml(true) +
    bestSellingHtml(false) +
    membershipHtml() +
    mainReviewsHtml(false, false);
}
/* Showroom cards: ONE shared structure for home and About, so the
   three cards sit on the same top and bottom line everywhere, with
   city, name, note, address, hours and buttons each on their own
   aligned row (see the subgrid rules in the stylesheet). */
function showroomCardsHtml(){
  return '<div class="rooms">' + SHOWROOMS.map(function(r){
    return '<article class="room">' +
      '<div class="room-top"><span class="city">' + esc(T(r.city)) + '</span>' +
        '<span class="room-dot" aria-hidden="true"></span></div>' +
      '<h3>' + esc(T(r)) + '</h3>' +
      '<p class="room-note">' + esc(T(r.note)) + '</p>' +
      '<div class="room-block"><span class="rb-label">' + L("Address","ঠিকানা") + '</span>' +
        '<p class="rb-text">' + esc(T(r.addr)) + '</p></div>' +
      '<div class="room-block room-block-last"><span class="rb-label">' + L("Open","খোলা") + '</span>' +
        '<p class="rb-text hrs">' + esc(T(r.hours)) + '</p></div>' +
      '<div class="room-actions">' +
        '<a class="room-call" href="tel:' + r.tel + '">' + L("Call","কল করুন") + ' · ' + r.telShow + '</a>' +
        '<a class="room-wa" href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '</div></article>';
  }).join("") + '</div>';
}

/* Homepage phones get the approved editorial showroom list
   instead of the cards: label, big heading, three numbered
   rows of plain information, nothing else. The same showroom
   facts as the cards, in the short form of the mockup. */
function showroomsPhoneHtml(){
  var rows = [
    {no:"01", name:L("Mirpur","মিরপুর"),
     addr:L("617 Aziz Point, Begum Rokeya Sarani, West Kazipara",
            "৬১৭ আজিজ পয়েন্ট, বেগম রোকেয়া সরণি, পশ্চিম কাজীপাড়া"),
     tel:SHOWROOMS[0].telShow,
     hrs:L("Mon to Sat, 10AM to 9PM","সোম থেকে শনি, সকাল ১০টা থেকে রাত ৯টা")},
    {no:"02", name:L("Elephant Road","এলিফ্যান্ট রোড"),
     addr:L("235/1 Mohsin Tower, Bata Signal",
            "২৩৫/১ মহসিন টাওয়ার, বাটা সিগন্যাল"),
     tel:SHOWROOMS[1].telShow,
     hrs:L("Every day, 10AM to 9:30PM","প্রতিদিন, সকাল ১০টা থেকে রাত ৯:৩০")},
    {no:"03", name:L("Chattogram","চট্টগ্রাম"),
     addr:L("GEC More, 820/A C.D.A Avenue, O.R. Nizam Road",
            "GEC মোড়, ৮২০/এ সি.ডি.এ অ্যাভিনিউ, ও.আর. নিজাম রোড"),
     tel:SHOWROOMS[2].telShow,
     hrs:L("Sun to Thu and Sat, 10AM to 9PM",
           "রবি থেকে বৃহস্পতি ও শনি, সকাল ১০টা থেকে রাত ৯টা")}
  ];
  return '<div class="sr-phone">' +
    '<p class="sr-label">' + L("Visit us","আমাদের শোরুমে আসুন") + '</p>' +
    '<h2>' + L('<span class="ln">Three</span><span class="ln">showrooms.</span>',
               '<span class="ln">তিনটি</span><span class="ln">শোরুম।</span>') + '</h2>' +
    '<div class="sr-rows">' + rows.map(function(r){
      return '<article class="sr-row"><span class="sr-no">' + r.no + '</span>' +
        '<div><h3>' + esc(r.name) + '</h3>' +
        '<p class="sr-addr">' + esc(r.addr) + '</p>' +
        '<p class="sr-meta"><b>' + r.tel + '</b> <span class="sr-sep">/</span> ' +
          esc(r.hrs) + '</p></div></article>';
    }).join("") + '</div></div>';
}

function aboutPageHtml(){
  return '<div class="about-hero"><div class="ah-grid">' +
      '<div class="ah-copy">' +
        '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
          L("About Gramsico","গ্রামসিকো সম্পর্কে") + '</p>' +
        '<h1>' + L("One family, dressing homes since 2014","একটি পরিবার, ২০১৪ থেকে ঘর সাজাচ্ছে") + '</h1>' +
        '<p>' + L("Gramsico Furnishing is the furnishing arm of the Gramsico group, a one stop interior house for curtains, blinds, sheers, sofa fabrics, rugs, cushions, foam and bedding, for homes, offices, hotels and commercial projects.",
                  "গ্রামসিকো ফার্নিশিং গ্রামসিকো গ্রুপের ফার্নিশিং শাখা, পর্দা, ব্লাইন্ডস, শিয়ার, সোফার ফেব্রিক, রাগ, কুশন, ফোম আর বেডিংয়ের ওয়ান স্টপ ইন্টেরিয়র ঘর, বাসা, অফিস, হোটেল ও বাণিজ্যিক প্রজেক্টের জন্য।") + '</p>' +
        '<p>' + L("42K+ people follow us on Facebook. Come and hold the cloth to the light in Mirpur, Elephant Road or Chattogram.",
                  "ফেসবুকে ৪২ হাজারের বেশি মানুষ আমাদের অনুসরণ করেন। মিরপুর, এলিফ্যান্ট রোড বা চট্টগ্রামে এসে কাপড়টা আলোর দিকে ধরে দেখুন।") + '</p>' +
      '</div>' +
      '<div class="ah-ph"><img src="assets/0001d2fe3b361b37.webp" alt="' +
        L("Curtain library inside a Gramsico Furnishing showroom","গ্রামসিকো ফার্নিশিং শোরুমের পর্দার লাইব্রেরি") + '"></div>' +
    '</div></div>' +
    '<section class="about-stats-sec"><div class="wrap"><div class="about-stats">' +
      '<div><b>1972</b><span>' + L("Roots of the Gramsico group","গ্রামসিকো গ্রুপের শিকড়") + '</span></div>' +
      '<div><b>2014</b><span>' + L("Gramsico Furnishing begins, November 2014","গ্রামসিকো ফার্নিশিংয়ের শুরু, নভেম্বর ২০১৪") + '</span></div>' +
      '<div><b>3</b><span>' + L("Showrooms, Mirpur, Elephant Road, Chattogram","শোরুম, মিরপুর, এলিফ্যান্ট রোড, চট্টগ্রাম") + '</span></div>' +
      '<div><b>42K+</b><span>' + L("Facebook followers","ফেসবুক ফলোয়ার") + '</span></div>' +
    '</div></div></section>' +
    '<section class="surface about-story-sec"><div class="wrap">' +
      '<div class="gm-head"><h2>' + L("Our Story","আমাদের গল্প") + '</h2></div>' +
      '<figure class="about-heritage"><img src="assets/e9a9a9cdbf0e21c3.webp" loading="lazy" alt="' +
        L("A master tailor and the next generation at work among fabric rolls in the Gramsico workshop","গ্রামসিকোর ওয়ার্কশপে ফেব্রিক রোলের মাঝে কাজ করছেন একজন মাস্টার টেইলর ও পরের প্রজন্ম") + '"></figure>' +
      '<div class="timeline">' +
        '<article><p class="yr">1972</p><h3>' + L("The group begins","গ্রুপের শুরু") + '</h3><p>' +
          L("The Gramsico group\u2019s roots go back to 1972, founded by the late Mr. Mohsin. The furnishing house carries that family name into homes today.",
            "গ্রামসিকো গ্রুপের শিকড় ১৯৭২ সাল পর্যন্ত যায়, প্রতিষ্ঠাতা প্রয়াত জনাব মহসিন। ফার্নিশিং ঘরটি আজ সেই পারিবারিক নামটাই ঘরে ঘরে পৌঁছে দেয়।") + '</p></article>' +
        '<article><p class="yr">2014</p><h3>' + L("Furnishing begins","ফার্নিশিংয়ের শুরু") + '</h3><p>' +
          L("In November 2014 Gramsico Furnishing opened in Chattogram and Mirpur, run today by Md. Morsheduzzaman Ruman and Md. Ashaduzzaman Zaman, with architects and designers on the team.",
            "নভেম্বর ২০১৪ সালে চট্টগ্রাম ও মিরপুরে গ্রামসিকো ফার্নিশিং শুরু হয়, আজ পরিচালনায় মো. মোরশেদুজ্জামান রুমান ও মো. আশাদুজ্জামান জামান, দলে আর্কিটেক্ট ও ডিজাইনারসহ।") + '</p></article>' +
        '<article><p class="yr">' + L("Today","আজ") + '</p><h3>' + L("One stop, whole home","ওয়ান স্টপ, পুরো ঘর") + '</h3><p>' +
          L("Three showrooms, home service with samples, technician measurement and fitting, and delivery in 7 days anywhere in Bangladesh, residential and commercial alike.",
            "তিনটি শোরুম, স্যাম্পলসহ হোম সার্ভিস, টেকনিশিয়ানের মাপ ও ফিটিং, আর সারা বাংলাদেশে ৭ দিনে ডেলিভারি, আবাসিক ও বাণিজ্যিক দুটোতেই।") + '</p></article>' +
      '</div></div></section>' +
    '<section class="about-cols-sec"><div class="wrap"><div class="about-cols">' +
      '<div><h2>' + L("What we make","আমরা যা বানাই") + '</h2>' +
        '<p>' + L("Everything is made to your measurement: choose the fabric, our technician measures at your window, and delivery and fitting follow in 7 days. Our standard is simple, 1 yard of fabric per foot of window width, 2 curtains with 8 folds each on a 5 foot window, fully customisable.",
                  "সবকিছু আপনার মাপে তৈরি: ফেব্রিক বাছুন, আমাদের টেকনিশিয়ান আপনার জানালায় মাপ নেবেন, তারপর ৭ দিনে ডেলিভারি ও ফিটিং। আমাদের স্ট্যান্ডার্ড সহজ, জানালার প্রস্থের প্রতি ফুটে ১ গজ কাপড়, ৫ ফুট জানালায় প্রতিটিতে ৮ ভাঁজসহ ২টি পর্দা, পুরোপুরি কাস্টমাইজ করা যায়।") + '</p>' +
        '<div class="about-cats">' + CAT_ORDER.map(function(k){
          return '<button data-act="cat" data-cat="' + k + '">' + esc(T(CATS[k])) + '</button>';
        }).join("") + '</div>' +
        '<div style="margin-top:30px"><button class="btn" data-act="go" data-view="studio">' +
          L("Start in the Custom Studio","কাস্টম স্টুডিওতে শুরু করুন") + '</button></div></div>' +
      '<div><h2>' + L("Quality, service & terms","মান, সেবা ও শর্ত") + '</h2>' +
        '<ul class="ticklist">' +
          '<li><span class="tk">✓</span><span><b>' + L("Imported, QC controlled","আমদানি করা, QC নিয়ন্ত্রিত") + '</b>, ' +
            L("fabrics from China, India, Turkey, Indonesia and Bangladesh; rugs from Turkey, India, China and Iran; 100% checked by our QC manager.",
              "ফেব্রিক চীন, ভারত, তুরস্ক, ইন্দোনেশিয়া ও বাংলাদেশ থেকে; রাগ তুরস্ক, ভারত, চীন ও ইরান থেকে; আমাদের QC ম্যানেজারের ১০০% পরীক্ষা।") + '</span></li>' +
          '<li><span class="tk">✓</span><span><b>' + L("Free consultancy","ফ্রি পরামর্শ") + '</b>, ' +
            L("at the showroom or your home, with samples and catalogues brought to you.",
              "শোরুমে বা আপনার বাসায়, স্যাম্পল ও ক্যাটালগ আপনার কাছে পৌঁছে দেওয়া হয়।") + '</span></li>' +
          '<li><span class="tk">✓</span><span><b>' + L("Wash & repair","ধোয়া ও মেরামত") + '</b>, ' +
            L("we look after what we made, for years after fitting (charge applicable).",
              "আমরা যা বানিয়েছি তার যত্ন নিই, ফিটিংয়ের বছর পরেও (চার্জ প্রযোজ্য)।") + '</span></li>' +
          '<li><span class="tk">✓</span><span><b>' + L("Payment","পেমেন্ট") + '</b>, ' +
            L("50% advance confirms the order, 50% before delivery & installation. bKash, Nagad, NPSB, bank deposit, cash, card and EMI.",
              "৫০% অগ্রিমে অর্ডার নিশ্চিত, ডেলিভারি ও ইনস্টলেশনের আগে ৫০%। বিকাশ, নগদ, NPSB, ব্যাংক ডিপোজিট, নগদ টাকা, কার্ড ও EMI।") + '</span></li>' +
          '<li><span class="tk">✓</span><span><b>' + L("Members & partners","মেম্বার ও পার্টনার") + '</b>, ' +
            L("members take 10% off every order; B2B partners get a discount on Gramsico items, confirmed after joining.",
              "মেম্বাররা প্রতিটি অর্ডারে ১০% ছাড় পান; B2B পার্টনাররা গ্রামসিকোর পণ্যে ছাড় পান, জয়েনের পর নিশ্চিত হয়।") + '</span></li>' +
        '</ul></div>' +
    '</div>' +
    '<div class="clients about-clients"><h3>' + L("Trusted by","আস্থা রেখেছেন") + '</h3><p>' + CLIENTS + '</p></div>' +
    '</div></section>' +
    '<section class="showrooms-sec"><div class="wrap">' +
      '<div class="sec-head"><h2>' + L("Showrooms","শোরুম") + '</h2>' +
        '<p>' + L("Helpline & WhatsApp ","হেল্পলাইন ও হোয়াটসঅ্যাপ ") + HELPLINE +
        ' · ' + EMAIL + '</p></div>' +
      showroomCardsHtml() +
      '<div class="sec-more about-book-row">' +
        '<button class="btn" data-act="book" data-type="consult">' +
          L("Book a Free Consultation","ফ্রি পরামর্শ বুক করুন") + '</button>' +
        '<button class="btn ghost" data-act="go" data-view="bookpage">' +
          L("All booking options","সব বুকিং অপশন") + '</button>' +
      '</div></div></section>' +
    membershipHtml() +
    mainReviewsHtml(false, false);
}

/* booking flows: few easy questions -> WhatsApp, prefilled */
function q(en,bn,opts){ return {en:en,bn:bn,opts:opts}; }
function o(v,en,bn){ return {v:v,en:en,bn:bn}; }
var BOOK_FLOWS = {
 consult:{title:{en:"Book a Free Consultation",bn:"ফ্রি পরামর্শ বুক করুন"},
  sub:{en:"Free, at the showroom, your home, or by phone. A few easy questions, then send on WhatsApp.",
       bn:"ফ্রি, শোরুমে, আপনার বাসায় বা ফোনে। কয়েকটা সহজ প্রশ্ন, তারপর হোয়াটসঅ্যাপে পাঠান।"},
  qs:[
   q("Is it residential or commercial?","আবাসিক নাকি বাণিজ্যিক?",
     [o("res","Residential, my home","আবাসিক, আমার বাসা"),o("com","Commercial, office / hotel / shop","বাণিজ্যিক, অফিস / হোটেল / দোকান")]),
   q("What do you need help with?","কী নিয়ে সাহায্য দরকার?",
     [o("whole","Whole home furnishing","পুরো ঘরের ফার্নিশিং"),o("curtains","Curtains only","শুধু পর্দা"),
      o("sofa","Sofa fabric, rugs & bedding","সোফার ফেব্রিক, রাগ ও বেডিং"),o("unsure","Not sure yet, guide me","এখনো নিশ্চিত নই, গাইড করুন")]),
   q("Do you have your measurements?","আপনার মাপ কি নেওয়া আছে?",
     [o("yes","Yes, I have them","হ্যাঁ, আছে"),o("no","No, not yet","না, এখনো নেই")]),
   q("Where shall we talk?","কোথায় কথা বলব?",
     [o("home","At my home, with samples","আমার বাসায়, স্যাম্পলসহ"),o("showroom","At the showroom","শোরুমে"),
      o("phone","By phone / WhatsApp","ফোনে / হোয়াটসঅ্যাপে")]),
   q("When do you want it done?","কখন শেষ করতে চান?",
     [o("urgent","As soon as possible","যত তাড়াতাড়ি সম্ভব"),o("week","Within a week or two","এক থেকে দুই সপ্তাহের মধ্যে"),
      o("month","Within a month","এক মাসের মধ্যে"),o("planning","Just planning for now","এখন শুধু পরিকল্পনা করছি")])
  ]},
 tech:{title:{en:"Book a Technician",bn:"টেকনিশিয়ান বুক করুন"},
  sub:{en:"Our technician measures, fits and repairs, for curtains and everything around them.",
       bn:"আমাদের টেকনিশিয়ান মাপ নেন, ফিটিং ও মেরামত করেন, পর্দা ও তার আশপাশের সবকিছুতে।"},
  qs:[
   q("What do you need the technician for?","টেকনিশিয়ান কী কাজের জন্য দরকার?",
     [o("measure","Measurement","মাপ নেওয়া"),o("fit","Curtain fitting / installation","পর্দা ফিটিং / ইনস্টলেশন"),
      o("repair","Repair","মেরামত"),o("wash","Wash & care","ধোয়া ও যত্ন"),
      o("hardware","Rod / track fitting","রড / ট্র্যাক ফিটিং")]),
   q("Where is the work?","কাজটা কোথায়?",
     [o("home","My home","আমার বাসা"),o("office","Office","অফিস"),o("hotel","Hotel / commercial","হোটেল / বাণিজ্যিক")]),
   q("How many windows or pieces?","কয়টা জানালা বা পিস?",
     [o("1-2","1 to 2","১ থেকে ২"),o("3-5","3 to 5","৩ থেকে ৫"),o("6+","6 or more","৬ বা তার বেশি")]),
   q("Is a rod or track already fitted?","রড বা ট্র্যাক কি আগেই লাগানো আছে?",
     [o("yes","Yes","হ্যাঁ"),o("no","No","না"),o("unsure","Not sure","নিশ্চিত নই")]),
   q("Which time suits you?","কোন সময়টা আপনার জন্য সুবিধা?",
     [o("morning","Morning","সকাল"),o("afternoon","Afternoon","দুপুর / বিকেল"),o("evening","Evening","সন্ধ্যা")]),
   q("How soon?","কত তাড়াতাড়ি?",
     [o("today","Today if possible","সম্ভব হলে আজই"),o("tomorrow","Tomorrow","আগামীকাল"),o("flex","Flexible","সময় নিয়ে সমস্যা নেই")])
  ]},
 sample:{title:{en:"Book for Sample",bn:"স্যাম্পলের জন্য বুক করুন"},
  sub:{en:"Can\u2019t come to the showroom? See samples at home first, then decide. Sample terms are confirmed by the showroom on WhatsApp.",
       bn:"শোরুমে আসতে পারছেন না? আগে বাসায় স্যাম্পল দেখুন, তারপর সিদ্ধান্ত নিন। স্যাম্পলের শর্ত হোয়াটসঅ্যাপে শোরুম নিশ্চিত করবে।"},
  qs:[
   q("Samples of what?","কীসের স্যাম্পল?",
     [o("curtain","Curtain fabrics","পর্দার ফেব্রিক"),o("sheer","Sheers","শিয়ার"),
      o("sofa","Sofa fabrics","সোফার ফেব্রিক"),o("rug","Rugs","রাগ"),o("mix","A mix of everything","সবকিছুর মিশ্রণ")]),
   q("Which colours do you lean to?","কোন রঙের দিকে ঝোঁক বেশি?",
     [o("light","Light & bright","হালকা ও উজ্জ্বল"),o("neutral","Neutral / beige / grey","নিউট্রাল / বেজ / ধূসর"),
      o("dark","Dark & rich","গাঢ় ও গভীর"),o("unsure","Not sure, show me options","নিশ্চিত নই, অপশন দেখান")]),
   q("For which room?","কোন ঘরের জন্য?",
     [o("living","Living room","লিভিং রুম"),o("bedroom","Bedroom","বেডরুম"),
      o("drawing","Drawing room","ড্রয়িং রুম"),o("whole","Whole home","পুরো বাসা")]),
   q("How will you see them?","কীভাবে দেখবেন?",
     [o("home","Bring samples to my home","বাসায় স্যাম্পল নিয়ে আসুন"),o("pickup","I will pick up from showroom","শোরুম থেকে নিয়ে যাব")]),
   q("When do you plan to decide?","কখন সিদ্ধান্ত নেওয়ার পরিকল্পনা?",
     [o("soon","Within a few days","কয়েক দিনের মধ্যে"),o("week","Within 1 to 2 weeks","১ থেকে ২ সপ্তাহের মধ্যে"),
      o("later","Later, just looking now","পরে, এখন শুধু দেখছি")])
  ]},
 b2b:{title:{en:"B2B Partner Join",bn:"B2B পার্টনার জয়েন"},
  sub:{en:"For Architects and Interior Designers furnishing whole homes and hotels. Your partner discount is confirmed after joining.",
       bn:"আর্কিটেক্ট ও ইন্টেরিয়র ডিজাইনারদের জন্য, পুরো ঘর ও হোটেল সাজাতে। আপনার পার্টনার ছাড় জয়েনের পর নিশ্চিত হবে।"},
  qs:[
   q("Who are you?","আপনি কে?",
     [o("architect","Architect","আর্কিটেক্ট"),o("designer","Interior Designer","ইন্টেরিয়র ডিজাইনার"),
      o("hotel","Hotel","হোটেল"),o("business","Office / other business","অফিস / অন্য ব্যবসা")]),
   q("How much work do you handle?","কতটা কাজ সামলান?",
     [o("single","One home at a time","একবারে একটি বাসা"),o("multi","Several homes","একাধিক বাসা"),
      o("commercial","Ongoing commercial projects","চলমান বাণিজ্যিক প্রজেক্ট")]),
   q("How often will you need furnishing?","কত ঘন ঘন ফার্নিশিং লাগবে?",
     [o("once","One project now","এখন একটি প্রজেক্ট"),o("regular","Regularly, every month","নিয়মিত, প্রতি মাসে"),
      o("sometimes","From time to time","মাঝে মাঝে")]),
   q("What will you take from Gramsico?","গ্রামসিকো থেকে কী নেবেন?",
     [o("curtains","Curtains & fabrics","পর্দা ও ফেব্রিক"),o("whole","Whole home furnishing","পুরো ঘরের ফার্নিশিং"),
      o("rugs","Rugs, foam & bedding","রাগ, ফোম ও বেডিং"),o("all","Everything","সবকিছু")]),
   q("Do you have a trade licence?","আপনার কি ট্রেড লাইসেন্স আছে?",
     [o("yes","Yes","হ্যাঁ"),o("no","No","না"),o("process","In process","প্রক্রিয়াধীন")])
  ]}
};
function bookFlow(){ return BOOK_FLOWS[state.book.type] || BOOK_FLOWS.consult; }
function bookText(){
  var b = state.book, f = bookFlow();
  var lines = [L("Assalamu alaikum, ","আসসালামু আলাইকুম, ") + T(f.title), ""];
  f.qs.forEach(function(qq, i){
    var ans = b.answers[i];
    var opt = qq.opts.filter(function(x){ return x.v === ans; })[0];
    if (opt) lines.push(T(qq) + " " + T(opt));
  });
  lines.push("");
  if (b.name.trim()) lines.push(L("Name","নাম") + ": " + b.name.trim());
  if (b.phone.trim()) lines.push(L("Mobile","মোবাইল") + ": " + b.phone.trim());
  if (b.area.trim()) lines.push(L("Area","এলাকা") + ": " + b.area.trim());
  if (b.note.trim()) lines.push(L("Note","নোট") + ": " + b.note.trim());
  return lines.join("\n");
}
function bookHtml(){
  var b = state.book, f = bookFlow(), total = f.qs.length + 1;
  var step = Math.min(b.step, total - 1);
  var head = '<div class="pagehead"><div class="wrap"><div class="book-wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        '<button data-act="go" data-view="bookpage">' + L("Book","বুক করুন") + '</button> · ' +
        esc(T(f.title)) + '</p>' +
      '<h1>' + esc(T(f.title)) + '</h1><p>' + esc(T(f.sub)) + '</p>' +
      '<div class="book-prog" aria-hidden="true"><i style="width:' +
        Math.round((step + 1) / total * 100) + '%"></i></div>' +
      '<p class="book-step-lab">' + L("Step ","ধাপ ") + (step + 1) + L(" of "," / ") + total + '</p>' +
    '</div></div></div>';
  var body;
  if (step < f.qs.length){
    var qq = f.qs[step];
    body = '<h2 class="book-q">' + esc(T(qq)) + '</h2>' +
      '<div class="book-opts">' + qq.opts.map(function(op){
        var on = b.answers[step] === op.v;
        return '<button class="book-opt' + (on ? " on" : "") + '" data-act="book-opt" data-val="' + op.v +
          '" aria-pressed="' + on + '"><span>' + esc(T(op)) + '</span>' +
          '<span class="bo-ck" aria-hidden="true">✓</span></button>';
      }).join("") + '</div>' +
      '<div class="book-nav">' +
        (step > 0 ? '<button class="btn ghost" data-act="book-back">' + L("Back","পেছনে") + '</button>' : '<span></span>') +
        (b.answers[step] ? '<button class="btn" data-act="book-next">' + L("Next","পরের ধাপ") + '</button>' : '<span></span>') +
      '</div>';
  } else {
    body = '<h2 class="book-q">' + L("Almost done, where do we reach you?","প্রায় শেষ, কোথায় যোগাযোগ করব?") + '</h2>' +
      '<div class="book-sum">' + f.qs.map(function(qq, i){
        var opt = qq.opts.filter(function(x){ return x.v === b.answers[i]; })[0];
        return '<div class="row"><span class="k">' + esc(T(qq)) + '</span>' +
          '<span class="v">' + esc(opt ? T(opt) : L("Not chosen yet","এখনো বাছা হয়নি")) + '</span></div>';
      }).join("") + '</div>' +
      '<div class="f2">' +
        '<div class="field"><label class="fl" for="bkName">' + L("Your name","আপনার নাম") + '</label>' +
          '<input class="fi" id="bkName" data-bfield="name" type="text" autocomplete="name" value="' + esc(b.name) + '"></div>' +
        '<div class="field"><label class="fl" for="bkPhone">' + L("Mobile","মোবাইল") + '</label>' +
          '<input class="fi" id="bkPhone" data-bfield="phone" type="tel" autocomplete="tel" placeholder="01XXXXXXXXX" value="' + esc(b.phone) + '"></div>' +
      '</div>' +
      '<div class="field"><label class="fl" for="bkArea">' + L("Your area","আপনার এলাকা") + '</label>' +
        '<input class="fi" id="bkArea" data-bfield="area" type="text" placeholder="' +
          L("Mirpur, Dhaka","মিরপুর, ঢাকা") + '" value="' + esc(b.area) + '"></div>' +
      '<div class="field"><label class="fl" for="bkNote">' + L("Anything else","আর কিছু") + '</label>' +
        '<textarea class="fi" id="bkNote" data-bfield="note" rows="3">' + esc(b.note) + '</textarea></div>' +
      '<a class="btn" id="bookSend" data-act="book-send" style="width:100%" href="' +
        WA + '?text=' + encodeURIComponent(bookText()) + '" target="_blank" rel="noopener">' +
        L("Send on WhatsApp","হোয়াটসঅ্যাপে পাঠান") + '</a>' +
      '<p class="err" id="bookErr"></p>' +
      '<div class="book-nav"><button class="btn ghost" data-act="book-back">' + L("Back","পেছনে") + '</button>' +
        '<a href="tel:+8801327286076" style="color:var(--color-muted);font-size:14.5px">' +
          L("Prefer to call? ","কল করতে চান? ") + HELPLINE + '</a></div>';
  }
  return head + '<section style="padding-top:36px"><div class="wrap"><div class="book-wrap">' +
    body + '</div></div></section>';
}

function homeHtml(){
  var h = "";
  /* HERO, four premium rooms crossfading slowly behind one
     headline and one action; copy and info card stay still. */
  h += '<div class="hero"><div class="hero-media">' +
      '<img class="hero-img hero-slide s1" src="assets/1efbad90e246b3de.webp" fetchpriority="high" alt="' +
        L("A luxury living room with deep teal floor length curtains, sheer drapes, a cream sofa, cushions and a rug",
          "গভীর টিল রঙের মেঝে পর্যন্ত পর্দা, শিয়ার, ক্রিম সোফা, কুশন আর রাগে সাজানো লাক্সারি লিভিং রুম") + '">' +
      '<img class="hero-img hero-slide s2" src="assets/77bc5fb6b72f41c6.webp" fetchpriority="low" decoding="async" alt="" aria-hidden="true">' +
      '<img class="hero-img hero-slide s3" src="assets/3d1432aa7b90829a.webp" fetchpriority="low" decoding="async" alt="" aria-hidden="true">' +
      '<img class="hero-img hero-slide s4" src="assets/deb9480fbb8ac0f5.webp" fetchpriority="low" decoding="async" alt="" aria-hidden="true">' +
      '<div class="hero-copy">' +
        '<div class="hero-head">' +
          '<p class="hero-since">' + L("Since November 2014","নভেম্বর ২০১৪ থেকে") + '</p>' +
          '<h1><span class="hl">' + L("Better","ভালো") + '</span> ' +
            '<span class="hl">' + L("Living","জীবন") + '</span> ' +
            '<span class="hl">' + L("starts here","এখান থেকেই শুরু") + '</span></h1>' +
        '</div>' +
        '<p class="sub">' + L("Curtains, blinds, sheer and net fabrics, sofa fabrics, rugs and all bedding items",
                              "পর্দা, ব্লাইন্ডস, শিয়ার ও নেট ফেব্রিক, সোফার ফেব্রিক, রাগ আর সব বেডিং আইটেম") + '</p>' +
        '<div class="hero-cta">' +
          '<button class="btn hero-btn" data-act="jump" data-to="shoproom">' +
            L("Shop","শপ") + '</button>' +
          '<button class="hero-book" data-act="book" data-type="consult">' +
            L("Book a Free Consultation","ফ্রি পরামর্শ বুক করুন") + '</button>' +
        '</div></div>' +
      '<aside class="hero-side" aria-label="' + L("Gramsico at a glance","এক নজরে গ্রামসিকো") + '">' +
        '<div class="hs-fb"><b>42K+</b><span>' + L("Facebook followers","ফেসবুক ফলোয়ার") + '</span></div>' +
        '<div class="hs-row"><span><b>7 ' + L("days","দিন") + '</b>' +
          '<span class="hs-lab">' + L("Delivery & fitting","ডেলিভারি ও ফিটিং") + '</span>' +
          '<span class="hs-det">' + L("Anywhere in Bangladesh","সারা বাংলাদেশে") + '</span></span></div>' +
        '<div class="hs-row"><span><b>3</b>' +
          '<span class="hs-lab">' + L("Showrooms","শোরুম") + '</span>' +
          '<span class="hs-det">' + L("Mirpur · Elephant Road · Chattogram","মিরপুর · এলিফ্যান্ট রোড · চট্টগ্রাম") + '</span></span></div>' +
      '</aside>' +
    '</div></div>';

  /* MAIN CATEGORIES, three wide image tiles, label over the cloth */
  var MAIN3 = [
    {cat:"curtains", en:"Curtains", bn:"পর্দা", img:"assets/6df35b13d484e716.webp"},
    {cat:"bedding", en:"Bedding", bn:"বেডিং", img:"assets/c8fcc506a065e2dd.webp"},
    {cat:"accessories", en:"Cushions", bn:"কুশন", img:"assets/1c531883470156a7.webp"}];
  h += '<section class="main-cats"><div class="wrap"><div class="main3-grid">' +
    MAIN3.map(function(c){
      return '<button class="main3-tile" data-act="cat" data-cat="' + c.cat + '" aria-label="' + esc(T(c)) + '">' +
        '<img src="' + c.img + '" alt="' + esc(T(c)) + '" loading="lazy">' +
        '<span class="m3-nm">' + esc(T(c)) + '</span></button>';
    }).join("") + '</div></div></section>';

  /* BEST SELLING, the pieces customers choose most, on the homepage
     too (same cards, same colour dots, as everywhere else) */
  h += bestSellingHtml(false, "home-best");

  /* CUSTOM STUDIO TEASER, try a little here, finish inside */
  h += teaserHtml();

  /* BOOK EVERYTHING, consultation, technician, sample, B2B */
  h += bookSectionHtml();

  /* DISCOUNTS, old / year round stock, indicative */
  h += discountHtml();

  /* SHOP THE WHOLE HOME, every category, one compact grid */
  var CAT_IMG = {curtains:"assets/6df35b13d484e716.webp", sheer:"assets/2c5bcfbf6208945e.webp",
    blinds:"assets/b8a70ad6db484e8c.webp", sofa:"assets/91efcf83c67d2e87.webp",
    rugs:"assets/cb60a5c2092f4601.webp", accessories:"assets/05332273dc0f6f5f.webp",
    foam:"assets/1c531883470156a7.webp", bedding:"assets/c8fcc506a065e2dd.webp",
    net:"assets/b040175403acdc55.webp"};
  h += '<section class="sec-tight" id="shoproom"><div class="wrap">' +
    '<div class="gm-head"><h2>' + L("Shop by the Whole Room","পুরো ঘর অনুযায়ী দেখুন") + '</h2>' +
      '<p>' + L("Curtains, fabrics, furniture fabrics and whole home furnishing, every category, one house.",
      "পর্দা, ফেব্রিক, আসবাবের ফেব্রিক আর পুরো ঘরের ফার্নিশিং, সব ক্যাটাগরি, একই ঘরে।") + '</p></div>' +
    '<div class="shopall-row"><button class="textlink" data-act="cat" data-cat="all">' +
      L("Shop all","সব দেখুন") + '</button></div>' +
    '<div class="cat-grid">' + CAT_ORDER.map(function(k){
      return '<button class="cat-tile" data-act="cat" data-cat="' + k + '" aria-label="' + esc(T(CATS[k])) + '">' +
        '<span class="ct-ph"><img src="' + CAT_IMG[k] + '" alt="' + esc(T(CATS[k])) + '" loading="lazy"></span>' +
        '<span class="ct-nm">' + esc(T(CATS[k])) + '</span></button>';
    }).join("") + '</div>' +
  '</div></section>';

  /* AI ASSISTANT TEASER, an invitation only. The full
     conversation lives on the AI Assistant page; here one
     glimpse of it is enough to make people want to go. */
  h += '<section id="ai" class="ai-teaser-sec"><div class="wrap"><div class="ai-teaser-grid">' +
    '<div class="ai-teaser-copy"><p class="ai-label"><i></i>' +
        L("AI Assistant","AI সহকারী") + '<span></span></p>' +
      '<h2>' + L('<span class="ln">Not sure where to start?</span><span class="ln">Just tell it <em>your room.</em></span>',
                 '<span class="ln">শুরুটা কোথা থেকে?</span><span class="ln">শুধু <em>ঘরটার কথা বলুন।</em></span>') + '</h2>' +
      '<p class="lead">' + L("Say it in Bangla, Roman Bangla or English. Give your room and measurement, get the right fabric, yards, panels and an honest indicative cost.",
                             "বাংলা, রোমান বাংলা বা ইংরেজিতে বলুন। ঘর আর মাপটা দিন, পাবেন ঠিক ফেব্রিক, গজ, প্যানেল আর সৎ আনুমানিক খরচ।") + '</p>' +
      '<div class="ai-teaser-points">' +
        '<div><b>01</b><span>' + L("Your language","আপনার ভাষা") + '</span></div>' +
        '<div><b>02</b><span>' + L("Measurement","আপনার মাপ") + '</span></div>' +
        '<div><b>03</b><span>' + L("Specific answer","নির্দিষ্ট উত্তর") + '</span></div>' +
      '</div>' +
      '<div class="ai-teaser-cta">' +
        '<button type="button" class="btn ai-teaser-btn" data-act="go" data-view="assistant">' +
          L("Talk to the AI Assistant","AI সহকারীর সঙ্গে কথা বলুন") + '</button>' +
        '<p class="ai-teaser-note">' + L("Opens on its own page, take your time there.",
                                          "নিজের পেজে খুলবে, ধীরে সুস্থে কথা বলুন।") + '</p>' +
      '</div>' +
    '</div>' +
    '<div class="ai-stage"><div class="ai-mini" data-act="go" data-view="assistant">' +
        '<div class="ai-mini-head" aria-hidden="true"><span class="ai-ava">G</span><span><b>' +
          L("Gramsico AI Assistant","গ্রামসিকো AI সহকারী") + '</b><small>' +
          L("Bangla & English · Answers instantly","বাংলা ও ইংরেজি · সঙ্গে সঙ্গে উত্তর") + '</small></span>' +
          '<span class="ai-mini-live"><i></i>' + L("Here to help","সাহায্যে আছি") + '</span></div>' +
        '<div class="ai-flow" aria-hidden="true">' +
          '<div class="ai-ex ex1">' +
            '<p class="ai-bubble user ai-q1">' + L("My bedroom window is 5 \u00d7 7 ft. Morning light wakes me, what should I take?",
                                             "আমার বেডরুমের জানালা ৫ \u00d7 ৭ ফুট। সকালে আলোয় ঘুম ভেঙে যায়, কী নেওয়া উচিত?") + '</p>' +
            '<div class="ai-reply"><div class="ai-typing ai-t1"><i></i><i></i><i></i></div>' +
            '<div class="ai-bubble bot ai-b1">' + L("Blackout with a sheer behind it, dark for sleep, soft light by day.",
                                              "পেছনে শিয়ারসহ ব্ল্যাকআউট, ঘুমের জন্য অন্ধকার, দিনে নরম আলো।") +
              '<div class="ai-answer">' +
                '<div><b>' + L("5 yards","৫ গজ") + '</b><span>' + L("Fabric","কাপড়") + '</span></div>' +
                '<div><b>' + L("2 panels","২ প্যানেল") + '</b><span>' + L("For you","আপনার জন্য") + '</span></div>' +
                '<div><b>' + L("Instant","সঙ্গে সঙ্গে") + '</b><span>' + L("Answer","উত্তর") + '</span></div>' +
              '</div></div></div>' +
          '</div>' +
          '<div class="ai-ex ex2">' +
            '<p class="ai-bubble user ai-q2">' + L("And how much will it cost, roughly?",
                                             "আর খরচ কেমন পড়বে, আনুমানিক?") + '</p>' +
            '<div class="ai-reply"><div class="ai-typing ai-t2"><i></i><i></i><i></i></div>' +
            '<div class="ai-bubble bot ai-b2">' + L("About \u09f38,250 for the fabric, indicative, the showroom confirms the final bill from the real measurement.",
                                              "কাপড়ের জন্য আনুমানিক ৮,২৫০ টাকা, আসল মাপ থেকে চূড়ান্ত বিল শোরুম নিশ্চিত করবে।") +
              '<div class="ai-answer">' +
                '<div><b>' + L("\u09f38,250","৮,২৫০ টাকা") + '</b><span>' + L("Fabric, indicative","কাপড়, আনুমানিক") + '</span></div>' +
                '<div><b>' + L("2 panels","২ প্যানেল") + '</b><span>' + L("For you","আপনার জন্য") + '</span></div>' +
                '<div><b>' + L("7 days","৭ দিন") + '</b><span>' + L("Delivery & fitting","ডেলিভারি ও ফিটিং") + '</span></div>' +
              '</div></div></div>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="ai-input" data-act="go" data-view="assistant" aria-label="' +
          L("Ask about your room, open the AI Assistant","আপনার ঘর নিয়ে জিজ্ঞাসা করুন, AI সহকারী খুলুন") +
          '"><span>' + L("Ask about your room\u2026","আপনার ঘর নিয়ে জিজ্ঞাসা করুন\u2026") +
          '</span><i aria-hidden="true">\u2713</i></button>' +
      '</div></div>' +
  '</div></div></section>';

  /* HOW IT WORKS + TERMS, hook questions, professional answers */
  h += '<section id="process"><div class="wrap">' +
    '<div class="sec-head"><h2>' + L("Before you order, know exactly what happens","অর্ডারের আগে জেনে নিন, ঠিক কী কী হবে") + '</h2>' +
      '<p>' + L("No surprises, no guesswork, how fabric, measurement, payment and fitting really work at Gramsico, answered plainly before you spend a taka.",
                "কোনো চমক নয়, আন্দাজও নয়, গ্রামসিকোতে ফেব্রিক, মাপ, পেমেন্ট আর ফিটিং আসলে কীভাবে হয়, এক টাকা খরচের আগেই স্পষ্ট উত্তর।") + '</p></div>' +
    '<div class="steps">' +
      [[L("How do I choose the right fabric for my room?","আমার ঘরের জন্য ঠিক ফেব্রিক কীভাবে বাছব?"),
        L("Start with the light: sheer for daylight with privacy, heavy drape for a rich fall, blackout where the room must stay truly dark. See fabrics in the showroom, at home with our samples, or try them on your window first in the Custom Studio, and if you are torn between two, ask the AI Assistant or book a free consultation.",
          "আলো দিয়ে শুরু করুন: দিনের আলো আর গোপনীয়তার জন্য শিয়ার, সমৃদ্ধ ঝুলের জন্য ভারী পর্দা, আর যেখানে ঘর সত্যিই অন্ধকার থাকতে হবে সেখানে ব্ল্যাকআউট। ফেব্রিক শোরুমে দেখুন, বাসায় আমাদের স্যাম্পল দেখুন, কিংবা আগে কাস্টম স্টুডিওতে নিজের জানালায় চেষ্টা করুন, দুটোর মধ্যে দ্বিধা থাকলে AI সহকারীকে জিজ্ঞাসা করুন বা ফ্রি পরামর্শ বুক করুন।")],
       [L("How much fabric will my window actually need?","আমার জানালায় আসলে কত গজ কাপড় লাগবে?"),
        L("Our standard is simple and generous: 1 yard of fabric for every foot of window width, so the folds fall full instead of flat. A 5 ft × 7 ft window takes 5 yards, made as 2 curtains with 8 folds each, and panels, folds, heading and sheer layer are all customisable to your room.",
          "আমাদের স্ট্যান্ডার্ড সহজ আর উদার: জানালার প্রস্থের প্রতি ফুটে ১ গজ কাপড়, যাতে ভাঁজগুলো চ্যাপ্টা না হয়ে পূর্ণভাবে নামে। ৫ ফুট × ৭ ফুট জানালায় লাগে ৫ গজ, প্রতিটিতে ৮ ভাঁজসহ ২টি পর্দা হিসেবে তৈরি, আর প্যানেল, ভাঁজ, হেডিং ও শিয়ার স্তর সবই আপনার ঘর অনুযায়ী কাস্টমাইজ করা যায়।")],
       [L("How does payment work, and when is my order confirmed?","পেমেন্ট কীভাবে হয়, আর অর্ডার কখন নিশ্চিত হয়?"),
        L("50% advance confirms your order and starts the making; the remaining 50% is payable before delivery and installation. We accept bKash, Nagad, NPSB, bank deposit, cash, card and EMI, and members take 10% off every order, applied when you give your mobile number.",
          "৫০% অগ্রিমে অর্ডার নিশ্চিত হয় আর তৈরি শুরু হয়; বাকি ৫০% ডেলিভারি ও ইনস্টলেশনের আগে দিতে হয়। বিকাশ, নগদ, NPSB, ব্যাংক ডিপোজিট, নগদ টাকা, কার্ড ও EMI গ্রহণ করা হয়, আর মেম্বাররা প্রতিটি অর্ডারে ১০% ছাড় পান, মোবাইল নম্বর দিলেই প্রযোজ্য।")],
       [L("Will someone measure at my home before anything is made?","কিছু তৈরি হওয়ার আগে কি বাসায় এসে মাপ নেওয়া হবে?"),
        L("Yes. On booking, our technician visits and takes the final measurement at your window or door, so nothing is cut from a guess. A close figure from you is enough to start online or in the Custom Studio, the technician\u2019s measurement is the one we make to.",
          "হ্যাঁ। বুকিংয়ে আমাদের টেকনিশিয়ান এসে আপনার জানালা বা দরজার চূড়ান্ত মাপ নেন, তাই আন্দাজে কিছুই কাটা হয় না। অনলাইনে বা কাস্টম স্টুডিওতে শুরু করতে আপনার কাছাকাছি মাপটাই যথেষ্ট, টেকনিশিয়ানের মাপ অনুযায়ীই আমরা তৈরি করি।")],
       [L("How is the final bill calculated? Any surprises?","চূড়ান্ত বিল কীভাবে হিসাব হয়? কোনো চমক আছে কি?"),
        L("The final bill is calculated from the real measurement our technician takes, at the fabric rate you chose. The estimate you see here is indicative, and the exact figure is confirmed with you from that measurement. Hardware such as rods, rings and tiebacks is priced and confirmed in the showroom, so every line is known before delivery.",
          "চূড়ান্ত বিল হয় টেকনিশিয়ানের নেওয়া আসল মাপ থেকে, আপনার বাছাই করা ফেব্রিকের রেটে, এখানে দেখা হিসাবটা আনুমানিক, আর ঠিক অঙ্কটা ওই মাপ থেকে আপনার সঙ্গে নিশ্চিত করা হয়। রড, রিং ও টাইব্যাকের মতো হার্ডওয়্যারের দাম শোরুমে নিশ্চিত হয়, তাই ডেলিভারির আগেই প্রতিটি লাইন জানা থাকে।")],
       [L("When will it be delivered, and fitted?","কখন ডেলিভারি পাব, আর ফিটিং কখন হবে?"),
        L("Delivery and fitting in 7 days, anywhere in Bangladesh, order by phone, WhatsApp, this website or in the showroom. Collect from the store, or we deliver and install after full payment; conveyance, delivery and fitting charges depend on location and quantity and are confirmed with you first. Worldwide delivery by courier is available if needed.",
          "সারা বাংলাদেশে ৭ দিনে ডেলিভারি ও ফিটিং, ফোন, হোয়াটসঅ্যাপ, এই ওয়েবসাইট বা শোরুমে অর্ডার করুন। শোরুম থেকে নিয়ে যান, কিংবা পুরো পেমেন্টের পর আমরা ডেলিভারি ও ইনস্টল করি; যাতায়াত, ডেলিভারি ও ফিটিং চার্জ এলাকা ও পরিমাণ অনুযায়ী, আগে আপনার সঙ্গে নিশ্চিত করা হয়। প্রয়োজনে কুরিয়ারে বিশ্বজুড়ে ডেলিভারিও পাওয়া যায়।")]]
      .map(function(qa, i){
        return '<details class="pstep"' + (i === 0 ? ' open' : '') + '><summary><span class="no">0' + (i + 1) + '</span><h3>' + qa[0] + '</h3></summary><p>' + qa[1] + '</p></details>';
      }).join("") +
    '</div>' +
    '</div></section>';

  /* B2B PARTNERS */
  h += b2bHtml();

  /* SHOWROOMS: cards on desktop and tablet, the approved
     editorial typographic list on phones */
  h += '<section class="showrooms-sec" id="showrooms"><div class="wrap">' +
    '<div class="sr-desk"><div class="sec-head"><h2>' + L("Showrooms","শোরুম") + '</h2>' +
      '<p>' + L("Come and hold the cloth to the light. Helpline & WhatsApp ","আসুন, কাপড়টা আলোর দিকে ধরে দেখুন। হেল্পলাইন ও হোয়াটসঅ্যাপ ") + HELPLINE + '.</p></div>' +
    showroomCardsHtml() + '</div>' +
    showroomsPhoneHtml() +
  '</div></section>';

  /* very bottom of the homepage, like every page: member 10% off,
     then the main sliding reviews, then the footer */
  h += membershipHtml();
  h += mainReviewsHtml(true, false);
  return h;
}

/* ---------------- collection ---------------- */
function filteredProducts(){
  var q = state.query.trim().toLowerCase();
  var list = PRODUCTS.filter(function(p){
    if (state.cat !== "all" && p.cat !== state.cat) return false;
    if (!q) return true;
    var hay = (p.en + " " + p.bn + " " + p.sub.en + " " + p.sub.bn + " " +
      CATS[p.cat].en + " " + CATS[p.cat].bn + " " +
      p.colours.map(function(c){ return c.en + " " + c.bn; }).join(" ")).toLowerCase();
    return q.split(/\s+/).every(function(w){ return hay.indexOf(w) !== -1; });
  });
  if (state.sort === "price-asc") list = list.slice().sort(function(a,b){ return a.price - b.price; });
  if (state.sort === "price-desc") list = list.slice().sort(function(a,b){ return b.price - a.price; });
  if (state.sort === "new") list = list.slice().sort(function(a,b){
    return (b.tag === "new") - (a.tag === "new"); });
  if (state.sort === "best") list = list.slice().sort(function(a,b){
    return (b.tag === "best") - (a.tag === "best"); });
  return list;
}
function collectionGridHtml(){
  var list = filteredProducts();
  if (!list.length) return '<div class="empty"><h3>' + L("Nothing matches that yet","এখনো কিছু মিলছে না") + '</h3>' +
    '<p>' + L("Try another word, or ask us, the showroom holds far more than this page.",
              "অন্য শব্দ চেষ্টা করুন, কিংবা আমাদের জিজ্ঞাসা করুন, শোরুমে এই পেজের চেয়ে অনেক বেশি আছে।") + '</p>' +
    '<div style="margin-top:24px"><button class="btn ghost" data-act="clear-search">' +
      L("Clear search","খোঁজ মুছুন") + '</button></div></div>';
  return '<div class="grid">' + list.map(function(p){ return cardHtml(p); }).join("") + '</div>';
}
function collectionHtml(){
  var title = state.cat === "all" ? L("The Collection","কালেকশন") : T(CATS[state.cat]);
  var count = filteredProducts().length;
  return '<div class="pagehead"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("Collection","কালেকশন") + '</p>' +
      '<h1>' + esc(title) + '</h1>' +
      '<p>' + L("Curtains, blinds, sheer, sofa fabrics, accessories, rugs, foam and bedding. Prices are shown on every piece; members take 10% off. Final rate is confirmed by measurement, exactly as in the showroom.",
                "পর্দা, ব্লাইন্ডস, শিয়ার, সোফার ফেব্রিক, আনুষঙ্গিক, রাগ, ফোম আর বেডিং। প্রতিটি পিসে দাম দেওয়া আছে; মেম্বাররা ১০% ছাড় পান। চূড়ান্ত রেট মাপ অনুযায়ী নিশ্চিত হয়, ঠিক শোরুমের মতোই।") + '</p>' +
    '</div></div>' +
    '<section class="collection-sec"><div class="wrap">' +
      '<div class="toolbar">' +
        '<div class="searchbox">' + SEARCH_SVG +
          '<input id="searchInput" type="search" value="' + esc(state.query) + '" placeholder="' +
            L("Search curtains, teal, blackout, carpet…","খুঁজুন পর্দা, টিল, ব্ল্যাকআউট, কার্পেট…") +
            '" aria-label="' + L("Search products","পণ্য খুঁজুন") + '"></div>' +
        '<div class="pills">' +
          [["all", L("All","সব")]].concat(Object.keys(CATS).map(function(k){ return [k, T(CATS[k])]; }))
          .map(function(o){
            return '<button class="pill' + (state.cat === o[0] ? " on" : "") +
              '" data-act="cat" data-cat="' + o[0] + '">' + esc(o[1]) + '</button>';
          }).join("") +
        '</div>' +
        '<div class="sortrow"><span class="count" id="countLabel">' + count + " " +
            L(count === 1 ? "piece" : "pieces","টি পিস") + '</span>' +
          '<select class="fi" id="sortSel" aria-label="' + L("Sort products","পণ্য সাজান") + '">' +
            [["featured",L("Featured","সাজানো")],["price-asc",L("Price: low to high","দাম: কম থেকে বেশি")],
             ["price-desc",L("Price: high to low","দাম: বেশি থেকে কম")]]
            .map(function(o){
              return '<option value="' + o[0] + '"' + (state.sort === o[0] ? " selected" : "") + '>' +
                esc(o[1]) + '</option>';
            }).join("") +
          '</select></div>' +
      '</div>' +
      '<div id="collectionGrid">' + collectionGridHtml() + '</div>' +
    '</div></section>' +
    membershipHtml() +
    mainReviewsHtml(false, false);
}

/* ---------------- product page: selectable colours, 3 angles ---------------- */
var ANGLES = [
  {en:"Full view", bn:"পুরো ছবি", pos:"center 32%", scale:1},
  {en:"Close detail", bn:"কাছের বিবরণ", pos:"center 68%", scale:1.65},
  {en:"Upper detail", bn:"ওপরের বিবরণ", pos:"center 12%", scale:1.12}
];
function productHtml(){
  var p = byId(state.product);
  var colour = p.colours[state.colour] || p.colours[0];
  var angle = ANGLES[state.angle] || ANGLES[0];
  var more = PRODUCTS.filter(function(x){ return x.id !== p.id && x.cat === p.cat; })
    .concat(PRODUCTS.filter(function(x){ return x.id !== p.id && x.cat !== p.cat; })).slice(0, 8);
  return '<section class="product-sec"><div class="wrap">' +
    '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
      '<button data-act="cat" data-cat="' + p.cat + '">' + esc(T(CATS[p.cat])) + '</button> · ' + esc(T(p)) + '</p>' +
    '<div class="pview"><div class="pgallery">' +
      '<div class="gallery-main" id="galleryMain" data-zoom="' + colour.img + '">' +
        '<img src="' + colour.img + '" alt="' + esc(T(p)) + ", " + esc(T(colour)) + ", " + esc(T(angle)) +
          '" style="object-position:' + angle.pos + ';transform:scale(' + angle.scale + ')">' +
        '<div class="lens" aria-hidden="true"></div>' +
        '<span class="zoom-hint">' + L("Move to zoom · 2×","ঘুরিয়ে দেখুন · ২ গুণ জুম") + '</span>' +
      '</div>' +
      '<div class="thumbs">' + ANGLES.map(function(a, i){
        return '<button class="thumb' + (i === state.angle ? " on" : "") + '" data-act="angle" data-i="' + i +
          '" aria-pressed="' + (i === state.angle) + '" aria-label="' + esc(T(a)) + '">' +
          '<span class="thumb-ph"><img src="' + colour.img + '" alt="' + esc(T(p)) + ", " + esc(T(a)) +
            '" loading="lazy" style="object-position:' + a.pos +
            ';transform:scale(' + a.scale + ')"></span></button>';
      }).join("") + '</div>' +
    '</div>' +
    '<div class="pinfo">' +
      '<p class="pf-ref">' + esc(T(CATS[p.cat])) +
        ' · ' + L("Gramsico Furnishing · Ref. ","গ্রামসিকো ফার্নিশিং · রেফ. ") + p.id.toUpperCase() + '</p>' +
      '<h1>' + esc(T(p)) + '</h1>' +
      '<p class="desc">' + esc(T(p.desc)) + '</p>' +
      '<div class="pmeta">' +
        '<div><span class="k">' + L("Price","দাম") + '</span><span class="v">' + taka(p.price) + " " +
          esc(T(p.unit)) + " · " + L("members","মেম্বার") + " " + taka(p.price * 0.9) + '</span></div>' +
        '<div><span class="k">' + L("Making","তৈরি") + '</span><span class="v">' +
          L("Cut & stitched to your window or door","আপনার জানালা বা দরজার মাপে কেটে সেলাই") + '</span></div>' +
        '<div><span class="k">' + L("Delivery","ডেলিভারি") + '</span><span class="v">' +
          L("7 days, anywhere in Bangladesh","৭ দিন, সারা বাংলাদেশে") + '</span></div>' +
        '<div><span class="k">' + L("Aftercare","যত্ন ও সেবা") + '</span><span class="v">' +
          L("Wash & repair available · guarantee confirmed before order",
            "ধোয়া ও মেরামত পাওয়া যায় · অর্ডারের আগে গ্যারান্টি নিশ্চিত হয়") + '</span></div>' +
      '</div>' +
      (p.colours.length > 1
        ? '<p class="opt-label">' + L("Colour","রঙ") + '<span>' + esc(T(colour)) + '</span></p>' +
          '<div class="pcolours" role="group" aria-label="' + L("Colour","রঙ") + '">' + p.colours.map(function(c, i){
            return '<button class="pcolour' + (i === state.colour ? " on" : "") + '" data-act="colour" data-i="' + i +
              '" style="background:' + c.hex + '" aria-pressed="' + (i === state.colour) +
              '" aria-label="' + esc(T(c)) + '" title="' + esc(T(c)) + '"></button>';
          }).join("") + '</div>'
        : '') +
      '<div class="p-price">' + priceHtml(p) + '</div>' +
      '<div class="pcta">' +
        '<button type="button" class="btn ghost" data-act="cart-product" data-id="' + p.id + '">' +
          L("Add to Cart","কার্টে যোগ করুন") + '</button>' +
        '<button type="button" class="btn order-now" data-act="order-product" data-id="' + p.id + '">' +
          L("Order Now","এখনই অর্ডার করুন") + '</button>' +
        /* the third button is always there, under Add to Cart and
           Order Now: fabric pieces open the Custom Studio with this
           fabric, everything else books the technician who takes
           the measurement */
        (p.fabric
          ? '<button class="btn ghost" data-act="studio-with" data-id="' + p.id + '">'
          : '<button class="btn ghost" data-act="book" data-type="tech">') +
              L("Make it to my measurement","আমার মাপে বানান") + '</button>' +
      '</div></div></div>' +
      '<div class="paccs">' +
        '<details class="pacc"><summary>' +
          (p.fabric ? L("How much fabric do I need?","কত গজ কাপড় লাগবে?")
                    : L("How much do I need?","কতটুকু লাগবে?")) + '</summary>' +
          '<div class="pacc-body">' +
          (p.fabric
            ? '<p>' + L("Our standard is simple: <b>1 yard of fabric per foot of window width</b>.",
                         "আমাদের স্ট্যান্ডার্ড সহজ: <b>জানালার প্রস্থের প্রতি ফুটে ১ গজ কাপড়</b>।") + '</p><ul>' +
              '<li>' + L("5 ft wide window: 5 yards, 2 curtains, 8 folds each.","৫ ফুট চওড়া জানালা: ৫ গজ, ২টি পর্দা, প্রতিটিতে ৮ ভাঁজ।") + '</li>' +
              '<li>' + L("6 ft wide: 6 yards · 4 ft wide: 4 yards.","৬ ফুট চওড়া: ৬ গজ · ৪ ফুট চওড়া: ৪ গজ।") + '</li>' +
              '<li>' + L("Fully customisable, panels, folds, heading and sheer layer.","পুরোপুরি কাস্টমাইজ করা যায়, প্যানেল, ভাঁজ, হেডিং আর শিয়ার স্তর।") + '</li>' +
              '<li>' + L("On booking, our technician takes the final measurement, so the quantity and final bill are exact.","বুকিংয়ে আমাদের টেকনিশিয়ান চূড়ান্ত মাপ নেন, তাই পরিমাণ আর চূড়ান্ত বিল একদম ঠিক হয়।") + '</li></ul>'
            : '<p>' + L("Tell us the size of the room or furniture on WhatsApp or by phone, and the showroom will confirm the exact quantity and rate before your order, no guessing, no waste.","হোয়াটসঅ্যাপে বা ফোনে ঘর বা আসবাবের মাপ বলুন, অর্ডারের আগে শোরুম ঠিক পরিমাণ আর রেট নিশ্চিত করে দেবে, আন্দাজ নয়, অপচয় নয়।") + '</p>') +
          '</div></details>' +
        '<details class="pacc"><summary>' + L("Details, care & guarantee","বিবরণ, যত্ন ও গ্যারান্টি") + '</summary>' +
          '<div class="pacc-body"><ul>' +
          '<li>' + L("Imported fabric, 100% QC controlled before it reaches the shelf.","আমদানি করা ফেব্রিক, তাকে ওঠার আগে ১০০% QC পরীক্ষা।") + '</li>' +
          '<li>' + L("Cut and stitched to your measurement; members take 10% off.","আপনার মাপে কেটে সেলাই; মেম্বারদের জন্য ১০% ছাড়।") + '</li>' +
          '<li>' + L("Wash & repair available from the showroom (charge applicable), we look after what we made, for years after fitting.","শোরুম থেকে ধোয়া ও মেরামত পাওয়া যায় (চার্জ প্রযোজ্য), আমরা যা বানিয়েছি তার যত্ন নিই, ফিটিংয়ের বছর পরেও।") + '</li>' +
          '<li>' + L("Guarantee terms differ by fabric and fitting; the showroom confirms the guarantee for this piece before you order, stated plainly on the order.","গ্যারান্টির শর্ত ফেব্রিক ও ফিটিং অনুযায়ী আলাদা; অর্ডারের আগে শোরুম এই পিসের গ্যারান্টি নিশ্চিত করে, অর্ডারে স্পষ্টভাবে লেখা থাকে।") + '</li></ul></div></details>' +
        '<details class="pacc"><summary>' + L("Delivery, fitting & payment","ডেলিভারি, ফিটিং ও পেমেন্ট") + '</summary>' +
          '<div class="pacc-body"><ul>' +
          '<li>' + L("Delivery in 7 days, anywhere in Bangladesh.","সারা বাংলাদেশে ৭ দিনে ডেলিভারি।") + '</li>' +
          '<li>' + L("50% advance confirms the order; 50% before delivery & installation.","৫০% অগ্রিমে অর্ডার নিশ্চিত হয়; ডেলিভারি ও ইনস্টলেশনের আগে ৫০%।") + '</li>' +
          '<li>' + L("bKash, Nagad, NPSB, bank deposit, cash, card and EMI accepted.","বিকাশ, নগদ, NPSB, ব্যাংক ডিপোজিট, নগদ টাকা, কার্ড ও EMI গ্রহণ করা হয়।") + '</li>' +
          '<li>' + L("Delivery and fitting charges depend on location and quantity.","ডেলিভারি ও ফিটিং চার্জ এলাকা ও পরিমাণ অনুযায়ী।") + '</li></ul></div></details>' +
      '</div>' +
    '<div class="more-wrap"><div class="sec-head"><p class="eyebrow">' +
      L("Continue","আরও দেখুন") + '</p><h2>' + L("You may also love","এগুলোও ভালো লাগতে পারে") + '</h2></div>' +
    '<div class="grid">' + more.map(function(p){ return cardHtml(p); }).join("") + '</div></div>' +
  '</div>' +
  '<div class="order-bar"><span class="ob-price">' + taka(p.price) +
    '<small>' + esc(T(p.unit)) + " · " + L("members","মেম্বার") + " " + taka(p.price * 0.9) + '</small></span>' +
    '<button type="button" class="btn order-now" data-act="order-product" data-id="' + p.id + '">' +
      L("Order Now","এখনই অর্ডার করুন") + '</button></div>' +
  '</section>' +
  membershipHtml() +
  mainReviewsHtml(false, false);
}

/* ---------------- briefs (studio / membership) ---------------- */
function briefHtml(b, title){
  var wa = WA + "?text=" + encodeURIComponent(b.text);
  var mail = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(title + " " + b.ref) +
             "&body=" + encodeURIComponent(b.text);
  return '<div class="brief" id="briefBox"><p style="font-size:.8rem;letter-spacing:.24em;text-transform:uppercase;color:var(--color-brand-deep)">' +
      esc(title) + " · " + b.ref + '</p>' +
    '<h3 style="margin-top:8px">' + L("Ready to send","পাঠানোর জন্য তৈরি") + '</h3>' +
    '<pre>' + esc(b.text) + '</pre>' +
    '<div class="row2">' +
      '<a class="btn green" href="' + wa + '" target="_blank" rel="noopener">WhatsApp</a>' +
      '<a class="btn ghost" href="' + mail + '">' + L("Email","ইমেইল") + '</a>' +
      '<button class="btn ghost" data-act="copy-brief" data-text="' + esc(b.text) + '">' +
        L("Copy","কপি করুন") + '</button>' +
      '<a class="btn ghost" href="tel:+8801327286076">' + L("Call","কল") + " " + HELPLINE + '</a>' +
    '</div><p id="copyMsg" style="margin-top:14px;color:var(--color-brand-deep)"></p></div>';
}

/* ---------------- Custom Studio: ONE curtain ---------------- */
function studioDims(){
  var s = state.studio;
  function num(v, d){ var n = parseFloat(v); return isFinite(n) && n >= 0 ? n : d; }
  var wFt = num(s.wFt, 5), wIn = Math.min(11, num(s.wIn, 0));
  var hFt = num(s.hFt, 7), hIn = Math.min(11, num(s.hIn, 0));
  return {wFt:wFt, wIn:wIn, hFt:hFt, hIn:hIn,
          width:wFt + wIn / 12, height:hFt + hIn / 12};
}
function dimLabel(d){
  return d.wFt + "′ " + d.wIn + "″ × " + d.hFt + "′ " + d.hIn + "″";
}
function optLabel(kind, val){
  var M = {
    opening:{window:L("Window","জানালা"), door:L("Door","দরজা")},
    heading:{eyelet:L("Eyelet (grommet)","আইলেট (গ্রমেট)"), pleated:L("Pleated","প্লিটেড"),
             pocket:L("Rod pocket","রড পকেট")},
    sheer:{yes:L("Yes, sheer behind","হ্যাঁ, পেছনে শিয়ার"), no:L("No, curtain only","না, শুধু পর্দা")},
    tieback:{yes:L("Yes, with tieback","হ্যাঁ, টাইব্যাকসহ"), no:L("No tieback","টাইব্যাক ছাড়া")},
    hardware:{rod:L("Curtain rod","পর্দার রড"), track:L("Ceiling track","সিলিং ট্র্যাক"),
              existing:L("Already fitted","আগেই লাগানো আছে")}
  };
  return M[kind][val] || val;
}
function studioCalc(){
  var s = state.studio, d = studioDims(), p = byId(s.fabric);
  var yards = Math.max(1, Math.ceil(d.width)); /* client standard: 1 yard per foot of width */
  var fabricCost = yards * p.price;
  var sheerCost = s.sheer === "yes" ? yards * byId("sheer").price : 0;
  return {yards:yards, fabricCost:fabricCost, sheerCost:sheerCost,
          total:fabricCost + sheerCost, product:p, dims:d};
}
function summaryRows(){
  var s = state.studio, c = studioCalc(), p = c.product;
  var colour = p.colours[s.colour] || p.colours[0];
  var rows = [
    [L("Fabric","ফেব্রিক"), T(p)],
    [L("Colour","রঙ"), T(colour)],
    [L("For","কিসের জন্য"), optLabel("opening", s.opening)],
    [L("Measurement","মাপ"), dimLabel(c.dims) + " (" + L("width × height","প্রস্থ × উচ্চতা") + ")"],
    [L("Panels","প্যানেল"), s.panels + " · " + (parseInt(s.panels,10) * 8) + " " + L("folds in total","ভাঁজ মোট")],
    [L("Heading","হেডিং"), optLabel("heading", s.heading)],
    [L("Hardware","হার্ডওয়্যার"), optLabel("hardware", s.hardware)],
    [L("Sheer layer","শিয়ার স্তর"), optLabel("sheer", s.sheer)],
    [L("Tieback","টাইব্যাক"), optLabel("tieback", s.tieback)],
    [L("Fabric needed","কাপড় লাগবে"), c.yards + " " + L("yards (1 yard per foot of width)","গজ (প্রস্থের প্রতি ফুটে ১ গজ)")]
  ];
  return rows;
}
function clothPos(img){
  var M = {"opt-teal":"12%","opt-gold":"12%","opt-royal-blue":"8%","opt-blackout":"15%",
           "opt-hero-c9722-clean":"20%","opt-sheer.webp":"50%","opt-sheer-floral":"14%",
           "opt-fabric-rolls":"50%","opt-sofa-fabric":"50%","opt-office":"50%"};
  for (var k in M) if (img.indexOf(k) !== -1) return M[k];
  return "30%";
}
/* A ready-made pair on the window: each palla keeps its full height
   and fabric, and opening gathers it toward its own side, left
   palla to the left, right palla to the right, folds compressing
   at the sides. The panel never shrinks or zooms. */
function curtainOpenFrac(){
  return Math.max(0, Math.min(100, parseInt(state.studio.open, 10) || 0)) / 100;
}
function curtainGather(){
  /* 1 = fully closed across the glass, ~0.27 = gathered at the side */
  return 1 - curtainOpenFrac() * 0.73;
}
function curtainPanelWidth(){
  var panels = parseInt(state.studio.panels, 10) || 2;
  return panels === 1 ? 64 : panels === 2 ? 51.5 : panels === 3 ? 52.5 : 53.5;
}
function previewHtml(){
  var s = state.studio, c = studioCalc(), p = c.product, d = c.dims;
  var colour = p.colours[s.colour] || p.colours[0];
  var panels = parseInt(s.panels, 10) || 2;
  var open = Math.max(0, Math.min(100, parseInt(s.open, 10) || 0));
  var gather = curtainGather();
  var seams = panels > 2 ? '<i style="left:50%"></i>' : '';
  function half(side){
    return '<div class="one-curtain curtain-half ' + side + (s.heading === "pleated" ? " pleated" : "") + (s.tieback === "yes" ? " tied" : "") +
      '" style="width:' + curtainPanelWidth() + '%;transform:scaleX(' + gather.toFixed(3) +
      ');background-image:url(' + colour.img +
      ');background-position:' + clothPos(colour.img) + ' center">' +
      '<span class="heading-bar ' + s.heading + '"></span>' +
      '<span class="seams">' + seams + '</span><span class="tie"></span></div>';
  }
  /* A real window in a designed room, at one fixed proportion
     (the 5 ft × 7 ft standard, taller than wide) centred on the
     wall; either side is panel moulding, framed art, a plant and
     a floor lamp over a floor line. Typing a different width or
     height never resizes or moves this preview, the numbers feed
     the estimate and the summary only. The curtain hem lands
     exactly on the brown floor line. */
  var roomDecor =
    '<span class="wall-panel left" aria-hidden="true"></span>' +
    '<span class="wall-panel right" aria-hidden="true"></span>' +
    '<span class="room-art" aria-hidden="true"><i></i></span>' +
    '<span class="room-plant" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><b></b></span>' +
    '<span class="room-lamp" aria-hidden="true"><i class="shade"></i><i class="stem"></i><i class="base"></i></span>' +
    '<span class="room-floor" aria-hidden="true"></span>';
  return '<div class="stage"><div class="room-scene">' + roomDecor +
    '<div class="windowbox hw-' + s.hardware + '">' +
      (s.hardware === "track"
        ? '<div class="track-rail" aria-hidden="true"><span class="track-mount m1"></span><span class="track-mount m2"></span>' +
          '<span class="track-cap"></span><span class="track-gliders">' +
          Array(11).fill('<i></i>').join("") + '</span></div>'
        : '<div class="rod"></div>') +
      '<div class="glass" style="--gather:' + curtainOpenFrac().toFixed(3) + '">' +
        '<div class="window-view" aria-hidden="true"></div>' +
        '<div class="mull"></div>' +
        (s.sheer === "yes" ? '<div class="sheer-layer"></div>' : '') +
        half("left") + (panels === 1 ? '' : half("right")) +
      '</div></div></div>' +
    '<div class="curtain-control">' +
      '<div class="cc-head"><label for="curtainOpen">' +
        L("Slide to open or close","টেনে খুলুন বা বন্ধ করুন") + '</label>' +
        '<output id="curtainOpenVal" for="curtainOpen">' + open + '% ' + L("open","খোলা") + '</output></div>' +
      '<input id="curtainOpen" type="range" min="0" max="100" step="1" value="' + open +
        '" style="--fill:' + open + '%"' +
        ' aria-label="' + L("Open or close the curtain","পর্দা খুলুন বা বন্ধ করুন") + '">' +
      '<div class="cc-labels"><span>' + L("Closed","বন্ধ") + '</span><span>' +
        L("Open","খোলা") + '</span></div>' +
    '</div>' +
    '<p class="dimw"><b>' + dimLabel(d) + '</b> · ' + esc(T(p)) + " · " + esc(T(colour)) + '</p></div>' +
    '<div class="summary"><h3>' + L("Your curtain, so far","আপনার পর্দা, এখন পর্যন্ত") + '</h3>' +
      '<p class="summary-line"><span class="summary-full">' + esc(T(p)) + '</span>' +
        '<span class="summary-short">' + esc(FABRIC_SHORT[p.id] ? T(FABRIC_SHORT[p.id]) : T(p)) + '</span>' +
        ' · ' + esc(T(colour)) + '<span class="summary-dim"> · ' + dimLabel(d) + '</span>' +
        ' · ' + panels + ' ' + L("panels","প্যানেল") + ' · ' +
        esc(s.heading === "eyelet" ? L("Eyelet","আইলেট") : optLabel("heading", s.heading)) + '</p>' +
      '<p class="summary-more">' + esc(optLabel("opening", s.opening)) + ' · ' +
        esc(s.hardware === "rod" ? L("Rod","রড") :
            s.hardware === "track" ? L("Track","ট্র্যাক") : L("Existing fitting","আগের ফিটিং")) + ' · ' +
        (s.sheer === "yes" ? L("Sheer behind","পেছনে শিয়ার") : L("No sheer","শিয়ার ছাড়া")) + ' · ' +
        (s.tieback === "yes" ? L("Tieback","টাইব্যাক") : L("No tieback","টাইব্যাক ছাড়া")) + '</p>' +
      (state.priceShown
        ? '<p class="summary-price">' + L("Estimated total","আনুমানিক মোট") +
            ' <b id="estTotal">' + taka(c.total) + '</b> · ' + L("Members","মেম্বার") +
            ' <span id="estMember">' + taka(c.total * 0.9) + '</span> (10% off)</p>'
        : '<p class="summary-price summary-wait">' +
            L("Estimate: final step","হিসাব: শেষ ধাপে") + '</p>') +
      (state.priceShown
        ? '<div class="summary-actions">' +
            '<button type="button" class="summary-nav-btn" data-act="studio-edit">' +
              '' + L("Change","বদলান") + '</button>' +
            '<button type="button" class="summary-nav-btn" data-act="studio-estimate">' +
              L("Estimate","হিসাব") + '</button>' +
            '<button type="button" class="btn summary-cta order-now" data-act="order-studio">' +
              L("Order Now","এখনই অর্ডার করুন") + '</button></div>'
        : '<button type="button" class="btn summary-cta" data-act="show-price">' +
            L("See my estimate","আমার হিসাব দেখুন") + '</button>') +
      '<details class="summary-details"><summary>' +
        L("All selected details","বাছাই করা সব বিবরণ") + '</summary>' +
        summaryRows().map(function(r){
          return '<div class="row"><span class="k">' + esc(r[0]) + '</span><span class="v">' + esc(r[1]) + '</span></div>';
        }).join("") +
        (state.priceShown
          ? '<div class="row"><span class="k">' + L("Fabric","ফেব্রিক") + " · " + c.yards + " " +
              L("yards","গজ") + '</span><span class="v">' + taka(c.fabricCost) + '</span></div>' +
            (c.sheerCost ? '<div class="row"><span class="k">' + L("Sheer layer","শিয়ার স্তর") +
              '</span><span class="v">' + taka(c.sheerCost) + '</span></div>' : '') +
            '<p class="note">' + L("Estimate from the fabric rate and our standard 1 yard per foot of width. The showroom confirms the final bill from the technician\u2019s measurement; 50% advance confirms the order, delivery in 7 days.",
              "ফেব্রিকের রেট আর আমাদের স্ট্যান্ডার্ড প্রস্থের প্রতি ফুটে ১ গজ থেকে আনুমানিক হিসাব। টেকনিশিয়ানের মাপ থেকে শোরুম চূড়ান্ত বিল নিশ্চিত করবে; ৫০% অগ্রিমে অর্ডার নিশ্চিত, ৭ দিনে ডেলিভারি।") + '</p>'
          : '<p class="note">' + L("Your estimate appears at the final step, once every choice is made.",
              "সব বাছাই শেষ হলে শেষ ধাপে আপনার হিসাবটা দেখা যাবে।") + '</p>') +
      '</details></div>';
}
function segHtml(field, val, opts){
  return '<div class="seg" role="group">' + opts.map(function(o){
    return '<button class="' + (val === o[0] ? "on" : "") + '" data-act="seg" data-field="' + field +
      '" data-val="' + o[0] + '" aria-pressed="' + (val === o[0]) + '">' + esc(o[1]) + '</button>';
  }).join("") + '</div>';
}
/* short creative names for the fabric tiles only, the full product
   name still shows in the summary, estimate and order */
var FABRIC_SHORT = {
  feathernew:{en:"Feather Gold", bn:"ফেদার গোল্ড"},
  neutralnew:{en:"Neutral Calm", bn:"নিউট্রাল কাম"},
  c9722:{en:"Floral C9722", bn:"ফ্লোরাল C9722"},
  teal:{en:"Deep Teal", bn:"ডিপ টিল"},
  gold:{en:"Satin Gold", bn:"সাটিন গোল্ড"},
  royal:{en:"Royal Blue", bn:"রয়্যাল ব্লু"},
  blackout:{en:"Blackout", bn:"ব্ল্যাকআউট"},
  sheer:{en:"White Sheer", bn:"সাদা শিয়ার"},
  sheerfloral:{en:"Floral Sheer", bn:"ফ্লোরাল শিয়ার"},
  rolls:{en:"Imported Mix", bn:"আমদানি মিক্স"}
};
function studioColourHtml(p){
  var s = state.studio;
  if (p.colours.length < 2) return "";
  return '<p class="opt-label">' + L("Colour","রঙ") + '<span>' +
      esc(T(p.colours[s.colour] || p.colours[0])) + '</span></p>' +
    '<div class="pcolours" id="studioColours" role="group" aria-label="' + L("Colour","রঙ") + '">' +
    p.colours.map(function(c, i){
      return '<button class="pcolour' + (i === s.colour ? " on" : "") +
        '" data-act="studio-colour" data-i="' + i +
        '" style="background:' + c.hex + '" aria-pressed="' + (i === s.colour) +
        '" aria-label="' + esc(T(c)) + '" title="' + esc(T(c)) + '"></button>';
    }).join("") + '</div>';
}
function studioHtml(){
  var s = state.studio;
  var fabrics = PRODUCTS.filter(function(p){ return p.fabric; });
  var p = byId(s.fabric);
  return '<div class="pagehead studio-head"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("Custom Studio","কাস্টম স্টুডিও") + '</p>' +
      '<h1>' + L("Custom drapery, made to order","কাস্টম পর্দা, অর্ডারে তৈরি") + '</h1>' +
      '<p>' + L("Window, fabric, hardware, heading and lining, choose step by step, watch the curtain change, and see your estimate at the final step.",
                "জানালা, ফেব্রিক, হার্ডওয়্যার, হেডিং আর লাইনিং, ধাপে ধাপে বাছুন, পর্দাটা বদলাতে দেখুন, আর হিসাবটা দেখুন শেষ ধাপে।") + '</p>' +
      '<div class="price-strip">' +
        '<div class="ps"><b>1 ' + L("yard / foot","গজ / ফুট") + '</b><span>' +
          L("Our standard: 1 yard of fabric per foot of window width","আমাদের স্ট্যান্ডার্ড: জানালার প্রস্থের প্রতি ফুটে ১ গজ কাপড়") + '</span></div>' +
        '<div class="ps"><b>7 ' + L("days","দিন") + '</b><span>' +
          L("Delivery & fitting, anywhere in Bangladesh","ডেলিভারি ও ফিটিং, সারা বাংলাদেশে") + '</span></div>' +
        '<div class="ps"><b>50%</b><span>' +
          L("Advance confirms the order; the rest before delivery","অগ্রিমে অর্ডার নিশ্চিত; বাকিটা ডেলিভারির আগে") + '</span></div>' +
        '<div class="ps"><b>10% off</b><span>' +
          L("Members pay 10% less on every order","মেম্বাররা প্রতিটি অর্ডারে ১০% কম দেন") + '</span></div>' +
      '</div>' +
    '</div></div>' +
    '<section class="studio-sec"><div class="wrap"><div class="studio">' +
    '<div class="previewcol" id="previewCol">' + previewHtml() + '</div>' +
    '<div class="controlscol">' +

      '<div class="step"><span class="no">01</span><h3>' + L("The window","জানালাটি") + '</h3>' +
        '<p class="hint">' + L("Feet and inches, frame to frame. Our technician measures again on booking, so a close figure is enough to start.",
                               "ফুট ও ইঞ্চিতে, ফ্রেম থেকে ফ্রেম। বুকিংয়ে আমাদের টেকনিশিয়ান আবার মাপ নেবেন, তাই কাছাকাছি মাপেই শুরু করা যায়।") + '</p>' +
        '<div class="field"><label class="fl">' + L("For a","কিসের জন্য") + '</label>' +
          segHtml("opening", s.opening, [["window",L("Window","জানালা")],["door",L("Door","দরজা")]]) + '</div>' +
        '<div class="measure">' +
          '<div><label class="fl">' + L("Width","প্রস্থ") + '</label><div class="mrow">' +
            '<div class="field"><input class="fi" data-field="wFt" type="number" inputmode="numeric" min="0" step="1" value="' + esc(s.wFt) + '" aria-label="' + L("Width feet","প্রস্থ ফুট") + '">' +
            '<label class="fl unit">' + L("Feet","ফুট") + '</label></div>' +
            '<div class="field"><input class="fi" data-field="wIn" type="number" inputmode="numeric" min="0" max="11" step="1" value="' + esc(s.wIn) + '" aria-label="' + L("Width inches","প্রস্থ ইঞ্চি") + '">' +
            '<label class="fl unit">' + L("Inches","ইঞ্চি") + '</label></div>' +
          '</div></div>' +
          '<div><label class="fl">' + L("Height / length","উচ্চতা / দৈর্ঘ্য") + '</label><div class="mrow">' +
            '<div class="field"><input class="fi" data-field="hFt" type="number" inputmode="numeric" min="0" step="1" value="' + esc(s.hFt) + '" aria-label="' + L("Height feet","উচ্চতা ফুট") + '">' +
            '<label class="fl unit">' + L("Feet","ফুট") + '</label></div>' +
            '<div class="field"><input class="fi" data-field="hIn" type="number" inputmode="numeric" min="0" max="11" step="1" value="' + esc(s.hIn) + '" aria-label="' + L("Height inches","উচ্চতা ইঞ্চি") + '">' +
            '<label class="fl unit">' + L("Inches","ইঞ্চি") + '</label></div>' +
          '</div></div>' +
        '</div></div>' +

      '<div class="step"><span class="no">02</span><h3>' + L("The fabric","ফেব্রিক") + '</h3>' +
        '<p class="hint">' + L("Fabrics we cut and stitch to measure. More colourways live in the sample books in store.",
                               "যে ফেব্রিকগুলো আমরা মাপে কেটে সেলাই করি। আরও রঙ আছে শোরুমের স্যাম্পল বুকে।") + '</p>' +
        '<div class="fabgrid">' + fabrics.map(function(f){
          var short = FABRIC_SHORT[f.id];
          return '<button class="fab' + (s.fabric === f.id ? " on" : "") + '" data-act="fabric" data-id="' + f.id +
            '" aria-pressed="' + (s.fabric === f.id) + '" aria-label="' + esc(T(f)) +
            '" title="' + esc(T(f)) + '">' +
            '<img src="' + f.colours[0].img + '" alt="' + esc(T(f)) + '" loading="lazy">' +
            '<span>' + esc(short ? T(short) : T(f)) + '</span></button>';
        }).join("") + '</div>' +
        '<div id="studioColourBlock">' + studioColourHtml(p) + '</div></div>' +

      '<div class="step"><span class="no">03</span><h3>' + L("The hardware","হার্ডওয়্যার") + '</h3>' +
        '<p class="hint">' + L("Rod, ceiling track, or the fitting already on your wall. Hardware is priced and confirmed in the showroom, with rods, rings and tiebacks to match.",
                               "রড, সিলিং ট্র্যাক, কিংবা দেয়ালে আগেই লাগানো ফিটিং। হার্ডওয়্যারের দাম শোরুমে নিশ্চিত হয়, মিলিয়ে রড, রিং আর টাইব্যাকসহ।") + '</p>' +
        '<div class="field"><label class="fl">' + L("Hanging","ঝোলানো") + '</label>' +
          segHtml("hardware", s.hardware, [["rod",optLabel("hardware","rod")],
            ["track",optLabel("hardware","track")],["existing",optLabel("hardware","existing")]]) + '</div>' +
        '<div class="field"><label class="fl">' + L("Tieback bands (style)","টাইব্যাক ব্যান্ড (স্টাইল)") + '</label>' +
          segHtml("tieback", s.tieback, [["no",L("No","না")],["yes",L("Yes","হ্যাঁ")]]) + '</div></div>' +

      '<div class="step"><span class="no">04</span><h3>' + L("Heading, panels & lining","হেডিং, প্যানেল ও লাইনিং") + '</h3>' +
        '<p class="hint">' + L("Two panels with 8 folds each is our standard for a 5 foot window. Wider glass, more panels. A sheer lining behind gives daylight with privacy.",
                               "৫ ফুট জানালার জন্য প্রতিটিতে ৮ ভাঁজসহ দুটি প্যানেল আমাদের স্ট্যান্ডার্ড। কাচ যত চওড়া, প্যানেল তত বেশি। পেছনে শিয়ার লাইনিং দিলে আলোর সঙ্গে গোপনীয়তাও থাকে।") + '</p>' +
        '<div class="field"><label class="fl">' + L("Heading / pleat","হেডিং / ভাঁজ") + '</label>' +
          segHtml("heading", s.heading, [["eyelet",optLabel("heading","eyelet")],
            ["pleated",optLabel("heading","pleated")],["pocket",optLabel("heading","pocket")]]) + '</div>' +
        '<div class="f2">' +
          '<div class="field"><label class="fl">' + L("Panels","প্যানেল") + '</label>' +
            segHtml("panels", s.panels, [["1","1"],["2","2"],["3","3"],["4","4"]]) + '</div>' +
          '<div class="field"><label class="fl">' + L("Sheer lining behind","পেছনে শিয়ার লাইনিং") + '</label>' +
            segHtml("sheer", s.sheer, [["yes",L("Yes","হ্যাঁ")],["no",L("No","না")]]) + '</div>' +
        '</div></div>' +

      '<div class="step" id="studioFinal"><span class="no">05</span><h3>' + L("Your estimate & order","আপনার হিসাব ও অর্ডার") + '</h3>' +
        (state.priceShown
          ? (function(){ var c = studioCalc(); return '<div class="est-box">' +
              '<span class="est-lab">' + L("Estimated total · indicative","আনুমানিক মোট · নির্দেশক") + '</span>' +
              '<div class="est-total" id="estBoxTotal">' + taka(c.total) + '</div>' +
              '<p id="estBoxDetail">' + L("Members pay ","মেম্বাররা দেন ") + '<b>' + taka(c.total * 0.9) + '</b> (10% off). ' +
              L("Fabric ","ফেব্রিক ") + c.yards + L(" yards"," গজ") +
              (c.sheerCost ? L(" + sheer layer"," + শিয়ার স্তর") : "") +
              L(". Hardware is confirmed by the showroom; the final bill follows the technician\u2019s measurement. 50% advance confirms the order, delivery in 7 days.",
                "। হার্ডওয়্যার শোরুম নিশ্চিত করবে; চূড়ান্ত বিল টেকনিশিয়ানের মাপ অনুযায়ী। ৫০% অগ্রিমে অর্ডার নিশ্চিত, ৭ দিনে ডেলিভারি।") + '</p></div>'; })() +
            '<p class="hint">' + L("Order it here with only your name, mobile and address, or add this exact curtain to your cart and keep choosing.",
                                   "শুধু নাম, মোবাইল আর ঠিকানা দিয়ে এখানেই অর্ডার করুন, কিংবা এই পর্দাটাই কার্টে রেখে আরও বাছতে থাকুন।") + '</p>' +
            '<div class="studio-back-row"><button type="button" class="btn ghost" data-act="studio-edit">' +
              '' + L("Back, change my selections","ফিরে যান, বাছাই বদলান") + '</button></div>' +
            '<div class="studio-order-actions">' +
              '<button type="button" class="btn order-now" data-act="order-studio">' +
                L("Order Now","এখনই অর্ডার করুন") + '</button>' +
              '<button type="button" class="btn ghost" data-act="cart-studio">' +
                L("Add to Cart","কার্টে যোগ করুন") + '</button>' +
            '</div>'
          : '<p class="hint">' + L("Every choice is made. See the estimate now, no obligation, and you can still change anything above.",
                                   "সব বাছাই হয়ে গেছে। এখন হিসাবটা দেখুন, কোনো বাধ্যবাধকতা নেই, উপরে যেকোনো কিছু বদলাতেও পারবেন।") + '</p>' +
            '<button class="btn" data-act="show-price" style="width:100%">' +
              L("See my estimate","আমার হিসাব দেখুন") + '</button>') +
      '</div>' +
    '</div></div></div></section>' +
    bestSellingHtml(true) +
    membershipHtml() +
    mainReviewsHtml(false, false);
}
function refreshPreview(){
  var el = document.getElementById("previewCol");
  if (!el) return;
  var details = el.querySelector(".summary-details");
  var wasOpen = !!(details && details.open);
  el.innerHTML = previewHtml();
  if (wasOpen){
    var next = el.querySelector(".summary-details");
    if (next) next.open = true;
  }
}
function refreshStudioEstimate(){
  if (!state.priceShown) return;
  var c = studioCalc();
  var total = document.getElementById("estBoxTotal");
  var detail = document.getElementById("estBoxDetail");
  if (total) total.textContent = taka(c.total);
  if (detail) detail.innerHTML =
    esc(L("Members pay ","মেম্বাররা দেন ")) + '<b>' + esc(taka(c.total * 0.9)) + '</b> (10% off). ' +
    esc(L("Fabric ","ফেব্রিক ") + c.yards + L(" yards"," গজ") +
      (c.sheerCost ? L(" + sheer layer"," + শিয়ার স্তর") : "") +
      L(". Hardware is confirmed by the showroom; the final bill follows the technician\u2019s measurement. 50% advance confirms the order, delivery in 7 days.",
        "। হার্ডওয়্যার শোরুম নিশ্চিত করবে; চূড়ান্ত বিল টেকনিশিয়ানের মাপ অনুযায়ী। ৫০% অগ্রিমে অর্ডার নিশ্চিত, ৭ দিনে ডেলিভারি।"));
}
/* Typing a measurement updates only the words and numbers in the
   sticky summary, the room scene and slider are never rebuilt,
   so nothing flickers or jumps while typing. */
function refreshStudioSummaryText(){
  var el = document.getElementById("previewCol");
  if (!el) return;
  var s = state.studio, c = studioCalc(), p = c.product, d = c.dims;
  var colour = p.colours[s.colour] || p.colours[0];
  var dim = el.querySelector(".dimw");
  if (dim) dim.innerHTML = '<b>' + esc(dimLabel(d)) + '</b> · ' +
    esc(T(p)) + " · " + esc(T(colour));
  var line = el.querySelector(".summary-line");
  if (line) line.innerHTML = '<span class="summary-full">' + esc(T(p)) + '</span>' +
    '<span class="summary-short">' + esc(FABRIC_SHORT[p.id] ? T(FABRIC_SHORT[p.id]) : T(p)) + '</span>' +
    " · " + esc(T(colour)) + '<span class="summary-dim"> · ' + esc(dimLabel(d)) + '</span>' +
    " · " + s.panels + " " + L("panels","প্যানেল") + " · " +
    esc(s.heading === "eyelet" ? L("Eyelet","আইলেট") : optLabel("heading", s.heading));
  var rows = summaryRows();
  el.querySelectorAll(".summary-details .row .v").forEach(function(v, i){
    if (rows[i]) v.textContent = rows[i][1];
  });
  var et = document.getElementById("estTotal"), em = document.getElementById("estMember");
  if (et) et.textContent = taka(c.total);
  if (em) em.textContent = taka(c.total * 0.9);
  refreshStudioEstimate();
}
function makeMember(){
  var name = document.getElementById("mName").value.trim();
  var phone = document.getElementById("mPhone").value.trim();
  var area = document.getElementById("mArea").value.trim();
  var err = document.getElementById("memberErr");
  var msg = "";
  if (!name) msg = L("Please add your name.","অনুগ্রহ করে আপনার নাম দিন।");
  else if (phone.replace(/\D/g, "").length < 10)
    msg = L("Please add a mobile number we can call to confirm.","নিশ্চিত করতে কল করার মতো একটি মোবাইল নম্বর দিন।");
  if (msg){ err.textContent = msg; err.className = "err on"; return; }
  err.className = "err";
  var ref = "GM-" + Date.now().toString(36).toUpperCase().slice(-6);
  var lines = [L("Membership registration (10% discount)","মেম্বারশিপ রেজিস্ট্রেশন (১০% ছাড়)") + " · " + ref, "",
    L("Name","নাম") + ": " + name, L("Mobile","মোবাইল") + ": " + phone];
  if (area) lines.push(L("Area","এলাকা") + ": " + area);
  state.member = {ref:ref, text:lines.join("\n")};
  document.getElementById("memberOut").innerHTML =
    briefHtml(state.member, L("Membership request","মেম্বারশিপ অনুরোধ"));
  scrollToEl(document.getElementById("briefBox"), 72);
}

/* ---------------- cart + direct order ----------------
   The cart and demo order records are saved in this browser
   (localStorage), so both survive a refresh; if storage is
   blocked they fall back to memory for the visit. Records keep
   the exact shape an admin panel would receive: customer,
   delivery area, payment method, every selected item with its
   full selection, totals and status "New". */
function cartCount(){
  return state.cart.reduce(function(n, it){ return n + it.qty; }, 0);
}
function cartSubtotal(items){
  return (items || state.cart).reduce(function(n, it){
    return n + it.unitPrice * it.qty; }, 0);
}
function productCartItem(p, colourIdx, off, qty){
  var c = p.colours[colourIdx] || p.colours[0];
  return {key:"product:" + p.id + ":" + colourIdx + ":" + (off || 0),
    type:"product", productId:p.id, colour:colourIdx, off:off || 0,
    qty:qty || 1, unitPrice:p.price};
}
function studioSnapshot(){
  var s = state.studio, c = studioCalc();
  return {fabric:s.fabric, colour:s.colour, opening:s.opening,
    dims:{wFt:c.dims.wFt, wIn:c.dims.wIn, hFt:c.dims.hFt, hIn:c.dims.hIn,
          width:c.dims.width, height:c.dims.height},
    panels:s.panels, heading:s.heading, hardware:s.hardware,
    sheer:s.sheer, tieback:s.tieback, yards:c.yards,
    fabricCost:c.fabricCost, sheerCost:c.sheerCost, total:c.total};
}
function studioCartItem(snap, qty){
  return {key:"studio:" + [snap.fabric, snap.colour, snap.opening,
      snap.dims.wFt, snap.dims.wIn, snap.dims.hFt, snap.dims.hIn,
      snap.panels, snap.heading, snap.hardware, snap.sheer, snap.tieback].join(":"),
    type:"studio", productId:snap.fabric, colour:snap.colour, off:0,
    qty:qty || 1, unitPrice:snap.total, studio:snap};
}
function studioRows(snap){
  var p = byId(snap.fabric), colour = p.colours[snap.colour] || p.colours[0];
  return [
    [L("Fabric","ফেব্রিক"), T(p)],
    [L("Colour","রঙ"), T(colour)],
    [L("For","কিসের জন্য"), optLabel("opening", snap.opening)],
    [L("Measurement","মাপ"), dimLabel(snap.dims) + " (" + L("width × height","প্রস্থ × উচ্চতা") + ")"],
    [L("Panels","প্যানেল"), snap.panels + " · " + (parseInt(snap.panels,10) * 8) + " " + L("folds in total","ভাঁজ মোট")],
    [L("Heading","হেডিং"), optLabel("heading", snap.heading)],
    [L("Hardware","হার্ডওয়্যার"), optLabel("hardware", snap.hardware)],
    [L("Sheer layer","শিয়ার স্তর"), optLabel("sheer", snap.sheer)],
    [L("Tieback","টাইব্যাক"), optLabel("tieback", snap.tieback)],
    [L("Fabric needed","কাপড় লাগবে"), snap.yards + " " + L("yards (1 yard per foot of width)","গজ (প্রস্থের প্রতি ফুটে ১ গজ)")]
  ];
}
function itemTitle(it){
  var p = byId(it.productId);
  return it.type === "studio"
    ? L("Custom curtain","কাস্টম পর্দা") + ", " + T(p) : T(p);
}
function itemImage(it){
  var p = byId(it.productId);
  return (p.colours[it.colour] || p.colours[0]).img;
}
function itemSelection(it){
  var p = byId(it.productId), colour = p.colours[it.colour] || p.colours[0];
  if (it.type === "studio"){
    var s = it.studio;
    return T(colour) + " · " + dimLabel(s.dims) + " · " + s.panels + " " +
      L("panels","প্যানেল") + " · " + optLabel("heading", s.heading) + " · " +
      optLabel("hardware", s.hardware) + " · " +
      (s.sheer === "yes" ? L("Sheer behind","পেছনে শিয়ার") : L("No sheer","শিয়ার ছাড়া")) +
      " · " + (s.tieback === "yes" ? L("Tieback","টাইব্যাক") : L("No tieback","টাইব্যাক ছাড়া"));
  }
  return T(colour) + " · " + T(CATS[p.cat]) +
    (it.off ? " · " + it.off + "% off" : "") + " · " + taka(p.price) + " " + T(p.unit);
}
function itemRows(it){
  if (it.type === "studio") return studioRows(it.studio);
  var p = byId(it.productId), colour = p.colours[it.colour] || p.colours[0];
  var rows = [[L("Product","প্রোডাক্ট"), T(p)],
    [L("Colour","রঙ"), T(colour)],
    [L("Category","ক্যাটাগরি"), T(CATS[p.cat])],
    [L("Price","দাম"), taka(p.price) + " " + T(p.unit) + " · " + L("indicative","আনুমানিক")]];
  if (it.off) rows.push([L("Discount","ডিসকাউন্ট"), it.off + "% off"]);
  return rows;
}
function withLang(lang, fn){
  var prev = state.lang; state.lang = lang;
  try { return fn(); } finally { state.lang = prev; }
}
function serializeItem(it){
  function snap(lang){ return withLang(lang, function(){
    return {title:itemTitle(it), selection:itemSelection(it), rows:itemRows(it)}; }); }
  var en = snap("en"), bn = snap("bn");
  return {key:it.key, type:it.type, productId:it.productId, colour:it.colour,
    off:it.off || 0, qty:it.qty, unitPrice:it.unitPrice,
    lineTotal:it.unitPrice * it.qty, image:itemImage(it),
    studio:it.studio || null,
    titleEn:en.title, titleBn:bn.title,
    selectionEn:en.selection, selectionBn:bn.selection,
    rowsEn:en.rows, rowsBn:bn.rows};
}
/* ---- persistence: cart + demo orders survive refresh ---- */
var CART_KEY = "gramsico.cart.v1";
var ORDERS_KEY = "gramsico.orders.v1";
var memoryStore = {};
function storeGet(key){
  if (Object.prototype.hasOwnProperty.call(memoryStore, key))
    return memoryStore[key];
  try {
    var v = window.localStorage.getItem(key);
    if (v != null) return v;
  } catch (e) { /* storage blocked: memory fallback below */ }
  return null;
}
function storeSet(key, value){
  memoryStore[key] = value;
  try { window.localStorage.setItem(key, value); }
  catch (e) { /* blocked or full: the memory copy still serves this visit */ }
}
function storeRemove(key){
  memoryStore[key] = null;
  try { window.localStorage.removeItem(key); }
  catch (e) { /* the null tombstone above stops a stale copy resurfacing */ }
}
function persistedProduct(id){
  for (var i = 0; i < PRODUCTS.length; i++)
    if (PRODUCTS[i].id === id) return PRODUCTS[i];
  return null;
}
function cleanQty(v){
  var n = Math.floor(Number(v));
  return isFinite(n) && n > 0 ? Math.min(99, n) : 0;
}
function cleanColour(p, v){
  var n = Math.floor(Number(v));
  return isFinite(n) && n >= 0 && n < p.colours.length ? n : 0;
}
function pickOpt(v, allowed, fallback){
  return allowed.indexOf(v) >= 0 ? v : fallback;
}
function cleanDim(v, fallback, max){
  var n = Number(v);
  return isFinite(n) && n >= 0 ? Math.min(max, n) : fallback;
}
function sanitizeStudio(raw){
  if (!raw || typeof raw !== "object") return null;
  var p = persistedProduct(raw.fabric);
  if (!p) return null;
  var d = (raw.dims && typeof raw.dims === "object") ? raw.dims : {};
  var wFt = cleanDim(d.wFt, 5, 100), wIn = cleanDim(d.wIn, 0, 11);
  var hFt = cleanDim(d.hFt, 7, 100), hIn = cleanDim(d.hIn, 0, 11);
  var width = wFt + wIn / 12, height = hFt + hIn / 12;
  var sheer = pickOpt(raw.sheer, ["yes", "no"], "no");
  var yards = Math.max(1, Math.ceil(width));
  var fabricCost = yards * p.price;
  var sheerProd = persistedProduct("sheer");
  var sheerCost = sheer === "yes" && sheerProd ? yards * sheerProd.price : 0;
  return {fabric:p.id, colour:cleanColour(p, raw.colour),
    opening:pickOpt(raw.opening, ["window", "door"], "window"),
    dims:{wFt:wFt, wIn:wIn, hFt:hFt, hIn:hIn, width:width, height:height},
    panels:pickOpt(String(raw.panels), ["1", "2", "3", "4"], "2"),
    heading:pickOpt(raw.heading, ["eyelet", "pleated", "pocket"], "eyelet"),
    hardware:pickOpt(raw.hardware, ["rod", "track", "existing"], "rod"),
    sheer:sheer, tieback:pickOpt(raw.tieback, ["yes", "no"], "no"),
    yards:yards, fabricCost:fabricCost, sheerCost:sheerCost,
    total:fabricCost + sheerCost};
}
function sanitizeCartItem(raw){
  if (!raw || typeof raw !== "object") return null;
  var qty = cleanQty(raw.qty);
  if (!qty) return null;
  if (raw.type === "studio"){
    var snap = sanitizeStudio(raw.studio);
    return snap ? studioCartItem(snap, qty) : null;
  }
  if (raw.type !== "product") return null;
  var p = persistedProduct(raw.productId);
  if (!p) return null;
  var off = Number(raw.off);
  off = isFinite(off) && off > 0 ? Math.min(90, off) : 0;
  return productCartItem(p, cleanColour(p, raw.colour), off, qty);
}
function sanitizeCart(raw){
  if (!Array.isArray(raw)) return [];
  var out = [], byKey = {};
  raw.slice(0, 100).forEach(function(entry){
    var it = sanitizeCartItem(entry);
    if (!it) return;
    if (byKey[it.key])
      byKey[it.key].qty = Math.min(99, byKey[it.key].qty + it.qty);
    else if (out.length < 50){ byKey[it.key] = it; out.push(it); }
  });
  return out;
}
function cleanText(v){ return typeof v === "string" ? v : ""; }
function cleanRows(v){
  if (!Array.isArray(v)) return [];
  return v.slice(0, 20).filter(function(r){
    return Array.isArray(r) && r.length >= 2;
  }).map(function(r){ return [String(r[0]), String(r[1])]; });
}
function sanitizeOrderItem(raw){
  if (!raw || typeof raw !== "object") return null;
  var qty = cleanQty(raw.qty), lineTotal = Number(raw.lineTotal);
  if (!qty || !isFinite(lineTotal) || lineTotal < 0) return null;
  var p = persistedProduct(raw.productId);
  var image = (typeof raw.image === "string" &&
      /^assets\/[A-Za-z0-9._-]+$/.test(raw.image)) ? raw.image
    : (p ? p.colours[cleanColour(p, raw.colour)].img
         : "assets/99f903f2baa2a785.webp");
  var unitPrice = Number(raw.unitPrice);
  return {key:cleanText(raw.key), type:cleanText(raw.type) || "product",
    productId:cleanText(raw.productId),
    colour:p ? cleanColour(p, raw.colour) : 0,
    off:isFinite(Number(raw.off)) ? Number(raw.off) : 0,
    qty:qty, unitPrice:isFinite(unitPrice) && unitPrice >= 0 ? unitPrice : 0,
    lineTotal:lineTotal, image:image,
    studio:raw.studio ? sanitizeStudio(raw.studio) : null,
    titleEn:cleanText(raw.titleEn), titleBn:cleanText(raw.titleBn),
    selectionEn:cleanText(raw.selectionEn),
    selectionBn:cleanText(raw.selectionBn),
    rowsEn:cleanRows(raw.rowsEn), rowsBn:cleanRows(raw.rowsBn)};
}
function sanitizeOrder(raw){
  if (!raw || typeof raw !== "object") return null;
  var c = raw.customer, pay = raw.payment;
  if (!c || typeof c !== "object" || !pay || typeof pay !== "object")
    return null;
  var number = cleanText(raw.number) || cleanText(raw.id);
  var name = cleanText(c.name), mobile = cleanText(c.mobile);
  var address = cleanText(c.address);
  if (!number || !name || !mobile || !address) return null;
  var items = Array.isArray(raw.items)
    ? raw.items.map(sanitizeOrderItem).filter(Boolean) : [];
  if (!items.length) return null;
  var subtotal = Number(raw.subtotal);
  if (!isFinite(subtotal) || subtotal < 0)
    subtotal = items.reduce(function(n, it){ return n + it.lineTotal; }, 0);
  var memberTotal = Number(raw.memberTotal);
  if (!isFinite(memberTotal) || memberTotal < 0)
    memberTotal = Math.round(subtotal * 0.9);
  var advance = Number(raw.advance);
  if (!isFinite(advance) || advance < 0)
    advance = Math.round(subtotal * 0.5);
  var when = new Date(raw.createdAt);
  return {id:number, number:number,
    createdAt:isNaN(when.getTime()) ? new Date().toISOString()
                                     : when.toISOString(),
    status:"New", source:cleanText(raw.source) || "cart",
    customer:{name:name, mobile:mobile, address:address,
      area:cleanText(c.area),
      areaEn:cleanText(c.areaEn) || cleanText(c.area),
      areaBn:cleanText(c.areaBn) || cleanText(c.area)},
    payment:{method:cleanText(pay.method),
      labelEn:cleanText(pay.labelEn) || cleanText(pay.method),
      labelBn:cleanText(pay.labelBn) || cleanText(pay.method)},
    note:cleanText(raw.note), items:items, subtotal:subtotal,
    memberTotal:memberTotal, advance:advance};
}
function sanitizeOrders(raw){
  return Array.isArray(raw)
    ? raw.slice(0, 50).map(sanitizeOrder).filter(Boolean) : [];
}
function readPersisted(key){
  var raw = storeGet(key);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) { return null; }
}
function loadPersistedCartAndOrders(){
  state.cart = sanitizeCart(readPersisted(CART_KEY));
  state.orders = sanitizeOrders(readPersisted(ORDERS_KEY));
}
function persistCart(){
  if (state.cart.length) storeSet(CART_KEY, JSON.stringify(state.cart));
  else storeRemove(CART_KEY);
}
function persistOrders(){
  if (state.orders.length)
    storeSet(ORDERS_KEY, JSON.stringify(state.orders.slice(0, 50)));
  else storeRemove(ORDERS_KEY);
}
function updateCartBadge(pulse){
  var badge = document.getElementById("cartCount"), n = cartCount();
  if (!badge) return;
  badge.textContent = n;
  badge.hidden = !n;
  if (pulse && n){
    badge.classList.remove("pulse");
    requestAnimationFrame(function(){ badge.classList.add("pulse");
      setTimeout(function(){ badge.classList.remove("pulse"); }, 240); });
  }
}
function cartBodyHtml(){
  if (!state.cart.length)
    return '<div class="cart-empty"><span class="ce-ic" aria-hidden="true">' + CART_SVG + '</span>' +
      '<h3>' + L("Your cart is empty","আপনার কার্ট খালি") + '</h3>' +
      '<p>' + L("Add a piece you love, or build a curtain to your measurement in the Custom Studio.",
                "পছন্দের একটি পিস যোগ করুন, কিংবা কাস্টম স্টুডিওতে আপনার মাপে পর্দা বানান।") + '</p>' +
      '<button type="button" class="btn" data-act="cart-shop">' +
        L("Shop the Collection","কালেকশন দেখুন") + '</button></div>';
  return state.cart.map(function(it){
    var p = byId(it.productId);
    return '<div class="cart-item"><img src="' + itemImage(it) + '" alt="' +
        esc(itemTitle(it)) + '">' +
      '<div><h3>' + esc(itemTitle(it)) + '</h3>' +
        '<p class="ci-sel">' + esc(itemSelection(it)) + '</p>' +
        '<p class="ci-price">' + taka(it.unitPrice * it.qty) +
          (it.qty > 1 ? ' <small>(' + taka(it.unitPrice) + ' × ' + it.qty + ')</small>' :
            (it.type === "product" ? ' <small>' + esc(T(p.unit)) + '</small>' : '')) + '</p>' +
        '<div class="ci-controls"><span class="qty">' +
          '<button type="button" data-act="cart-dec" data-key="' + esc(it.key) +
            '" aria-label="' + L("Decrease quantity","পরিমাণ কমান") + '">−</button>' +
          '<b aria-label="' + L("Quantity","পরিমাণ") + '">' + it.qty + '</b>' +
          '<button type="button" data-act="cart-inc" data-key="' + esc(it.key) +
            '" aria-label="' + L("Increase quantity","পরিমাণ বাড়ান") + '">+</button></span>' +
          '<button type="button" class="ci-remove" data-act="cart-remove" data-key="' +
            esc(it.key) + '">' + L("Remove","সরান") + '</button></div>' +
      '</div></div>';
  }).join("");
}
function cartFootHtml(){
  if (!state.cart.length) return "";
  var sub = cartSubtotal();
  return '<div class="row"><span>' + L("Subtotal · indicative","সাবটোটাল · আনুমানিক") +
      '</span><span>' + taka(sub) + '</span></div>' +
    '<div class="row member"><span>' + L("Members pay (10% off)","মেম্বাররা দেন (১০% ছাড়)") +
      '</span><span>' + taka(sub * 0.9) + '</span></div>' +
    '<div class="row total"><span>' + L("50% advance to confirm","নিশ্চিত করতে ৫০% অগ্রিম") +
      '</span><span>' + taka(sub * 0.5) + '</span></div>' +
    '<button type="button" class="btn cart-checkout" data-act="cart-checkout">' +
      L("Checkout","চেকআউট") + '</button>' +
    '<button type="button" class="btn ghost cart-continue" data-act="cart-close">' +
      L("Continue choosing","আরও বাছুন") + '</button>' +
    '<p class="order-note">' + L("Your cart is saved on this device. Final bill is confirmed by the showroom from stock and the technician\u2019s measurement.",
      "আপনার কার্ট এই ডিভাইসে সেভ থাকে। স্টক আর টেকনিশিয়ানের মাপ থেকে শোরুম চূড়ান্ত বিল নিশ্চিত করবে।") + '</p>';
}
function cartDrawerHtml(){
  return '<div class="cart-overlay' + (state.cartOpen ? " open" : "") +
      '" id="cartOverlay" data-act="cart-close" aria-hidden="true"></div>' +
    '<aside class="cart-drawer' + (state.cartOpen ? " open" : "") + '" id="cartDrawer" ' +
      'role="dialog" aria-modal="true" aria-label="' + L("Cart","কার্ট") + '"' +
      (state.cartOpen ? '' : ' aria-hidden="true"') + '>' +
      '<div class="cart-head"><div><h2>' + L("Your Cart","আপনার কার্ট") + '</h2>' +
        '<p id="cartHeadCount">' + cartCount() + " " +
          L(cartCount() === 1 ? "item selected" : "items selected","টি আইটেম বাছাই করা") + '</p></div>' +
        '<button type="button" class="cart-close" data-act="cart-close" aria-label="' +
          L("Close cart","কার্ট বন্ধ করুন") + '">×</button></div>' +
      '<div class="cart-body" id="cartBody">' + cartBodyHtml() + '</div>' +
      '<div class="cart-foot" id="cartFoot">' + cartFootHtml() + '</div>' +
    '</aside>';
}
function refreshCartDrawer(){
  var body = document.getElementById("cartBody"),
      foot = document.getElementById("cartFoot"),
      head = document.getElementById("cartHeadCount");
  if (body) body.innerHTML = cartBodyHtml();
  if (foot){ foot.innerHTML = cartFootHtml(); foot.style.display = state.cart.length ? "" : "none"; }
  if (head) head.textContent = cartCount() + " " +
    L(cartCount() === 1 ? "item selected" : "items selected","টি আইটেম বাছাই করা");
  updateCartBadge(false);
}
function setCartOpen(open){
  state.cartOpen = open;
  var drawer = document.getElementById("cartDrawer"),
      overlay = document.getElementById("cartOverlay");
  if (drawer){ drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", open ? "false" : "true"); }
  if (overlay) overlay.classList.toggle("open", open);
  document.documentElement.style.overflow = open ? "hidden" : "";
  if (open){
    refreshCartDrawer();
    var close = drawer && drawer.querySelector(".cart-close");
    if (close) close.focus({preventScroll:true});
  }
}
var cartToastTimer = 0;
function showCartToast(item){
  var old = document.getElementById("cartToast");
  if (old) old.remove();
  var toast = document.createElement("div");
  toast.id = "cartToast";
  toast.className = "cart-toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  var tick = document.createElement("span");
  tick.className = "ct-tick"; tick.setAttribute("aria-hidden", "true");
  tick.textContent = "\u2713";
  var msg = document.createElement("div");
  var head = document.createElement("b");
  head.textContent = L("Added to cart", "কার্টে যোগ হয়েছে") + " \u00b7 " + itemTitle(item);
  var sub = document.createElement("span");
  sub.textContent = L("Keep choosing \u2014 tap Cart above when you are ready.",
                      "আরও বাছতে থাকুন \u2014 তৈরি হলে উপরে কার্টে চাপ দিন।");
  msg.appendChild(head);
  msg.appendChild(document.createElement("br"));
  msg.appendChild(sub);
  toast.appendChild(tick);
  toast.appendChild(msg);
  document.body.appendChild(toast);
  requestAnimationFrame(function(){ toast.classList.add("show"); });
  clearTimeout(cartToastTimer);
  cartToastTimer = setTimeout(function(){
    toast.classList.remove("show");
    setTimeout(function(){ if (toast.parentNode) toast.remove(); }, 360);
  }, 2800);
}
/* Adding never opens or navigates to the cart: the badge counts up,
   the button and a small toast confirm, and the customer stays
   exactly where they are. The cart opens only from the header. */
function addToCart(item, btn){
  var found = null;
  state.cart.forEach(function(it){ if (it.key === item.key) found = it; });
  if (found) found.qty += item.qty; else state.cart.push(item);
  persistCart();
  updateCartBadge(true);
  refreshCartDrawer();
  showCartToast(item);
  if (btn){
    if (!btn.getAttribute("data-label")) btn.setAttribute("data-label", btn.textContent);
    btn.textContent = L("Added \u2713","যোগ হয়েছে \u2713");
    btn.classList.add("is-added");
    clearTimeout(btn._addedTimer);
    btn._addedTimer = setTimeout(function(){
      if (document.body.contains(btn)){
        btn.textContent = btn.getAttribute("data-label");
        btn.classList.remove("is-added");
      }
    }, 1600);
  }
}
function orderItems(){
  var ctx = state.orderContext;
  if (!ctx) return [];
  if (ctx.type === "cart") return state.cart.slice();
  if (ctx.type === "studio") return [studioCartItem(ctx.studio || studioSnapshot())];
  var p = byId(ctx.productId);
  return [productCartItem(p, ctx.colour || 0, ctx.off || 0)];
}
function areaLabel(area){
  var M = {dhaka:L("Inside Dhaka","ঢাকার ভেতরে"),
           chattogram:L("Chattogram","চট্টগ্রাম"),
           outside:L("Outside Dhaka & Chattogram","ঢাকা ও চট্টগ্রামের বাইরে"),
           pickup:L("Pickup from showroom","শোরুম থেকে নেব")};
  return M[area] || area;
}
function paymentLabel(method){
  var M = {bkash:"bKash", nagad:"Nagad",
           cash:L("Cash","নগদ টাকা"), card:L("Card","কার্ড")};
  return M[method] || method;
}
function orderSummaryHtml(items){
  var sub = cartSubtotal(items);
  return '<aside class="order-summary"><h2>' + L("Order summary","অর্ডারের সারাংশ") + '</h2>' +
    items.map(function(it){
      return '<div class="order-item" style="margin-top:18px"><img src="' + itemImage(it) +
          '" alt="' + esc(itemTitle(it)) + '">' +
        '<div><h3>' + esc(itemTitle(it)) + '</h3><p>' + esc(itemSelection(it)) + '</p>' +
          '<p><b>' + taka(it.unitPrice * it.qty) + '</b>' +
          (it.qty > 1 ? ' · ' + taka(it.unitPrice) + ' × ' + it.qty : '') + '</p></div></div>' +
        '<div class="order-rows">' + itemRows(it).map(function(r){
          return '<div class="row"><span class="k">' + esc(r[0]) + '</span>' +
            '<span class="v">' + esc(r[1]) + '</span></div>'; }).join("") + '</div>';
    }).join("") +
    '<div class="order-rows">' +
      '<div class="row"><span class="k">' + L("Subtotal · indicative","সাবটোটাল · আনুমানিক") +
        '</span><span class="v">' + taka(sub) + '</span></div>' +
      '<div class="row"><span class="k">' + L("Members pay (10% off)","মেম্বাররা দেন (১০% ছাড়)") +
        '</span><span class="v">' + taka(sub * 0.9) + '</span></div>' +
    '</div>' +
    '<div class="order-total"><span>' + L("50% advance","৫০% অগ্রিম") + '</span><b>' +
      taka(sub * 0.5) + '</b></div>' +
    '<p class="order-note">' + L("The showroom calls to confirm stock, measurement and the final bill. 50% advance confirms the order; delivery & fitting in 7 days after confirmation.",
      "শোরুম কল করে স্টক, মাপ আর চূড়ান্ত বিল নিশ্চিত করবে। ৫০% অগ্রিমে অর্ডার নিশ্চিত হয়; নিশ্চিতকরণের পর ৭ দিনে ডেলিভারি ও ফিটিং।") + '</p>' +
    '<a class="order-help" href="' + WA + '" target="_blank" rel="noopener">' +
      L("Need help? Ask on WhatsApp","সাহায্য লাগবে? WhatsApp এ জিজ্ঞাসা করুন") + '</a>' +
  '</aside>';
}
function orderHtml(){
  if (state.orderConfirmation) return orderConfirmationHtml(state.orderConfirmation);
  var items = orderItems(), f = state.orderForm;
  if (!items.length)
    return '<section class="order-sec"><div class="wrap"><div class="orders-empty">' +
      '<h2>' + L("Nothing to order yet","এখনো অর্ডার করার কিছু নেই") + '</h2>' +
      '<p class="lead">' + L("Choose a piece, or build your curtain in the Custom Studio first.",
        "একটি পিস বাছুন, কিংবা আগে কাস্টম স্টুডিওতে আপনার পর্দা বানান।") + '</p>' +
      '<button type="button" class="btn" data-act="cat" data-cat="all">' +
        L("Shop the Collection","কালেকশন দেখুন") + '</button></div></div></section>';
  var payBtns = [["bkash","bKash"],["nagad","Nagad"],
                 ["cash",L("Cash","নগদ টাকা")],["card",L("Card","কার্ড")]];
  return '<div class="pagehead"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("Order","অর্ডার") + '</p>' +
      '<h1>' + L("Place your order","আপনার অর্ডার করুন") + '</h1>' +
      '<p>' + L("Only the essentials. The showroom confirms everything else by phone.",
                "শুধু দরকারি তথ্যটুকু। বাকি সব শোরুম ফোনে নিশ্চিত করবে।") + '</p>' +
    '</div></div>' +
    '<section class="order-sec"><div class="wrap">' +
      '<button type="button" class="textlink order-back" data-act="order-back">' +
        L("Back","ফিরে যান") +
        ((state.orderContext || {}).type === "studio"
          ? '<span class="phone-back-label">' +
            L("change my curtain selections","আমার পর্দার বাছাই বদলান") + '</span>' : '') +
        '</button>' +
      '<div class="order-grid">' +
        '<form class="order-form" id="orderForm" novalidate>' +
          '<h2>' + L("Your details","আপনার তথ্য") + '</h2>' +
          '<p class="lead">' + L("Name, mobile and address, that is all we need to start.",
            "নাম, মোবাইল আর ঠিকানা, শুরু করতে এটুকুই লাগবে।") + '</p>' +
          '<div class="order-fields">' +
            '<div class="field"><label class="fl" for="oName">' + L("Your name","আপনার নাম") + ' *</label>' +
              '<input class="fi" id="oName" data-ofield="name" type="text" autocomplete="name" value="' +
                esc(f.name) + '"></div>' +
            '<div class="field"><label class="fl" for="oMobile">' + L("Mobile number","মোবাইল নম্বর") + ' *</label>' +
              '<input class="fi" id="oMobile" data-ofield="mobile" type="tel" autocomplete="tel" ' +
                'inputmode="tel" placeholder="01XXXXXXXXX" value="' + esc(f.mobile) + '"></div>' +
            '<div class="field wide"><label class="fl" for="oAddress">' + L("Delivery address","ডেলিভারির ঠিকানা") + ' *</label>' +
              '<textarea class="fi" id="oAddress" data-ofield="address" autocomplete="street-address" ' +
                'placeholder="' + L("House, road, area, district","বাসা, রোড, এলাকা, জেলা") + '">' +
                esc(f.address) + '</textarea></div>' +
            '<div class="field wide"><label class="fl" for="oArea">' + L("Delivery area","ডেলিভারির এলাকা") + ' *</label>' +
              '<select class="fi" id="oArea" data-ofield="area">' +
                [["dhaka",areaLabel("dhaka")],["chattogram",areaLabel("chattogram")],
                 ["outside",areaLabel("outside")],["pickup",areaLabel("pickup")]]
                .map(function(o){ return '<option value="' + o[0] + '"' +
                  (f.area === o[0] ? " selected" : "") + '>' + esc(o[1]) + '</option>'; }).join("") +
              '</select></div>' +
            '<div class="field wide"><label class="fl">' + L("Payment method","পেমেন্টের মাধ্যম") + ' *</label>' +
              '<div class="order-pay" role="group" aria-label="' + L("Payment method","পেমেন্টের মাধ্যম") + '">' +
                payBtns.map(function(o){
                  return '<button type="button" class="' + (f.payment === o[0] ? "on" : "") +
                    '" data-act="order-pay" data-val="' + o[0] + '" aria-pressed="' +
                    (f.payment === o[0]) + '">' + esc(o[1]) + '</button>'; }).join("") +
              '</div></div>' +
            '<div class="field wide"><label class="fl" for="oNote">' +
              L("Note (optional)","নোট (ঐচ্ছিক)") + '</label>' +
              '<textarea class="fi" id="oNote" data-ofield="note" rows="2" placeholder="' +
                L("Anything the showroom should know","শোরুমের জানা দরকার এমন কিছু") + '">' +
                esc(f.note) + '</textarea></div>' +
          '</div>' +
          '<button type="submit" class="btn order-place" data-act="place-order">' +
            L("Place Order","অর্ডার করুন") + '</button>' +
          '<p class="err" id="orderErr" role="alert"></p>' +
          '<p class="order-note">' + L("50% advance confirms the order after the showroom calls you. bKash, Nagad, cash and card are accepted; the rest is payable before delivery & fitting.",
            "শোরুমের কলের পর ৫০% অগ্রিমে অর্ডার নিশ্চিত হয়। বিকাশ, নগদ, নগদ টাকা ও কার্ড গ্রহণ করা হয়; বাকিটা ডেলিভারি ও ফিটিংয়ের আগে।") + '</p>' +
        '</form>' +
        orderSummaryHtml(items) +
      '</div></div></section>';
}
function recordRowsHtml(rec){
  var bn = state.lang === "bn";
  var rows = [
    [L("Customer","কাস্টমার"), rec.customer.name],
    [L("Mobile","মোবাইল"), rec.customer.mobile],
    [L("Address","ঠিকানা"), rec.customer.address],
    [L("Delivery area","ডেলিভারির এলাকা"), bn ? rec.customer.areaBn : rec.customer.areaEn],
    [L("Payment","পেমেন্ট"), bn ? rec.payment.labelBn : rec.payment.labelEn],
    [L("Status","অবস্থা"), L("New","নতুন")],
    [L("Subtotal · indicative","সাবটোটাল · আনুমানিক"), taka(rec.subtotal)],
    [L("Members pay (10% off)","মেম্বাররা দেন (১০% ছাড়)"), taka(rec.memberTotal)],
    [L("50% advance","৫০% অগ্রিম"), taka(rec.advance)]
  ];
  if (rec.note) rows.push([L("Note","নোট"), rec.note]);
  return '<div class="order-record-grid"><div class="order-rows">' +
    rows.slice(0, Math.ceil(rows.length / 2)).map(function(r){
      return '<div class="row"><span class="k">' + esc(r[0]) + '</span><span class="v">' +
        esc(r[1]) + '</span></div>'; }).join("") + '</div>' +
    '<div class="order-rows">' +
    rows.slice(Math.ceil(rows.length / 2)).map(function(r){
      return '<div class="row"><span class="k">' + esc(r[0]) + '</span><span class="v">' +
        esc(r[1]) + '</span></div>'; }).join("") + '</div></div>' +
    rec.items.map(function(it){
      return '<div class="order-item" style="margin-top:16px"><img src="' + it.image +
          '" alt="' + esc(bn ? it.titleBn : it.titleEn) + '">' +
        '<div><h3>' + esc(bn ? it.titleBn : it.titleEn) + '</h3><p>' +
          esc(bn ? it.selectionBn : it.selectionEn) + '</p>' +
          '<p><b>' + taka(it.lineTotal) + '</b> · ' + L("Quantity","পরিমাণ") + ' ' + it.qty +
          '</p></div></div>' +
        '<div class="order-rows">' + (bn ? it.rowsBn : it.rowsEn).map(function(r){
          return '<div class="row"><span class="k">' + esc(r[0]) + '</span><span class="v">' +
            esc(r[1]) + '</span></div>'; }).join("") + '</div>';
    }).join("");
}
function orderConfirmationHtml(rec){
  return '<section class="order-sec"><div class="wrap"><div class="order-confirm">' +
    '<div class="order-check" aria-hidden="true">✓</div>' +
    '<h2>' + L("Order received","অর্ডার পৌঁছেছে") + '</h2>' +
    '<p class="lead">' + L("Thank you, ","ধন্যবাদ, ") + esc(rec.customer.name) + '. ' +
      L("The showroom will call ","শোরুম কল করবে ") + esc(rec.customer.mobile) +
      L(" to confirm stock, measurement and the final bill. Your order is confirmed with 50% advance (",
        " নম্বরে, স্টক, মাপ আর চূড়ান্ত বিল নিশ্চিত করতে। ৫০% অগ্রিমে (") +
      taka(rec.advance) + L("); delivery & fitting follow in 7 days.",
        ") অর্ডার নিশ্চিত হয়; তারপর ৭ দিনে ডেলিভারি ও ফিটিং।") + '</p>' +
    '<span class="order-ref">' + L("Order","অর্ডার") + ' ' + esc(rec.number) + '</span>' +
    recordRowsHtml(rec) +
    '<div class="order-actions">' +
      '<button type="button" class="btn" data-act="go" data-view="orders">' +
        L("View Orders (Demo)","অর্ডার দেখুন (ডেমো)") + '</button>' +
      '<button type="button" class="btn ghost" data-act="cat" data-cat="all">' +
        L("Continue Shopping","আরও দেখুন") + '</button>' +
      '<a class="btn ghost" href="' + WA + '" target="_blank" rel="noopener">' +
        L("Ask on WhatsApp","WhatsApp এ জিজ্ঞাসা করুন") + '</a>' +
    '</div></div></div></section>';
}
function ordersHtml(){
  var head = '<div class="pagehead"><div class="wrap">' +
      '<p class="crumbs"><button data-act="go" data-view="home">' + L("Home","হোম") + '</button> · ' +
        L("Orders (Demo)","অর্ডার (ডেমো)") + '</p>' +
      '<h1>' + L("Orders","অর্ডার") + '</h1>' +
      '<p>' + L("Every order placed here appears below with its full details. Orders are saved on this device, so they are still here after a refresh, ready for the admin panel.",
                "এখানে করা প্রতিটি অর্ডার সব বিবরণসহ নিচে দেখা যাবে। অর্ডার এই ডিভাইসে সেভ থাকে, তাই রিফ্রেশ করলেও থেকে যাবে, অ্যাডমিন প্যানেলের জন্য তৈরি।") + '</p>' +
    '</div></div>';
  if (!state.orders.length)
    return head + '<section class="order-sec"><div class="wrap"><div class="orders-empty">' +
      '<h2>' + L("No orders yet","এখনো কোনো অর্ডার নেই") + '</h2>' +
      '<p class="lead">' + L("Place an order and it will appear here as a new order.",
        "একটি অর্ডার করুন, তা এখানে নতুন অর্ডার হিসেবে দেখা যাবে।") + '</p>' +
      '<button type="button" class="btn" data-act="cat" data-cat="all">' +
        L("Shop the Collection","কালেকশন দেখুন") + '</button></div></div></section>';
  return head + '<section class="order-sec"><div class="wrap"><div class="orders-list">' +
    state.orders.map(function(rec){
      var when = new Date(rec.createdAt);
      return '<article class="order-record"><div class="order-record-head"><div>' +
          '<h3>' + L("Order","অর্ডার") + ' ' + esc(rec.number) + '</h3>' +
          '<p class="order-note" style="margin-top:3px">' +
            esc(when.toLocaleString(state.lang === "bn" ? "bn-BD" : "en-GB")) + '</p></div>' +
          '<span class="order-status">' + L("New","নতুন") + '</span></div>' +
        recordRowsHtml(rec) + '</article>';
    }).join("") + '</div></div></section>';
}
function openOrder(ctx){
  state.orderContext = ctx;
  state.orderConfirmation = null;
  state.cartOpen = false;
  document.documentElement.style.overflow = "";
  if (ctx.type === "studio"){
    if (!state.orderForm.name) state.orderForm.name = state.studio.name || "";
    if (!state.orderForm.mobile) state.orderForm.mobile = state.studio.phone || "";
    if (!state.orderForm.note) state.orderForm.note = state.studio.note || "";
  }
  state.view = "order"; state.menu = false; state.info = null;
  render();
}
function placeOrder(){
  var f = state.orderForm, items = orderItems(), errors = [];
  var name = f.name.trim(), address = f.address.trim();
  var digits = f.mobile.replace(/\D/g, "");
  if (digits.indexOf("880") === 0) digits = digits.slice(2);
  if (name.length < 2) errors.push(["oName", L("Please add your name.","অনুগ্রহ করে আপনার নাম দিন।")]);
  if (!/^01[3-9]\d{8}$/.test(digits))
    errors.push(["oMobile", L("Please add a valid mobile number, like 01XXXXXXXXX.",
                               "সঠিক মোবাইল নম্বর দিন, যেমন 01XXXXXXXXX।")]);
  if (address.length < 10)
    errors.push(["oAddress", L("Please add your full delivery address.",
                                "আপনার পুরো ডেলিভারির ঠিকানা দিন।")]);
  if (!f.area) errors.push(["oArea", L("Please choose a delivery area.","ডেলিভারির এলাকা বাছুন।")]);
  if (!items.length) errors.push(["oName", L("Your order is empty.","আপনার অর্ডার খালি।")]);
  ["oName","oMobile","oAddress","oArea"].forEach(function(id){
    var el = document.getElementById(id);
    if (el) el.removeAttribute("aria-invalid");
  });
  var err = document.getElementById("orderErr");
  if (errors.length){
    if (err){ err.textContent = errors[0][1]; err.className = "err on"; }
    var first = document.getElementById(errors[0][0]);
    if (first){ first.setAttribute("aria-invalid","true"); first.focus(); }
    return;
  }
  if (err) err.className = "err";
  var sub = cartSubtotal(items);
  var number = "GF-" + Date.now().toString(36).toUpperCase().slice(-6);
  var rec = {
    id:number, number:number, createdAt:new Date().toISOString(), status:"New",
    source:state.orderContext.type,
    customer:{name:name, mobile:digits, address:address, area:f.area,
      areaEn:withLang("en", function(){ return areaLabel(f.area); }),
      areaBn:withLang("bn", function(){ return areaLabel(f.area); })},
    payment:{method:f.payment,
      labelEn:withLang("en", function(){ return paymentLabel(f.payment); }),
      labelBn:withLang("bn", function(){ return paymentLabel(f.payment); })},
    note:f.note.trim(),
    items:items.map(serializeItem),
    subtotal:sub, memberTotal:Math.round(sub * 0.9), advance:Math.round(sub * 0.5)
  };
  state.orders.unshift(rec);
  if (state.orders.length > 50) state.orders.length = 50;
  persistOrders();
  if (state.orderContext.type === "cart"){ state.cart = []; persistCart(); }
  state.orderConfirmation = rec;
  render();
}

/* ============================================================
   AI EMPLOYEE, trained on Gramsico's full company information
   (website_info + Profile, 20 Dec 2026) and curtain craft:
   room/light/privacy first, one question at a time, honest
   prices from the catalogue above, never a promise the
   showroom has not made. Bangla and English.
   ============================================================ */
var aiCtx = {name:"", room:"", light:"", budget:0, product:"", greeted:false, lastIntent:"", fallbacks:0,
             area:"", size:null, turns:0};

/* Local assistant only: measurement maths and typo-tolerant
   Bangla/Roman/English rules run in this page. Visitor chat text
   is never sent to an external AI endpoint from this static page. */
function aiLangEff(){ return state.aiLang || state.lang; }
function aiChips(){
  return aiLangEff() === "bn"
    ? ["বেডরুমে কোন পর্দা ভালো?", "৫ বাই ৭ জানালায় কত গজ কাপড়?", "দাম কেমন?", "ডেলিভারি কতদিনে?", "মেম্বারশিপে কী সুবিধা?"]
    : ["Which curtain for a bedroom?", "How much fabric for a 5 by 7 window?", "What are your prices?", "How fast is delivery?", "What does membership give me?"];
}
function aiWelcome(){
  return aiLangEff() === "bn" ? aiWelcomeBn() : aiWelcomeEn();
}
function aiWelcomeEn(){
  return "Assalamu alaikum, welcome to Gramsico Furnishing. How can I help you today?";
}
function aiWelcomeBn(){
  return "আসসালামু আলাইকুম, গ্রামসিকো ফার্নিশিংয়ে স্বাগতম। আজ কীভাবে সাহায্য করতে পারি?";
}
function aiLogHtml(){
  if (!state.ai.length) state.ai = [{who:"bot", text:aiWelcome()}];
  return state.ai.map(function(m){
    return '<div class="msg ' + m.who + '">' + esc(m.text) + '</div>';
  }).join("") + (state.aiBusy ? '<div class="msg bot typing">•••</div>' : '');
}
function aiRefresh(smooth){
  var log = document.getElementById("aiLog");
  if (!log) return;
  /* Rebuilding the log resets its scroll to the top, which read as
     a jump followed by a long laggy glide through the history.
     Hold the exact position across the rebuild, then glide only
     the short remaining distance to the newest message. */
  var prevTop = log.scrollTop;
  /* Once the visitor has spoken, the starter questions step aside
     (assistant page) so the conversation gets their space. */
  var card = log.parentNode;
  if (card && card.classList)
    card.classList.toggle("chatting",
      state.ai.some(function(m){ return m.who === "me"; }));
  log.innerHTML = aiLogHtml();
  log.scrollTop = prevTop;
  var reduce = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (smooth && !reduce && log.scrollTo){
    requestAnimationFrame(function(){
      try { log.scrollTo({top: log.scrollHeight, behavior: "smooth"}); }
      catch (e) { log.scrollTop = log.scrollHeight; }
    });
  } else {
    log.scrollTop = log.scrollHeight;
  }
}
function bnDigits(s){
  var map = {"০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9"};
  return s.replace(/[০-৯]/g, function(c){ return map[c]; });
}
function aiLangOf(q){
  if (/[\u0980-\u09FF]/.test(q)) return "bn";
  var t = " " + q.toLowerCase() + " ";
  var roman = [" porda"," pardar"," dam "," koto"," kotodin"," kobe"," amar "," apnar "," apni "," ami "," chai"," kinte"," kinbo"," janala"," kapor"," goj"," valo"," bhalo"," sundor"," rong "," kothay"," ache"," ase "," lagbe"," hobe"," jonno"," ghore"," ghorer"," showroom kothay"," delivery kotodin"," char "," offer ache"," map "," kivabe"," kibhabe"," bolen"," bolun"," dhonnobad"," assalamu"," walaikum"," bhai"," apu"," dekhi"," dekhte"," nibo"," nite"," korbo"," kore "," din "," taka"," kom dame"," beshi"," ektu"," tahole"," ar "," na "," ki "," ken "," sofa kapor"," bedsheet er"," carpet er"," kemon"," khobor"," khabor"," acho"," achen"," aso "," salam"," korcho"," korchen"," laglo"," pathabo"," janabo"," ekhon"," arekta"," tahole"," komano"," rong "," bujhlam"," asbo"," thaki"];
  var hits = 0;
  for (var i = 0; i < roman.length; i++) if (t.indexOf(roman[i]) !== -1) hits++;
  if (hits >= 2 || (hits >= 1 && /porda|janala|kapor|goj|kothay|kotodin|kinte|lagbe|kemon|khobor|khabor/.test(t))) return "roman";
  if (/\b(pord|janl|kapor|kapur|sosta|dorja|ucchota|prostho|foote|inchi|kom dam|valo hobe|konta|basay|eshe|niben|anben|bolben|diben|parben|lagabo|mile nai|kharap|korch|laglo|pathab|janab|arekta|tahole|bujhlam|asbo|thaki)\w*/.test(t)) return "roman";
  return "en";
}
function aiSay(en, bn, lang, rm){
  if (lang === "bn") return bn;
  if (lang === "roman") return rm || bn;
  return en;
}
function aiProductLine(p, isBn){
  return (isBn ? p.bn : p.en) + ", " + taka(p.price) + " " + (isBn ? p.unit.bn : p.unit.en) +
    (isBn ? " (আনুমানিক)" : " (indicative)") +
    (isBn ? ", মেম্বারদের জন্য " : ", members ") + taka(p.price * 0.9);
}
/* Typo tolerance: messy Bangla / Roman / English should still land.
   Common misspellings are folded to the canonical word first, then
   has() also allows one-letter slips on longer Latin words. */
function aiNormalize(s){
  var t = bnDigits(s.toLowerCase());
  var bnMap = [
    ["পর্দ্দা","পর্দা"],["পরদা","পর্দা"],["পর্দার","পর্দা"],["জানলা","জানালা"],
    ["কাপর","কাপড়"],["কাপড়","কাপড়"],["কমদাম","কম দাম"],["কমখরচ","কম খরচ"],
    ["ইনচি","ইঞ্চি"],["উচ্ছতা","উচ্চতা"],["প্রস্ত","প্রস্থ"],
    ["চওরা","চওড়া"],["গজ্জ","গজ"],["কোন্টা","কোনটা"],["কোনটি","কোনটা"],
    ["কতো","কত"],["বায়","বাই"],["ফিট","ফুট"],
    ["বেডরুমে","বেডরুম"],["ঘরের","ঘর"],["জানালায়","জানালা"],["দরজায়","দরজা"],
  ];
  bnMap.forEach(function(pair){ t = t.split(pair[0]).join(pair[1]); });
  var wordMap = {
    pordaa:"porda", parda:"porda", pardaa:"porda", janla:"janala", janalaa:"janala",
    kapoor:"kapor", kapurr:"kapor", kapur:"kapor", dorza:"dorja", dorjaa:"dorja",
    curtian:"curtain", curtin:"curtain", curten:"curtain", windw:"window", wndow:"window",
    cheep:"cheap", cheper:"cheaper", cheapr:"cheaper", sosta:"sosta", sostha:"sosta",
    measurment:"measurement", mesurment:"measurement", hight:"height", heigth:"height",
    widht:"width", wth:"width", lengt:"length", lenght:"length", foots:"feet", fot:"foot",
    inci:"inch", inchh:"inch", bst:"best", bestt:"best", valoo:"valo", bhaloo:"bhalo",
    gojj:"goj", lagbee:"lagbe", chaai:"chai", ucchotaa:"ucchota", prosthoo:"prostho",
    damm:"dam", kotto:"koto", prce:"price", prise:"price", budjet:"budget", bajet:"budget"
  };
  t = t.replace(/[a-z]+/g, function(w){ return wordMap[w] || w; });
  /* number words -> digits, Bangla / Roman / English */
  var numWords = [
    ["সাড়ে","halfplus"],["এগারো","11"],["বারো","12"],["দশ","10"],["নয়","9"],["আট","8"],
    ["সাত","7"],["ছয়","6"],["পাঁচ","5"],["চার","4"],["তিন","3"],["দুই","2"],["এক","1"]
  ];
  numWords.forEach(function(pair){
    t = t.replace(new RegExp("(^|[\\s,])" + pair[0] + "(?=$|[\\s,])", "g"), "$1" + pair[1]);
  });
  t = t.replace(/halfplus\s+(\d+(?:\.\d+)?)/g, function(m, n){ return String(parseFloat(n) + 0.5); });
  var enNums = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,
    ek:1,dui:2,tin:3,char:4,pach:5,panch:5,choy:6,shat:7,sat:7,aat:8,noy:9,dosh:10,egaro:11,baro:12};
  t = t.replace(/[a-z]+/g, function(w){ return enNums[w] !== undefined ? String(enNums[w]) : w; });
  return t;
}
function aiEdit(a, b){
  if (Math.abs(a.length - b.length) > 2) return 99;
  var prev = [], i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++){
    var cur = [i];
    for (j = 1; j <= b.length; j++)
      cur[j] = Math.min(prev[j] + 1, cur[j-1] + 1, prev[j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
function aiFmt(n, lang){
  var s = (Math.round(n * 100) / 100).toString();
  if (lang !== "bn") return s;
  var map = {"0":"০","1":"১","2":"২","3":"৩","4":"৪","5":"৫","6":"৬","7":"৭","8":"৮","9":"৯",".":"."};
  return s.replace(/[0-9.]/g, function(c){ return map[c]; });
}
/* Parse a size in any messy form: "৫ ফুট ৬ ইঞ্চি প্রস্থ, ৭ ফুট উচ্চতা",
   "5 ft 6 in by 7 ft", "5'6\" x 7'", "pach by sat", "height 7 length..." */
function aiParseSize(q){
  function ftIn(str){
    var m = str.match(/(\d+(?:\.\d+)?)\s*(?:'|ft|feet|foot|foote|ফুট|foote|fut)?\s*(?:(\d+(?:\.\d+)?)\s*(?:"|in|inch|inches|inchi|ইঞ্চি|inchi))?/);
    if (!m) return null;
    var v = parseFloat(m[1]) + (m[2] ? parseFloat(m[2]) / 12 : 0);
    return v > 0 && v < 40 ? v : null;
  }
  var dimPat = "(\\d+(?:\\.\\d+)?\\s*(?:'|ft|feet|foot|foote|ফুট)?\\s*(?:\\d+(?:\\.\\d+)?\\s*(?:\"|in|inch|inches|inchi|ইঞ্চি))?)";
  var wAfter = q.match(new RegExp(dimPat + "\\s*(?:প্রস্থ|চওড়া|wide|prostho|chowra)"));
  var hAfter = q.match(new RegExp(dimPat + "\\s*(?:উচ্চতা|দৈর্ঘ্য|লম্বা|high|height|length|long|ucchota|doirgho|lomba)"));
  var wLabel = wAfter || q.match(/(?:প্রস্থ|চওড়া|width|wide|prostho|chowra)[^0-9]{0,14}(\d+(?:\.\d+)?\s*(?:'|ft|feet|foot|foote|ফুট)?\s*(?:\d+(?:\.\d+)?\s*(?:"|in|inch|inches|inchi|ইঞ্চি))?)/);
  var hLabel = hAfter || q.match(/(?:উচ্চতা|দৈর্ঘ্য|লম্বা|height|length|long|ucchota|doirgho|lomba)[^0-9]{0,14}(\d+(?:\.\d+)?\s*(?:'|ft|feet|foot|foote|ফুট)?\s*(?:\d+(?:\.\d+)?\s*(?:"|in|inch|inches|inchi|ইঞ্চি))?)/);
  if (wLabel || hLabel)
    return {w: wLabel ? ftIn(wLabel[1]) : null, h: hLabel ? ftIn(hLabel[1]) : null, labelled:true};
  var pair = q.match(/(\d+(?:\.\d+)?\s*(?:'|ft|feet|foot|foote|ফুট)?\s*(?:\d+(?:\.\d+)?\s*(?:"|in|inch|inches|inchi|ইঞ্চি))?)\s*(?:x|×|by|বাই|\*)\s*(\d+(?:\.\d+)?\s*(?:'|ft|feet|foot|foote|ফুট)?\s*(?:\d+(?:\.\d+)?\s*(?:"|in|inch|inches|inchi|ইঞ্চি))?)/);
  if (pair) return {w: ftIn(pair[1]), h: ftIn(pair[2]), labelled:false};
  var single = q.match(/(\d+(?:\.\d+)?)\s*(?:'|ft|feet|foot|foote|ফুট)\s*(?:(\d+(?:\.\d+)?)\s*(?:"|in|inch|inches|inchi|ইঞ্চি))?/);
  if (single) return {w: parseFloat(single[1]) + (single[2] ? parseFloat(single[2]) / 12 : 0),
                      h: null, labelled:false, single:true};
  return null;
}
function aiAnswer(raw){
  var q0 = raw.trim();
  var q = aiNormalize(q0);
  var lang = aiLangOf(q0);
  var isBn = lang !== "en";
  var S = function(en, bn, rm){ return aiSay(en, bn, lang, rm); };
  var qTokens = q.split(/[^a-z0-9]+/).filter(Boolean);
  function has(){
    for (var i=0;i<arguments.length;i++){
      var t = arguments[i].trim();
      if (/^[a-z0-9 %]+$/.test(t)){
        var re = new RegExp("(^|[^a-z])" + t.replace(/ /g,"\\s+") + "(s|es)?([^a-z]|$)");
        if (re.test(q)) return true;
        /* one wrong letter in a longer word still counts */
        if (t.indexOf(" ") === -1 && t.length >= 5){
          var tol = t.length >= 8 ? 2 : 1;
          for (var k=0;k<qTokens.length;k++)
            if (qTokens[k].length >= 4 && aiEdit(qTokens[k], t) <= tol) return true;
        }
      } else if (q.indexOf(t) !== -1) return true;
    }
    return false;
  }

  /* remember the person */
  var nameMatch = q0.match(/(?:my name is|i am|i'm|আমার নাম|নাম হচ্ছে)\s+([A-Za-z\u0980-\u09FF]{2,24})/i);
  if (nameMatch && !has("looking","searching","interested","খুঁজ","চাই")) aiCtx.name = nameMatch[1];
  var hello = aiCtx.name ? (isBn ? aiCtx.name + ", " : aiCtx.name + ", ") : "";

  /* remember the room / light / budget */
  if (has("bedroom","বেডরুম","শোবার","ঘুমের ঘর")) aiCtx.room = "bedroom";
  else if (has("drawing","ড্রয়িং","ড্রইং")) aiCtx.room = "drawing";
  else if (has("living","লিভিং","বসার ঘর")) aiCtx.room = "living";
  else if (has("office","অফিস","studio","স্টুডিও")) aiCtx.room = "office";
  else if (has("kids","children","baby","বাচ্চা","শিশু")) aiCtx.room = "kids";
  else if (has("kitchen","রান্নাঘর","dining","ডাইনিং","balcony","বারান্দা","prayer","নামাজ")) aiCtx.room = "living";
  else if (has("door","দরজা","dorja")) aiCtx.room = "door";
  if (has("west","পশ্চিম","too much sun","কড়া রোদ","প্রচণ্ড রোদ","প্রচুর রোদ","বেশি রোদ","রোদ আসে","রোদ লাগে","hot","গরম","heat","rod ashe","gorom")) aiCtx.light = "bright";
  else if (has("dark room","অন্ধকার ঘর","sleep","ঘুমাতে","night shift","দিনে ঘুম")) aiCtx.light = "dark";
  else if (has("soft light","নরম আলো","calm","শান্ত")) aiCtx.light = "soft";
  var budgetMatch = q.match(/(?:budget|বাজেট|within|মধ্যে|under|সর্বোচ্চ|moddhe)\D{0,12}(\d{3,7})/) ||
                    q.match(/(\d{3,7})\s*(?:টাকা|taka|tk)?\s*(?:র মধ্যে|এর মধ্যে|মধ্যে|moddhe|er moddhe|budget|বাজেট)/);
  if (budgetMatch) aiCtx.budget = parseInt(budgetMatch[1], 10);
  aiCtx.turns++;
  if (has("mirpur","মিরপুর")) aiCtx.area = "mirpur";
  else if (has("elephant road","এলিফ্যান্ট")) aiCtx.area = "elephant";
  else if (has("chattogram","চট্টগ্রাম","chittagong","gec")) aiCtx.area = "chattogram";
  else if (has("dhaka","ঢাকা","uttara","উত্তরা","dhanmondi","ধানমন্ডি","banani","গুলশান","gulshan","mohammadpur","মোহাম্মদপুর","badda","বাড্ডা","jatrabari","যাত্রাবাড়ী")) aiCtx.area = "dhaka";

  /* measurement maths, exact size, concrete fabric, named option.
     Handles feet+inches, Bangla/Roman number words, labelled
     width/height in either order, door or window, cheap/best ask. */
  var cheapAsk = has("cheap","cheaper","cheapest","সস্তা","কম দাম","কম খরচ","কমের মধ্যে","কম বাজেট","sosta","kom dam","kom dame","kom khoroch","kom khoroche","কম দামে","কম খরচে","komer moddhe","low price","budget friendly","সাশ্রয়ী","হালকা দাম");
  var bestAsk = has("best","কোনটা ভালো","কোনটা সেরা","সেরা কোনটা","valo hobe","bhalo hobe","ভালো হবে","which is better","konta valo","konta bhalo");
  var size = aiParseSize(q);
  var sizeContext = has("yard","গজ","goj","fabric","কাপড়","kapor","window","জানালা","janala","curtain","পর্দা","porda","door","দরজা","dorja","how much","কত","koto","measure","মাপ","map","need","লাগবে","lagbe","cost","দাম","dam","price","খরচ","feet","ফুট","foot","inch","ইঞ্চি") || cheapAsk || bestAsk;
  if (size && size.w && sizeContext){
    var w = size.w, hgt = size.h;
    aiCtx.size = {w:w, h:hgt};
    var yards = Math.max(1, Math.ceil(w)); /* Gramsico rule: 1 yard per foot of width */
    var panels = w < 2.5 ? 1 : 2;
    var folds = Math.max(6, Math.round(w * 1.6 / 2) * 2);
    var isDoor = has("door","দরজা","dorja") || aiCtx.room === "door";
    var openingBn = isDoor ? "দরজা" : "জানালা";
    var openingEn = isDoor ? "door" : "window";
    var openingRm = isDoor ? "dorja" : "janala";
    /* named pick: cheaper ask gets our lowest-priced heavy options,
       bedroom/dark gets blackout, otherwise room-appropriate */
    var pick, alt;
    if (aiCtx.budget && aiCtx.budget >= 500 && aiCtx.budget <= 4000){
      pick = PRODUCTS.filter(function(p){ return p.fabric && p.cat !== "sofa" && p.price <= aiCtx.budget; })
        .sort(function(a,b){ return b.price - a.price; })[0] || byId("sheer");
      alt = byId("sheer");
    } else if (cheapAsk && (aiCtx.room === "bedroom" || aiCtx.light === "dark")){
      pick = byId("blackout"); alt = byId("sheer");
    } else if (cheapAsk){
      pick = byId("neutralnew"); alt = byId("sheer");
    } else if (aiCtx.room === "bedroom" || aiCtx.light === "dark"){
      pick = byId("blackout"); alt = byId("sheer");
    } else if (aiCtx.room === "drawing"){
      pick = byId("gold"); alt = byId("c9722");
    } else if (aiCtx.product && byId(aiCtx.product).fabric){
      pick = byId(aiCtx.product); alt = byId("sheer");
    } else {
      pick = byId("c9722"); alt = byId("neutralnew");
    }
    if (alt.id === pick.id) alt = byId("neutralnew");
    var cost = yards * pick.price, altCost = yards * alt.price;
    aiCtx.lastIntent = "measure"; aiCtx.product = pick.id;
    var wTxt = aiFmt(w, lang), hTxt = hgt ? aiFmt(hgt, lang) : "";
    var yTxt = aiFmt(yards, lang), pTxt = aiFmt(panels, lang), fTxt = aiFmt(folds, lang);
    var whyBn = cheapAsk
      ? (pick.id === "blackout"
          ? "কম দামের মধ্যে এটাই সবচেয়ে কাজের, ভারী কাপড়ে ঘর অন্ধকার ও ঠান্ডা থাকবে, ঘুমের জন্য ভালো।"
          : "কম দামের মধ্যে এটাই সবচেয়ে ভালো বাছাই, বেজ, ধূসর, ক্রিম রঙে পাওয়া যায়, প্রায় সব ঘরের দেয়ালের সঙ্গে মানিয়ে যায়, আর কাপড়টা হালকা নয় বলে ভাঁজ সুন্দর পড়ে।")
      : (pick.id === "blackout"
          ? "বেডরুমের জন্য এটা ভালো, ঘর অন্ধকার ও শান্ত থাকবে।"
          : "এই মাপে কাপড়টার ভাঁজ সুন্দর পড়বে আর ঘরটা পরিপাটি লাগবে।");
    var whyEn = cheapAsk
      ? (pick.id === "blackout"
          ? "At the lower price this is the most useful choice, heavy cloth keeps the room dark and cool for sleep."
          : "At the lower price this is the best choice, beige, grey and cream colourways suit almost any wall, and the cloth has enough body for clean folds.")
      : (pick.id === "blackout"
          ? "For a bedroom this keeps the room dark and quiet."
          : "At this size the cloth falls in clean, even folds.");
    var whyRm = cheapAsk
      ? "Kom damer moddhe etai shobcheye valo bachai, beige, dhusor, cream ronge pawa jay, pray shob ghorer deyaler sathe maniye jay, ar kaporta halka noy bole vaj sundor pore."
      : "Ei mape kaportar vaj sundor porbe ar ghorta poripati lagbe.";
    var sizeBn = wTxt + " ফুট প্রস্থ" + (hgt ? " × " + hTxt + " ফুট উচ্চতার " : " প্রস্থের ") + openingBn;
    var sizeEn = wTxt + " ft wide" + (hgt ? " × " + hTxt + " ft high " : " ") + openingEn;
    var sizeRm = wTxt + " foot prostho" + (hgt ? " x " + hTxt + " foot ucchotar " : " prosther ") + openingRm;
    var doorNoteBn = isDoor ? " দরজায় আইলেট রিং দিলে পর্দা সহজে সরবে, আর দৈর্ঘ্য মেঝের সামান্য ওপরে রাখলে চলাচলে আটকাবে না।" : "";
    var doorNoteEn = isDoor ? " Eyelet rings will let it slide easily on a door, and finishing just above the floor keeps it clear of your feet." : "";
    var doorNoteRm = isDoor ? " Dorjay eyelet ring dile porda shohoje sorbe, ar doirgho mejher samanno opore rakhle cholachole atkabe na." : "";
    return S(
      hello + "thank you, I have worked it out for your " + sizeEn + ". Our standard is 1 yard of fabric per foot of width, so you need " +
        yTxt + " yards, made as " + pTxt + (panels === 1 ? " panel" : " panels") + " with about " + fTxt + " folds each." + doorNoteEn +
        "\nMy suggestion: " + pick.en + " at " + taka(pick.price) + "/yard (indicative), " + whyEn +
        " For " + yTxt + " yards that is about " + taka(cost) + " (indicative), or " + taka(cost * 0.9) + " with the 10% member rate." +
        "\nIf you want to spend less, " + alt.en + " at " + taka(alt.price) + "/yard (indicative) comes to about " + taka(altCost) +
        " for the same " + yTxt + " yards" + (alt.id === "sheer" ? ", it keeps daylight and privacy, though alone it will not block strong sun or night time view." : ".") +
        "\nThe showroom confirms the final rate from the technician's measurement before cutting. Would you like me to keep the colour beige, grey or cream for this one?",
      hello + "ধন্যবাদ, আপনার " + sizeBn + "র হিসাবটা করে দিচ্ছি। আমাদের স্ট্যান্ডার্ড হলো প্রস্থের প্রতি ফুটে ১ গজ কাপড়, অর্থাৎ আপনার লাগবে " +
        yTxt + " গজ, " + pTxt + "টি প্যানেলে, প্রতিটিতে প্রায় " + fTxt + "টি ভাঁজ।" + doorNoteBn +
        "\nআমার পরামর্শ: " + pick.bn + ", প্রতি গজ " + taka(pick.price) + " (আনুমানিক)। " + whyBn +
        " " + yTxt + " গজে আনুমানিক খরচ পড়বে প্রায় " + taka(cost) + ", মেম্বারদের ১০% ছাড়ে " + taka(cost * 0.9) + "।" +
        "\nআরও কম খরচ চাইলে " + alt.bn + " নিতে পারেন, প্রতি গজ " + taka(alt.price) + " (আনুমানিক), একই " + yTxt + " গজে প্রায় " + taka(altCost) +
        (alt.id === "sheer" ? "। এতে দিনের আলো আর গোপনীয়তা থাকবে, তবে একা কড়া রোদ বা রাতের দৃষ্টি পুরোপুরি আটকাবে না।" : "।") +
        "\nকাটার আগে টেকনিশিয়ানের মাপ থেকে শোরুম চূড়ান্ত রেট নিশ্চিত করে দেবে। এই পর্দার রঙটা বেজ, ধূসর নাকি ক্রিম রাখব, বলবেন?",
      hello + "dhonnobad, apnar " + sizeRm + " hisabta kore dicchi. Amader standard holo prosther proti foote 1 goj kapor, orthat apnar lagbe " +
        yTxt + " goj, " + pTxt + "ti panel e, protitite pray " + fTxt + "ti vaj." + doorNoteRm +
        "\nAmar poramorsho: " + pick.en + ", proti goj " + taka(pick.price) + " (anumanik). " + whyRm +
        " " + yTxt + " goje anumanik khoroch porbe pray " + taka(cost) + ", memberder 10% chare " + taka(cost * 0.9) + "." +
        "\nAro kom khoroch chaile " + alt.en + " nite paren, proti goj " + taka(alt.price) + " (anumanik), eki " + yTxt + " goje pray " + taka(altCost) + "." +
        "\nKatar age technician er map theke showroom churanto rate nishchit kore dibe. Ei pordar rongta beige, dhusor naki cream rakhbo, bolben?");
  }
  if (size && !size.w && size.h && sizeContext){
    aiCtx.lastIntent = "measure";
    return S("Thank you, I have the height, " + aiFmt(size.h, lang) + " ft. Fabric quantity follows the width (1 yard per foot of width), so may I know the width in feet and inches? For example, 5 ft 6 in wide × " + aiFmt(size.h, lang) + " ft high would take 6 yards.",
      "ধন্যবাদ, উচ্চতাটা পেয়েছি, " + aiFmt(size.h, lang) + " ফুট। কাপড়ের পরিমাণটা প্রস্থ অনুযায়ী হয় (প্রস্থের প্রতি ফুটে ১ গজ), তাই প্রস্থটা ফুট ইঞ্চিতে বলবেন? যেমন ৫ ফুট ৬ ইঞ্চি প্রস্থ × " + aiFmt(size.h, lang) + " ফুট উচ্চতা হলে লাগবে ৬ গজ।",
      "Dhonnobad, ucchotata peyechi, " + aiFmt(size.h, lang) + " foot. Kapor er porimanta prostho onujayi hoy (prosther proti foote 1 goj), tai prosthota foot-inch e bolben? Jemon 5 foot 6 inch prostho x " + aiFmt(size.h, lang) + " foot ucchota hole lagbe 6 goj.");
  }

  /* ---- conversation memory: follow-ups a person would understand ---- */
  if (has("arekta option","আরেকটা অপশন","another option","onno option","অন্য অপশন","aro option","আরও অপশন","onno kichu","অন্য কিছু দেখান","arekta dekhan","আরেকটা দেখান")){
    var altPick = aiCtx.product === "sheer" ? byId("neutralnew")
      : aiCtx.room === "bedroom" ? byId("sheer")
      : aiCtx.room === "drawing" ? byId("c9722") : byId("sheer");
    if (altPick.id === aiCtx.product) altPick = byId("neutralnew");
    aiCtx.product = altPick.id; aiCtx.lastIntent = "recommend";
    return S(hello + "of course, another good direction is " + altPick.en + " at " + taka(altPick.price) +
      "/yard (indicative), members " + taka(altPick.price * 0.9) + ". " +
      (altPick.id === "sheer" ? "It keeps the daylight and your privacy, and pairs beautifully in front of a heavier panel at night."
                              : "The colourways are easy to live with and the folds fall cleanly.") +
      (aiCtx.size ? " For your " + aiFmt(aiCtx.size.w, lang) + " ft width that is " + aiFmt(Math.ceil(aiCtx.size.w), lang) +
        " yards, about " + taka(Math.ceil(aiCtx.size.w) * altPick.price) + " (indicative)."
                  : " What is the window width and height? I will price it for your room."),
      hello + "অবশ্যই, আরেকটা ভালো দিক হলো " + altPick.bn + ", প্রতি গজ " + taka(altPick.price) +
      " (আনুমানিক), মেম্বারদের জন্য " + taka(altPick.price * 0.9) + "। " +
      (altPick.id === "sheer" ? "দিনের আলো আর গোপনীয়তা দুটোই থাকে, রাতে ভারী প্যানেলের সামনে খুব সুন্দর মানায়।"
                              : "রঙগুলো সহজে মানিয়ে যায় আর ভাঁজও পরিষ্কার পড়ে।") +
      (aiCtx.size ? " আপনার " + aiFmt(aiCtx.size.w, lang) + " ফুট প্রস্থে লাগবে " + aiFmt(Math.ceil(aiCtx.size.w), lang) +
        " গজ, আনুমানিক প্রায় " + taka(Math.ceil(aiCtx.size.w) * altPick.price) + "।"
                  : " জানালার প্রস্থ আর উচ্চতা কত, বলবেন? আপনার ঘরের হিসাবটা করে দিচ্ছি।"),
      hello + "obosshoi, arekta valo dik holo " + altPick.en + ", proti goj " + taka(altPick.price) +
      " (anumanik), memberder jonno " + taka(altPick.price * 0.9) + "." +
      (aiCtx.size ? " Apnar " + aiFmt(aiCtx.size.w, lang) + " foot prosthe lagbe " + aiFmt(Math.ceil(aiCtx.size.w), lang) +
        " goj, anumanik pray " + taka(Math.ceil(aiCtx.size.w) * altPick.price) + "."
                  : " Janalar prostho ar ucchota koto, bolben? Apnar ghorer hisabta kore dicchi."));
  }
  if (aiCtx.size && aiCtx.product &&
      has("tahole koto","তাহলে কত","total koto","মোট কত","mot koto","dam koto hobe","দাম কত হবে","khoroch koto","খরচ কত","tahole dam","তাহলে দাম")){
    var fp = byId(aiCtx.product), fy = Math.max(1, Math.ceil(aiCtx.size.w));
    return S(hello + "for your " + aiFmt(aiCtx.size.w, lang) + " ft width, " + fp.en + " takes " + aiFmt(fy, lang) +
      " yards at " + taka(fp.price) + "/yard (indicative), about " + taka(fy * fp.price) + " in total, or " +
      taka(fy * fp.price * 0.9) + " with the 10% member rate. The showroom confirms the final figure from the technician's measurement. Shall we keep this one, or look at a colour together?",
      hello + "আপনার " + aiFmt(aiCtx.size.w, lang) + " ফুট প্রস্থে " + fp.bn + " লাগবে " + aiFmt(fy, lang) +
      " গজ, প্রতি গজ " + taka(fp.price) + " (আনুমানিক), মোট আনুমানিক প্রায় " + taka(fy * fp.price) +
      ", মেম্বারদের ১০% ছাড়ে " + taka(fy * fp.price * 0.9) + "। টেকনিশিয়ানের মাপ থেকে শোরুম চূড়ান্ত হিসাবটা নিশ্চিত করে দেবে। এটাই রাখব, নাকি একসঙ্গে রঙটা দেখব?",
      hello + "apnar " + aiFmt(aiCtx.size.w, lang) + " foot prosthe " + fp.en + " lagbe " + aiFmt(fy, lang) +
      " goj, proti goj " + taka(fp.price) + " (anumanik), mot anumanik pray " + taka(fy * fp.price) +
      ", memberder 10% chare " + taka(fy * fp.price * 0.9) + ". Technician er map theke showroom churanto hisabta nishchit kore dibe. Etai rakhbo, naki eksathe rongta dekhbo?");
  }
  if (aiCtx.product && has("rong ki ki","রঙ কী কী","রঙ কি কি","colour ki ki","colors ache","colours ache","ki ki rong","কী কী রঙ") &&
      !has("wall","দেয়াল","deyal")){
    var cp = byId(aiCtx.product);
    return S(hello + cp.en + " comes in " + cp.colours.map(function(c){ return c.en; }).join(", ") +
      ". On its page, tapping a colour changes the photo, so you can see each one properly. Which of those sits best with your room?",
      hello + cp.bn + " পাওয়া যায় " + cp.colours.map(function(c){ return c.bn; }).join(", ") +
      " রঙে। এর পেজে রঙে ছোঁয়া দিলেই ছবি বদলে যাবে, প্রতিটা ঠিকমতো দেখতে পারবেন। কোনটা আপনার ঘরের সঙ্গে সবচেয়ে মানাবে বলে মনে হচ্ছে?",
      hello + cp.en + " pawa jay " + cp.colours.map(function(c){ return c.en; }).join(", ") +
      " ronge. Er page e ronge choya dilei chobi bodle jabe. Konta apnar ghorer sathe shobcheye manabe bole mone hocche?");
  }
  if (has("eta valo hobe","এটা ভালো হবে","eta ki thik","এটা কি ঠিক","thik hobe to","ঠিক হবে তো","cholbe to","চলবে তো","manabe to","মানাবে তো","eta nile","এটা নিলে")){
    var ap = aiCtx.product ? byId(aiCtx.product) : null;
    return S(hello + "yes, I think you will be happy with " + (ap ? ap.en : "that choice") +
      (aiCtx.room ? " in the " + aiCtx.room : "") +
      ", it is a choice our customers rarely regret, and the technician measures again before cutting so the fit is right. " +
      (aiCtx.size ? "Shall I note the colour you like, so the showroom keeps it ready?"
                  : "Give me the width and height and I will confirm the quantity and cost before you decide."),
      hello + "হ্যাঁ, " + (ap ? ap.bn : "এই বাছাইটা") + " নিয়ে আপনি খুশি হবেন বলেই মনে হয়, কাস্টমাররা এই বাছাইয়ে খুব কমই আফসোস করেন, আর কাটার আগে টেকনিশিয়ান আবার মাপ নেন বলে ফিটটা ঠিক থাকে। " +
      (aiCtx.size ? "পছন্দের রঙটা নোট করে রাখব, যাতে শোরুম তৈরি রাখতে পারে?"
                  : "প্রস্থ আর উচ্চতাটা বলুন, সিদ্ধান্তের আগেই পরিমাণ আর খরচটা নিশ্চিত করে দিচ্ছি।"),
      hello + "hya, " + (ap ? ap.en : "ei bachaita") + " niye apni khushi hoben bolei mone hoy, customerra ei bachaiye khub komi afsos koren, ar katar age technician abar map nen bole fitta thik thake. " +
      (aiCtx.size ? "Pochonder rongta note kore rakhbo, jate showroom toiri rakhte pare?"
                  : "Prostho ar ucchotata bolun, siddhanter agei poriman ar khorochta nishchit kore dicchi."));
  }
  if (has("komano jabe","কমানো যাবে","last price","শেষ দাম","shesh dam","ektu kom","একটু কম","discount hobe","ছাড় হবে","kom hobe na","কম হবে না","dam beshi","দাম বেশি","dam onek","দাম অনেক")){
    var np = aiCtx.product ? byId(aiCtx.product) : null;
    return S(hello + "I will be honest with you, our rates are already kept fair, so there is no bargaining game here. What I can do is the real saving: members take a straight 10% off" +
      (np ? ", so " + np.en + " comes to " + taka(np.price * 0.9) + "/yard instead of " + taka(np.price) : " every order") +
      ". Registration is just your name and mobile on this page. Shall I work out your total with the member rate?",
      hello + "সৎভাবে বলছি, আমাদের রেট আগে থেকেই ন্যায্য রাখা, তাই এখানে দর কষাকষির খেলা নেই। আসল সাশ্রয়টা আমি করে দিতে পারি: মেম্বাররা সরাসরি ১০% ছাড় পান" +
      (np ? ", অর্থাৎ " + np.bn + " প্রতি গজ " + taka(np.price) + "-এর বদলে " + taka(np.price * 0.9) : " প্রতিটি অর্ডারে") +
      "। রেজিস্ট্রেশন শুধু এই পেজে নাম আর মোবাইল। মেম্বার রেটে আপনার মোট হিসাবটা করে দেব?",
      hello + "shotbhabe bolchi, amader rate age thekei nyajjo rakha, tai ekhane dor koshakoshir khela nei. Ashol sashroyta ami kore dite pari: memberra shorashori 10% char pan" +
      (np ? ", orthat " + np.en + " proti goj " + taka(np.price) + " er bodle " + taka(np.price * 0.9) : " protiti order e") +
      ". Registration shudhu ei page e naam ar mobile. Member rate e apnar mot hisabta kore dibo?");
  }
  if (has("kalke asbo","কালকে আসব","kal asbo","কাল আসব","showroom e asbo","শোরুমে আসব","visit korbo","ভিজিট করব","ghure jabo","ঘুরে যাব","aste chai","আসতে চাই","kokhon asbo","কখন আসব")){
    var near = aiCtx.area === "chattogram" ? S("Chattogram GEC More showroom, open 10am to 9pm (closed Friday)","চট্টগ্রাম GEC মোড়ের শোরুম, সকাল ১০টা থেকে রাত ৯টা (শুক্রবার বন্ধ)","Chattogram GEC More er showroom, shokal 10ta theke raat 9ta")
      : aiCtx.area === "mirpur" ? S("Mirpur showroom at Kazipara, open 10am to 9pm (closed Sunday)","মিরপুর কাজীপাড়ার শোরুম, সকাল ১০টা থেকে রাত ৯টা (রবিবার বন্ধ)","Mirpur Kazipara r showroom, shokal 10ta theke raat 9ta")
      : S("Elephant Road head office, open every day 10am to 9:30pm, or Mirpur if that is closer","এলিফ্যান্ট রোড প্রধান কার্যালয়, প্রতিদিন সকাল ১০টা থেকে রাত ৯:৩০, কিংবা কাছে হলে মিরপুর","Elephant Road head office, protidin shokal 10ta theke raat 9:30, kingba kache hole Mirpur");
    return S(hello + "you are most welcome, come to the " + near +
      ". If you can, bring the window measurement or a photo of the room; then we can hold the fabric to the light together and settle the colour in minutes. Tea is on us.",
      hello + "অবশ্যই আসুন, স্বাগতম, " + near +
      "। পারলে জানালার মাপটা বা ঘরের একটা ছবি সঙ্গে আনবেন; তাহলে কাপড়টা আলোর দিকে ধরে একসঙ্গে দেখে কয়েক মিনিটেই রঙটা ঠিক করে ফেলতে পারব। চা আমাদের পক্ষ থেকে।",
      hello + "obosshoi asun, shagotom, " + near +
      ". Parle janalar mapta ba ghorer ekta chobi shonge anben; tahole kaporta alor dike dhore eksathe dekhe koyek minute ei rongta thik kore felte parbo. Cha amader pokkho theke.");
  }
  if (has("pore janabo","পরে জানাব","ekhon na","এখন না","vebe janai","ভেবে জানাই","chinta kore janabo","চিন্তা করে জানাব","pore bolbo","পরে বলব")){
    var recap = aiCtx.product ? byId(aiCtx.product).en : "";
    return S(hello + "of course, take your time, a curtain stays with you for years, so it should feel right." +
      (recap ? " When you come back, just mention " + recap + (aiCtx.size ? " and your " + aiFmt(aiCtx.size.w, lang) + " ft window" : "") + " and we will pick it up from there." : " Whenever you are ready, tell me the room and window size and we will start there."),
      hello + "অবশ্যই, সময় নিন, পর্দা বছরের পর বছর আপনার সঙ্গে থাকবে, তাই মন থেকে ঠিক লাগাটাই জরুরি।" +
      (recap ? " ফিরে এলে শুধু " + recap + (aiCtx.size ? " আর আপনার " + aiFmt(aiCtx.size.w, lang) + " ফুট জানালার কথা বললেই আমরা সেখান থেকে এগিয়ে যাব।" : " এর কথা বললেই আমরা সেখান থেকে এগিয়ে যাব।") : " যখনই তৈরি হবেন, ঘর আর জানালার মাপটা বললেই আমরা সেখান থেকে শুরু করব।"),
      hello + "obosshoi, shomoy nin, porda bochorer por bochor apnar shonge thakbe, tai mon theke thik lagatai joruri." +
      (recap ? " Phire ele shudhu " + recap + " er kotha bollei amra sekhan theke egiye jabo." : " Jokhoni toiri hoben, ghor ar janalar mapta bollei amra sekhan theke shuru korbo."));
  }
  if (has("photo pathabo","ছবি পাঠাব","screenshot","স্ক্রিনশট","chobi pathai","ছবি পাঠাই","photo pathai")){
    return S(hello + "please do, send the photo on WhatsApp " + HELPLINE +
      " with the window width and height if you have them. Seeing your wall and sofa colours, we can match the fabric properly instead of guessing.",
      hello + "অবশ্যই পাঠান, হোয়াটসঅ্যাপে " + HELPLINE +
      " নম্বরে ছবিটা পাঠান, সঙ্গে জানালার প্রস্থ আর উচ্চতা থাকলে তাও। আপনার দেয়াল আর সোফার রঙ দেখলে আন্দাজে না বলে ঠিকমতো ফেব্রিক মিলিয়ে দিতে পারব।",
      hello + "obosshoi pathan, WhatsApp e " + HELPLINE +
      " nombore chobita pathan, shonge janalar prostho ar ucchota thakle tao. Apnar deyal ar sofa r rong dekhle andaje na bole thikmoto fabric miliye dite parbo.");
  }
  if (aiCtx.area && has("thaki","থাকি","basha ekhane","বাসা এখানে","amar basha","আমার বাসা","ami ekhane","আমি এখানে") &&
      !has("curtain","পর্দা","porda","price","দাম","dam")){
    var near2 = aiCtx.area === "chattogram" ? S("our Chattogram showroom at GEC More (01799 777454) is your nearest","আমাদের চট্টগ্রাম GEC মোড়ের শোরুমটাই (01799 777454) আপনার সবচেয়ে কাছে","amader Chattogram GEC More er showroomtai (01799 777454) apnar shobcheye kache")
      : aiCtx.area === "mirpur" ? S("our Mirpur showroom at Kazipara, beside Metro Pillar 278 (01706 965962), is right near you","মিরপুর কাজীপাড়ায় মেট্রো ২৭৮ নম্বর পিলারের পাশে আমাদের শোরুমটাই (01706 965962) আপনার একদম কাছে","Mirpur Kazipara y Metro Pillar 278 er pashe amader showroomtai (01706 965962) apnar ekdom kache")
      : S("our Elephant Road head office at Bata Signal, and the Mirpur showroom, are both easy for you","বাটা সিগন্যালে আমাদের এলিফ্যান্ট রোড প্রধান কার্যালয় আর মিরপুর শোরুম, দুটোই আপনার জন্য সহজ হবে","Bata Signal e amader Elephant Road head office ar Mirpur showroom, dutui apnar jonno shohoj hobe");
    return S(hello + "good to know, " + near2 +
      ". You are welcome any day to see the fabrics in person, or tell me about the room here and I will help you choose first.",
      hello + "জেনে ভালো লাগল, " + near2 +
      "। যেকোনো দিন এসে ফেব্রিকগুলো নিজে দেখে যেতে পারেন, কিংবা এখানেই ঘরটার কথা বলুন, আগে বাছাইয়ে সাহায্য করছি।",
      hello + "jene valo laglo, " + near2 +
      ". Jekono din eshe fabricgulo nije dekhe jete paren, kingba ekhanei ghortar kotha bolun, age bachaiye sahajjo korchi.");
  }

  /* greetings / small talk / thanks / goodbye, short and warm,
     same language and script as the visitor, no menu, no number.
     Only when it is pure small talk: a greeting carrying a real
     question ("হ্যালো, দাম কত?") falls through to that question. */
  var substantive = has("দাম","পর্দা","ডেলিভারি","মাপ","ফেব্রিক","কাপড়","জানালা","শোরুম","অর্ডার","বেডরুম","price","curtain","delivery","fabric","window","showroom","order","bedroom","dam","porda","kapor","janala","koto","কত");
  if (!substantive && q.length < 60){
    var nm = aiCtx.name ? ", " + aiCtx.name : "";
    if (has("কি খবর","কী খবর","কেমন আছেন","কেমন আছো","কেমন আছ","ভালো আছেন","ভালো আছো","ki khobor","ki khabor","kemon acho","kemon aso","kemon achen","valo acho","bhalo acho","how are you","whats up","what's up")){
      aiCtx.greeted = true; aiCtx.lastIntent = "smalltalk";
      return S("Alhamdulillah, I am well" + nm + ". How are you? If you would like to know anything about curtains or fabric, just ask, I am happy to help.",
        "আলহামদুলিল্লাহ, ভালো আছি" + nm + "। আপনি কেমন আছেন? পর্দা বা ফ্যাব্রিক নিয়ে কিছু জানতে চাইলে বলুন, সাহায্য করছি।",
        "Alhamdulillah, valo achi" + nm + ". Apni kemon achen? Porda ba fabric niye kichu jante chaile bolun, sahajjo korchi.");
    }
    if (has("ki korcho","কী করছ","ki korchen","কী করছেন","ki kortecho","business kemon","ব্যবসা কেমন","bikri kemon","বিক্রি কেমন")){
      aiCtx.lastIntent = "smalltalk";
      return S("I am here in the showroom, helping customers choose curtains and fabric" + nm + ". And you, are you furnishing a room, or just looking around today?",
        "এইতো, শোরুমে আছি, কাস্টমারদের পর্দা আর ফেব্রিক বাছতে সাহায্য করছি" + nm + "। আপনি কি কোনো ঘর সাজাচ্ছেন, নাকি আজ শুধু ঘুরে দেখছেন?",
        "Eito, showroom e achi, customerder porda ar fabric bachte sahajjo korchi" + nm + ". Apni ki kono ghor sajacchen, naki aaj shudhu ghure dekhchen?");
    }
    if (has("sundor laglo","সুন্দর লাগল","valo laglo","ভালো লাগল","bhalo laglo","nice website","sundor website","সুন্দর ওয়েবসাইট","darun","দারুণ","osadharon","অসাধারণ","wow","bah","বাহ")){
      aiCtx.lastIntent = "smalltalk";
      return S("That is very kind of you" + nm + ", thank you. If any room at home is waiting for its curtain, tell me about it, I would love to help you finish it.",
        "খুবই সদয় আপনি" + nm + ", ধন্যবাদ। বাসার কোনো ঘর যদি পর্দার অপেক্ষায় থাকে, বলুন, সেটা সম্পূর্ণ করতে সাহায্য করতে পারলে খুশি হব।",
        "Khubi shodoy apni" + nm + ", dhonnobad. Basar kono ghor jodi pordar opekkhay thake, bolun, seta shompurno korte sahajjo korte parle khushi hobo.");
    }
    if (has("onek gorom","অনেক গরম","khub gorom","খুব গরম","gorom porche","গরম পড়ছে","brishti","বৃষ্টি","weather")){
      aiCtx.lastIntent = "smalltalk";
      return S("It really is" + nm + ", days like this, a heavy curtain drawn against the afternoon sun makes a room feel degrees cooler. Is the sun troubling any particular room at home?",
        "সত্যিই তাই" + nm + ", এমন দিনে বিকেলের রোদের দিকে ভারী পর্দা টেনে দিলে ঘরটা অনেকটাই ঠান্ডা লাগে। বাসার কোনো নির্দিষ্ট ঘরে রোদটা বেশি জ্বালাচ্ছে?",
        "Shottii tai" + nm + ", emon dine bikeler roder dike bhari porda tene dile ghorta onektai thanda lage. Basar kono nirdishto ghore rodta beshi jalacche?");
    }
    if (has("assalamu","আসসালামু","salam","সালাম","walaikum","ওয়ালাইকুম")){
      aiCtx.greeted = true; aiCtx.lastIntent = "smalltalk";
      return S("Wa alaikum assalam" + nm + ". How are you? If you would like to know anything about curtains or fabric, just ask, I am happy to help.",
        "ওয়ালাইকুম আসসালাম" + nm + "। কেমন আছেন? পর্দা বা ফ্যাব্রিক নিয়ে কিছু জানতে চাইলে বলুন, সাহায্য করছি।",
        "Walaikum assalam" + nm + ". Kemon achen? Porda ba fabric niye kichu jante chaile bolun, sahajjo korchi.");
    }
    if (has("hello","hi","hey","হ্যালো","হাই","good morning","good afternoon","good evening","শুভ সকাল","শুভ সন্ধ্যা","আদাব","নমস্কার")){
      aiCtx.greeted = true; aiCtx.lastIntent = "smalltalk";
      return S("Hello" + nm + ", welcome to Gramsico Furnishing. How are you? If you would like to know anything about curtains or fabric, just ask.",
        "হ্যালো" + nm + ", গ্রামসিকো ফার্নিশিংয়ে স্বাগতম। কেমন আছেন? পর্দা বা ফ্যাব্রিক নিয়ে কিছু জানতে চাইলে বলুন।",
        "Hello" + nm + ", Gramsico Furnishing e shagotom. Kemon achen? Porda ba fabric niye kichu jante chaile bolun.");
    }
  }
  if (has("thank","ধন্যবাদ","shukriya","শুকরিয়া","dhonnobad","thanks") && !substantive)
    return S("You are most welcome" + (aiCtx.name ? ", " + aiCtx.name : "") +
      ". Anything else about curtains or fabric, just ask.",
      "আপনাকেও অনেক ধন্যবাদ" + (aiCtx.name ? ", " + aiCtx.name : "") +
      "। পর্দা বা ফ্যাব্রিক নিয়ে আর কিছু জানার থাকলে বলুন।",
      "Apnakeo onek dhonnobad" + (aiCtx.name ? ", " + aiCtx.name : "") +
      ". Porda ba fabric niye ar kichu janar thakle bolun.");
  if (has("bye","goodbye","আল্লাহ হাফেজ","বিদায়"))
    return S("Allah hafez" + (aiCtx.name ? ", " + aiCtx.name : "") +
      ". Your window will be here when you return, and so will we, in Mirpur, Elephant Road and Chattogram.",
      "আল্লাহ হাফেজ" + (aiCtx.name ? ", " + aiCtx.name : "") +
      "। ফিরে এলে আপনার জানালাটা এখানেই থাকবে, আমরাও থাকব, মিরপুর, এলিফ্যান্ট রোড আর চট্টগ্রামে।");

  /* human handover */
  if (has("human","real person","talk to someone","মানুষ","কর্মী","কথা বলতে চাই","call me","ফোন করুন","manager","ম্যানেজার","kotha bolte chai","phone korun","manusher sathe"))
    return S("Of course, a person should take it from here. Call or WhatsApp our helpline " + HELPLINE +
      ", or visit Mirpur (01706 965962), Elephant Road head office, or Chattogram GEC More (01799 777454). Tell them what we discussed and they will pick it up from there.",
      "অবশ্যই, এখান থেকে একজন মানুষেরই দায়িত্ব নেওয়া উচিত। আমাদের হেল্পলাইনে কল বা হোয়াটসঅ্যাপ করুন " + HELPLINE +
      ", কিংবা আসুন মিরপুর (01706 965962), এলিফ্যান্ট রোড প্রধান কার্যালয়, অথবা চট্টগ্রাম GEC মোড়ে (01799 777454)। আমাদের আলোচনাটা বললেই তাঁরা সেখান থেকে এগিয়ে নেবেন।",
      "Obosshoi, ekhan theke ekjon manusheri dayitto neya uchit. Amader helpline e call ba WhatsApp korun " + HELPLINE +
      ", kingba asun Mirpur (01706 965962), Elephant Road head office, othoba Chattogram GEC More e (01799 777454). Amader alochonata bollei tara sekhan theke egiye neben.");

  /* sofa fabric, two named ranges, ask the sofa size */
  if (has("sofa fabric","সোফার ফেব্রিক","sofa kapor","sofar kapor","সোফার কাপড়","sofa cloth","upholstery","আপহোলস্টারি") &&
      !has("curtain","পর্দা","porda"))
    return S(hello + "for sofa fabric we keep two ranges: Casaroca premium books at " + taka(byId("sofa").price) +
      "/yard (indicative), neutrals, blues, greens and patterned weaves chosen from the sample books, and imported jacquard/chenille at " +
      taka(byId("rolls").price) + "/yard (indicative), which is the kinder price for redoing the cover of an older sofa. Members take 10% off either. How many seats is the sofa, and is it a full new cover or only cushions? Then I can estimate the yards honestly.",
      hello + "সোফার ফেব্রিকে আমাদের দুটি রেঞ্জ আছে: কাসারোকা প্রিমিয়াম বুক, প্রতি গজ " + taka(byId("sofa").price) +
      " (আনুমানিক), নিউট্রাল, নীল, সবুজ আর নকশাদার বুনন স্যাম্পল বুক থেকে বেছে নেওয়া; আর আমদানি করা জ্যাকার্ড/শেনিল, প্রতি গজ " +
      taka(byId("rolls").price) + " (আনুমানিক), পুরোনো সোফা নতুন করে ঢাকতে এটার দামটাই সুবিধাজনক। দুটোতেই মেম্বারদের ১০% ছাড়। সোফাটা কয় সিটের, আর পুরোটা ঢাকবেন নাকি শুধু কুশন, বলবেন? তাহলে কত গজ লাগবে সৎ হিসাব দিতে পারব।",
      hello + "sofa fabric e amader duti range ache: Casaroca premium book, proti goj " + taka(byId("sofa").price) +
      " (anumanik); ar imported jacquard/chenille, proti goj " + taka(byId("rolls").price) +
      " (anumanik), purono sofa notun kore dhakte etar damtai subidhajonok. Dutotei memberder 10% char. Sofata koy seat er, ar purota dhakben naki shudhu cushion, bolben? Tahole koto goj lagbe shot hisab dite parbo.");

  /* specific products by name / colour */
  var named = null;
  PRODUCTS.forEach(function(p){
    var names = [p.id, p.en.toLowerCase(), p.bn];
    p.colours.forEach(function(c){ names.push(c.en.toLowerCase()); });
    names.forEach(function(n){ if (n.length > 3 && q.indexOf(n.toLowerCase()) !== -1) named = p; });
  });
  if (has("teal","টিল")) named = byId("teal");
  if (has("gold","সোনালি","গোল্ড","sonali")) named = byId("gold");
  if (has("royal blue","রয়্যাল ব্লু","নীল পর্দা","nil porda","blue porda")) named = byId("royal");
  if (has("c9722","jacquard","জ্যাকার্ড")) named = byId("c9722");
  if (has("casaroca","কাসারোকা","sofa fabric","সোফার ফেব্রিক","sofa cloth","sofa kapor","sofar kapor")) named = byId("sofa");
  if (has("carpet","rug","কার্পেট","রাগ")) named = byId("carpet");
  if (has("bed sheet","bedsheet","বেড শিট","bedding","বেডিং","pillow","বালিশ","balish")) named = byId("bed");
  if (has("foam","ফোম")) named = byId("foam");
  if (has("blind","ব্লাইন্ড","blinds")) named = byId("office");
  if (has("cushion","কুশন","rod","রড","ring","রিং","tieback","টাইব্যাক","accessor","আনুষঙ্গিক","pipe","পাইপ","hook","হুক")) named = byId("cushion");
  var comparing = has("difference","পার্থক্য"," vs ","versus","নাকি") ||
    (has("sheer","শিয়ার") && has("blackout","ব্ল্যাকআউট")) ||
    (has("blind","ব্লাইন্ড") && has("curtain","পর্দা","porda"));
  if (!comparing && !has("wall","দেয়াল","match","মিলিয়ে") && named &&
      (has("price","দাম","dam","cost","খরচ","কত","koto","colour","color","রঙ","rong","available","আছে","ache","show","দেখা","dekhan","about","সম্পর্কে","details","বিস্তারিত","chai","চাই") || q.length < 46)){
    aiCtx.product = named.id;
    var cols = named.colours.map(function(c){ return isBn ? c.bn : c.en; }).join(", ");
    return S(hello + aiProductLine(named, false) + ". Colours: " + cols +
      ", tap the colour on its page and the photo changes, with front, detail and room views. " +
      (named.fabric ? "Want me to estimate it for your window? Give me the width and height in feet."
                    : "Shall I check which showroom keeps it ready for you?"),
      hello + aiProductLine(named, true) + "। রঙ: " + cols +
      ", এর পেজে রঙে ছোঁয়া দিলেই ছবি বদলে যাবে, সামনে, কাছ থেকে আর ঘরের ভেতরের ভিউসহ। " +
      (named.fabric ? "আপনার জানালার জন্য হিসাব করে দেব? ফুটে প্রস্থ আর উচ্চতা বলুন।"
                    : "কোন শোরুমে এটি তৈরি আছে, দেখে দেব?"),
      hello + named.en + ", " + taka(named.price) + " " + named.unit.en + " (indicative), memberder jonno " +
      taka(named.price * 0.9) + ". Rong: " + named.colours.map(function(c){ return c.en; }).join(", ") + ". " +
      (named.fabric ? "Apnar janalar jonno hisab kore dibo? Foote prostho ar ucchota bolun."
                    : "Kon showroom e eti toiri ache, dekhe dibo?"));
  }

  /* complaint / something went wrong, apologise first, then act */
  if (has("complaint","অভিযোগ","ovijog","সমস্যা হয়েছে","shomossha","খারাপ লাগছে","kharap lagche","মিলে নাই","mile nai","মিলেনি","wrong colour","ভুল রঙ","bhul rong","ছিঁড়ে","chire","damage","নষ্ট হয়ে","noshto","not happy","সন্তুষ্ট না","ভালো হয়নি","valo hoyni","fitting problem","ফিটিং ঠিক নেই"))
    return S(hello + "I am very sorry, that is not the finish we want in your home, and thank you for telling us plainly. Please send a photo of the curtain as it hangs, with your order phone number, on WhatsApp " + HELPLINE + "; our team will check the measurement, colour and fitting against the order and tell you honestly what can be adjusted, repaired or remade. If it is a hem, ring or stitching issue, our own wash and repair service can usually put it right. May I know what looks wrong most, the colour, the length, or the folds?",
      hello + "আমি আন্তরিকভাবে দুঃখিত, আপনার বাসায় এমন ফিনিশ আমরা চাই না, আর স্পষ্ট করে বলার জন্য ধন্যবাদ। পর্দাটা যেভাবে ঝুলছে তার একটা ছবি আর অর্ডারের ফোন নম্বরটা হোয়াটসঅ্যাপে পাঠাবেন " + HELPLINE + " নম্বরে; আমাদের টিম অর্ডারের সঙ্গে মাপ, রঙ আর ফিটিং মিলিয়ে দেখে সৎভাবে বলবে কী ঠিক করা, মেরামত বা আবার তৈরি করা যায়। হেম, রিং বা সেলাইয়ের সমস্যা হলে আমাদের নিজস্ব ধোয়া ও মেরামত সেবায় সাধারণত ঠিক হয়ে যায়। কোনটা সবচেয়ে বেশি খারাপ লাগছে বলবেন, রঙ, দৈর্ঘ্য, নাকি ভাঁজ?",
      hello + "ami antorikbhabe dukkhito, apnar basay emon finish amra chai na, ar sposhto kore bolar jonno dhonnobad. Pordata jebhabe jhulche tar ekta chobi ar order er phone numberta WhatsApp e pathaben " + HELPLINE + " nombore; amader team order er sathe map, rong ar fitting miliye dekhe shotbhabe bolbe ki thik kora, meramot ba abar toiri kora jay. Hem, ring ba selai er shomossha hole amader nijoshsho dhoya o meramot sebay shadharonoto thik hoye jay. Konta shobcheye beshi kharap lagche bolben, rong, doirgho, naki vaj?");

  /* privacy with daylight, sheer layer, named and priced */
  if (has("privacy","প্রাইভেসি","গোপনীয়তা","বাইরে থেকে দেখা","baire theke dekha","দেখা যায়","dekha jay","চোখে পড়ে"))
    return S(hello + "for privacy without losing daylight, the right answer is a layer, not a heavy curtain alone: White Sheer at " + taka(byId("sheer").price) +
      "/yard (indicative) lets light in and keeps eyes out during the day, and a heavier panel in front, Neutral Panels at " + taka(byId("neutralnew").price) +
      "/yard (indicative), or blackout at " + taka(byId("blackout").price) + "/yard (indicative) for a bedroom, closes at night. Fabric runs 1 yard per foot of width for each layer, so a 5 ft window takes 5 yards of sheer, about " +
      taka(5 * byId("sheer").price) + " (indicative). What is your window width and height? I will total both layers for you.",
      hello + "আলো না হারিয়ে গোপনীয়তার জন্য ঠিক উত্তরটা হলো স্তর, শুধু ভারী পর্দা নয়: সাদা শিয়ার প্রতি গজ " + taka(byId("sheer").price) +
      " (আনুমানিক) দিনে আলো আসতে দেয়, চোখ আটকায়; আর সামনে ভারী প্যানেল, নিউট্রাল প্যানেল প্রতি গজ " + taka(byId("neutralnew").price) +
      " (আনুমানিক), বেডরুম হলে ব্ল্যাকআউট প্রতি গজ " + taka(byId("blackout").price) + " (আনুমানিক), রাতে টেনে দিলেই হলো। প্রতিটি স্তরে কাপড় লাগে প্রস্থের প্রতি ফুটে ১ গজ, তাই ৫ ফুট জানালায় শিয়ার লাগে ৫ গজ, আনুমানিক প্রায় " +
      taka(5 * byId("sheer").price) + "। আপনার জানালার প্রস্থ আর উচ্চতা কত, বলবেন? দুই স্তরের হিসাবটা একসঙ্গে করে দিচ্ছি।",
      hello + "alo na hariye goponiyotar jonno thik uttorta holo stor, shudhu bhari porda noy: White Sheer proti goj " + taka(byId("sheer").price) +
      " (anumanik) dine alo ashte dey, chokh atkay; ar shamne bhari panel, Neutral Panels proti goj " + taka(byId("neutralnew").price) +
      " (anumanik), bedroom hole blackout proti goj " + taka(byId("blackout").price) + " (anumanik), raate tene dilei holo. Proti store kapor lage prosther proti foote 1 goj, tai 5 foot janalay sheer lage 5 goj, anumanik pray " +
      taka(5 * byId("sheer").price) + ". Apnar janalar prostho ar ucchota koto, bolben? Dui store er hisabta eksathe kore dicchi.");

  /* colour matching with the customer's own wall/sofa colours */
  if ((has("দেয়াল","deyal","wall") || has("সোফা","sofa")) &&
      has("রঙ","rong","colour","color","মানাবে","manabe","মিলিয়ে","miliye","match","কোনটা")){
    var wallGrey = has("ধূসর","grey","gray","dhusor"), wallWhite = has("সাদা","white","shada","sada"),
        wallBeige = has("বেজ","beige","ক্রিম","cream"), wallBlue = has("নীল","blue","nil");
    var cmPick = wallBeige ? byId("gold") : wallBlue ? byId("c9722") : wallGrey ? byId("c9722") : byId("teal");
    var cmAlt = cmPick.id === "teal" ? byId("c9722") : byId("teal");
    aiCtx.product = cmPick.id; aiCtx.lastIntent = "recommend";
    return S(hello + "with " + (wallWhite ? "white walls" : "your walls") + (wallGrey ? " and a grey sofa" : "") +
      ", I would start with " + cmPick.en + " at " + taka(cmPick.price) + "/yard (indicative), " +
      (cmPick.id === "c9722" ? "its light grey floral weave picks up the sofa tone without matching it exactly, so the room looks calm and deliberate. "
                             : "the depth gives light walls an anchor and makes the room look intentional. ") +
      "If you want more contrast, " + cmAlt.en + " at " + taka(cmAlt.price) + "/yard (indicative) is the stronger statement. " +
      "Fabric is 1 yard per foot of width; what is the window width and height? I will price your first choice exactly.",
      hello + (wallWhite ? "সাদা দেয়াল" : "আপনার দেয়াল") + (wallGrey ? " আর ধূসর সোফার" : "ের") +
      " সঙ্গে আমি শুরু করব " + cmPick.bn + " দিয়ে, প্রতি গজ " + taka(cmPick.price) + " (আনুমানিক), " +
      (cmPick.id === "c9722" ? "এর হালকা ধূসর ফুলের বুনন সোফার টোনটা ধরে, হুবহু মিলিয়ে নয়, তাই ঘরটা শান্ত আর পরিপাটি লাগে। "
                             : "এর গভীরতা হালকা দেয়ালকে ধরে রাখে, ঘরটা উদ্দেশ্যমূলক লাগে। ") +
      "আরও কনট্রাস্ট চাইলে " + cmAlt.bn + ", প্রতি গজ " + taka(cmAlt.price) + " (আনুমানিক), আরও জোরালো হবে। " +
      "কাপড় লাগে প্রস্থের প্রতি ফুটে ১ গজ; জানালার প্রস্থ আর উচ্চতা কত, বলবেন? প্রথম পছন্দটার ঠিক হিসাব করে দিচ্ছি।",
      hello + "apnar deyal" + (wallGrey ? " ar dhusor sofa" : "") + "r sathe ami shuru korbo " + cmPick.en + " diye, proti goj " +
      taka(cmPick.price) + " (anumanik). Aro contrast chaile " + cmAlt.en + ", proti goj " + taka(cmAlt.price) + " (anumanik), aro joralo hobe. " +
      "Kapor lage prosther proti foote 1 goj; janalar prostho ar ucchota koto, bolben? Prothom pochonder thik hisab kore dicchi.");
  }

  /* room-based recommendation, the heart of the job */
  if (!comparing && !has("corporate","কর্পোরেট","hotel project","facebook","instagram","tiktok","youtube") &&
      (has("which curtain","কোন পর্দা","kon porda","suggest","recommend","সাজেস্ট","পরামর্শ","poramorsho","advice","help me choose","বেছে","suit","মানাবে","manabe","best for","ভালো হবে","valo hobe","bhalo hobe","royal look","রাজকীয়","west facing","পশ্চিমমুখী","too much sun","কড়া রোদ","look chai","লুক চাই","dress my","সাজাতে চাই","সাজাব","sajate chai","kinte chai","কিনতে চাই","kinbo","কিনব","nite chai","নিতে চাই","porda chai","পর্দা চাই","privacy","প্রাইভেসি","বাইরে থেকে দেখা","baire theke dekha","ছোট ঘর","choto ghor","বড় দেখা","আলো কম","alo kom","অন্ধকার ঘর","premium","প্রিমিয়াম","luxury","লাক্সারি","নতুন বাসা","নতুন ফ্ল্যাট","notun basa","notun flat") ||
      (aiCtx.room && has("curtain","পর্দা","porda","look","লুক","chai","চাই","valo","ভালো","jonno","জন্য")) ||
      (aiCtx.light === "bright" && has("curtain","পর্দা","porda","solution","সমাধান","ki korbo","কী করব")))){
    var pick, whyEn, whyBn;
    if (aiCtx.room === "bedroom" || aiCtx.light === "dark"){
      pick = byId("blackout");
      whyEn = "For a bedroom, sleep decides: blackout panels keep the room truly dark and quiet, and a white sheer behind them gives you soft daylight and privacy in the morning. That pair is what most of our bedroom customers settle on.";
      whyBn = "বেডরুমে ঘুমই সিদ্ধান্ত নেয়: ব্ল্যাকআউট প্যানেল ঘর সত্যিই অন্ধকার ও শান্ত রাখে, আর পেছনে সাদা শিয়ার সকালে নরম আলো ও গোপনীয়তা দেয়। আমাদের বেশিরভাগ বেডরুম কাস্টমার এই জুটিটাই বেছে নেন।";
    } else if (aiCtx.room === "drawing"){
      pick = byId("gold");
      whyEn = "A drawing room is where guests form their impression, so weight and sheen matter. Satin gold with embossed floral catches evening light and reads royal without shouting.";
      whyBn = "ড্রয়িং রুমেই অতিথিদের ধারণা তৈরি হয়, তাই ওজন আর ঝিলিক গুরুত্বপূর্ণ। এমবসড ফুলের সাটিন গোল্ড সন্ধ্যার আলো ধরে, চিৎকার না করেই রাজকীয় লাগে।";
    } else if (aiCtx.room === "office"){
      pick = byId("office");
      whyEn = "For an office, glare control and clean lines beat decoration. Our blinds and understated curtains are measured to your exact glass, and we handle corporate and government projects with work orders.";
      whyBn = "অফিসে সাজের চেয়ে ঝলক নিয়ন্ত্রণ আর পরিষ্কার লাইন জরুরি। আমাদের ব্লাইন্ডস ও সংযত পর্দা আপনার কাচের ঠিক মাপে তৈরি, আর কর্পোরেট ও সরকারি প্রজেক্ট আমরা ওয়ার্ক অর্ডারে নিই।";
    } else if (aiCtx.room === "kids"){
      pick = byId("sheerfloral");
      whyEn = "For a child's room I keep it light and washable: an embroidered floral sheer for daytime softness, with a heavier panel you can draw at nap time. Avoid long pooling fabric where little feet run.";
      whyBn = "বাচ্চার ঘরে আমি হালকা ও ধোয়া যায় এমন রাখি: দিনের নরম আলোর জন্য এমব্রয়ডারি ফ্লোরাল শিয়ার, আর ঘুমের সময় টেনে দেওয়ার ভারী প্যানেল। ছোট পায়ের দৌড়ের জায়গায় মেঝেতে গড়ানো কাপড় এড়িয়ে চলুন।";
    } else if (aiCtx.room === "door"){
      pick = byId("c9722");
      whyEn = "For a door, choose a fabric with body that falls straight and does not cling, our C9722 jacquard on eyelet rings slides easily and keeps its folds. Measure frame to frame, and add a little height if you like it to just touch the floor.";
      whyBn = "দরজার জন্য এমন কাপড় বাছুন যার গায়ে জোর আছে, সোজা নামে, আটকে যায় না, আইলেট রিংয়ে আমাদের C9722 জ্যাকার্ড সহজে সরে আর ভাঁজ ধরে রাখে। ফ্রেম থেকে ফ্রেম মাপুন, মেঝে ছুঁয়ে থাকতে চাইলে উচ্চতা একটু বাড়ান।";
    } else if (aiCtx.light === "bright"){
      pick = byId("royal");
      whyEn = "With strong sun, a heavy solid curtain earns its keep: royal blue blocks glare, protects the furniture from fading, and looks calm against white walls. Pair it with a sheer so you are not choosing between light and privacy.";
      whyBn = "কড়া রোদে ভারী একরঙা পর্দাই কাজে আসে: রয়্যাল ব্লু ঝলক আটকায়, আসবাবকে রঙ ওঠা থেকে বাঁচায়, সাদা দেয়ালের পাশে শান্ত লাগে। সঙ্গে শিয়ার রাখুন, যাতে আলো আর গোপনীয়তার মধ্যে বেছে নিতে না হয়।";
    } else {
      pick = byId("teal");
      whyEn = "For a living room, deep teal is our most loved starting point, heavy enough to fall in long folds, rich enough to make plain walls look intentional. If your sofa is light, teal gives the room its anchor.";
      whyBn = "লিভিং রুমের জন্য ডিপ টিল আমাদের সবচেয়ে পছন্দের শুরু, লম্বা ভাঁজে নামার মতো ভারী, সাদামাটা দেয়ালকে উদ্দেশ্যমূলক দেখানোর মতো গভীর। সোফা হালকা রঙের হলে টিলই ঘরটাকে ধরে রাখবে।";
    }
    aiCtx.product = pick.id; aiCtx.lastIntent = "recommend";
    var usedBudget = aiCtx.budget; aiCtx.budget = 0;
    var budgetNote = "";
    if (usedBudget){
      budgetNote = pick.price <= usedBudget
        ? S(" It also sits inside your " + taka(usedBudget) + " budget per yard.",
            " এটি আপনার প্রতি গজ " + taka(usedBudget) + " বাজেটের মধ্যেও আছে।")
        : S(" It is a little above your " + taka(usedBudget) + " per yard budget, members take 10% off, and our sheer from " +
            taka(byId("sheer").price) + "/yard or blackout at " + taka(byId("blackout").price) + "/yard would respect it better.",
            " এটি আপনার প্রতি গজ " + taka(usedBudget) + " বাজেটের একটু ওপরে, মেম্বাররা ১০% ছাড় পান, আর " +
            taka(byId("sheer").price) + "/গজ থেকে শিয়ার বা " + taka(byId("blackout").price) + "/গজের ব্ল্যাকআউট বাজেটটা ভালোভাবে মানবে।");
    }
    return S(hello + whyEn + "\nStart here: " + aiProductLine(pick, false) + "." + budgetNote +
      "\nWhat is your window size in feet? I will work out the exact fabric and cost.",
      hello + whyBn + "\nএখান থেকে শুরু করুন: " + aiProductLine(pick, true) + "।" + budgetNote +
      "\nআপনার জানালার মাপ ফুটে কত? ঠিক কত কাপড় আর খরচ, হিসাব করে দিচ্ছি।",
      hello + "apnar ghorer jonno amar poramorsho holo " + pick.en + ", " + taka(pick.price) + " " + pick.unit.en +
      " (indicative), memberder jonno " + taka(pick.price * 0.9) + "." + budgetNote +
      "\nApnar janalar map foote koto? Thik koto kapor ar khoroch, hisab kore dicchi.");
  }

  /* sheer vs blackout vs blinds, education */
  if (has("sheer","শিয়ার","net curtain","নেট") && has("blackout","ব্ল্যাকআউট","difference","পার্থক্য","parthokko","or","নাকি","naki","vs"))
    return S("They solve opposite problems, so most homes use both. A sheer lets daylight in and keeps eyes out; a blackout stops light completely for sleep. Layer them, sheer by day, blackout by night, and one window does both jobs. Sheer starts at " +
      taka(byId("sheer").price) + "/yard, blackout at " + taka(byId("blackout").price) + "/yard.",
      "দুটো উল্টো সমস্যার সমাধান, তাই বেশিরভাগ বাসায় দুটোই থাকে। শিয়ার দিনের আলো আসতে দেয়, চোখ আটকায়; ব্ল্যাকআউট ঘুমের জন্য আলো পুরোপুরি থামায়। স্তর করে লাগান, দিনে শিয়ার, রাতে ব্ল্যাকআউট, এক জানালায় দুই কাজ। শিয়ার শুরু " +
      taka(byId("sheer").price) + "/গজ, ব্ল্যাকআউট " + taka(byId("blackout").price) + "/গজ।",
      "Duto ulto shomosshar shomadhan, tai beshirbhag basay dutui thake. Sheer diner alo ashte dey, chokh atkay; blackout ghumer jonno alo puropuri thamay. Stor kore lagan, dine sheer, raate blackout, ek janalay dui kaj. Sheer shuru " +
      taka(byId("sheer").price) + "/goj, blackout " + taka(byId("blackout").price) + "/goj.");
  if (has("blind","ব্লাইন্ড") && has("curtain","পর্দা","porda","difference","পার্থক্য","parthokko","or","নাকি","naki","vs","better","ভালো","valo"))
    return S("Blinds give precise light control and a clean, architectural line, best for offices, kitchens and small windows. Curtains give softness, warmth and drama, best where the room should feel lived in. Many customers do blinds in the study and curtains everywhere else. Our office blinds are " +
      taka(byId("office").price) + " per sq ft fitted.",
      "ব্লাইন্ডস দেয় নিখুঁত আলো নিয়ন্ত্রণ আর পরিষ্কার, স্থাপত্যিক লাইন, অফিস, রান্নাঘর আর ছোট জানালার জন্য সেরা। পর্দা দেয় নরমভাব, উষ্ণতা আর নাটকীয়তা, যেখানে ঘরটাকে বসবাসের মতো লাগতে হবে। অনেকে স্টাডিতে ব্লাইন্ডস, বাকি সবখানে পর্দা করেন। আমাদের অফিস ব্লাইন্ডস ফিটিংসহ প্রতি বর্গফুট " +
      taka(byId("office").price) + "।",
      "Blinds dey nikhut alo niyontron ar porishkar line, office, rannaghor ar choto janalar jonno shera. Porda dey norom bhab, ushnota ar natokiyota, jekhane ghortake bosobasher moto lagte hobe. Oneke study te blinds, baki shobkhane porda koren. Amader office blinds fitting shoho proti borgofut " +
      taka(byId("office").price) + ". Apnar office er janalar mapta bolben? Blind er hisabta kore dicchi.");
  if (has("eyelet","আইলেট","pleated","প্লিট","heading","হেডিং","grommet","rod pocket"))
    return S("Eyelet rings slide the easiest and give modern, even folds, our most chosen heading. Pleated looks formal and tailored, lovely in a drawing room. Rod pocket is soft and gathered, best for sheers and smaller windows. In the Custom Studio you can switch all three on the same curtain and watch it change.",
      "আইলেট রিং সবচেয়ে সহজে সরে আর আধুনিক, সমান ভাঁজ দেয়, আমাদের সবচেয়ে বেশি বেছে নেওয়া হেডিং। প্লিটেড দেখতে আনুষ্ঠানিক ও টেইলর্ড, ড্রয়িং রুমে সুন্দর। রড পকেট নরম ও গোছানো, শিয়ার আর ছোট জানালার জন্য সেরা। কাস্টম স্টুডিওতে একই পর্দায় তিনটিই বদলে দেখতে পারবেন।");
  if (has("colour","color","রঙ","rong","wall","দেয়াল","deyal","match","মিল","miliye","sofa colour","সোফার রঙ"))
    return S("A simple rule that rarely fails: take one colour already in the room, sofa, rug or cushion, and go two shades deeper for the curtain. Light walls love deep teal or royal blue; warm beige rooms glow with satin gold; grey rooms soften with our C9722 floral jacquard. What colour are your walls and sofa? I will match it exactly.",
      "সহজ একটা নিয়ম প্রায় কখনো ব্যর্থ হয় না: ঘরে আগে থেকে থাকা একটি রঙ নিন, সোফা, রাগ বা কুশন, আর পর্দার জন্য তার চেয়ে দুই শেড গভীরে যান। হালকা দেয়ালে ডিপ টিল বা রয়্যাল ব্লু সুন্দর; উষ্ণ বেজ ঘরে সাটিন গোল্ড জ্বলে ওঠে; ধূসর ঘর নরম হয় আমাদের C9722 ফ্লোরাল জ্যাকার্ডে। আপনার দেয়াল আর সোফার রঙ কী? ঠিক মিলিয়ে দিচ্ছি।");
  if (has("wash","ধোয়া","dhoya","clean","পরিষ্কার","porishkar","maintain","যত্ন","jotno","dust","ধুলো","dhula","repair","মেরামত","meramot","guarantee","গ্যারান্টি","warranty","ওয়ারেন্টি"))
    return S("Heavy curtains: vacuum gently with the brush nozzle monthly, and let us wash and repair them when they need it, that service is ours, charge applicable. Sheers can be hand washed cold and hung damp so creases fall out. And if a hem or ring ever gives up, bring it in; we look after what we made.",
      "ভারী পর্দা: মাসে একবার ব্রাশ নজল দিয়ে আলতো ভ্যাকুয়াম করুন, আর প্রয়োজনে ধোয়া ও মেরামত আমরাই করি, এই সেবা আমাদের, চার্জ প্রযোজ্য। শিয়ার ঠান্ডা পানিতে হাতে ধুয়ে ভেজা অবস্থায় ঝুলিয়ে দিলে ভাঁজ নিজে থেকেই মিলিয়ে যায়। হেম বা রিং কখনো ছেড়ে দিলে নিয়ে আসুন; আমরা যা বানিয়েছি তার যত্ন নিই।");
  if (has("rent","ভাড়া","bhara","vara","landlord","বাড়িওয়ালা","temporary","অস্থায়ী","বাসা বদল","basa bodol"))
    return S("For a rented home, eyelet curtains on a tension rod are kindest, no heavy drilling, and they travel with you to the next flat. Choose a neutral like C9722 light grey; it matches almost every wall you will ever rent. Tell me the window size and I will keep the estimate lean.",
      "ভাড়া বাসার জন্য আইলেট পর্দা সবচেয়ে বন্ধুসুলভ, ভারী ড্রিলিং নেই, পরের ফ্ল্যাটেও সঙ্গে যাবে। C9722 হালকা ধূসরের মতো নিরপেক্ষ রঙ বাছুন; ভাড়া নেওয়া প্রায় সব দেয়ালেই মানায়। জানালার মাপ বলুন, হিসাবটা হালকা রাখছি।");
  if (has("pet","cat","dog","বিড়াল","biral","কুকুর","kukur","পোষা"))
    return S("With pets, I steer you to tightly woven jacquard or chenille type fabric, claws slide instead of snagging, and a length that just clears the floor. Skip loose sheer hems at cat height. Our imported fabric range is a good, hard wearing start at " +
      taka(byId("rolls").price) + "/yard.",
      "পোষা প্রাণী থাকলে আমি আপনাকে ঘন বুননের জ্যাকার্ড বা শেনিল ধরনের ফেব্রিকের দিকে নিই, নখ আটকে না গিয়ে পিছলে যায়, আর মেঝে থেকে সামান্য ওপরে শেষ হওয়া দৈর্ঘ্য। বিড়ালের উচ্চতায় ঢিলা শিয়ারের হেম এড়িয়ে চলুন। আমাদের আমদানি করা ফেব্রিক রেঞ্জ টেকসই শুরু, " +
      taka(byId("rolls").price) + "/গজ।");

  /* cheaper curtain, no size yet, named options, one question */
  if (cheapAsk && has("curtain","পর্দা","porda","fabric","কাপড়","kapor","window","জানালা","janala","door","দরজা","dorja","best","ভালো","valo","bhalo","chai","চাই","kinbo","কিনব")){
    var cheapPick = aiCtx.room === "bedroom" ? byId("blackout") : byId("neutralnew");
    aiCtx.product = cheapPick.id; aiCtx.lastIntent = "recommend";
    return S(hello + "at a lower price, my honest suggestion is " + cheapPick.en + " at " + taka(cheapPick.price) +
      "/yard (indicative), or " + taka(cheapPick.price * 0.9) + "/yard for members, " +
      (cheapPick.id === "blackout" ? "heavy cloth that keeps the bedroom dark and cool. "
                                   : "beige, grey and cream panels that suit almost any wall and still fall in clean folds. ") +
      "The lowest of all is White Sheer at " + taka(byId("sheer").price) + "/yard (indicative), lovely for daylight and privacy, though alone it will not block strong sun." +
      "\nFabric runs 1 yard per foot of width, so a 5 ft × 7 ft window takes 5 yards, about " + taka(5 * cheapPick.price) +
      " (indicative) in " + cheapPick.en + ". What is your window or door width and height in feet and inches? I will work out your exact quantity and cost.",
      hello + "কম দামের মধ্যে আমার সৎ পরামর্শ হলো " + cheapPick.bn + ", প্রতি গজ " + taka(cheapPick.price) +
      " (আনুমানিক), মেম্বারদের জন্য প্রতি গজ " + taka(cheapPick.price * 0.9) + ", " +
      (cheapPick.id === "blackout" ? "ভারী কাপড়, বেডরুম অন্ধকার ও ঠান্ডা থাকবে। "
                                   : "বেজ, ধূসর ও ক্রিম প্যানেল, প্রায় সব দেয়ালের সঙ্গে মানায় আর ভাঁজও সুন্দর পড়ে। ") +
      "সবচেয়ে কম হলো সাদা শিয়ার, প্রতি গজ " + taka(byId("sheer").price) + " (আনুমানিক), দিনের আলো আর গোপনীয়তার জন্য সুন্দর, তবে একা কড়া রোদ আটকাবে না।" +
      "\nকাপড় লাগে প্রস্থের প্রতি ফুটে ১ গজ, তাই ৫ ফুট × ৭ ফুট জানালায় লাগে ৫ গজ, " + cheapPick.bn + "-এ আনুমানিক প্রায় " + taka(5 * cheapPick.price) +
      "। আপনার জানালা বা দরজার প্রস্থ আর উচ্চতা ফুট ইঞ্চিতে কত, বলবেন? ঠিক পরিমাণ আর খরচটা হিসাব করে দিচ্ছি।",
      hello + "kom damer moddhe amar shot poramorsho holo " + cheapPick.en + ", proti goj " + taka(cheapPick.price) +
      " (anumanik), memberder jonno proti goj " + taka(cheapPick.price * 0.9) + ". Shobcheye kom holo White Sheer, proti goj " +
      taka(byId("sheer").price) + " (anumanik), diner alo ar goponiyotar jonno sundor, tobe eka kora rod atkabe na." +
      "\nKapor lage prosther proti foote 1 goj, tai 5 foot x 7 foot janalay lage 5 goj, anumanik pray " + taka(5 * cheapPick.price) +
      ". Apnar janala ba dorjar prostho ar ucchota foot-inch e koto, bolben? Thik poriman ar khorochta hisab kore dicchi.");
  }

  /* prices / budget / discount */
  if (has("price","দাম","dam","cost","খরচ","khoroch","rate","রেট","how much","কত টাকা","koto taka","কত করে","koto kore","cheap","সস্তা","sosta","কম দাম","kom dam","expensive","দামি","discount","ছাড়","char","ডিসকাউন্ট","offer","অফার","দাম কেমন","dam kemon","প্রাইস")){
    if (aiCtx.budget){
      var within = PRODUCTS.filter(function(p){ return p.fabric && p.price <= aiCtx.budget; })
        .sort(function(a,b){ return b.price - a.price; })[0];
      if (within) return S(hello + "inside " + taka(aiCtx.budget) + " per yard, the strongest choice is " +
        aiProductLine(within, false) + ". Give me your window size and I will total it honestly, fabric and sheer together.",
        hello + "প্রতি গজ " + taka(aiCtx.budget) + "-এর মধ্যে সবচেয়ে শক্তিশালী বাছাই হলো " +
        aiProductLine(within, true) + "। জানালার মাপ দিন, ফেব্রিক আর শিয়ার মিলিয়ে সৎ হিসাব দিচ্ছি।");
    }
    return S("Indicative ranges, final rate is confirmed by measurement in the showroom. " + hello + "heavy curtains " + taka(byId("blackout").price) + " to " + taka(byId("gold").price) +
      "/yard, sheer from " + taka(byId("sheer").price) + "/yard, sofa fabrics from " + taka(byId("rolls").price) +
      "/yard, carpets from " + taka(byId("carpet").price) + ". Every piece on this site shows its price, and members take 10% off everything. Which room are we pricing for?",
      "আনুমানিক রেঞ্জ বলছি, চূড়ান্ত রেট শোরুমে মাপ অনুযায়ী নিশ্চিত হয়। " + hello + "ভারী পর্দা " + taka(byId("blackout").price) + " থেকে " + taka(byId("gold").price) +
      "/গজ, শিয়ার শুরু " + taka(byId("sheer").price) + "/গজ, সোফার ফেব্রিক শুরু " + taka(byId("rolls").price) +
      "/গজ, কার্পেট শুরু " + taka(byId("carpet").price) + "। এই সাইটের প্রতিটি পিসে দাম দেওয়া আছে, আর মেম্বাররা সবকিছুতে ১০% ছাড় পান। কোন ঘরের জন্য দাম দেখছি?",
      "Anumanik range bolchi, churanto rate showroom e map onujayi nishchit hoy. " + hello + "bhari porda " + taka(byId("blackout").price) + " theke " + taka(byId("gold").price) +
      "/goj, sheer shuru " + taka(byId("sheer").price) + "/goj, sofa fabric shuru " + taka(byId("rolls").price) +
      "/goj, carpet shuru " + taka(byId("carpet").price) + ". Ei site er protiti piece e dam deya ache, ar memberra shobkichute 10% char pan. Kon ghorer jonno dam dekhchi?");
  }

  /* company knowledge */
  if (has("membership","member","মেম্বার","register","রেজিস্টার","10%","১০%","member hobo","মেম্বার হব","সদস্য"))
    return S("Membership is simple: register your name and mobile once, there is a form on this page, and take 10% off every order, curtains to carpets. The showroom confirms by phone. Shall I point you to the form, or price something with the member rate first?",
      "মেম্বারশিপ সহজ: একবার নাম আর মোবাইল রেজিস্টার করুন, এই পেজেই ফর্ম আছে, আর প্রতিটি অর্ডারে ১০% ছাড় নিন, পর্দা থেকে কার্পেট। শোরুম ফোনে নিশ্চিত করবে। ফর্মের দিকে নিয়ে যাব, নাকি আগে মেম্বার রেটে কিছুর দাম হিসাব করব?",
      "Membership shohoj: ekbar naam ar mobile register korun, ei page ei form ache, ar protiti order e 10% char nin, porda theke carpet. Showroom phone e nishchit korbe. Form er dike niye jabo, naki age member rate e kichur dam hisab korbo?");
  if (has("delivery","ডেলিভারি","deliver","পাঠা","pathano","courier","কুরিয়ার","how long","কতদিন","kotodin","কয়দিন","koydin","কত দিন","koto din","days","দিনে","urgent","জরুরি","joruri","sylhet","সিলেট","khulna","খুলনা","rajshahi","রাজশাহী","outside dhaka","ঢাকার বাইরে","dhakar baire","পৌঁছা","pouchabe","কবে পাব","kobe pabo"))
    return S("Delivery is 7 days from the order date, anywhere in Bangladesh, and worldwide by courier if needed. Urgent delivery is possible by discussion. You can also pick up from the store; after full payment we deliver and install the curtains, with conveyance and fitting charges depending on location and quantity. Which district are you in?",
      "অর্ডারের তারিখ থেকে ৭ দিনে ডেলিভারি, সারা বাংলাদেশে, প্রয়োজনে কুরিয়ারে বিশ্বজুড়েও। আলোচনা সাপেক্ষে জরুরি ডেলিভারি সম্ভব। শোরুম থেকেও নিতে পারেন; পুরো পেমেন্টের পর আমরা ডেলিভারি ও পর্দা ইনস্টল করি, যাতায়াত ও ফিটিং চার্জ এলাকা ও পরিমাণ অনুযায়ী। আপনি কোন জেলায় আছেন?",
      "Order er tarikh theke 7 dine delivery, sara Bangladeshe, proyojone courier e bishwo jureo. Alochona sapekkhe joruri delivery sombhob. Showroom thekeo nite paren; puro payment er por amra delivery o porda install kori, jatayat o fitting charge elaka o poriman onujayi. Apni kon jelay achen?");
  if (has("advance","অগ্রিম","ogrim","payment","পেমেন্ট","bkash","বিকাশ","nagad","নগদ","emi","card","কার্ড","cash","নগদ টাকা","bank","ব্যাংক","installment","কিস্তি","kisti","cash on delivery","ক্যাশ অন ডেলিভারি"))
    return S("Terms are plain: 50% advance confirms the order, the remaining 50% before delivery and installation. We take bKash, Nagad, NPSB, bank deposit, cash and card, and EMI is available. Cheques and work orders are for corporate partners only.",
      "শর্ত সহজ: ৫০% অগ্রিমে অর্ডার নিশ্চিত, বাকি ৫০% ডেলিভারি ও ইনস্টলেশনের আগে। আমরা বিকাশ, নগদ, NPSB, ব্যাংক ডিপোজিট, নগদ টাকা ও কার্ড নিই, আর EMI আছে। চেক ও ওয়ার্ক অর্ডার শুধু কর্পোরেট পার্টনারদের জন্য।",
      "Shorto shohoj: 50% ogrime order nishchit, baki 50% delivery o installation er age. Amra bKash, Nagad, NPSB, bank deposit, nogod taka o card ni, ar EMI ache. Cheque o work order shudhu corporate partnerder jonno.");
  if (has("cancel","বাতিল","batil","return","ফেরত","ferot","refund","টাকা ফেরত","taka ferot","exchange","বদলি","bodli"))
    return S("I will be straight with you: once an order is confirmed it cannot be cancelled or returned, and the advance is not refundable, because your curtain is cut and stitched to your exact measurement. That is why our technician measures again before we cut. Anything about sizing worrying you? Let us settle it before you order.",
      "সোজাসাপ্টা বলছি: অর্ডার নিশ্চিত হলে বাতিল বা ফেরত হয় না, আর অগ্রিম ফেরতযোগ্য নয়, কারণ আপনার পর্দা আপনার ঠিক মাপে কেটে সেলাই করা হয়। তাই কাটার আগে আমাদের টেকনিশিয়ান আবার মাপ নেন। মাপ নিয়ে কোনো দুশ্চিন্তা আছে? অর্ডারের আগেই মিটিয়ে নিই।");
  if (has("order","অর্ডার","how to buy","process","প্রক্রিয়া","booking","বুকিং","order korbo","অর্ডার করব","কিভাবে কিন","kivabe kin","কীভাবে অর্ডার","kivabe order"))
    return S("Ordering is easy: choose the fabric here, on WhatsApp, by phone or in the showroom; we finalise the rate by measurement; 50% advance confirms it; our technician visits to measure; final bill; then delivery and fitting in 7 days. The Custom Studio on this site builds your order in a minute, or tell me your window size and I will start it here.",
      "অর্ডার সহজ: এখানে, হোয়াটসঅ্যাপে, ফোনে বা শোরুমে ফেব্রিক বাছুন; মাপ অনুযায়ী রেট ঠিক করি; ৫০% অগ্রিমে নিশ্চিত হয়; টেকনিশিয়ান এসে মাপ নেন; চূড়ান্ত বিল; তারপর ৭ দিনে ডেলিভারি ও ফিটিং। এই সাইটের কাস্টম স্টুডিওতে এক মিনিটে অর্ডার তৈরি হয়, কিংবা জানালার মাপ বলুন, আমি এখানেই শুরু করে দিচ্ছি।",
      "Order shohoj: ekhane, WhatsApp e, phone e ba showroom e fabric bachun; map onujayi rate thik kori; 50% ogrime nishchit hoy; technician eshe map nen; churanto bill; tarpor 7 dine delivery o fitting. Ei site er Custom Studio te ek minute e order toiri hoy, kingba janalar map bolun, ami ekhanei shuru kore dicchi.");
  if (has("install","ইনস্টল","fitting","ফিটিং","technician","টেকনিশিয়ান","measure at home","বাসায় মাপ","basay map","বাসায় এসে","এসে মাপ","মাপ নেন","মাপ নিতে আস","basay eshe","home service","হোম সার্ভিস","sample","স্যাম্পল","consult","visit","আসবেন","asben","লাগিয়ে দেবেন","lagiye diben","মাপ নিতে","map nite","মাপ কিভাবে","map kivabe","মাপ কীভাবে"))
    return S("Yes, free consultancy is bookable at the showroom or at your home, and for home service we bring samples and catalogues to you, then make and deliver at your location. After full payment we install the curtains; conveyance and fitting charges depend on location and quantity. Which area are you in? I will tell you the nearest showroom.",
      "হ্যাঁ, শোরুমে বা আপনার বাসায় ফ্রি পরামর্শ বুক করা যায়, আর হোম সার্ভিসে আমরা স্যাম্পল ও ক্যাটালগ নিয়ে আপনার কাছে আসি, তারপর তৈরি করে আপনার ঠিকানায় পৌঁছে দিই। পুরো পেমেন্টের পর পর্দা ইনস্টল করি; যাতায়াত ও ফিটিং চার্জ এলাকা ও পরিমাণ অনুযায়ী। আপনি কোন এলাকায়? কাছের শোরুমটা বলছি।",
      "Hya, showroom e ba apnar basay free poramorsho book kora jay, ar home service e amra sample o catalogue niye apnar kache ashi, tarpor toiri kore apnar thikanay pouche di. Puro payment er por porda install kori; jatayat o fitting charge elaka o poriman onujayi. Apni kon elakay achen, bolben? Kacher showroomta bolchi.");
  if (has("branch","শাখা","shakha","showroom","শোরুম","address","ঠিকানা","thikana","where","কোথায়","kothay","location","অবস্থান","mirpur","মিরপুর","elephant","এলিফ্যান্ট","chattogram","চট্টগ্রাম","chittagong","head office","প্রধান কার্যালয়","open","খোলা","khola","hours","কখন খোলে","kokhon khole","কয়টায়","koytay","phone number","ফোন নম্বর","নম্বর","নাম্বার","number","whatsapp number","যোগাযোগ","jogajog","contact","email","ইমেইল","কাছাকাছি","kachakachi","near me"))
    return S("Three doors are open to you: Mirpur, 617 Aziz Point, Begum Rokeya Sarani, West Kazipara, beside Metro Pillar 278 (01706 965962); Elephant Road head office, 235/1 Mohsin Tower, Bata Signal; and Chattogram, 820/A C.D.A Avenue, Dampara, GEC More (01799 777454). Helpline and WhatsApp: " + HELPLINE + ". Which is nearest you?",
      "তিনটি শোরুম আছে: মিরপুর, ৬১৭ আজিজ পয়েন্ট, বেগম রোকেয়া সরণি, পশ্চিম কাজীপাড়া, মেট্রো ২৭৮ নম্বর পিলারের পাশে (01706 965962, সোম থেকে শনি সকাল ১০টা থেকে রাত ৯টা, রবিবার বন্ধ); এলিফ্যান্ট রোড প্রধান কার্যালয়, ২৩৫/১ মহসিন টাওয়ার, বাটা সিগন্যাল (প্রতিদিন সকাল ১০টা থেকে রাত ৯:৩০); আর চট্টগ্রাম, ৮২০/এ সি.ডি.এ অ্যাভিনিউ, দামপাড়া, GEC মোড় (01799 777454, রবি থেকে বৃহস্পতি ও শনিবার সকাল ১০টা থেকে রাত ৯টা)। হেল্পলাইন ও হোয়াটসঅ্যাপ: " + HELPLINE + "। কোনটি আপনার কাছে?",
      "Tinti showroom ache: Mirpur, 617 Aziz Point, Begum Rokeya Sarani, West Kazipara, Metro Pillar 278 er pashe (01706 965962, Som theke Shoni shokal 10ta theke raat 9ta, Robibar bondho); Elephant Road head office, 235/1 Mohsin Tower, Bata Signal (protidin shokal 10ta theke raat 9:30); ar Chattogram, 820/A C.D.A Avenue, Dampara, GEC More (01799 777454). Helpline o WhatsApp: " + HELPLINE + ". Konti apnar kache?");
  if (has("corporate","কর্পোরেট","hotel","হোটেল","university","বিশ্ববিদ্যালয়","project","প্রজেক্ট","architect","আর্কিটেক্ট","interior designer","ইন্টেরিয়র ডিজাইনার","partner","পার্টনার","wholesale","পাইকারি","gov","সরকারি"))
    return S("Corporate work is a strength of the house, Asian University for Women, Dhaka and Chittagong Boat Clubs, Hotel Agrabad, Ocean Paradise Cox's Bazar, the Padma Bridge project and Chittagong Marine Academy have trusted us. Partnerships are open to corporate clients, architects, interior designers, suppliers and government projects; work orders are accepted from corporate partners. Curtain and sofa fabric wholesale is coming soon. Is this for a project of yours?",
      "কর্পোরেট কাজ আমাদের ঘরের শক্তি, এশিয়ান ইউনিভার্সিটি ফর উইমেন, ঢাকা ও চট্টগ্রাম বোট ক্লাব, হোটেল আগ্রাবাদ, ওশান প্যারাডাইস কক্সবাজার, পদ্মা সেতু প্রজেক্ট ও চট্টগ্রাম মেরিন একাডেমি আমাদের ওপর আস্থা রেখেছে। পার্টনারশিপ খোলা কর্পোরেট ক্লায়েন্ট, আর্কিটেক্ট, ইন্টেরিয়র ডিজাইনার, সাপ্লায়ার ও সরকারি প্রজেক্টের জন্য; ওয়ার্ক অর্ডার কর্পোরেট পার্টনারদের কাছ থেকে নেওয়া হয়। পর্দা ও সোফার ফেব্রিক পাইকারি শীঘ্রই আসছে। এটি কি আপনার কোনো প্রজেক্টের জন্য?",
      "Corporate kaj amader ghorer shokti, Asian University for Women, Dhaka o Chattogram Boat Club, Hotel Agrabad, Ocean Paradise Cox's Bazar, Padma Bridge project o Chattogram Marine Academy amader upor astha rekheche. Partnership khola corporate client, architect, interior designer, supplier o shorkari project er jonno; work order corporate partnerder kach theke neya hoy. Porda o sofa fabric paikari shighroi ashche. Eti ki apnar kono project er jonno, bolben? Project er poriman ar jaygata janle thik quotation er bebostha kore dicchi.");
  if (has("owner","মালিক","malik","founded","প্রতিষ্ঠা","history","ইতিহাস","itihas","since","কবে থেকে","kobe theke","company","কোম্পানি","who are you","তোমরা কে","আপনারা কে","আপনি কে","তুমি কে","apni ke","tumi ke","tomra ke"))
    return S("Gramsico Furnishing began in November 2014 in Chattogram and Mirpur, the furnishing arm of the Gramsico group founded by the late Mr. Mohsin, run today by his sons Md. Morsheduzzaman Ruman and Md. Ashaduzzaman Zaman. A one stop interior house: curtains, blinds, sheer, sofa fabrics, accessories, rugs, foam and bedding, for homes and commercial projects, with architects and designers on the team.",
      "গ্রামসিকো ফার্নিশিং শুরু হয় নভেম্বর ২০১৪ সালে চট্টগ্রাম ও মিরপুরে, প্রয়াত জনাব মহসিনের প্রতিষ্ঠিত গ্রামসিকো গ্রুপের ফার্নিশিং শাখা, আজ পরিচালনায় তাঁর দুই ছেলে মো. মোরশেদুজ্জামান রুমান ও মো. আশাদুজ্জামান জামান। ওয়ান স্টপ ইন্টেরিয়র হাউস: পর্দা, ব্লাইন্ডস, শিয়ার, সোফার ফেব্রিক, আনুষঙ্গিক, রাগ, ফোম আর বেডিং, বাসা ও বাণিজ্যিক প্রজেক্টের জন্য, দলে আর্কিটেক্ট ও ডিজাইনারসহ।");
  if (has("origin","আমদানি","import","china","চীন","turkey","তুরস্ক","india","ভারত","quality","মান","qc","original","আসল"))
    return S("Our fabrics come from China, India, Turkey, Indonesia and Bangladesh, and every lot is 100% QC controlled by our QC manager before it reaches the shelf. That is why the folds fall evenly and the colour you choose is the colour that hangs.",
      "আমাদের ফেব্রিক আসে চীন, ভারত, তুরস্ক, ইন্দোনেশিয়া ও বাংলাদেশ থেকে, আর প্রতিটি লট তাকে ওঠার আগে আমাদের QC ম্যানেজারের ১০০% পরীক্ষা পার হয়। তাই ভাঁজ সমানভাবে নামে, আর যে রঙ বাছেন সেই রঙই ঝোলে।");
  if (has("new arrival","নতুন এসেছে","notun esheche","new collection","নতুন কালেকশন","notun collection","latest","সর্বশেষ"))
    return S("Fresh on the shelf: Design C9722 floral jacquard (" + taka(byId("c9722").price) + "/yard), embroidered floral sheer, the Casaroca sofa fabric books, and new bedding. The C9722 is the one customers photograph most. Want it priced for your window?",
      "তাকে সদ্য উঠেছে: ডিজাইন C9722 ফ্লোরাল জ্যাকার্ড (" + taka(byId("c9722").price) + "/গজ), এমব্রয়ডারি ফ্লোরাল শিয়ার, কাসারোকা সোফার ফেব্রিক বুক, আর নতুন বেডিং। C9722 ডিজাইনটার ছবিই কাস্টমাররা সবচেয়ে বেশি তোলেন। আপনার জানালার জন্য দাম হিসাব করব?");
  if (has("best seller","বেস্ট সেলার","popular","জনপ্রিয়","jonopriyo","most sold","সবচেয়ে বেশি বিক্রি","সবচেয়ে ভালো পর্দা","shobcheye valo porda"))
    return S("Our best sellers earn it: deep teal luxury, satin gold, royal blue heavy, white sheer and the imported carpets. Teal for living rooms, gold for drawing rooms, sheer behind everything. Which room shall we dress first?",
      "আমাদের বেস্ট সেলাররা যোগ্যতা দিয়েই সেখানে: ডিপ টিল লাক্সারি, সাটিন গোল্ড, রয়্যাল ব্লু ভারী, সাদা শিয়ার আর আমদানি করা কার্পেট। লিভিং রুমে টিল, ড্রয়িং রুমে গোল্ড, সবকিছুর পেছনে শিয়ার। কোন ঘরটা আগে সাজাব?");
  if (has("facebook","ফেসবুক","instagram","ইনস্টাগ্রাম","tiktok","টিকটক","youtube","ইউটিউব","social","সোশ্যাল","page","পেজ"))
    return S("Find us on Facebook at @gramsicofurnishingbd, new arrivals and customer homes are posted there. Instagram, YouTube and TikTok are not running yet; WhatsApp on " + HELPLINE + " reaches us fastest.",
      "ফেসবুকে আমাদের পাবেন @gramsicofurnishingbd-তে, নতুন কালেকশন আর কাস্টমারদের ঘর সেখানে পোস্ট হয়। ইনস্টাগ্রাম, ইউটিউব ও টিকটক এখনো চালু হয়নি; " + HELPLINE + " নম্বরে হোয়াটসঅ্যাপেই সবচেয়ে দ্রুত পাবেন।");
  if (has("photo","ছবি","chobi","picture","upload","আপলোড","review","রিভিউ"))
    return S("We love seeing finished windows. There is a photo option on this page, add your installed curtain and send it to us on WhatsApp; with your permission we feature favourite homes. And if you are choosing, send us a photo of your room and we will match fabric to your wall colour.",
      "তৈরি জানালা দেখতে আমাদের খুব ভালো লাগে। এই পেজেই ছবি যোগ করার অপশন আছে, লাগানো পর্দার ছবি যোগ করে হোয়াটসঅ্যাপে পাঠান; অনুমতি নিয়ে পছন্দের ঘরগুলো আমরা তুলে ধরি। আর বাছাইয়ের সময় হলে ঘরের ছবি পাঠান, দেয়ালের রঙের সঙ্গে ফেব্রিক মিলিয়ে দেব।");

  /* short yes/no continuation */
  if (has("bujhlam na","বুঝলাম না","bujhina","বুঝি না","bujte parchi na","বুঝতে পারছি না","clear na","ক্লিয়ার না")){
    return S(hello + "sorry, let me say it simply. If your window is 5 feet wide, you need 5 yards of fabric, that is our standard, 1 yard for every foot. Tell me just your window width and which room, and I will do the rest of the maths for you.",
      hello + "দুঃখিত, সহজ করে বলছি। আপনার জানালা যদি ৫ ফুট চওড়া হয়, কাপড় লাগবে ৫ গজ, এটাই আমাদের স্ট্যান্ডার্ড, প্রতি ফুটে ১ গজ। শুধু জানালার প্রস্থ আর কোন ঘর, এটুকু বলুন, বাকি হিসাবটা আমি করে দিচ্ছি।",
      hello + "dukkhito, shohoj kore bolchi. Apnar janala jodi 5 foot chowra hoy, kapor lagbe 5 goj, etai amader standard, proti foote 1 goj. Shudhu janalar prostho ar kon ghor, etuku bolun, baki hisabta ami kore dicchi.");
  }
  if (q.length < 30 && has("bujhlam","বুঝলাম","accha","আচ্ছা","hmm","oh accha","ও আচ্ছা") &&
      !has("na","না","bujhlam na","বুঝলাম না")){
    return S(hello + "of course. Whenever you are ready, tell me about the room, or ask me anything else that is on your mind.",
      hello + "জি, অবশ্যই। যখনই তৈরি হবেন, ঘরটার কথা বলুন, কিংবা মনে যা আছে জিজ্ঞাসা করুন।",
      hello + "ji, obosshoi. Jokhoni toiri hoben, ghortar kotha bolun, kingba mone ja ache jiggesha korun.");
  }
  if (has("yes","হ্যাঁ","ha","ok","ঠিক আছে","thik ache","sure","অবশ্যই","obosshoi") && q.length < 24){
    if (aiCtx.lastIntent === "recommend" || aiCtx.lastIntent === "measure")
      return S("Wonderful. Give me the window width and height in feet, for example 5 by 7, and I will give you the exact fabric, folds and cost, member rate included.",
        "চমৎকার। জানালার প্রস্থ আর উচ্চতা ফুটে বলুন, যেমন ৫ বাই ৭, ঠিক কত কাপড়, ভাঁজ আর খরচ, মেম্বার রেটসহ হিসাব দিচ্ছি।");
    return S("Wonderful. Which room shall we start with, bedroom, living room, or drawing room?",
      "চমৎকার। কোন ঘর দিয়ে শুরু করব, বেডরুম, লিভিং রুম, নাকি ড্রয়িং রুম?");
  }

  /* what we sell / browsing */
  if (has("what do you sell","what do you have","কী কী আছে","কি কি আছে","কী পাওয়া যায়","কি পাওয়া যায়","ki ki ache","ki pawa jay","collection","কালেকশন","দেখতে চাই","dekhte chai","দেখান","dekhan","show me","সব পণ্য","product list","কী কী পণ্য"))
    return S(hello + "we keep curtains, blinds, sheer, sofa fabrics, curtain accessories, rugs and carpets, foam and bedding, all finished to your measurement. Our most loved pieces are the deep teal and satin gold curtains, the new C9722 floral jacquard, and white sheer. Which room shall we start with?",
      hello + "আমাদের কাছে আছে পর্দা, ব্লাইন্ডস, শিয়ার, সোফার ফেব্রিক, পর্দার আনুষঙ্গিক, রাগ ও কার্পেট, ফোম আর বেডিং, সবই আপনার মাপে তৈরি। সবচেয়ে পছন্দের হলো ডিপ টিল ও সাটিন গোল্ড পর্দা, নতুন C9722 ফ্লোরাল জ্যাকার্ড, আর সাদা শিয়ার। কোন ঘর দিয়ে শুরু করব?",
      hello + "amader kache ache porda, blinds, sheer, sofa fabric, pordar accessories, rug o carpet, foam ar bedding, shobi apnar mape toiri. Shobcheye pochonder holo deep teal o satin gold porda, notun C9722 floral jacquard, ar sada sheer. Kon ghor diye shuru korbo?");
  if (has("furniture","ফার্নিচার","home decor","হোম ডেকর","interior design","ইন্টেরিয়র ডিজাইন","sofa set","সোফা সেট","dining table"))
    return S("Furniture, home décor and full interior design services are coming soon to Gramsico. Today we dress the window and the sofa fabric, and our team includes architects and designers for project work. Shall I help with curtains or fabric in the meantime?",
      "ফার্নিচার, হোম ডেকর আর পূর্ণ ইন্টেরিয়র ডিজাইন সেবা শীঘ্রই গ্রামসিকোতে আসছে। আজ আমরা জানালা আর সোফার ফেব্রিক সাজাই, আর প্রজেক্টের কাজে আমাদের দলে আর্কিটেক্ট ও ডিজাইনার আছেন। এর মধ্যে পর্দা বা ফেব্রিক নিয়ে সাহায্য করব?",
      "Furniture, home decor ar purno interior design seba shighroi Gramsico te ashche. Aaj amra janala ar sofa fabric sajai. Er moddhe porda ba fabric niye sahajjo korbo?");
  if (has("ready made","readymade","রেডিমেড","ready curtain","তৈরি পর্দা"))
    return S("Our curtains are made to your exact measurement rather than ready made, so the folds and length are right for your window. The standard is simple: 1 yard per foot of width, 2 curtains, 8 folds each. Give me your window size and I will price it.",
      "আমাদের পর্দা রেডিমেড নয়, আপনার ঠিক মাপে তৈরি, যাতে ভাঁজ আর দৈর্ঘ্য জানালার জন্য ঠিক থাকে। স্ট্যান্ডার্ড সহজ: প্রস্থের প্রতি ফুটে ১ গজ, ২টি পর্দা, প্রতিটিতে ৮ ভাঁজ। জানালার মাপ দিন, দাম হিসাব করে দিচ্ছি।",
      "Amader porda readymade noy, apnar thik mape toiri, jate vaj ar doirgho janalar jonno thik thake. Standard shohoj: prosther proti foote 1 goj, 2ti porda, protitite 8 vaj. Janalar map din, dam hisab kore dicchi.");
  if (has("stitching","সেলাই","selai","tailor","টেইলর","making charge","বানানোর খরচ"))
    return S("Cutting and stitching to your measurement is part of how we work, the final rate is confirmed by measurement in the showroom, so there are no surprises later. Tell me the fabric you like and your window size, and I will give you an honest estimate first.",
      "আপনার মাপে কাটা আর সেলাই আমাদের কাজেরই অংশ, চূড়ান্ত রেট শোরুমে মাপ অনুযায়ী নিশ্চিত হয়, যাতে পরে কোনো চমক না থাকে। পছন্দের ফেব্রিক আর জানালার মাপ বলুন, আগে সৎ একটা হিসাব দিচ্ছি।",
      "Apnar mape kata ar selai amader kajeri ongsho, churanto rate showroom e map onujayi nishchit hoy. Pochonder fabric ar janalar map bolun, age shot ekta hisab dicchi.");
  if (has("how many curtain","কয়টা পর্দা","koyta porda","কয়টি পর্দা","panels","প্যানেল","folds","ভাঁজ","vaj","length","লম্বা","lomba","floor","মেঝে","mejhe"))
    return S("Our standard make is 2 curtains with 8 folds each, using 1 yard of fabric per foot of window width, fully customisable. For length, most customers finish just above the floor for easy cleaning, or touching the floor for a formal fall. What is your window width and height?",
      "আমাদের স্ট্যান্ডার্ড তৈরি হলো ২টি পর্দা, প্রতিটিতে ৮ ভাঁজ, প্রস্থের প্রতি ফুটে ১ গজ কাপড়, পুরোপুরি কাস্টমাইজ করা যায়। দৈর্ঘ্যে বেশিরভাগ কাস্টমার মেঝের সামান্য ওপরে শেষ করেন সহজে পরিষ্কারের জন্য, কিংবা আনুষ্ঠানিক ঝুলের জন্য মেঝে ছুঁয়ে। আপনার জানালার প্রস্থ আর উচ্চতা কত?",
      "Amader standard toiri holo 2ti porda, protitite 8 vaj, prosther proti foote 1 goj kapor, puropuri customise kora jay. Apnar janalar prostho ar ucchota koto?");
  if (has("minimum","সর্বনিম্ন","shorbonimno","wholesale price","পাইকারি দাম"))
    return S("There is no awkward minimum for a home order, one window is enough for us to measure, make and fit. Wholesale for curtain and sofa fabric is coming soon; for a project quantity, talk to us on " + HELPLINE + " and we will quote properly.",
      "বাসার অর্ডারে কোনো অস্বস্তিকর সর্বনিম্ন নেই, একটা জানালাই আমাদের মাপ, তৈরি আর ফিটিংয়ের জন্য যথেষ্ট। পর্দা ও সোফার ফেব্রিক পাইকারি শীঘ্রই আসছে; প্রজেক্টের পরিমাণের জন্য " + HELPLINE + " নম্বরে কথা বলুন, ঠিকমতো কোটেশন দেব।",
      "Basar order e kono shorbonimno nei, ekta janalai amader map, toiri ar fitting er jonno jothesto. Project er porimaner jonno " + HELPLINE + " nombore kotha bolun.");

  /* professional fallback: acknowledge, clarify with options, offer a person */
  aiCtx.lastIntent = "fallback";
  aiCtx.fallbacks++;
  if (aiCtx.fallbacks >= 3)
    return S(hello + "let me bring a person in so you get the exact answer. Our team is on helpline and WhatsApp " + HELPLINE +
      ", and you are welcome at Mirpur, Elephant Road or Chattogram. Or pick one here and I will continue: curtain choice, price, measurement, delivery, or showroom visit?",
      hello + "ঠিক উত্তরটা পেতে একজন মানুষকে নিয়ে আসি। আমাদের টিম হেল্পলাইন ও হোয়াটসঅ্যাপে আছে " + HELPLINE +
      " নম্বরে, আর মিরপুর, এলিফ্যান্ট রোড বা চট্টগ্রাম শোরুমে আসতে পারেন। কিংবা এখান থেকে একটি বেছে নিন, আমি এগিয়ে যাচ্ছি: পর্দা বাছাই, দাম, মাপ, ডেলিভারি, নাকি শোরুমে আসা?",
      hello + "thik uttorta pete ekjon manushke niye ashi. Amader team helpline o WhatsApp e ache " + HELPLINE +
      " nombore, ar Mirpur, Elephant Road ba Chattogram showroom e aste paren. Kingba ekhan theke ekti beche nin: porda bachai, dam, map, delivery, naki showroom e asha?");
  if (aiCtx.fallbacks === 2)
    return S(hello + "I want to get this right for you. Are you choosing a curtain, checking a price, or planning an order? Tell me in your own words, even the room and window size is enough for me to work out the fabric, folds and cost.",
      hello + "আপনার জন্য ঠিকমতোই করতে চাই। আপনি কি পর্দা বাছছেন, দাম জানতে চাইছেন, নাকি অর্ডারের পরিকল্পনা করছেন? নিজের ভাষায় বললেই হবে, ঘর আর জানালার মাপটুকু জানলেই কাপড়, ভাঁজ আর খরচ হিসাব করে দিতে পারব।",
      hello + "apnar jonno thikmotoi korte chai. Apni ki porda bachchen, dam jante chaichen, naki order er porikolpona korchen? Nijer bhashay bollei hobe, ghor ar janalar maptuku janlei kapor, vaj ar khoroch hisab kore dite parbo.");
  return S(hello + "thank you, I understand. So that I suggest the right fabric rather than guess, may I know which room it is for and the window or door width and height in feet and inches? With that I will name a suitable option, the exact yards, panels and folds, and an indicative cost.",
    hello + "ধন্যবাদ, বুঝতে পেরেছি। আন্দাজে না বলে ঠিক ফেব্রিকটা সাজেস্ট করতে, কোন ঘরের জন্য আর জানালা বা দরজার প্রস্থ ও উচ্চতা ফুট ইঞ্চিতে কত, বলবেন? তাহলেই উপযুক্ত অপশনের নাম, ঠিক কত গজ, কয়টি প্যানেল ও ভাঁজ, আর আনুমানিক খরচটা হিসাব করে দিচ্ছি।",
    hello + "dhonnobad, bujhte perechi. Andaje na bole thik fabricta suggest korte, kon ghorer jonno ar janala ba dorjar prostho o ucchota foot-inch e koto, bolben? Taholei upojukto option er naam, thik koto goj, koyti panel o vaj, ar anumanik khorochta hisab kore dicchi.");
}
function aiAsk(q){
  if (!q.trim() || state.aiBusy) return;
  state.ai.push({who:"me", text:q.trim()});
  state.aiBusy = true; aiRefresh(true);
  setTimeout(function(){
    var ans = aiAnswer(q);
    if (aiCtx.lastIntent !== "fallback") aiCtx.fallbacks = 0;
    state.aiBusy = false;
    state.ai.push({who:"bot", text:ans});
    aiRefresh(true);
  }, 650);
}

/* ---------------- render & behaviour ---------------- */
/* Page changes land instantly. html{scroll-behavior:smooth} made every
   navigation (Start in the Custom Studio, menu, sign-in, footer) glide
   slowly through the new page from the old scroll depth, so the studio
   looked broken and the header vanished mid-flight. */
function scrollNow(y){
  var de = document.documentElement, prev = de.style.scrollBehavior;
  de.style.scrollBehavior = "auto";
  window.scrollTo(0, Math.max(0, y));
  de.style.scrollBehavior = prev;
}
function scrollToEl(el, offset){
  if (!el) return;
  scrollNow(el.getBoundingClientRect().top + window.scrollY - (offset || 0));
}
/* Phone product view: the fixed bottom order bar steps aside only
   while the three product buttons are on screen, so it never covers
   Make it to my measurement; scrolling past them brings it back. */
var orderBarObs = null;
function initOrderBar(){
  if (orderBarObs){ orderBarObs.disconnect(); orderBarObs = null; }
  var bar = document.querySelector(".order-bar");
  var cta = document.querySelector(".pcta");
  if (!bar || !cta || !("IntersectionObserver" in window)) return;
  orderBarObs = new IntersectionObserver(function(entries){
    bar.classList.toggle("ob-hidden", entries[0].isIntersecting);
  }, {threshold: 0.1});
  orderBarObs.observe(cta);
}
function render(keepScroll){
  var y = window.scrollY;
  document.body.className = (state.lang === "bn" ? "lang-bn " : "") + "view-" + state.view +
    (state.info ? " info-open" : "") +
    /* keep the cream pinned header while scrolled: wiping this class on
       every render left a white logo/icons on cream until the next scroll */
    (keepScroll && y > 40 ? " scrolled" : "");
  document.documentElement.lang = state.lang === "bn" ? "bn" : "en";
  var main = state.view === "bookpage" ? bookPageHtml()
           : state.view === "discountpage" ? discountPageHtml()
           : state.view === "aboutpage" ? aboutPageHtml()
           : state.view === "book" ? bookHtml()
           : state.view === "assistant" ? assistantHtml()
           : state.view === "finder" ? finderHtml()
           : state.view === "studio" ? studioHtml()
           : state.view === "order" ? orderHtml()
           : state.view === "orders" ? ordersHtml()
           : state.view === "collection" ? collectionHtml()
           : state.view === "product" ? productHtml()
           : homeHtml();
  var ae = document.activeElement, focusSel = null;
  if (keepScroll && ae && ae.getAttribute && ae.getAttribute("data-act")){
    focusSel = '[data-act="' + ae.getAttribute("data-act") + '"]';
    ["data-id","data-val","data-field","data-view","data-topic","data-lang","data-i"].forEach(function(a){
      if (ae.getAttribute(a)) focusSel += '[' + a + '="' + ae.getAttribute(a) + '"]';
    });
  }
  document.getElementById("app").innerHTML = headerHtml() + "<main>" + main + "</main>" + footerHtml() + infoModalHtml();
  document.documentElement.style.overflow = state.cartOpen ? "hidden" : "";
  refreshCartDrawer();
  scrollNow(keepScroll ? y : 0);
  if (focusSel){
    var fe = document.querySelector(focusSel);
    if (fe) fe.focus({preventScroll:true});
  }
  if (window.innerWidth <= 719)
    document.querySelectorAll(".pstep").forEach(function(d){ d.removeAttribute("open"); });
  initZoom(); bindAi(); bindUpload(); bindReviews(); initMotion(); initRowPeek(); initOrderBar();
}


/* Best Selling + Discounts endless round slide, every width.
   Each sliding row never ends: its set of cards is cloned once
   before and once after the originals, the row starts on the
   originals, and whenever the scroll position drifts into a
   clone the position is shifted back by exactly one set width, the clone is identical, so the shift is invisible and the
   visitor can drag, swipe, wheel or let it drift round and
   round for ever, in either direction. On desktop the homepage
   scroller is .bs-rows (the .bs-row wrappers are display:contents
   there, so the wrappers are the cloned units); on a phone, and
   in the Discount page's two desktop lines, each .bs-row is its
   own scroller and its cards are the units.
   The rows also drift slowly on their own in one direction,
   round and round; touching, dragging, wheeling or tabbing into
   a row pauses the drift and it resumes after a few idle
   seconds. It never drifts off-screen, in a hidden tab, or for
   reduced-motion visitors (manual endless sliding still works). */
var rowDriftObserver = null, rowDriftRaf = 0;
var rowLoopResizeBound = false, rowLoopLastWidth = 0;
/* Vertical scroll guard: while a finger is down anywhere, or
   the page itself is still scrolling (momentum included, the
   deadline keeps moving with every page scroll event), the
   drift must not write scrollLeft into a product row. Writing
   it mid-gesture is what made the page stick on a phone once
   a sliding row (the next products peeking in) reached the
   finger: the browser handed the gesture to the row instead
   of the page. The slide resumes the moment scrolling stops. */
var pageTouchActive = false, pageScrollUntil = 0, driftGuardBound = false;
function bindDriftGuard(){
  if (driftGuardBound) return;
  driftGuardBound = true;
  document.addEventListener("touchstart", function(){
    pageTouchActive = true;
  }, {passive:true});
  function touchLifted(){
    pageTouchActive = false;
    /* keep the drift still while the page finishes its momentum
       scroll; the scroll listener below keeps pushing this
       deadline out for as long as the page is actually moving,
       so the slide only resumes once scrolling has settled */
    pageScrollUntil = Math.max(pageScrollUntil,
      performance.now() + 650);
  }
  document.addEventListener("touchend", touchLifted, {passive:true});
  document.addEventListener("touchcancel", touchLifted, {passive:true});
  window.addEventListener("scroll", function(){
    pageScrollUntil = performance.now() + 400;
  }, {passive:true});
}
function loopRefEl(unit){
  return (unit.classList && unit.classList.contains("card"))
    ? unit : unit.querySelector(".card");
}
function wrapLoopRow(row){
  var p = row._loopPeriod;
  if (!p) return;
  var x = row.scrollLeft, shift = 0;
  while (x < p * 0.35){ x += p; shift += p; }
  while (x >= p * 1.65){ x -= p; shift -= p; }
  if (!shift) return;
  row.scrollLeft = x;
  if (row._drift) row._drift.pos += shift;
  if (typeof bsDrag !== "undefined" && bsDrag && bsDrag.scroller === row)
    bsDrag.startLeft += shift;
}
function setupLoopRow(row){
  var units = Array.prototype.slice.call(row.children).filter(function(u){
    return !u.hasAttribute("data-loop-clone");
  });
  if (units.length < 2) return false;
  function cloneSet(){
    return units.map(function(u){
      var c = u.cloneNode(true);
      c.setAttribute("data-loop-clone", "1");
      c.setAttribute("aria-hidden", "true");
      var cards = c.classList.contains("card") ? [c]
        : Array.prototype.slice.call(c.querySelectorAll(".card"));
      cards.forEach(function(card){
        card.classList.add("in");
        card.style.transitionDelay = "";
      });
      c.querySelectorAll("button,a,input,[tabindex]").forEach(function(el){
        el.setAttribute("tabindex", "-1");
      });
      return c;
    });
  }
  var before = cloneSet(), after = cloneSet();
  before.forEach(function(c){ row.insertBefore(c, units[0]); });
  after.forEach(function(c){ row.appendChild(c); });
  var firstRef = loopRefEl(before[0]), origRef = loopRefEl(units[0]);
  var period = (firstRef && origRef)
    ? origRef.offsetLeft - firstRef.offsetLeft : 0;
  if (!(period > row.clientWidth)){
    before.concat(after).forEach(function(c){ c.remove(); });
    return false;
  }
  row._loopPeriod = period;
  row.scrollLeft = period;
  if (!row._loopBound){
    row._loopBound = true;
    row.addEventListener("scroll", function(){ wrapLoopRow(row); },
      {passive:true});
  }
  return true;
}
function cleanLoopClones(){
  document.querySelectorAll("[data-loop-clone]").forEach(function(el){
    el.remove();
  });
  document.querySelectorAll(
    ".best-selling .bs-rows, .best-selling .bs-row," +
    "#discounts .bs-rows, #discounts .bs-row").forEach(function(el){
    el._loopPeriod = 0;
    el.scrollLeft = 0;
  });
}
function initRowPeek(){
  if (rowDriftObserver){ rowDriftObserver.disconnect(); rowDriftObserver = null; }
  if (rowDriftRaf){ cancelAnimationFrame(rowDriftRaf); rowDriftRaf = 0; }
  cleanLoopClones();
  var candidates = document.querySelectorAll(
    ".best-selling .bs-rows, .best-selling .bs-row," +
    "#discounts .bs-rows, #discounts .bs-row");
  var rows = [];
  candidates.forEach(function(el){
    var ox = window.getComputedStyle(el).overflowX;
    if (ox !== "auto" && ox !== "scroll") return;
    if (el.clientWidth < 40) return;
    rows.push(el);
  });
  rows.forEach(function(row){ setupLoopRow(row); });
  if (!rowLoopResizeBound){
    rowLoopResizeBound = true;
    rowLoopLastWidth = window.innerWidth;
    var resizeTimer = 0;
    window.addEventListener("resize", function(){
      if (window.innerWidth === rowLoopLastWidth) return;
      rowLoopLastWidth = window.innerWidth;
      clearTimeout(resizeTimer);
      /* card widths are percentages, so a new width means a new
         set width: rebuild the clones for the new layout */
      resizeTimer = setTimeout(initRowPeek, 220);
    });
  }
  if (!rows.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  bindDriftGuard();
  rows.forEach(function(row, i){
    row._drift = {
      /* a touch slower/faster per row so lines never move in
         lockstep; always the same way, round and round */
      speed: ((row.closest && row.closest("#discounts")) ? 23 : 27)
        + (i % 2) * 3,
      visible: false, idleUntil: 0,
      pos: row.scrollLeft
    };
    function pause(ms){
      row._drift.idleUntil = performance.now() + (ms || 3500);
      row.classList.remove("bs-drifting");
    }
    /* a finger scrolling the page over the row must not stop
       the slide for seconds: only the wheel pauses it briefly,
       and lifting the finger resumes it almost at once */
    row.addEventListener("wheel", function(){ pause(1200); }, {passive:true});
    row.addEventListener("pointerup", function(){ pause(700); }, {passive:true});
    row.addEventListener("touchend", function(){ pause(700); }, {passive:true});
    /* hovering alone does not pause it, resting the mouse on
       the row to watch it slide must not stop the slide */
    row.addEventListener("focusin", function(){ pause(2500); });
  });
  if ("IntersectionObserver" in window){
    rowDriftObserver = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        en.target._drift.visible = en.isIntersecting;
        if (en.isIntersecting)
          en.target._drift.pos = en.target.scrollLeft;
      });
    }, {threshold: 0.01, rootMargin: "90px 0px"});
    rows.forEach(function(row){ rowDriftObserver.observe(row); });
  } else {
    rows.forEach(function(row){ row._drift.visible = true; });
  }
  var last = null;
  function frame(t){
    rowDriftRaf = requestAnimationFrame(frame);
    if (last === null){ last = t; return; }
    var dt = Math.min(t - last, 80); last = t;
    if (document.hidden) return;
    rows.forEach(function(row){
      var d = row._drift;
      if (!d || !d.visible || t < d.idleUntil ||
          pageTouchActive || t < pageScrollUntil){
        if (d) d.pos = row.scrollLeft;
        return;
      }
      if (typeof bsDrag !== "undefined" && bsDrag && bsDrag.scroller === row){
        d.pos = row.scrollLeft; return;
      }
      /* a hand swipe still gliding on its momentum owns the row;
         the drift waits, then picks up from where it stopped */
      if (typeof bsMomentum !== "undefined" && bsMomentum &&
          typeof bsMomentumRow !== "undefined" && bsMomentumRow === row){
        d.pos = row.scrollLeft; return;
      }
      var p = row._loopPeriod;
      if (!p) return;
      /* if the visitor (or a resize) moved the row, follow it */
      if (Math.abs(row.scrollLeft - d.pos) > 2) d.pos = row.scrollLeft;
      d.pos += d.speed * dt / 1000;
      if (d.pos >= p * 1.65) d.pos -= p;
      row.classList.add("bs-drifting");
      row.scrollLeft = d.pos;
    });
  }
  rowDriftRaf = requestAnimationFrame(frame);
}

/* Quiet varied motion: each kind of block enters its own way, once.
   Transform/opacity only; reduced-motion and no-IO both leave the
   page fully visible with no animation at all. */
var motionObserver = null;
function initMotion(){
  if (motionObserver){ motionObserver.disconnect(); motionObserver = null; }
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var groups = [
    [".gm-head,.reviews-head", "rv-head"],
    [".sec-head,.pagehead .wrap", "rv-up"],
    [".card", "rv-card"],
    [".cat-tile,.room-tile,.main3-tile,.room,.ed-ph", "rv-tile"],
    [".step,.order-form", "rv-left"],
    [".order-summary", "rv-right"],
    [".about-media", "rv-fade"],
    [".fab", "rv-card"]
  ];
  var seen = [];
  groups.forEach(function(g){
    document.querySelectorAll("main " + g[0]).forEach(function(el, i){
      if (seen.indexOf(el) !== -1) return;
      /* already on screen when the page appears: show it directly,
         settled, with no reveal movement; only what is below the
         fold rises in as the visitor scrolls to it */
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) return;
      seen.push(el);
      el.classList.add("rv", g[1]);
      if (g[1] === "rv-card" || g[0] === ".fab")
        el.style.transitionDelay = ((i % 4) * 65) + "ms";
    });
  });
  if (!seen.length) return;
  var ioAlive = false;
  motionObserver = new IntersectionObserver(function(entries){
    ioAlive = true;
    entries.forEach(function(en){
      if (en.isIntersecting){
        en.target.classList.add("in");
        motionObserver.unobserve(en.target);
        /* stagger delay must not lag later hover movement */
        setTimeout(function(){ en.target.style.transitionDelay = ""; }, 950);
      }
    });
  }, {threshold: 0.06, rootMargin: "0px 0px -36px 0px"});
  seen.forEach(function(el){ motionObserver.observe(el); });
  /* safety only if the observer never reports at all */
  setTimeout(function(){
    if (!ioAlive) seen.forEach(function(el){
      el.classList.add("in"); el.style.transitionDelay = ""; });
  }, 1600);
}
function bindReviews(){
  var m = document.getElementById("reviewMarquee");
  if (!m) return;
  var btn = document.getElementById("reviewPause");
  var resumeTimer = null;
  if (btn) btn.addEventListener("click", function(){
    var paused = m.classList.toggle("is-paused");
    btn.setAttribute("aria-pressed", paused ? "true" : "false");
    btn.querySelector(".rp-ic").textContent = paused ? "▶" : "❚❚";
    btn.querySelector(".rp-label").textContent = paused
      ? (state.lang === "bn" ? "রিভিউ চালান" : "Play reviews")
      : (state.lang === "bn" ? "রিভিউ থামান" : "Pause reviews");
  });
  m.addEventListener("pointerdown", function(e){
    if (e.pointerType === "mouse") return;
    if (resumeTimer) clearTimeout(resumeTimer);
    m.classList.add("touch-paused");
  }, {passive:true});
  function resume(e){
    if (e.pointerType === "mouse") return;
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(function(){ m.classList.remove("touch-paused"); }, 2200);
  }
  m.addEventListener("pointerup", resume, {passive:true});
  m.addEventListener("pointercancel", resume, {passive:true});
}
function initZoom(){
  document.querySelectorAll(".gallery-main").forEach(function(stage){
    var lens = stage.querySelector(".lens");
    lens.style.backgroundImage = "url(" + stage.getAttribute("data-zoom") + ")";
    var zoomRaf = 0, lastEvent = null;
    function move(e){
      lastEvent = e;
      if (zoomRaf) return;
      zoomRaf = requestAnimationFrame(function(){
        zoomRaf = 0;
        var ev = lastEvent; if (!ev) return;
        var r = stage.getBoundingClientRect();
        var x = Math.max(0, Math.min(r.width, ev.clientX - r.left));
        var y = Math.max(0, Math.min(r.height, ev.clientY - r.top));
        var lw = lens.offsetWidth, lh = lens.offsetHeight, z = 2;
        lens.style.transform = "translate3d(" + (x - lw / 2) + "px," + (y - lh / 2) + "px,0)";
        lens.style.backgroundSize = (r.width * z) + "px " + (r.height * z) + "px";
        lens.style.backgroundPosition = (-(x * z - lw / 2)) + "px " + (-(y * z - lh / 2)) + "px";
        stage.classList.add("active");
      });
    }
    stage.addEventListener("pointermove", move, {passive:true});
    stage.addEventListener("pointerdown", move, {passive:true});
    stage.addEventListener("pointerleave", function(){ stage.classList.remove("active"); }, {passive:true});
    stage.addEventListener("pointerup", function(e){
      if (e.pointerType !== "mouse") stage.classList.remove("active"); }, {passive:true});
  });
}
function bindAi(){
  var form = document.getElementById("aiForm");
  if (!form) return;
  aiRefresh();
  form.addEventListener("submit", function(e){
    e.preventDefault();
    var input = document.getElementById("aiInput");
    var q = input.value; input.value = "";
    aiAsk(q);
  });
}
function bindUpload(){
  var input = document.getElementById("reviewPhoto");
  if (!input) return;
  input.addEventListener("change", function(){
    var file = input.files && input.files[0];
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function(){
      state.uploadPreview = reader.result;
      render(true);
    };
    reader.readAsDataURL(file);
  });
}
function jumpTo(id){
  /* if the target already lives on this page (membership now sits on
     the Book page too), scroll to it here instead of going home */
  if (document.getElementById(id)){
    if (state.menu || state.info){ state.menu = false; state.info = null; render(true); }
  } else {
    state.view = "home"; state.menu = false; state.info = null; render();
  }
  function go(){ scrollToEl(document.getElementById(id), 72); }
  go();
  /* images/fonts settling above can push the target down; land again once,
     only if it has actually drifted away from under the pinned header */
  setTimeout(function(){
    var t = document.getElementById(id);
    if (t && Math.abs(t.getBoundingClientRect().top - 72) > 160) go();
  }, 450);
}

document.addEventListener("click", function(e){
  if (state.waOpen && !e.target.closest(".wa-wrap")){
    state.waOpen = false;
    var ww = document.getElementById("waWrap");
    if (ww){ ww.classList.remove("open");
      var wb = ww.querySelector(".wa-float");
      if (wb) wb.setAttribute("aria-expanded", "false"); }
  }
  var el = e.target.closest("[data-act]");
  if (!el) return;
  var act = el.getAttribute("data-act");
  if (act === "wa-toggle" || act === "wa-close"){
    state.waOpen = act === "wa-toggle" ? !state.waOpen : false;
    var wrap = document.getElementById("waWrap");
    if (wrap){ wrap.classList.toggle("open", state.waOpen);
      var fbtn = wrap.querySelector(".wa-float");
      if (fbtn) fbtn.setAttribute("aria-expanded", state.waOpen ? "true" : "false"); }
    return;
  }
  if (act === "menu"){
    state.menu = !state.menu;
    var mm = document.querySelector(".mobilemenu");
    if (mm) mm.classList.toggle("open", state.menu);
    el.setAttribute("aria-expanded", state.menu ? "true" : "false");
    return;
  }
  if (act === "cart-open"){ setCartOpen(true); return; }
  if (act === "cart-close"){ setCartOpen(false); return; }
  if (act === "cart-shop"){
    setCartOpen(false); state.cat = "all"; state.view = "collection"; render(); return;
  }
  if (act === "cart-checkout"){
    if (!state.cart.length) return;
    openOrder({type:"cart"}); return;
  }
  if (act === "cart-product"){
    var cp = byId(el.getAttribute("data-id"));
    var cci = state.view === "product" && state.product === cp.id
      ? state.colour : (state.cardColour[cp.id] || 0);
    addToCart(productCartItem(cp, cci, parseInt(el.getAttribute("data-off"),10) || 0), el);
    return;
  }
  if (act === "cart-studio"){
    addToCart(studioCartItem(studioSnapshot()), el); return;
  }
  if (act === "cart-inc" || act === "cart-dec" || act === "cart-remove"){
    var ckey = el.getAttribute("data-key");
    state.cart = state.cart.filter(function(it){
      if (it.key !== ckey) return true;
      if (act === "cart-remove") return false;
      it.qty += act === "cart-inc" ? 1 : -1;
      return it.qty > 0;
    });
    persistCart();
    refreshCartDrawer(); return;
  }
  if (act === "order-product"){
    var op = byId(el.getAttribute("data-id"));
    var oci = state.view === "product" && state.product === op.id
      ? state.colour : (state.cardColour[op.id] || 0);
    openOrder({type:"product", productId:op.id, colour:oci,
      off:parseInt(el.getAttribute("data-off"),10) || 0});
    return;
  }
  if (act === "order-studio"){
    openOrder({type:"studio", studio:studioSnapshot()}); return;
  }
  if (act === "order-pay"){
    state.orderForm.payment = el.getAttribute("data-val");
    document.querySelectorAll(".order-pay button").forEach(function(b){
      var on = b.getAttribute("data-val") === state.orderForm.payment;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    return;
  }
  if (act === "place-order"){ e.preventDefault(); placeOrder(); return; }
  if (act === "order-back"){
    var ctx = state.orderContext || {};
    if (ctx.type === "studio"){ state.view = "studio"; render(); }
    else if (ctx.type === "product"){
      state.product = ctx.productId; state.colour = ctx.colour || 0;
      state.view = "product"; render();
    } else if (ctx.type === "cart"){
      state.view = "collection"; render(); setCartOpen(true);
    } else { state.view = "home"; render(); }
    return;
  }
  if (act === "info"){
    state.info = el.getAttribute("data-topic") || "terms"; state.menu = false; render(true);
    var ic = document.querySelector(".info-close"); if (ic) ic.focus();
    return;
  }
  if (act === "info-close"){ state.info = null; render(true); return; }
  if (act === "info-backdrop"){
    if (e.target === el){ state.info = null; render(true); }
    return;
  }
  if (act === "lang"){
    state.lang = state.lang === "bn" ? "en" : "bn";
    state.brief = null; state.member = null; state.ai = []; state.aiLang = null;
    render(true); return;
  }
  if (act === "find"){
    state.finder[el.getAttribute("data-key")] = el.getAttribute("data-val");
    var fb = document.getElementById("finderBody");
    if (fb) fb.innerHTML = finderBodyHtml(); else render(true);
    return;
  }
  if (act === "card-colour"){
    var pid = el.getAttribute("data-id"), ci = parseInt(el.getAttribute("data-i"), 10);
    state.cardColour[pid] = ci;
    var prod = byId(pid), col = prod.colours[ci];
    document.querySelectorAll('[data-card="' + pid + '"]').forEach(function(cardEl){
      var img = cardEl.querySelector(".ph img.ph-main") || cardEl.querySelector(".ph img") ||
                cardEl.querySelector(":scope > img");
      var detail = cardEl.querySelector(".ph img.ph-detail");
      if (detail && col){ detail.src = col.img;
        detail.style.transformOrigin = DETAIL_FOCUS[col.img] || "50% 50%"; }
      if (img && col){ img.src = col.img; img.alt = T(prod) + " \u2014 " + T(col);
        if (img.animate && !(window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches))
          img.animate([{opacity:.35},{opacity:1}], {duration:420, easing:"ease"}); }
      cardEl.querySelectorAll(".dot").forEach(function(d, n){
        d.classList.toggle("on", n === ci); d.setAttribute("aria-pressed", n === ci); });
      var dn = cardEl.querySelector(".dot-name");
      if (dn && col) dn.textContent = T(col);
    });
    return;
  }
  if (act === "colour"){
    state.colour = parseInt(el.getAttribute("data-i"), 10);
    if (state.product) state.cardColour[state.product] = state.colour;
    var pp = byId(state.product), pc = pp.colours[state.colour] || pp.colours[0];
    document.querySelectorAll(".pcolour").forEach(function(b, n){
      b.classList.toggle("on", n === state.colour);
      b.setAttribute("aria-pressed", n === state.colour ? "true" : "false"); });
    var lab = document.querySelector(".pinfo .opt-label span");
    if (lab) lab.textContent = T(pc);
    var gm = document.getElementById("galleryMain");
    if (gm){
      gm.setAttribute("data-zoom", pc.img);
      var gimg = gm.querySelector("img");
      if (gimg){ gimg.src = pc.img; gimg.alt = T(pp) + " \u2014 " + T(pc);
        if (gimg.animate && !(window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches))
          gimg.animate([{opacity:.3, transform:"scale(1.015)"},
                        {opacity:1, transform:"scale(1)"}],
                       {duration:520, easing:"cubic-bezier(.22,.8,.24,1)"}); }
      var lens = gm.querySelector(".lens");
      if (lens) lens.style.backgroundImage = "url(" + pc.img + ")";
    }
    document.querySelectorAll(".thumb-ph img").forEach(function(im){ im.src = pc.img; });
    return;
  }
  if (act === "angle"){
    state.angle = parseInt(el.getAttribute("data-i"), 10);
    var ang = ANGLES[state.angle] || ANGLES[0];
    document.querySelectorAll(".thumb").forEach(function(b, n){
      b.classList.toggle("on", n === state.angle);
      b.setAttribute("aria-pressed", n === state.angle ? "true" : "false"); });
    var gm2 = document.getElementById("galleryMain");
    if (gm2){
      var gimg2 = gm2.querySelector("img");
      if (gimg2){ gimg2.style.objectPosition = ang.pos;
        gimg2.style.transform = "scale(" + ang.scale + ")"; }
      var tag = gm2.querySelector(".angle-tag");
      if (tag) tag.textContent = T(ang);
    }
    return;
  }
  if (act === "fabric"){
    state.studio.fabric = el.getAttribute("data-id");
    state.studio.colour = 0; state.brief = null;
    document.querySelectorAll(".fab").forEach(function(b){
      var on = b.getAttribute("data-id") === state.studio.fabric;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    var scb = document.getElementById("studioColourBlock");
    if (scb) scb.innerHTML = studioColourHtml(byId(state.studio.fabric));
    refreshPreview(); refreshStudioEstimate();
    return;
  }
  if (act === "studio-colour"){
    state.studio.colour = parseInt(el.getAttribute("data-i"), 10);
    state.brief = null;
    document.querySelectorAll("#studioColours .pcolour").forEach(function(b, n){
      b.classList.toggle("on", n === state.studio.colour);
      b.setAttribute("aria-pressed", n === state.studio.colour ? "true" : "false"); });
    var scl = document.querySelector("#studioColourBlock .opt-label span");
    var scp = byId(state.studio.fabric);
    if (scl) scl.textContent = T(scp.colours[state.studio.colour] || scp.colours[0]);
    refreshPreview();
    return;
  }
  if (act === "seg"){
    var segField = el.getAttribute("data-field");
    state.studio[segField] = el.getAttribute("data-val");
    state.brief = null;
    var segGroup = el.closest(".seg");
    if (segGroup) segGroup.querySelectorAll("button").forEach(function(b){
      var on = b === el;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    refreshPreview(); refreshStudioEstimate();
    return;
  }
  if (act === "book"){
    state.book.type = el.getAttribute("data-type") || "consult";
    state.book.step = 0; state.book.answers = {};
    state.view = "book"; state.menu = false; state.info = null; render(); return;
  }
  if (act === "book-opt"){
    state.book.answers[state.book.step] = el.getAttribute("data-val");
    state.book.step = Math.min(state.book.step + 1, bookFlow().qs.length);
    render(true); window.scrollTo(0, 0); return;
  }
  if (act === "book-next"){
    state.book.step = Math.min(state.book.step + 1, bookFlow().qs.length);
    render(true); window.scrollTo(0, 0); return;
  }
  if (act === "book-back"){
    state.book.step = Math.max(0, state.book.step - 1);
    render(true); window.scrollTo(0, 0); return;
  }
  if (act === "book-send"){
    var bk = state.book, berr = document.getElementById("bookErr"), bmsg = "";
    if (!bk.name.trim()) bmsg = L("Please add your name.","অনুগ্রহ করে আপনার নাম দিন।");
    else if (bk.phone.replace(/\D/g, "").length < 10)
      bmsg = L("Please add a mobile number we can call.","একটি মোবাইল নম্বর দিন, যেখানে আমরা কল করতে পারব।");
    if (bmsg){ e.preventDefault(); if (berr){ berr.textContent = bmsg; berr.className = "err on"; } }
    return;
  }
  if (act === "studio-edit" || act === "studio-estimate"){
    var pv = document.getElementById("previewCol");
    var off = 66 + (pv ? pv.getBoundingClientRect().height : 0);
    var tgt = act === "studio-edit"
      ? document.querySelector(".controlscol .step")
      : document.getElementById("studioFinal");
    if (tgt) scrollToEl(tgt, off);
    return;
  }
  if (act === "show-price"){
    state.priceShown = true; render(true);
    setTimeout(function(){
      var pv2 = document.getElementById("previewCol");
      scrollToEl(document.getElementById("studioFinal"),
        window.innerWidth <= 719 && pv2
          ? 66 + pv2.getBoundingClientRect().height : 84);
    }, 60);
    return;
  }
  if (act === "member"){ makeMember(); return; }
  if (act === "copy-brief"){
    var msg = document.getElementById("copyMsg");
    var done = function(){ if (msg) msg.textContent =
      L("Copied, paste it into WhatsApp or email.","কপি হয়েছে, হোয়াটসঅ্যাপ বা ইমেইলে পেস্ট করুন।"); };
    if (navigator.clipboard) navigator.clipboard.writeText(el.getAttribute("data-text")).then(done, done);
    else done();
    return;
  }
  if (act === "ai-chip"){ aiAsk(el.getAttribute("data-q")); return; }
  if (act === "ai-topic"){
    aiAsk(el.getAttribute("data-q"));
    var card = document.querySelector(".ai-card");
    if (card && window.innerWidth <= 1023)
      setTimeout(function(){ card.scrollIntoView({behavior:"smooth", block:"start"}); }, 80);
    return;
  }
  if (act === "teaser-fabric"){
    state.studio.fabric = el.getAttribute("data-id");
    state.studio.colour = 0;
    state.brief = null;
    var tz = document.getElementById("customTeaser");
    if (!tz){ render(true); return; }
    /* Update the teaser IN PLACE. Replacing the whole section rebuilt
       every <img> as a fresh lazy load, so the display photo and the
       fabric thumbnails vanished on each fabric change. Here the
       thumbnails are never touched, and the display photo only swaps
       after the new fabric image has fully loaded, the old photo
       stays on screen until then, so nothing ever disappears. */
    var tp = byId(state.studio.fabric);
    var tcol = tp.colours[state.studio.colour] || tp.colours[0];
    tz.querySelectorAll(".teaser-fab").forEach(function(b){
      var on = b.getAttribute("data-id") === state.studio.fabric;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
    });
    var tcols = document.getElementById("teaserColours");
    if (tcols) tcols.innerHTML = dotsHtml(tp, state.studio.colour, "teaser-colour");
    var cap = tz.querySelector(".teaser-cap");
    if (cap) cap.textContent = T(tp) + " \u00b7 " + T(tcol);
    var ek = document.getElementById("teaserEstK");
    if (ek) ek.textContent = T(tp) + " \u00b7 " + dimLabel(studioDims());
    var ev = document.getElementById("teaserEstV");
    if (ev) ev.textContent = Math.max(1, Math.ceil(studioDims().width)) + " " +
      L("yards of fabric","গজ কাপড়");
    var mainImg = document.getElementById("teaserMainImg");
    if (mainImg && tcol && mainImg.getAttribute("src") !== tcol.img){
      var want = tcol.img, alt = T(tp);
      var pre = new Image();
      pre.onload = function(){
        var cur = document.getElementById("teaserMainImg");
        var now = byId(state.studio.fabric);
        var ncol = now.colours[state.studio.colour] || now.colours[0];
        if (cur && ncol && ncol.img === want){ cur.src = want; cur.alt = alt; }
      };
      pre.src = want;
      if (pre.complete && pre.naturalWidth) pre.onload();
    }
    return;
  }
  if (act === "teaser-colour"){
    state.studio.colour = parseInt(el.getAttribute("data-i"), 10) || 0;
    state.brief = null;
    var tcp = byId(state.studio.fabric);
    var tcc = tcp.colours[state.studio.colour] || tcp.colours[0];
    var tcz = document.getElementById("customTeaser");
    if (tcz){
      tcz.querySelectorAll("#teaserColours .dot").forEach(function(d, n){
        d.classList.toggle("on", n === state.studio.colour);
        d.setAttribute("aria-pressed", n === state.studio.colour); });
      var tcn = tcz.querySelector("#teaserColours .dot-name");
      if (tcn) tcn.textContent = T(tcc);
      var tcap = tcz.querySelector(".teaser-cap");
      if (tcap) tcap.textContent = T(tcp) + " \u00b7 " + T(tcc);
      var timg = document.getElementById("teaserMainImg");
      if (timg && timg.getAttribute("src") !== tcc.img){
        var twant = tcc.img, tpre = new Image();
        tpre.onload = function(){
          var cur2 = document.getElementById("teaserMainImg");
          var nowp = byId(state.studio.fabric);
          var nowc = nowp.colours[state.studio.colour] || nowp.colours[0];
          if (cur2 && nowc && nowc.img === twant){ cur2.src = twant; cur2.alt = T(nowp); }
        };
        tpre.src = twant;
        if (tpre.complete && tpre.naturalWidth) tpre.onload();
      }
    }
    return;
  }
  if (act === "ai-lang"){
    state.aiLang = el.getAttribute("data-lang");
    if (state.ai.length <= 1) state.ai = [];
    render(true);
    var inp = document.getElementById("aiInput");
    if (inp) inp.focus();
    return;
  }
  if (act === "clear-search"){ state.query = ""; render(true); return; }
  if (act === "search"){
    state.view = "collection"; state.menu = false; render();
    setTimeout(function(){
      var s = document.getElementById("searchInput");
      if (s){ s.focus(); s.scrollIntoView({behavior:"smooth", block:"center"}); }
    }, 60);
    return;
  }
  state.menu = false; state.info = null;
  if (act === "go"){ state.view = el.getAttribute("data-view"); render(); return; }
  if (act === "cat"){
    state.cat = el.getAttribute("data-cat"); state.view = "collection"; render(); return;
  }
  if (act === "product"){
    state.product = el.getAttribute("data-id");
    state.colour = state.cardColour[state.product] || 0; state.angle = 0;
    state.view = "product"; render(); return;
  }
  if (act === "studio-with"){
    state.studio.fabric = el.getAttribute("data-id");
    state.studio.colour = state.colour || 0;
    state.brief = null; state.view = "studio"; render(); return;
  }
  if (act === "room"){ state.finder.room = el.getAttribute("data-room"); state.view = "finder"; render(); return; }
  if (act === "bs-scroll"){
    var bsSec = el.closest ? el.closest("section") : null;
    var bs = bsSec ? bsSec.querySelector(".bs-rows") : document.getElementById("bsRows");
    if (bs && !/auto|scroll/.test(window.getComputedStyle(bs).overflowX))
      bs = bs.querySelector(".bs-row");
    if (bs) bs.scrollBy({left: Number(el.getAttribute("data-dir") || 1) * bs.clientWidth * 0.92, behavior:"smooth"});
    return;
  }
  if (act === "jump"){ jumpTo(el.getAttribute("data-to")); return; }
});
/* Best Selling / Discounts hand-drag: mouse and pen drag the row
   with momentum at every width. On a phone the rows carry
   touch-action:pan-y (see the stylesheet), so a vertical finger
   pan is the page's alone and can never stick on a row, while a
   sideways finger movement is delivered here and slides the row
   by hand, with the same momentum and endless loop. A mostly
   vertical touch is abandoned at once and left to the page.
   A real drag suppresses the click that follows it, so cards and
   Order Now never fire by accident after sliding; a plain tap
   still clicks as normal. */
var bsDrag = null, bsMomentum = 0, bsMomentumRow = null,
    bsSuppressClickUntil = 0;
document.addEventListener("pointerdown", function(e){
  var isTouch = e.pointerType === "touch";
  if (!isTouch && e.pointerType !== "mouse" && e.pointerType !== "pen")
    return;
  if (!isTouch && e.button !== 0) return;
  if (!e.target.closest) return;
  var rows = e.target.closest(".bs-rows");
  if (!rows) return;
  var rowEl = e.target.closest(".bs-row");
  var scroller = (rowEl &&
    /auto|scroll/.test(window.getComputedStyle(rowEl).overflowX))
    ? rowEl : rows;
  /* touch only takes over where the phone layout hands sideways
     movement to this code; wider screens keep native swiping */
  if (isTouch && (window.innerWidth > 719 || scroller !== rowEl))
    return;
  if (scroller.scrollWidth <= scroller.clientWidth + 4) return;
  cancelAnimationFrame(bsMomentum);
  bsMomentum = 0; bsMomentumRow = null;
  bsDrag = {scroller: scroller, startX: e.clientX, startY: e.clientY,
            startLeft: scroller.scrollLeft, pointerId: e.pointerId,
            touch: isTouch, moved: false, lastX: e.clientX,
            lastT: performance.now(), vel: 0};
  if (!isTouch) e.preventDefault();
});
window.addEventListener("pointermove", function(e){
  if (!bsDrag || e.pointerId !== bsDrag.pointerId) return;
  var dx = e.clientX - bsDrag.startX;
  var dy = e.clientY - bsDrag.startY;
  if (!bsDrag.moved){
    if (bsDrag.touch){
      /* vertical intent: the page owns this gesture, let go */
      if (Math.abs(dy) > 6 && Math.abs(dy) > Math.abs(dx)){
        bsDrag = null; return;
      }
      if (Math.abs(dx) <= 8 || Math.abs(dx) < Math.abs(dy)) return;
    } else if (Math.abs(dx) <= 4) return;
    bsDrag.moved = true;
    bsDrag.scroller.classList.add("bs-dragging");
    bsDrag.lastX = e.clientX; bsDrag.lastT = performance.now();
  }
  var now = performance.now(), dt = Math.max(now - bsDrag.lastT, 1);
  bsDrag.vel = -(e.clientX - bsDrag.lastX) / dt;
  bsDrag.lastX = e.clientX; bsDrag.lastT = now;
  bsDrag.scroller.scrollLeft = bsDrag.startLeft - dx;
  wrapLoopRow(bsDrag.scroller);
});
function bsDragEnd(e){
  if (!bsDrag) return;
  if (e && e.pointerId !== undefined &&
      e.pointerId !== bsDrag.pointerId) return;
  var d = bsDrag; bsDrag = null;
  if (!d.moved) return;
  bsSuppressClickUntil = Date.now() + 350;
  /* a finger that paused before lifting throws no momentum */
  if (performance.now() - d.lastT > 90) d.vel = 0;
  var vel = Math.max(-2.4, Math.min(2.4, d.vel)), scroller = d.scroller;
  if (Math.abs(vel) < 0.05){ scroller.classList.remove("bs-dragging"); return; }
  bsMomentumRow = scroller;
  var step = function(){
    scroller.scrollLeft += vel * 16;
    wrapLoopRow(scroller);
    vel *= 0.955;
    if (Math.abs(vel) > 0.02){
      bsMomentum = requestAnimationFrame(step);
    } else {
      bsMomentum = 0; bsMomentumRow = null;
      scroller.classList.remove("bs-dragging");
    }
  };
  bsMomentum = requestAnimationFrame(step);
}
window.addEventListener("pointerup", bsDragEnd);
window.addEventListener("pointercancel", bsDragEnd);
document.addEventListener("click", function(e){
  if (Date.now() < bsSuppressClickUntil){
    e.preventDefault(); e.stopPropagation();
  }
}, true);
document.addEventListener("dragstart", function(e){
  if (e.target.closest && e.target.closest(".bs-rows")) e.preventDefault();
});
document.addEventListener("keydown", function(e){
  if (e.key === "Escape" && state.waOpen){
    state.waOpen = false;
    var ww2 = document.getElementById("waWrap");
    if (ww2) ww2.classList.remove("open");
  }
  if (e.key === "Escape" && state.cartOpen) setCartOpen(false);
  if (e.key === "Escape" && state.info){ state.info = null; render(true); }
});
var curtainRaf = 0, searchRaf = 0;
document.addEventListener("submit", function(e){
  if (e.target.id === "orderForm"){ e.preventDefault(); placeOrder(); }
});
document.addEventListener("input", function(e){
  var of = e.target.getAttribute && e.target.getAttribute("data-ofield");
  if (of){ state.orderForm[of] = e.target.value; return; }
  if (e.target.id === "curtainOpen"){
    state.studio.open = parseInt(e.target.value, 10) || 0;
    e.target.style.setProperty("--fill", state.studio.open + "%");
    if (!curtainRaf) curtainRaf = requestAnimationFrame(function(){
      curtainRaf = 0;
      var gather = curtainGather();
      document.querySelectorAll(".curtain-half").forEach(function(el){
        el.style.transform = "scaleX(" + gather.toFixed(3) + ")";
      });
      var glass = document.querySelector(".previewcol .glass");
      if (glass) glass.style.setProperty("--gather", curtainOpenFrac().toFixed(3));
      var out = document.getElementById("curtainOpenVal");
      if (out) out.textContent = state.studio.open + "% " + L("open","খোলা");
    });
    return;
  }
  if (e.target.id === "searchInput"){
    state.query = e.target.value;
    if (!searchRaf) searchRaf = requestAnimationFrame(function(){
      searchRaf = 0;
      var grid = document.getElementById("collectionGrid");
      var count = document.getElementById("countLabel");
      var n = filteredProducts().length;
      if (grid) grid.innerHTML = collectionGridHtml();
      if (count) count.textContent = n + " " + L(n === 1 ? "piece" : "pieces","টি পিস");
    });
    return;
  }
  var bf = e.target.getAttribute && e.target.getAttribute("data-bfield");
  if (bf){
    state.book[bf] = e.target.value;
    var send = document.getElementById("bookSend");
    if (send) send.href = WA + "?text=" + encodeURIComponent(bookText());
    return;
  }
  var f = e.target.getAttribute && e.target.getAttribute("data-field");
  if (!f) return;
  state.studio[f] = e.target.value;
  if (f !== "name" && f !== "phone" && f !== "note"){
    state.brief = null; refreshStudioSummaryText();
    /* home teaser: the typed measurement updates its estimate line
       in place, without touching the inputs being typed into */
    var tek = document.getElementById("teaserEstK"), tev = document.getElementById("teaserEstV");
    if (tek && tev){
      tek.textContent = T(byId(state.studio.fabric)) + " \u00b7 " + dimLabel(studioDims());
      tev.textContent = Math.max(1, Math.ceil(studioDims().width)) + " " +
        L("yards of fabric","গজ কাপড়");
    }

  }
});
document.addEventListener("change", function(e){
  if (e.target.id === "sortSel"){ state.sort = e.target.value; render(true); return; }
  var of2 = e.target.getAttribute && e.target.getAttribute("data-ofield");
  if (of2){ state.orderForm[of2] = e.target.value; return; }
  var f = e.target.getAttribute && e.target.getAttribute("data-field");
  if (!f) return;
  state.studio[f] = e.target.value;
  if (f !== "name" && f !== "phone" && f !== "note"){
    state.brief = null; refreshStudioSummaryText(); }
});

/* header stays visible on scroll: cream translucent once past the hero top */
(function(){
  var ticking = false;
  function update(){
    document.body.classList.toggle("scrolled", window.scrollY > 40);
    ticking = false;
  }
  window.addEventListener("scroll", function(){
    if (!ticking){ ticking = true; requestAnimationFrame(update); }
  }, {passive:true});
  update();
})();

/* First paint goes straight to the homepage: the hero photograph
   is already on screen (see FIRST PAINT in the styles), the page
   renders behind it, and it is revealed in one paint only when
   the fonts, hero photo and header logo are ready, so nothing
   pops, swaps or shifts. The wait is capped: on a slow connection
   the homepage still appears, over the hero's dark ground. */
(function(){
  loadPersistedCartAndOrders();
  render();
  var done = false;
  function ready(){
    if (done) return;
    done = true;
    requestAnimationFrame(function(){
      document.documentElement.classList.add("ready");
    });
  }
  var waits = [];
  if (document.fonts && document.fonts.ready) waits.push(document.fonts.ready);
  [".hero-slide.s1", ".logo-hero"].forEach(function(sel){
    var img = document.querySelector(sel);
    if (img && img.decode) waits.push(img.decode().catch(function(){}));
  });
  Promise.race([
    Promise.all(waits),
    new Promise(function(resolve){ setTimeout(resolve, 1800); })
  ]).then(ready);
  setTimeout(ready, 2200);
})();

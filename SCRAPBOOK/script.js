
const pages=[

{
image:"aset/images/1.jpeg",
caption:"our first eid together.",
layout:"full"
},

{
image:"aset/images/2.jpeg",
caption:"hmmm",
layout:"polaroid"
},

{
image:"aset/images/3.jpeg",
caption:"just us.",
layout:"editorial"
},

{
image:"aset/images/4.jpeg",
caption:"late night.",
layout:"night"
},

{
image:"aset/images/5.jpeg",
caption:"matching outfits.",
layout:"full"
},

{
image:"aset/images/6.jpeg",
caption:"ready... 3,2,1,go!",
layout:"fun"
},

{
image:"aset/images/7.jpeg",
caption:"like 'aku kamu dan samudra'",
layout:"sea"
},

{
image:"aset/images/8.jpeg",
caption:"mirror memories.",
layout:"editorial"
},

{
image:"aset/images/b2.jpeg",
caption:"first photobooth.",
layout:"editorial"
},

{
layout:"photobooth"
}

];

const cover=document.getElementById("cover");
const scrapbook=document.getElementById("scrapbook");
const controller=document.getElementById("controller");

const photo=document.getElementById("photo");
const caption=document.getElementById("caption");
const pageNumber=document.getElementById("pageNumber");

const openBook=document.getElementById("openBook");
const prev=document.getElementById("prev");
const next=document.getElementById("next");

const music=document.getElementById("music");

let current=0;

function loadPage(){

const page=pages[current];

photo.src=page.image;

caption.innerHTML=page.caption;

pageNumber.innerHTML=

`${String(current+1).padStart(2,"0")} / ${String(pages.length).padStart(2,"0")}`;

prev.disabled=current===0;

next.disabled=current===pages.length-1;

scrapbook.className="scrapbook";

scrapbook.classList.add(page.layout);

}
openBook.onclick=()=>{

cover.classList.add("hidden");

scrapbook.classList.remove("hidden");

controller.classList.remove("hidden");

music.play().catch(()=>{});

loadPage();

}

next.onclick=()=>{

if(current<pages.length-1){

current++;

loadPage();

}

}

prev.onclick=()=>{

if(current>0){

current--;

loadPage();

}

}
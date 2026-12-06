/* Brand Connect – renders content.js (made by admin.html) into index.html.
   Load AFTER content.js and BEFORE the store script. */
(function(){var C=window.BC_CONTENT;if(!C)return;
function e(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function peso(n){return"₱"+Number(n).toLocaleString("en-PH",{minimumFractionDigits:2,maximumFractionDigits:2})}
var grid=document.querySelector(".bcs-grid");
if(grid&&C.products&&C.products.length){var h="";C.products.forEach(function(p){var id="a"+p.id,pr="<ins>"+peso(p.price)+"</ins>",st=(+p.stock).toLocaleString()+" in stock",cat=p.cat.replace(/-/g," ").replace(/^./,function(c){return c.toUpperCase()});
h+='<article class="bcs-card" data-id="'+id+'" data-cat="'+e(p.cat)+'" data-best="'+(p.best?1:0)+'" data-new="'+(p.isNew?1:0)+'" data-rating="0" data-hay="'+e((p.name+" "+p.desc+" "+p.cat).toLowerCase())+'"><a href="#" class="bcs-img" data-qv="'+id+'"><img src="'+e(p.img)+'" alt=""><span class="bcs-view">Quick view</span></a><div class="bcs-info"><h3 class="bcs-name"><a href="#" data-qv="'+id+'">'+e(p.name)+'</a></h3><div class="bcs-price">'+pr+'</div><div class="bcs-stock">'+st+'</div></div><div class="bcs-qvdata" hidden><span class="qv-cat">'+e(cat)+'</span><span class="qv-stars"></span><span class="qv-price">'+pr+'</span><span class="qv-stock">'+st+'</span><div class="qv-desc"><p>'+e(p.desc)+'</p></div></div></article>'});
grid.insertAdjacentHTML("afterbegin",h)}
var at=document.getElementById("store");
if(at&&C.videos&&C.videos.length){var v='<section id="bc-videos" style="max-width:1200px;margin:0 auto;padding:40px 20px"><h2 style="font:400 26px \'Archivo Black\',sans-serif;margin-bottom:20px">VIDEOS</h2><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px">';
C.videos.forEach(function(x){var m,f;
if(m=x.url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/))f='<iframe src="https://www.youtube.com/embed/'+m[1]+'" allowfullscreen loading="lazy"></iframe>';
else if(m=x.url.match(/vimeo\.com\/(?:video\/)?(\d+)/))f='<iframe src="https://player.vimeo.com/video/'+m[1]+'" allowfullscreen loading="lazy"></iframe>';
else f='<video src="'+e(x.url)+'" controls preload="metadata"></video>';
v+='<figure style="margin:0"><div style="aspect-ratio:16/9;background:#000;border-radius:12px;overflow:hidden" class="bc-vf">'+f+'</div><figcaption style="margin-top:10px"><b>'+e(x.title)+'</b><div style="color:#666;font-size:13px">'+e(x.desc)+'</div></figcaption></figure>'});
at.insertAdjacentHTML("beforebegin",v+'</div></section><style>.bc-vf iframe,.bc-vf video{width:100%;height:100%;border:0}</style>')}
})();

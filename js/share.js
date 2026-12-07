/* Botones para compartir. Se colocan en cada <div class="share"></div> de la página.
   Usan la URL canónica y el og:title, así cada red muestra la vista previa (og:image, og:description). */
(function(){
  var canon=document.querySelector('link[rel="canonical"]');
  var url=canon?canon.href:location.href.split('#')[0].split('?')[0];
  var og=document.querySelector('meta[property="og:title"]');
  var title=og?og.content:document.title;
  var u=encodeURIComponent(url), t=encodeURIComponent(title);
  var nets=[
    {n:"WhatsApp",c:"#1f8a4c",h:"https://wa.me/?text="+t+"%20"+u},
    {n:"LinkedIn",c:"#0a66c2",h:"https://www.linkedin.com/sharing/share-offsite/?url="+u},
    {n:"X",c:"#121a26",h:"https://twitter.com/intent/tweet?url="+u+"&text="+t},
    {n:"Facebook",c:"#1877f2",h:"https://www.facebook.com/sharer/sharer.php?u="+u},
    {n:"Telegram",c:"#229ed9",h:"https://t.me/share/url?url="+u+"&text="+t},
    {n:"Correo",c:"#4d5869",h:"mailto:?subject="+t+"&body="+t+"%0A%0A"+u}
  ];
  var css=".share{display:flex;flex-wrap:wrap;align-items:center;gap:8px}"+
    ".share .lbl{font:600 14px Inter,system-ui,sans-serif;margin-right:4px;opacity:.85}"+
    ".share a,.share button{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border-radius:22px;border:0;color:#fff;font:600 14px Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer;box-shadow:inset 0 0 0 1px #ffffff40}"+
    ".share a:focus-visible,.share button:focus-visible{outline:3px solid #ff5a6e;outline-offset:2px}"+
    ".share .copy{background:transparent;color:inherit;border:1px solid currentColor}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  document.querySelectorAll(".share").forEach(function(box){
    var html='<span class="lbl">Compartir:</span>';
    if(navigator.share) html+='<button type="button" class="native" style="background:#c8102e">Compartir…</button>';
    nets.forEach(function(x){html+='<a href="'+x.h+'" target="_blank" rel="noopener" style="background:'+x.c+'" aria-label="Compartir en '+x.n+'">'+x.n+'</a>';});
    html+='<button type="button" class="copy">Copiar enlace</button>';
    box.innerHTML=html;
    var nb=box.querySelector(".native");
    if(nb) nb.addEventListener("click",function(){navigator.share({title:title,url:url}).catch(function(){});});
    var cb=box.querySelector(".copy");
    cb.addEventListener("click",function(){
      var done=function(){cb.textContent="¡Enlace copiado!";setTimeout(function(){cb.textContent="Copiar enlace";},2000);};
      if(navigator.clipboard) navigator.clipboard.writeText(url).then(done,function(){prompt("Copie el enlace:",url);});
      else prompt("Copie el enlace:",url);
    });
  });
})();

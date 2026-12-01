/* LUM skin: scene (lamp + light + animated man), intro, portal hero, theme toggle. Visual layer only. */
(function(){
'use strict';
var d=document,h=d.documentElement;var BASE=(function(){var c=d.currentScript;if(c&&c.src)return c.src.replace(/[^\/]*(\?.*)?$/,'');var a=d.getElementsByTagName('script');for(var i=a.length-1;i>=0;i--){if(/lum-skin\.js/.test(a[i].src))return a[i].src.replace(/[^\/]*(\?.*)?$/,'')}return ''})();
function man(){var sk='#a86a40',sd='#8a5330',bk='#121212',or='#e08a1e';
var hair='';[[88,40,14],[100,34,15],[112,32,15],[124,36,15],[134,46,13],[84,54,12],[138,60,11],[96,44,13],[122,44,13],[110,42,14]].forEach(function(c){hair+='<circle cx="'+c[0]+'" cy="'+c[1]+'" r="'+c[2]+'" fill="#1a1410"/>'});
var lap='<g transform="rotate(-8 80 200)"><path d="M34 176L104 168L110 214L40 224Z" fill="#8d9097" stroke="#5d6066" stroke-width="2"/><path d="M40 224L110 214L112 220L42 230Z" fill="#6c7077"/><g class="scr"><path d="M40 182L99 175L103 205L45 213Z" fill="#c9cdd4" opacity=".55"/></g></g>';
var armL='<path d="M72 128L56 176L66 200L84 196L86 150Z" fill="'+bk+'" stroke="'+or+'" stroke-width="1.5"/><circle cx="76" cy="206" r="8" fill="'+sk+'"/>';
var armR='<path d="M150 128L166 170L132 206L122 196L146 160Z" fill="'+bk+'" stroke="'+or+'" stroke-width="1.5"/><circle cx="118" cy="204" r="8" fill="'+sk+'"/>';
return '<svg viewBox="0 0 220 440" aria-hidden="true"><ellipse cx="110" cy="424" rx="64" ry="7" fill="rgba(0,0,0,.35)"/><g class="body">'+
'<path d="M80 250L78 410L102 410L110 270L118 410L142 410L140 250Z" fill="'+bk+'"/><path d="M80 250L78 410" stroke="'+or+'" stroke-width="2"/><path d="M140 250L142 410" stroke="'+or+'" stroke-width="2"/>'+
'<rect x="68" y="300" width="14" height="40" rx="3" fill="#1d1d1d" stroke="#000"/><rect x="138" y="300" width="14" height="40" rx="3" fill="#1d1d1d" stroke="#000"/>'+
'<path d="M72 410Q70 428 84 428L108 428Q108 414 102 410Z" fill="#9a9da3" stroke="#5d6066" stroke-width="2"/><path d="M148 410Q150 428 136 428L112 428Q112 414 118 410Z" fill="#9a9da3" stroke="#5d6066" stroke-width="2"/>'+
'<path d="M76 128Q110 112 144 128L148 262L72 262Z" fill="'+bk+'" stroke="'+or+'" stroke-width="1.5"/><text x="124" y="162" font-size="16" font-weight="700" fill="'+or+'" font-family="Arial">T</text>'+
'<rect x="100" y="104" width="20" height="24" fill="'+sd+'"/><path d="M96 120Q110 134 124 120" fill="none" stroke="'+or+'" stroke-width="2"/>'+
'<g class="pa">'+lap+armL+armR+'</g>'+
'<g class="pb">'+lap+armL+'<path d="M150 128L176 150L190 110L176 104L164 134Z" fill="'+bk+'" stroke="'+or+'" stroke-width="1.5"/><g class="wave"><circle cx="186" cy="100" r="9" fill="'+sk+'"/></g></g>'+
'<g class="pc">'+lap+armL+armR+'<circle cx="124" cy="202" r="4" fill="'+sk+'"/></g>'+
'<ellipse cx="82" cy="74" rx="6" ry="9" fill="'+sk+'"/><ellipse cx="138" cy="74" rx="6" ry="9" fill="'+sk+'"/>'+
'<ellipse cx="110" cy="76" rx="28" ry="32" fill="'+sk+'"/>'+hair+
'<g class="blink"><ellipse cx="99" cy="76" rx="5" ry="5.5" fill="#fff"/><ellipse cx="122" cy="76" rx="5" ry="5.5" fill="#fff"/><circle cx="98" cy="78" r="3" fill="#2a1a10"/><circle cx="121" cy="78" r="3" fill="#2a1a10"/></g>'+
'<path d="M92 68Q99 64 106 68M116 68Q123 64 130 68" stroke="#1a1410" stroke-width="2.4" fill="none"/>'+
'<path d="M98 92Q110 88 122 92Q110 97 98 92Z" fill="#1a1410"/><path d="M104 99Q110 112 116 99Q110 102 104 99Z" fill="#1a1410"/>'+
'</g></svg>'}
function scene(cls){var m='';for(var i=0;i<14;i++)m+='<span class="mote" style="left:'+(30+Math.random()*40)+'%;animation-delay:'+(-Math.random()*7).toFixed(2)+'s;animation-duration:'+(5+Math.random()*4).toFixed(1)+'s"></span>';
return '<div class="lum-scene '+(cls||'')+'" aria-hidden="true"><div class="ls-amb"></div><div class="ls-swing"><div class="ls-lamp"><i class="cd"></i><i class="sh"></i><i class="gl"></i><i class="cn"></i></div></div>'+m+'<div class="ls-pool"></div><div class="ls-foot"></div><div class="ls-man">'+man()+'</div></div>'}
function ready(f){if(d.readyState!=='loading')f();else d.addEventListener('DOMContentLoaded',f)}
ready(function(){
var b=d.body,portal=b.classList.contains('lum-portal');
try{var t=localStorage.getItem('lum_theme');if(portal&&t)h.setAttribute('data-theme',t)}catch(e){}
/* portal hero */
var hv=d.getElementById('lum-hero-scene');if(hv)hv.innerHTML='<div class="ph"></div><div class="ov"></div><div class="cone"></div><div class="hg"></div><div class="hm"><img src="lum-owner.jpg" alt=""></div><div class="shade"></div><div class="gl"></div><div class="sw"></div>'+scene('lump').replace('lum-scene lump','lum-scene lump')+(function(){var m='';for(var i=0;i<16;i++)m+='<span class="mote" style="left:'+(Math.random()*100)+'%;animation-delay:'+(-Math.random()*7).toFixed(2)+'s"></span>';return m})();
else if(!portal){b.insertAdjacentHTML('beforeend',scene('mini'));var ms=b.querySelector('.lum-scene.mini');if(ms){var mm=d.createElement('div');mm.className='mm';mm.innerHTML='<img src="'+BASE+'lum-owner.jpg" alt="">';ms.appendChild(mm)}}
if(portal){var bl='',x=0,hs=[30,58,40,76,48,34,66,44,84,52,38,70,46,60,36,80,50,42,64];for(var k=0;k<80;k++){var w=22+(k*7)%18,hh=hs[k%hs.length]*.6+8;bl+='<rect x="'+x+'" y="'+(60-hh)+'" width="'+w+'" height="'+hh+'"/>';if(k%2==0)bl+='<rect class="w" style="animation-delay:'+(-(k%7)*.6)+'s" x="'+(x+6)+'" y="'+(60-hh+7)+'" width="3" height="3"/>';x+=w+4}
var f=d.createElement('div');f.className='lum-foot';f.innerHTML='<span>جامعة اللوتس · شئون الطلاب</span><svg viewBox="0 0 1600 60" preserveAspectRatio="xMidYMax slice" fill="none" stroke="currentColor" stroke-width="1.2">'+bl+'</svg>';var mn=d.querySelector('main');if(mn)mn.appendChild(f)}
/* theme toggle (portal only, subpages keep their own) */
if(portal){b.insertAdjacentHTML('beforeend','<button class="lum-tbtn" id="lumtheme" type="button" aria-label="الوضع"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 6.5 6.5 0 0 0 20 14.5z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>');
d.getElementById('lumtheme').onclick=function(){var n=h.getAttribute('data-theme')==='light'?'dark':'light';h.setAttribute('data-theme',n);try{localStorage.setItem('lum_theme',n)}catch(e){}}}
/* intro, once per session */
var seen=0;
if(!portal||seen||/[?&]nointro/.test(location.search)||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
var name=portal?['LOTUS','.LUM','بوابة أنظمة شئون الطلاب']:['LOTUS','.LUM','جامعة اللوتس · شئون الطلاب'];
var L='',i=0;name[0].split('').forEach(function(c){L+='<span style="animation-delay:'+(1.7+i++*.09).toFixed(2)+'s">'+c+'</span>'});name[1].split('').forEach(function(c){L+='<span class="a" style="animation-delay:'+(1.7+i++*.09).toFixed(2)+'s">'+c+'</span>'});
var ix=d.createElement('div');ix.id='lumix';ix.innerHTML='<div class="lix-ph"></div>'+scene('')+'<div class="lix-man"><img src="lum-owner.jpg" alt=""></div>'+'<div class="ix-nm"><div class="mk">'+L+'</div><div class="tg">'+name[2]+'</div></div><button type="button">تخطي</button>';
b.appendChild(ix);
function end(){ix.classList.add('out');setTimeout(function(){ix.remove()},900)}
ix.querySelector('button').onclick=end;setTimeout(end,portal?4600:3600);
});
})();

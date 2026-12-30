/* Community: field diary along the trail, photos placed at the stop where they were taken */
(()=>{
const PROF={"x": [0.0, 0.0037, 0.0074, 0.011, 0.0147, 0.0184, 0.0221, 0.0257, 0.0294, 0.0331, 0.0368, 0.0404, 0.0441, 0.0478, 0.0515, 0.0551, 0.0588, 0.0625, 0.0662, 0.0699, 0.0735, 0.0772, 0.0809, 0.0846, 0.0882, 0.0919, 0.0956, 0.0993, 0.1029, 0.1066, 0.1103, 0.114, 0.1176, 0.1213, 0.125, 0.1287, 0.1324, 0.136, 0.1397, 0.1434, 0.1471, 0.1507, 0.1544, 0.1581, 0.1618, 0.1654, 0.1691, 0.1728, 0.1765, 0.1801, 0.1838, 0.1875, 0.1912, 0.1949, 0.1985, 0.2022, 0.2059, 0.2096, 0.2132, 0.2169, 0.2206, 0.2243, 0.2279, 0.2316, 0.2353, 0.239, 0.2426, 0.2463, 0.25, 0.2537, 0.2574, 0.261, 0.2647, 0.2684, 0.2721, 0.2757, 0.2794, 0.2831, 0.2868, 0.2904, 0.2941, 0.2978, 0.3015, 0.3051, 0.3088, 0.3125, 0.3162, 0.3199, 0.3235, 0.3272, 0.3309, 0.3346, 0.3382, 0.3419, 0.3456, 0.3493, 0.3529, 0.3566, 0.3603, 0.364, 0.3676, 0.3713, 0.375, 0.3787, 0.3824, 0.386, 0.3897, 0.3934, 0.3971, 0.4007, 0.4044, 0.4081, 0.4118, 0.4154, 0.4191, 0.4228, 0.4265, 0.4301, 0.4338, 0.4375, 0.4412, 0.4449, 0.4485, 0.4522, 0.4559, 0.4596, 0.4632, 0.4669, 0.4706, 0.4743, 0.4779, 0.4816, 0.4853, 0.489, 0.4926, 0.4963, 0.5, 0.5037, 0.5074, 0.511, 0.5147, 0.5184, 0.5221, 0.5257, 0.5294, 0.5331, 0.5368, 0.5404, 0.5441, 0.5478, 0.5515, 0.5551, 0.5588, 0.5625, 0.5662, 0.5699, 0.5735, 0.5772, 0.5809, 0.5846, 0.5882, 0.5919, 0.5956, 0.5993, 0.6029, 0.6066, 0.6103, 0.614, 0.6176, 0.6213, 0.625, 0.6287, 0.6324, 0.636, 0.6397, 0.6434, 0.6471, 0.6507, 0.6544, 0.6581, 0.6618, 0.6654, 0.6691, 0.6728, 0.6765, 0.6801, 0.6838, 0.6875, 0.6912, 0.6949, 0.6985, 0.7022, 0.7059, 0.7096, 0.7132, 0.7169, 0.7206, 0.7243, 0.7279, 0.7316, 0.7353, 0.739, 0.7426, 0.7463, 0.75, 0.7537, 0.7574, 0.761, 0.7647, 0.7684, 0.7721, 0.7757, 0.7794, 0.7831, 0.7868, 0.7904, 0.7941, 0.7978, 0.8015, 0.8051, 0.8088, 0.8125, 0.8162, 0.8199, 0.8235, 0.8272, 0.8309, 0.8346, 0.8382, 0.8419, 0.8456, 0.8493, 0.8529, 0.8566, 0.8603, 0.864, 0.8676, 0.8713, 0.875, 0.8787, 0.8824, 0.886, 0.8897, 0.8934, 0.8971, 0.9007, 0.9044, 0.9081, 0.9118, 0.9154, 0.9191, 0.9228, 0.9265, 0.9301, 0.9338, 0.9375, 0.9412, 0.9449, 0.9485, 0.9522, 0.9559, 0.9596, 0.9632, 0.9669, 0.9706, 0.9743, 0.9779, 0.9816, 0.9853, 0.989, 0.9926, 0.9963, 1.0], "e": [784.8, 784.9, 785.0, 785.1, 785.1, 785.0, 784.8, 783.9, 781.8, 778.2, 773.0, 767.0, 762.0, 758.1, 756.0, 755.4, 754.8, 751.6, 746.7, 741.8, 736.6, 729.1, 722.8, 717.9, 714.3, 712.5, 712.5, 716.6, 719.8, 724.1, 730.5, 738.5, 743.3, 749.2, 752.5, 752.0, 751.0, 750.0, 748.8, 750.7, 746.3, 725.8, 704.0, 673.5, 644.3, 628.1, 637.3, 651.6, 673.1, 690.1, 699.9, 706.2, 716.0, 731.5, 748.9, 764.5, 765.3, 753.8, 744.5, 734.0, 727.8, 731.1, 741.3, 746.5, 751.9, 756.0, 759.6, 761.5, 762.4, 762.2, 760.7, 758.0, 755.0, 751.3, 748.1, 745.8, 743.7, 741.9, 739.9, 738.5, 738.4, 742.4, 747.9, 754.8, 760.2, 765.5, 768.5, 769.8, 770.5, 772.0, 772.9, 773.4, 774.8, 776.1, 777.5, 778.5, 779.2, 779.3, 778.8, 777.6, 775.9, 773.9, 771.8, 769.3, 767.2, 765.7, 764.3, 762.8, 761.7, 760.6, 759.7, 759.4, 760.2, 762.0, 764.7, 767.6, 770.3, 772.2, 773.2, 774.2, 774.1, 773.0, 771.3, 767.9, 763.0, 758.4, 756.5, 755.2, 755.6, 757.4, 757.7, 755.7, 754.8, 755.3, 755.9, 758.0, 761.2, 764.4, 767.6, 771.2, 775.4, 780.1, 785.3, 790.1, 795.4, 800.6, 804.7, 807.3, 809.7, 811.7, 813.3, 814.6, 815.0, 814.6, 814.1, 814.5, 815.4, 817.6, 819.8, 819.7, 816.4, 809.8, 800.3, 789.6, 779.3, 762.4, 742.8, 738.1, 740.9, 752.5, 771.2, 793.9, 803.3, 805.0, 799.1, 794.3, 791.8, 789.3, 788.5, 788.5, 794.3, 797.2, 800.1, 795.2, 776.1, 723.7, 669.5, 616.5, 568.4, 529.7, 533.0, 526.1, 520.9, 522.2, 528.7, 520.3, 527.3, 538.7, 560.7, 580.8, 607.8, 643.5, 686.0, 715.2, 745.3, 767.0, 769.9, 752.8, 731.6, 711.7, 693.5, 683.0, 679.7, 684.2, 686.9, 695.8, 703.6, 704.6, 701.3, 688.5, 671.1, 656.4, 646.5, 638.0, 640.1, 641.7, 643.7, 655.6, 663.7, 668.7, 675.1, 682.8, 681.3, 682.3, 685.2, 686.7, 686.5, 687.6, 687.7, 688.0, 688.2, 690.0, 695.3, 704.1, 717.4, 731.8, 746.4, 755.8, 759.3, 757.6, 752.3, 744.8, 739.7, 738.0, 737.5, 740.4, 744.4, 747.7, 750.7, 752.7, 755.6, 759.4, 762.6, 765.9, 770.1, 772.8, 774.1, 776.5, 778.9, 781.1, 783.2, 784.9, 785.9]};
const N=34,LY=190,AMP=80,GAP=8,STEM=24;
const eMin=Math.min(...PROF.e),eMax=Math.max(...PROF.e);
const yOf=e=>LY+AMP/2-(e-eMin)/(eMax-eMin)*AMP;
// [file, stop, w, h, video]
const G=[
 {above:[['run-1.jpg',3,84,112,0],['clip-3.mp4',4,60,108,1]],below:[['clip-6.mp4',3,60,108,1],['clip-5.mp4',5,60,108,1]],
  note:['Morning runs and views: the First Station, Abu Tor, the Haas Promenade','ריצות בוקר ותצפיות: התחנה הראשונה, אבו תור, טיילת ארמון הנציב','ركض صباحي ومشاهد: المحطة الأولى، الثوري، منتزه أرمون هنتسيف']},
 {above:[['clip-1.mp4',14,60,108,1]],below:[],
  note:['Sunset over the Old City walls','שקיעה מעל חומות העיר העתיקה','الغروب فوق أسوار البلدة القديمة']},
 {above:[['ride-3.jpg',29,140,100,0],['clip-2.mp4',33,60,108,1]],below:[['ride-1.jpg',33,150,69,0],['ride-2.jpg',33,120,94,0]],
  note:['Sovev Jerusalem ride, from Ein Lavan to Train Track Park','סובב ירושלים, מעין לבן עד פארק המסילה','جولة القدس، من عين لبن حتى حديقة سكة الحديد']}];
const esc=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
function draw(){const box=document.getElementById('diary');if(!box)return;
const L=document.documentElement.lang,li=L==='he'?1:L==='ar'?2:0;
const cs=getComputedStyle(box);const W=Math.max(900,box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight));
const yAt=x=>{const t=x/W;let i=PROF.x.findIndex(v=>v>=t);if(i<1)i=1;const a=PROF.x[i-1],b=PROF.x[i];return yOf(PROF.e[i-1]+(PROF.e[i]-PROF.e[i-1])*(t-a)/((b-a)||1))};
const sx=n=>(n-.5)/N*W;
const top=yOf(eMax)-STEM,bot=yOf(eMin)+STEM;
let path='';PROF.x.forEach((t,i)=>{path+=(i?'L':'M')+(t*W).toFixed(1)+' '+yOf(PROF.e[i]).toFixed(1)});
let s=`<path d="${path}" fill="none" stroke="#22150D" stroke-width="1"/>`,h='',used=new Set(),H=0;
G.forEach(g=>{const stops=[...g.above,...g.below].map(p=>p[1]);const cx=stops.reduce((a,b)=>a+sx(b),0)/stops.length;
 let rowBottom=bot,noteLeft=W,noteRight=0;
 [['above',g.above],['below',g.below]].forEach(([side,row])=>{if(!row.length)return;
  const rw=row.reduce((a,p)=>a+p[2],0)+GAP*(row.length-1);let x=Math.min(Math.max(0,cx-rw/2),W-rw);
  row.forEach(([f,n,w,h0,v])=>{used.add(n);const px=x,py=side==='above'?top-h0:bot;const ax=sx(n),ay=yAt(ax);
   s+=`<line x1="${(px+w/2).toFixed(1)}" y1="${side==='above'?top:bot}" x2="${ax.toFixed(1)}" y2="${ay.toFixed(1)}" stroke="#22150D" stroke-width="1"/>`;
   const src='community/'+f;
   h+=`<button type="button" class="dm${v?' v':''}" data-full="${src}" style="left:${px}px;top:${py}px;width:${w}px;height:${h0}px">${v?`<video src="${src}" muted loop playsinline autoplay preload="metadata"></video>`:`<img src="${src}" alt="" loading="lazy">`}</button>`;
   if(side==='below')rowBottom=Math.max(rowBottom,bot+h0);noteLeft=Math.min(noteLeft,px);noteRight=Math.max(noteRight,px+w);x+=w+GAP});});
 const nw=240,nl=li?Math.max(0,noteRight-nw):Math.min(noteLeft,W-nw);h+=`<p class="dnote" style="left:${nl}px;top:${rowBottom+12}px;width:${nw}px">${esc(g.note[li])}</p>`;H=Math.max(H,rowBottom+12+64)});
for(let n=1;n<=N;n++){const x=sx(n),y=yAt(x);if(used.has(n))h+=`<a class="sn dn" href="#sign-${n}" style="left:${x-14}px;top:${y-14}px">${n}</a>`;else s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="#22150D"/>`}
box.innerHTML=`<div class="dwrap" style="width:${W}px;height:${H}px"><svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${s}</svg>${h}</div>`}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(draw,150)});
addEventListener('DOMContentLoaded',draw);addEventListener('hashchange',()=>setTimeout(draw,50));addEventListener('shalem-render',draw);setTimeout(draw,0);
new MutationObserver(draw).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
document.addEventListener('click',e=>{const Lb=document.getElementById('lbx');if(!Lb)return;
 if(e.target.closest('.lbx-x')||e.target===Lb){Lb.hidden=true;Lb.querySelector('.lbx-in').innerHTML='';return}
 const b=e.target.closest('.dm');if(b){const f=b.dataset.full;Lb.querySelector('.lbx-in').innerHTML=/\.mp4$/.test(f)?`<video src="${f}" controls autoplay muted loop playsinline></video>`:`<img src="${f}" alt="">`;Lb.hidden=false}});
})();

/* Shalem: animated 3D preview of the loop.
   Terrain heights: SRTM, cropped to the route area. Drawn in the palette blue with hillshade and contour lines.
   1 scene unit = 1 km. North is -z. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {Line2} from 'three/addons/lines/Line2.js';
import {LineMaterial} from 'three/addons/lines/LineMaterial.js';
import {LineGeometry} from 'three/addons/lines/LineGeometry.js';

const el=id=>document.getElementById(id);
const wrap=el('pvW'),canvas=el('pvC'),labels=el('pvL'),btn=el('pvPlay'),range=el('pvR'),capN=el('pvN'),capK=el('pvK');
const SH=window.SH;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const TEX={n:31.805518554683438,s:31.733277251661814,w:35.119342803955085,e:35.25152206420899};
const merc=la=>Math.log(Math.tan(Math.PI/4+la*Math.PI/360));
const LAT0=(TEX.n+TEX.s)/2,LON0=(TEX.w+TEX.e)/2,KX=111.32*Math.cos(LAT0*Math.PI/180),KZ=110.95,EX=1.8;

const D=await (await fetch('terrain.json')).json();
const GX=D.gx,GY=D.gy;
const H=(()=>{const s=atob(D.h),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new Int16Array(u.buffer)})();
const hAt=(la,lo)=>{const fx=(lo-D.w)/(D.e-D.w)*(GX-1),fy=(D.n-la)/(D.n-D.s)*(GY-1);
 const x0=Math.max(0,Math.min(GX-2,Math.floor(fx))),y0=Math.max(0,Math.min(GY-2,Math.floor(fy))),tx=Math.min(1,Math.max(0,fx-x0)),ty=Math.min(1,Math.max(0,fy-y0));
 const a=H[y0*GX+x0],b=H[y0*GX+x0+1],c=H[(y0+1)*GX+x0],d=H[(y0+1)*GX+x0+1];return (a*(1-tx)+b*tx)*(1-ty)+(c*(1-tx)+d*tx)*ty};
const yOf=m=>(m-700)/1000*EX;
const P=(la,lo,lift=0)=>new THREE.Vector3((lo-LON0)*KX,yOf(hAt(la,lo))+lift,-(la-LAT0)*KZ);

/* renderer */
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,1,.01,200);
const controls=new OrbitControls(camera,canvas);
controls.enableDamping=true;controls.dampingFactor=.08;controls.maxPolarAngle=Math.PI*.46;controls.minDistance=1;controls.maxDistance=22;
controls.enableZoom=false; // the page keeps scrolling over the preview; pinch and drag still work
controls.enablePan=false;

/* terrain: palette blue, hillshade and 25 m contour lines (no blurry map photo) */
const CSSV=k=>getComputedStyle(document.documentElement).getPropertyValue(k).trim();
const SRGB=h=>{h=h.replace('#','');return new THREE.Vector3(parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255)};
const BLUE=new THREE.Color(CSSV('--blue')||'#A8B8ED'),BROWN=new THREE.Color(CSSV('--brown')||'#22150D');
scene.background=BLUE.clone();scene.fog=new THREE.Fog(BLUE.clone(),12,26);
{const U=3,NX=(GX-1)*U+1,NY=(GY-1)*U+1,pos=new Float32Array(NX*NY*3),hm=new Float32Array(NX*NY),sh=new Float32Array(NX*NY);
 const hG=(fx,fy)=>{const x0=Math.max(0,Math.min(GX-2,Math.floor(fx))),y0=Math.max(0,Math.min(GY-2,Math.floor(fy))),tx=fx-x0,ty=fy-y0;
  const a=H[y0*GX+x0],b=H[y0*GX+x0+1],c=H[(y0+1)*GX+x0],d=H[(y0+1)*GX+x0+1];return (a*(1-tx)+b*tx)*(1-ty)+(c*(1-tx)+d*tx)*ty};
 const cw=(D.e-D.w)/(GX-1)*KX*1000/U,ch=(D.n-D.s)/(GY-1)*KZ*1000/U;
 for(let r=0;r<NY;r++)for(let c=0;c<NX;c++){const i=r*NX+c,fx=c/U,fy=r/U,la=D.n-(D.n-D.s)*fy/(GY-1),lo=D.w+(D.e-D.w)*fx/(GX-1),h=hG(fx,fy);
  pos[i*3]=(lo-LON0)*KX;pos[i*3+1]=yOf(h);pos[i*3+2]=-(la-LAT0)*KZ;hm[i]=h}
 for(let r=0;r<NY;r++)for(let c=0;c<NX;c++){const i=r*NX+c,l=hm[r*NX+Math.max(0,c-1)],rr=hm[r*NX+Math.min(NX-1,c+1)],u=hm[Math.max(0,r-1)*NX+c],d=hm[Math.min(NY-1,r+1)*NX+c];
  const dx=(rr-l)/(2*cw),dz=(d-u)/(2*ch),nx=-dx,nz=-dz,len=Math.hypot(nx,1,nz),L=[-.55,.75,-.38];sh[i]=Math.max(0,(nx*L[0]+L[1]+nz*L[2])/len/Math.hypot(...L))}
 const idx=new Uint32Array((NX-1)*(NY-1)*6);let k=0;for(let r=0;r<NY-1;r++)for(let c=0;c<NX-1;c++){const a=r*NX+c,b=a+1,d=a+NX,e=d+1;idx[k++]=a;idx[k++]=d;idx[k++]=b;idx[k++]=b;idx[k++]=d;idx[k++]=e}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('hm',new THREE.BufferAttribute(hm,1));g.setAttribute('sh',new THREE.BufferAttribute(sh,1));g.setIndex(new THREE.BufferAttribute(idx,1));
 const m=new THREE.ShaderMaterial({uniforms:{blue:{value:SRGB(CSSV('--blue')||'#A8B8ED')},ink:{value:SRGB(CSSV('--brown')||'#22150D')},cc:{value:new THREE.Vector2(0,0)},hr:{value:new THREE.Vector2(1,1)},fogColor:{value:BLUE},fogNear:{value:12},fogFar:{value:26}},  vertexShader:`attribute float hm;attribute float sh;varying float vH;varying float vS;varying vec3 vW;
void main(){vH=hm;vS=sh;vW=position;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;
}`,
  fragmentShader:`uniform vec3 blue;uniform vec3 ink;uniform vec2 cc;uniform vec2 hr;varying float vH;varying float vS;varying vec3 vW;
void main(){float s=min(1.,.62+.42*vS);vec3 c=blue*s;float q=vH/25.;float f=abs(fract(q-.5)-.5)/fwidth(q);float line=1.-min(f,1.);float major=step(.5,1.-abs(fract(vH/100.+.5)-.5)*2.-.9);
c=mix(c,ink,line*(.10+.12*major));float rr=length((vW.xz-cc)/hr);c=mix(c,blue,smoothstep(.62,.95,rr));gl_FragColor=vec4(c,1.);
}`});
 m.extensions={derivatives:true};
 g.computeBoundingBox();const bb=g.boundingBox;m.uniforms.cc.value.set((bb.min.x+bb.max.x)/2,(bb.min.z+bb.max.z)/2);m.uniforms.hr.value.set((bb.max.x-bb.min.x)/2,(bb.max.z-bb.min.z)/2);
 scene.add(new THREE.Mesh(g,m))}

/* the route, densified so it follows the ground */
const pts=[],kms=[];
{const R=REAL;let acc=0;const hv=(a,b)=>{const p=Math.PI/180,d=Math.sin((b[0]-a[0])*p/2)**2+Math.cos(a[0]*p)*Math.cos(b[0]*p)*Math.sin((b[1]-a[1])*p/2)**2;return 12742*Math.asin(Math.sqrt(d))};
 for(let i=0;i<R.length;i++){if(i){const d=hv(R[i-1],R[i]),n=Math.max(1,Math.ceil(d/.04));for(let j=1;j<=n;j++){const f=j/n,la=R[i-1][0]+(R[i][0]-R[i-1][0])*f,lo=R[i-1][1]+(R[i][1]-R[i-1][1])*f;pts.push(P(la,lo,.012));kms.push(acc+d*f)}acc+=d}else{pts.push(P(R[0][0],R[0][1],.012));kms.push(0)}}
 const k=TOTAL/acc;for(let i=0;i<kms.length;i++)kms[i]*=k}
const flat=pts.flatMap(v=>[v.x,v.y,v.z]);
const mk=(color,w)=>{const g=new LineGeometry();g.setPositions(flat);const m=new LineMaterial({color,linewidth:w,worldUnits:false});const l=new Line2(g,m);l.computeLineDistances();scene.add(l);return l};
const ahead=mk(CSSV('--brown')||'#22150D',2.5),done=mk(CSSV('--orange')||'#E64F18',5);done.renderOrder=2;
const NSEG=pts.length-1;

/* stops */
const near=(la,lo)=>{let b=0,bd=1e9;const v=P(la,lo);pts.forEach((p,i)=>{const d=p.distanceToSquared(v);if(d<bd){bd=d;b=i}});return b};
const STOPS=SIGNS.map(t=>{const i=near(t.lat,t.lon);return{t,i,km:kms[i],v:pts[i].clone().setY(pts[i].y+.02)}});
labels.innerHTML=STOPS.map(s=>`<button class="pv-m${s.t.memorial?' sq':''}" data-n="${s.t.n}" aria-label="">${s.t.n}</button>`).join('');
const LB=[...labels.children];
let FOCUS=null;const card=document.getElementById('pvCard');
const LNG=()=>document.documentElement.lang||'en';
const storyOf=t=>{const l=LNG();if(l==='en'||typeof STORY_T==='undefined'||!STORY_T[t.n])return t.story;return STORY_T[t.n][l==='he'?0:1]||t.story};
function showCard(j){const t=STOPS[j].t;card.hidden=false;card.innerHTML=`<button class="x" aria-label="${SH.T('Close')}">&#215;</button><h3>${t.n}. ${SH.name(t)}</h3><p>${storyOf(t)}</p><a class="btn alt" href="#sign-${t.n}">${SH.T('Read the full sign')}</a>`;
 card.querySelector('.x').onclick=()=>{card.hidden=true;FOCUS=null;follow=true;LB.forEach(b=>b.classList.remove('on'));need=true};LB.forEach((b,k)=>b.classList.toggle('on',k===j))}
LB.forEach((b,j)=>b.addEventListener('click',()=>{FOCUS={t:STOPS[j].v.clone(),r:3.2,pol:.72,az:sph.theta};follow=true;showCard(j);need=true}));

/* playback */
const DUR=60; // seconds for the whole loop
let p=1,playing=false,follow=true,started=true,need=true,last=performance.now(),visible=false;
const center=new THREE.Vector3(),box=new THREE.Box3().setFromPoints(pts);box.getCenter(center);
const overview={t:center.clone(),r:11.5,pol:.62,az:-.35};
const tgt=new THREE.Vector3().copy(overview.t);
const sph=new THREE.Spherical(overview.r,overview.pol,overview.az);
function headAt(q){const k=q*TOTAL;let lo=0,hi=kms.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(kms[m]<k)lo=m;else hi=m}const f=(k-kms[lo])/((kms[hi]-kms[lo])||1);return{v:pts[lo].clone().lerp(pts[hi],Math.min(1,Math.max(0,f))),i:lo+f}}
function camGoal(q){return FOCUS||overview;const end=Math.min(1,Math.max(0,(q-.94)/.06)),h=headAt(q).v;
 const s={t:h,r:4.6,pol:.78,az:-.35+q*Math.PI*1.4};/*unused*/
 const e=end*end*(3-2*end);return{t:s.t.clone().lerp(overview.t,e),r:s.r+(overview.r-s.r)*e,pol:s.pol+(overview.pol-s.pol)*e,az:s.az+(overview.az-s.az)*e}}
function place(goal,a){tgt.lerp(goal.t,a);sph.radius+= (goal.r-sph.radius)*a;sph.phi+=(goal.pol-sph.phi)*a;let d=goal.az-sph.theta;d=Math.atan2(Math.sin(d),Math.cos(d));sph.theta+=d*a;
 camera.position.copy(tgt).add(new THREE.Vector3().setFromSpherical(sph));controls.target.copy(tgt)}
function setPlay(v){playing=v;if(v){started=true;follow=true;if(p>=1)p=0}btn.textContent=SH.T(v?'Pause':'Play');need=true}
function seek(q){p=Math.min(1,Math.max(0,q));started=true;follow=true;need=true}

controls.addEventListener('start',()=>{follow=false;if(FOCUS){tgt.copy(controls.target)}});
controls.addEventListener('change',()=>{need=true});

function caption(){const k=p*TOTAL;let cur=null;for(const s of STOPS)if(s.km<=k+.02&&(!cur||s.km>=cur.km))cur=s;
 const t=(cur||STOPS[0]).t;capN.textContent=`${t.n}. ${SH.name(t)}`;capK.textContent=SH.km(Math.round(k*10)/10);
 LB.forEach((b,j)=>b.setAttribute('aria-label',`${STOPS[j].t.n}. ${SH.name(STOPS[j].t)}`))}
function draw(){const w=wrap.clientWidth,h=wrap.clientHeight;if(canvas.width!==Math.floor(w*renderer.getPixelRatio())||canvas.height!==Math.floor(h*renderer.getPixelRatio())){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();done.material.resolution.set(w,h);ahead.material.resolution.set(w,h)}
 done.geometry.instanceCount=NSEG;ahead.visible=false;
 renderer.render(scene,camera);
 const v=new THREE.Vector3();STOPS.forEach((s,j)=>{v.copy(s.v).project(camera);const b=LB[j];if(v.z>1||v.x<-1.1||v.x>1.1||v.y<-1.1||v.y>1.1){b.style.display='none';return}b.style.display='';b.style.transform=`translate(${((v.x+1)/2*w).toFixed(1)}px,${((1-v.y)/2*h).toFixed(1)}px) translate(-50%,-50%)`})}
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;
 if(visible){if(playing){p+=dt/DUR;if(p>=1){p=1;setPlay(false)}range.value=Math.round(p*1000);need=true}
  if(follow){place(camGoal(p),1-Math.pow(.02,dt));need=true}
  controls.update();
  if(need){draw();caption();need=false}}
 requestAnimationFrame(frame)}
new IntersectionObserver(es=>{visible=es[0].isIntersecting;if(visible)need=true},{threshold:.1}).observe(wrap);
addEventListener('resize',()=>{need=true});
addEventListener('shalem-render',()=>{need=true;caption();if(!card.hidden){const j=LB.findIndex(b=>b.classList.contains('on'));if(j>=0)showCard(j)}});
place(overview,1);caption();
requestAnimationFrame(frame);

/* Comments and questions on sign pages */
(()=>{
const L={
en:{h:'Comments and questions',c:'Comment',q:'Question',name:'Your name (optional)',text:'Write your comment or question',send:'Post',none:'No comments yet. Be the first.',local:'Saved on this device.',anon:'Someone',err:'Could not post. Try again.'},
he:{h:'תגובות ושאלות',c:'תגובה',q:'שאלה',name:'השם שלך (לא חובה)',text:'כתבו תגובה או שאלה',send:'פרסום',none:'אין עדיין תגובות. היו הראשונים.',local:'נשמר במכשיר הזה.',anon:'מישהו',err:'הפרסום נכשל. נסו שוב.'},
ar:{h:'تعليقات وأسئلة',c:'تعليق',q:'سؤال',name:'اسمك (اختياري)',text:'اكتب تعليقك أو سؤالك',send:'نشر',none:'لا تعليقات بعد. كن أول من يعلّق.',local:'محفوظ على هذا الجهاز.',anon:'شخص ما',err:'تعذّر النشر. حاول مرة أخرى.'}};
const lang=()=>{const l=document.documentElement.lang||'en';return L[l]?l:'en'};
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
let dbP=null;const getDb=()=>{if(!dbP)dbP=(window.claude&&claude.use)?Promise.race([claude.use('db'),new Promise(r=>setTimeout(()=>r(null),8000))]).catch(()=>null):Promise.resolve(null);return dbP};
const LK='shalem-comments';
const local=()=>{try{return JSON.parse(localStorage.getItem(LK)||'[]')}catch(e){return[]}};
let unsub=null;
function list(box,rows,isLocal){const t=L[lang()];const ol=box.querySelector('ol');const note=box.querySelector('.note');
rows=rows.slice().sort((a,b)=>b.at-a.at);
ol.innerHTML=rows.length?rows.map(r=>`<li><p class="who">${esc(r.name||t.anon)}<span>${r.kind==='q'?t.q:t.c}, ${new Date(r.at).toLocaleDateString()}</span></p><p>${esc(r.text)}</p></li>`).join(''):`<li>${t.none}</li>`;
note.textContent=isLocal?t.local:''}
window.SHC=async n=>{const box=document.getElementById('cmts');if(!box)return;const t=L[lang()];
box.innerHTML=`<h2>${t.h}</h2><form><div class="kind"><label><input type="radio" name="k" value="c" checked> ${t.c}</label><label><input type="radio" name="k" value="q"> ${t.q}</label></div><input type="text" name="nm" maxlength="60" placeholder="${t.name}" aria-label="${t.name}"><textarea name="tx" maxlength="1200" required placeholder="${t.text}" aria-label="${t.text}"></textarea><div><button class="btn" type="submit">${t.send}</button></div><p class="note" aria-live="polite"></p></form><ol></ol>`;
if(unsub){try{unsub()}catch(e){}unsub=null}
list(box,local().filter(r=>r.sign===n),true);
const db=await getDb();
if(db){try{unsub=db.collection('comments').where('sign','==',n).onSnapshot(sn=>{if(!document.getElementById('cmts')||+document.getElementById('cmts').dataset.n!==n)return;list(box,sn.docs.map(d=>d.data()),false)})}catch(e){}}
box.querySelector('form').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,tx=f.tx.value.trim();if(!tx)return;
const row={sign:n,kind:f.k.value,name:f.nm.value.trim().slice(0,60),text:tx.slice(0,1200),at:Date.now()};
const btn=f.querySelector('button');btn.disabled=true;
try{if(db){await db.collection('comments').doc('c'+row.at+Math.random().toString(36).slice(2,8)).set(row)}else{const a=local();a.push(row);localStorage.setItem(LK,JSON.stringify(a));list(box,a.filter(r=>r.sign===n),true)}f.tx.value=''}
catch(err){box.querySelector('.note').textContent=t.err}
btn.disabled=false})};
const m=location.hash.match(/^#sign-(\d+)$/);if(m&&document.getElementById('cmts'))SHC(+m[1]);
})();

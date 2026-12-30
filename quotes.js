/* Voices from the trail: cards that rise and stack as you scroll.
   Quotes are invented stand-ins until the real ones arrive. [en, he, ar] */
(()=>{
const Q=[
{c:'orange',r:-4,x:-40,y:-24,
 q:["I've lived in Jerusalem my whole life. I had never stood at Damascus Gate and read what it means to the person next to me. Now I slow down there every time I run past, because I know two stories are standing in the same place.", "גרתי בירושלים כל החיים. אף פעם לא עמדתי בשער שכם וקראתי מה הוא אומר לאדם שעומד לידי. עכשיו אני מאטה שם בכל פעם שאני רצה ליד, כי אני יודעת ששני סיפורים עומדים באותו מקום.", "عشت في القدس طوال حياتي. لم أقف يومًا عند باب العامود وأقرأ ما يعنيه للشخص الواقف بجانبي. الآن أبطئ هناك كلما ركضت بجانبه، لأنني أعرف أن قصتين تقفان في المكان نفسه."],
 a:["Noa, 27, Talpiot, runner","נועה, 27, תלפיות, רצה","نوعا، 27، تلبيوت، عدّاءة"]},
{c:'blue',r:3,x:36,y:8,
 q:["At Lifta there is a sign with my grandmother's story on it. Next to it is another story. I read both, out loud, to the group I was walking with. Nobody argued. We just stood there for a while before we kept going.", "בליפתא יש שלט עם הסיפור של סבתא שלי. לידו יש סיפור אחר. קראתי את שניהם, בקול, לקבוצה שהלכתי איתה. אף אחד לא התווכח. פשוט עמדנו שם קצת לפני שהמשכנו.", "في لفتا لافتة عليها قصة جدتي. وبجانبها قصة أخرى. قرأت القصتين بصوت عالٍ للمجموعة التي كنت أمشي معها. لم يجادل أحد. وقفنا هناك قليلًا ثم تابعنا."],
 a:["Yousef, 24, Beit Safafa, hiker","יוסף, 24, בית צפפא, מטייל","يوسف، 24، بيت صفافا، رحّالة"]},
{c:'brown',r:-2,x:-12,y:32,
 q:["Somewhere around kilometre 30 nobody cared who was who. We just wanted water. A guy from Beit Safafa shared his bottle with me, and by the end we had swapped numbers and planned the next run.", "איפשהו בקילומטר ה־30 כבר לא היה אכפת לאף אחד מי זה מי. רק רצינו מים. בחור מבית צפפא חלק איתי את הבקבוק שלו, ובסוף החלפנו מספרים ותכננו את הריצה הבאה.", "في مكان ما قرب الكيلومتر الثلاثين لم يعد أحد يهتم بمن هو من. كنا نريد الماء فقط. شاب من بيت صفافا شاركني قارورته، وفي النهاية تبادلنا الأرقام وخططنا للركض التالي."],
 a:["Tamar, 31, Rehavia, runner","תמר, 31, רחביה, רצה","تمار، 31، رحافيا، عدّاءة"]},
{c:'green',r:5,x:48,y:-8,
 q:["I thought it would be a political tour. It was a ride with people who now know my street. Two of them came back the next week to buy bread from the bakery I told them about.", "חשבתי שזה יהיה סיור פוליטי. זו הייתה רכיבה עם אנשים שעכשיו מכירים את הרחוב שלי. שניים מהם חזרו בשבוע אחרי כדי לקנות לחם במאפייה שסיפרתי להם עליה.", "ظننت أنها ستكون جولة سياسية. كانت ركوبًا مع أناس يعرفون شارعي الآن. عاد اثنان منهم في الأسبوع التالي ليشتريا الخبز من المخبز الذي حدثتهم عنه."],
 a:["Rami, 29, Beit Hanina, cyclist","ראמי, 29, בית חנינא, רוכב אופניים","رامي، 29، بيت حنينا، درّاج"]},
{c:'orange',r:-3,x:-56,y:16,
 q:["My son asked why the sign has two stories. I told him it's because two families lived here. He read both and asked if we could meet the other family one day. I didn't have an answer, but I liked the question.", "הבן שלי שאל למה יש על השלט שני סיפורים. אמרתי לו שזה כי שתי משפחות גרו כאן. הוא קרא את שניהם ושאל אם נוכל לפגוש יום אחד את המשפחה השנייה. לא הייתה לי תשובה, אבל אהבתי את השאלה.", "سألني ابني لماذا على اللافتة قصتان. قلت له لأن عائلتين عاشتا هنا. قرأ القصتين وسأل إن كنا نستطيع أن نلتقي العائلة الأخرى يومًا ما. لم يكن لدي جواب، لكنني أحببت السؤال."],
 a:["Dalia, 45, Ein Kerem, hiker","דליה, 45, עין כרם, מטיילת","داليا، 45، عين كارم، رحّالة"]},
{c:'blue',r:2,x:20,y:-32,
 q:["On the trail nobody asks where you're from. They ask what pace you run, and then where you're from. By then you've already run five kilometres together, so the answer doesn't change much.", "בשביל אף אחד לא שואל מאיפה אתה. שואלים באיזה קצב אתה רץ, ורק אחר כך מאיפה אתה. עד אז כבר רצתם יחד חמישה קילומטרים, אז התשובה לא משנה הרבה.", "على المسار لا أحد يسأل من أين أنت. يسألون عن سرعتك في الركض، ثم من أين أنت. وحتى ذلك الحين تكونان قد ركضتما خمسة كيلومترات معًا، فلا يغيّر الجواب الكثير."],
 a:["Lina, 22, Silwan, runner","לינה, 22, סילוואן, רצה","لينا، 22، سلوان، عدّاءة"]}
];
const H=["What people on the ground are saying.","מה אומרים האנשים בשטח.","ماذا يقول الناس على الأرض."];
const sec=document.getElementById('voices'),stage=sec.querySelector('.vstage'),h=sec.querySelector('h2');
const LI=()=>({en:0,he:1,ar:2})[document.documentElement.lang]||0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let cards=[];
function draw(){
  const li=LI();h.textContent=H[li];
  stage.querySelectorAll('.vcard').forEach(n=>n.remove());
  cards=Q.map((d,i)=>{const n=document.createElement('figure');n.className='vcard v-'+d.c;
    n.innerHTML=`<blockquote>${d.q[li]}</blockquote><figcaption><span class="pic" aria-hidden="true">${d.a[li].trim().charAt(0)}</span><span>${d.a[li]}</span></figcaption>`;stage.appendChild(n);return n});
  size();
}
function size(){sec.style.height=`calc(${(Q.length+1)*60}vh + 100vh)`;move()}
const ease=t=>1-Math.pow(1-t,3);
function move(){
  const r=sec.getBoundingClientRect(),run=r.height-innerHeight;
  const p=reduce?Q.length:Math.max(0,Math.min(Q.length,(-r.top/run)*(Q.length+.6)));
  const s=innerWidth<600?.5:1,dir=document.documentElement.dir==='rtl'?-1:1;
  cards.forEach((n,i)=>{const d=Q[i],t=ease(Math.max(0,Math.min(1,p-i)));
    const y=(1-t)*innerHeight*1.1+d.y*s,rot=d.r*(.4+.6*t);
    n.style.transform=`translate(-50%,-50%) translate(${d.x*s*dir}px,${y}px) rotate(${rot*dir}deg)`;
    n.style.visibility=t<=0?'hidden':'visible'});
}
addEventListener('scroll',move,{passive:true});addEventListener('resize',size);
addEventListener('shalem-render',draw);draw();
})();

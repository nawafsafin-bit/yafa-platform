/* منصة يافع — منطق الموقع (محتوى يُكتب بأيدي أهل يافع؛ الصوت كله تسجيلات بشرية) */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function toast(msg){ const t=$('#toast'); t.textContent=msg; t.hidden=false; setTimeout(()=>t.hidden=true,3200); }
/* لا أصوات آلية في هذه المنصة: الصوت كله تسجيلات بشرية حقيقية يضيفها صاحب المنصة وأهل يافع لاحقاً. */
function inviteVoice(){
  toast('التسجيل الصوتي بصوت أهل يافع قريباً — إن تحب تسجّل بصوتك، راسل صاحب المنصة.');
}

/* ---------- أدوات التخزين المحلي (تستخدمها لوحة الإدارة أيضاً) ---------- */
function lsArr(k){try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}}
function mergeAdmin(base,addKey,delKey,match){
  const del=lsArr(delKey);
  return base.concat(lsArr(addKey)).filter(x=>!del.includes(x[match]));
}

/* ---------- بيانات البحث ---------- */
const INDEX=[
 {t:'جبل القارة في يافع',d:'جبل شامخ على ارتفاع 2500 متر، فوقه نحو 25 قصراً من الحجر الأبيض، وكان عاصمة السلطنة العفيفية، وأدرجته اليونسكو في قائمتها التمهيدية عام 2025.',tags:['معالم','القارة','يونسكو'],src:'الموسوعة اليافعية — معالم',k:'قارة جبل قصر عفيفي يونسكو'},
 {t:'القهوة اليافعية',d:'قهوة يافع من البن اليافعي المزروع في مدرجات الجبال، تُحمَّص مع قشور البن وتُشرب مع الزنجبيل الطازج.',tags:['أكل','قهوة','بن'],src:'الموسوعة اليافعية — أكل',k:'قهوة بن زنجبيل يافعي'},
 {t:'الجنبية اليافعية',d:'الخنجر اليمني رمز الرجولة والكرم في يافع، يُلبس في المناسبات والأعراس مع الثوب اليمني.',tags:['حرف','لبس','جنبية'],src:'الموسوعة اليافعية — تراث',k:'جنبية خنجر ثوب لبس'},
 {t:'رقصة البرع',d:'رقصة شعبية يافعية تُؤدى في الأعراس والمناسبات القبلية على إيقاع الطبول.',tags:['فن','برع','أعراس'],src:'الموسوعة اليافعية — فنون',k:'برع رقص عرس فن'},
 {t:'يحيى عمر اليافعي',d:'شاعر الغناء اليافعي، أبو معجب، وُلد في مشألة بحيد المنيفي سنة 1062هـ، وصنع لون الغناء اليافعي المتميز.',tags:['شخصيات','شعر','غناء'],src:'شخصيات يافع — الشعراء',k:'يحيى عمر ابو معجب غناء شاعر'},
 {t:'عبد الله بن أسعد اليافعي',d:'عفيف الدين اليافعي، عالم صوفي من كبار علماء يافع، صاحب كتاب «مرآة الجنان»، توفي سنة 768هـ.',tags:['شخصيات','علماء'],src:'شخصيات يافع — العلماء',k:'عفيف الدين اليافعي عالم صوفي مرآة الجنان'},
 {t:'قبائل يافع: بنو قاصد وبنو مالك',d:'تنقسم يافع إلى فرعين: بنو قاصد (يافع السفلى) وبنو مالك (يافع العليا)، ولكل فرع خمسة مكاتب.',tags:['قبائل','عشائر','مكاتب'],src:'قبائل يافع وعشائرها',k:'قبائل قاصد مالك مكاتب كلدي سعدي يزيدي ناخبي يهري مفلحي موسطة ضبي بعسي حضرمي'},
 {t:'كلمة «أبي»',d:'من كلمات اللهجة اليافعية: «أبي» بمعنى أريد.',tags:['لهجة','كلمات'],src:'قاموس اللهجة اليافعية',k:'ابي اريد لهجة كلمة'},
 {t:'ديوان يافع الشعري',d:'قصائد على الطريقة اليافعية عن الجبال والبن والكرم والديار — نصوص عيّنة في هذا النموذج.',tags:['شعر','ديوان'],src:'ديوان يافع الشعري',k:'شعر قصيدة ديوان جبال بن'},
 {t:'جولة جبل القارة',d:'جولة سياحية بمرشد محلي إلى جبل القارة وقصوره الحجرية وطرقه المرصوفة.',tags:['جولات','سياحة'],src:'تجربة يافع — جولات',k:'جولة سياحة قارة مرشد جبل'},
 {t:'بن يافعي',d:'من منتجات يافع المحلية المشهورة: بن يمني أصيل من مدرجات الجبال.',tags:['متجر','بن','منتجات محلية'],src:'متجر منتجات يافع',k:'بن يافعي منتج محلي قهوة'},
 {t:'بودكاست «سوالف يافع»',d:'حلقات صوتية يروي فيها كبار السن حكايات يافع القديمة، وتقاليدها وأسواقها.',tags:['بودكاست','حكايات'],src:'بودكاست يافعي',k:'بودكاست سوالف حكاية صوت حلقة'},
 {t:'مجلة «يافع الصغيرة»',d:'مجلة أطفال بقصص وألعاب تعرّف الصغار بتراث يافع وجبالها ولهجتها.',tags:['أطفال','مجلة','قصص'],src:'مجلة الأطفال',k:'اطفال مجلة قصة لعبة صغار'},
];
const CHIPS=['القارة','القهوة اليافعية','الجنبية','يحيى عمر','بنو قاصد','أبي','شعر','جولة'];
function renderChips(){
  $('#searchChips').innerHTML=CHIPS.map(c=>`<button class="chip-btn" onclick="doSearch('${c}')">${c}</button>`).join('');
}
function doSearch(q){
  const query=(q??$('#searchInput').value).trim();
  if(!query){ $('#searchResults').innerHTML=''; $('#searchMeta').textContent='اكتب كلمة للبحث…'; return; }
  const ql=query.toLowerCase();
  const hits=INDEX.filter(it=>(it.t+' '+it.d+' '+it.tags.join(' ')+' '+it.k).includes(query)||(it.t+' '+it.d).toLowerCase().includes(ql));
  $('#searchMeta').textContent=hits.length?`وجدنا ${hits.length} نتيجة عن «${query}» في فهرس الموسوعة.`:`لا توجد نتائج عن «${query}» في فهرس الموسوعة بعد. جرّب: القارة، القهوة اليافعية، الجنبية.`;
  $('#searchResults').innerHTML=hits.map(h=>`
    <div class="result-card"><h3>${h.t}</h3><p>${h.d}</p>
    <div class="result-tags">${h.tags.map(t=>`<span>${t}</span>`).join('')}</div>
    <p class="result-src">المصدر: ${h.src}</p></div>`).join('');
}
$('#searchBtn').onclick=()=>doSearch();
$('#searchInput').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch();});
renderChips();

/* ---------- المقالات ---------- */
let ARTICLES=[
 {tag:'معالم يافع',title:'جبل القارة: عاصمة يافع على ارتفاع 2500 متر',meta:'فريق التحرير • 8 ديسمبر 2026 • 6 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',body:['شمال شرق عدن بنحو 109 كيلومترات يقف جبل القارة شامخاً: قمة بيضاوية مسطحة على ارتفاع 2500 متر فوق سطح البحر، وفوقها نحو 25 قصراً من الحجر الأبيض، يصل بعضها إلى ستة طوابق.','كانت القارة عاصمة السلطنة العفيفية، وفي عام 2025 أدرجتها اليونسكو على قائمتها التمهيدية للتراث العالمي. في الموقع سور حجري وبوابة شهيرة هي «سدة القارة»، وحصون وصهاريج مطر ومساجد ومدافن حبوب وميدان القارة.','الطريق إلى القارة نفسها حكاية: طرق مرصوفة بالأحجار وجدران ساندة عملاقة، تمر بالجراشة، ثم يبدأ الصعود بسلم القارة الحجري إلى البوابة الشهيرة.','(هذا المقال أول مسودة — يُراجَع ويُوثَّق مع أهل يافع ومصادر موثوقة قبل اعتماده.)']},
 {tag:'عمارة',title:'القرى الحجرية: بيوت تعانق السحاب',meta:'فريق التحرير • 7 ديسمبر 2026 • 5 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',body:['تنتشر قرى يافع على سفوح الجبال: بيوت حجرية متعددة الطوابق، جدران سميكة، ونوافذ صغيرة مزخرفة، وأسطح تُستخدم للنوم في الصيف وتجفيف المحاصيل.','بُنيت البيوت من حجر الجبل نفسه، ونُحتت المدرجات الزراعية حجراً حجراً لتحبس التربة والماء — عمل أجيال كاملة من أهل يافع.','قريباً: صور من قرى الموسطة ولعبوس والحد، برواية أهلها.']},
 {tag:'مطبخ يافعي',title:'القهوة اليافعية: بن الجبال مع الزنجبيل',meta:'فريق التحرير • 6 ديسمبر 2026 • 4 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',body:['القهوة اليافعية مختلفة عن القهوة العربية بالهيل: تُصنع من البن اليافعي المزروع في مدرجات الجبال، يُجنى ويُجفف ويُحمَّص مع قشور البن، ويُشرب مع الزنجبيل الطازج.','وإلى جانبها العصيدة واللحوح وخبز الطاوة — مائدة يافعية لا تكتمل إلا بالمجلس والضيوف.','قريباً في قسم «مطبخ يافع»: وصفات من مطابخ أهل يافع أنفسهم.']},
 {tag:'طبيعة',title:'مدرجات يافع: جبال خضراء من صنع أهلها',meta:'فريق التحرير • 5 ديسمبر 2026 • 5 دقائق قراءة',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',body:['حوّلت يافع جبالها الوعرة إلى مدرجات خضراء: جدران حجرية تحبس التربة، وزراعة البن والحبوب والذرة على درجات صاعدة نحو السماء.','المدرجات ليست زراعة فحسب، بل حضارة: كل جدار حجري فيها وُضع بيد يافعي، وكل درجة تحفظ ماء المطر لأهل القرية.','جولة «مدرجات البن» في قسم الجولات تأخذك إلى أفضل نقاط المشاهدة.']},
];
ARTICLES=mergeAdmin(ARTICLES,'yafa_added_articles','yafa_deleted_articles','title');
function openArticle(i){
  const a=ARTICLES[i];
  $('#readerTitle').textContent=a.title;
  $('#readerBody').innerHTML=a.body.map(p=>`<p>${p}</p>`).join('');
  $('#articleReader').hidden=false;
  $('#articleReader').scrollIntoView({behavior:'smooth'});
}
function closeArticle(){ $('#articleReader').hidden=true; }
$('#articleList').innerHTML=ARTICLES.slice(1).map((a,i)=>`
 <article class="card"><img src="${a.img}" alt="${a.title}" loading="lazy" onerror="this.style.display='none'">
 <div class="card-body"><span class="tag">${a.tag}</span><h3>${a.title}</h3><p class="muted">${a.meta}</p>
 <div class="card-actions"><button class="btn btn-outline btn-sm" onclick="openArticle(${i+1})">اقرأ المقال</button></div></div></article>`).join('');
$('#newsletterForm').addEventListener('submit',e=>{
  e.preventDefault();
  const em=$('#newsEmail').value.trim();
  const list=JSON.parse(localStorage.getItem('yafa_news')||'[]');
  if(!list.includes(em)) list.push(em);
  localStorage.setItem('yafa_news',JSON.stringify(list));
  const m=$('#newsMsg'); m.textContent='تم اشتراكك في البريد اليومي (حُفظ على جهازك). أهلاً بك في يافع!'; m.className='form-msg ok';
  $('#newsEmail').value='';
});

/* ---------- البودكاست ---------- */
const EPISODES=[
 {n:'الحلقة 1',title:'جبل القارة: حين كان الجبل عاصمة',dur:'تسجيل قادم • نحو 18 دقيقة',desc:'كيف كانت القارة عاصمة السلطنة العفيفية؟ حكايات عن قصورها الستة طوابق وسدتها الحجرية.',summary:'في هذه الحلقة نصعد إلى جبل القارة: البوابة الشهيرة، والقصور البيضاء، وميدان القارة، وحكايات السلاطين العفيفيين.'},
 {n:'الحلقة 2',title:'العمارة الحجرية: بيوت من حجر الجبل',dur:'تسجيل قادم • نحو 22 دقيقة',desc:'لماذا بنى أهل يافع بيوتهم من الحجر؟ أسرار البنائين اليافعيين والمدرجات الزراعية.',summary:'بيوت الحجر في يافع ليست مأوى فحسب بل فن: جدران منحوتة، ومدرجات تحبس الماء، وقرى تعانق السحاب.'},
 {n:'الحلقة 3',title:'من لهجة الجبال: كلمات لا تُنسى',dur:'تسجيل قادم • نحو 15 دقيقة',desc:'جولة صوتية في كلمات يافعية جميلة، ومعانيها، ومواقفها الطريفة في المجالس.',summary:'أبي، ولمه، وشي، وكلمات أخرى من لهجة يافع: نتعلم معناها، ونحكي مواقف طريفة من مجالس الجبال.'},
];
$('#podcastList').innerHTML=EPISODES.map((e,i)=>`
 <div class="pod-card"><span class="pod-meta">${e.n} • ${e.dur}</span><h3>${e.title}</h3><p>${e.desc}</p>
 <p class="pod-summary"><b>عن الحلقة:</b> ${e.summary}</p>
 <div class="voice-slot"><span>التسجيل الصوتي قريباً — بصوت أهل يافع</span>
 <button class="btn btn-outline btn-sm" onclick="inviteVoice()">سجّل بصوتك</button></div></div>`).join('');

/* ---------- التراث ---------- */
const HERITAGE=[
 {cat:'عمارة',title:'جبل القارة',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',d:'جبل شامخ على ارتفاع 2500 متر، فوقه نحو 25 قصراً من الحجر الأبيض تصل إلى ستة طوابق — عاصمة السلطنة العفيفية، وعلى قائمة اليونسكو التمهيدية منذ 2025.'},
 {cat:'عمارة',title:'القرى الحجرية والمدرجات',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',d:'بيوت حجرية متعددة الطوابق على سفوح الجبال، ومدرجات زراعية من جدران حجرية تحبس التربة والماء — عمل أجيال من أهل يافع.'},
 {cat:'أكل',title:'القهوة اليافعية',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',d:'بن يافعي من مدرجات الجبال، يُحمَّص مع قشور البن ويُشرب مع الزنجبيل الطازج — قهوة مختلفة عن قهوة الهيل.'},
 {cat:'أكل',title:'العصيدة واللحوح وخبز الطاوة',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',d:'من مائدة يافع: العصيدة من الدقيق واللبن، واللحوح، وخبز الطاوة على الصاج — أكلات تُروى معها حكايات المجالس.'},
 {cat:'حرف',title:'الجنبية',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Jambiya_from_Yemen.jpg/1280px-Jambiya_from_Yemen.jpg',d:'الخنجر اليمني رمز الرجولة في يافع: نصل وغمْد مزخرف بالفضة، يُلبس في المناسبات والأعراس. (الصورة: جنبية يمنية تقليدية.)'},
 {cat:'حرف',title:'رقصة البرع',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',d:'رقصة شعبية يافعية تُؤدى في الأعراس والمناسبات القبلية على إيقاع الطبول، ويتقدمها الرجال بالجنابي.'},
];
function renderHeritage(f='all'){
  $('#heritageList').innerHTML=HERITAGE.filter(h=>f==='all'||h.cat===f).map(h=>`
   <div class="card"><img src="${h.img}" alt="${h.title}" loading="lazy" onerror="this.style.display='none'">
   <div class="card-body"><span class="tag">${h.cat}</span><h3>${h.title}</h3><p>${h.d}</p></div></div>`).join('');
}
renderHeritage();
$$('#heritageFilters .chip-btn').forEach(b=>b.onclick=()=>{
  $$('#heritageFilters .chip-btn').forEach(x=>x.classList.remove('active')); b.classList.add('active');
  renderHeritage(b.dataset.f);
});

/* ---------- اللهجة ---------- */
/* كلمات موثقة من: ويكيبيديا — لهجة يمنية (اللهجة اليافعية)؛ ومعجم اللهجات المحكية — لهجة يافع.
   ملاحظة: القاف تُنطق كالغين، وتاء الفاعل تُستبدل بكاف ساكنة (رحك = رحت). */
let WORDS=[
 {w:'أبي',m:'أريد',ex:'أبي قهوة يافعية.'},
 {w:'إيش / ويش؟',m:'ماذا؟',ex:'ويش تبغى؟'},
 {w:'لمه؟',m:'لماذا؟',ex:'لمه تأخرت؟'},
 {w:'شي؟',m:'هل؟',ex:'شي سرك البلاد؟ أي هل ذهبت إلى البلاد؟'},
 {w:'لبج',m:'ضرب',ex:'لبجه لبجاً شديداً.'},
 {w:'شرد',m:'هرب، فرّ بعيداً',ex:'شرد من الخوف.'},
 {w:'سوالف',m:'أحاديث وقصص',ex:'سوالف المجلس ما تخلص.'},
 {w:'شدّا',m:'كثير، بقوة، جداً',ex:'البرد شدّا اليوم.'},
 {w:'عاد',m:'للدلالة على الاستمرارية',ex:'عادنا في الطريق.'},
 {w:'وين',m:'أين',ex:'وين رايح؟'},
 {w:'الجنبية',m:'الخنجر اليمني',ex:'لبس الجنبية في العرس.'},
 {w:'الديمة',m:'المطبخ',ex:'الديمة ريحتها قهوة.'},
];
WORDS=mergeAdmin(WORDS,'yafa_added_words','yafa_deleted_words','w');
function renderWords(q=''){
  const list=WORDS.filter(x=>(x.w+x.m+x.ex).includes(q));
  $('#dialectList').innerHTML=list.length?list.map(x=>`
   <div class="word-card"><div class="w">${x.w}</div><div class="m">${x.m}</div><div class="ex">«${x.ex}»</div>
   <div class="word-note">اسمعها من أهلها — تسجيل صوتي بصوت يافعي قريباً.</div></div>`).join('')
   :'<p class="muted">لا توجد كلمة مطابقة في القاموس بعد.</p>';
}
renderWords();
$('#dialectFilter').addEventListener('input',e=>renderWords(e.target.value.trim()));
const QUIZ=[
 {q:'ما معنى كلمة «أبي»؟',opts:['أريد','وداعاً','لا أعرف'],a:0},
 {q:'ما معنى «لمه؟»؟',opts:['متى؟','لماذا؟','أين؟'],a:1},
 {q:'ما معنى «سوالف»؟',opts:['أحاديث وقصص','أغاني','أكلات'],a:0},
 {q:'ما معنى «شرد»؟',opts:['جاء','هرب وفرّ','نام'],a:1},
 {q:'ما معنى «وين»؟',opts:['متى','كيف','أين'],a:2},
];
let qi=0,qs=0;
function startQuiz(){
  qi=0;qs=0;$('#quizScore').textContent=''; showQ();
}
function showQ(){
  const box=$('#quizBox');
  if(qi>=QUIZ.length){ box.innerHTML=`<h3>انتهى الاختبار!</h3><p>نتيجتك: <b>${qs} من ${QUIZ.length}</b> — ${qs>=4?'ممتاز! أنت تعرف لهجة الجبال':qs>=2?'جيد جداً، واصل التعلم':'بداية جميلة، جرّب قاموس اللهجة'}</p>`; return; }
  const q=QUIZ[qi];
  box.innerHTML=`<p><b>سؤال ${qi+1} من ${QUIZ.length}:</b> ${q.q}</p>`+q.opts.map((o,i)=>`<button class="q-opt" onclick="answerQ(${i},this)">${o}</button>`).join('');
}
function answerQ(i,btn){
  const q=QUIZ[qi];
  $$('#quizBox .q-opt').forEach(b=>b.disabled=true);
  if(i===q.a){qs++;btn.classList.add('correct');}else{btn.classList.add('wrong');$$('#quizBox .q-opt')[q.a].classList.add('correct');}
  $('#quizScore').textContent=`النتيجة: ${qs} / ${QUIZ.length}`;
  qi++;
  setTimeout(showQ,1200);
}
$('#quizStart').onclick=startQuiz;

/* ---------- مجلة الأطفال ---------- */
const STORY=[
 'كان يا ما كان، في جبال يافع العالية، ولدٌ صغير اسمه سالم يحب أن يسأل عن كل شيء. وفي يومٍ مشمس قال لجده: «يا جدي، لماذا بيوتنا فوق الجبال؟»',
 'ضحك الجد وقال: «تعال معي يا سالم». ومشيا معاً في طريق حجري مرصوف، حتى وصلا إلى جبلٍ عالٍ وفوقه قصور بيضاء من الحجر. قال الجد: «هذا جبل القارة، كان عاصمة يافع، وقصوره تصل إلى ستة طوابق».',
 'لمس سالم الحجر وقال: «بارد وقوي!». قال الجد: «نعم، حجر الجبل يحمي البيت، والمدرجات تحفظ الماء والتراب. أجدادنا بنوا الجبال بأيديهم!».',
 'وفي طريق العودة مرّا بمدرجات خضراء من البن، وشمّ سالم رائحة القهوة اليافعية، وأكل لحوحاً حلواً. قال: «يافع أجمل جبال!».',
 'وفي المساء جلس سالم في المجلس، وسمع جده يحكي عن يحيى عمر الشاعر، ونام وهو يحلم بجبل القارة والبن والجبال. والآن… ما رأيك أن تزور يافع مع أهلك؟',
];
let sp=0;
function renderStory(){
  $('#storyPages').innerHTML=`<p>${STORY[sp]}</p>`;
  $('#storyCounter').textContent=`صفحة ${sp+1} من ${STORY.length}`;
  $('#storyPrev').disabled=sp===0; $('#storyNext').disabled=sp===STORY.length-1;
}
renderStory();
$('#storyPrev').onclick=()=>{if(sp>0){sp--;renderStory();}};
$('#storyNext').onclick=()=>{if(sp<STORY.length-1){sp++;renderStory();}};
const KIDS_QUIZ=[
 {q:'ما اسم الجبل الذي كان عاصمة يافع؟',opts:['جبل القارة','جبل ثمر','جبل العر'],a:0},
 {q:'من ماذا تُبنى بيوت يافع القديمة؟',opts:['الحديد','الحجر','الزجاج'],a:1},
 {q:'ما اسم القهوة المشهورة في يافع؟',opts:['القهوة اليافعية','قهوة الهيل فقط','الشاي'],a:0},
 {q:'ما اسم الرقصة الشعبية في يافع؟',opts:['البرع','الدبكة','السامري'],a:0},
];
let kqi=0,kqs=0;
function startKidsQuiz(){kqi=0;kqs=0;$('#kidsQuizScore').textContent='';showKidsQ();}
function showKidsQ(){
  const box=$('#kidsQuizBox');
  if(kqi>=KIDS_QUIZ.length){
    box.innerHTML=`<h3>أحسنت يا بطل!</h3><p>جمعت <b>${kqs} من ${KIDS_QUIZ.length}</b></p><p class="stars">${'★'.repeat(kqs)||'حاول مرة أخرى!'}</p>`;
    return;
  }
  const q=KIDS_QUIZ[kqi];
  box.innerHTML=`<p><b>سؤال ${kqi+1}:</b> ${q.q}</p>`+q.opts.map((o,i)=>`<button class="q-opt" onclick="answerKidsQ(${i},this)">${o}</button>`).join('');
}
function answerKidsQ(i,btn){
  const q=KIDS_QUIZ[kqi];
  $$('#kidsQuizBox .q-opt').forEach(b=>b.disabled=true);
  if(i===q.a){kqs++;btn.classList.add('correct');}else{btn.classList.add('wrong');$$('#kidsQuizBox .q-opt')[q.a].classList.add('correct');}
  $('#kidsQuizScore').textContent=`★ ${kqs} / ${KIDS_QUIZ.length}`;
  kqi++; setTimeout(showKidsQ,1100);
}
$('#kidsQuizStart').onclick=startKidsQuiz;

/* ---------- الديوان ---------- */
const POEMS=[
 {title:'جبال يافع',note:'قصيدة عيّنة أصلية لهذه المنصة',verses:'يا جبال يافع يا شامخة الراس\nيا حجرك الأبيض ويا بنك الغالي\nمن القارة نور ومن المدرجات خضرة\nيا يافع يا ديرة العز والجمال'},
 {title:'قهوة الجبال',note:'قصيدة عيّنة أصلية لهذا النموذج',verses:'دلة القهوة على النار تفوح\nوبنها اليافعي يعطّر المجلس\nوالزنجبيل يلذعها طعماً طيباً\nوضيوفنا أهل الكرم والمجلس'},
 {title:'راس مطنوخ',note:'قصيدة عيّنة أصلية لهذا النموذج',verses:'يافعي أنا وراسي مطنوخ\nمن جبال عالية ما تنحني\nكرم وشجاعة ومجلس مفتوح\nواسم يافع في قلبي ساكن'},
];
function renderPoems(){
  $('#poemTabs').innerHTML=POEMS.map((p,i)=>`<button class="chip-btn ${i===0?'active':''}" onclick="showPoem(${i},this)">${p.title}</button>`).join('');
  showPoem(0);
}
function showPoem(i,btn){
  $$('#poemTabs .chip-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active'); else $$('#poemTabs .chip-btn')[0]?.classList.add('active');
  const p=POEMS[i];
  $('#poemCard').innerHTML=`<h3>${p.title}</h3><div class="verses">${p.verses}</div>
  <p class="poem-note">${p.note} — وليست منسوبة لأي شاعر.</p>
  <p class="poem-note">القصيدة تُروى بصوت شاعرها قريباً — التسجيل الصوتي بأصوات أهل يافع.</p>`;
}
renderPoems();

/* ---------- المواسم ---------- */
const EVENTS=[
 {name:'موسم البن اليافعي',season:'موسم الحصاد من كل عام',d:'احتفال بموسم البن: معارض للمنتجين، وتذوق للقهوة اليافعية، وورش للأطفال.',place:'يافع'},
 {name:'ليالي يافع الشتوية',season:'ليالي الشتاء',d:'أمسيات شعرية وعروض برع في أجواء شتاء الجبال البارد.',place:'يافع'},
 {name:'موسم الأعراس والبرع',season:'موسم الأعراس',d:'أعراس يافع: زوامل، ورقصة البرع، وولائم، وذهب ولبس يافعي تقليدي.',place:'يافع'},
 {name:'موسم الحصاد والمدرجات',season:'موسم الصيف',d:'احتفال بحصاد المدرجات: حبوب وذرة، وأسواق للمنتجات المحلية.',place:'يافع'},
];
function renderEvents(){
  $('#festivalList').innerHTML=EVENTS.map(e=>`
   <div class="card"><div class="card-body"><span class="tag">مناسبة موسمية</span><h3>${e.name}</h3>
   <p class="ev-date">${e.season}</p>
   <p>${e.d}</p><p class="muted">${e.place} — الموعد الرسمي يُعلن من المنظمين كل موسم.</p>
   <div class="card-actions"><button class="btn btn-outline btn-sm" onclick="remindEvent('${e.name}')">ذكّرني حين يُعلن الموعد</button></div></div></div>`).join('');
}
function remindEvent(name){
  const r=JSON.parse(localStorage.getItem('yafa_reminders')||'[]');
  if(!r.includes(name)) r.push(name);
  localStorage.setItem('yafa_reminders',JSON.stringify(r));
  toast('سنذكّرك بفعالية «'+name+'» حين يُعلن موعدها (حُفظ على جهازك)');
}
renderEvents();

/* ---------- الجولات ---------- */
let TOURS=[
 {name:'جولة جبل القارة',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',price:60,dur:'5 ساعات',d:'جبل القارة وقصوره الحجرية الستة طوابق وسدتها الشهيرة، مع مرشد محلي يروي الحكايات.',group:'حتى 10 أشخاص'},
 {name:'جولة القرى الحجرية والمدرجات',img:'https://upload.wikimedia.org/wikipedia/commons/6/6f/Yafa.jpg',price:45,dur:'4 ساعات',d:'قرى الموسطة الحجرية ومدرجات البن الخضراء، مع زيارة بيت حجري تقليدي.',group:'حتى 8 أشخاص'},
 {name:'تجربة الضيافة اليافعية',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',price:30,dur:'3 ساعات',d:'مجلس يافعي أصيل: قهوة يافعية بالزنجبيل، ولحوح وعصيدة، وسوالف مع أهل الجبال.',group:'حتى 12 شخصاً'},
];
TOURS=mergeAdmin(TOURS,'yafa_added_tours','yafa_deleted_tours','name');
let currentTour=null;
$('#tourList').innerHTML=TOURS.map((t,i)=>`
 <div class="card"><img src="${t.img}" alt="${t.name}" loading="lazy" onerror="this.style.display='none'">
 <div class="card-body"><span class="tag">${t.dur} • ${t.group}</span><h3>${t.name}</h3><p>${t.d}</p>
 <div class="shop-price"><span class="price">تبدأ من ${t.price} $ <small class="muted">/ للشخص (توضيحي)</small></span>
 <button class="btn btn-primary btn-sm" onclick="openBooking(${i})">احجز الآن</button></div></div></div>`).join('');
function openBooking(i){
  currentTour=TOURS[i];
  $('#bookingTitle').textContent='احجز: '+currentTour.name+' — تبدأ من '+currentTour.price+' $/شخص (توضيحي، والسعر النهائي يحدده المرشد)';
  $('#bookingCard').hidden=false;
  $('#bookingCard').scrollIntoView({behavior:'smooth'});
}
function closeBooking(){ $('#bookingCard').hidden=true; }
$('#bookingForm').addEventListener('submit',e=>{
  e.preventDefault();
  const b={tour:currentTour.name,name:$('#bkName').value,date:$('#bkDate').value,guests:$('#bkGuests').value,phone:$('#bkPhone').value};
  const list=JSON.parse(localStorage.getItem('yafa_bookings')||'[]'); list.push(b);
  localStorage.setItem('yafa_bookings',JSON.stringify(list));
  const m=$('#bkMsg'); m.textContent='تم استلام طلب حجزك التجريبي لجولة «'+b.tour+'» بتاريخ '+b.date+' — حُفظ على جهازك فقط، وسيتواصل معك المرشد.'; m.className='form-msg ok';
  e.target.reset();
});

/* ---------- المعالم ---------- */
/* المعالم — رُوجعت مع مصادر موثوقة:
   - جبل القارة: اليونسكو (13.72 شمالاً، 45.29 شرقاً)، 2500 متر، مديرية رصد، محافظة أبين، 109 كم جواً شمال شرق عدن.
   - جبل ثمر، جبل العر، وادي بنا، قرى الموسطة: أماكن حقيقية معروفة في يافع — رابط بحث بالاسم (لا إحداثية دقيقة موثقة لدينا). */
const LANDMARKS=[
 {name:'جبل القارة',cat:'جبل ومعلم أثري',lat:13.72,lon:45.29,d:'جبل شامخ على ارتفاع 2500 متر في مديرية رصد بمحافظة أبين، فوقه نحو 25 قصراً من الحجر الأبيض تصل إلى ستة طوابق، وكان عاصمة السلطنة العفيفية. أدرجته اليونسكو في قائمتها التمهيدية عام 2025.'},
 {name:'جبل ثمر',cat:'جبل',d:'من جبال يافع المعروفة، وهو للذراحن من يافع حسب ما ذكره الهمداني.'},
 {name:'جبل العر',cat:'جبل',d:'من جبال يافع المعروفة، وهو لأذان من يافع حسب ما ذكره الهمداني.'},
 {name:'وادي بنا',cat:'وادٍ',d:'من أودية يافع التي تسقي أراضيها، ويمر بمناطق يافع الجبلية.'},
 {name:'قرى الموسطة الحجرية',cat:'قرى تراثية',d:'قرى حجرية في مكتب الموسطة، قلب يافع العليا، ببيوتها الحجرية المتعددة الطوابق ومدرجاتها.'},
];
$('#landmarkList').innerHTML=LANDMARKS.map((l,i)=>`
 <button class="landmark-item" onclick="showLandmark(${i})"><span><b>${l.name}</b><br><span>${l.cat}</span></span><span>←</span></button>`).join('');
function showLandmark(i){
  const l=LANDMARKS[i];
  $('#lmTitle').textContent=l.name+' — '+l.cat;
  $('#lmBody').textContent=l.d;
  $('#lmMap').href=(l.lat!==undefined)
    ?`https://www.google.com/maps?q=${l.lat},${l.lon}`
    :`https://www.google.com/maps/search/${encodeURIComponent(l.name+' يافع اليمن')}`;
  $('#landmarkDetail').hidden=false;
  $('#landmarkDetail').scrollIntoView({behavior:'smooth'});
}

/* ---------- المتجر ---------- */
let PRODUCTS=[
 {name:'بن يافعي — 500غ',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',price:25,old:null,d:'بن يمني أصيل من مدرجات جبال يافع، يُحمَّص مع قشور البن. (السعر توضيحي يحدده المنتج.)'},
 {name:'عسل سدر يافعي — 500غ',img:'https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Selection_of_creamed_honey_jars_from_Europe.jpg/960px-Selection_of_creamed_honey_jars_from_Europe.jpg',price:40,old:null,d:'عسل سدر طبيعي من مناحل جبال يافع. (صورة توضيحية لعبوات عسل — السعر توضيحي يحدده المنتج.)'},
 {name:'قهوة يافعية جاهزة — 250غ',img:'https://upload.wikimedia.org/wikipedia/commons/4/49/A_dallah_a_traditional_Arabic_coffee_pot_with_cups_and_coffee_beans.jpg',price:15,old:null,d:'خلطة القهوة اليافعية مع الزنجبيل، جاهزة للتحضير. (السعر توضيحي يحدده المنتج.)'},
];
PRODUCTS=mergeAdmin(PRODUCTS,'yafa_added_products','yafa_deleted_products','name');
let cart=JSON.parse(localStorage.getItem('yafa_cart')||'[]');
$('#shopList').innerHTML=PRODUCTS.map((p,i)=>`
 <div class="card"><img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.style.display='none'">
 <div class="card-body"><h3>${p.name}</h3><p>${p.d}</p>
 <div class="shop-price"><span class="price">${p.price} $</span></div>
 <div class="card-actions"><button class="btn btn-primary btn-sm" onclick="addToCart(${i})">أضف للسلة</button></div></div></div>`).join('');
function addToCart(i){
  cart.push(PRODUCTS[i].name);
  localStorage.setItem('yafa_cart',JSON.stringify(cart));
  renderCart(); toast('أُضيف «'+PRODUCTS[i].name+'» إلى السلة');
}
function renderCart(){
  $('#cartCount').textContent=cart.length;
  const counts={}; cart.forEach(n=>counts[n]=(counts[n]||0)+1);
  let total=0;
  $('#cartItems').innerHTML=Object.keys(counts).length?Object.keys(counts).map(n=>{
    const p=PRODUCTS.find(x=>x.name===n); total+=p.price*counts[n];
    return `<div class="cart-line"><span>${n} × ${counts[n]}</span><span>${p.price*counts[n]} $ <button onclick="removeFromCart('${n.replace(/'/g,"")}')" aria-label="حذف">حذف</button></span></div>`;
  }).join(''):'<p class="muted">السلة فارغة.</p>';
  $('#cartTotal').textContent=total+' $';
}
function removeFromCart(n){
  const idx=cart.indexOf(n); if(idx>-1) cart.splice(idx,1);
  localStorage.setItem('yafa_cart',JSON.stringify(cart)); renderCart();
}
renderCart();
$('#cartBtn').onclick=()=>{$('#cartDrawer').hidden=false;};
$('#cartClose').onclick=()=>{$('#cartDrawer').hidden=true;};
$('#cartDrawer').addEventListener('click',e=>{if(e.target.id==='cartDrawer')e.target.hidden=true;});
$('#checkoutBtn').onclick=()=>{
  if(!cart.length){toast('السلة فارغة');return;}
  const total=cart.reduce((s,n)=>{const p=PRODUCTS.find(x=>x.name===n);return s+(p?p.price:0);},0);
  const orders=lsArr('yafa_orders');
  orders.unshift({items:[...cart],total:total,date:new Date().toISOString().slice(0,10),status:'جديد'});
  localStorage.setItem('yafa_orders',JSON.stringify(orders));
  const m=$('#cartMsg'); m.textContent='تم استلام طلبك التجريبي — حُفظ على جهازك فقط، ولا يوجد أي دفع حقيقي.'; m.className='form-msg ok';
  cart=[]; localStorage.setItem('yafa_cart','[]'); renderCart();
};

/* ---------- قبائل يافع ---------- */
/* المكاتب العشرة موثقة من ويكيبيديا — يافع: بنو قاصد (السفلى): كلدي، سعدي، يزيدي، ناخبي، يهري.
   بنو مالك (العليا): مفلحي، موسطة، ضبي، بعسي، حضرمي. */
const TRIBES_QASID=[
 {mark:'كلدي',name:'مكتب الكلدي',d:'من مكاتب يافع السفلى (بني قاصد). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'سعدي',name:'مكتب السعدي',d:'من مكاتب يافع السفلى (بني قاصد). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'يزيدي',name:'مكتب اليزيدي',d:'من مكاتب يافع السفلى (بني قاصد). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'ناخبي',name:'مكتب الناخبي',d:'من مكاتب يافع السفلى (بني قاصد). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'يهري',name:'مكتب اليهري',d:'من مكاتب يافع السفلى (بني قاصد). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
];
const TRIBES_MALIK=[
 {mark:'مفلحي',name:'مكتب المفلحي',d:'من مكاتب يافع العليا (بني مالك). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'موسطة',name:'مكتب الموسطة',d:'من مكاتب يافع العليا (بني مالك)، ويُقال إنها قلب يافع. تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'ضبي',name:'مكتب الضبي',d:'من مكاتب يافع العليا (بني مالك). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'بعسي',name:'مكتب البعسي',d:'من مكاتب يافع العليا (بني مالك)، ومركزه لبعوس. تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
 {mark:'حضرمي',name:'مكتب الحضرمي',d:'من مكاتب يافع العليا (بني مالك). تاريخ المكتب ومجالسه وشعراؤه — تُكتب بأيدي أهله.'},
];
function renderTribes(){
  const card=t=>`<article class="tribe-card"><span class="tribe-mark">${t.mark}</span><h3>${t.name}</h3><p>${t.d}</p><a class="btn btn-outline btn-sm" href="#community">املأ صفحة ${t.mark}</a></article>`;
  $('#tribesQasid').innerHTML=TRIBES_QASID.map(card).join('')+`<article class="tribe-card"><span class="tribe-mark">يافع</span><h3>كل عوائل بني قاصد</h3><p>كل عائلة من عوائل يافع السفلى لها صفحة باسمها: تاريخها، وقصص كبارها، وصور قراها القديمة. أخبرنا عن عائلتك.</p><a class="btn btn-outline btn-sm" href="#community">أضف عائلتك</a></article>`;
  $('#tribesMalik').innerHTML=TRIBES_MALIK.map(card).join('')+`<article class="tribe-card"><span class="tribe-mark">يافع</span><h3>كل عوائل بني مالك</h3><p>كل عائلة من عوائل يافع العليا لها صفحة باسمها: تاريخها، وقصص كبارها، وصور قراها القديمة. أخبرنا عن عائلتك.</p><a class="btn btn-outline btn-sm" href="#community">أضف عائلتك</a></article>`;
}
renderTribes();

/* ---------- المجتمع ---------- */
const ORAL=[
 {t:'«كيف كانت القارة قديماً؟»',who:'رواية شفوية — مثال توضيحي',d:'حكاية عن قصور القارة الستة طوابق، وسدتها الحجرية، وأيام السلطنة العفيفية.'},
 {t:'«بيوت الحجر في الشتاء»',who:'رواية شفوية — مثال توضيحي',d:'ذكريات عن دفء بيوت الحجر في ليالي شتاء الجبال، واجتماع العائلة حول الموقد.'},
 {t:'«أول رحلة إلى مدرجات البن»',who:'رواية شفوية — مثال توضيحي',d:'قصة عائلة يافعية في حصاد البن الأول، وكيف تُقطف الحبوب وتُجفف.'},
];
$('#oralList').innerHTML=ORAL.map(o=>`
 <div class="card"><div class="card-body"><span class="tag">تاريخ شفوي</span><h3>${o.t}</h3><p>${o.d}</p><p class="muted">${o.who}</p>
 <p class="word-note">القصة الكاملة تُروى بصوت أهلها قريباً.</p></div></div>`).join('');
function renderUserStories(){
  const list=JSON.parse(localStorage.getItem('yafa_stories')||'[]');
  $('#userStories').innerHTML=list.map(s=>`<div class="story-item"><b>${s.title}</b> <span class="muted">— ${s.name||'زائر'}</span><p>${s.text}</p></div>`).join('');
}
renderUserStories();
$('#storyForm').addEventListener('submit',e=>{
  e.preventDefault();
  const s={name:$('#stName').value.trim(),title:$('#stTitle').value.trim(),text:$('#stText').value.trim()};
  const list=JSON.parse(localStorage.getItem('yafa_stories')||'[]'); list.unshift(s);
  localStorage.setItem('yafa_stories',JSON.stringify(list));
  renderUserStories();
  const m=$('#stMsg'); m.textContent='شكراً! حُفظت قصتك على جهازك وظهرت أدناه — وستصل لصاحب المنصة حين تُفعَّل المشاركات.'; m.className='form-msg ok';
  e.target.reset();
});

/* ---------- شخصيات يافع ---------- */
/* أسماء موثقة فقط — كل سطر راجعناه مع مصدر معروف، وما لم نتحقق منه تركْناه فارغاً بانتظار أهله:
   - يحيى عمر الجمالي اليافعي (أبو معجب): عدن سيتي / د. سعودي علي عبيد — وُلد في مشألة بحيد المنيفي سنة 1062هـ، هاجر إلى حضرموت ثم الهند، توفي في برودة سنة 1152هـ عن نحو 90 عاماً، صانع الغناء اليافعي.
   - عبد الله بن أسعد اليافعي (عفيف الدين): الاتحاد — عالم صوفي، توفي 768هـ، صاحب «مرآة الجنان وعبرة اليقظان».
   - أبو بكر بن عبد الله اليافعي: الاتحاد — قاضٍ مشهور، ولي قضاء صنعاء وعدن، توفي 552هـ.
   - القعيطيون: ويكيبيديا — يافع — السلطنة القعيطية في حضرموت من أصل يافعي.
   - شائف الخالدي: عدن تايم — شاعر شعبي يافعي، عُرف بمساجلاته الشعرية في 1981–1989.
   - د. علي صالح الخلاقي: أرشيف كتبه — باحث في تراث يافع، صاحب كتاب «الشائع من أمثال يافع» وكتاب «أعلام الشعر الشعبي في يافع».
   فئة «من التاريخ القديم» بقيت فارغة عمداً بانتظار ترشيحات موثقة — لم ننسب شخصية قديمة دون مصدر. */
const ERAS=[
 {id:'ancient',label:'من التاريخ القديم'},
 {id:'scholars',label:'العلماء والمشايخ'},
 {id:'poets',label:'الشعراء والأدباء'},
 {id:'leaders',label:'رواد وقادة'},
 {id:'modern',label:'شخصيات معاصرة'},
];
let PERSONS=[
 {era:'scholars',name:'عبد الله بن أسعد اليافعي',role:'عالم صوفي — عفيف الدين',initial:'ع',src:'صحيفة الاتحاد — يافع تتصدى للانقلابيين',bio:'من كبار علماء الصوفية في يافع، توفي سنة 768هـ، وله من الكتب «مرآة الجنان وعبرة اليقظان في معرفة حوادث الزمان» و«باهية المحي في مدح ملوك اليمن».'},
 {era:'scholars',name:'أبو بكر بن عبد الله اليافعي',role:'قاضٍ مشهور',initial:'أ',src:'صحيفة الاتحاد — يافع تتصدى للانقلابيين',bio:'من القضاة المشهورين في يافع، ولي قضاء صنعاء وعدن، وتوفي سنة 552هـ.'},
 {era:'poets',name:'يحيى عمر الجمالي اليافعي',role:'شاعر الغناء اليافعي — أبو معجب',initial:'ي',src:'عدن سيتي — فارس الأغنية اليافعية؛ د. سعودي علي عبيد',bio:'وُلد في يافع في منطقة مشألة بحيد المنيفي سنة 1062هـ، ثم هاجر إلى حضرموت والهند، وتوفي في برودة سنة 1152هـ عن نحو تسعين عاماً. صانع لون الغناء اليافعي المتميز، وتغنّى بألحانه العرب في كل مكان.'},
 {era:'poets',name:'شائف الخالدي',role:'شاعر شعبي يافعي',initial:'ش',src:'عدن تايم — الشاعر شائف الخالدي',bio:'شاعر شعبي يافعي، عُرف بمساجلاته الشعرية المثيرة في الأعوام 1981–1989، ومن أشهر شعراء يافع الشعبيين في القرن الماضي.'},
 {era:'leaders',name:'آل القعيطي — سلاطين حضرموت',role:'أسرة حاكمة من أصل يافعي',initial:'ق',src:'ويكيبيديا — يافع',bio:'السلطنة القعيطية في حضرموت أسسها وحكمها يافعيون، فصارت يافع مصدراً لسلاطين وأمراء في جنوب الجزيرة العربية.'},
 {era:'modern',name:'د. علي صالح الخلاقي',role:'باحث في تراث يافع',initial:'ع',src:'أرشيف كتب د. علي الخلاقي',bio:'باحث يافعي في تراث يافع وأمثالها الشعبية، صاحب كتاب «الشائع من أمثال يافع» وكتاب «أعلام الشعر الشعبي في يافع»، جمع أمثال يافع وشرحها من أهلها.'},
];
PERSONS=mergeAdmin(PERSONS,'yafa_added_persons','yafa_deleted_persons','name');
function renderPeople(){
  $('#peopleList').innerHTML=ERAS.map(e=>{
    const list=PERSONS.filter(p=>p.era===e.id);
    const cards=list.map(p=>`
     <article class="card person-card"><div class="card-body">
       <div class="person-head"><span class="person-initial" aria-hidden="true">${p.initial}</span>
       <div><h3>${p.name}</h3><span class="tag">${p.role}</span></div>
       ${p.pending?'<span class="badge-pending">بانتظار التوثيق</span>':'<span class="badge-verified">موثَّقة</span>'}</div>
       <p>${p.bio}</p>
       <p class="person-src">المصدر: ${p.src}</p>
     </div></article>`).join('');
    const slot=`<article class="card nom-slot"><div class="card-body">
       <h3>مكان فارغ لشخصية من ${e.label}</h3>
       <p>هذه الخانة بانتظار اسم من يافع يستحق أن يُروى — عالم أو شيخ أو شاعر أو قائد أو باحث أو صاحب خير. إن كنت تعرف صاحبها، رشّحه.</p>
       <div class="card-actions"><button class="btn btn-outline btn-sm" onclick="nominateEra('${e.id}')">رشّح شخصية من هذا العصر</button></div>
     </div></article>`;
    return `<div class="era-group"><h3>${e.label}</h3><div class="cards-3">${cards}${slot}</div></div>`;
  }).join('');
}
function nominateEra(era){
  const sel=$('#nomEra'); if(sel) sel.value=era;
  const f=$('#nomCard'); if(f) f.scrollIntoView({behavior:'smooth'});
  toast('اخترنا لك فئة «'+(ERAS.find(e=>e.id===era)||{}).label+'» في نموذج الترشيح أدناه — اكتب اسم الشخصية وسبب ترشيحها.');
}
function renderNominations(){
  const list=JSON.parse(localStorage.getItem('yafa_nominations')||'[]');
  $('#nomList').innerHTML=list.length?`<h3>ترشيحات بانتظار التوثيق</h3>`+list.map(n=>{
    const era=(ERAS.find(e=>e.id===n.era)||{}).label||n.era;
    return `<div class="nom-item"><b>${n.name}</b> <span class="badge-pending">بانتظار التوثيق</span>
    <p>${n.why}</p><p class="muted">الفئة: ${era} — رشّحها: ${n.by}${n.contact?' — للتواصل: '+n.contact:''}</p></div>`;
  }).join(''):'';
}
renderPeople();
renderNominations();
$('#nomForm').addEventListener('submit',e=>{
  e.preventDefault();
  const n={name:$('#nomName').value.trim(),era:$('#nomEra').value,why:$('#nomWhy').value.trim(),by:$('#nomBy').value.trim(),contact:$('#nomContact').value.trim()};
  const list=JSON.parse(localStorage.getItem('yafa_nominations')||'[]'); list.unshift(n);
  localStorage.setItem('yafa_nominations',JSON.stringify(list));
  renderNominations();
  const m=$('#nomMsg');
  m.textContent='شكراً يا '+n.by+'! وصل ترشيح «'+n.name+'». سنراجعه مع فريق التحرير وعائلة الشخصية ومجتمعها قبل النشر — والإضافة إلى هذه الصفحة شرف، لا تُمنح تلقائياً، وسنخبرك حين تُقبل.';
  m.className='form-msg ok';
  e.target.reset();
});

/* ---------- القائمة ---------- */
$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');
$$('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));

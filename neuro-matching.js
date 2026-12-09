import { CATEGORIES } from './neuro-matching-data.js?v=20261210-remove15-11';
import { fresh,restore,current,answer,complete,advance,optionsFor,shuffle,roundIds,selectQuestion,setOrderMode } from './neuro-matching-engine.js?v=20261210-remove15-11';

export function pathogenesisBlank(pair){
 const readings={肝:'간',肺:'폐',火:'화',風:'풍',熱:'열'},value=pair.term.slice(-1);
 return {clause:pair.term.slice(0,-1)+'(       )',answer:value,reading:readings[value]};
}
export function pathogenesisOptions(pair,previous=[]){
 const readings={肝:'간',肺:'폐',火:'화',風:'풍',熱:'열'},correct=pair.term.slice(-1);
 const pool=shuffle(Object.keys(readings).filter(letter=>letter!==correct));
 const letters=pool.slice(0,3);
 const previousLetters=previous.map(id=>CATEGORIES[0].pairs.find(p=>p.id===id)?.term.slice(-1));
 if(letters.every(letter=>previousLetters.includes(letter)))letters[2]=pool.find(letter=>!previousLetters.includes(letter))||letters[2];
 return shuffle([correct,...letters].map(letter=>({id:letter===correct?pair.id:CATEGORIES[0].pairs.find(p=>p.term.endsWith(letter)).id,term:letter+'('+readings[letter]+')'})));
}
const allPairs=CATEGORIES.flatMap(c=>c.pairs),byId=new Map(allPairs.map(p=>[p.id,p]));
const numbers=new Map(allPairs.map((p,i)=>[p.id,i+1]));

export async function createNeuroMatching(host,{uid,load,save}){
 const key='final-2026-neuro-choice-v1:'+uid;
 let state,timer,alive=true,graded=false,pair,choices=[],blank=null;
 let pending=null,chain=Promise.resolve(),saveFailed=false;
 try{state=JSON.parse(localStorage.getItem(key)||'null');}catch{}
 try{const cloud=await load();if(cloud&&(!state||Number(cloud.savedAt)>=Number(state.savedAt)))state=cloud;}catch{saveFailed=true;}
 state=restore(state);
 host.innerHTML=`<div class="sanghan-mode-nav"><button type="button" aria-pressed="true">암기표 객관식</button></div>
 <div class="summary-card"><div class="summary-title"><strong>신경정신과 · 암기표</strong><div class="summary-metrics"><span data-nm="stage"></span><span data-nm="progress"></span><span data-nm="attempts"></span></div></div><div class="track"><div class="track-fill" data-nm="bar"></div></div></div>
 <section class="content-card nm-content"><div class="study-head"><h2>암기표</h2></div>
 <div class="controls"><select data-nm="scope" aria-label="학습 범주"><option value="all">전체 범주</option>${CATEGORIES.map(c=>`<option value="${c.id}">${c.number}. ${c.title}</option>`).join('')}</select><select data-nm="order" aria-label="문제 출제 순서"><option value="ordered">순서대로</option><option value="random">무작위</option></select><button class="summary-action" type="button" data-nm="shuffle" title="진도는 유지하고 남은 문제 순서만 변경">⇄ 셔플</button><button class="summary-action" type="button" data-nm="options" title="같은 범주에서 오답 선지 구성과 순서를 다시 뽑기">↺ 선지 변경</button><button class="summary-action" type="button" data-nm="reset">새로고침</button></div>
 <div data-nm="quiz"><nav class="bj-number-strip" data-nm="numbers" aria-label="신경정신과 문제 번호 바로가기"></nav>
 <div class="question-head"><span class="question-count" data-nm="count"></span><div class="question-navigation"><button type="button" data-nm="prior">← 이전</button><button type="button" data-nm="forward">다음 →</button></div></div>
 <h3 class="question-number" data-nm="number"></h3><div class="question-meta" data-nm="category"></div>
 <h3 class="nm-question" data-nm="question"></h3><div class="nm-definition" data-nm="definition"></div>
 <div class="nm-choices" data-nm="choices"></div>
 <div class="answer-actions"><button type="button" data-nm="reveal">정답 보기</button><button class="primary" type="button" data-nm="next" hidden>다음 문제 →</button></div>
 <div class="answer-feedback" data-nm="feedback" aria-live="polite" hidden><h3 data-nm="verdict"></h3><div class="translation" data-nm="explanation"></div></div>
 </div><div class="nm-footer"><span data-nm="transition" role="status" aria-live="polite"></span><span data-nm="save" class="question-count"></span></div></section>`;
 const $=name=>host.querySelector(`[data-nm="${name}"]`);
 function saveLabel(){if(alive)$('save').textContent=saveFailed?'동기화 대기':'';}
 async function flush(){
  clearTimeout(timer);if(!pending)return chain;
  const snapshot=pending;pending=null;
  chain=chain.catch(()=>{}).then(()=>save(snapshot)).then(()=>{saveFailed=false;saveLabel();}).catch(()=>{if(!pending)pending=snapshot;saveFailed=true;saveLabel();});
  return chain;
 }
 function persist(){
  state.savedAt=Date.now();try{localStorage.setItem(key,JSON.stringify(state));}catch{}
  pending=structuredClone(state);clearTimeout(timer);timer=setTimeout(flush,600);
 }
 function controls(){
  const ids=roundIds(state),done=Object.keys(state.results).length;
  $('scope').value=state.scope;$('order').value=state.orderMode;
  $('stage').textContent=state.set+'세트'+(state.phase==='retry'?' · 오답 '+state.round+'회차':'');
  $('progress').textContent='완료 '+done+' / '+ids.length+'문항';
  $('attempts').textContent='누적 '+state.attempts+'회';
  $('bar').style.width=(done/ids.length*100)+'%';
  $('count').textContent=(ids.indexOf(pair.id)+1)+' / '+ids.length;
  $('number').textContent=numbers.get(pair.id)+'번';
  $('category').textContent=current(state).category.number+'. '+current(state).category.title;
  $('options').disabled=graded;saveLabel();
 }
 function renderNumbers(){
  const strip=$('numbers');strip.replaceChildren();
  const active=new Set(roundIds(state));
  const visible=allPairs.filter(p=>state.scope==='all'||CATEGORIES.find(c=>c.id===state.scope).pairs.some(x=>x.id===p.id));
  for(const p of visible){
   const button=document.createElement('button');button.type='button';
   const done=Object.hasOwn(state.results,p.id),selected=p.id===pair.id;
   button.className='bj-number'+(done?(state.results[p.id]?' is-correct':' is-wrong'):'')+(selected?' is-current':'');
   button.textContent=String(numbers.get(p.id));button.disabled=!active.has(p.id);
   button.title=numbers.get(p.id)+'번 · '+(done?(state.results[p.id]?'정답':'오답'):active.has(p.id)?'미풀이':'이번 복습에서 제외');
   button.setAttribute('aria-label',button.title);if(selected)button.setAttribute('aria-current','step');
   button.onclick=()=>open(p.id);strip.append(button);
  }
  const selected=strip.querySelector('[aria-current="step"]');
  if(selected)strip.scrollTo({left:Math.max(0,selected.offsetLeft-(strip.clientWidth-selected.offsetWidth)/2),behavior:'instant'});
 }
 function getChoices(){
  const cached=state.optionOrders[pair.id];
  if(graded&&Array.isArray(cached)&&cached.length===(blank?4:Math.min(4,current(state).category.pairs.length))&&new Set(cached).size===cached.length&&cached.includes(pair.id)&&cached.every(id=>current(state).category.pairs.some(p=>p.id===id))){
   const options=cached.map(id=>{const p=byId.get(id),b=blank?pathogenesisBlank(p):null;return {id,term:b?b.answer+'('+b.reading+')':p.term};});
   if(new Set(options.map(p=>p.term)).size===options.length)return options;
  }
  const options=blank?pathogenesisOptions(pair,cached||[]):optionsFor(pair,current(state).category,cached||[]);
  state.optionOrders[pair.id]=options.map(p=>p.id);return options;
 }
 function showResult(){
  const correct=state.results[pair.id],choice=state.selectedChoices[pair.id];
  [...$('choices').children].forEach((button,i)=>{
   button.disabled=true;
   if(choices[i].id===pair.id)button.classList.add('nm-correct');
   else if(choices[i].id===choice)button.classList.add('nm-wrong');
  });
  $('reveal').hidden=true;$('next').hidden=false;$('feedback').hidden=false;
  $('verdict').className=correct?'feedback-good':'feedback-bad';
  $('verdict').textContent=correct?'O · 정답':'X · 정답: '+(blank?blank.answer+'('+blank.reading+')':pair.term);
  $('explanation').textContent=pair.term+' · '+pair.definition+(pair.note?'\n'+pair.note:'')+(current(state).category.note?'\n'+current(state).category.note:'');
  $('explanation').style.whiteSpace='pre-line';
 }
 function render(id){
  $('quiz').style.paddingBottom='';
  let transition='';
  if(id)selectQuestion(state,id);
  const group=current(state);
  let target=group.pairs.find(p=>p.id===state.position)||group.pairs.find(p=>!Object.hasOwn(state.results,p.id));
  if(!target){
   const result=advance(state);transition=result==='reset'?'모두 정답 · 새 세트':result==='retry'?'틀린 문항 다시 학습':'';
   target=current(state).pairs.find(p=>!Object.hasOwn(state.results,p.id));
  }
  pair=target;selectQuestion(state,pair.id);graded=Object.hasOwn(state.results,pair.id);
  blank=current(state).category.id==='pathogenesis'?pathogenesisBlank(pair):null;choices=getChoices();
  controls();renderNumbers();
  $('question').textContent=blank?'빈칸에 들어갈 글자는?':'다음 설명에 해당하는 것은?';
  $('definition').textContent=blank?blank.clause:pair.definition;$('definition').className=blank?'passage':'nm-definition';$('definition').lang=blank?'zh-Hant':'ko';
  $('choices').replaceChildren();$('feedback').hidden=true;$('next').hidden=true;$('reveal').hidden=false;$('transition').textContent=transition;
  choices.forEach((p,i)=>{
   const button=document.createElement('button');button.type='button';button.className='nm-choice';
   const number=document.createElement('span');number.className='nm-choice-number';number.textContent=String(i+1);
   const label=document.createElement('span');label.textContent=p.term;button.append(number,label);button.onclick=()=>grade(p.id);$('choices').append(button);
  });
  if(graded)showResult();persist();
 }
 function grade(choice){
  if(graded)return;const correct=answer(state,pair.id,choice);if(correct===null)return;
  graded=true;persist();controls();renderNumbers();showResult();$('transition').textContent='';
  $('next').focus({preventScroll:true});
  const answered=pair.id;
  requestAnimationFrame(()=>{
   if(!alive||!graded||pair.id!==answered||host.closest('[hidden]'))return;
   const viewport=window.visualViewport,height=viewport?.height||window.innerHeight;
   $('quiz').style.paddingBottom=Math.ceil(height*.4)+'px';
   const rect=$('next').getBoundingClientRect();
   window.scrollBy({top:rect.top+rect.height/2-(viewport?.offsetTop||0)-height*.6,behavior:motion()});
  });
 }
 function motion(){return matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth';}
 function focusQuestion(){if($('quiz').getBoundingClientRect().top<0)$('quiz').scrollIntoView({block:'start',behavior:motion()});}
 function open(id){render(id);focusQuestion();}
 function next(){
  const ids=roundIds(state),index=ids.indexOf(pair.id);
  if(state.orderMode==='ordered'&&ids.some(id=>!Object.hasOwn(state.results,id))){open(ids[(index+1)%ids.length]);return;}
  let nextId=null;
  for(let step=1;step<=ids.length;step++){const id=ids[(index+step)%ids.length];if(!Object.hasOwn(state.results,id)){nextId=id;break;}}
  if(nextId)open(nextId);
  else{state.position=null;render();focusQuestion();}
 }
 $('prior').onclick=()=>{const ids=roundIds(state);open(ids[(ids.indexOf(pair.id)-1+ids.length)%ids.length]);};
 $('forward').onclick=next;$('next').onclick=next;
 $('reveal').onclick=()=>grade(choices.find(p=>p.id!==pair.id).id);
 $('scope').onchange=()=>{state=fresh($('scope').value,1,state.orderMode);render();};
 $('order').onchange=()=>{setOrderMode(state,$('order').value);render();};
 $('shuffle').onclick=()=>{setOrderMode(state,'random');render();};
 $('options').onclick=()=>{if(!graded)render();};
 $('reset').onclick=()=>{const attempts=state.attempts,misses=state.misses;state=fresh(state.scope,1,state.orderMode);state.attempts=attempts;state.misses=misses;render();};
 const onKey=event=>{
  if(!alive||host.closest('[hidden]')||event.repeat||event.isComposing||event.defaultPrevented||event.target.closest?.('input,textarea,select,button,a'))return;
  if(!graded&&/^[1-4]$/.test(event.key)&&choices[Number(event.key)-1]){event.preventDefault();grade(choices[Number(event.key)-1].id);}
  else if(graded&&event.key==='Enter'){event.preventDefault();next();}
 };
 const onOnline=()=>{if(pending)void flush();},onVisibility=()=>{if(document.visibilityState==='hidden')void flush();};
 window.addEventListener('online',onOnline);document.addEventListener('visibilitychange',onVisibility);document.addEventListener('keydown',onKey);
 render();
 return {flush,destroy(){alive=false;clearTimeout(timer);window.removeEventListener('online',onOnline);document.removeEventListener('visibilitychange',onVisibility);document.removeEventListener('keydown',onKey);host.replaceChildren();}};
}

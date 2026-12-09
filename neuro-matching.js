import { CATEGORIES } from './neuro-matching-data.js';
import { fresh,restore,current,answer,complete,advance,optionsFor } from './neuro-matching-engine.js';

export function pathogenesisBlank(pair){
 const readings={肝:'간',肺:'폐',火:'화',風:'풍',熱:'열'};
 const answer=pair.term.slice(-1);
 return {clause:pair.term.slice(0,-1)+'(       )',answer,reading:readings[answer],accepts:value=>[answer,readings[answer]].includes(String(value).normalize('NFKC').replace(/\s/g,''))};
}

export async function createNeuroMatching(host,{uid,load,save}){
 const key='final-2026-neuro-choice-v1:'+uid;
 let state,timer,alive=true,graded=false,pair,choices=[],blank=null;
 let pending=null,chain=Promise.resolve(),saveFailed=false;
 try{state=JSON.parse(localStorage.getItem(key)||'null');}catch{}
 try{const cloud=await load();if(cloud&&(!state||Number(cloud.savedAt)>=Number(state.savedAt)))state=cloud;}catch{saveFailed=true;}
 state=restore(state);
 host.innerHTML=`<div class="sanghan-mode-nav"><button type="button" aria-pressed="true">암기표 객관식</button></div>
 <section class="content-card nm-content"><div class="study-head"><h2>신경정신과학</h2><span class="question-count" data-nm="stage"></span></div>
 <div class="controls"><select data-nm="scope" aria-label="학습 범주"><option value="all">전체 무작위</option>${CATEGORIES.map(c=>`<option value="${c.id}">${c.title}</option>`).join('')}</select><button type="button" data-nm="shuffle">셔플</button><button type="button" data-nm="reset">새로고침</button></div>
 <div class="question-head"><h3 data-nm="title"></h3><span class="question-count" data-nm="count"></span></div>
 <h3 class="nm-question" data-nm="question">다음 설명에 해당하는 것은?</h3><div class="nm-definition" data-nm="definition"></div>
 <div class="nm-choices" data-nm="choices"></div>
 <form data-nm="blank-form" hidden><label class="field-label" for="neuro-blank-answer">빈칸 정답</label><div class="controls"><input id="neuro-blank-answer" data-nm="blank-answer" class="quiz-answer" aria-label="빈칸 정답" placeholder="한글 또는 한자" autocomplete="off" spellcheck="false" style="font:inherit;font-size:16px;min-width:0;width:160px;padding:10px 12px;border:1px solid #cbd9e9;border-radius:9px"><button class="primary" data-nm="blank-grade" type="submit">채점하기</button></div></form>
 <div class="nm-feedback" data-nm="feedback" role="status" aria-live="polite" hidden></div>
 <div class="answer-actions"><button class="primary" type="button" data-nm="next" hidden>다음 문제 →</button></div>
 <div class="nm-footer"><span data-nm="transition" role="status" aria-live="polite"></span><span data-nm="save" class="question-count"></span></div></section>`;
 const $=name=>host.querySelector(`[data-nm="${name}"]`);
 function saveLabel(){ $('save').textContent=saveFailed?'동기화 대기':''; }
 async function flush(){
  clearTimeout(timer);
  if(!pending)return chain;
  const snapshot=pending;pending=null;
  chain=chain.catch(()=>{}).then(()=>save(snapshot)).then(()=>{saveFailed=false;if(alive)saveLabel();}).catch(()=>{if(!pending)pending=snapshot;saveFailed=true;if(alive)saveLabel();});
  return chain;
 }
 function persist(){
  state.savedAt=Date.now();
  try{localStorage.setItem(key,JSON.stringify(state));}catch{}
  pending=structuredClone(state);clearTimeout(timer);timer=setTimeout(flush,600);
 }
 function controls(){
  const group=current(state);
  $('scope').value=state.scope;
  $('stage').textContent=state.set+'세트 · '+(state.phase==='retry'?'오답 재학습 '+state.round+'회차':'전체 학습');
  $('title').textContent=group.category.title;
  $('count').textContent=(state.index+1)+' / '+state.queue.length+'범주 · '+state.matched.length+' / '+group.pairs.length;
  saveLabel();
 }
 function render(){
  let transition='';
  if(complete(state)){
   const result=advance(state);persist();
   transition=result==='reset'?'모두 정답 · 새 세트':result==='retry'?'틀린 항목 다시 학습':'';
  }
  graded=false;
  const group=current(state);
  pair=group.pairs.find(p=>!state.matched.includes(p.id));
  blank=group.category.id==='pathogenesis'?pathogenesisBlank(pair):null;
  choices=blank?[]:optionsFor(pair,group.category);
  controls();$('question').textContent=blank?'빈칸에 들어갈 글자는?':'다음 설명에 해당하는 것은?';
  $('definition').textContent=blank?blank.clause:pair.definition;
  $('definition').lang=blank?'zh-Hant':'ko';
  $('choices').hidden=!!blank;$('blank-form').hidden=!blank;
  $('blank-answer').value='';$('blank-answer').disabled=false;$('blank-grade').disabled=false;
  $('choices').replaceChildren();
  $('feedback').hidden=true;$('feedback').textContent='';$('next').hidden=true;
  $('transition').textContent=transition;
  choices.forEach((p,i)=>{
   const button=document.createElement('button');button.type='button';button.className='nm-choice';
   const number=document.createElement('span');number.className='nm-choice-number';number.textContent=String(i+1);
   const label=document.createElement('span');label.textContent=p.term;
   button.append(number,label);button.onclick=()=>grade(p.id);$('choices').append(button);
  });
 }
 function grade(choice){
  if(graded)return;
  const correct=answer(state,pair.id,choice);if(correct===null)return;
  graded=true;persist();controls();
  [...$('choices').children].forEach((b,i)=>{
   b.disabled=true;
   if(choices[i].id===pair.id)b.classList.add('nm-correct');
   else if(choices[i].id===choice)b.classList.add('nm-wrong');
  });
  $('transition').textContent='';
  const feedback=$('feedback');feedback.hidden=false;feedback.className='nm-feedback '+(correct?'nm-correct':'nm-wrong');
  feedback.textContent=blank?(correct?'O · 정답: ':'X · 정답: ')+blank.answer+'('+blank.reading+') · '+pair.definition:(correct?'O · 정답':'X · 정답: '+pair.term);
  if(blank){$('blank-answer').disabled=true;$('blank-grade').disabled=true;}
  $('next').hidden=false;$('next').focus({preventScroll:true});
  $('next').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 function next(){
  if(!graded)return;
  render();
  const question=host.querySelector('.question-head');
  if(question.getBoundingClientRect().top<0)question.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 $('scope').onchange=()=>{state=fresh($('scope').value);persist();render();};
 $('shuffle').onclick=()=>{if(graded){next();return;}render();};
 $('reset').onclick=()=>{state=fresh(state.scope);persist();render();};
 $('next').onclick=next;
 $('blank-form').onsubmit=event=>{
  event.preventDefault();if(!blank||graded)return;
  const value=$('blank-answer').value;
  if(!value.trim()){$('blank-answer').focus();return;}
  const choice=blank.accepts(value)?pair.id:CATEGORIES[0].pairs.find(p=>p.id!==pair.id).id;
  grade(choice);
 };
 const onKey=event=>{
  if(!alive||host.closest('[hidden]')||event.repeat||event.isComposing||event.defaultPrevented||event.target.closest?.('input,textarea,select,button,a'))return;
  if(!graded&&!blank&&/^[1-4]$/.test(event.key)){event.preventDefault();grade(choices[Number(event.key)-1].id);}
  else if(graded&&event.key==='Enter'){event.preventDefault();next();}
 };
 const onOnline=()=>{if(pending)void flush();};
 const onVisibility=()=>{if(document.visibilityState==='hidden')void flush();};
 window.addEventListener('online',onOnline);document.addEventListener('visibilitychange',onVisibility);document.addEventListener('keydown',onKey);
 render();
 return {flush,destroy(){alive=false;clearTimeout(timer);window.removeEventListener('online',onOnline);document.removeEventListener('visibilitychange',onVisibility);document.removeEventListener('keydown',onKey);host.replaceChildren();}};
}

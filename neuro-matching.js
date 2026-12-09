import { CATEGORIES } from './neuro-matching-data.js';
import { fresh,restore,current,match,complete,advance,shuffle } from './neuro-matching-engine.js';

export async function createNeuroMatching(host,{uid,load,save}){
 const key='final-2026-neuro-matching-v1:'+uid;
 let state,timer,advanceTimer,alive=true,locked=false,batch=[],selected={left:null,right:null};
 let pending=null,chain=Promise.resolve(),saveFailed=false;
 try{state=JSON.parse(localStorage.getItem(key)||'null');}catch{}
 try{const cloud=await load();if(cloud&&(!state||Number(cloud.savedAt)>=Number(state.savedAt)))state=cloud;}catch{saveFailed=true;}
 state=restore(state);
 host.innerHTML=`<div class="sanghan-mode-nav"><button type="button" aria-pressed="true">암기표 매칭</button></div>
 <section class="content-card nm-content"><div class="study-head"><h2>신경정신과학</h2><span class="question-count" data-nm="stage"></span></div>
 <div class="controls"><select data-nm="scope" aria-label="학습 범주"><option value="all">전체 무작위</option>${CATEGORIES.map(c=>`<option value="${c.id}">${c.title}</option>`).join('')}</select><button type="button" data-nm="shuffle">셔플</button><button type="button" data-nm="reset">새로고침</button></div>
 <div class="question-head"><h3 data-nm="title"></h3><span class="question-count" data-nm="count"></span></div>
 <div class="nm-board"><div class="nm-column"><div class="nm-label">용어</div><div data-nm="left" class="nm-items"></div></div><div class="nm-column"><div class="nm-label">정의 · 사례</div><div data-nm="right" class="nm-items"></div></div></div>
 <div class="nm-footer"><span data-nm="status" role="status" aria-live="polite"></span><span data-nm="save" class="question-count"></span></div></section>`;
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
 function renderCards(){
  const pairs=current(state).pairs;
  const batchSize=matchMedia('(max-width:590px)').matches?3:5;
  batch=shuffle(pairs.filter(p=>!state.matched.includes(p.id))).slice(0,batchSize);
  if(!batch.length)batch=pairs.slice(-5);
  for(const side of ['left','right']){
   $(side).replaceChildren();
   for(const p of shuffle(batch)){
    const b=document.createElement('button');b.type='button';b.className='nm-item';b.dataset.id=p.id;
    b.textContent=side==='left'?p.term:p.definition;
    b.setAttribute('aria-pressed','false');
    if(state.matched.includes(p.id)){b.disabled=true;b.classList.add('nm-correct');b.setAttribute('aria-label','정답 · '+b.textContent);}
    b.onclick=()=>choose(side,b);
    $(side).append(b);
   }
  }
 }
 function cancel(){clearTimeout(advanceTimer);locked=false;selected={left:null,right:null};}
 function render(){cancel();controls();renderCards();$('status').textContent='';if(complete(state))scheduleAdvance();}
 function scheduleAdvance(){
  locked=true;
  advanceTimer=setTimeout(()=>{
   if(!alive)return;
   const result=advance(state);persist();render();
   $('status').textContent=result==='reset'?'모두 정답 · 새 세트':result==='retry'?'틀린 항목 다시 학습':'';
   const top=host.getBoundingClientRect().top;
   if(top<0)host.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  },900);
 }
 function choose(side,button){
  if(locked||button.disabled)return;
  const old=selected[side];
  if(old){old.classList.remove('nm-selected');old.setAttribute('aria-pressed','false');}
  if(old===button){selected[side]=null;return;}
  selected[side]=button;button.classList.add('nm-selected');button.setAttribute('aria-pressed','true');
  const {left,right}=selected;if(!left||!right)return;
  const correct=match(state,left.dataset.id,right.dataset.id);if(correct===null)return;
  persist();controls();
  for(const b of [left,right]){b.classList.remove('nm-selected');b.setAttribute('aria-pressed','false');b.classList.add(correct?'nm-correct':'nm-wrong');if(correct){b.disabled=true;b.setAttribute('aria-label','정답 · '+b.textContent);}}
  selected={left:null,right:null};
  $('status').textContent=correct?'✓ 정답':'× 다시 선택';
  if(correct){
   if(complete(state))scheduleAdvance();
   else if(batch.every(p=>state.matched.includes(p.id))){locked=true;advanceTimer=setTimeout(()=>{if(alive)render();},900);}
  }
  else{
   locked=true;
   advanceTimer=setTimeout(()=>{for(const b of [left,right])b.classList.remove('nm-wrong');locked=false;},650);
  }
 }
 $('scope').onchange=()=>{state=fresh($('scope').value);persist();render();};
 $('shuffle').onclick=()=>{render();persist();};
 $('reset').onclick=()=>{state=fresh(state.scope);persist();render();};
 const onOnline=()=>{if(pending)void flush();};
 const onVisibility=()=>{if(document.visibilityState==='hidden')void flush();};
 window.addEventListener('online',onOnline);document.addEventListener('visibilitychange',onVisibility);
 render();
 return {flush,destroy(){alive=false;cancel();clearTimeout(timer);window.removeEventListener('online',onOnline);document.removeEventListener('visibilitychange',onVisibility);host.replaceChildren();}};
}

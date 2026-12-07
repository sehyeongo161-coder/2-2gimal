import {PAST_QUESTIONS as QUESTIONS} from './sanghan-past-data.js?v=20261207-3';
import {HANJA_READINGS,ALT_READINGS,DUEUM_PAIRS} from './final-hanja-readings.js';

const EXTRA={'桔':'길','梗':'경','巴':'파','豆':'두','貝':'패','母':'모','悸':'계','粟':'속','燒':'소','筋':'근','渴':'갈','欲':'욕','飮':'음','沈':'침','緊':'긴','按':'안','硬':'경'};
const norm=s=>String(s??'').normalize('NFKC').replace(/[\s,，、·.。;；/()（）]/g,'');
const readings=c=>[c,EXTRA[c]||HANJA_READINGS[c],...(ALT_READINGS[c]||[])].filter(Boolean);
function sameChar(a,b){return a===b||readings(a).some(x=>readings(b).some(y=>x===y||DUEUM_PAIRS.some(([l,r])=>(x===l&&y===r)||(x===r&&y===l))));}
export function answerMatches(input,answer){const a=[...norm(input)],b=[...norm(answer)];return a.length===b.length&&a.every((c,i)=>sameChar(c,b[i]));}
function permutations(xs){return xs.length<2?[xs]:xs.flatMap((x,i)=>permutations(xs.filter((_,j)=>j!==i)).map(rest=>[x,...rest]));}
export function gradeAnswer(q,value){
 if(q.reviewOnly)return null;
 if(q.kind==='ox')return typeof value==='boolean'&&value===q.answers[0];
 if(q.kind==='text')return permutations(q.answers).some(a=>answerMatches(value,a.join('')));
 if(q.kind==='choice'){const got=[...new Set(Array.isArray(value)?value:[])].sort((a,b)=>a-b);return got.length===q.answers.length&&got.every((v,i)=>v===[...q.answers].sort((a,b)=>a-b)[i]);}
 return null;
}
export function mergeRecords(...payloads){
 const out={},ids=new Set(QUESTIONS.map(q=>q.id));
 for(const p of payloads)for(const [id,r] of Object.entries(p?.records||{})){
  if(!ids.has(id)||!r||!Number.isFinite(r.at)||![true,false,null].includes(r.correct))continue;
  if(!out[id]||r.at>out[id].at)out[id]={correct:r.correct,at:r.at};
 }
 return out;
}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const circ=n=>'①②③④⑤⑥⑦⑧⑨'[n-1]||n;
function displayPrompt(q){if(q.kind!=='choice'||!q.multiple||q.prompt.includes('모두'))return q.prompt;return q.prompt.replace(/(옳지 않은|옳은|틀린|맞는|관련 없는|아닌) 것은\?$/, '$1 것을 모두 고르시오.');}
function scrollNextIntoView(button,container){const viewport=window.visualViewport;const height=viewport?.height||window.innerHeight;container.style.paddingBottom=Math.ceil(height*.4)+'px';const rect=button.getBoundingClientRect();window.scrollBy({top:rect.top+rect.height/2-(viewport?.offsetTop||0)-height*.6,behavior:'smooth'});}
const style=`:host{display:block;font-family:Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#1e293b}*{box-sizing:border-box}[hidden]{display:none!important}button,select,input{font:inherit}button,select{border:1px solid #cbd5e1;border-radius:9px;background:white;color:inherit;padding:9px 12px;cursor:pointer}button:hover{border-color:#2563eb}button:focus-visible,select:focus-visible,input:focus-visible{outline:3px solid #93c5fd;outline-offset:2px}button[aria-pressed=true],.primary{background:#2563eb;color:white;border-color:#2563eb}button:disabled{cursor:default;opacity:.7}.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.filters{margin:14px 0}.filters select{max-width:100%;min-width:0}.topic{flex:1;max-width:320px}.muted{font-size:13px;color:#64748b}.count{margin:12px 0}.nav{display:flex;gap:5px;flex-wrap:wrap;margin:12px 0}.nav button{font-size:12px;padding:5px 8px;min-width:30px}.nav .good{background:#dcfce7;color:#166534}.nav .bad{background:#fee2e2;color:#b91c1c}.nav .seen{background:#e2e8f0}.nav .current{outline:2px solid #2563eb;outline-offset:1px}.card{border:1px solid #dbe3ef;border-radius:12px;padding:20px;margin-top:14px;background:#fff}.source{font-size:13px;color:#2563eb;font-weight:700}.prompt{font-size:18px;line-height:1.7;font-weight:650;white-space:pre-wrap;margin:12px 0 18px}.body{white-space:pre-wrap;line-height:1.8}.choices{display:grid;gap:8px}.choice{display:block;text-align:left;width:100%;line-height:1.65;padding:12px}.choice.selected{border-color:#2563eb;background:#eff6ff;color:#1e40af}.choice.answer{border-color:#22c55e;background:#f0fdf4;color:#166534}.choice.missed{border-color:#ef4444;background:#fff1f2;color:#991b1b}.choice:disabled{opacity:1;-webkit-text-fill-color:currentColor}.correction{color:#dc2626;font-size:14px;margin-top:6px}.explanation{border-top:1px solid #e2e8f0;margin-top:18px;padding-top:16px;line-height:1.8}.explanation p{margin:6px 0;white-space:pre-wrap}.result{font-size:20px;font-weight:750;color:#2563eb}.result.bad{color:#dc2626}.actions{margin-top:18px}.answer-input{width:100%;border:1px solid #cbd5e1;border-radius:9px;padding:12px;font-size:16px}.entry{border-bottom:1px solid #e2e8f0;padding:12px 0;line-height:1.6}.entry summary{cursor:pointer}.entry .prompt{font-size:16px}.set-actions{display:flex;gap:8px;align-items:center}.set-actions button{min-height:40px;padding:7px 10px;border:1px solid #cbdcf4;border-radius:8px;font-size:14px;font-weight:700;color:#4b73a6;white-space:nowrap}.filters{gap:8px}.filters select{height:40px;padding:0 10px;border-radius:9px;font-size:15px}@media(max-width:600px){.card{padding:15px}.prompt{font-size:17px}.filters select{font-size:13px;padding:8px}.topic{max-width:100%}.nav{gap:4px}.choice{padding:10px}}`;

export async function mountPastPapers(host,adapter){
 const root=host.shadowRoot||host.attachShadow({mode:'open'}),key='final-2026:sanghan-past:v1:'+adapter.uid;
 let records={},sessions={},disposed=false,timer=null,dirty=false,chain=Promise.resolve(),year='',topic='',kind='',scope='',view='quiz',index=0,order=[...QUESTIONS],orderMode='source';
 const localRead=()=>{try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;}};
 const payload=()=>({records});
 const localWrite=()=>{try{localStorage.setItem(key,JSON.stringify(payload()));}catch{}};
 records=mergeRecords(localRead());
 root.innerHTML=`<style>${style}</style><p class="muted">족보를 불러오는 중…</p>`;
 try{const remote=await adapter.load();if(disposed)return;records=mergeRecords({records},remote);localWrite();dirty=Object.keys(records).length>0;}catch{}
 function filtered(){return order.filter(q=>(!year||q.years.includes(year))&&(!topic||q.topicId===topic)&&(!kind||(kind==='review'?q.reviewOnly:!q.reviewOnly&&q.kind===kind))&&(!scope||(scope==='wrong'?records[q.id]?.correct===false:!records[q.id])));}
 function save(){dirty=true;localWrite();clearTimeout(timer);timer=setTimeout(()=>void flush(),650);}
 async function flush(){clearTimeout(timer);chain=chain.catch(()=>{}).then(async()=>{if(disposed||!dirty)return;const snapshot=JSON.parse(JSON.stringify(payload()));dirty=false;try{const remote=await adapter.load();if(disposed)return;records=mergeRecords(remote,snapshot,{records});localWrite();await adapter.save({records:mergeRecords(remote,snapshot)});}catch{dirty=true;}});return chain;}
 function record(q,correct){records[q.id]={correct,at:Date.now()};save();}
 function session(q){return sessions[q.id]||(sessions[q.id]={selected:[],text:'',revealed:false,correct:null});}
 function explanation(q,s){
  const answer=q.kind==='choice'?q.answers.map(i=>circ(q.choices[i].number)).join(', '):q.kind==='ox'?(q.answers[0]?'O':'X'):q.answers.join(' · ');
  return `<div class="explanation"><div class="result ${s.correct===false?'bad':''}">${s.correct===null?'':s.correct?'O':'X'}</div>${answer?`<p><b>${q.reviewOnly?'참고 답안':'정답'} ${esc(answer)}</b></p>`:''}${q.reviewOnly?'<p class="muted">복기가 불완전하여 자동 채점하지 않습니다. 선택한 답과 해설을 비교해 주세요.</p>':''}${q.choices.filter(c=>c.correction).map(c=>`<p class="correction">${circ(c.number)} → ${esc(c.correction)}</p>`).join('')}${q.explanation.map(p=>`<p>${esc(p)}</p>`).join('')}</div>`;
 }
 function question(q,list=false){const s=session(q);return `<div class="source">${esc(q.source)}${q.reviewOnly?' · 복기 일부':''}</div><div class="muted">${esc(q.topic)}</div><div class="prompt">${esc(displayPrompt(q))}</div>${q.body.map(p=>`<p class="body">${esc(p)}</p>`).join('')}<div class="choices">${q.choices.map((c,i)=>`<button class="choice ${!list&&s.selected.includes(i)?'selected':''} ${!list&&s.revealed&&!q.reviewOnly&&q.answers.includes(i)?'answer':''} ${!list&&s.revealed&&!q.reviewOnly&&s.selected.includes(i)&&!q.answers.includes(i)?'missed':''}" data-choice="${i}" ${list||s.revealed?'disabled':''} aria-pressed="${!list&&s.selected.includes(i)}">${circ(c.number)} ${esc(c.text)}</button>`).join('')}</div>${!list&&!q.reviewOnly&&q.kind==='text'?`<input class="answer-input" data-answer aria-label="답 입력" placeholder="답 입력" value="${esc(s.text)}" ${s.revealed?'disabled':''} autocomplete="off">`:''}${!list&&!q.reviewOnly&&q.kind==='ox'?`<div class="row">${[true,false].map(v=>`<button data-ox="${v}" ${s.revealed?'disabled':''}>${v?'O':'X'}</button>`).join('')}</div>`:''}${!list?`<div class="row actions">${!s.revealed?`${q.reviewOnly&&q.kind==='choice'?'<button class="primary" data-grade>답안 확인</button>':!q.reviewOnly&&(q.kind==='text'||q.multiple)?'<button class="primary" data-grade>채점하기</button>':''}<button data-reveal>정답보기</button>`:'<button data-retry>다시 풀기</button>'}</div>${s.revealed?explanation(q,s):''}`:''}`;}
 function render(){
  if(disposed)return;const qs=filtered();index=Math.max(0,Math.min(index,qs.length-1));const q=qs[index];
  const topics=[...new Map(QUESTIONS.map(x=>[x.topicId,x.topic])).entries()];
  const options=(items,value)=>items.map(([v,t])=>`<option value="${esc(v)}" ${v===value?'selected':''}>${esc(t)}</option>`).join('');
  const done=qs.filter(x=>sessions[x.id]?.revealed).length,graded=qs.filter(x=>sessions[x.id]?.revealed&&typeof sessions[x.id].correct==='boolean'),correct=graded.filter(x=>sessions[x.id].correct).length;
  root.innerHTML=`<style>${style}</style><div class="row"><button data-view="quiz" aria-pressed="${view==='quiz'}">퀴즈</button><button data-view="list" aria-pressed="${view==='list'}">목록</button></div><div class="row filters"><select data-filter="year" aria-label="학번">${options([['','전체 학번'],['18','18학번'],['21','21학번'],['22','22학번']],year)}</select><select class="topic" data-filter="topic" aria-label="주제">${options([['','전체 주제'],...topics],topic)}</select><select data-filter="kind" aria-label="문제 유형">${options([['','전체 유형'],['choice','객관식'],['text','주관식'],['ox','OX'],['review','복기 일부']],kind)}</select><select data-filter="scope" aria-label="복습 범위">${options([['','전체'],['wrong','오답'],['new','미풀이']],scope)}</select><select data-order aria-label="문제 순서">${options([['source','순서대로'],['random','무작위']],orderMode)}</select><div class="set-actions"><button data-refresh type="button" title="현재 세트를 처음부터 다시 풀기">↻ 새로고침</button><button data-shuffle type="button" title="풀이 진도를 유지하고 문제 순서 변경">⇄ 셔플</button></div></div><div class="muted count">${qs.length}문항 · 확인 ${done}/${qs.length}${graded.length?' · 정답 '+correct+'/'+graded.length:''}</div>${!q?'<p>해당하는 문제가 없습니다.</p>':view==='list'?qs.map((x,i)=>`<details class="entry"><summary>${esc(x.source)} · ${esc(x.topic)}</summary>${question(x,true)}<button data-open="${i}">풀기</button></details>`).join(''):`<div class="nav" aria-label="문항 선택">${qs.map((x,i)=>`<button data-index="${i}" class="${sessions[x.id]?.revealed?(sessions[x.id].correct===true?'good':sessions[x.id].correct===false?'bad':'seen'):''} ${i===index?'current':''}" aria-label="${esc(x.source)}" ${i===index?'aria-current="true"':''}>${i+1}</button>`).join('')}</div><div class="card">${question(q)}<div class="row actions"><button data-prev ${index===0?'disabled':''}>이전</button><span class="muted">${index+1} / ${qs.length}</span><button data-next ${index===qs.length-1?'disabled':''}>다음</button></div></div>`}`;
  root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{view=b.dataset.view;render();});
  root.querySelectorAll('[data-filter]').forEach(b=>b.onchange=()=>{({year:v=>year=v,topic:v=>topic=v,kind:v=>kind=v,scope:v=>scope=v}[b.dataset.filter])(b.value);index=0;render();});
  const shuffleSet=()=>{const current=filtered()[index]?.id;orderMode='random';for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}index=Math.max(0,filtered().findIndex(x=>x.id===current));render();};
  root.querySelector('[data-refresh]').onclick=()=>{sessions={};index=0;view='quiz';render();};
  root.querySelector('[data-shuffle]').onclick=shuffleSet;
  root.querySelector('[data-order]').onchange=e=>{if(e.target.value==='random'){shuffleSet();return;}const current=filtered()[index]?.id;orderMode='source';order=[...QUESTIONS];index=Math.max(0,filtered().findIndex(x=>x.id===current));render();};
  root.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{index=Number(b.dataset.open);view='quiz';render();});
  root.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>{index=Number(b.dataset.index);render();});
  if(!q||view!=='quiz')return;const s=session(q);
  const reveal=(value,grade)=>{s.correct=grade?gradeAnswer(q,value):null;s.revealed=true;record(q,s.correct);render();requestAnimationFrame(()=>{if(disposed||view!=='quiz'||filtered()[index]?.id!==q.id)return;const next=root.querySelector('[data-next]');const card=root.querySelector('.card');if(next&&!next.disabled&&card)scrollNextIntoView(next,card);else if(card)card.querySelector('.explanation')?.scrollIntoView({behavior:'smooth',block:'nearest'});});};
  root.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(s.revealed)return;const i=Number(b.dataset.choice);s.selected=(q.multiple||q.reviewOnly)?(s.selected.includes(i)?s.selected.filter(x=>x!==i):[...s.selected,i]):[i];if(q.multiple||q.reviewOnly)render();else reveal(s.selected,true);});
  root.querySelectorAll('[data-ox]').forEach(b=>b.onclick=()=>reveal(b.dataset.ox==='true',true));
  const input=root.querySelector('[data-answer]');if(input){input.oninput=()=>{s.text=input.value;};input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();reveal(s.text,true);}};}
  const grade=root.querySelector('[data-grade]');if(grade)grade.onclick=()=>reveal(q.kind==='text'?s.text:s.selected,true);
  const show=root.querySelector('[data-reveal]');if(show)show.onclick=()=>reveal(null,false);
  const retry=root.querySelector('[data-retry]');if(retry)retry.onclick=()=>{delete sessions[q.id];render();};
  const move=delta=>{index+=delta;render();root.querySelector('.card')?.scrollIntoView({behavior:'smooth',block:'start'});};root.querySelector('[data-prev]').onclick=()=>move(-1);root.querySelector('[data-next]').onclick=()=>move(1);
 }
 const online=()=>void flush();window.addEventListener('online',online);render();if(dirty)void flush();
 return {flush,dispose(){disposed=true;clearTimeout(timer);window.removeEventListener('online',online);root.replaceChildren();}};
}

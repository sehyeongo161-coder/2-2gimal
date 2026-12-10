import { ORIGINAL_GROUPS } from './wenbing-original-data.js?v=20261210-13';
import { VARIANT_GROUPS } from './wenbing-variant-data.js?v=20261210-10';
import { makeRound, roundFinished, settleRound } from './wenbing-round.js?v=20261210-5';
import { GAGAM_CHOICES } from './wenbing-gagam-choice.js?v=20261210-5';
import { DOCUMENTS, referencesFor, pageImage } from './wenbing-references.js?v=20261210-13';
import { gradeShort } from './wenbing-short.js?v=20261210-11';
import { GAGAM_SPECS, gradeGagam } from './wenbing-gagam.js?v=20261210-3';
import { GROUPS as MEMORY_GROUPS } from './wenbing-data.js?v=20261210-11';
import { PRACTICE_GROUPS } from './wenbing-practice-data.js?v=20261210-2';
const GROUPS=[...MEMORY_GROUPS,...PRACTICE_GROUPS.map(g=>({title:g.title,columns:['문제','정답·해설'],rows:g.questions.map(q=>[q.stem,q.answer+'\n'+q.explanation])})),{title:'11. 가감법 객관식',columns:['문제','정답·해설'],rows:GAGAM_CHOICES.map(q=>[q.stem,q.answer+'\n'+q.explanation])},...VARIANT_GROUPS.map(g=>({title:g.title,columns:['문제','정답·해설'],rows:g.questions.map(q=>[q.stem,q.answer+'\n'+q.explanation])})),...ORIGINAL_GROUPS.map(g=>({title:g.title,columns:['문제','정답·해설'],rows:g.questions.map(q=>[q.stem,q.answer+'\n'+q.explanation])}))];
export const QUESTIONS=[
 ...MEMORY_GROUPS.flatMap((g,gi)=>g.rows.map((row,ri)=>({id:`wen-${gi}-${ri}-1`,gi,ri,answer:row[1],stem:row[0],kind:'memory'}))),
 ...PRACTICE_GROUPS.flatMap((g,i)=>g.questions.map((q,ri)=>({...q,id:`wen-practice-${i}-${ri}`,gi:MEMORY_GROUPS.length+i,ri,kind:'practice',source:g.source}))),
 ...GAGAM_CHOICES.map((q,ri)=>({...q,gi:MEMORY_GROUPS.length+PRACTICE_GROUPS.length,ri})),
 ...VARIANT_GROUPS.flatMap((g,i)=>g.questions.map((q,ri)=>({...q,gi:MEMORY_GROUPS.length+PRACTICE_GROUPS.length+1+i,ri,source:g.source}))),
 ...ORIGINAL_GROUPS.flatMap((g,i)=>g.questions.map((q,ri)=>({...q,gi:MEMORY_GROUPS.length+PRACTICE_GROUPS.length+1+VARIANT_GROUPS.length+i,ri})))
];
export const COMPOSITION_TOPICS=[
  {
    "key": "rx-eungyo",
    "title": "1. 은교산",
    "ids": [
      "wen-4-0-1"
    ]
  },
  {
    "key": "rx-wigyeong",
    "title": "2. 위경탕",
    "ids": [
      "wen-4-1-1"
    ]
  },
  {
    "key": "rx-seonbaek",
    "title": "3. 선백승기탕",
    "ids": [
      "wen-4-2-1"
    ]
  },
  {
    "key": "rx-soham",
    "title": "4. 소함흉탕가지실",
    "ids": [
      "wen-4-3-1"
    ]
  },
  {
    "key": "rx-baekho",
    "title": "5. 백호탕",
    "ids": [
      "wen-3-0-1"
    ]
  },
  {
    "key": "rx-cheonggung",
    "title": "6. 청궁탕",
    "ids": [
      "wen-3-5-1"
    ]
  },
  {
    "key": "rx-sambo",
    "title": "7. 개규삼보",
    "ids": [
      "wen-3-3-1"
    ]
  },
  {
    "key": "rx-saengmaek",
    "title": "8. 생맥산",
    "ids": [
      "wen-3-1-1",
      "wen-3-2-1"
    ]
  },
  {
    "key": "rx-sasam",
    "title": "9. 사삼맥동탕",
    "ids": [
      "wen-3-6-1"
    ]
  },
  {
    "key": "rx-ojeup",
    "title": "10. 오즙음",
    "ids": [
      "wen-3-4-1"
    ]
  }
];
export function compositionRank(q){const i=COMPOSITION_TOPICS.findIndex(t=>t.ids.includes(q.id));return i<0?999:i;}
function compositionTopic(q){return COMPOSITION_TOPICS.find(t=>t.ids.includes(q.id));}
export const CONTENT_TOPICS=[
  {
    "key": "topic-wind",
    "title": "1. 풍온의 개요"
  },
  {
    "key": "topic-eungyo",
    "title": "2. 위분증 · 은교산"
  },
  {
    "key": "topic-sangguk",
    "title": "3. 위분증 · 상국음"
  },
  {
    "key": "topic-mahaeng",
    "title": "4. 기분증 · 마행감석탕"
  },
  {
    "key": "topic-wigyeong",
    "title": "5. 기분증 · 위경탕"
  },
  {
    "key": "topic-seonbaek",
    "title": "6. 기분증 · 선백승기탕"
  },
  {
    "key": "topic-rash",
    "title": "7. 기분·영분동병 · 은교산가감방"
  },
  {
    "key": "topic-soham",
    "title": "8. 기분증 · 담열결흉"
  },
  {
    "key": "topic-baekho",
    "title": "9. 기분증 · 백호탕"
  },
  {
    "key": "topic-seunggi",
    "title": "10. 기분증 · 양명부실·승기탕"
  },
  {
    "key": "topic-galgeun",
    "title": "11. 기분증 · 장열하리·갈근금련탕"
  },
  {
    "key": "topic-pericardium",
    "title": "12. 영분증 · 청궁탕·개규삼보"
  },
  {
    "key": "topic-collapse",
    "title": "13. 내폐외탈 · 생맥산·삼부탕"
  },
  {
    "key": "topic-recovery",
    "title": "14. 말기 치료 · 사삼맥동탕·오즙음"
  }
];
const contentTopicCache=new Map();
export function contentTopic(q){
 if(contentTopicCache.has(q.id))return contentTopicCache.get(q.id);
 const ref=referencesFor(q)[0];let key;
 if(q.year==='18'){
  key=({1:'baekho',2:'eungyo',3:'pericardium',4:'sangguk',5:'wind',6:'seunggi',7:'wigyeong',8:'eungyo',9:'mahaeng',10:'seunggi',11:'soham',12:'pericardium',13:'collapse',14:'seonbaek',15:'eungyo',16:'galgeun',17:'wind',18:'mahaeng',19:'baekho'})[Number(q.originalNo)];
 }else if(q.year==='21'){
  if(String(q.originalNo).startsWith('주관식')){const n=Number(String(q.originalNo).match(/\d+/)?.[0]);key=({1:'collapse',2:'pericardium',3:'pericardium',4:'collapse',5:'recovery'})[n];}
  else key=({1:'wind',2:'eungyo',3:'eungyo',4:'sangguk',5:'mahaeng',6:'mahaeng',7:'wigyeong',8:'seonbaek',9:'soham',10:'baekho',11:'seunggi',12:'galgeun',13:'pericardium'})[Number(q.originalNo)];
 }else if(ref?.doc==='18-21'){
  key=({1:'wind',2:'eungyo',3:'eungyo',4:/은교|銀翹/.test(q.stem)?'eungyo':'sangguk',5:'sangguk',6:'mahaeng',7:'mahaeng',8:'wigyeong',9:'seonbaek',10:'rash',11:'soham',12:'baekho',13:'baekho',14:'seunggi',15:'seunggi',16:'galgeun',17:'pericardium',18:'pericardium',19:'collapse',20:'recovery'})[ref.page];
 }else if(ref?.doc==='22'&&ref.page===6)key='pericardium';
 const topic=CONTENT_TOPICS.find(t=>t.key==='topic-'+key);
 if(!topic)throw new Error('MISSING_CONTENT_TOPIC:'+q.id);
 contentTopicCache.set(q.id,topic);return topic;
}

export function choicesFor(q,shuffle){return q.kind==='original'?[...(q.options||[])]:shuffle(q.options||[]);}
export function bindAnswerEnter(field,submit,canSubmit=()=>true){
 let composing=false,pending=false;
 const attempt=()=>{if(canSubmit())submit();};
 field.addEventListener('compositionstart',()=>{composing=true;pending=false;});
 field.addEventListener('compositionend',()=>{
  composing=false;
  if(pending){pending=false;setTimeout(attempt,0);}
 });
 field.addEventListener('keydown',event=>{
  if(event.key!=='Enter'||event.shiftKey||event.repeat)return;
  if(composing||event.isComposing||event.keyCode===229){pending=true;return;}
  event.preventDefault();attempt();
 });
 field.addEventListener('keyup',event=>{
  if(event.key==='Enter'&&pending&&!composing){pending=false;setTimeout(attempt,0);}
 });
}

export async function mountWenbing(host,adapter){
 const root=host.shadowRoot||host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{--hanjin-font:Pretendard,-apple-system,BlinkMacSystemFont,'Malgun Gothic',sans-serif;display:block;color:#202e42;font:16px/1.65 var(--hanjin-font)}*{box-sizing:border-box}[hidden]{display:none!important}button,select,option{font:inherit;color:inherit}select,option{font-family:var(--hanjin-font)}button,a,select{touch-action:manipulation}button{cursor:pointer}button,select{border:1px solid #d8e2ee;border-radius:10px;background:#fff;padding:9px 13px;min-height:44px}button:hover:not(:disabled){background:#edf3fb}button:disabled{opacity:.45;cursor:default}button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #8cb7ed;outline-offset:2px}button.primary{background:#244d83;color:white;border-color:#244d83}h2{font-size:24px;line-height:1.4;margin:0}h3{font-size:18px;margin:0 0 12px}.card{background:#fff;border:1px solid #e0e6ee;border-radius:16px;padding:24px;margin-bottom:18px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.muted{color:#718094;font-size:14px}.nav{display:flex;gap:22px;border-bottom:1px solid #e0e6ee;margin-bottom:22px;flex-wrap:wrap}.nav button{border:0;border-bottom:3px solid transparent;border-radius:0;padding:0 0 12px;min-height:44px;color:#718094}.nav button[aria-current=true]{color:#244d83;border-color:#315c95;font-weight:750}.controls{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:21px 0 18px}.controls select{max-width:100%;min-width:0;padding:9px 32px 9px 12px;background:#fff;border:1px solid #e0e6ee;border-radius:10px;min-height:42px;color:#29415e;font-family:var(--hanjin-font);font-size:16px;font-weight:650}.controls option{font-family:var(--hanjin-font);font-size:16px;font-weight:650}.controls .summary-action{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:42px;padding:8px 12px;border:1px solid #cfdced;border-radius:8px;background:#fff;color:#4b6c96;font-family:var(--hanjin-font);font-size:13px;font-weight:750;white-space:nowrap}.controls .summary-action:hover:not(:disabled){background:#eaf2fc}.check{display:flex;align-items:center;gap:8px;padding:0 5px;font-size:13px;color:#556780;font-weight:670;cursor:pointer}.check input{width:17px;height:17px;accent-color:#244d83}.track{height:7px;border-radius:10px;overflow:hidden;background:#e3ebf5;margin-top:14px}.track div{height:100%;background:#376ca8}.numbers{display:flex;gap:7px;overflow-x:auto;padding:4px 2px 12px;margin-bottom:16px;scrollbar-width:thin}.numbers button{flex:0 0 auto;min-width:43px;padding:6px}.numbers .current{outline:2px solid #244d83;outline-offset:1px}.numbers .ok{background:#e6f5ec;border-color:#8cc8a2;color:#20643c}.numbers .bad{background:#fff0ee;border-color:#e4a7a0;color:#a43932}.stem{font-family:var(--hanjin-font);font-size:19px;font-weight:720;margin:18px 0;white-space:pre-wrap;overflow-wrap:anywhere}.option{display:flex;gap:12px;width:100%;text-align:left;margin:10px 0;padding:13px 15px;align-items:flex-start;line-height:1.7}.option span:first-child{font-weight:750;flex-shrink:0}.option.selected{background:#edf4ff;border-color:#597fb0;box-shadow:inset 0 0 0 1px #597fb0}.option.correct{background:#e6f5ec;border-color:#469564}.option.wrong{background:#fff0ee;border-color:#c96961}.option:disabled{opacity:1}.feedback{border-radius:12px;background:#f5f8fc;border:1px solid #dce6f1;padding:18px;margin-top:18px;white-space:pre-wrap;overflow-wrap:anywhere}.feedback strong{display:block;color:#244d83;margin-bottom:8px}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px}.empty{text-align:center;padding:35px 10px}.stat{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;margin-top:10px}.stat span{font-size:14px;color:#718094}.pdf{width:100%;height:78vh;min-height:480px;border:1px solid #e0e6ee;border-radius:10px;margin-top:15px}.summary-note{margin-top:12px;font-size:14px}.summary-note a{color:#244d83}.stats-metrics{display:flex;gap:18px;flex-wrap:wrap;margin:15px 0}.stats-metrics b{font-size:22px;display:block}.stats-metrics div{font-size:14px;color:#718094}.stats-metrics b{color:#202e42}.save-warning{color:#a05c2b}@media(max-width:590px){.card{padding:18px 14px}.controls select{flex:1 1 140px}.stem{font-size:18px}.option{padding:12px 10px}.nav{gap:18px}}
.summary-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0}.summary-tools button{font-size:13px;min-height:36px;padding:6px 10px}.summary-tools .check{font-size:13px}.zoom-label{font-size:13px;color:#718094;min-width:42px;text-align:center}.image-viewer{height:78vh;min-height:400px;overflow:auto;border:1px solid #e0e6ee;border-radius:10px;background:#e9edf3;scroll-behavior:auto;overscroll-behavior:contain}.page-sheet{position:relative;width:100%;background:#fff;line-height:0}.page-sheet img{display:block;width:100%;height:auto;max-width:none}.highlight-layer{position:absolute;inset:0;pointer-events:none}.summary-highlight{position:absolute;background:rgba(255,222,74,.36);outline:1px solid rgba(213,153,20,.55);border-radius:2px;mix-blend-mode:multiply}.image-error{padding:24px;line-height:1.7;color:#a05c2b;font-size:14px}
 
table{width:100%;border-collapse:collapse;font-size:14px;min-width:520px}th,td{text-align:left;vertical-align:top;padding:12px;border-bottom:1px solid #e0e6ee;word-break:keep-all}th{background:#f0f5fb}td:first-child{font-weight:700;width:24%}.table-wrap{overflow-x:auto;margin:16px 0 30px}#summary h3{margin-top:24px}.summary-row{background:#eaf2fc} .summary-card{background:linear-gradient(120deg,#f0f6ff,#fff)}.verdict{display:flex;align-items:center;gap:14px;margin:16px 0;padding:16px 20px;border:2px solid;border-radius:13px;font-size:22px;font-weight:850;line-height:1.4}.verdict-symbol{display:grid;place-items:center;flex:0 0 56px;width:56px;height:56px;border-radius:50%;font-size:38px;font-weight:900;background:#fff}.verdict.ok{color:#126136;background:#e3f5e9;border-color:#21864d}.verdict.bad{color:#a71d2a;background:#fff0f1;border-color:#d33145}.verdict.reveal{color:#244d83;background:#eaf2fc;border-color:#527bad}.option span:nth-child(2){flex:1}.option.correct{border:2px solid #21864d;color:#125e34;font-weight:750}.option.wrong{border:2px solid #d33145;color:#a71d2a;font-weight:750}.option-mark{display:grid;place-items:center;flex:0 0 36px;width:36px;height:36px;border-radius:50%;font-size:24px;font-weight:900;color:#fff;align-self:center}.correct .option-mark{background:#21864d}.wrong .option-mark{background:#c5243b}.numbers .ok,.numbers .bad{font-weight:850;border-width:2px}.number-mark{display:block;font-size:15px;font-weight:900;line-height:1.1}@media(max-width:590px){.verdict{padding:12px;font-size:20px}.verdict-symbol{flex-basis:48px;width:48px;height:48px;font-size:32px}}
#quiz>.controls{display:grid;grid-template-columns:minmax(100px,1fr) auto auto auto auto;gap:8px;align-items:center}#quiz>.controls select{width:100%;max-width:100%;min-width:0;font-size:14px;padding:8px 24px 8px 10px}#quiz>.controls .check{white-space:nowrap;padding:0;font-size:13px}#quiz>.controls .summary-action{white-space:nowrap;font-size:13px;padding:8px 10px}@media(max-width:590px){#quiz>.controls{grid-template-columns:minmax(72px,1fr) auto auto auto;gap:6px}#quiz #unit,#quiz #bank{grid-column:1/-1}#quiz>.controls select{font-size:13px;padding-left:8px}#quiz>.controls .summary-action{font-size:12px;padding:8px}#quiz>.controls .check{font-size:12px}}
.numbers{position:relative}
#numbers{display:flex;overflow-x:auto;padding:4px 2px 12px;margin-bottom:18px}
.topic-group{border:1px solid #dde6f1;border-radius:10px;margin-bottom:7px;background:#fff}
.topic-group summary{cursor:pointer;list-style-position:inside;padding:10px 12px;font-size:14px;font-weight:750;color:#315b86}
.topic-group[open]{border-color:#8baed5;background:#f8fbff}
.topic-group .numbers{padding:8px 12px 12px;margin:0}
.topic-label{padding:10px 13px;border-left:4px solid #315c95;border-radius:7px;background:#edf4fd;color:#244d83;font-size:16px;font-weight:800;margin:14px 0}
#question{scroll-margin-top:16px}</style>
 <div class="card summary-card"><div class="top"><h2>온병학 · 족보 연습</h2><span id="save-status" class="muted" role="status"></span></div><div class="top"><span id="progress" class="muted"></span><span id="attempts" class="muted"></span></div><div class="track"><div id="progress-bar"></div></div></div>
 <div class="card"><nav class="nav" aria-label="온병학 학습 화면"><button type="button" data-view="quiz" aria-current="true">퀴즈</button><button type="button" data-view="summary" aria-current="false">암기표</button><button type="button" data-view="reference" aria-current="false">원본·정리본 PDF</button><button type="button" data-view="stats" aria-current="false">내 오답 통계</button></nav>
 <section id="quiz"><div class="controls"><select id="bank" aria-label="학습 카테고리"><option value="original">족보 원본</option><option value="variant">족보 변형문제</option><option value="practice">족보 기반 연습문제</option><option value="gagam">가감법</option><option value="memory">약재 구성</option><option value="dosing">복용법</option><option value="all">전체 문제</option></select><select id="unit" aria-label="단원 선택" hidden><option value="all">전체 단원</option></select><select id="order" aria-label="출제 순서"><option value="ordered">순서대로</option><option value="random">무작위</option></select><label class="check"><input id="type-mc" type="checkbox" checked>객관식</label><label class="check"><input id="type-short" type="checkbox" checked>단답형</label><label class="check"><input id="wrong" type="checkbox">오답만</label><button id="restart" class="summary-action" type="button">↻ 새로고침</button><button id="shuffle" class="summary-action" type="button">⇄ 셔플</button></div>
 <p id="round-notice" class="writing-tip" role="status" aria-live="polite" style="white-space:pre-wrap"></p><div id="round-complete" class="empty" hidden><h3 id="round-complete-title"></h3><p id="round-complete-detail" class="muted"></p><button id="new-set" class="primary" type="button">새 세트 시작</button></div><div id="empty" class="empty" hidden>선택한 조건에 해당하는 문제가 없습니다. 카테고리나 문제 형식을 확인해 주세요.</div><div id="question"><nav id="numbers" class="numbers" aria-label="온병학 문제 번호"></nav><div class="top"><span id="position" class="muted"></span><div><button id="prior" type="button">이전</button> <button id="skip" type="button">다음</button></div></div><p id="meta" class="muted"></p><p id="original-note" class="muted" hidden></p><div id="topic-label" class="topic-label"></div><p id="stem" class="stem"></p><div id="verdict" class="verdict" role="status" hidden></div><div id="options"><div id="short-wrap"><label for="short-answer" class="muted">약재 독음으로 입력하고 채점하기를 누르세요. 약재를 나열하는 답은 순서와 상관없이 채점합니다.</label><textarea id="short-answer" rows="3" aria-label="단답형 답 입력" style="display:block;width:100%;font:inherit;font-size:16px;padding:12px;border:1px solid #cbd9e9;border-radius:10px;margin-top:10px;resize:vertical"></textarea></div><div id="gagam-fields" hidden><p class="muted">각 칸에 약재만 입력하세요. 순서 무관 · 한글/한자 가능 · 쉼표나 띄어쓰기로 구분 (붙여 써도 가능). 해당 없는 칸은 비워 두세요.</p><label style="display:block;margin-top:10px">+ 추가<textarea id="gagam-add" rows="2" aria-label="추가 약재" style="display:block;width:100%;font:inherit;font-size:16px;padding:10px;border:1px solid #cbd9e9;border-radius:10px"></textarea></label><label style="display:block;margin-top:10px">− 제거<textarea id="gagam-remove" rows="2" aria-label="제거 약재" style="display:block;width:100%;font:inherit;font-size:16px;padding:10px;border:1px solid #cbd9e9;border-radius:10px"></textarea></label><label style="display:block;margin-top:10px">감량<textarea id="gagam-reduce" rows="1" aria-label="감량 약재" style="display:block;width:100%;font:inherit;font-size:16px;padding:10px;border:1px solid #cbd9e9;border-radius:10px"></textarea></label><p class="muted">마황을 줄이는 것은 ‘감량’ 칸에 적습니다. 제거와 구별합니다.</p></div></div><div id="mc-options" aria-label="객관식 선지"></div><div class="actions"><button id="auto-grade" class="primary" type="button" hidden>채점하기</button><button id="reveal" type="button">정답 보기</button><button id="next" class="primary" type="button" hidden>다음 문제</button><button id="related" type="button">해당 부분 보기</button></div><div id="feedback" class="feedback" hidden aria-live="polite"></div></div></section>
 <section id="summary" hidden><div class="controls"><select id="summary-unit" aria-label="암기표 단원"><option value="all">전체 단원</option></select><button id="return" type="button">퀴즈로</button></div><div id="tables"></div></section>
<section id="reference" hidden>
 <div class="top"><h3>족보 원문</h3><button id="reference-return" type="button">문제로 돌아가기</button></div>
 <p id="reference-context" class="muted"></p><p class="muted">18·21학번 원본 PDF와 정리본을 선택할 수 있습니다. 21학번 2번은 선지 미복원으로 자동 채점에서 제외했습니다. 22학번 원본 HWPX에는 본문이 없어 복기 정리본만 제공합니다.</p>
 <div class="controls"><select id="reference-doc" aria-label="족보 파일 선택"></select><select id="reference-page" aria-label="족보 페이지"></select><button id="reference-prior" type="button">이전 쪽</button><button id="reference-next" type="button">다음 쪽</button><a id="reference-pdf" target="_blank" rel="noopener">전체 PDF 열기</a></div>
 <div id="reference-related" class="summary-tools"></div>
 <div class="summary-tools"><button id="reference-zoom-out" type="button">− 축소</button><span id="reference-zoom-label" class="zoom-label">100%</span><button id="reference-zoom-in" type="button">+ 확대</button><button id="reference-fit" type="button">너비 맞춤</button></div>
 <div id="reference-viewer" class="image-viewer"><img id="reference-image" style="display:block;width:100%;max-width:none;height:auto" decoding="async" alt=""></div><p id="reference-error" class="muted" hidden>페이지를 불러오지 못했습니다. ‘전체 PDF 열기’로 원문을 확인해 주세요.</p>
 </section>
 <section id="stats" hidden><h3>내 오답 통계</h3><div id="metrics" class="stats-metrics"></div><div id="stat-items"></div></section></div>`;
 const $=id=>root.getElementById(id),key='final-2026-wenbing-v1:'+adapter.uid;
 const shuffle=list=>{const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
 let state={history:{},round:{},practice:{},updatedAt:0},disposed=false,pending=false,chain=Promise.resolve(),view='quiz',items=[],pos=0,current=null,graded=false,highlight=null,referenceDoc='18-21',referencePage=1,referenceZoom=100;
 function safe(raw){try{const s=typeof raw==='string'?JSON.parse(raw):raw;return s&&s.history&&typeof s.history==='object'&&!Array.isArray(s.history)?{history:s.history,round:s.round||{},practice:s.practice&&typeof s.practice==='object'&&!Array.isArray(s.practice)?s.practice:{},updatedAt:Number(s.updatedAt)||0}:null;}catch{return null;}}
 function status(text){$('save-status').textContent=text;}
 let local=null,cloud=null;
 try{local=safe(localStorage.getItem(key));}catch{}
 try{cloud=safe(await adapter.load());}catch{status('기기에 저장 · 동기화 대기');}
 for(const source of [cloud,local])if(source){
  for(const [id,h] of Object.entries(source.history))if(QUESTIONS.some(q=>q.id===id)&&(!state.history[id]||h.lastAt>state.history[id].lastAt))state.history[id]=h;
 }
 const latest=(local?.updatedAt||0)>(cloud?.updatedAt||0)?local:cloud;
 if(latest){state.round=latest.round;state.practice=latest.practice;state.updatedAt=latest.updatedAt;}
 pending=!!local&&JSON.stringify(local)!==JSON.stringify(cloud);
 async function flush(){
  if(disposed||!pending)return chain;
  const payload=JSON.stringify(state);
  chain=chain.catch(()=>{}).then(async()=>{if(disposed)return;try{await adapter.save(payload);if(disposed)return;if(JSON.stringify(state)===payload)pending=false;status(pending?'저장 중…':'저장됨');}catch{if(!disposed)status('기기에 저장 · 동기화 대기');}});
  return chain;
 }
 function save(){state.updatedAt=Date.now();pending=true;try{localStorage.setItem(key,JSON.stringify(state));}catch{}void flush();}
 const BANKS=[['original','족보 원본'],['variant','족보 변형문제'],['practice','족보 기반 연습문제'],['gagam','가감법'],['memory','약재 구성'],['dosing','복용법'],['all','전체 문제']];
 function activeBank(){return $('bank').value.split('|')[0];}
 function questionTopic(q,bank=activeBank()){return bank==='memory'?compositionTopic(q):contentTopic(q);}
 function availableTopics(bank=activeBank()){const source=bank==='memory'?COMPOSITION_TOPICS:CONTENT_TOPICS;return source.filter(t=>QUESTIONS.some(q=>matchesBank(q,bank)&&matchesType(q)&&questionTopic(q,bank)?.key===t.key));}
 function units(selection=$('bank').value||'original'){
  const selected=selection;
  $('bank').replaceChildren();
  for(const [bank,title] of BANKS){
   const group=document.createElement('optgroup');group.label=title;
   const all=document.createElement('option');all.value=bank;all.textContent=title+' · 전체';group.append(all);
   for(const topic of availableTopics(bank)){const o=document.createElement('option');o.value=bank+'|'+topic.key;o.textContent=topic.title;group.append(o);}
   $('bank').append(group);
  }
  $('bank').value=selected;
  const topic=selected.split('|')[1]||'all';
  $('unit').replaceChildren();
  const all=document.createElement('option');all.value='all';all.textContent='전체 범주';$('unit').append(all);
  for(const t of availableTopics()){const o=document.createElement('option');o.value=t.key;o.textContent=t.title;$('unit').append(o);}
  $('unit').value=availableTopics().some(t=>t.key===topic)?topic:'all';
  if(topic!=='all'&&$('unit').value==='all')$('bank').value=activeBank();
 }
 for(const [gi,g] of GROUPS.entries()){const o=document.createElement('option');o.value=String(gi);o.textContent=g.title;$('summary-unit').append(o);}
 units();
 function matchesBank(q,bank=activeBank()){
  if(bank==='all')return true;
  if(bank==='gagam')return q.kind==='gagam-choice'||q.kind==='memory'&&q.gi<3;
  if(bank==='memory')return q.kind==='memory'&&(q.gi===3||q.gi===4);
  if(bank==='dosing')return q.kind==='memory'&&q.gi===5;
  return q.kind===bank;
 }
 function matchesType(q){return q.options?$('type-mc').checked:$('type-short').checked;}
 function topicRank(q){const source=activeBank()==='memory'?COMPOSITION_TOPICS:CONTENT_TOPICS;return source.findIndex(t=>t.key===questionTopic(q)?.key);}
 function scope(){
  const selected=$('unit').value;
  return QUESTIONS.filter(q=>matchesBank(q)&&matchesType(q)&&(selected==='all'||questionTopic(q)?.key===selected)).sort((a,b)=>topicRank(a)-topicRank(b));
 }
 const practiceKey=()=>activeBank()+':'+$('unit').value+':'+($('wrong').checked?'wrong':'all')+':types:'+($('type-mc').checked?'mc':'')+($('type-short').checked?'short':'');
 function baseItems(){return scope().filter(q=>!$('wrong').checked||state.history[q.id]?.lastCorrect===false);}
 function arrange(ids){
  const buckets=new Map();for(const id of ids){const q=QUESTIONS.find(q=>q.id===id);if(!q)continue;const rank=topicRank(q);if(!buckets.has(rank))buckets.set(rank,[]);buckets.get(rank).push(id);}
  return [...buckets.entries()].sort((a,b)=>a[0]-b[0]).flatMap(([,list])=>$('order').value==='random'?shuffle(list):list.sort((a,b)=>QUESTIONS.findIndex(q=>q.id===a)-QUESTIONS.findIndex(q=>q.id===b)));
 }
 function practice(){
  const key=practiceKey(),allowed=new Set(scope().map(q=>q.id));
  let s=state.practice[key];
  if(!s||!Array.isArray(s.ids)||s.ids.some(id=>!allowed.has(id))||!s.answers||typeof s.answers!=='object'){
   s=state.practice[key]=makeRound(baseItems().map(q=>q.id),{random:$('order').value==='random',shuffle:ids=>arrange(ids)});
  }else if(s.schema!==2){
   s.schema=2;s.baseIds=baseItems().map(q=>q.id);s.phase='active';s.notice='';s.set=Number(s.set)||1;s.pass=Number(s.pass)||1;if(s.pass===1)s.ids=arrange([...s.ids,...s.baseIds.filter(id=>!s.ids.includes(id))]);
  }
  if(Array.isArray(s.baseIds)){
   const added=baseItems().map(q=>q.id).filter(id=>!s.baseIds.includes(id));
   if(added.length){s.baseIds.push(...added);s.ids=arrange([...s.ids,...added]);s.phase='active';s.notice='';}
  }
  s.ids.sort((a,b)=>topicRank(QUESTIONS.find(q=>q.id===a))-topicRank(QUESTIONS.find(q=>q.id===b))||($('order').value==='ordered'?QUESTIONS.findIndex(q=>q.id===a)-QUESTIONS.findIndex(q=>q.id===b):0));
  return s;
 }
 function practiceItems(s){return s.ids.map(id=>QUESTIONS.find(q=>q.id===id)).filter(Boolean);}
 function advancePractice(s){return settleRound(s,{random:$('order').value==='random',shuffle:ids=>arrange(ids)});}
 function rebuild(){
  const s=practice();advancePractice(s);items=practiceItems(s);
  const next=items.findIndex(q=>!Object.hasOwn(s.answers,q.id));pos=Math.max(0,next);save();render();focusCurrentAnswer();
 }
 function startNewSet(){
  const prior=practice();if($('wrong').checked)$('wrong').checked=false;
  for(const q of scope())delete state.round[q.id];
  state.practice[practiceKey()]=makeRound(baseItems().map(q=>q.id),{set:prior.set+1,random:$('order').value==='random',shuffle:ids=>arrange(ids)});
  save();rebuild();
 }
 function metrics(){
  const qs=scope(),s=practice(),done=s.ids.filter(id=>Object.hasOwn(s.answers,id)).length,total=s.ids.length;
  const label=s.pass>1?'오답 '+(s.pass-1)+'회차':'첫 회차';
  $('progress').textContent=s.phase==='done'?s.set+'세트 완료':s.set+'세트 · '+label+' · 풀이 '+done+' / '+total;
  $('round-notice').textContent=s.phase==='done'?'':s.notice||'';$('round-notice').hidden=!$('round-notice').textContent;
  $('attempts').textContent='누적 '+qs.reduce((n,q)=>n+(state.history[q.id]?.attempts||0),0)+'회';
  $('progress-bar').style.width=(total?done/total*100:0)+'%';
 }
 function displayNumber(q){const key=questionTopic(q).key;return scope().filter(x=>questionTopic(x).key===key).findIndex(x=>x.id===q.id)+1;}
 function numbers(){
  const nav=$('numbers'),s=practice();nav.replaceChildren();
  const localNumbers=new Map(),counts=new Map();for(const q of scope()){const key=questionTopic(q).key,n=(counts.get(key)||0)+1;counts.set(key,n);localNumbers.set(q.id,n);}
  const buckets=new Map();
  items.forEach((q,i)=>{const topic=questionTopic(q);if(!buckets.has(topic.key))buckets.set(topic.key,{topic,rows:[]});buckets.get(topic.key).rows.push({q,i});});
  for(const {topic,rows} of buckets.values()){
   for(const {q,i} of rows){
    const number=localNumbers.get(q.id),b=document.createElement('button');b.type='button';b.textContent=String(number);b.dataset.question=q.id;
    b.className=(q===current?'current ':'')+(Object.hasOwn(s.answers,q.id)?s.answers[q.id]?'ok':'bad':'');
    if(Object.hasOwn(s.answers,q.id)){const mark=document.createElement('span');mark.className='number-mark';mark.textContent=s.answers[q.id]?'O':'X';b.append(mark);}
    b.setAttribute('aria-label',topic.title+' · '+number+'번 · '+q.stem);
    if(q===current)b.setAttribute('aria-current','step');b.onclick=()=>{pos=i;render();focusCurrentAnswer();};nav.append(b);
   }
  }
  const activeId=current?.id;
  requestAnimationFrame(()=>{
   if(disposed||view!=='quiz'||current?.id!==activeId||host.closest('[hidden]'))return;
   const b=nav.querySelector('[aria-current]');if(!b)return;const strip=b.parentElement;
   const r=strip.getBoundingClientRect(),br=b.getBoundingClientRect();
   strip.scrollLeft=Math.max(0,Math.min(strip.scrollLeft+br.left-r.left-(strip.clientWidth-br.width)/2,strip.scrollWidth-strip.clientWidth));
  });
 }
 function focusCurrentAnswer(){
  if(disposed||view!=='quiz'||host.closest('[hidden]'))return;
  if(practice().phase==='done'){$('new-set').focus({preventScroll:true});return;}
  if(!current)return;
  if(graded){$('next').focus({preventScroll:true});return;}
  if(current.options){$('mc-options').children[0]?.focus({preventScroll:true});return;}
  const spec=GAGAM_SPECS[current.id];
  const field=spec?$('gagam-'+(['add','remove','reduce'].find(kind=>spec[kind]?.length)||'add')):$('short-answer');
  field.focus({preventScroll:true});
 }
 function render(){
  metrics();const s=practice(),complete=s.phase==='done';
  $('original-note').hidden=true;
  $('round-complete').hidden=!complete;
  $('round-complete-title').textContent=s.set+'세트 완료!';
  $('round-complete-detail').textContent='총 '+s.baseIds.length+'문제를 모두 맞혔습니다.'+(s.pass>1?' 오답 '+(s.pass-1)+'회차까지 마쳤습니다.':'');
  current=complete?null:items[pos]||null;graded=false;$('question').hidden=!current;$('empty').hidden=complete||!!current;if(!current)return;
  numbers();$('position').textContent=(pos+1)+' / '+items.length;$('meta').textContent=(activeBank()==='memory'?'약재 구성 · '+compositionTopic(current)?.title:GROUPS[current.gi].title)+' · '+(current.options?'객관식':'단답형')+(current.source?' · '+current.source+(current.kind==='original'?' · '+current.originalNo:' 기반 변형'):'');
  $('original-note').textContent=current.note||'';$('original-note').hidden=!current.note;
  $('topic-label').textContent=questionTopic(current).title+' · '+displayNumber(current)+'번';
  $('stem').textContent=current.stem;$('short-answer').value='';$('short-answer').readOnly=false;$('feedback').hidden=true;$('verdict').hidden=true;$('verdict').replaceChildren();$('next').hidden=true;$('reveal').hidden=false;
  const auto=!!GAGAM_SPECS[current.id];
  $('short-wrap').hidden=auto;$('gagam-fields').hidden=!auto;$('auto-grade').hidden=!!current.options;
  for(const kind of ['add','remove','reduce']){$('gagam-'+kind).value='';$('gagam-'+kind).readOnly=false;}
  $('options').hidden=!!current.options;$('mc-options').hidden=!current.options;$('mc-options').replaceChildren();
  if(current.options)choicesFor(current,shuffle).forEach((answer,i)=>{
   const b=document.createElement('button');b.type='button';b.className='option';b.dataset.answer=answer;
   const n=document.createElement('span');n.textContent=String(i+1);const t=document.createElement('span');t.textContent=answer;
   b.append(n,t);b.disabled=!!current.missingOptions?.includes(answer);b.onclick=()=>grade(answer===current.answer,answer);$('mc-options').append(b);
  });
 }
 function grade(answer,selected=null,autoResult=null){
  if(disposed||graded||!current)return;
  const revealed=answer===null,correct=answer===true;
  {
   graded=true;
   const old=state.history[current.id]||{attempts:0,wrong:0};
   state.history[current.id]={attempts:old.attempts+1,wrong:old.wrong+(correct?0:1),lastCorrect:correct,lastAt:Date.now()};
   state.round[current.id]=correct;
   practice().answers[current.id]=correct;
   save();metrics();numbers();
  }
  $('short-answer').readOnly=true;$('auto-grade').hidden=true;for(const kind of ['add','remove','reduce'])$('gagam-'+kind).readOnly=true;
  const verdict=$('verdict');verdict.className='verdict '+(revealed?'reveal':correct?'ok':'bad');
  verdict.textContent=revealed?'정답 확인':correct?'O · 맞았습니다':'X · 다시 외워보세요';verdict.hidden=false;
  $('feedback').textContent='정답: '+current.answer+(current.explanation?'\n\n해설: '+current.explanation:'')+(autoResult?.details.length?'\n\n입력 확인:\n'+autoResult.details.join('\n'):'');
  if(current.options)for(const b of $('mc-options').children){b.disabled=true;b.classList.toggle('correct',b.dataset.answer===current.answer);b.classList.toggle('wrong',selected===b.dataset.answer&&selected!==current.answer);}
  $('feedback').hidden=false;$('reveal').hidden=true;
  
  $('next').hidden=false;$('next').textContent=roundFinished(practice())?'회차 결과 보기':'다음 문제';
  const target=$('next');
  target.focus({preventScroll:true});
  const answered=current;
  requestAnimationFrame(()=>{
   if(disposed||view!=='quiz'||current!==answered||host.closest('[hidden]'))return;
   const viewport=window.visualViewport,height=viewport?.height||window.innerHeight;
   $('quiz').style.paddingBottom=Math.ceil(height*.4)+'px';
   const rect=target.getBoundingClientRect();
   window.scrollBy({top:rect.top+rect.height/2-(viewport?.offsetTop||0)-height*.6,behavior:'smooth'});
  });
 }
 function move(delta){
  if(!items.length)return;const s=practice();
  if(delta>0&&roundFinished(s)){
   advancePractice(s);items=practiceItems(s);pos=0;
  }else if(delta>0){
   let target=(pos+1)%items.length;
   for(let step=1;step<=items.length;step++){const i=(pos+step)%items.length;if(!Object.hasOwn(s.answers,items[i].id)){target=i;break;}}
   pos=target;
  }else pos=(pos+delta+items.length)%items.length;
  save();render();focusCurrentAnswer();const opened=current;
  requestAnimationFrame(()=>{
   if(disposed||view!=='quiz'||current!==opened||host.closest('[hidden]'))return;
   (practice().phase==='done'?$('round-complete'):$('question')).scrollIntoView({block:'start',behavior:'smooth'});
  });
 }
 function tables(){
  const dest=$('tables');dest.replaceChildren();
  if(activeBank()==='memory'){
   for(const topic of COMPOSITION_TOPICS){
    const h=document.createElement('h3');h.textContent=topic.title;dest.append(h);
    const wrap=document.createElement('div');wrap.className='table-wrap';
    const table=document.createElement('table'),head=table.createTHead().insertRow();
    for(const label of ['문제','정답']){const th=document.createElement('th');th.textContent=label;head.append(th);}
    const body=table.createTBody();
    for(const id of topic.ids){const q=QUESTIONS.find(q=>q.id===id);if(!q)continue;const row=body.insertRow();row.insertCell().textContent=q.stem;row.insertCell().textContent=q.answer;}
    wrap.append(table);dest.append(wrap);
   }return;
  }
  GROUPS.forEach((g,gi)=>{if($('summary-unit').value!=='all'&&gi!==Number($('summary-unit').value))return;
   const h=document.createElement('h3');h.textContent=g.title;dest.append(h);const wrap=document.createElement('div');wrap.className='table-wrap';const table=document.createElement('table'),head=table.createTHead().insertRow();
   for(const name of g.columns){const th=document.createElement('th');th.scope='col';th.textContent=name;head.append(th);}
   const body=table.createTBody();g.rows.forEach((row,ri)=>{const tr=body.insertRow();tr.id='row-'+gi+'-'+ri;if(highlight?.gi===gi&&highlight?.ri===ri)tr.className='summary-row';for(const text of row)tr.insertCell().textContent=text;});
   wrap.append(table);dest.append(wrap);
  });
 }
 function stats(){
  const qs=QUESTIONS.filter(q=>state.history[q.id]?.attempts).sort((a,b)=>state.history[b.id].wrong-state.history[a.id].wrong);
  $('metrics').textContent='학습 '+qs.length+' / '+QUESTIONS.length+' · 오답 '+qs.reduce((s,q)=>s+state.history[q.id].wrong,0)+'회';const dest=$('stat-items');dest.replaceChildren();
  if(!qs.length)dest.textContent='아직 풀이 기록이 없습니다.';
  for(const q of qs){const b=document.createElement('button');b.type='button';b.className='stat';b.textContent=q.stem+' · 오답 '+state.history[q.id].wrong+' / '+state.history[q.id].attempts+'회';b.onclick=()=>{$('bank').value=q.kind==='memory'?(q.gi<3?'gagam':q.gi===5?'dosing':'memory'):q.kind==='gagam-choice'?'gagam':q.kind;$('type-mc').checked=!!q.options;$('type-short').checked=!q.options;const targetBank=activeBank();units(targetBank+'|'+questionTopic(q,targetBank).key);$('wrong').checked=false;rebuild();pos=items.indexOf(q);select('quiz');};dest.append(b);}
 }
 function select(name){view=name;root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.view===name)));for(const id of ['quiz','summary','stats','reference'])$(id).hidden=id!==name;if(name==='quiz')render();if(name==='summary'){$('summary-unit').hidden=activeBank()==='memory';tables();}if(name==='reference')showReference();if(name==='stats')stats();}
 root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{highlight=null;select(b.dataset.view);});
 $('bank').onchange=()=>{units();rebuild();};
 const changeTypes=()=>{units();rebuild();};$('type-mc').onchange=changeTypes;$('type-short').onchange=changeTypes;$('unit').onchange=rebuild;$('order').onchange=()=>{const s=practice();s.ids=arrange(s.ids);if($('order').value==='ordered')s.ids.sort((a,b)=>QUESTIONS.findIndex(q=>q.id===a)-QUESTIONS.findIndex(q=>q.id===b));save();rebuild();};$('wrong').onchange=rebuild;
 $('restart').onclick=startNewSet;$('new-set').onclick=startNewSet;
 $('shuffle').onclick=()=>{$('order').value='random';const s=practice();s.ids=arrange(s.ids);save();rebuild();};
 $('prior').onclick=()=>move(-1);$('skip').onclick=()=>move(1);$('next').onclick=()=>{if(graded)move(1);};$('next').onkeydown=event=>{if(event.key!=='Enter')return;event.preventDefault();if(!event.repeat&&!event.isComposing&&graded)move(1);};$('reveal').onclick=()=>{if(current?.options)grade(null);else submitShort();};
 const submitShort=()=>{
  const input=Object.fromEntries(['add','remove','reduce'].map(kind=>[kind,$('gagam-'+kind).value]));
  const result=GAGAM_SPECS[current?.id]?gradeGagam(current.id,input):gradeShort(current?.id,$('short-answer').value,current?.grading);if(result)grade(result.correct,null,result);
 };
 $('auto-grade').onclick=submitShort;
 for(const id of ['short-answer','gagam-add','gagam-remove','gagam-reduce'])bindAnswerEnter($(id),submitShort,()=>!disposed&&!graded&&view==='quiz'&&!!current&&!current.options);
 $('related').onclick=()=>{const ref=referencesFor(current)[0];if(ref){referenceDoc=ref.doc;referencePage=ref.page;}referenceZoom=100;select('reference');};
 $('return').onclick=()=>select('quiz');$('summary-unit').onchange=()=>{highlight=null;tables();};

 function showReference(){
  const info=DOCUMENTS[referenceDoc];referencePage=Math.max(1,Math.min(info.pages,referencePage));
  const selector=$('reference-doc');selector.replaceChildren();
  for(const [id,d] of Object.entries(DOCUMENTS)){const o=document.createElement('option');o.value=id;o.textContent=d.title;selector.append(o);}selector.value=referenceDoc;
  const pages=$('reference-page');pages.replaceChildren();
  for(let i=1;i<=info.pages;i++){const o=document.createElement('option');o.value=String(i);o.textContent=i+' / '+info.pages+'쪽';pages.append(o);}pages.value=String(referencePage);
  $('reference-context').textContent=current?'현재 문제: '+current.stem:'족보 PDF 원문';
  const related=$('reference-related');related.replaceChildren();
  for(const ref of referencesFor(current)){const b=document.createElement('button');b.type='button';b.textContent=DOCUMENTS[ref.doc].title+' · 관련 '+ref.page+'쪽';b.onclick=()=>{referenceDoc=ref.doc;referencePage=ref.page;showReference();};related.append(b);}
  $('reference-prior').disabled=referencePage===1;$('reference-next').disabled=referencePage===info.pages;
  $('reference-pdf').href=info.file+'#page='+referencePage;
  $('reference-image').alt=info.title+' '+referencePage+'쪽';
  $('reference-image').style.width=referenceZoom+'%';$('reference-zoom-label').textContent=referenceZoom+'%';
  $('reference-error').hidden=true;$('reference-image').hidden=false;
  $('reference-image').onerror=()=>{$('reference-error').hidden=false;$('reference-image').hidden=true;};
  $('reference-image').src=pageImage(referenceDoc,referencePage);
  $('reference-viewer').scrollTop=0;
 }
 $('reference-doc').onchange=()=>{referenceDoc=$('reference-doc').value;const ref=referencesFor(current).find(r=>r.doc===referenceDoc);referencePage=ref?.page||1;referenceZoom=100;showReference();};
 $('reference-page').onchange=()=>{referencePage=Number($('reference-page').value);showReference();};
 $('reference-prior').onclick=()=>{if(referencePage>1){referencePage--;showReference();}};
 $('reference-next').onclick=()=>{if(referencePage<DOCUMENTS[referenceDoc].pages){referencePage++;showReference();}};
 $('reference-zoom-out').onclick=()=>{referenceZoom=Math.max(75,referenceZoom-25);showReference();};
 $('reference-zoom-in').onclick=()=>{referenceZoom=Math.min(250,referenceZoom+25);showReference();};
 $('reference-fit').onclick=()=>{referenceZoom=100;showReference();};
 $('reference-return').onclick=()=>{
  view='quiz';root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.view==='quiz')));
  for(const id of ['quiz','summary','stats','reference'])$(id).hidden=id!=='quiz';
 };

 const online=()=>{void flush();};window.addEventListener('online',online);
 rebuild();if(pending)void flush();
 return {flush,dispose(){disposed=true;window.removeEventListener('online',online);root.replaceChildren();}};
}

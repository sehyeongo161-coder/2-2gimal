import {mock} from './bangjae-mock.js?v=20261216-newline';
import { FORMULAS, HERB_HANJA } from './bangjae-final-data.js?v=20261213-latest-hanja';
import { initializeApp, getApps, getApp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/12.19.0/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';
const $ = id => document.getElementById(id);
const appleTouchKeyboard=(/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1));
const host = $('bangjae-area');
const ALIAS = {
  '생건지황':['건지황','생지황'], '소맥':['밀'], '이당':['교이'],
  '자감초':['감초','구감초','자감초'], '생황기':['황기'],
  '당귀미':['당귀수'], '흑강':['포강'], '반하곡':['반하국'],
  '형개수':['형개'], '백복신':['복신'], '회우슬':['우슬'],
  '생대자석':['대자석'], '생용골':['용골'], '생모려':['모려'],
  '생귀판':['귀판'], '생백작약':['백작약'], '생맥아':['맥아'],
  '인진호':['인진'], '구등':['조구등'], '호마':['호마인'],
  '선퇴':['선태'], '초결명':['결명자'], '감국':['국화'],
  '백질려':['질려'], '축사':['사인','축사인'], '아교주':['아교']
};
Object.assign(ALIAS,{
  '보골지':['파고지'],'백강잠':['강잠','백잠'],'구판':['귀판'],
  '자석':['대자석'],'진구':['진교'],'사인':['축사','축사인'],
  '아교':['아교주'],
  '건갈':['갈근'],'파고지':['보골지'],'건소엽':['소엽','자소엽'],
  '적작':['적작약'],'구인':['지룡'],'백복':['백복령'],
  '백잠':['백강잠','강잠'],'선각':['선퇴','선태'],
  '강잠':['백강잠'],'생자석':['생대자석','대자석'],
  '생백작':['생백작약','백작약']
});
const EXTRA_HANJA = {
  '건갈':'乾葛','파고지':'破故紙','건소엽':'乾蘇葉','적작':'赤芍',
  '구인':'蚯蚓','조금':'條芩','백복':'白茯','백잠':'白蠶','선각':'蟬殼',
  '강잠':'殭蠶','생자석':'生赭石','생백작':'生白芍',
  '용담초':'龍膽草', '생건지황':'生乾地黃','소맥':'小麥','이당':'飴糖',
  '반하곡':'半夏麯','자소자':'紫蘇子','당귀미':'當歸尾',
  '생황기':'生黃芪','흑강':'黑薑','아교주':'阿膠珠','호마':'胡麻',
  '선퇴':'蟬蛻','형개수':'荊芥穗','회우슬':'懷牛膝',
  '생대자석':'生赭石','생용골':'生龍骨','생모려':'生牡蠣',
  '생귀판':'生龜板','생백작약':'生白芍','천련자':'川練子',
  '인진호':'茵蔯蒿','생맥아':'生麥芽','석결명':'石決明',
  '초결명':'草決明','백질려':'白蒺藜','조각자':'皂角刺',
  '천산갑':'穿山甲','과루인':'瓜蔞仁','동과자':'冬瓜子',
  '축사':'縮砂','계심':'桂心','백복신':'白茯神','소목':'蘇木',
  '대자석':'代赭石','구등':'鉤藤','감국':'甘菊','패모':'貝母',
  '자감초':'炙甘草','형개수':'荊芥穗'
};
Object.assign(HERB_HANJA, EXTRA_HANJA);
if (host) {
  const app=getApps().length?getApp():initializeApp(firebaseConfig);
  const quizAuth=getAuth(app),quizDb=getFirestore(app);
  const CLOUD_PROGRESS_ID='final-2026-bangjae-v1';
  const FORMULA_IDS=new Set(FORMULAS.map(q=>q.id));
  const feedbackStyle=document.createElement('style');
  feedbackStyle.textContent=`
    #bangjae-area :is(#bj-feedback,#bj-answer-graded) span{word-break:keep-all;overflow-wrap:anywhere}
    #bangjae-area .bj-herb-correct{color:#175cc4!important;-webkit-text-fill-color:#175cc4;font-weight:750}
    #bangjae-area .bj-herb-wrong{color:#c52e36!important;-webkit-text-fill-color:#c52e36;font-weight:750}
    #bangjae-area .bj-herb-missing{color:#16803c!important;-webkit-text-fill-color:#16803c;font-weight:750}
    #bj-answer-graded{width:100%;padding:10px 14px;min-height:48px;border:1px solid #cbd9e9;border-radius:11px;background:#f5f8fc;font-size:16px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}
    #bj-answer-graded .bj-herb-wrong{text-decoration:underline;text-decoration-style:wavy;text-underline-offset:4px}
    #bangjae-area .bj-color-key{font-size:13px;margin:10px 0}
    #bangjae-area #bj-question [hidden]{display:none!important}
    #bangjae-area .bj-paper-grid{display:flex;flex-wrap:wrap;gap:10px 16px;margin:14px 0 18px}
    #bangjae-area .bj-paper-grid>div{display:grid;justify-items:center;min-width:64px;gap:3px}
    #bangjae-area .bj-paper-grid b{font:600 clamp(23px,3vw,29px)/1.35 "Noto Serif CJK KR","Batang",serif;color:#193b69;white-space:nowrap}
    #bangjae-area .bj-paper-grid small{font-size:14px;color:#52647b}
    #bangjae-area .bj-pass,#bangjae-area .bj-fail{flex:1;min-height:48px;color:white;font-weight:700;border:0}
    #bangjae-area .bj-pass{background:#14734f}
    #bangjae-area .bj-fail{background:#b53540}
    #bj-number-strip[hidden]{display:none!important}
    #bj-mnemonic{margin-top:14px;padding-top:10px;border-top:1px solid #cbd9e9}
    #bj-mnemonic summary{cursor:pointer;font-size:14px;font-weight:700}
    #bj-mnemonic .bj-cues{display:flex;flex-wrap:wrap;gap:14px clamp(6px,1.3vw,14px);margin:12px 0 6px;align-items:flex-start}
    #bj-mnemonic .bj-cue{display:grid;grid-template-rows:var(--bj-prefix) auto auto;justify-items:center;text-align:center;font-size:16px;line-height:1.22;color:#cb2639;font-weight:600;min-width:1.18em}
    #bj-mnemonic .bj-cue>span{writing-mode:vertical-rl;text-orientation:upright;white-space:nowrap;letter-spacing:0;color:inherit}
    #bj-mnemonic .bj-cue>span:first-child{align-self:end}
    #bj-mnemonic .bj-cue>b{font-size:19px;line-height:1.45;color:#144bdb;font-weight:800;white-space:nowrap}
    #bj-answer-graded,#bj-title{scroll-margin-top:20px}
    #bangjae-area .feedback-good{color:#175cc4}
  `;
  host.innerHTML = [
    '<div class="summary-card"><div class="summary-title"><strong>방제학 · 실습 처방 구성</strong>',
    '<div class="summary-metrics"><span id="bj-progress"></span><span id="bj-attempts"></span></div></div>',
    '<div class="track"><div id="bj-bar" class="track-fill"></div></div></div>',
    '<div class="content-card"><nav class="section-nav" aria-label="방제학 학습 화면">',
    '<button class="bj-view" data-bj-view="quiz" aria-current="true">퀴즈</button>',
    '<button class="bj-view" data-bj-view="list" aria-current="false">전체 목록</button>',
    '<button class="bj-view" data-bj-view="stats" aria-current="false">내 오답 통계</button><button class="bj-view" data-bj-view="mock" aria-current="false">모의고사</button></nav><section id="bj-mock" hidden></section>',
    '<section id="bj-quiz"><div class="study-head"><div><h2>처방 구성 암기</h2>',
    '<p class="muted" style="font-size:13px">61~100번 · 40개 처방 · 40문항</p></div></div>',
    '<div class="controls"><label class="checkbox"><input type="checkbox" id="bj-paper">A4 손글씨</label><select id="bj-order" aria-label="문제 순서"><option value="ordered">순서대로</option>',
    '<option value="random">무작위</option></select>',
    '<label class="checkbox"><input type="checkbox" id="bj-wrong">오답만</label>',
    '<button type="button" id="bj-refresh" class="summary-action" title="정답·오답과 누적 풀이 기록을 모두 초기화하고 처음부터 시작">↻ 기록 초기화</button>',
    '<button type="button" id="bj-shuffle" class="summary-action" title="문제 순서 섞기 · 풀이 기록 유지">⇄ 셔플</button>',
    '</div>',
    '<p id="bj-cloud-warning" class="support" style="color:#a43932;font-size:12px" hidden></p>',
    '<div id="bj-empty" class="empty" hidden><h3>풀 문제가 없습니다.</h3>',
    '<p>오답만 필터를 해제해 주세요.</p></div>',
    '<div id="bj-question"><nav id="bj-number-strip" class="bj-number-strip" aria-label="처방 번호 바로가기"></nav>',
    '<div class="question-head"><span id="bj-position" class="question-count"></span>',
    '<div class="question-navigation"><button type="button" id="bj-prior">← 이전</button>',
    '<button type="button" id="bj-skip">다음 →</button></div></div>',
    '<h3 id="bj-title" class="question-number"></h3><div id="bj-source" class="question-meta"></div>',
    '<p id="bj-instructions" class="muted" style="font-size:14px;margin:14px 0">구성 약재를 입력해 주세요. 순서는 자유롭고, 쉼표·공백으로 구분합니다.</p>',
    appleTouchKeyboard?'<textarea id="bj-answer" class="apple-ime-answer" rows="1" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="구성 약재 입력" placeholder="예: 황기 당귀 백출 감초"></textarea>':'<input id="bj-answer" type="text" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="구성 약재 입력" placeholder="예: 황기 당귀 백출 감초">',
    '<div class="answer-actions"><button class="primary" type="button" id="bj-check">채점하기</button>',
    '<button type="button" id="bj-reveal">정답 보기</button>',
    '<button class="primary" type="button" id="bj-next" hidden>다음 문제 →</button></div>',
    '<div class="answer-feedback" id="bj-feedback" hidden aria-live="polite"></div></div></section>',
    '<section id="bj-list" hidden><div class="list-top"><h2>전체 처방</h2>',
    '<span class="muted">40개 처방 · 40문항</span></div><div id="bj-list-items" class="clauses-list"></div></section>',
    '<section id="bj-stats" hidden><h2>내 오답 통계</h2><div id="bj-metrics" class="stats-summary"></div>',
    '<div id="bj-stats-items" class="stats-list"></div></section>',
    '</div>'
  ].join('');
  host.prepend(feedbackStyle);
  // PDF order. A dot separates a red prefix from the blue cue. Brackets mark whole cues.
  const bjMnemonics={
  "61": "택사 시호 용담초 차전자 목통 적복령 치자 생지황 감초 → 황금 당귀",
  "62": "지골피 감초 상백피",
  "63": "당귀 숙지황 황.백 생지황 황.연(련) 황.기 황.금",
  "64": "[활석] [감초]",
  "65": "당귀 진피 오미자 승마 황.기 인삼 맥문동 택사 신곡 청피 감초 백.출 → 건.갈 → 창출 황.백",
  "66": "[산조인] 천궁 지모 감초 복령",
  "67": "황.련 석창포 인삼 당귀 단삼 오미자 천문동 맥문동 백자인 원지 길경 생.건지황 현삼 백복신 산조인",
  "68": "대조 감초 [소맥]",
  "69": "백.출 생지황 자.감초 당귀 진피 지모 황.백 숙지황 맥문동 백작.약",
  "70": "계지 모려 생.강 용골 백작.약 대조 감초",
  "71": "자.감초 백.출 건강 [인삼]",
  "72": "생.강 대조 인삼 [오수유]",
  "73": "작약 이당 대조 계지 생.강 감초",
  "74": "방풍 황.기 [백출]",
  "75": "보골지 육두구 오미자 오수유",
  "76": "천궁 창출 향부자 신곡 [치자]",
  "77": "[반하] [후박] 복령 생.강 소엽",
  "78": "생.강 당귀 육계 소.회향 복령 오약 침향 구기자",
  "79": "당귀 후박 진피 감초 자소자 육계 전호 [반하곡]",
  "80": "대자석 선복화 반하 생.강 인삼 대조 감초",
  "81": "홍화 소목 육계 오약 감초 향부자 도인 적작약 당귀미",
  "82": "[천궁] 길.경 지.실 당귀 도인 홍화 시호 생지황 감초 우.슬 적작약",
  "83": "[천궁] 도인 적작약 홍화 지.룡 尾 당귀미 황.기",
  "84": "천궁 도인 감초 흑강 당귀",
  "85": "진피 천궁 백작.약 사인 감초 소엽 → 당귀 숙지황 백.출 조.금",
  "86": "애엽 아.교 숙지황 천궁 감초 당귀",
  "87": "곽향 인삼 백복.령 선각 천궁 후박 진피 감초 → 방풍 백강.잠 강.활 형개",
  "88": "천궁 박하 → 감초 방풍 백지 세신 강.활 형개수",
  "89": "[백부자] 백.강잠 전갈",
  "90": "맥아 현삼 용골 모려 인진.호 감초 자석 → 백작.약 구판 천문동 천.련자 회우슬",
  "91": "우슬 황.금 치자 구등 천마 익모초 석결명 두충 → 야교등 상기생 복신",
  "92": "대조 전호 [행인] 길경 감초 → 생.강 진피 → 소엽 복령 반하 지각",
  "93": "대조 갱미 인삼 맥문동 → 반하 감초",
  "94": "백작.약 오약 [천마] [남성] 방풍 지각 진피 → 형개 반하 감초 청피 [백지] → 독활 강.활 천.궁 → 길경",
  "95": "인삼 천궁 방풍 방기 마황 감초 → [부자] 황.금 백작.약 육계 [행인] 생강 대조",
  "96": "창출 황.금 구기자 독활 당귀 시호 지골피 석고 진구 강.활 백작.약 천궁 지모 육계 지각 인삼 황.기 → 국화 감초 생지황 방풍 만형자 세신 두충 마황 박하 [백지]",
  "97": "초결명 길경 형개 당귀미 천궁 만형자 황.련 연교 → 적작약 국화 감초 방풍 생지황 강.활 → 황.금 박하 치자 석고 → [백질려]",
  "98": "방풍 금은화 천산.갑 천화.분 대황 감초 패모 [백지] → 몰약 유향 적작약 당귀미 조각자 진피",
  "99": "당귀 진피 백.출 인삼 백복.령 감초 황.기 백작.약 [금은화] [연교] ~ [백지]",
  "100": "목단피 대황 도인 망초 과루인"
};
  function showMnemonic(panel,num){
    if(!bjMnemonics[num])return;
    const box=document.createElement('details');
    box.id='bj-mnemonic';box.open=true;
    const label=document.createElement('summary');
    label.textContent='처방 암기법';
    const grid=document.createElement('div');grid.className='bj-cues';
    const parts=bjMnemonics[num].split(' ').map(token=>{
      const [above,rest]=token.includes('.')?token.split('.'):['',token];
      if(rest.startsWith('['))return ['',rest.slice(1,-1),''];
      if(rest==='연(련)')return [above,rest,''];
      return [above,rest[0],rest.slice(1)];
    });
    grid.style.setProperty('--bj-prefix',Math.max(...parts.map(p=>p[0].length))*1.22+'em');
    for(const [above,cue,below] of parts){
      const item=document.createElement('span');item.className='bj-cue';
      for(const [tag,value] of [['span',above],['b',cue],['span',below]]){
        const el=document.createElement(tag);el.textContent=value;item.append(el);
        if(value==='尾')el.style.color='inherit';
      }
      grid.append(item);
    }
    box.append(label,grid);panel.append(box);
  }
  const gradedAnswer=document.createElement('div');
  gradedAnswer.id='bj-answer-graded';gradedAnswer.hidden=true;
  gradedAnswer.setAttribute('role','group');gradedAnswer.setAttribute('aria-label','내 답안 채점 결과');
  $('bj-answer').after(gradedAnswer);
  const normalize = text => String(text || '').normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
  const escape = text => String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  function options(name) {
    const names = [name, ...(ALIAS[name] || [])];
    for (const n of [...names]) if (HERB_HANJA[n]) names.push(HERB_HANJA[n]);
    const forms=[...names];
    for(const n of names){forms.push(n.replaceAll('茯苓','茯笭'),n.replaceAll('茯笭','茯苓'),n.replaceAll('玄蔘','玄參'),n.replaceAll('玄參','玄蔘'),n.replaceAll('川練子','川楝子'),n.replaceAll('川楝子','川練子'),n.replaceAll('栢','柏'),n.replaceAll('柏','栢'));}
    return forms.map(normalize);
  }
  function matches(answer, herb) {
    return herb.split('/').some(opt => options(opt).includes(normalize(answer)));
  }
  const tokenList = s => String(s).split(/[\s,，、;；·ㆍ]+/).map(x=>x.trim()).filter(Boolean);
  // Firebase UID별 저장. 기존 이름 기반 localStorage 기록도 최초 동기화 시 병합합니다.
  const storeKey=()=> 'final-2026-bangjae-v2:'+userId;
  const legacyKey=()=>{
    const name=$('account-name')?.textContent.trim();
    return name?'final-2026-bangjae-v1:'+name:null;
  };
  let history={},order=FORMULAS.map(q=>q.id),position=0,graded=false,view='quiz';
  let resetAt=0,setStartedAt=0,setNumber=1,shownQuestion=null;
  let userId='',ready=false,loading=null,saveTimer=null,saveChain=Promise.resolve(),revision=0,pendingUpload=false;
  const cloudRef=id=>doc(quizDb,'users',id,'progress',encodeURIComponent(CLOUD_PROGRESS_ID));
  const navigationKey=()=>storeKey()+':navigation';
  function rememberNavigation(q){
    if(!ready||!userId||quizAuth.currentUser?.uid!==userId)return;
    try{
      localStorage.setItem(navigationKey(),JSON.stringify({
        paper:$('bj-paper').checked,random:$('bj-order').value==='random',order,position,current:q?.id,
        wrong:$('bj-wrong').checked,round:setStartedAt
      }));
    }catch{}
  }
  function restoreNavigation(){
    let saved;
    try{saved=JSON.parse(localStorage.getItem(navigationKey()))}catch{}
    $('bj-paper').checked=saved?.paper===true;
    const random=saved?.random===true;
    $('bj-order').value=random?'random':'ordered';
    $('bj-wrong').checked=false;
    order=FORMULAS.map(q=>q.id);position=0;
    const valid=saved?.round===setStartedAt && Array.isArray(saved.order)
      && saved.order.length===FORMULA_IDS.size && new Set(saved.order).size===FORMULA_IDS.size
      && saved.order.every(id=>FORMULA_IDS.has(id));
    if(!valid){if(random)shuffled();return;}
    if(random)order=saved.order;
    $('bj-wrong').checked=saved.wrong===true;
    const items=sequence();
    const index=items.findIndex(q=>q.id===saved.current);
    position=index>=0?index:Math.max(0,Math.min(items.length-1,Number.isInteger(saved.position)?saved.position:0));
  }
  function unpackHistory(raw){
    try{
      const data=typeof raw==='string'?JSON.parse(raw):raw;
      if(!data||typeof data!=='object'||Array.isArray(data))return {};
      const records=data.history&&typeof data.history==='object'&&!Array.isArray(data.history)?data.history:data;
      return Object.fromEntries(Object.entries(records).filter(([key,entry])=>
        FORMULA_IDS.has(key)&&entry&&typeof entry==='object'&&!Array.isArray(entry)&&Number(entry.attempts)>0));
    }catch{return {}}
  }
  function resetTime(raw){
    try{const data=typeof raw==='string'?JSON.parse(raw):raw;return Math.max(0,Number(data?.resetAt)||0)}catch{return 0}
  }
  function mergeSet(raw){
    try{
      const data=typeof raw==='string'?JSON.parse(raw):raw,round=data?.round;
      const started=Number(round?.startedAt),number=Number(round?.number);
      if(Number.isFinite(started)&&started>=resetAt&&started>=setStartedAt&&Number.isInteger(number)&&number>=1){
        if(started>setStartedAt){setStartedAt=started;setNumber=number;}
        else setNumber=Math.max(setNumber,number);
      }
    }catch{}
  }
  function roundRecord(q){
    const entry=history[q.id];
    return entry&&Number(entry.lastAt||0)>setStartedAt?entry:null;
  }
  function allCorrect(){return FORMULAS.every(q=>roundRecord(q)?.lastCorrect===true);}
  function mergeHistory(...sources){
    const merged={};
    for(const source of sources){
      for(const [key,entry] of Object.entries(source||{})){
        if(!FORMULA_IDS.has(key)||!entry||(resetAt>0&&Number(entry.lastAt||0)<=resetAt))continue;
        if(!merged[key]||Number(entry.lastAt||0)>=Number(merged[key].lastAt||0))merged[key]={...entry};
      }
    }
    return merged;
  }
  function localHistory(key){
    if(!key)return {};
    try{const raw=localStorage.getItem(key)||'null';resetAt=Math.max(resetAt,resetTime(raw));mergeSet(raw);return unpackHistory(raw)}catch{return {}}
  }
  function keepLocal(){
    if(!userId)return;
    try{localStorage.setItem(storeKey(),JSON.stringify({history,resetAt,round:{startedAt:setStartedAt,number:setNumber},updatedAt:Date.now()}))}catch{}
  }
  function warning(text=''){
    const el=$('bj-cloud-warning');el.hidden=!text;el.textContent=text;
  }
  function save(){
    if(!userId||!ready)return;
    revision++;pendingUpload=true;keepLocal();
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{void flushSave()},650);
  }
  function flushSave(){
    clearTimeout(saveTimer);
    if(!userId||!ready||!pendingUpload)return saveChain;
    const savingUid=userId;
    saveChain=saveChain.catch(()=>{}).then(async()=>{
      if(quizAuth.currentUser?.uid!==savingUid)return;
      const seenRevision=revision,ref=cloudRef(savingUid);
      const snap=await getDoc(ref);
      if(quizAuth.currentUser?.uid!==savingUid)return;
      const remotePayload=snap.exists()?snap.data().payload:null;
      resetAt=Math.max(resetAt,resetTime(remotePayload));mergeSet(remotePayload);
      history=mergeHistory(unpackHistory(remotePayload),history);
      keepLocal();
      await setDoc(ref,{payload:JSON.stringify({schema:3,history,resetAt,round:{startedAt:setStartedAt,number:setNumber},updatedAt:Date.now()}),updatedAt:serverTimestamp()});
      if(revision===seenRevision)pendingUpload=false;
      warning();metrics();
      if(!host.hidden&&view==='quiz')renderNumberStrip(currentQuestion());
    }).catch(error=>{
      console.warn('방제학 Firebase 저장:',error);
      warning('Firebase 동기화 실패 · 현재 기기에 저장되었습니다. 연결이 복구되면 다시 시도합니다.');
    });
    return saveChain;
  }
  async function load(){
    const activeUid=quizAuth.currentUser?.uid;
    if(!activeUid)return;
    if(loading)return loading;
    userId=activeUid;ready=false;
    const browserHistory=localHistory(storeKey()),previousHistory=localHistory(legacyKey());
    history=mergeHistory(previousHistory,browserHistory);
    loading=(async()=>{
      let remoteHistory={},cloudAvailable=false;
      try{
        const snap=await getDoc(cloudRef(activeUid));
        const remotePayload=snap.exists()?snap.data().payload:null;
        resetAt=Math.max(resetAt,resetTime(remotePayload));mergeSet(remotePayload);
        remoteHistory=unpackHistory(remotePayload);
        cloudAvailable=true;warning();
      }catch(error){
        console.warn('방제학 Firebase 조회:',error);
        warning('Firebase 동기화 실패 · 현재 기기에 저장되었습니다. 연결이 복구되면 다시 시도합니다.');
      }
      if(quizAuth.currentUser?.uid!==activeUid)return;
      history=mergeHistory(previousHistory,browserHistory,remoteHistory);
      restoreNavigation();ready=true;keepLocal();
      if(cloudAvailable&&(resetAt>0||Object.keys(history).some(key=>JSON.stringify(history[key])!==JSON.stringify(remoteHistory[key]))))save();
      if(!host.hidden){if(view==='quiz'&&allCorrect())startNextSet();else selectView(view);}
    })();
    try{await loading}finally{loading=null}
  }
  function sequence(){
    const onlyWrong=$('bj-wrong').checked;
    return order.map(id=>FORMULAS.find(q=>q.id===id)).filter(q=>q && (!onlyWrong || roundRecord(q)?.lastCorrect===false));
  }
  function currentQuestion(){if(graded&&shownQuestion)return shownQuestion;const items=sequence();position=Math.min(position,Math.max(0,items.length-1));return items[position]||null}
  function metrics(){
    const attempted=FORMULAS.filter(q=>(history[q.id]?.attempts||0)>0);
    const correct=FORMULAS.filter(q=>roundRecord(q)?.lastCorrect===true).length;
    const attempts=attempted.reduce((n,q)=>n+history[q.id].attempts,0);
    const wrong=attempted.reduce((n,q)=>n+(history[q.id].wrong||0),0);
    $('bj-progress').textContent=setNumber+'세트 · 정답 '+correct+' / '+FORMULAS.length;
    $('bj-attempts').textContent='누적 '+attempts+'회';
    $('bj-bar').style.width=(correct/FORMULAS.length*100)+'%';
    return {attempted:attempted.length,correct,attempts,wrong};
  }
  function displayNumber(q){
    const same=FORMULAS.filter(item=>item.num===q.num);
    if(same.length===1)return String(q.num);
    return q.num+'-'+(same.findIndex(item=>item.id===q.id)+1);
  }
  function renderNumberStrip(current){
    const strip=$('bj-number-strip');
    strip.replaceChildren();
    strip.hidden=$('bj-order').value==='random';
    if(strip.hidden)return;
    const available=sequence();
    for(const q of FORMULAS){
      const button=document.createElement('button');
      const label=displayNumber(q);
      button.type='button';
      const result=roundRecord(q);
      const resultClass=result?.attempts>0?(result.lastCorrect===true?' is-correct':' is-wrong'):'';
      const resultText=result?.attempts>0?(result.lastCorrect===true?' · 최근 정답':' · 최근 오답'):'';
      button.className='bj-number'+resultClass+(current?.id===q.id?' is-current':'');
      button.textContent=label;
      button.disabled=!available.some(item=>item.id===q.id);
      button.title=(q.source?label+' · '+q.name+' · '+q.source:label+' · '+q.name)+resultText;
      button.setAttribute('aria-label',button.title);
      if(current?.id===q.id)button.setAttribute('aria-current','step');
      button.onclick=()=>{
        const index=available.findIndex(item=>item.id===q.id);
        if(index<0)return;
        position=index;renderQuiz();
      };
      strip.append(button);
    }
    const currentButton=strip.querySelector('[aria-current="step"]');
    if(currentButton){
      const left=currentButton.offsetLeft-(strip.clientWidth-currentButton.offsetWidth)/2;
      strip.scrollTo({left:Math.max(0,left),behavior:'instant'});
    }
  }
  function renderQuiz(){
    graded=false;
    metrics();
    const items=sequence(), q=currentQuestion();shownQuestion=q;
    rememberNavigation(q);
    $('bj-question').hidden=!q; $('bj-empty').hidden=!!q;
    $('bj-paper').disabled=!ready;
    $('bj-order').disabled=!ready;$('bj-wrong').disabled=!ready;
    $('bj-refresh').disabled=!ready;$('bj-shuffle').disabled=!ready||!q;
    if(!q)return;
    renderNumberStrip(q);
    $('bj-position').textContent=(position+1)+' / '+items.length;
    $('bj-title').textContent=q.name+' ('+q.hanja+')';
    $('bj-source').textContent=q.source?'출전 · '+q.source:'실습시험 처방';
    if(document.activeElement===$('bj-answer'))$('bj-answer').blur();
    $('bj-answer').hidden=false;gradedAnswer.hidden=true;gradedAnswer.replaceChildren();
    $('bj-answer').value=''; $('bj-answer').disabled=!ready;
    $('bj-check').disabled=!ready;$('bj-reveal').disabled=!ready;
    $('bj-feedback').hidden=true; $('bj-feedback').replaceChildren();
    $('bj-check').hidden=false;$('bj-reveal').hidden=false;$('bj-next').hidden=true;$('bj-next').textContent='다음 문제 →';
    const paper=$('bj-paper').checked;
    $('bj-instructions').textContent=paper?'A4에 구성 약재를 한자로 쓴 뒤 정답과 비교해 주세요. 맞았어요 또는 틀렸어요를 누르면 다음 문제로 넘어갑니다.':'구성 약재를 입력해 주세요. 순서는 자유롭고, 쉼표·공백으로 구분합니다.';
    $('bj-answer').hidden=paper;$('bj-check').hidden=paper;
    $('bj-reveal').classList.toggle('primary',paper);
    $('bj-prior').disabled=items.length<=1; $('bj-skip').disabled=items.length<=1;
    graded=false;
  }
  function herbLabel(value){
    return value.split('/').map(name=>{
      const hanja=Object.prototype.hasOwnProperty.call(HERB_HANJA,name) && HERB_HANJA[name];
      return hanja ? name+'('+hanja+')' : name;
    }).join(' 또는 ');
  }
  function herbSpan(text,correct,missing=false){
    const span=document.createElement('span');
    span.className=correct?'bj-herb-correct':missing?'bj-herb-missing':'bj-herb-wrong';
    span.textContent=text;span.title=correct?'맞은 약재':missing?'추가해야 할 약재':'잘못 입력한 약재';
    return span;
  }
  function resultRow(parent,label,items){
    const node=document.createElement('div');node.className='result-row';
    const cap=document.createElement('strong');cap.textContent=label;
    const val=document.createElement('div');val.style.fontFamily='Pretendard,sans-serif';val.style.fontSize='15px';
    items.forEach((item,i)=>{if(i)val.append(document.createTextNode(' · '));val.append(herbSpan(item.text,item.correct,item.missing));});
    node.append(cap,val);parent.append(node);
  }
  function scrollQuizTo(element){
    const question=currentQuestion(),wasGraded=graded;
    const run=()=>{if(!host.hidden&&view==='quiz'&&currentQuestion()===question&&graded===wasGraded)
      element.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});};
    requestAnimationFrame(run);
    if(appleTouchKeyboard)setTimeout(run,320);
  }
  function showPaperAnswer(){
    if(!ready||graded||!$('bj-paper').checked||quizAuth.currentUser?.uid!==userId)return;
    const q=shownQuestion,panel=$('bj-feedback');
    if(!q||!panel.hidden)return;
    const title=document.createElement('strong');
    title.textContent=q.name+' · 정답 구성 ('+q.herbs.length+'미)';
    const grid=document.createElement('div');grid.className='bj-paper-grid';
    for(const herb of q.herbs){
      const cell=document.createElement('div');
      const big=document.createElement('b'),small=document.createElement('small');
      big.textContent=herb.split('/').map(n=>HERB_HANJA[n]||n).join(' / ');
      small.textContent=herb.replace('/',' 또는 ');
      cell.append(big,small);grid.append(cell);
    }
    const actions=document.createElement('div');actions.className='answer-actions';
    for(const correct of [true,false]){
      const button=document.createElement('button');button.type='button';
      button.className=correct?'bj-pass':'bj-fail';
      button.textContent=correct?'○ 맞았어요':'× 틀렸어요';
      button.onclick=()=>{
        if(!ready||graded||!$('bj-paper').checked||shownQuestion!==q||!panel.contains(button)||quizAuth.currentUser?.uid!==userId)return;
        recordGrade(q,correct,false);
        advance();
      };
      actions.append(button);
    }
    panel.replaceChildren(title,grid,actions);
    showMnemonic(panel,q.num);
    $('bj-reveal').hidden=true;panel.hidden=false;
    scrollQuizTo($('bj-title'));
  }
  function recordGrade(q,correct,reveal){
    const prev=history[q.id]||{attempts:0,wrong:0,reveals:0};
    history[q.id]={attempts:prev.attempts+1,wrong:prev.wrong+(correct?0:1),
      reveals:prev.reveals+(reveal?1:0),lastCorrect:correct,lastAt:Math.max(Date.now(),resetAt+1,setStartedAt+1)};
    save();metrics();renderNumberStrip(q);graded=true;
  }
  function grade(reveal=false){
    if($('bj-paper').checked)return;
    if(graded||!ready||quizAuth.currentUser?.uid!==userId)return;
    const q=currentQuestion();if(!q)return;
    const raw=$('bj-answer').value,tokens=tokenList(raw),remaining=tokens.map((text,index)=>({text,index})),missing=[],matchedIndices=new Set(),matchedHerbs=new Set();
    for(const herb of q.herbs){
      const idx=remaining.findIndex(v=>matches(v.text,herb));
      if(idx>=0){matchedIndices.add(remaining[idx].index);matchedHerbs.add(herb);remaining.splice(idx,1);}else missing.push(herb);
    }
    const correct=!reveal&&missing.length===0&&remaining.length===0;
    const panel=$('bj-feedback');panel.replaceChildren();
    const heading=document.createElement('h3');heading.className=correct?'feedback-good':'feedback-bad';
    heading.textContent=correct?'O · 정답':reveal?'정답 확인':'X · 오답';panel.append(heading);
    const key=document.createElement('p');key.className='bj-color-key';
    key.append(herbSpan('파랑: 맞은 약재',true),document.createTextNode(' · '),herbSpan('빨강: 틀린 약재',false),document.createTextNode(' · '),herbSpan('초록: 추가할 약재',false,true));panel.append(key);
    resultRow(panel,'정답 구성 ('+q.herbs.length+'미)',q.herbs.map(text=>({text:herbLabel(text),correct:matchedHerbs.has(text),missing:!matchedHerbs.has(text)})));
    if(missing.length)resultRow(panel,'빠진 약재',missing.map(text=>({text:herbLabel(text),correct:false,missing:true})));
    if(remaining.length)resultRow(panel,'잘못 입력한 약재',remaining.map(item=>({text:herbLabel(item.text),correct:false})));
    let tokenIndex=0;gradedAnswer.replaceChildren();
    for(const part of raw.split(/([\s,，、;；·ㆍ]+)/)){
      if(!part)continue;
      gradedAnswer.append(/^[\s,，、;；·ㆍ]+$/.test(part)?document.createTextNode(part):herbSpan(herbLabel(part),matchedIndices.has(tokenIndex++)));
    }
    if(!tokens.length)gradedAnswer.textContent='입력한 답안이 없습니다.';
    $('bj-answer').hidden=true;gradedAnswer.hidden=false;
    showMnemonic(panel,q.num);
    panel.hidden=false;
    recordGrade(q,correct,reveal);
    $('bj-answer').disabled=true;$('bj-check').hidden=true;$('bj-reveal').hidden=true;
    $('bj-next').textContent=allCorrect()?(setNumber+1)+'세트 시작 →':'다음 문제 →';
    $('bj-next').hidden=false;$('bj-next').focus({preventScroll:true});
    scrollQuizTo(gradedAnswer);
  }
  function move(delta){
    const items=sequence();if(!items.length)return;
    position=(position+delta+items.length)%items.length;renderQuiz();
    scrollQuizTo($('bj-title'));
    if($('bj-paper').checked){$('bj-reveal').focus({preventScroll:true});return;}
    if(!host.hidden&&view==='quiz'){
      if(appleTouchKeyboard){const q=currentQuestion();setTimeout(()=>{if(!host.hidden&&view==='quiz'&&!graded&&currentQuestion()===q&&(document.activeElement===document.body||document.activeElement===$('bj-next'))) $('bj-answer').focus({preventScroll:true});},60);}
      else $('bj-answer').focus({preventScroll:true});
    }
  }
  function focusNextAnswer(){
    scrollQuizTo($('bj-title'));
    if($('bj-paper').checked){$('bj-reveal').focus({preventScroll:true});return;}
    if(!host.hidden&&view==='quiz'){
      if(appleTouchKeyboard){const q=currentQuestion();setTimeout(()=>{if(!host.hidden&&view==='quiz'&&!graded&&currentQuestion()===q)$('bj-answer').focus({preventScroll:true});},60);}
      else $('bj-answer').focus({preventScroll:true});
    }
  }
  function startNextSet(){
    setStartedAt=Math.max(Date.now(),setStartedAt+1,resetAt+1,...Object.values(history).map(h=>Number(h.lastAt||0)+1));
    setNumber++;$('bj-wrong').checked=false;
    if($('bj-order').value==='random')shuffled();else order=FORMULAS.map(q=>q.id);
    position=0;save();renderQuiz();focusNextAnswer();
  }
  function advance(){
    if(!ready||!graded)return;
    if(allCorrect()){startNextSet();return;}
    const displayed=shownQuestion,all=order.map(id=>FORMULAS.find(q=>q.id===id)).filter(Boolean);
    const pending=all.filter(q=>roundRecord(q)?.lastCorrect!==true);
    const untried=pending.filter(q=>!roundRecord(q));
    if(!untried.length)$('bj-wrong').checked=true;
    else if($('bj-wrong').checked&&!sequence().length)$('bj-wrong').checked=false;
    let available=sequence().filter(q=>roundRecord(q)?.lastCorrect!==true);
    if(!available.length){$('bj-wrong').checked=false;available=untried.length?untried:pending;}
    const fresh=available.filter(q=>!roundRecord(q));
    const eligible=new Set((fresh.length?fresh:available).map(q=>q.id));
    const start=all.findIndex(q=>q.id===displayed?.id);
    const next=Array.from({length:all.length},(_,i)=>all[(start+i+1+all.length)%all.length]).find(q=>eligible.has(q.id));
    if(!next)return;
    position=sequence().findIndex(q=>q.id===next.id);
    renderQuiz();focusNextAnswer();
  }
  function shuffled(){
    order=FORMULAS.map(q=>q.id);
    for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
  }
  function refreshQuestion(){
    if(!ready||!currentQuestion())return;
    renderQuiz();scrollQuizTo($('bj-title'));
    if($('bj-paper').checked)return;
    if(!appleTouchKeyboard)$('bj-answer').focus({preventScroll:true});
  }
  function refreshSet(){
    if(!ready||quizAuth.currentUser?.uid!==userId)return;
    resetAt=Math.max(Date.now(),resetAt+1,setStartedAt+1,...Object.values(history).map(h=>Number(h.lastAt||0)+1));history={};setStartedAt=resetAt;setNumber=1;
    $('bj-wrong').checked=false;
    save();void flushSave();
    if($('bj-order').value==='random')shuffled();
    else order=FORMULAS.map(q=>q.id);
    position=0;refreshQuestion();
  }
  function shuffleQuestions(){
    if(!ready||!sequence().length)return;
    const previous=currentQuestion()?.id;
    shuffled();$('bj-order').value='random';position=0;
    const available=sequence();
    if(available.length>1&&available[0].id===previous){
      const first=order.indexOf(available[0].id),second=order.indexOf(available[1].id);
      [order[first],order[second]]=[order[second],order[first]];
    }
    refreshQuestion();
  }
  let mountedFor=null;
  function selectView(name){
    const mockPanel=$('bj-mock');
    mockPanel.hidden=name!=='mock';
    host.querySelector('.summary-card').hidden=name==='mock';
    if(name==='mock'&&mountedFor!==userId){
      mockPanel.replaceChildren();
      if(userId&&quizAuth.currentUser?.uid===userId){mock(mockPanel,userId);mountedFor=userId;}
    }
    view=name;
    if(userId)try{localStorage.setItem('bj-view-v3:'+userId,name)}catch{}
    host.querySelectorAll('[data-bj-view]').forEach(btn=>btn.setAttribute('aria-current',String(btn.dataset.bjView===name)));
    $('bj-quiz').hidden=name!=='quiz';$('bj-list').hidden=name!=='list';$('bj-stats').hidden=name!=='stats';
    if(name==='quiz')renderQuiz();
    if(name==='list')renderList();
    if(name==='stats')renderStats();
  }
  function openItem(q){
    order=FORMULAS.map(x=>x.id);$('bj-order').value='ordered';$('bj-wrong').checked=false;
    position=order.indexOf(q.id);selectView('quiz');
  }
  function renderList(){
    metrics();const dest=$('bj-list-items');dest.replaceChildren();
    for(const q of FORMULAS){
      const record=roundRecord(q),btn=document.createElement('button');
      const status=record?(record.lastCorrect?'최근 정답':'복습 필요'):'미학습';
      btn.type='button';btn.className='clause-card';
      btn.innerHTML='<div class="clause-head"><strong>'+escape(q.name)+'</strong>'+
        '<span class="'+(record?(record.lastCorrect?'status-ok':'status-review'):'status-none')+'">'+status+'</span></div>'+
        '<div class="clause-excerpt">'+escape(q.hanja+(q.source?' · '+q.source:''))+'</div>'+
        '<div class="clause-open">문제 풀기 ›</div>';
      btn.onclick=()=>openItem(q);dest.append(btn);
    }
  }
  function renderStats(){
    const s=metrics(),dest=$('bj-stats-items');dest.replaceChildren();
    $('bj-metrics').innerHTML=[
      ['학습한 문항',s.attempted+' / '+FORMULAS.length],['누적 풀이',s.attempts+'회'],
      ['오답·정답 확인',s.wrong+'회'],['이번 세트 정답',s.correct+'문항']
    ].map(([label,value])=>'<div class="metric"><strong>'+value+'</strong><span>'+label+'</span></div>').join('');
    const tried=FORMULAS.filter(q=>history[q.id]?.attempts).sort((a,b)=>history[b.id].wrong-history[a.id].wrong);
    if(!tried.length){dest.textContent='아직 풀이 기록이 없습니다.';return}
    for(const q of tried){
      const h=history[q.id],btn=document.createElement('button');btn.type='button';btn.className='stat-row';
      btn.innerHTML='<strong>'+escape(q.name)+(q.source?' · '+escape(q.source):'')+'</strong>'+
        '<span>풀이 '+h.attempts+'회 · 오답 '+h.wrong+'회</span>'+
        '<b class="'+(h.lastCorrect?'status-ok':'status-review')+'">'+(h.lastCorrect?'최근 정답':'복습 필요')+'</b>';
      btn.onclick=()=>openItem(q);dest.append(btn);
    }
  }
  $('bj-paper').onchange=()=>renderQuiz();
  $('bj-order').onchange=e=>{if(e.target.value==='random')shuffled();else order=FORMULAS.map(q=>q.id);position=0;renderQuiz()};
  $('bj-wrong').onchange=()=>{position=0;renderQuiz()};
  $('bj-refresh').onclick=refreshSet;$('bj-shuffle').onclick=shuffleQuestions;
  $('bj-prior').onclick=()=>move(-1);$('bj-skip').onclick=()=>move(1);$('bj-next').onclick=advance;
  $('bj-check').onclick=()=>grade();$('bj-reveal').onclick=()=>$('bj-paper').checked?showPaperAnswer():grade(true);
  let composing=false,enterArmed=false,nextArmed=false;
  $('bj-answer').addEventListener('compositionstart',()=>{composing=true;enterArmed=false;});
  $('bj-answer').addEventListener('compositionend',()=>{composing=false;});
  $('bj-answer').addEventListener('blur',()=>{composing=false;enterArmed=false;});
  $('bj-answer').addEventListener('keydown',e=>{
    if(e.key!=='Enter'||e.shiftKey)return;
    if(composing||e.isComposing||e.keyCode===229){enterArmed=false;return;}
    e.preventDefault();
    if(!appleTouchKeyboard){grade();return;}
    if(!e.repeat)enterArmed=true;
  });
  $('bj-answer').addEventListener('keyup',e=>{
    if(!appleTouchKeyboard||e.key!=='Enter'||!enterArmed)return;
    enterArmed=false;
    if(composing||e.isComposing||e.keyCode===229||document.activeElement!==$('bj-answer'))return;
    e.preventDefault();const question=currentQuestion(),answer=$('bj-answer');
    answer.blur();
    setTimeout(()=>{if(!host.hidden&&view==='quiz'&&!graded&&currentQuestion()===question&&(document.activeElement===document.body||document.activeElement===document.documentElement))grade();},60);
  });
  // Capture a fresh Enter press after grading, even if focus left the next button.
  let enterNextQuestion=null;
  document.addEventListener('keydown',e=>{
    nextArmed=false;enterNextQuestion=null;
    if(e.key!=='Enter'||e.shiftKey||e.repeat||e.defaultPrevented||
      composing||e.isComposing||e.keyCode===229||host.hidden||view!=='quiz'||
      !graded||!ready||quizAuth.currentUser?.uid!==userId)return;
    const control=e.target?.closest?.('button,input,textarea,select,a,[contenteditable="true"],[role="button"]');
    if(control&&control!==$('bj-next'))return;
    e.preventDefault();nextArmed=true;enterNextQuestion=currentQuestion();
  });
  document.addEventListener('keyup',e=>{
    if(e.key!=='Enter'||!nextArmed)return;
    const question=enterNextQuestion;nextArmed=false;enterNextQuestion=null;
    if(e.shiftKey||e.isComposing||e.keyCode===229||composing||host.hidden||
      view!=='quiz'||!graded||!ready||quizAuth.currentUser?.uid!==userId||
      currentQuestion()!==question)return;
    e.preventDefault();$('bj-next').blur();advance();
  });
  window.addEventListener('blur',()=>{nextArmed=false;enterNextQuestion=null;});
  host.querySelectorAll('[data-bj-view]').forEach(btn=>btn.onclick=()=>selectView(btn.dataset.bjView));
  document.addEventListener('bangjae:show',()=>{
    const activeUid=quizAuth.currentUser?.uid||'';
    if(activeUid!==userId){view='quiz';mountedFor=null;$('bj-mock').replaceChildren();
      try{if(localStorage.getItem('bj-view-v3:'+activeUid)==='mock')view='mock'}catch{}
      userId=activeUid;history={};resetAt=0;setStartedAt=0;setNumber=1;shownQuestion=null;ready=false;pendingUpload=false;}
    if(!ready)restoreNavigation();
    selectView(view);void load();
  });
  window.addEventListener('online',()=>{if(userId&&quizAuth.currentUser?.uid===userId)void load().then(()=>flushSave());});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&pendingUpload)void flushSave();});
  renderQuiz();
}
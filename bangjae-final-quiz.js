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
    #bangjae-area .bj-herb-correct{color:#175cc4!important;-webkit-text-fill-color:#175cc4;font-weight:750}
    #bangjae-area .bj-herb-wrong{color:#c52e36!important;-webkit-text-fill-color:#c52e36;font-weight:750}
    #bangjae-area .bj-herb-missing{color:#16803c!important;-webkit-text-fill-color:#16803c;font-weight:750}
    #bj-answer-graded{width:100%;padding:10px 14px;min-height:48px;border:1px solid #cbd9e9;border-radius:11px;background:#f5f8fc;font-size:16px;line-height:1.7;white-space:pre-wrap;overflow-wrap:anywhere}
    #bj-answer-graded .bj-herb-wrong{text-decoration:underline;text-decoration-style:wavy;text-underline-offset:4px}
    #bangjae-area .bj-color-key{font-size:13px;margin:10px 0}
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
    '<button class="bj-view" data-bj-view="stats" aria-current="false">내 오답 통계</button></nav>',
    '<section id="bj-quiz"><div class="study-head"><div><h2>처방 구성 암기</h2>',
    '<p class="muted" style="font-size:13px">61~100번 · 40개 처방 · 40문항</p></div></div>',
    '<div class="controls"><select id="bj-order" aria-label="문제 순서"><option value="ordered">순서대로</option>',
    '<option value="random">무작위</option></select>',
    '<label class="checkbox"><input type="checkbox" id="bj-wrong">오답만</label>',
    '<button type="button" id="bj-refresh" class="summary-action" title="정답·오답과 누적 풀이 기록을 모두 초기화하고 처음부터 시작">↻ 새로고침</button>',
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
    '<p class="muted" style="font-size:14px;margin:14px 0">구성 약재를 입력해 주세요. 순서는 자유롭고, 쉼표·공백으로 구분합니다.</p>',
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
  const bjMnemonics={
  "61": "택시용 차 탔는데 목적지는 쌩깜(승차 거부) → 황당..",
  "62": "거울 보는거(지 감상)",
  "63": "당숙이 백생(100세)에 연기금 받음",
  "64": "활력(석) 감소(초)",
  "65": "당진에 사는 오승기가 인맥으로 선택해서 신청한거 감출라고 하다가\n갈(喝) 당함 → 창백",
  "66": "산조인은 천지가 감복할 맛이다!",
  "67": "연석이가 인당 단 5천 몇백원(맥백원) 가지고 길건너 현대백화점에서 산\n백 = 백복신, 백자인",
  "68": "대감님이랑 소맥 마시기",
  "69": "출생을 감당하려면 백숙을 맥약(맥여라) (진지)",
  "70": "계모가 강요해서 약대 감",
  "71": "감출 건 인삼(비싸니까)",
  "72": "강대 人 → 5수(시대인재를 다녔어야지)",
  "73": "자기(작이) 대게(계) 먹으러 가자면 감(강) 감?",
  "74": "방귀(방기) 배출(백출)",
  "75": "보육 오오~ (아동센터 일하는건가)",
  "76": "천장(창)에 향신료 치자가 있다.",
  "77": "반하와 후박을 먹으면 복강이 작아진다(소).",
  "78": "강당에서 육회랑 복어(오) 먹고 침구깔고 잠",
  "79": "당나라의 후진 감자와 육전에 반하곡~",
  "80": "대선에서 반포, 강남 사람(人) → 대감님",
  "81": "홍소육 → 오감 중 향도 적당함.",
  "82": "천궁에 간 경실이가 당도높은 홍시, 생감을 슬쩍(적)함.",
  "83": "천궁에 간 도적이 홍룡의 꼬리(미)를 보고 당김(당기)",
  "84": "천도복숭아랑 감에 흑당 뿌리기",
  "85": "진천에 약사가 감소하고 있음 → 당숙이 조금 출금(돈으로 막는다 마인드)",
  "86": "애교떨면 숙청(천) 감당해라",
  "87": "곽인영은 선천적으로 후진 감을 갖고있음 → 방에서 잠 자다가 활형당함.",
  "88": "너무 천박해서 감방 보냈다가 100세에 활형으로 사형시킴.\n백 = 백지(白芷)",
  "89": "백이 있는 부자도 강전(강제 전학)당함.",
  "90": "백(맥)현처럼 용모가 호감인 자 → 약 9천번의 연애(회)",
  "91": "우금지를 9천원에 익절한 돌머리(石頭) → 야상복 입고 평생 산에서나 살아라\n현재 우금지 = 31,250원",
  "92": "대전에서 행인이 길 가다가 강진 발생 → 아랫배(소복)에 반지가..",
  "93": "大(대) Gang(갱) 인맥은 반감이 듦",
  "94": "약 5천마리의 남성의 방은 지진난 것처럼 드러움\n→ 형이 반감 가지고 청소해서 백지처럼만듦\n→ 그리고 동생을 독이 묻은 활로 궁 써버림 → 유죄(길티(Guilty))",
  "95": "인천에 있는 방방이 마감됨\n→ 부자가 금 약 6돈을 들고와서 행인한테 생떼(대)부림\n(왜 행인한테..? 좀 문제 있는 사람인듯)",
  "96": "장(창)금이가 구독했을 당시 지석진이 활약해서 천지 육지에서 다 인기였음.\n→ 근데 국감 생방에서 만세 두마디 박고 머릿속이 백지가 됨. (나락 간듯)",
  "97": "조(초)길형 당(국민의 힘)에서 천만 구독자에 연연해서\n북한(적국) 감방 생활 브이로그 찍으러 감\n→ 그러다가 금박 치석 생겨서 얼굴이 하얗게 질림(백질려)",
  "98": "방금 갑분 대감이 폐백지(패백지) 줍지 않았냐?\n→ 몰루(몰유)? 적당히 조진듯?(적당히 망했다는 뜻)",
  "99": "당진에서 탈출한 인영이가 감기약 먹고 청열약 노래(금은화 연교~)부르다가\n머릿속이 백지가 됨",
  "100": "목대(목원대)로 도망가(과)~~"
};
  const memoryBox=document.createElement('details');
  memoryBox.id='bj-mnemonic';
  memoryBox.style.cssText='margin:8px 0 12px;line-height:1.65;word-break:keep-all;overflow-wrap:anywhere';
  const memoryLabel=document.createElement('summary');
  memoryLabel.textContent='처방 암기법';
  memoryLabel.style.cssText='cursor:pointer;font-size:14px;font-weight:700';
  const memoryText=document.createElement('div');
  memoryText.style.cssText='white-space:pre-line;padding:6px 0 2px';
  memoryBox.append(memoryLabel,memoryText);
  memoryBox.open=true;
  try{memoryBox.open=localStorage.getItem('bjMnemonicClosed')!=='1'}catch{}
  memoryBox.addEventListener('toggle',()=>{try{localStorage.setItem('bjMnemonicClosed',memoryBox.open?'0':'1')}catch{}});
  $('bj-source').after(memoryBox);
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
      ready=true;keepLocal();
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
    $('bj-question').hidden=!q; $('bj-empty').hidden=!!q;
    $('bj-refresh').disabled=!ready;$('bj-shuffle').disabled=!ready||!q;
    if(!q)return;
    renderNumberStrip(q);
    $('bj-position').textContent=(position+1)+' / '+items.length;
    memoryText.textContent=bjMnemonics[q.num]||'';
    memoryBox.hidden=!memoryText.textContent;
    $('bj-title').textContent=q.name+' ('+q.hanja+')';
    $('bj-source').textContent=q.source?'출전 · '+q.source:'실습시험 처방';
    if(document.activeElement===$('bj-answer'))$('bj-answer').blur();
    $('bj-answer').hidden=false;gradedAnswer.hidden=true;gradedAnswer.replaceChildren();
    $('bj-answer').value=''; $('bj-answer').disabled=!ready;
    $('bj-check').disabled=!ready;$('bj-reveal').disabled=!ready;
    $('bj-feedback').hidden=true; $('bj-feedback').replaceChildren();
    $('bj-check').hidden=false;$('bj-reveal').hidden=false;$('bj-next').hidden=true;$('bj-next').textContent='다음 문제 →';
    $('bj-prior').disabled=items.length<=1; $('bj-skip').disabled=items.length<=1;
    graded=false;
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
  function grade(reveal=false){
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
    resultRow(panel,'정답 구성 ('+q.herbs.length+'미)',q.herbs.map(text=>({text:text.replace('/',' 또는 '),correct:matchedHerbs.has(text),missing:!matchedHerbs.has(text)})));
    if(missing.length)resultRow(panel,'빠진 약재',missing.map(text=>({text:text.replace('/',' 또는 '),correct:false,missing:true})));
    if(remaining.length)resultRow(panel,'잘못 입력한 약재',remaining.map(item=>({text:item.text,correct:false})));
    let tokenIndex=0;gradedAnswer.replaceChildren();
    for(const part of raw.split(/([\s,，、;；·ㆍ]+)/)){
      if(!part)continue;
      gradedAnswer.append(/^[\s,，、;；·ㆍ]+$/.test(part)?document.createTextNode(part):herbSpan(part,matchedIndices.has(tokenIndex++)));
    }
    if(!tokens.length)gradedAnswer.textContent='입력한 답안이 없습니다.';
    $('bj-answer').hidden=true;gradedAnswer.hidden=false;
    panel.hidden=false;
    const prev=history[q.id]||{attempts:0,wrong:0,reveals:0};
    history[q.id]={attempts:prev.attempts+1,wrong:prev.wrong+(correct?0:1),
      reveals:prev.reveals+(reveal?1:0),lastCorrect:correct,lastAt:Math.max(Date.now(),resetAt+1,setStartedAt+1)};
    save();metrics();renderNumberStrip(q);graded=true;
    $('bj-answer').disabled=true;$('bj-check').hidden=true;$('bj-reveal').hidden=true;
    $('bj-next').textContent=allCorrect()?(setNumber+1)+'세트 시작 →':'다음 문제 →';
    $('bj-next').hidden=false;$('bj-next').focus({preventScroll:true});
    scrollQuizTo(gradedAnswer);
  }
  function move(delta){
    const items=sequence();if(!items.length)return;
    position=(position+delta+items.length)%items.length;renderQuiz();
    scrollQuizTo($('bj-title'));
    if(!host.hidden&&view==='quiz'){
      if(appleTouchKeyboard){const q=currentQuestion();setTimeout(()=>{if(!host.hidden&&view==='quiz'&&!graded&&currentQuestion()===q&&(document.activeElement===document.body||document.activeElement===$('bj-next'))) $('bj-answer').focus({preventScroll:true});},60);}
      else $('bj-answer').focus({preventScroll:true});
    }
  }
  function focusNextAnswer(){
    scrollQuizTo($('bj-title'));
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
  function selectView(name){
    view=name;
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
  $('bj-order').onchange=e=>{if(e.target.value==='random')shuffled();else order=FORMULAS.map(q=>q.id);position=0;renderQuiz()};
  $('bj-wrong').onchange=()=>{position=0;renderQuiz()};
  $('bj-refresh').onclick=refreshSet;$('bj-shuffle').onclick=shuffleQuestions;
  $('bj-prior').onclick=()=>move(-1);$('bj-skip').onclick=()=>move(1);$('bj-next').onclick=advance;
  $('bj-check').onclick=()=>grade();$('bj-reveal').onclick=()=>grade(true);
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
    if(activeUid!==userId){userId=activeUid;history={};resetAt=0;setStartedAt=0;setNumber=1;shownQuestion=null;ready=false;pendingUpload=false;}
    selectView(view);void load();
  });
  window.addEventListener('online',()=>{if(userId&&quizAuth.currentUser?.uid===userId)void load().then(()=>flushSave());});
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&pendingUpload)void flushSave();});
  renderQuiz();
}
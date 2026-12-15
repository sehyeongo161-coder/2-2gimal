import { CORE, GROUPS, makePicker } from './hanjin-core.js?v=20261215-season2';
import { HANJIN_BANK } from './hanjin-claude.js?v=20261214-1';

import { PAST } from './hanjin-past-20261214.js?v=bancham1';
// 반참공 원문 쪽, 표시 시작점과 높이(%), 일부만 수록된 경우 1
const classPages = {
 "hj-core-22-객관식": 145,
 "hj-core-22-OX": 145,
 "hj-core-25-객관식": 155,
 "hj-core-33-객관식": 203,
 "hj-core-33-OX": 199,
 "hj-core-35-객관식": 222,
 "hj-core-35-OX": 220,
 "hj-core-43-객관식": 290,
 "hj-core-43-OX": 292,
 "hj-core-44-객관식": 300,
 "hj-core-44-OX": 303,
 "hj-core-46-객관식": 311,
 "hj-core-46-OX": 311,
 "hj-core-47-객관식": 325,
 "hj-core-47-OX": 324,
 "hj-core-48-객관식": 336,
 "hj-core-48-OX": 343,
 "hj-core-49-객관식": 356,
 "hj-core-49-OX": 356,
 "hj-core-50-객관식": 357,
 "hj-core-50-OX": 357,
 "hj-core-51-객관식": 358,
 "hj-core-51-OX": 358,
 "hj-core-52-객관식": 360,
 "hj-core-52-OX": 360,
 "hj-core-53-객관식": 362,
 "hj-core-53-OX": 363,
 "hj-s2-1": 4,
 "hj-s2-2": 5,
 "hj-s2-3": 12,
 "hj-s2-4": 17,
 "hj-s2-5": 27,
 "hj-s2-6": 40,
 "hj-s2-7": 43,
 "hj-s2-8": 43,
 "hj-s2-9": 49,
 "hj-s2-10": 50,
 "hj-s2-11": 52,
 "hj-s2-12": 67,
 "hj-s2-13": 54,
 "hj-s2-14": 58,
 "hj-s2-15": 59,
 "hj-s2-16": 73,
 "hj-s2-17": 76,
 "hj-s2-18": 65,
 "hj-s2-19": 69,
 "hj-s2-20": 68,
 "hj-s2-21": 82,
 "hj-s2-22": 82,
 "hj-s2-23": 85,
 "hj-s2-24": 91,
 "hj-s2-25": 65,
 "hj-s2-26": 112,
 "hj-s2-27": 123,
 "hj-s2-28": 130,
 "hj-s2-29": 135,
 "hj-s2-30": 147,
 "hj-s2-31": 153,
 "hj-s2-32": 155,
 "hj-s2-33": 159,
 "hj-s2-34": 165,
 "hj-s2-35": 170,
 "hj-s2-36": 171,
 "hj-s2-37": 175,
 "hj-s2-38": 177,
 "hj-s2-39": 190,
 "hj-s2-40": 200,
 "hj-s2-41": 208,
 "hj-s2-42": 217,
 "hj-s2-43": 230,
 "hj-s2-44": 239,
 "hj-s2-45": 245,
 "hj-s2-46": 253,
 "hj-s2-47": 268,
 "hj-s2-48": 279,
 "hj-s2-49": 280,
 "hj-s2-50": 293,
 "hj-s2-51": 302,
 "hj-s2-52": 308,
 "hj-s2-53": 313,
 "hj-s2-54": 333,
 "hj-s2-55": 338,
 "hj-s2-56": 356,
 "hj-s2-57": 357,
 "hj-s2-58": 358,
 "hj-s2-59": 360,
 "hj-s2-60": 361
};
const corePages = {
 'hj-s2-1':[2,47,6],
 'hj-s2-2':[1,54,7],
 'hj-s2-12':[15,30,17],
 'hj-s2-13':[14,6,19],
 'hj-s2-15':[15,29,17],
 'hj-s2-16':[13,52,17],
 'hj-s2-17':[13,82,11],
 'hj-s2-19':[14,12,21],
 'hj-s2-20':[15,34,6],
 'hj-s2-21':[16,84,6],
 'hj-s2-23':[12,56,9],
 'hj-s2-24':[18,18,10],
 'hj-s2-27':[17,26,16],
 'hj-s2-28':[17,54,16],
 'hj-s2-35':[7,85,8],
 'hj-s2-36':[7,24,7],
 'hj-s2-37':[6,16,9],
 'hj-s2-38':[5,50,9],
 'hj-s2-39':[19,14,7],
 'hj-s2-42':[18,76,4],
 'hj-s2-44':[21,77,4],
 'hj-s2-45':[21,27,16],
 'hj-s2-48':[22,17,15],
 'hj-s2-49':[22,55,4],
 'hj-core-1-객관식':[1,20,9],
 'hj-core-1-OX':[1,20,9],
 'hj-core-2-객관식':[2,45,12],
 'hj-core-2-OX':[2,16,16],
 'hj-core-3-객관식':[2,68,13],
 'hj-core-3-OX':[2,68,13],
 'hj-core-4-객관식':[4,18,10],
 'hj-core-4-OX':[3,37,18],
 'hj-core-5-객관식':[4,51,12],
 'hj-core-5-OX':[4,79,13],
 'hj-core-6-객관식':[10,6,16],
 'hj-core-6-OX':[10,34,7],
 'hj-core-7-객관식':[11,20,12],
 'hj-core-7-OX':[10,58,13,1],
 'hj-core-8-객관식':[10,58,13],
 'hj-core-8-OX':[11,55,13],
 'hj-core-9-객관식':[12,6,12],
 'hj-core-9-OX':[10,18,9,1],
 'hj-core-10-객관식':[12,39,12],
 'hj-core-10-OX':[12,78,13],
 'hj-core-11-객관식':[12,78,13,1],
 'hj-core-11-OX':[9,47,14],
 'hj-core-12-객관식':[15,30,11],
 'hj-core-12-OX':[15,6,13],
 'hj-core-13-객관식':[13,8,8],
 'hj-core-13-OX':[13,12,7],
 'hj-core-14-객관식':[15,30,9],
 'hj-core-14-OX':[14,6,20],
 'hj-core-15-객관식':[16,63,9],
 'hj-core-15-OX':[16,71,11],
 'hj-core-16-객관식':[12,53,11],
 'hj-core-16-OX':[12,53,11],
 'hj-core-17-객관식':[18,30,14],
 'hj-core-17-OX':[12,81,10,1],
 'hj-core-18-객관식':[15,83,10,1],
 'hj-core-18-OX':[15,83,10,1],
 'hj-core-19-객관식':[10,6,15,1],
 'hj-core-19-OX':[10,6,7],
 'hj-core-20-객관식':[17,18,14],
 'hj-core-20-OX':[17,18,20,1],
 'hj-core-21-객관식':[17,56,14],
 'hj-core-21-OX':[17,56,14],
 'hj-core-23-객관식':[8,24,16],
 'hj-core-23-OX':[8,24,16],
 'hj-core-24-객관식':[24,53,10],
 'hj-core-24-OX':[24,6,12,1],
 'hj-core-25-OX':[23,30,10,1],
 'hj-core-26-객관식':[23,30,10],
 'hj-core-26-OX':[23,30,10],
 'hj-core-27-객관식':[5,25,13],
 'hj-core-27-OX':[5,61,14],
 'hj-core-28-객관식':[7,84,10],
 'hj-core-28-OX':[7,84,10],
 'hj-core-29-객관식':[7,6,12],
 'hj-core-29-OX':[7,6,12],
 'hj-core-30-객관식':[6,6,13],
 'hj-core-30-OX':[6,26,26],
 'hj-core-31-객관식':[5,41,3],
 'hj-core-31-OX':[5,50,8],
 'hj-core-32-객관식':[19,6,14],
 'hj-core-32-OX':[19,6,14],
 'hj-core-34-객관식':[19,10,9,1],
 'hj-core-34-OX':[19,10,9,1],
 'hj-core-36-객관식':[20,20,11],
 'hj-core-36-OX':[21,78,14],
 'hj-core-37-객관식':[21,78,15],
 'hj-core-37-OX':[20,37,14],
 'hj-core-38-객관식':[21,6,16],
 'hj-core-38-OX':[21,17,8],
 'hj-core-39-객관식':[19,22,15],
 'hj-core-39-OX':[19,22,15],
 'hj-core-40-객관식':[20,78,12],
 'hj-core-40-OX':[21,39,14],
 'hj-core-41-객관식':[22,17,13],
 'hj-core-41-OX':[22,17,13],
 'hj-core-42-객관식':[20,64,12],
 'hj-core-42-OX':[22,33,13],
 'hj-core-45-객관식':[18,6,12],
 'hj-core-45-OX':[18,6,12,1],
};
function classReference(q){
 return {...q,classPage:true,summaryPage:classPages[q.id],summaryHighlights:[],partial:false};
}
function coreReference(q){
 const ref=corePages[q.id];
 if(!ref)return classPages[q.id]?classReference(q):null;
 const [summaryPage,y,h,partial]=ref;
 return {...q,classPage:false,summaryPage,summaryHighlights:[[5.6,y,89.5,h]],partial};
}
export async function mountHanjin(host, adapter) {
 const root=host.shadowRoot||host.attachShadow({mode:'open'});
 root.innerHTML=`<style>
 :host{--hanjin-font:Pretendard,-apple-system,BlinkMacSystemFont,'Malgun Gothic',sans-serif;display:block;color:#202e42;font:16px/1.65 var(--hanjin-font)}*{box-sizing:border-box}[hidden]{display:none!important}button,select,option{font:inherit;color:inherit}select,option{font-family:var(--hanjin-font)}button,a,select{touch-action:manipulation}button{cursor:pointer}button,select{border:1px solid #d8e2ee;border-radius:10px;background:#fff;padding:9px 13px;min-height:44px}button:hover:not(:disabled){background:#edf3fb}button:disabled{opacity:.45;cursor:default}button:focus-visible,select:focus-visible,a:focus-visible{outline:3px solid #8cb7ed;outline-offset:2px}button.primary{background:#244d83;color:white;border-color:#244d83}h2{font-size:24px;line-height:1.4;margin:0}h3{font-size:18px;margin:0 0 12px}.card{background:#fff;border:1px solid #e0e6ee;border-radius:16px;padding:24px;margin-bottom:18px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}.muted{color:#718094;font-size:14px}.nav{display:flex;gap:22px;border-bottom:1px solid #e0e6ee;margin-bottom:22px;flex-wrap:wrap}.nav button{border:0;border-bottom:3px solid transparent;border-radius:0;padding:0 0 12px;min-height:44px;color:#718094}.nav button[aria-current=true]{color:#244d83;border-color:#315c95;font-weight:750}.controls{display:flex;align-items:center;flex-wrap:wrap;gap:9px;margin:21px 0 18px}.controls select{max-width:100%;min-width:0;padding:9px 32px 9px 12px;background:#fff;border:1px solid #e0e6ee;border-radius:10px;min-height:42px;color:#29415e;font-family:var(--hanjin-font);font-size:16px;font-weight:650}.controls option{font-family:var(--hanjin-font);font-size:16px;font-weight:650}.controls .summary-action{display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:42px;padding:8px 12px;border:1px solid #cfdced;border-radius:8px;background:#fff;color:#4b6c96;font-family:var(--hanjin-font);font-size:13px;font-weight:750;white-space:nowrap}.controls .summary-action:hover:not(:disabled){background:#eaf2fc}.check{display:flex;align-items:center;gap:8px;padding:0 5px;font-size:13px;color:#556780;font-weight:670;cursor:pointer}.check input{width:17px;height:17px;accent-color:#244d83}.track{height:7px;border-radius:10px;overflow:hidden;background:#e3ebf5;margin-top:14px}.track div{height:100%;background:#376ca8}.numbers{display:flex;gap:7px;overflow-x:auto;padding:4px 2px 12px;margin-bottom:16px;scrollbar-width:thin}.numbers button{flex:0 0 auto;min-width:43px;padding:6px}.numbers .current{outline:2px solid #244d83;outline-offset:1px}.numbers .ok{background:#e6f5ec;border-color:#8cc8a2;color:#20643c}.numbers .bad{background:#fff0ee;border-color:#e4a7a0;color:#a43932}.stem{font-family:var(--hanjin-font);font-size:19px;font-weight:720;margin:18px 0;white-space:pre-wrap;overflow-wrap:anywhere}.option{display:flex;gap:12px;width:100%;text-align:left;margin:10px 0;padding:13px 15px;align-items:flex-start;line-height:1.7}.option span:first-child{font-weight:750;flex-shrink:0}.option.selected{background:#edf4ff;border-color:#597fb0;box-shadow:inset 0 0 0 1px #597fb0}.option.correct{background:#e6f5ec;border-color:#469564}.option.wrong{background:#fff0ee;border-color:#c96961}.option:disabled{opacity:1}.feedback{border-radius:12px;background:#f5f8fc;border:1px solid #dce6f1;padding:18px;margin-top:18px;white-space:pre-wrap;overflow-wrap:anywhere}.feedback strong{display:block;color:#244d83;margin-bottom:8px}.actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:20px}.empty{text-align:center;padding:35px 10px}.stat{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;width:100%;text-align:left;margin-top:10px}.stat span{font-size:14px;color:#718094}.pdf{width:100%;height:78vh;min-height:480px;border:1px solid #e0e6ee;border-radius:10px;margin-top:15px}.summary-note{margin-top:12px;font-size:14px}.summary-note a{color:#244d83}.stats-metrics{display:flex;gap:18px;flex-wrap:wrap;margin:15px 0}.stats-metrics b{font-size:22px;display:block}.stats-metrics div{font-size:14px;color:#718094}.stats-metrics b{color:#202e42}.save-warning{color:#a05c2b}@media(max-width:590px){.card{padding:18px 14px}.controls select{flex:1 1 140px}.stem{font-size:18px}.option{padding:12px 10px}.nav{gap:18px}}
.summary-tools{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:12px 0}.summary-tools button{font-size:13px;min-height:36px;padding:6px 10px}.summary-tools .check{font-size:13px}.zoom-label{font-size:13px;color:#718094;min-width:42px;text-align:center}.image-viewer{height:78vh;min-height:400px;overflow:auto;border:1px solid #e0e6ee;border-radius:10px;background:#e9edf3;scroll-behavior:auto;overscroll-behavior:contain}.page-sheet{position:relative;width:100%;background:#fff;line-height:0}.page-sheet img{display:block;width:100%;height:auto;max-width:none}.highlight-layer{position:absolute;inset:0;pointer-events:none}.summary-highlight{position:absolute;background:rgba(255,222,74,.36);outline:1px solid rgba(213,153,20,.55);border-radius:2px;mix-blend-mode:multiply}.image-error{padding:24px;line-height:1.7;color:#a05c2b;font-size:14px}
 .nav{gap:clamp(10px,3vw,22px)} .nav button{font-size:clamp(13px,3.4vw,16px)} .review{display:flex;gap:10px;margin-top:14px}.review button{flex:1}.option.static{border:1px solid #d7e1ed;border-radius:12px}#past-note{font-size:14px;margin:0 0 12px;color:#586d88}#past-scope{max-width:100%}
#season{width:100%;margin-bottom:10px;color:#244d83;font-weight:700}
#core-pick{border:1px solid #d9e4f1;border-radius:12px;padding:12px 15px;background:#f7faff;margin:0 0 14px}
#core-pick summary{cursor:pointer;font-weight:700;color:#244d83;line-height:1.5;padding:5px 0}
.core-presets{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.core-presets button{font-size:14px;padding:6px 10px}
.cg{display:flex;align-items:flex-start;gap:8px;border-top:1px solid #dce5f1;padding:5px 0}
.cg details{flex:1}.cg summary span{float:right;font-weight:500;font-size:14px;color:#526888}
.cg input{height:18px;width:18px;accent-color:#315c95;flex-shrink:0;margin:0}.cg>input{margin-top:8px}
.cg label{display:flex;align-items:center;gap:9px;cursor:pointer;padding:9px 0;font-size:15px}
#core-done{margin-top:10px;width:100%}
#options.ox{display:grid;grid-template-columns:1fr 1fr;gap:12px}
#options.ox button{justify-content:center;font-size:22px;font-weight:700;align-items:center}
#options.ox button span:first-child{display:none}
#core-ref{white-space:pre-line}
@media(max-width:620px){.nav{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:2px 6px}.nav button{font-size:14px;padding:4px 0}.nav button[data-view="quiz"],.nav button[data-view="core"]{grid-column:span 6;grid-row:1;white-space:normal;line-height:1.4}.nav button{grid-column:span 4;min-width:0}.nav button[data-view="stats"]{min-height:34px}.cg summary{font-size:14px}} .cg .core-only{font-size:12px;margin-left:auto;padding:4px 8px;min-height:33px;white-space:nowrap}
 #numbers,#core-pick{scroll-margin-top:14px}
 @media(max-width:480px){.cg summary span{display:block;float:none}.core-presets{gap:4px}.core-presets button{padding:6px}}
 </style>
 <div class="card"><div class="top"><h2>한의진단학</h2><span id="save-status" class="muted" role="status">불러오는 중…</span></div><div class="top"><span id="progress" class="muted"></span><span id="accuracy" class="muted"></span></div><div class="track"><div id="progress-bar"></div></div></div>
 <div class="card"><nav class="nav" aria-label="한진 학습 화면"><button type="button" data-view="quiz" aria-current="true">핵심 개념 문제 by Claude</button><button type="button" data-view="past" aria-current="false">족보</button><button type="button" data-view="core" aria-current="false">핵심 개념 문제 By GPT</button><button type="button" data-view="summary" aria-current="false">핵심정리</button><button type="button" data-view="stats" aria-current="false">내 오답 통계</button></nav>
 <section id="quiz"><select id="season" hidden aria-label="GPT 시즌 선택"><option value="2">시즌 2 · 응용과 감별</option><option value="1">시즌 1 · 핵심 개념</option></select><details id="core-pick" hidden><summary id="core-count">범주 선택</summary><div class="core-presets"><button type="button" id="core-default">문진 제외</button><button type="button" id="core-all">전체 선택</button><button type="button" id="core-none">전체 해제</button></div><div id="core-groups"></div><button type="button" id="core-done" class="primary">선택 완료</button></details><div class="controls"><select id="core-kind" hidden aria-label="문제 유형"><option value="전체">전체 유형</option><option>객관식</option><option>OX</option></select><select id="past-scope" aria-label="족보 학번 및 범위" hidden><option value="both">21·22학번 기말 · 46문항</option><option value="21">21학번 기말 · 25문항</option><option value="22">22학번 기말 · 21문항</option><option value="extra">범위 외 · 22학번 4문항</option></select><select id="source" aria-label="Claude 모의고사 단원"><option value="all">모의고사 2회 · 전체 60문항</option><option value="배출물의 망진">배출물의 망진 · 11문항</option><option value="설진">설진 · 9문항</option><option value="문진">문진 · 2문항</option><option value="맥진 총론">맥진 총론 · 10문항</option><option value="병맥">병맥 · 10문항</option><option value="맥진기 · 소아">맥진기 · 소아 · 4문항</option><option value="안진 · 복진">안진 · 복진 · 12문항</option><option value="종합 증례">종합 증례 · 2문항</option></select><select id="unit" aria-label="단원 선택"><option value="all">전체 단원</option></select><select id="order" aria-label="출제 순서"><option value="ordered">순서대로</option><option value="random">무작위</option></select><label class="check"><input id="wrong-only" type="checkbox">오답만</label><button type="button" id="restart" class="summary-action" title="현재 문제 묶음의 풀이 진도를 초기화 (오답 통계 유지)"><span aria-hidden="true">↻</span> 새로고침</button><button type="button" id="shuffle" class="summary-action" title="풀이 기록은 유지하고 문제 순서만 변경"><span aria-hidden="true">⇄</span> 셔플</button></div>
 <div id="past-note" hidden></div><div id="empty" class="empty" hidden>해당하는 문제가 없습니다.</div><div id="question"><nav id="numbers" class="numbers" aria-label="문제 번호 바로가기"></nav><div class="top"><span id="position" class="muted"></span><div><button type="button" id="prior">이전</button> <button type="button" id="skip">다음</button></div></div><div id="meta" class="muted"></div><p id="stem" class="stem"></p><div id="options"></div><div class="actions"><button type="button" id="reveal">정답 보기</button><button type="button" id="next" class="primary" hidden>다음 문제</button><button type="button" id="related">관련 정리</button></div><div id="core-ref" class="feedback" hidden></div><div id="feedback" class="feedback" aria-live="polite" hidden></div></div></section>
 <section id="summary" hidden><div class="controls"><div id="past-pages" hidden><button type="button" id="page-prev">이전 쪽</button> <select aria-label="반참공 쪽 선택" id="page-select"></select> <button type="button" id="page-next">다음 쪽</button></div><select id="summary-unit" aria-label="정리 단원"></select></div><button type="button" id="switch-ref" hidden></button> <button id="return-quiz" type="button">문제로 돌아가기</button><p class="summary-note"><span id="summary-location">단원별 핵심정리 원문</span> · <a id="pdf-link" target="_blank" rel="noopener">새 창에서 보기</a></p><div id="ref-note" class="feedback" style="white-space:pre-line" hidden></div><div id="summary-tools" class="summary-tools" hidden><label class="check"><input id="highlight-toggle" type="checkbox" checked>관련 부분 표시</label><button id="focus-highlight" type="button">표시 부분으로</button><button id="zoom-out" type="button" aria-label="정리 축소">−</button><span id="zoom-label" class="zoom-label">100%</span><button id="zoom-in" type="button" aria-label="정리 확대">+</button><button id="zoom-fit" type="button">화면 맞춤</button></div><div id="summary-image" class="image-viewer" tabindex="0" aria-label="관련 부분이 표시된 정리" hidden><div id="page-sheet" class="page-sheet"><img id="summary-page-image" width="1530" height="1980" alt=""><div id="highlight-layer" class="highlight-layer" aria-hidden="true"></div></div><p id="image-error" class="image-error" hidden>정리 이미지를 불러오지 못했습니다. 위의 ‘새 창에서 보기’로 원문을 확인해 주세요.</p></div><iframe id="pdf" class="pdf" title="한진 단원별 핵심정리 원문"></iframe></section>
 <section id="stats" hidden><h3>내 오답 통계</h3><div id="metrics" class="stats-metrics"></div><div id="stat-items"></div></section></div>`;
 const $=id=>root.getElementById(id),questions=[...HANJIN_BANK.questions,...PAST,...CORE];
 let past=false,core=false;
 const circle=(q,i)=>{if(q.kind==='OX')return q.options[i];const n=q.nums?.[i]??i+1;return typeof n==='string'?n:'①②③④⑤'[n-1];};
 const manual=q=>q.answer===-1;
 const unitName=q=>q.section?q.section:q.cat?q.topic:q.unit?unitTitle(q.unit):'범위 외';
 const label=q=>q.cat?'GPT 시즌 '+(q.season||1)+' · '+q.number+'번':q.year?q.year+'학번 기말 '+q.number+'번':'Claude '+q.number+'번';
 const unitTitle=id=>HANJIN_BANK.units.find(u=>u.id===id)?.title||'';
 const key='final-2026-hanjin:v1:'+adapter.uid;
 let disposed=false,state={updatedAt:0,history:{},roundHistory:{}},pending=false,saveChain=Promise.resolve(),view='quiz',session=new Map(),items=[],position=0,current=null,selected=null,summaryPage=null,summaryQuestion=null,summaryZoom=100;
 const status=(text,warning=false)=>{$('save-status').textContent=text;$('save-status').classList.toggle('save-warning',warning);};
 function safe(raw){try{const s=typeof raw==='string'?JSON.parse(raw):raw;return s&&s.history&&typeof s.history==='object'&&!Array.isArray(s.history)?{updatedAt:Number(s.updatedAt)||0,history:s.history,roundHistory:s.roundHistory&&typeof s.roundHistory==='object'&&!Array.isArray(s.roundHistory)?s.roundHistory:Object.fromEntries(Object.entries(s.history).filter(([,h])=>h?.attempts).map(([id,h])=>[id,{lastCorrect:h.lastCorrect===true}]))}:null;}catch{return null;}}
 let local=null,cloud=null,loadFailed=false;
 try{local=safe(localStorage.getItem(key));}catch{}
 try{cloud=safe(await adapter.load());}catch{loadFailed=true;}
 if(disposed)return {dispose(){},flush:async()=>{}};
 state=(local?.updatedAt||0)>=(cloud?.updatedAt||0)?(local||cloud||state):(cloud||local||state);
 pending=!!local&&local.updatedAt>(cloud?.updatedAt||0);
 status(loadFailed?'기기 기록 불러옴 · 동기화 대기':'불러옴',loadFailed);
 async function flush(){
  if(disposed||!pending)return saveChain;
  const payload=JSON.stringify(state);
  saveChain=saveChain.catch(()=>{}).then(async()=>{
   if(disposed)return;
   try{await adapter.save(payload);if(disposed)return;if(JSON.stringify(state)===payload)pending=false;status(pending?'저장 중…':'저장됨');}
   catch{if(!disposed)status('기기에 저장됨 · 동기화 대기',true);}
  });
  return saveChain;
 }
 function save(){state.updatedAt=Date.now();pending=true;try{localStorage.setItem(key,JSON.stringify(state));}catch{status('기기 저장 실패 · 동기화 중',true);}void flush();}
 for(const unit of HANJIN_BANK.units){for(const id of ['unit','summary-unit']){const opt=document.createElement('option');opt.value=unit.id;opt.textContent=unit.id+'단원 · '+unit.title;$(id).append(opt);}}
 try{if(localStorage.getItem(key+':season')==='1')$('season').value='1';}catch{}
 const picker=makePicker($,()=>{if(core)rebuild();});
 function matches(q){
 if(core)return picker.matches(q);
 if(q.cat)return false;
 if(past){
  const v=$('past-scope').value;
  return q.source==='past'&&(v==='extra'?!q.unit:!!q.unit&&(v==='both'||v===String(q.year))&&($('unit').value==='all'||q.unit===Number($('unit').value)));
 }
 return q.source==='claude'&&($('source').value==='all'||q.section===$('source').value);}
 function shuffleItems(){const before=items.map(q=>q.id).join(',');for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]];}if(items.length>1&&items.map(q=>q.id).join(',')===before)[items[0],items[1]]=[items[1],items[0]];}
 function mostRecent(list){
  let latest=null,time=0;
  for(const q of list){const t=Number(state.history[q.id]?.lastAt)||0;if(t>time){latest=q;time=t;}}
  return latest;
 }
 function rebuild(resume){
 const saved=resume===bookmarks.get(mode())?resume:null;
 if(saved){
  $('unit').value=saved.unit;$('order').value=saved.order;$('wrong-only').checked=saved.wrong;
  $('source').value=saved.source;$('past-scope').value=saved.scope;
 }
 
 $('season').hidden=$('core-pick').hidden=$('core-kind').hidden=!core;
 $('source').hidden=past||core;$('past-scope').hidden=!past;
 for(const opt of $('unit').children)opt.hidden=past&&opt.value==='9';
 $('unit').hidden=!past||$('past-scope').value==='extra';
 $('past-note').hidden=!past;
 $('past-note').textContent=$('unit').hidden?'웅 정리본 12쪽 · 22학번 14, 16, 17, 19번':'22학번 14·16·17·19번은 범위 외에서 볼 수 있습니다.';
 if(saved){items=saved.items;position=saved.position;return;}
 items=questions.filter(q=>matches(q)&&(!$('wrong-only').checked||(state.history[q.id]?.attempts>0&&!state.history[q.id].lastCorrect)));if($('order').value==='random')shuffleItems();position=resume==="reset"?0:Math.max(0,items.indexOf(mostRecent(items)));
 if(core&&$('wrong-only').checked)for(const q of items)session.delete(q.id);
 render();}
 function metrics(){const scope=questions.filter(matches),done=scope.filter(q=>state.roundHistory[q.id]),ok=done.filter(q=>state.roundHistory[q.id].lastCorrect).length;$('progress').textContent='학습 '+done.length+' / '+scope.length+'문항';$('accuracy').textContent='최근 정답 '+ok+'문항';$('progress-bar').style.width=(scope.length?done.length/scope.length*100:0)+'%';}
 function renderNumbers(){const nav=$('numbers');nav.replaceChildren();for(const [index,q] of items.entries()){const b=document.createElement('button');b.type='button';b.textContent=q.cat?q.number:q.year?q.year+'-'+q.number:q.number;const h=state.roundHistory[q.id];b.className=(h?(h.lastCorrect?'ok':'bad'):'')+(index===position?' current':'');b.title=label(q)+(h?(h.lastCorrect?' · 이번 풀이 정답':' · 이번 풀이 오답'):' · 미학습');if(index===position)b.setAttribute('aria-current','step');b.onclick=()=>{position=index;render();};nav.append(b);}centerNumber();}
 function centerNumber(){const nav=$('numbers');const active=nav.querySelector('[aria-current]');if(active)nav.scrollTo({left:Math.max(0,active.offsetLeft-nav.offsetLeft-nav.clientWidth/2+active.clientWidth/2),behavior:'instant'});}
 function roundEnd(){
  return core&&items.length>0&&items.every(q=>session.has(q.id));
 }
 function missed(){return items.filter(q=>!state.history[q.id]?.lastCorrect);}
 // Keep the bank in source order. Only the current attempt uses display indices.
 const lastOrders=new Map();
 function forAttempt(source){
  if(source.kind==='OX'||source.options.length<2)return source;
  const order=source.options.map((_,i)=>i);
  const cacheKey=key+':choices:'+source.id;
  let previous=lastOrders.get(source.id);
  if(!previous){try{previous=sessionStorage.getItem(cacheKey);}catch{}}
  for(let i=order.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [order[i],order[j]]=[order[j],order[i]];
  }
  if(order.join(',')===previous){
   const j=1+Math.floor(Math.random()*(order.length-1));
   [order[0],order[j]]=[order[j],order[0]];
  }
  lastOrders.set(source.id,order.join(','));
  try{sessionStorage.setItem(cacheKey,order.join(','));}catch{}
  const labels='①②③④⑤';
  const renumber=mark=>{
   const idx=source.options.findIndex((_,i)=>circle(source,i)===mark);
   return idx<0?mark:labels[order.indexOf(idx)];
  };
  let note=source.note;
  if(source.year&&note){
   note=note.replace('첫 선지는 ① 또는 ②로 복기됨',labels[order.indexOf(0)]+'은 원문 ① 또는 ②로 복기됨');
   if(note.includes('미복기')&&/[①-⑤]/.test(note))note='원문 '+note;
   else if(!note.includes('원문'))note=note.replace(/[①-⑤]/g,renumber);
  }
  return {...source,nums:undefined,note,options:order.map(i=>source.options[i]),
   answer:order.indexOf(source.answer),
   explanation:source.year?source.explanation.replace(/[①-⑤]/g,renumber):source.explanation};
 }
 function render(){
  metrics();$('empty').textContent=core?($('wrong-only').checked?'선택한 범주에 다시 풀 오답이 없습니다.':'선택한 범주에 해당 유형이 없습니다. 범주나 유형을 변경해 주세요.'):'해당하는 문제가 없습니다.';current=items[position]||null;$('empty').hidden=!!current;$('question').hidden=!current;if(!current)return;
  const response=session.get(current.id);
  current=response?.question??forAttempt(current);
  const q=current;selected=response?.selected??null;
  renderNumbers();$('position').textContent=(position+1)+' / '+items.length;$('related').hidden=false;
 $('reveal').textContent=manual(q)?'복기·해설 보기':'정답 보기';
 $('core-ref').hidden=true;
 $('related').textContent=!q.year?'관련 개념':'관련 정리';
 $('options').classList.toggle('ox',q.kind==='OX');
 $('meta').textContent=q.cat?['시즌 '+(q.season||1),GROUPS[q.group-1],String(q.cat).padStart(2,'0')+'. '+q.topic,q.kind].join(' · '):q.year?[label(q),unitName(q),manual(q)?'직접 채점':'객관식',q.note].filter(Boolean).join(' · '):'모의고사 2회 · '+q.number+'번 · '+q.section+' · 객관식';$('stem').textContent=q.stem;
  $('options').replaceChildren();q.options.forEach((text,i)=>{const b=document.createElement('button');b.type='button';b.className='option';const n=document.createElement('span'),t=document.createElement('span');n.textContent=circle(q,i);t.textContent=text;b.append(n,t);if(manual(q)){const d=document.createElement('div');d.className='option static';d.append(n,t);$('options').append(d);return;}b.setAttribute('aria-pressed',String(selected===i));b.onclick=()=>{if(current!==q||session.has(q.id))return;selected=i;grade();};$('options').append(b);});
  $('reveal').hidden=!!response;$('next').hidden=!response;$('feedback').hidden=!response;$('prior').disabled=items.length<2;$('skip').disabled=items.length<2;
  $('next').textContent='다음 문제';
  if(response){
   showFeedback(q,response);
   if(roundEnd()){
    const bad=missed().length;
    $('next').textContent=bad?'오답 '+bad+'문항 다시 풀기':'새 세트 시작';
    $('feedback').append(document.createTextNode('\n\n이번 세트 '+(items.length-bad)+' / '+items.length+' 정답'+(bad?' · 정답을 확인한 문제도 다시 풀 수 있습니다.':' · 모두 맞혔습니다.')));
   }
  }
 }
 function showFeedback(q,response){
 if(manual(q)){
 const f=$('feedback'),heading=document.createElement('strong');
 heading.textContent=response.self===undefined?'복기 및 해설':response.self?'맞았어요':'다시 풀 문제';
 f.replaceChildren(heading,document.createTextNode(q.explanation));
 if(response.self===undefined){
 $('next').hidden=true;
 const row=document.createElement('div');row.className='review';
 for(const ok of [false,true]){
 const b=document.createElement('button');b.type='button';b.textContent=ok?'맞았어요':'틀렸어요';
 if(ok)b.className='primary';
 b.onclick=()=>{if(current!==q||response.self!==undefined)return;session.delete(q.id);grade(false,ok);};row.append(b);
 }f.append(row);
 }return;
 }
for(const [i,b] of [...$('options').children].entries()){b.disabled=true;b.classList.toggle('correct',i===q.answer);b.classList.toggle('wrong',!response.revealed&&i===response.selected&&i!==q.answer);b.setAttribute('aria-pressed',String(i===response.selected));const mark=document.createElement('span');mark.textContent=i===q.answer?'정답':(!response.revealed&&i===response.selected?'선택':'');if(mark.textContent){mark.style.cssText='font-size:14px;white-space:nowrap;margin-left:auto';b.append(mark);}}const f=$('feedback');f.replaceChildren();const heading=document.createElement('strong');heading.textContent=response.revealed?'정답 '+circle(q,q.answer):(response.selected===q.answer?'O':'X')+' · 정답 '+circle(q,q.answer);f.append(heading,document.createTextNode(q.explanation));}
 function grade(revealed=false,self){const q=current;if(!q||session.has(q.id)||(!revealed&&selected===null&&self===undefined))return;const response={question:q,selected:revealed?null:selected,revealed};session.set(q.id,response);
 if(manual(q)){
  if(revealed){render();$('feedback').scrollIntoView({block:'nearest'});return;}
  response.self=self;
 }
 const h=state.history[q.id]||{attempts:0,wrong:0,reveals:0};const correct=manual(q)?self:!revealed&&selected===q.answer;state.history[q.id]={attempts:(h.attempts||0)+1,wrong:(h.wrong||0)+(!correct&&!revealed?1:0),reveals:(h.reveals||0)+(revealed?1:0),lastCorrect:correct,lastAt:Date.now()};state.roundHistory[q.id]={lastCorrect:correct};save();render();$('next').focus({preventScroll:true});if(past||core)$('next').parentElement?.scrollIntoView({block:'nearest'});if(past||core)$('feedback').scrollIntoView({block:'nearest'});}
 function move(delta){if(!items.length)return;position=(position+delta+items.length)%items.length;render();$('numbers').scrollIntoView({block:'start'});}
 function focusHighlight(){
 if(summaryQuestion&&summaryPage!==summaryQuestion.summaryPage){$('summary-image').scrollTo({top:0,left:0,behavior:'instant'});return;}
 const rect=summaryQuestion?.summaryHighlights?.[0];if(!rect)return;const viewer=$('summary-image'),sheet=$('page-sheet');viewer.scrollTo({top:Math.max(0,rect[1]/100*sheet.offsetHeight-70),left:Math.max(0,rect[0]/100*sheet.offsetWidth-18),behavior:'instant'});}
 function setSummaryZoom(value){summaryZoom=Math.max(100,Math.min(250,value));$('page-sheet').style.width=summaryZoom+'%';$('zoom-label').textContent=summaryZoom+'%';$('zoom-out').disabled=summaryZoom===100;$('zoom-in').disabled=summaryZoom===250;requestAnimationFrame(focusHighlight);}
 function turnPage(page){
  if(page<1||page>24)return;
  summaryPage=page;renderSummary();
 }
 for(let page=1;page<=24;page++){
  const option=document.createElement('option');option.value=page;option.textContent=page+' / 24쪽';$('page-select').append(option);
 }
 $('page-select').onchange=()=>turnPage(Number($('page-select').value));
 $('page-prev').onclick=()=>turnPage(summaryPage-1);
 $('page-next').onclick=()=>turnPage(summaryPage+1);
 $('switch-ref').onclick=()=>{
  const link=summaryQuestion.classPage?coreReference(summaryQuestion):classReference(summaryQuestion);
  summaryQuestion=link;summaryPage=link.summaryPage;renderSummary();
 };
 function renderSummary(){
 const cls=summaryQuestion?.classPage;
 const swap=$('switch-ref');
 swap.hidden=!(classPages[summaryQuestion?.id]&&corePages[summaryQuestion.id]);
 if(!swap.hidden)swap.textContent=cls?'반참공 '+corePages[summaryQuestion.id]?.[0]+'쪽 보기':'써머리 '+classPages[summaryQuestion?.id]+'쪽 보기';
 $('pdf-link').hidden=false;
 $('focus-highlight').hidden=false;
 if(cls){
  const page=summaryQuestion.summaryPage;
  $('past-pages').hidden=$('summary-unit').hidden=$('pdf').hidden=true;
  $('summary-location').textContent='23학번 써머리 · '+page+'쪽';
  $('summary-tools').hidden=$('summary-image').hidden=false;
  $('highlight-toggle').parentElement.hidden=$('focus-highlight').hidden=$('highlight-layer').hidden=true;
  $('highlight-layer').replaceChildren();
  $('ref-note').hidden=true;
  const image=$('summary-page-image');
  const url=new URL('./hanjin-class/'+page+'.webp',import.meta.url).href;
  $('pdf-link').href=url;
  $('image-error').hidden=true;
  image.hidden=false;image.removeAttribute('width');image.removeAttribute('height');
  image.alt=summaryQuestion.topic+' · 23학번 써머리 '+page+'쪽';
  image.onload=()=>{$('summary-image').scrollTo({top:0,left:0});};
  image.onerror=()=>{image.hidden=true;$('ref-note').hidden=false;$('ref-note').textContent='원문을 불러오지 못했습니다.\n'+summaryQuestion.explanation;};
  image.src=url;setSummaryZoom(100);$('summary-image').scrollTo({top:0,left:0});return;
 }
 const isPast=['past','core','claude'].includes(summaryQuestion?.source);
 $('past-pages').hidden=!isPast;$('summary-unit').hidden=isPast;
 const u=HANJIN_BANK.units.find(x=>x.id===Number($('summary-unit').value))||HANJIN_BANK.units[0];const page=summaryPage||u.page;if(isPast){
  $('page-select').value=String(page);$('page-prev').disabled=page===1;$('page-next').disabled=page===24;
 }
 const url=new URL(isPast?'./hanjin-bancham/summary.pdf':'./hanjin-summary.pdf',import.meta.url).href+'#page='+page+'&view=FitH&navpanes=0';$('summary-location').textContent=(isPast?'한진 기말 반참공 · ':'단원별 핵심정리 · 원문 ')+page+'쪽';$('pdf-link').href=url;const marked=isPast||!!summaryQuestion?.summaryHighlights?.length;
 const atTarget=!isPast||page===summaryQuestion.summaryPage;
 $('ref-note').hidden=!(atTarget&&summaryQuestion?.partial);
 $('ref-note').textContent=$('ref-note').hidden?'':'반참공에는 일부만 나와 있어 써머리 해설을 함께 표시합니다.\n'+summaryQuestion.explanation;
 $('highlight-toggle').parentElement.hidden=!atTarget;
 $('focus-highlight').textContent=isPast?'문제 위치로':'표시 부분으로';$('summary-tools').hidden=!marked;$('summary-image').hidden=!marked;$('pdf').hidden=marked;if(marked){
  const layer=$('highlight-layer');layer.replaceChildren();for(const [left,top,width,height] of (atTarget?summaryQuestion.summaryHighlights:[])){const mark=document.createElement('span');mark.className='summary-highlight';Object.assign(mark.style,{left:left+'%',top:top+'%',width:width+'%',height:height+'%'});layer.append(mark);}layer.hidden=!$('highlight-toggle').checked;
  $('image-error').hidden=true;const image=$('summary-page-image');image.width=isPast?1556:1530;image.height=isPast?2200:1980;image.hidden=false;image.alt='원문 '+page+'쪽 · '+label(summaryQuestion)+' 관련 정리';image.onload=()=>requestAnimationFrame(focusHighlight);image.onerror=()=>{$('image-error').hidden=false;image.hidden=true;};image.src=new URL((isPast?'./hanjin-bancham/':'./hanjin-summary-pages/page-')+String(page).padStart(2,'0')+'.webp',import.meta.url).href;setSummaryZoom(100);if(image.complete)requestAnimationFrame(focusHighlight);
 }else{const frame=$('pdf').cloneNode(false);frame.src=url;$('pdf').replaceWith(frame);}}
 function showStats(){const tried=questions.filter(q=>state.history[q.id]?.attempts);const sums=tried.reduce((s,q)=>{const h=state.history[q.id];s[0]+=h.attempts||0;s[1]+=h.wrong||0;s[2]+=h.reveals||0;return s;},[0,0,0]);$('metrics').replaceChildren();const labels=[['학습한 문항',tried.length+' / '+questions.length],['누적 풀이',sums[0]+'회'],['오답',sums[1]+'회'],['정답 확인',sums[2]+'회']];for(const [name,value] of labels){const d=document.createElement('div'),b=document.createElement('b');b.textContent=value;d.append(b,document.createTextNode(name));$('metrics').append(d);}$('stat-items').replaceChildren();if(!tried.length)$('stat-items').textContent='아직 풀이 기록이 없습니다.';tried.sort((a,b)=>(Number(state.history[a.id].lastCorrect)-Number(state.history[b.id].lastCorrect))||((state.history[b.id].wrong||0)-(state.history[a.id].wrong||0)));for(const q of tried){const h=state.history[q.id],b=document.createElement('button'),name=document.createElement('strong'),desc=document.createElement('span');b.type='button';b.className='stat';name.textContent=label(q)+' · '+unitName(q);desc.textContent='풀이 '+h.attempts+'회 · 오답 '+h.wrong+'회 · '+(h.lastCorrect?'최근 정답':'복습 필요');b.append(name,desc);b.onclick=()=>{rememberTab();past=!!q.year;core=!!q.cat;if(core)picker.include(q);else if(past)$('past-scope').value=q.unit?String(q.year):'extra';else $('source').value='all';$('unit').value='all';$('wrong-only').checked=false;$('order').value='ordered';session.delete(q.id);rebuild();position=items.indexOf(q);showView(mode(),true);};$('stat-items').append(b);}}
 const bookmarks=new Map(),seasonPositions=new Map();
 let activeSeason=$('season').value;
 $('season').onchange=()=>{
  if(current?.cat)seasonPositions.set(activeSeason,current.id);
  activeSeason=$('season').value;
  try{localStorage.setItem(key+':season',activeSeason);}catch{}
  $('core-kind').value='전체';$('wrong-only').checked=false;
  picker.sync();rebuild();
  const last=items.findIndex(q=>q.id===seasonPositions.get(activeSeason));
  if(last>=0){position=last;render();}
  focusQuestion();
 };
 function mode(){return core?'core':past?'past':'quiz';}
 function rememberTab(){
  bookmarks.set(mode(),{items,position,unit:$('unit').value,source:$('source').value,
   scope:$('past-scope').value,order:$('order').value,wrong:$('wrong-only').checked});
 }
 function focusQuestion(){
  if(view!==mode()||!current)return;
  centerNumber();
  $('numbers').scrollIntoView({block:'start',behavior:'instant'});
 }
 function showView(next,explicit=false){
  const practice=['core','past','quiz'].includes(next);
  const switching=practice&&next!==mode();
  const restore=switching&&bookmarks.get(next);
  if(switching){
   rememberTab();core=next==='core';past=next==='past';
   $('unit').value='all';$('wrong-only').checked=false;
   if(!restore){
    const recent=mostRecent(questions.filter(q=>(q.cat?'core':q.year?'past':'quiz')===next&&(!core||(q.season||1)===+$('season').value)));
    if(recent&&!matches(recent)){
     if(core)picker.include(recent);
     else if(past)$('past-scope').value=recent.unit?'both':'extra';
     else $('source').value='all';
    }
   }
   rebuild(restore);
  }
  view=next;
  for(const id of ['quiz','summary','stats'])$(id).hidden=id!==(practice?'quiz':next);
  root.querySelectorAll('[data-view]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.view===next)));
  if(next==='summary')renderSummary();
  if(next==='stats')showStats();
  if(!practice)return;
  if(switching||explicit)render();
  focusQuestion();
 }
 root.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{if(b.dataset.view==='summary'&&((summaryQuestion?.year&&!past)||(summaryQuestion?.cat&&!core)||(summaryQuestion?.source==='claude'&&(past||core)))){summaryQuestion=null;summaryPage=null;}showView(b.dataset.view);});for(const id of ['source','unit','order','past-scope'])$(id).onchange=rebuild;$('wrong-only').onchange=()=>{if($('wrong-only').checked)for(const q of questions.filter(matches))if(!state.history[q.id]?.lastCorrect)session.delete(q.id);rebuild();};
 $('restart').onclick=()=>{for(const q of questions.filter(matches)){session.delete(q.id);delete state.roundHistory[q.id];}save();rebuild('reset');};$('shuffle').onclick=()=>{$('order').value='random';shuffleItems();position=0;render();};$('reveal').onclick=()=>grade(true);$('prior').onclick=()=>move(-1);$('skip').onclick=()=>move(1);$('next').onclick=()=>{
 if(!core){move(1);return;}
 if(roundEnd()){
  const bad=missed();
  if(bad.length){
   items=bad;for(const q of items)session.delete(q.id);
   if($('order').value==='random')shuffleItems();
   position=0;render();
  }else{
   $('wrong-only').checked=false;$('restart').onclick();
  }
 }else{
  let n=1;while(n<items.length&&session.has(items[(position+n)%items.length].id))n++;
  move(n);return;
 }
 $('numbers').scrollIntoView({block:'start'});
};$('related').onclick=()=>{if(!current)return;
 const link=core?coreReference(current):current;
 if(!link){
  const panel=$('core-ref');panel.hidden=!panel.hidden;
  $('related').textContent=panel.hidden?'관련 개념':'개념 닫기';
  if(!panel.hidden){
   const title=document.createElement('strong');title.textContent=current.season?current.topic+' · 써머리 해설\n':current.topic+' · 써머리 해설\n';
   const same=current.season?[current]:CORE.filter(x=>!x.season&&x.cat===current.cat);
   panel.replaceChildren(title,document.createTextNode(same.map(x=>x.explanation.split('\n')[0]).join('\n\n')+'\n\n'+same[0].explanation.split('\n')[1]));
   const pdf=document.createElement('a');pdf.href=new URL('./hanjin-bancham/summary.pdf',import.meta.url).href;pdf.target='_blank';pdf.rel='noopener';pdf.textContent='반참공 전체 보기';
   panel.append(document.createTextNode('\n'),pdf);
   panel.scrollIntoView({block:'nearest'});
  }return;
 }if(past)$('summary-unit').value=current.unit;summaryPage=link.summaryPage;summaryQuestion=link;showView('summary');$('summary').scrollIntoView({block:'start'});};$('summary-unit').onchange=()=>{summaryPage=null;summaryQuestion=null;renderSummary();};$('return-quiz').onclick=()=>{showView(mode());};$('highlight-toggle').onchange=()=>{$('highlight-layer').hidden=!$('highlight-toggle').checked;};$('focus-highlight').onclick=()=>{if(summaryQuestion&&summaryPage!==summaryQuestion.summaryPage)turnPage(summaryQuestion.summaryPage);else focusHighlight();};$('zoom-out').onclick=()=>setSummaryZoom(summaryZoom-25);$('zoom-in').onclick=()=>setSummaryZoom(summaryZoom+25);$('zoom-fit').onclick=()=>setSummaryZoom(100);
 const online=()=>void flush();const visibility=()=>{if(document.visibilityState==='hidden')void flush();};window.addEventListener('online',online);document.addEventListener('visibilitychange',visibility);
 const latestQuiz=mostRecent(questions.filter(q=>!q.cat&&!q.year));
 if(latestQuiz&&!matches(latestQuiz))$('source').value='all';
 rebuild();if(pending)void flush();
 return {flush,focusQuestion,dispose(){disposed=true;window.removeEventListener('online',online);document.removeEventListener('visibilitychange',visibility);root.replaceChildren();}};
}

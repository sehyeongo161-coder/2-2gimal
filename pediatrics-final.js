import { PEDIATRICS_META, PEDIATRICS_TOPICS } from './pediatrics-final-data.js?v=20261217-21';
import { mountPediatricsMatching, isPastExamRow } from './pediatrics-matching.js?v=20261218-mc60';

const root = document.querySelector('#pediatrics-area');
if (root) {
  const esc = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const nl2br = s => esc(s).replace(/\n/g, '<br>');
  const norm = s => String(s ?? '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');

  function topicSearchBlob(t) {
    const parts = [
      t.num, t.title, t.pastRefs, t.chapter, t.chapterDetail,
      ...(t.extraLectureLines || []),
      ...(t.notes || []),
      ...(t.figures || []).map(f => `${f.alt || ''} ${f.caption || ''} ${f.searchText || ''}`),
      ...(t.questions || []).map(q => `${q.kind || ''} ${q.prompt || ''} ${q.answer || ''}`),
      ...(t.tables || []).flatMap(tb => [
        tb.caption || '',
        ...(tb.headers || []),
        ...(tb.rows || []).flat()
      ])
    ];
    return norm(parts.join(' '));
  }

  const indexedTopics = PEDIATRICS_TOPICS.map(t => ({ ...t, _search: topicSearchBlob(t) }));
  const chapters = [...new Set(indexedTopics.map(t => t.chapter).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }));

  root.innerHTML = `
<style>
#pediatrics-area{min-width:0;overflow-wrap:anywhere;font-family:Pretendard,'Apple SD Gothic Neo','Malgun Gothic','Noto Sans CJK KR','Noto Serif CJK KR','PingFang SC','Microsoft YaHei','Batang',sans-serif}
#pediatrics-area .ped-subtitle{margin:6px 0 0;font-size:13px;color:#5a6f8a;font-weight:560}
#pediatrics-area .ped-legend{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#pediatrics-area .ped-legend-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;border:1px solid transparent}
#pediatrics-area .ped-legend-chip.is-blue{background:#eef5fd;color:#214f8a;border-color:#cfe0f6}
#pediatrics-area .ped-legend-chip.is-orange{background:#fff5eb;color:#a85012;border-color:#f3d7bd}
#pediatrics-area .ped-legend-chip.is-red{background:#fff0ef;color:#b83227;border-color:#f2c9c5}
#pediatrics-area .ped-legend-dot{width:8px;height:8px;border-radius:50%;background:currentColor;flex:none}
#pediatrics-area .ped-toolbar{background:#fff;border:1px solid var(--border);border-radius:16px;padding:18px 20px;margin-bottom:18px;display:grid;gap:12px}
#pediatrics-area .ped-toolbar-row{display:flex;flex-wrap:wrap;align-items:center;gap:9px}
#pediatrics-area .ped-search-wrap{flex:1 1 240px;display:flex;align-items:center;gap:6px;min-width:0}
#pediatrics-area .ped-search{flex:1;min-width:0;min-height:42px;padding:9px 12px;border:1px solid #cbd9e9;border-radius:10px;background:#fff;color:#202e42;font-size:14px}
#pediatrics-area .ped-search::placeholder{color:#94a3b8}
#pediatrics-area .ped-clear{min-height:42px;padding:8px 12px;font-size:13px;color:var(--muted)}
#pediatrics-area .ped-chapter{min-height:42px;padding:9px 30px 9px 12px;border:1px solid var(--border);border-radius:10px;background:#fff;color:#29415e;font-weight:650;font-size:13px}
#pediatrics-area .ped-toggle{min-height:40px;padding:7px 13px;font-size:13px;font-weight:720;border-radius:10px;border:1px solid #cfdced;background:#fff;color:#2b4c77}
#pediatrics-area .ped-toggle[aria-pressed="true"]{background:#244d83;border-color:#244d83;color:#fff}
#pediatrics-area .ped-toggle.is-orange[aria-pressed="true"]{background:#b85814;border-color:#b85814;color:#fff}
#pediatrics-area .ped-toggle.is-red[aria-pressed="true"]{background:#b83227;border-color:#b83227;color:#fff}
#pediatrics-area .ped-segmented{display:flex;flex-wrap:wrap;align-items:center;gap:3px;padding:3px;border:1px solid #e2e8f0;border-radius:10px;background:#f2f5f8}
#pediatrics-area .ped-segmented button{min-height:34px;padding:6px 11px;border:0;border-radius:8px;background:none;color:#6d7d94;font-size:13px;font-weight:730}
#pediatrics-area .ped-segmented button[aria-pressed="true"]{background:#fff;color:var(--navy);box-shadow:0 1px 4px #1c345c18}
#pediatrics-area .ped-strip{margin-bottom:0;padding-bottom:6px}
#pediatrics-area .ped-strip .bj-number{min-width:44px;height:38px;font-size:13px}
#pediatrics-area .ped-strip .bj-number.is-supp{background:#f5f0fb;color:#62428b;border-color:#dfd3f0}
#pediatrics-area .ped-strip .bj-number.is-check{background:#fff8eb;color:#995c15;border-color:#efd6ad}
#pediatrics-area .ped-cards{display:grid;gap:18px}
#pediatrics-area .ped-card{scroll-margin-top:78px;padding:24px 26px}
#pediatrics-area .ped-card.is-check{border-color:#ebd4ac}
#pediatrics-area .ped-card.is-supp{border-color:#dcd2ec}
#pediatrics-area .ped-card-head{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;padding-bottom:14px;border-bottom:1px solid #e6ecf4;margin-bottom:16px}
#pediatrics-area .ped-title-wrap{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}
#pediatrics-area .ped-num{display:inline-flex;align-items:center;justify-content:center;min-width:34px;height:28px;padding:0 8px;border-radius:8px;background:#eaf2fb;color:#244d83;font-size:13px;font-weight:850}
#pediatrics-area .ped-card-head h2{font-size:20px;margin:0;color:#1b314d;letter-spacing:-.45px}
#pediatrics-area .ped-meta{margin:6px 0 0;font-size:13px;color:#245694;font-weight:600}
#pediatrics-area .ped-badges{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
#pediatrics-area .ped-badge{display:inline-flex;align-items:center;padding:4px 9px;border-radius:7px;font-size:12px;font-weight:760;background:#eef4fb;color:#285082}
#pediatrics-area .ped-solve-btn{display:inline-flex;align-items:center;gap:4px;min-height:30px;padding:4px 11px;border-radius:8px;border:1px solid #244d83;background:#244d83;color:#fff;font-size:12px;font-weight:760;white-space:nowrap}
#pediatrics-area .ped-solve-btn:hover{background:#3469a8;border-color:#3469a8}
#pediatrics-area .ped-badge.is-supp{background:#f4effb;color:#613e8d}
#pediatrics-area .ped-badge.is-check{background:#fff5e3;color:#9a5810;border:1px solid #f0d4a4}
#pediatrics-area .ped-table-block{margin:0 0 16px}
#pediatrics-area .ped-table-cap{font-size:13px;font-weight:760;color:#244d83;margin:0 0 7px}
#pediatrics-area .ped-scroll{overflow-x:auto;-webkit-overflow-scrolling:touch;border:1px solid #dde6f0;border-radius:11px;background:#fff;scrollbar-width:thin}
#pediatrics-area .ped-table{width:100%;border-collapse:collapse;font-size:14px;line-height:1.68}
#pediatrics-area .ped-table.is-wide{min-width:600px}
#pediatrics-area .ped-table.is-xwide{min-width:740px}
#pediatrics-area .ped-table th{text-align:left;padding:10px 13px;background:#eef4fb;color:#21497d;font-size:13px;font-weight:780;border-bottom:1px solid #d7e2ef;white-space:nowrap}
#pediatrics-area .ped-table td{padding:10px 13px;border-bottom:1px solid #edf2f7;vertical-align:top;word-break:keep-all}
#pediatrics-area .ped-table tr:last-child td{border-bottom:0}
#pediatrics-area .ped-table.is-lecture td:first-child{color:#214f8a;font-weight:700;background:#fafcff;min-width:78px;width:1%;white-space:nowrap}
#pediatrics-area .ped-table.is-lecture td:not(:first-child){color:#a85012;font-weight:560}
#pediatrics-area .ped-table.is-textbook th{background:#f3f5f8;color:#334155}
#pediatrics-area .ped-table.is-textbook td:first-child{color:#1f3552;font-weight:720;background:#fafbfd;min-width:76px;max-width:190px;word-break:keep-all}
#pediatrics-area .ped-table.is-textbook td:not(:first-child){color:#2b3b4e}
#pediatrics-area .ped-table tr.is-past-row td{background:#fff6f6}
#pediatrics-area .ped-table tr.is-past-row td:first-child{background:#ffeded;color:#b82828;box-shadow:inset 3px 0 0 #d64545}
#pediatrics-area .ped-table tr.is-past-row td:not(:first-child){color:#8f2424}
#pediatrics-area .ped-past-tag{display:inline-flex;align-items:center;margin-left:6px;padding:1px 6px;border-radius:5px;background:#d64545;color:#fff;font-size:10.5px;font-weight:800;vertical-align:1px}
#pediatrics-area .ped-cell-mask.is-hidden-col0 .ped-past-tag{visibility:hidden}
#pediatrics-area .ped-cell-mask{cursor:pointer;position:relative;transition:background .15s}
#pediatrics-area .ped-cell-mask.is-hidden{color:transparent!important;background:#fff4e6!important;user-select:none;border-radius:4px}
#pediatrics-area .ped-cell-mask.is-hidden::after{content:'클릭하여 확인';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#b86b2a;font-size:12px;font-weight:720;padding:4px}
#pediatrics-area .ped-cell-mask.is-hidden-col0{color:transparent!important;background:#eaf2fc!important;user-select:none}
#pediatrics-area .ped-cell-mask.is-hidden-col0::after{content:'연령 확인';position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#2c5b96;font-size:12px;font-weight:750;padding:4px}
#pediatrics-area .ped-fig{margin:0 0 16px;text-align:center}
#pediatrics-area .ped-fig button{display:inline-block;max-width:100%;padding:10px;cursor:zoom-in;border:1px solid #dbe4f0;border-radius:12px;background:#fff}
#pediatrics-area .ped-fig img{display:block;max-width:100%;max-height:380px;object-fit:contain;margin:0 auto;border-radius:6px;background:#fff}
#pediatrics-area .ped-fig small{display:block;margin-top:7px;font-size:12px;color:var(--muted)}
#pediatrics-area .ped-extra-lecture{margin:0 0 14px;padding:12px 15px;border-radius:10px;background:#fff7ef;border:1px solid #f2d9bf;color:#a85012;font-size:14px;font-weight:620;line-height:1.75}
#pediatrics-area .ped-extra-lecture p{margin:0}
#pediatrics-area .ped-extra-lecture p+p{margin-top:4px}
#pediatrics-area .ped-qa-list{display:grid;gap:10px;margin:14px 0 0}
#pediatrics-area .ped-qa{border:1px solid #dce7f5;border-radius:12px;padding:14px 16px;background:#f8fbff}
#pediatrics-area .ped-q{display:flex;align-items:baseline;gap:8px;color:#1d4e89;font-size:15px;font-weight:750;line-height:1.65}
#pediatrics-area .ped-q-kind{flex:none;display:inline-flex;align-items:center;padding:2px 8px;border-radius:6px;background:#245694;color:#fff;font-size:11px;font-weight:800}
#pediatrics-area .ped-a-wrap{margin-top:10px}
#pediatrics-area .ped-a-btn{width:100%;text-align:left;padding:10px 13px;border-radius:9px;border:1px solid #f2c9c5;background:#fff5f4;color:#b83227;font-size:15px;font-weight:750;line-height:1.6;min-height:42px;transition:background .15s}
#pediatrics-area .ped-a-btn:hover{background:#ffebe9}
#pediatrics-area .ped-a-btn.is-masked{background:#fdf2f2;border-style:dashed;color:#a95b55;text-align:center;font-size:13px;font-weight:720}
#pediatrics-area .ped-notes{margin:13px 0 0;padding:12px 15px;border-radius:10px;background:#f1f6fd;border-left:3px solid #3c70b2;color:#214f8a;font-size:13.5px;line-height:1.75}
#pediatrics-area .ped-notes p{margin:0}
#pediatrics-area .ped-notes p+p{margin-top:5px}
#pediatrics-area .ped-empty{background:#fff;border:1px solid var(--border);border-radius:16px;padding:48px 20px;text-align:center}
#pediatrics-area .ped-empty h3{margin:0 0 8px;font-size:18px}
#pediatrics-area .ped-empty p{margin:0;color:var(--muted);font-size:14px}
#pediatrics-area .ped-zoom{max-width:96vw;width:min(96vw,980px);max-height:95dvh;border:0;border-radius:14px;padding:12px;overscroll-behavior:contain}
#pediatrics-area .ped-zoom::backdrop{background:#101722cc}
#pediatrics-area .ped-zoom-bar{position:sticky;left:0;top:0;background:#fff;display:flex;justify-content:flex-end;gap:6px;padding:4px 0 10px}
#pediatrics-area .ped-zoom-bar button{min-height:34px;padding:5px 12px;font-size:13px}
#pediatrics-area .ped-zoom img{display:block;max-width:none;width:100%;margin:0 auto;border-radius:6px;background:#fff}
@media(max-width:650px){
  #pediatrics-area .ped-toolbar{padding:14px 13px}
  #pediatrics-area .ped-card{padding:18px 14px}
  #pediatrics-area .ped-card-head h2{font-size:18px}
  #pediatrics-area .ped-table{font-size:13px}
  #pediatrics-area .ped-table th,#pediatrics-area .ped-table td{padding:8px 10px}
}
</style>
<nav class="sanghan-mode-nav" aria-label="소아과학 학습 탭">
  <button type="button" data-ped-tab="past" aria-pressed="true" aria-controls="ped-past-panel">족보 58</button>
  <button type="button" data-ped-tab="quiz" aria-pressed="false" aria-controls="ped-quiz-panel">매칭 문제</button>
  <button type="button" data-ped-tab="table" aria-pressed="false" aria-controls="ped-table-panel">암기표</button>
</nav>
<section id="ped-past-panel"></section><section id="ped-quiz-panel" hidden></section>
<section id="ped-table-panel" hidden>
<div class="summary-card">
  <div class="summary-title">
    <strong>${esc(PEDIATRICS_META.title)}</strong>
    <div class="summary-metrics" id="ped-metrics"></div>
  </div>
  ${PEDIATRICS_META.subtitle ? `<p class="ped-subtitle">${esc(PEDIATRICS_META.subtitle)}</p>` : ''}
  <div class="ped-legend" aria-label="색상 규칙 안내">
    ${PEDIATRICS_META.legend.map(l => `<span class="ped-legend-chip is-${l.key}"><span class="ped-legend-dot" aria-hidden="true"></span>${esc(l.label)}: ${esc(l.desc)}</span>`).join('')}
    <span class="ped-legend-chip is-red"><span class="ped-legend-dot" aria-hidden="true"></span>족보 행: 21·22학번 기출 출제 항목</span>
  </div>
</div>
<div class="ped-toolbar">
  <div class="ped-toolbar-row">
    <div class="ped-search-wrap">
      <input id="ped-search" class="ped-search" type="search" placeholder="질환명·비타민·월령·기출·표 내용 검색" aria-label="소아과 암기표 검색">
      <button type="button" id="ped-clear-search" class="ped-clear" hidden>초기화</button>
    </div>
    <select id="ped-chapter-filter" class="ped-chapter" aria-label="장별 필터">
      <option value="all">전체 장</option>
      ${chapters.map(ch => `<option value="${esc(ch)}">${esc(ch)}</option>`).join('')}
    </select>
  </div>
  <div class="ped-toolbar-row">
    <button type="button" id="ped-hide-answers" class="ped-toggle is-red" aria-pressed="false">정답 가리기</button>
    <button type="button" id="ped-hide-cells" class="ped-toggle is-orange" aria-pressed="false">강의 내용 가리기</button>
    <button type="button" id="ped-hide-col0" class="ped-toggle" aria-pressed="false">첫 열(연령·항목) 가리기</button>
  </div>
  <nav id="ped-number-strip" class="bj-number-strip ped-strip" aria-label="소아과 암기표 주제 번호 바로가기"></nav>
</div>
<div id="ped-cards" class="ped-cards"></div>
</section>
<dialog class="ped-zoom" aria-label="소아과 참고 그림 확대">
  <div class="ped-zoom-bar">
    <button type="button" class="ped-zoom-out">축소</button>
    <button type="button" class="ped-zoom-in">확대</button>
    <button type="button" class="ped-zoom-close primary">닫기</button>
  </div>
  <img alt="소아과 참고 그림 확대">
</dialog>`;

  const $ = s => root.querySelector(s);
  const quizPanel = $('#ped-quiz-panel');
  const tablePanel = $('#ped-table-panel');
  const tabBtns = [...root.querySelectorAll('[data-ped-tab]')];
  const metricsEl = $('#ped-metrics');
  const chapterSel = $('#ped-chapter-filter');
  const searchInput = $('#ped-search');
  const clearSearchBtn = $('#ped-clear-search');
  const hideAnswersBtn = $('#ped-hide-answers');
  const hideCellsBtn = $('#ped-hide-cells');
  const hideCol0Btn = $('#ped-hide-col0');
  const stripEl = $('#ped-number-strip');
  const cardsEl = $('#ped-cards');
  const dlg = $('dialog.ped-zoom');
  const dlgImg = $('dialog.ped-zoom img');

  let activeChapter = 'all';
  let searchQuery = '';
  let hideAnswers = false;
  let hideCells = false;
  let hideCol0 = false;

  $('.ped-zoom-out').onclick = () => {
    const cur = parseInt(dlgImg.style.width || '100', 10);
    dlgImg.style.width = Math.max(100, cur - 50) + '%';
  };
  $('.ped-zoom-in').onclick = () => {
    const cur = parseInt(dlgImg.style.width || '100', 10);
    dlgImg.style.width = Math.min(400, cur + 50) + '%';
  };
  $('.ped-zoom-close').onclick = () => dlg.close();
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

  function filteredTopics() {
    const q = norm(searchQuery);
    return indexedTopics.filter(t => {
      if (activeChapter !== 'all' && t.chapter !== activeChapter) return false;
      if (q && !t._search.includes(q)) return false;
      return true;
    });
  }

  function renderTable(tb, topicNum, tableIdx) {
    const isTextbook = tb.style === 'textbook';
    const colCount = (tb.headers || []).length;
    const widthCls = colCount >= 5 ? ' is-xwide' : colCount === 4 ? ' is-wide' : '';
    const cls = (isTextbook ? 'ped-table is-textbook' : 'ped-table is-lecture') + widthCls;
    const thead = `<thead><tr>${tb.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>`;
    const tbody = tb.rows.map(row => {
      const isPast = isPastExamRow(topicNum, tableIdx, row[0]);
      const tds = row.map((cell, colIdx) => {
        const hasVal = String(cell ?? '').trim().length > 0;
        const canHideCol0 = colIdx === 0 && hasVal;
        const canHideVal = colIdx > 0 && hasVal;
        let tdClass = '';
        let attrs = '';
        if (canHideCol0 && hideCol0) {
          tdClass = 'ped-cell-mask is-hidden-col0';
          attrs = ' tabindex="0" role="button" data-ped-mask="col0" aria-label="첫 열 가려짐, 클릭하여 확인"';
        } else if (canHideVal && hideCells) {
          tdClass = 'ped-cell-mask is-hidden';
          attrs = ' tabindex="0" role="button" data-ped-mask="cell" aria-label="강의 내용 가려짐, 클릭하여 확인"';
        }
        const badge = (colIdx === 0 && isPast) ? '<span class="ped-past-tag">족보</span>' : '';
        return `<td${tdClass ? ` class="${tdClass}"` : ''}${attrs}>${nl2br(cell)}${badge}</td>`;
      }).join('');
      return `<tr${isPast ? ' class="is-past-row"' : ''}>${tds}</tr>`;
    }).join('');
    return `
<div class="ped-table-block">
  ${tb.caption ? `<p class="ped-table-cap">${esc(tb.caption)}</p>` : ''}
  <div class="ped-scroll"><table class="${cls}">${thead}<tbody>${tbody}</tbody></table></div>
</div>`;
  }

  function renderTopicCard(t) {
    const figuresBefore = ['04', '20', '22'].includes(t.num) ? (t.figures || []) : [];
    const figuresAfter = ['04', '20', '22'].includes(t.num) ? [] : (t.figures || []);

    const renderFigures = list => list.map(f => `
<figure class="ped-fig">
  <button type="button" data-ped-zoom="${esc(f.src)}" data-ped-alt="${esc(f.alt || '')}">
    <img src="${esc(f.src)}" alt="${esc(f.alt || '')}" loading="lazy">
  </button>
  ${f.caption ? `<small>${esc(f.caption)}</small>` : ''}
</figure>`).join('');

    const extraLectureHtml = (t.extraLectureLines && t.extraLectureLines.length)
      ? `<div class="ped-extra-lecture">${t.extraLectureLines.map(line => `<p>${esc(line)}</p>`).join('')}</div>`
      : '';

    const qaHtml = (t.questions && t.questions.length)
      ? `<div class="ped-qa-list">${t.questions.map(q => `
<div class="ped-qa">
  <div class="ped-q"><span class="ped-q-kind">${esc(q.kind || '확인')}</span><span>${esc(q.prompt)}</span></div>
  <div class="ped-a-wrap">
    <button type="button" class="ped-a-btn${hideAnswers ? ' is-masked' : ''}" data-ped-answer="${esc(q.answer)}" aria-expanded="${String(!hideAnswers)}">${hideAnswers ? '정답 가려짐 · 클릭하여 확인' : nl2br(q.answer)}</button>
  </div>
</div>`).join('')}</div>`
      : '';

    const notesHtml = (t.notes && t.notes.length)
      ? `<div class="ped-notes">${t.notes.map(n => `<p>${esc(n)}</p>`).join('')}</div>`
      : '';

    return `
<article id="ped-topic-${esc(t.num)}" class="content-card ped-card">
  <header class="ped-card-head">
    <div>
      <div class="ped-title-wrap">
        <span class="ped-num">${esc(t.num)}</span>
        <h2>${esc(t.title)}</h2>
      </div>
      <p class="ped-meta">${esc(t.pastRefs)} / ${esc(t.chapterDetail)}</p>
    </div>
    <div class="ped-badges"><button type="button" class="ped-solve-btn" data-ped-solve="${esc(t.num)}">문제 풀기 →</button><span class="ped-badge">${esc(t.chapter)}</span></div>
  </header>
  ${renderFigures(figuresBefore)}
  ${(t.tables || []).map((tb, idx) => renderTable(tb, t.num, idx)).join('')}
  ${renderFigures(figuresAfter)}
  ${extraLectureHtml}
  ${qaHtml}
  ${notesHtml}
</article>`;
  }

  function renderCards() {
    const list = filteredTopics();
    metricsEl.textContent = `수록 ${indexedTopics.length} / ${PEDIATRICS_META.totalPlanned}쪽 · 표시 ${list.length}주제`;
    clearSearchBtn.hidden = !searchQuery;

    stripEl.innerHTML = list.map(t => {
      const extra = t.tag === 'supplement' ? ' is-supp' : t.tag === 'check' ? ' is-check' : '';
      return `<button type="button" class="bj-number${extra}" data-ped-jump="${esc(t.num)}" title="${esc(t.num)} ${esc(t.title)}">${esc(t.num)}</button>`;
    }).join('');

    if (!list.length) {
      cardsEl.innerHTML = `<div class="ped-empty"><h3>조건에 맞는 암기표가 없습니다.</h3><p>검색어나 필터 조건을 변경해 보세요.</p></div>`;
      return;
    }

    cardsEl.innerHTML = list.map(renderTopicCard).join('');
  }

  stripEl.addEventListener('click', e => {
    const btn = e.target.closest('[data-ped-jump]');
    if (!btn) return;
    const target = root.querySelector(`#ped-topic-${btn.dataset.pedJump}`);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  cardsEl.addEventListener('click', e => {
    const solveBtn = e.target.closest('[data-ped-solve]');
    if (solveBtn) {
      setActiveTab('quiz');
      matching.openTopic(solveBtn.dataset.pedSolve);
      return;
    }
    const zoomBtn = e.target.closest('[data-ped-zoom]');
    if (zoomBtn) {
      dlgImg.src = zoomBtn.dataset.pedZoom;
      dlgImg.alt = zoomBtn.dataset.pedAlt || '소아과 참고 그림 확대';
      dlgImg.style.width = '100%';
      dlg.showModal();
      return;
    }
    const ansBtn = e.target.closest('[data-ped-answer]');
    if (ansBtn) {
      const masked = ansBtn.classList.toggle('is-masked');
      ansBtn.setAttribute('aria-expanded', String(!masked));
      ansBtn.innerHTML = masked ? '정답 가려짐 · 클릭하여 확인' : nl2br(ansBtn.dataset.pedAnswer);
      return;
    }
    const maskCell = e.target.closest('[data-ped-mask]');
    if (maskCell) {
      const kind = maskCell.dataset.pedMask;
      maskCell.classList.toggle(kind === 'col0' ? 'is-hidden-col0' : 'is-hidden');
    }
  });

  cardsEl.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const maskCell = e.target.closest('[data-ped-mask]');
    if (!maskCell) return;
    e.preventDefault();
    const kind = maskCell.dataset.pedMask;
    maskCell.classList.toggle(kind === 'col0' ? 'is-hidden-col0' : 'is-hidden');
  });

  chapterSel.onchange = () => {
    activeChapter = chapterSel.value;
    renderCards();
  };
  searchInput.addEventListener('input', () => {
    searchQuery = searchInput.value;
    renderCards();
  });
  clearSearchBtn.onclick = () => {
    searchQuery = '';
    searchInput.value = '';
    renderCards();
    searchInput.focus();
  };
  hideAnswersBtn.onclick = () => {
    hideAnswers = !hideAnswers;
    hideAnswersBtn.setAttribute('aria-pressed', String(hideAnswers));
    hideAnswersBtn.textContent = hideAnswers ? '정답 모두 보기' : '정답 가리기';
    renderCards();
  };
  hideCellsBtn.onclick = () => {
    hideCells = !hideCells;
    hideCellsBtn.setAttribute('aria-pressed', String(hideCells));
    hideCellsBtn.textContent = hideCells ? '강의 내용 모두 보기' : '강의 내용 가리기';
    renderCards();
  };
  hideCol0Btn.onclick = () => {
    hideCol0 = !hideCol0;
    hideCol0Btn.setAttribute('aria-pressed', String(hideCol0));
    hideCol0Btn.textContent = hideCol0 ? '첫 열 모두 보기' : '첫 열(연령·항목) 가리기';
    renderCards();
  };

  function setActiveTab(tab) {
    const isQuiz = tab === 'quiz';
    quizPanel.hidden = !isQuiz;
    tablePanel.hidden = tab !== 'table';
    $('#ped-past-panel').hidden = tab !== 'past';
    tabBtns.forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.pedTab === tab)));
  }

  tabBtns.forEach(btn => {
    btn.onclick = () => setActiveTab(btn.dataset.pedTab);
  });

  document.querySelector('[data-subject="pediatrics"]')?.addEventListener('click',()=>setActiveTab('past'));
  mountExam($('#ped-past-panel'));
  const matching = mountPediatricsMatching(quizPanel, PEDIATRICS_TOPICS, {
    onJumpToTable(topicNum) {
      activeChapter = 'all';
      chapterSel.value = 'all';
      searchQuery = '';
      searchInput.value = '';
      renderCards();
      setActiveTab('table');
      requestAnimationFrame(() => {
        const target = root.querySelector(`#ped-topic-${topicNum}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  });

  renderCards();
}

function mountExam(host){
const D=[
 {
  "i": 0,
  "name": "21학번 중간 서술 7번",
  "stem": "소근육 발달 순서표에서 작은 물체를 엄지와 검지로 집을 수 있는 시기는?",
  "rest": [],
  "ans": "10개월",
  "why": "소근육 순서표의 작은 물체 집기는 10개월입니다. 복기 답은 9~10개월이며 표 3-14의 정확히 집기는 12개월입니다.",
  "options": [
   "6개월",
   "8개월",
   "10개월",
   "12개월",
   "15개월"
  ],
  "key": [
   2
  ],
  "ch": 3,
  "note": "서답형 객관식 전환 · 소근육 순서표 기준",
  "ref": "모의고사 39번"
 },
 {
  "i": 1,
  "name": "21학번 중간 서술 8번",
  "stem": "다음 행동을 보이는 시기는 언제인가?",
  "rest": [
   "· 흘리면서 스스로 먹는다.",
   "· 단어 10개를 말한다.",
   "· 한 손을 잡고 층계를 걸어 올라간다.",
   "· 자의로 그림을 그린다."
  ],
  "ans": "18개월",
  "why": "한 손을 잡고 층계 오르기, 10개 단어, 자의로 그림 그리기, 흘리면서 혼자 먹기입니다.",
  "options": [
   "10개월",
   "12개월",
   "15개월",
   "18개월",
   "24개월"
  ],
  "key": [
   3
  ],
  "ch": 3,
  "note": "서답형 객관식 전환",
  "ref": "모의고사 40번"
 },
 {
  "i": 2,
  "name": "22학번 중간 주관식",
  "note": "서답형 객관식 전환",
  "stem": "표 3-14에서 정육면체 3개를 쌓을 수 있는 시기는?",
  "rest": [],
  "ans": "18개월",
  "why": "표 3-14에서 정육면체 2개는 15개월, 3개는 18개월, 6개는 2세입니다.",
  "options": [
   "12개월",
   "15개월",
   "18개월",
   "22개월",
   "24개월"
  ],
  "key": [
   2
  ],
  "ch": 3,
  "ref": "모의고사 8번"
 },
 {
  "i": 3,
  "name": "22학번 중간 주관식",
  "note": "서답형 객관식 전환",
  "stem": "보호자가 얼굴을 가려도 여전히 그 자리에 있음을 알고 까꿍놀이를 즐긴다. 이와 관련된 발달 개념은?",
  "rest": [],
  "ans": "대상영속성",
  "why": "눈앞에서 사라져도 대상이 계속 존재함을 이해하는 개념입니다.",
  "options": [
   "낯가림",
   "분리불안",
   "대상영속성",
   "사회적 미소",
   "평행놀이"
  ],
  "key": [
   2
  ],
  "ch": 3,
  "ref": "모의고사 9번"
 },
 {
  "i": 4,
  "name": "22학번 중간 18번",
  "note": "복기 행동 5개 · 연결 월령 재구성",
  "stem": "표 3-14에서 발달 행동과 월령이 옳게 연결된 것은?",
  "rest": [],
  "ans": "엄마·아빠 외의 단어를 말한다 — 12개월",
  "why": "보기의 다섯 행동은 모두 표의 12개월 행에 있습니다. 복기의 ‘혼자 일어난다’는 표의 ‘혼자 선다’로 정리했습니다.",
  "options": [
   "혼자 선다 — 15개월",
   "달라고 하면 장난감을 준다 — 18개월",
   "엄마·아빠 외의 단어를 말한다 — 12개월",
   "컵으로 마신다 — 9개월",
   "간단한 공놀이를 한다 — 24개월"
  ],
  "key": [
   2
  ],
  "ch": 3,
  "ref": "모의고사 4번"
 },
 {
  "i": 5,
  "name": "21학번 중간 17번 · 22학번 중간 17번",
  "note": "두 학번 공통 · 걸음마 표현 구체화",
  "stem": "발달에 관한 설명으로 올바르지 않은 것은?",
  "rest": [],
  "ans": "걸음마 시기",
  "why": "표 3-14에서 12개월은 손잡고 걷기, 15개월은 혼자 걷기입니다.",
  "options": [
   "머리에서 다리로 발달한다.",
   "3~4개월에 목을 가눈다.",
   "2년에는 잘 뛴다.",
   "7~8개월에 혼자 앉는다.",
   "9~10개월에 혼자 걷는다."
  ],
  "key": [
   4
  ],
  "ch": 3,
  "ref": "모의고사 3·38번"
 },
 {
  "i": 6,
  "name": "21학번 중간 16번",
  "note": "복기 기반 · 일부 표현 보충",
  "stem": "청소년기의 발달에 대한 설명으로 올바른 것은?",
  "rest": [],
  "ans": "여아는 유방과 음모, 남아는 성기와 음모",
  "why": "남자 PHV와 여자 초경은 주로 SMR 4, 사정은 SMR 3입니다.",
  "options": [
   "여자에서는 유방의 발달과 음모가 기준이고, 남자는 성기의 변화와 음모가 기준이다.",
   "초경은 SMR 3에서 관찰된다.",
   "SMR 1은 사춘기 시작, SMR 5는 성장 완료를 의미한다.",
   "남자의 PHV는 SMR 3이다.",
   "사정은 SMR 4에서 경험한다."
  ],
  "key": [
   0
  ],
  "ch": 3,
  "ref": "모의고사 37번"
 },
 {
  "i": 7,
  "name": "22학번 중간 19번",
  "stem": "청소년기의 발달에 대한 설명으로 올바른 것은?",
  "rest": [],
  "ans": "여아는 유방, 남아는 성기 변화",
  "why": "평가에는 음모도 포함합니다. SMR 1은 사춘기 전, SMR 5는 성인 단계입니다.",
  "options": [
   "여자에서는 유방의 발달이, 남자는 성기의 변화가 기준이다.",
   "초경은 SMR 3에서 관찰된다.",
   "SMR 1은 사춘기 시작, SMR 5는 성장 완료를 의미한다.",
   "남자의 PHV는 SMR 3이다.",
   "음모 발달은 남녀 모두 Tanner 평가 항목에서 제외한다."
  ],
  "key": [
   0
  ],
  "ch": 3,
  "note": "복기 기반 · 음모 관련 선지 명확화",
  "ref": "모의고사 5번"
 },
 {
  "i": 8,
  "name": "21학번 기말 서답 1번",
  "stem": "성염색체 열성 유전으로 취약 부위는 X염색체의 장완이며 정신지체의 흔한 원인이 되는 것은?",
  "rest": [],
  "ans": "취약 X 증후군",
  "why": "X염색체 장완의 취약 부위가 단서입니다.",
  "options": [
   "다운증후군",
   "터너증후군",
   "취약 X 증후군",
   "누난증후군",
   "클라인펠터증후군"
  ],
  "key": [
   2
  ],
  "ch": 4,
  "note": "서답형 객관식 전환",
  "ref": "모의고사 52번"
 },
 {
  "i": 9,
  "name": "22학번 기말 1번",
  "note": "사례 수치·선지 재구성",
  "stem": "아동의 체중이 두 달 전 50백분위수에서 현재 42백분위수로 바뀌었다. 중간 측정값은 없다. 수업자료의 영양평가 기준에 맞는 설명은?",
  "rest": [],
  "ans": "삼두근 부위 피부주름 두께로 피하지방을 평가한다.",
  "why": "두 달간의 변화만으로 한 달간의 변화 폭은 확정할 수 없습니다. 신장과 체중을 함께 평가하고 삼두근 피부주름 두께로 피하지방을 봅니다.",
  "options": [
   "삼두근 부위 피부주름 두께로 피하지방을 평가한다.",
   "한 달에 5백분위수 이상 변한 것이 확실하다.",
   "체중 변화만으로 심한 영양실조를 확진한다.",
   "현재 체중이 5백분위수 이상이면 영양평가가 필요 없다.",
   "영양 상태를 평가할 때 신장은 고려하지 않는다."
  ],
  "key": [
   0
  ],
  "ch": 5,
  "ref": "모의고사 11번"
 },
 {
  "i": 10,
  "name": "22학번 기말 5번",
  "note": "족보 모음 14쪽 기준 · 보기 1개 보충",
  "stem": "족보 모음 14쪽의 분류에서 영아에게만 필수로 제시된 아미노산 조합은?",
  "rest": [
   "가. 히스티딘     나. 트레오닌     다. 아르기닌     라. 이소류신     마. 페닐알라닌"
  ],
  "ans": "가·다  히스티딘·아르기닌",
  "why": "처음 받은 족보 모음 14쪽 제시 답입니다. 원복기에 답이 없고 합본은 성인과의 차이를 명시하지 않습니다.",
  "options": [
   "가·나",
   "가·다",
   "가·다·라",
   "가·다·마",
   "나·라·마"
  ],
  "key": [
   1
  ],
  "ch": 5,
  "ref": "모의고사 15번"
 },
 {
  "i": 11,
  "name": "21학번 기말 1번",
  "note": "발문·선지 재구성",
  "stem": "무기질과 주요 기능이 옳게 연결된 것은?",
  "rest": [],
  "ans": "철 — 헤모글로빈·미오글로빈 형성 및 호흡효소에 관여",
  "why": "철은 헤모글로빈·미오글로빈 형성과 호흡효소에 관여합니다. 티록신은 요오드, 법랑질은 플루오르가 단서입니다.",
  "options": [
   "철 — 헤모글로빈·미오글로빈 형성 및 호흡효소에 관여",
   "아연 — 티록신의 구성 성분",
   "인 — 헤모글로빈의 산소 결합 부위 구성",
   "요오드 — 치아 법랑질의 내산성 증가",
   "플루오르 — 갑상샘호르몬의 구성 성분"
  ],
  "key": [
   0
  ],
  "ch": 5,
  "ref": "모의고사 41번"
 },
 {
  "i": 12,
  "name": "22학번 기말 9번",
  "stem": "강의자료에서 제시한 헴철의 흡수율은?",
  "rest": [],
  "ans": "20~25%",
  "why": "비헴철은 5%입니다.",
  "options": [
   "5%",
   "7%",
   "20~25%",
   "40%",
   "50%"
  ],
  "key": [
   2
  ],
  "ch": 5,
  "note": "복기 발문 · 보기 보충",
  "ref": "모의고사 19번"
 },
 {
  "i": 13,
  "name": "21학번 기말 4번",
  "note": "복기 정답 쌍 · 나머지 보기 보충",
  "stem": "비타민과 그 결핍증이 옳게 연결된 것은?",
  "rest": [],
  "ans": "Niacin — 피부염·치매·설사",
  "why": "펠레그라와 연결되는 피부염·치매·설사입니다.",
  "options": [
   "Thiamine — 괴혈병",
   "Riboflavin — 구루병",
   "Niacin — 피부염·치매·설사",
   "Pyridoxine — 야맹증",
   "Ascorbic acid — 각기병"
  ],
  "key": [
   2
  ],
  "ch": 5,
  "ref": "모의고사 44번"
 },
 {
  "i": 14,
  "name": "22학번 기말 13번",
  "note": "발문·선지 재구성",
  "stem": "수용성 비타민의 결핍에 대한 설명으로 옳은 것은?",
  "rest": [],
  "ans": "B12 결핍은 거대적아구성 빈혈을 일으킬 수 있다.",
  "why": "B1은 각기병, B2는 구각염, B6는 빈혈·경련, B12는 거대적아구성 빈혈, C는 괴혈병과 연결됩니다.",
  "options": [
   "B1 결핍의 대표 질환은 펠레그라이다.",
   "B2 결핍의 대표 질환은 각기병이다.",
   "B6 결핍은 빈혈과 관련이 없다.",
   "B12 결핍은 거대적아구성 빈혈을 일으킬 수 있다.",
   "C 결핍은 골질화를 촉진해 뼈를 단단하게 한다."
  ],
  "key": [
   3
  ],
  "ch": 5,
  "ref": "모의고사 23번"
 },
 {
  "i": 15,
  "name": "22학번 기말 7번",
  "note": "발문·선지 재구성",
  "stem": "지용성 비타민에 관한 설명으로 옳은 것은?",
  "rest": [],
  "ans": "비타민 D 결핍은 소아에서 골단의 컵 모양 함몰을 일으킬 수 있다.",
  "why": "D 결핍에서는 구루병의 골단 변화가 나타납니다. E 과량은 K 작용을 저해하며 담즙정체는 K 흡수를 떨어뜨립니다.",
  "options": [
   "비타민 A 결핍은 고칼슘혈증을 유발한다.",
   "비타민 D 결핍은 소아에서 골단의 컵 모양 함몰을 일으킬 수 있다.",
   "비타민 E를 과다 섭취하면 비타민 K의 응고 작용이 강화된다.",
   "담즙정체가 있으면 비타민 K의 흡수가 증가한다.",
   "비타민 E 결핍의 대표 소견은 야맹증이다."
  ],
  "key": [
   1
  ],
  "ch": 5,
  "ref": "모의고사 17번"
 },
 {
  "i": 16,
  "name": "22학번 기말 2번",
  "note": "검사 수치와 일부 보기 재구성",
  "stem": "하지 변형이 있는 소아의 혈청 인은 3.5 mg/dL, 칼슘은 정상이고 ALP는 상승했다. 예상되는 질환과 X선 소견은?",
  "rest": [],
  "ans": "구루병 — 요골·척골 원위부 골단 중앙의 컵 모양 함몰",
  "why": "구루병은 혈청 인이 낮고 ALP가 상승하며 칼슘은 정상일 수 있습니다. 두꺼운 흰 선은 괴혈병의 단서입니다.",
  "options": [
   "괴혈병 — 손목 골단의 컵 모양 함몰",
   "칼슘이 정상이므로 구루병을 배제한다.",
   "구루병 — 요골·척골 원위부 골단 중앙의 컵 모양 함몰",
   "구루병 — 대퇴골 원위부의 두꺼운 흰 선",
   "괴혈병 — 하지 변형과 골단 양쪽의 확대"
  ],
  "key": [
   2
  ],
  "ch": 5,
  "ref": "모의고사 12번"
 },
 {
  "i": 17,
  "name": "22학번 기말 8번",
  "note": "증례와 보기 보충",
  "stem": "혈청 칼슘이 정상이고 ALP가 상승한 여아에게 두개로와 둥근 늑골 염주가 관찰된다. 옳은 설명은?",
  "rest": [],
  "ans": "비타민 D 결핍으로 통증 없는 둥근 염주가 나타날 수 있다.",
  "why": "두개로와 둥근 염주는 구루병의 단서입니다. 괴혈병의 염주는 뾰족하고 통증이 있습니다.",
  "options": [
   "비타민 C 결핍으로 통증성 가성마비가 나타난다.",
   "비타민 D 결핍으로 통증 없는 둥근 염주가 나타날 수 있다.",
   "비타민 C 결핍으로 손목 골단이 컵처럼 함몰된다.",
   "비타민 D 결핍에서는 ALP가 감소한다.",
   "칼슘이 정상인 경우 비타민 D 결핍을 배제한다."
  ],
  "key": [
   1
  ],
  "ch": 5,
  "ref": "모의고사 18번"
 },
 {
  "i": 18,
  "name": "21학번 기말 5번",
  "note": "복기 선지 + 보충 선지",
  "stem": "단백질-칼로리 영양실조에 대해 옳은 설명을 고르시오.",
  "rest": [],
  "ans": "단백질 섭취·흡수·합성 장애",
  "why": "복기 답입니다. Kwashiorkor는 주로 단백질 부족이며 심장은 초기에 작아지고 후기에 커집니다.",
  "options": [
   "단백질 섭취, 흡수·합성 장애가 원인이다.",
   "단백질-열량 부족인 Kwashiorkor는 저개발 국가에서 9세 이상에게 흔히 발병한다.",
   "심장이 초기에 커지다가 후기에 작아진다.",
   "상태가 나아지면 고칼로리 고지방 식이를 시작한다.",
   "Kwashiorkor에서는 피하지방만 소실되고 부종은 나타나지 않는다."
  ],
  "key": [
   0
  ],
  "ch": 5,
  "ref": "모의고사 45번"
 },
 {
  "i": 19,
  "name": "22학번 기말 6번",
  "note": "발문·선지 재구성",
  "stem": "Marasmus와 Kwashiorkor를 비교한 설명 중 옳은 것은?",
  "rest": [],
  "ans": "Kwashiorkor에서는 지방간과 부종이 나타날 수 있다.",
  "why": "Marasmus에서는 열량과 단백질 부족으로 피하지방과 근육이 소실됩니다. Kwashiorkor에서는 부종, 간비대, 지방 침윤이 특징입니다.",
  "options": [
   "Marasmus는 저알부민혈증에 의한 전신부종이 특징이다.",
   "Kwashiorkor는 열량과 단백질이 모두 부족하고 피하지방 소실이 주된 특징이다.",
   "Kwashiorkor에서는 지방간과 부종이 나타날 수 있다.",
   "Kwashiorkor에서는 홍역 감염 시 치사율이 감소한다.",
   "Marasmus에서는 피하지방이 유지되고 근육량이 증가한다."
  ],
  "key": [
   2
  ],
  "ch": 5,
  "ref": "모의고사 16번"
 },
 {
  "i": 20,
  "name": "22학번 기말 3번",
  "note": "발문·선지 재구성",
  "stem": "호흡곤란증후군 소아에서 호흡기 보호를 위해 충분한 열량과 함께 강조한 비타민 조합은?",
  "rest": [],
  "ans": "A·E",
  "why": "수업자료의 호흡곤란증후군 영양 관리 항목입니다.",
  "options": [
   "A·D",
   "A·E",
   "B1·B6",
   "C·K",
   "D·E"
  ],
  "key": [
   1
  ],
  "ch": 5,
  "ref": "모의고사 13번"
 },
 {
  "i": 21,
  "name": "22학번 기말 4번",
  "note": "발문·선지 재구성",
  "stem": "수업자료에서 활동량이 감소하고 조직 보수가 필요한 만성질환 소아의 영양 요구량은 어떻게 변하는가?",
  "rest": [],
  "ans": "열량 감소 · 단백질 증가",
  "why": "활동량이 줄어 열량 소모는 감소하고 조직 보수에 필요한 단백질은 증가합니다.",
  "options": [
   "열량 증가 · 단백질 증가",
   "열량 증가 · 단백질 감소",
   "열량 감소 · 단백질 증가",
   "열량 감소 · 단백질 감소",
   "열량 불변 · 단백질 감소"
  ],
  "key": [
   2
  ],
  "ch": 5,
  "ref": "모의고사 14번"
 },
 {
  "i": 22,
  "name": "21학번 기말 2번",
  "note": "복기 선지 + 보충 선지",
  "stem": "초유에 대한 내용 중 옳은 것을 고르시오.",
  "rest": [],
  "ans": "하루 10~40 mL",
  "why": "21학번 복기 답입니다. 진한 레몬빛이며 단백질·무기질·면역 성분이 많습니다.",
  "options": [
   "하루에 10~40 mL 생성된다.",
   "단백질과 탄수화물이 많다.",
   "연한 레몬빛 노란색이다.",
   "임신 후반기부터 출산 후 1~2주까지 나온다.",
   "숙유보다 면역 성분의 함량이 낮다."
  ],
  "key": [
   0
  ],
  "ch": 5,
  "ref": "모의고사 42번"
 },
 {
  "i": 23,
  "name": "21학번 기말 3번",
  "note": "복기 선지 + 보충 선지",
  "stem": "이유식에 대한 설명으로 옳은 것을 고르시오.",
  "rest": [],
  "ans": "새로운 음식은 일주일에 하나씩",
  "why": "처음에는 철분을 함유한 단일 곡분으로 반유동식을 시작합니다.",
  "options": [
   "새로운 음식물은 일주일에 하나씩 추가한다.",
   "철분이 들어간 곡분 유동식으로 시작해 재료는 한 번에 하나씩 첨가한다.",
   "새 음식은 처음부터 5큰숟가락씩 준다.",
   "적응을 위해 한 번에 두 가지 이상의 새 재료를 섞는다.",
   "처음에는 수유 직후에 배부른 상태로 시작한다."
  ],
  "key": [
   0
  ],
  "ch": 5,
  "ref": "모의고사 43번"
 },
 {
  "i": 24,
  "name": "22학번 기말 10번",
  "note": "발문·선지 재구성",
  "stem": "생후 5개월 아이에게 이유식을 시작하기 어려운 이유로 가장 적절한 것은?",
  "rest": [],
  "ans": "앉은 자세에서 중심을 유지하지 못한다.",
  "why": "강의에서 제시한 시작 조건은 4~6개월, 6~7 kg, 앉은 자세의 균형 유지, 혀 내밀기 반사 소실입니다.",
  "options": [
   "앉은 자세에서 중심을 유지하지 못한다.",
   "체중이 6.5 kg이다.",
   "혀 내밀기 반사가 사라졌다.",
   "숟가락으로 준 미음을 삼킬 수 있다.",
   "혼자 걸을 수 없다."
  ],
  "key": [
   0
  ],
  "ch": 5,
  "ref": "모의고사 20번"
 },
 {
  "i": 25,
  "name": "22학번 기말 11번",
  "note": "발문·선지 재구성",
  "stem": "이번 써머리에서 이유식 단계·월령·하루 횟수·형태가 모두 맞는 것은?",
  "rest": [],
  "ans": "중기 — 7~9개월, 2회, 혀로 으깨는 반고형식",
  "why": "이번 합본 148쪽 기준으로 하루 1회 → 2회 → 3회입니다. 완료기는 만 1세경입니다.",
  "options": [
   "초기 — 4~6개월, 2회, 반유동식",
   "중기 — 7~9개월, 2회, 혀로 으깨는 반고형식",
   "중기 — 7~9개월, 3회, 잇몸으로 으깨는 고형식",
   "후기 — 10~12개월, 2회, 반유동식",
   "완료기 — 만 1세경, 1회, 묽은 미음"
  ],
  "key": [
   1
  ],
  "ch": 5,
  "ref": "모의고사 21번"
 },
 {
  "i": 26,
  "name": "21학번 기말 서답 2번",
  "stem": "모성의 태교뿐만 아니라 부성의 태교도 강조한 서적은?",
  "rest": [],
  "ans": "태교신기(胎敎新記)",
  "why": "부성태교와 임신 전 태교를 강조했습니다.",
  "options": [
   "태중훈문(胎中訓文)",
   "태교신기(胎敎新記)",
   "동의보감(東醫寶鑑)",
   "유유신서(幼幼新書)",
   "소아약증직결(小兒藥證直訣)"
  ],
  "key": [
   1
  ],
  "ch": 6,
  "note": "서답형 객관식 전환",
  "ref": "소아 양생 강의 보충"
 },
 {
  "i": 27,
  "name": "21학번 기말 서답 3번",
  "stem": "양자십법에서 서늘하게 해야 하는 두 부위는?",
  "rest": [],
  "ans": "머리·가슴",
  "why": "要頭凉·要心胸凉입니다. 등·배·발은 따뜻하게 합니다.",
  "options": [
   "머리·등",
   "등·배",
   "가슴·발",
   "머리·가슴",
   "배·발"
  ],
  "key": [
   3
  ],
  "ch": 6,
  "note": "서답형 객관식 전환",
  "ref": "소아 양생 강의 보충"
 },
 {
  "i": 28,
  "name": "22학번 기말 14번",
  "note": "복기 항목 · 복수 선택으로 전환",
  "stem": "전통 태교에서 임산부의 음식 금기에 해당하는 것을 모두 고르시오.",
  "rest": [],
  "ans": "당나귀고기, 비늘 없는 물고기, 방게, 보리길금",
  "why": "제6장 16쪽 전통 태교의 음식 분류입니다. 장닭은 권장 항목입니다.",
  "options": [
   "당나귀고기",
   "비늘 없는 물고기",
   "닭",
   "방게",
   "보리길금"
  ],
  "key": [
   0,
   1,
   3,
   4
  ],
  "ch": 6,
  "ref": "소아 양생 강의 보충"
 },
 {
  "i": 29,
  "name": "22학번 기말 15번",
  "note": "복기 기반 · 일부 표현 보충",
  "stem": "오장계 허약아와 증상의 연결이 옳은 것을 모두 고르시오.",
  "rest": [],
  "ans": "비·간·폐·심의 설명이 옳습니다.",
  "why": "신계 허약아의 모발은 가늘고 윤기가 없으며 짙은 흑색이 아닙니다.",
  "options": [
   "비 — 지도설이 흔하고 복벽이 얇아서 장이 촉진된다.",
   "간 — 코피가 자주 나고 손발톱의 발육 상태가 나쁘며 계절을 잘 탄다.",
   "폐 — 야간에 기침을 많이 하고 추위를 잘 탄다.",
   "심 — 학동기에는 총명하지만 산만하고 지구력이 떨어진다.",
   "신 — 모발이 굵고 윤기가 있으며 짙은 흑색이다."
  ],
  "key": [
   0,
   1,
   2,
   3
  ],
  "ch": 6,
  "ref": "소아 양생 강의 보충"
 },
 {
  "i": 30,
  "name": "21학번 기말 서답 5번",
  "note": "원복기 계산 방식 · 체중과 일수 재구성",
  "stem": "성인 기준 체중 70 kg, 성인 1일 용량 2첩이다. 체중 15 kg인 소아에게 체중 비례법으로 14일분을 처방할 때 총 몇 첩인가?",
  "rest": [],
  "ans": "6첩",
  "why": "15 ÷ 70 × 2첩 × 14일 = 6첩입니다. 성인 1일 용량과 투약 일수를 모두 곱합니다.",
  "options": [
   "3첩",
   "4첩",
   "6첩",
   "7첩",
   "12첩"
  ],
  "key": [
   2
  ],
  "ch": 7,
  "ref": "모의고사 54번"
 },
 {
  "i": 31,
  "name": "22학번 기말 16번",
  "note": "복기 보기 4개 · 조합 재구성",
  "stem": "복약 시간에 대한 설명 중 옳은 것만 묶은 것은?",
  "rest": [
   "가. 자보약은 공복에 복용한다.",
   "나. 흉격 이상 질환은 식전에 복용한다.",
   "다. 심복 이하 질환은 식후에 복용한다.",
   "라. 사지 질환은 새벽 공복에 복용한다."
  ],
  "ans": "가·라",
  "why": "자보약은 공복, 사지 질환은 새벽 공복입니다. 흉격 이상은 식후, 심복 이하는 식전입니다.",
  "options": [
   "가·나",
   "가·라",
   "나·다",
   "다·라",
   "가·나·다"
  ],
  "key": [
   1
  ],
  "ch": 7,
  "ref": "모의고사 24번"
 },
 {
  "i": 32,
  "name": "21학번 기말 서답 4번",
  "stem": "경혈 혹은 기타 특정한 부위에 양의 장으로 만든 실, 돼지의 갈기, 동물 내장의 조직 혹은 약물 등을 매립하여 오랫동안 자극을 주게 하여 치료하는 방법은?",
  "rest": [],
  "ans": "매장요법(埋藏療法)",
  "why": "특정 부위에 재료를 매립해 지속적으로 자극합니다.",
  "options": [
   "매장요법(埋藏療法)",
   "무화흡입요법(霧化吸入療法)",
   "훈증요법(熏蒸療法)",
   "첩부요법(貼敷療法)",
   "약욕요법(藥浴療法)"
  ],
  "key": [
   0
  ],
  "ch": 7,
  "note": "서답형 객관식 전환",
  "ref": "모의고사 53번"
 },
 {
  "i": 33,
  "name": "22학번 기말 12번",
  "note": "발문·선지 재구성",
  "stem": "소아추나 보법의 강도·속도·회전 방향과 부위별 시행 순서가 모두 옳은 것은?",
  "rest": [],
  "ans": "경수법·저속·반시계 — 머리 → 상지 → 흉복 → 요배 → 하지",
  "why": "보법은 가볍고 느리게 반시계 방향으로 진행합니다. 직추는 심장 쪽으로 하며 부위 순서는 머리, 상지, 흉복, 요배, 하지입니다.",
  "options": [
   "경수법·저속·반시계 — 머리 → 상지 → 흉복 → 요배 → 하지",
   "경수법·저속·시계 — 머리 → 상지 → 흉복 → 요배 → 하지",
   "경수법·쾌속·반시계 — 머리 → 상지 → 요배 → 흉복 → 하지",
   "중수법·저속·반시계 — 상지 → 머리 → 흉복 → 요배 → 하지",
   "중수법·쾌속·시계 — 머리 → 상지 → 흉복 → 요배 → 하지"
  ],
  "key": [
   0
  ],
  "ch": 7,
  "ref": "모의고사 22번"
 },
 {
  "i": 34,
  "name": "22학번 기말 18번",
  "note": "변증과 수법 조합 보충 · 제7장 55~57쪽",
  "stem": "식욕이 없고 묽은 변을 자주 보는 남아를 비허사로 변증했다. 강의자료의 추나 수법 조합은?",
  "rest": [],
  "ans": "補脾經·補大腸·推三關·摩腹·推上七節骨·捏脊",
  "why": "비허사는 보비경·보대장·추삼관·마복·추상칠절골·날척입니다. 청대장·유판문·운내팔방은 상식사 조합에 들어갑니다.",
  "options": [
   "補脾經·補大腸·推三關·摩腹·推上七節骨·捏脊",
   "補脾經·淸大腸·揉板門·運內八方·摩腹",
   "補脾經·淸小腸·推六腑·淸脾經",
   "補脾經·補腎經·推三關·淸大腸經·推下七節骨·揉龜尾",
   "補脾經·補大腸·推三關·推天柱骨·揉中脘"
  ],
  "key": [
   0
  ],
  "ch": 7,
  "ref": "모의고사 25번"
 },
 {
  "i": 35,
  "name": "22학번 기말 19번",
  "note": "발문·선지 재구성",
  "stem": "신생아의 피부 병변에 대한 설명으로 옳은 것은?",
  "rest": [],
  "ans": "Café-au-lait macule은 평평한 갈색 반점이며 신경피부질환과 관련될 수 있다.",
  "why": "독성홍반은 주로 생후 1~3일에 나타납니다. 연어반은 혈관성 모반이며 몽고반점은 색소성 병변입니다.",
  "options": [
   "Erythema toxicum은 출생 직후에만 발생한다.",
   "Café-au-lait macule은 평평한 갈색 반점이며 신경피부질환과 관련될 수 있다.",
   "몽고반점은 혈관성 모반이다.",
   "선천성 색소세포모반은 출생 시에는 관찰되지 않는다.",
   "연어반은 멜라닌 침착으로 생기는 색소성 모반이다."
  ],
  "key": [
   1
  ],
  "ch": 8,
  "ref": "모의고사 26번"
 },
 {
  "i": 36,
  "name": "22학번 기말 21번",
  "note": "증례 보충 · 처치 문항을 감별 문항으로 전환",
  "stem": "신생아가 추울 때만 손발이 푸르게 보였다. 혀와 구강 점막은 분홍색이고 보온 후 손발 색이 정상으로 돌아왔다. 강의자료의 설명과 일치하는 것은?",
  "rest": [],
  "ans": "보온으로 호전되는 말단청색증 양상이다.",
  "why": "말단청색증은 사지·입 주위에 나타나며 보온으로 호전될 수 있습니다. 중앙청색증은 입술과 점막의 색이 단서입니다.",
  "options": [
   "중앙청색증으로 분류한다.",
   "점막의 색과 무관하게 모두 중앙청색증이다.",
   "보온으로 호전되는 말단청색증 양상이다.",
   "말단청색증이면 반드시 혀도 푸르게 변한다.",
   "이 소견만으로 패혈증을 확진한다."
  ],
  "key": [
   2
  ],
  "ch": 8,
  "ref": "모의고사 28번"
 },
 {
  "i": 37,
  "name": "22학번 기말 26번",
  "note": "영어 보기 복원 · 병변 경과 보충",
  "stem": "출생 직후 두피 연조직에 경계가 불분명한 부종과 멍이 보인다. 봉합선을 넘고 시간이 지나면서 범위가 줄어든다. 가장 적절한 진단은?",
  "rest": [],
  "ans": "Caput succedaneum",
  "why": "Caput succedaneum(산류)은 출생 직후 보이는 연조직 부종으로 봉합선을 넘습니다. 두혈종은 봉합선을 넘지 않고 모상건막하출혈은 넓게 퍼질 수 있습니다.",
  "options": [
   "Caput succedaneum",
   "Cephalhematoma",
   "Subgaleal hemorrhage",
   "Salmon patch",
   "Erythema toxicum"
  ],
  "key": [
   0
  ],
  "ch": 8,
  "ref": "모의고사 33번"
 },
 {
  "i": 38,
  "name": "21학번 기말 서답 6번",
  "note": "서답형 객관식 전환 · 원복기 답 기준",
  "stem": "21학번 복기에서 齒齦腫脹, 白色小泡上起로 제시된 병명과 현대의학적 명칭의 조합은?",
  "rest": [],
  "ans": "重齦 — 엡스타인 진주",
  "why": "21학번 복기 답은 重齦과 엡스타인 진주입니다. 한문 증상은 일부만 남아 있어 복기상 연결을 묻습니다.",
  "options": [
   "重齦 — 엡스타인 진주",
   "重齦 — 구강 칸디다증",
   "鵝口 — 엡스타인 진주",
   "鵝口 — 설소대 단축증",
   "吐舌 — 엡스타인 진주"
  ],
  "key": [
   0
  ],
  "ch": 8,
  "ref": "모의고사 55번"
 },
 {
  "i": 39,
  "name": "21학번 기말 20번",
  "note": "복기 선지 + 보충 선지",
  "stem": "사경에 대해 옳은 것을 고르시오.",
  "rest": [],
  "ans": "편측 흉쇄유돌근의 구축과 수축",
  "why": "머리는 환측으로 기울고 턱은 반대로 돌아갑니다. 지속되면 안면 비대칭이 생길 수 있습니다.",
  "options": [
   "사경의 원인은 편측 흉쇄유돌근의 구축과 수축이다.",
   "침범 근육의 중앙에 종괴가 만져지며 크고 압통이 느껴진다.",
   "머리는 건측으로 기울고 턱은 환측으로 회전한다.",
   "지속되는 경우 두부나 안면의 대칭적 변형을 초래한다.",
   "자세군에서는 흉쇄유돌근 종괴가 반드시 만져진다."
  ],
  "key": [
   0
  ],
  "ch": 8,
  "ref": "모의고사 51번"
 },
 {
  "i": 40,
  "name": "22학번 기말 23번",
  "note": "발문·선지 재구성",
  "stem": "선천성 근성 사경에 대한 설명 중 옳지 않은 것은?",
  "rest": [],
  "ans": "모든 환아에서 생후 1~2주 내 자연 소실된다.",
  "why": "통상 수개월 내 호전됩니다. 1세 이상에서 6개월 이상 보존치료에도 효과가 없는 경우 등이 수술 고려 기준입니다.",
  "options": [
   "1세 이상에서 6개월 이상 보존치료에 반응이 없으면 수술을 고려한다.",
   "모든 환아에서 생후 1~2주 내 자연 소실된다.",
   "종괴군에서는 흉쇄유돌근에서 종괴가 만져진다.",
   "근성군에서는 흉쇄유돌근의 긴장이나 두께 증가가 나타날 수 있다.",
   "경부 초음파를 검사에 이용할 수 있다."
  ],
  "key": [
   1
  ],
  "ch": 8,
  "ref": "모의고사 30번"
 },
 {
  "i": 41,
  "name": "22학번 기말 22번",
  "note": "발문·선지 재구성",
  "stem": "태아순환과 출생 후 변화에 대한 설명으로 옳은 것은?",
  "rest": [],
  "ans": "제대정맥으로 들어온 혈액 일부는 정맥관을 통과한다.",
  "why": "정맥관을 거친 혈액은 하대정맥으로 들어갑니다. 난원공은 두 심방, 동맥관은 폐동맥과 하행대동맥을 연결합니다.",
  "options": [
   "출생 후 폐혈관 저항이 증가해 난원공이 닫힌다.",
   "제대동맥혈의 산소포화도가 제대정맥혈보다 높다.",
   "제대정맥으로 들어온 혈액 일부는 정맥관을 통과한다.",
   "태아의 난원공은 좌심실에서 우심실로 이어진다.",
   "태아의 동맥관은 제대정맥과 하대정맥을 연결한다."
  ],
  "key": [
   2
  ],
  "ch": 8,
  "ref": "모의고사 29번"
 },
 {
  "i": 42,
  "name": "22학번 기말 24번",
  "stem": "출생부터 생후 6개월 이후까지 한쪽 고환이 음낭으로 내려오지 않았다. 강의자료에서 이 시기에 고려하는 조치는?",
  "rest": [],
  "ans": "고환고정술 고려",
  "why": "강의자료는 6개월 이후에도 미하강이면 수술을 고려한다고 설명합니다.",
  "options": [
   "생후 1년까지 자연하강하기를 기다린다.",
   "고환고정술을 고려한다.",
   "정상 변이로 판단해 추적 관찰을 끝낸다.",
   "양측 미하강인 경우에도 추가 평가가 필요 없다.",
   "음낭수종이 있는지 먼저 확인해야 한다."
  ],
  "key": [
   1
  ],
  "ch": 8,
  "note": "복기 기반 · 조건과 선지 명확화",
  "ref": "모의고사 31번"
 },
 {
  "i": 43,
  "name": "21학번 기말 6번",
  "note": "복기 기반 · 태변 관련 문구 일부 보완",
  "stem": "신생아의 생리로 옳은 것을 고르시오.",
  "rest": [],
  "ans": "간의 효소계 발달 미숙",
  "why": "21학번 복기 답입니다. 장 근육이 약해 팽창하기 쉽고 우전사위에서 통과가 빠릅니다.",
  "options": [
   "간의 기능이 불완전하여 효소계의 발달이 미숙하다.",
   "태변은 황갈색이고 이행변은 검은색이다.",
   "바로 세우거나 좌전사위 시 통과 속도가 빠르다.",
   "장의 근육은 약하므로 장이 팽창하지 못한다.",
   "폐확장이 일단 일어났다가 폐가 다시 수축되어 선천성 무기폐가 발생한다."
  ],
  "key": [
   0
  ],
  "ch": 8,
  "ref": "모의고사 46번"
 },
 {
  "i": 44,
  "name": "21학번 기말 11번",
  "note": "복기 항목명 수정 · 경계값을 피한 예시",
  "stem": "Apgar 점수표에서 다른 네 항목과 점수가 다른 소견은?",
  "rest": [],
  "ans": "심박수 120회/분",
  "why": "심박수 120회/분은 2점입니다. 나머지 네 소견은 각각 1점입니다. 복기에서 호흡으로 적힌 횟수는 심박수로 해석했습니다.",
  "options": [
   "심박수 120회/분",
   "느리거나 불규칙한 호흡",
   "비강 자극 시 얼굴을 찡그림",
   "사지를 약간 굴곡함",
   "몸통은 분홍색이고 손발은 청색임"
  ],
  "key": [
   0
  ],
  "ch": 8,
  "ref": "모의고사 49번"
 },
 {
  "i": 45,
  "name": "22학번 기말 25번",
  "note": "발문·선지 재구성",
  "stem": "합본 256쪽에서 ‘즉각적인 소생술’에 해당한다고 제시한 Apgar 점수 구간 전체는?",
  "rest": [],
  "ans": "0~3점",
  "why": "합본 256쪽의 수업 표현에 해당하는 구간은 0~3점입니다. 이 문항은 강의자료의 점수 구분을 묻습니다.",
  "options": [
   "0~2점",
   "0~3점",
   "4~5점",
   "4~6점",
   "7~10점"
  ],
  "key": [
   1
  ],
  "ch": 8,
  "ref": "모의고사 32번"
 },
 {
  "i": 46,
  "name": "22학번 기말 20번",
  "note": "영어 선지 유지 · 심장 질환명 보충",
  "stem": "수업자료에서 발뒤꿈치 혈액을 이용한 선별검사 대신 산소포화도로 선별하는 질환은?",
  "rest": [],
  "ans": "Cyanotic congenital heart disease",
  "why": "청색증형 선천성 심장병은 산소포화도로 선별합니다. 나머지 네 질환은 발뒤꿈치 혈액 선별검사 항목입니다.",
  "options": [
   "Galactosemia",
   "Maple syrup urine disease",
   "Phenylketonuria",
   "Congenital adrenal hyperplasia",
   "Cyanotic congenital heart disease"
  ],
  "key": [
   4
  ],
  "ch": 8,
  "ref": "모의고사 27번"
 },
 {
  "i": 47,
  "name": "22학번 기말 27번",
  "note": "발문·선지 재구성",
  "stem": "강의자료에서 신생아 사망률이 크게 감소하는 출생체중 구간과 재태주령 구간을 옳게 짝지은 것은?",
  "rest": [],
  "ans": "400→3,000 g · 23→39주",
  "why": "사망률이 크게 감소하는 구간과 사망률이 가장 낮은 구간을 구별합니다. 최저 구간은 3,000~4,000 g과 39~41주입니다.",
  "options": [
   "400→1,000 g · 23→28주",
   "400→3,000 g · 23→39주",
   "1,000→3,000 g · 28→37주",
   "3,000→4,000 g · 39→41주",
   "3,000→4,500 g · 37→42주"
  ],
  "key": [
   1
  ],
  "ch": 8,
  "ref": "모의고사 34번"
 },
 {
  "i": 48,
  "name": "21학번 기말 9번",
  "note": "복기 선지 + 보충 선지",
  "stem": "미숙아가 불리한 점에 대해 옳은 것을 고르시오.",
  "rest": [],
  "ans": "열 생산 부족으로 저체온에 취약",
  "why": "조산아는 열을 만들기 어렵고 체중에 비해 체표면적이 넓습니다.",
  "options": [
   "열 생산이 부족해 쉽게 저체온증이 유발된다.",
   "두개 내 출혈은 가장 흔한 합병증이다.",
   "높은 빌리루빈 수치여야 황달이 나타난다.",
   "피하지방이 두꺼워 체열 손실이 적다.",
   "체중에 비해 체표면적이 작아 열 보존에 유리하다."
  ],
  "key": [
   0
  ],
  "ch": 8,
  "ref": "모의고사 48번"
 },
 {
  "i": 49,
  "name": "21학번 기말 서답 9번",
  "stem": "21학번 복기에서 미숙아 신경학적 장애의 가장 중요한 원인으로 제시된 것은?",
  "rest": [],
  "ans": "뇌실주위백질연화증(PVL)",
  "why": "‘가장 중요한 원인’은 21학번 복기의 표현입니다. 합본 286쪽에서 관련 내용을 확인할 수 있습니다.",
  "options": [
   "뇌실주위백질연화증(PVL)",
   "미숙아망막병증(ROP)",
   "신생아 호흡곤란증후군(RDS)",
   "기관지폐이형성증(BPD)",
   "괴사성 장염(NEC)"
  ],
  "key": [
   0
  ],
  "ch": 8,
  "note": "서답형 객관식 전환 · 복기 답 기준",
  "ref": "모의고사 56번"
 },
 {
  "i": 50,
  "name": "22학번 중간 13번 · 21학번 중간 14번",
  "ch": 8,
  "stem": "이번 써머리 기준으로 신생아의 태변과 이행변에 대한 설명 중 옳지 않은 것은?",
  "options": [
   "태변은 출생 후 처음 보는 대변이다.",
   "만삭아의 90% 이상은 첫 24시간 안에 태변을 본다.",
   "태변은 암녹색이며 끈적인다.",
   "출생 후 48시간이 지나야 비로소 태변 미배출에 따른 장폐색을 의심한다.",
   "태변은 보통 생후 3~4일까지 보이고 이후 7일까지 녹갈색 이행변이 관찰된다."
  ],
  "key": [
   3
  ],
  "ans": "출생 후 48시간이 지나야 비로소 태변 미배출에 따른 장폐색을 의심한다.",
  "rest": [],
  "why": "합본 241쪽은 태변을 24~36시간 내에 보지 않으면 장폐색을 의심한다고 설명합니다. 원복기의 다른 시기 표현은 이번 수업 기준에 맞췄습니다.",
  "note": "두 학번 공통 · 시기 보기 보정",
  "partial": false,
  "ref": "모의고사 1·36번"
 },
 {
  "i": 51,
  "name": "22학번 중간 16번",
  "ch": 3,
  "stem": "소아의 수면에 관한 설명 중 옳은 것은?",
  "options": [
   "신생아의 하루 수면은 평균 8~10시간이다.",
   "영아는 하루 6~8시간 정도 잔다.",
   "REM 수면에서는 빠른 안구운동이 없고 근긴장이 증가한다.",
   "악몽은 주로 NREM 수면과 관련된다.",
   "야경증과 몽유병은 NREM 수면과 관련된다."
  ],
  "key": [
   4
  ],
  "ans": "야경증과 몽유병은 NREM 수면과 관련된다.",
  "rest": [],
  "why": "제3장 6쪽 기준으로 신생아는 15~20시간, 영아는 14~16시간 잡니다. 악몽은 REM, 야경증·몽유병은 NREM입니다.",
  "note": "출제 주제만 복원 · 강의 기반 재구성",
  "partial": false,
  "ref": "모의고사 2번"
 },
 {
  "i": 52,
  "name": "22학번 중간 21번",
  "ch": 4,
  "stem": "저신장과 익상경, 폐동맥판막협착이 관찰되는 남아의 핵형은 정상이다. 남녀 모두에게 나타나며 상염색체 우성으로 유전되는 이 질환은?",
  "options": [
   "터너증후군",
   "다운증후군",
   "누난증후군",
   "클라인펠터증후군",
   "취약 X 증후군"
  ],
  "key": [
   2
  ],
  "ans": "누난증후군",
  "rest": [],
  "why": "제4장 41~42쪽에서 누난증후군은 정상 핵형, 저신장, 익상경, 선천 심장질환이 단서입니다. 터너증후군의 대표 핵형은 45,X입니다.",
  "note": "복기 병명 기반 · 증례와 선지 재구성",
  "partial": false,
  "ref": "모의고사 6번"
 },
 {
  "i": 53,
  "name": "22학번 중간 22번",
  "ch": 4,
  "stem": "이번 강의자료를 기준으로 클라인펠터증후군에 대한 설명 중 옳지 않은 것은?",
  "options": [
   "대표적인 핵형은 47,XXY이다.",
   "지적장애가 환자의 대부분에서 나타난다.",
   "고환이 작은 경우가 있다.",
   "여성형 유방이 나타날 수 있다.",
   "이차 성징의 발달이 부족할 수 있다."
  ],
  "key": [
   1
  ],
  "ans": "지적장애가 환자의 대부분에서 나타난다.",
  "rest": [],
  "why": "제4장 33쪽에서는 지적장애가 소수(약 10%)에서 나타난다고 설명합니다. 복기에는 ‘흔하다’라는 선지만 남아 있어 틀린 설명을 찾는 문제로 구성했습니다.",
  "note": "원문 정오 방향 미상 · 강의 기준 재구성",
  "partial": false,
  "ref": "모의고사 7번"
 },
 {
  "i": 54,
  "name": "22학번 중간 주관식 · 발달 월령",
  "ch": 3,
  "stem": "연령별 발달표에서 다음 행동을 보이는 시기는 언제인가?",
  "options": [
   "28주",
   "40주",
   "12개월",
   "15개월",
   "18개월"
  ],
  "key": [
   1
  ],
  "ans": "40주",
  "rest": [
   "혼자 앉고 기어 다니며 붙잡고 일어선다.",
   "숨겨 놓은 장난감을 찾는다.",
   "이름이나 별명을 부르면 반응한다."
  ],
  "why": "표 3-14의 40주에 해당합니다. 붙잡고 일어서기는 40주, 혼자 서기는 12개월입니다. 실제 시험의 월령은 복원되지 않았습니다.",
  "note": "월령 미복원 · 표 3-14 변형 연습",
  "partial": false,
  "ref": "모의고사 10번"
 },
 {
  "i": 55,
  "name": "22학번 기말 29번",
  "ch": 8,
  "stem": "어깨 난산을 겪은 부당중량아에서 상완신경총 손상 외에 동반될 수 있는 손상과 그 결과를 수업자료에서 옳게 연결한 것은?",
  "options": [
   "횡격막신경 손상 — 횡격막 과긴장",
   "횡격막신경 손상 — 횡격막 마비",
   "상완신경총 손상 — 횡격막의 직접 마비",
   "횡격막신경 손상 — 파악반사 소실",
   "쇄골 골절 — 호르너증후군이 반드시 발생"
  ],
  "key": [
   1
  ],
  "ans": "횡격막신경 손상 — 횡격막 마비",
  "rest": [],
  "why": "합본 292쪽에는 횡격막 마비를 동반한 횡격막신경 손상이 나옵니다. 원래 증례의 자세·반사가 불확실해 원문 정답은 보류하고 수업에 나온 손상으로 재구성했습니다.",
  "note": "원문 정답 불명 · 수업 내 연관 문제",
  "partial": true,
  "ref": "모의고사 35번"
 },
 {
  "i": 56,
  "name": "21학번 기말 7번",
  "ch": 8,
  "stem": "신생아의 생리에 관한 설명 중 21학번 족보에서 정답으로 기록된 것은?",
  "options": [
   "면역혈청은 생후 4~6개월에 최소치가 된다.",
   "무뇌아에게는 척수 반사도 없다.",
   "프로트롬빈 시간은 생후 2~3일에 단축된다.",
   "출생 후 혈당은 변동이 없다.",
   "출생 시 연장된 프로트롬빈 시간은 생후 2~3일에 정상화된다."
  ],
  "key": [
   0
  ],
  "ans": "면역혈청은 생후 4~6개월에 최소치가 된다.",
  "rest": [],
  "why": "면역혈청 4~6개월은 족보에 적힌 답이며 이번 강의에서 같은 문구는 확인되지 않았습니다. 합본 254쪽의 프로트롬빈 시간은 출생 시 정상 → 2~3일 연장 → 6~7일 정상입니다.",
  "note": "족보 답 기준 · 보기 보충",
  "partial": true,
  "ref": "모의고사 47번"
 },
 {
  "i": 57,
  "name": "21학번 기말 12번",
  "ch": 8,
  "stem": "양수대량흡인증후군 문제에서 21학번 복기 답으로 기록된 태아의 입 안 또는 인두 소견은?",
  "options": [
   "우유 찌꺼기 모양의 백색 막",
   "태지로 덮인 단단한 종괴",
   "태변에 오염된 양수",
   "잇몸의 작은 백색 낭종",
   "비강 자극에 따른 일시적인 홍조"
  ],
  "key": [
   2
  ],
  "ans": "태변에 오염된 양수",
  "rest": [],
  "why": "복기 답은 입 안이나 인두에 태변에 오염된 양수가 있다는 것입니다. 합본 289쪽에서는 태변 흡인을 언급합니다. 이 소견만으로 진단을 확정하는 문제는 아닙니다.",
  "note": "족보 답 기준 · 선지 재구성",
  "partial": true,
  "ref": "모의고사 50번"
 }
],root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s),key='ped-finals-2122-mc-v2',fresh=()=>({a:'',b:'',c:'',d:'',scope:'',order:D.map(x=>x.i),idx:0,marks:{},draft:{},retry:null,done:false})
let s=fresh(),volatile=false
try{Object.assign(s,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
const missing=D.map(q=>q.i).filter(i=>!s.order.includes(i))
if(missing.length){s.order.push(...missing);if(s.done&&!s.retry){s.done=false;s.idx=0}}
function save(){try{localStorage.setItem(key,JSON.stringify(s))}catch{volatile=true}}
const shuffle=arr=>{let a=arr.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
root.innerHTML=`<style>
:host{display:block;color:#192f47;line-height:1.55;font:15px/1.6 system-ui,"Malgun Gothic",sans-serif;word-break:keep-all;overflow-wrap:anywhere;--ink:#174f9a;--line:#d6e1eb;--teal:#047568}
:host([hidden]),[hidden]{display:none!important}*{box-sizing:border-box}button,select,textarea{font:inherit;color:inherit;border:1px solid var(--line);border-radius:10px;background:white;padding:9px 13px;max-width:100%}button,select{cursor:pointer;font-weight:650;font-size:14px}button:hover:not(:disabled){border-color:var(--ink);background:#edf5ff;color:var(--ink)}button:disabled{opacity:.5;cursor:default}button:focus-visible,select:focus-visible,textarea:focus-visible{outline:3px solid #78b5f7;outline-offset:1px}
.wrap{max-width:930px;margin:0 auto;padding:16px 2px 60px}.row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.spread{justify-content:space-between}
h1{font-size:23px;letter-spacing:-.7px;margin:3px 0 14px}small,.note{font-size:13px;color:#526b83}.tag{font-weight:750;color:var(--ink);font-size:13px}.group{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}.group select{flex:1;min-width:116px}
#nav{display:flex;gap:5px;overflow:auto;padding:6px 3px 11px;scrollbar-width:thin}#nav button{flex:none;width:37px;padding:6px 0;font-size:13px;border-radius:8px}button[aria-current=true]{outline:2px solid #235dae;outline-offset:0}
.track{background:#e0e9f0;height:6px;border-radius:6px;margin:9px 0;overflow:hidden}.track div{background:var(--teal);height:100%}
.card{background:white;border:1px solid var(--line);border-radius:18px;box-shadow:0 6px 22px #19345308;padding:clamp(16px,3vw,30px);scroll-margin-top:85px}
h2{font-size:clamp(18px,2.6vw,22px);margin:14px 0 16px;letter-spacing:-.4px;line-height:1.5}.choice{display:flex;align-items:center;text-align:left;gap:12px;width:100%;padding:13px;margin:8px 0;font-size:15px;font-weight:500}.choice span{flex:none;background:#eff4fa;border-radius:6px;min-width:28px;text-align:center;padding:3px;font-weight:700}.choice:disabled{opacity:1}.sel{background:#edf5ff;border-color:#376bb1}.yes{background:#e5f7f1;border-color:#6fbbaa;color:#006858}.no{background:#fff0ed;color:#ae3027;border-color:#f3a89e}.primary{background:var(--ink);color:white;border-color:var(--ink)}.soft{background:#f3f7fb;padding:14px 16px;border-radius:10px;margin:12px 0;line-height:1.9}textarea{width:100%;resize:vertical;min-height:85px;margin-top:12px}.answer{background:#f5f9fd;padding:16px;margin:16px 0;border-radius:12px;border-left:4px solid #477ac1;scroll-margin:80px}.answer strong{display:block;color:#af2f26;font-size:17px;margin:5px 0}.answer p{margin:5px 0 12px}.foot{margin-top:20px}.foot button{min-height:44px}.count{font-weight:700;font-size:14px}details{margin:10px 0}summary{cursor:pointer;color:var(--ink)}#tools{margin-bottom:14px}#tools button{font-size:13px;padding:7px 11px}#result{font-size:32px;font-weight:800;color:var(--teal)}
@media(max-width:540px){.group select{min-width:42%;padding:9px 6px}.wrap{padding-top:6px}h1{font-size:21px}.choice{padding:10px;gap:7px}.row{gap:6px}.foot button{padding:9px 11px}.card{border-radius:14px}}
</style><div class="wrap"><div class="row spread"><span class="tag">본2-2　 /　소아과학</span><small id="mem">이 기기에 자동 저장</small></div><h1>21·22학번 족보 · 5지선다</h1>
<div class="group"><select id="scope" aria-label="출제 범위"><option value="">전체 58문항</option><option value="new">추가 8문항</option><option value="main">일부 범위 3개 제외</option><option value="partial">일부 범위 3문항</option></select>${[['학번','전체 학번','21학번','22학번'],['시험','중간 + 기말','중간','기말'],['단원','전체 단원','3장 발달','4장 유전','5장 영양','6장 소아 양생','7장 치료법','8장 신생아'],['유형','전체 유형','단일 선택','복수 선택']].map(([l,...o],i)=>'<select aria-label="'+l+'" id="'+('abcd'[i])+'">'+o.map((t,j)=>'<option value="'+(j?t:'')+'">'+t+'</option>').join('')+'</select>').join('')}</div>
<div class="row" id="tools"><button id="mix">⇄ 무작위</button><button id="seq">순서대로</button><button id="wrong">오답만 풀기</button><button id="clear">↻ 기록 초기화</button></div>
<div class="row spread count" id="stats"></div><div class="track"><div id="bar"></div></div><nav id="nav" aria-label="문항 바로가기"></nav><section class="card" id="card"></section><div class="note foot">번호는 문항 모음 순서입니다. 원래 시험 번호는 문제 위에 표시됩니다. 복기에서 빠진 발문과 보기는 수업자료로 재구성했습니다. 복수 선택은 정답을 모두 골라야 맞습니다.</div></div>`
const base=()=>s.order.filter(i=>{let q=D[i];return (!s.scope||(s.scope==='new'?i>=50:s.scope==='partial'?q.partial:!q.partial))&&q.name.includes(s.a)&&q.name.includes(s.b)&&(!s.c||s.c[0]==q.ch)&&(!s.d||(s.d==='복수 선택')===(q.key.length>1))})
let list,q,dr
const get=i=>s.draft[i]||(s.draft[i]={txt:'',choices:[],show:false,order:shuffle(D[i].options.map((_,j)=>j))})
function draw(scroll=false){
save();$('#mem').textContent=volatile?'현재 탭에서만 저장':'이 기기에 자동 저장'
for(let k of ['a','b','c','d','scope'])$('#'+k).value=s[k]
list=s.retry||base();let n=list.length,yes=list.filter(i=>s.marks[i]===1).length,no=list.filter(i=>s.marks[i]===-1).length,total=yes+no
$('#wrong').textContent=s.retry?'전체로 돌아가기':'오답만 풀기 ('+no+')';$('#wrong').disabled=!s.retry&&!no
$('#stats').innerHTML='<span>'+(s.retry?'오답 복습　':'')+total+' / '+n+' 채점</span><span>정답 '+yes+'　오답 '+no+'　남음 '+(n-total)+'</span>'
$('#bar').style.width=(n?100*total/n:0)+'%'
$('#nav').innerHTML=list.map((i,j)=>'<button data-j="'+j+'" aria-current="'+(j===s.idx&&!s.done)+'" class="'+(s.marks[i]===1?'yes':s.marks[i]?'no':'')+'">'+(i+1)+'</button>').join('')
const cur=$('[aria-current=true]');if(cur)$('#nav').scrollLeft=cur.offsetLeft-$('#nav').offsetLeft-$('#nav').clientWidth/2
let c=$('#card');q=null
if(!n){c.innerHTML='<h2>조건에 맞는 문제가 없습니다.</h2><button data-do="all">전체 58문항 보기</button>';return}
if(s.done){c.innerHTML='<span class="tag">풀이 결과</span><div id="result">'+yes+' / '+n+'</div><p>정답 '+yes+'개 · 오답 '+no+'개 · 미채점 '+(n-total)+'개</p><div class="row">'+(no?'<button data-do="retry" class="primary">오답 '+no+'개 다시 풀기</button>':'')+'<button data-do="again">이 세트 다시 풀기</button><button data-do="back">문항 보기</button></div>';return}
q=D[list[s.idx]];dr=get(q.i);const m=s.marks[q.i],multi=q.key.length>1
c.innerHTML=`<div class="row spread"><span class="tag">${q.name}</span><small>${s.idx+1} / ${n}　·　${multi?'복수 선택':'단일 선택'}</small></div>
<div class="note">${q.partial?'<b style="color:#a34a0b">일부 범위 · </b>':''}${q.ref}</div>${q.note?'<div class="note">'+q.note+'</div>':''}<h2>${q.stem}</h2>
${q.rest.length?'<div class="soft">'+q.rest.join('<br>')+'</div>':''}
${dr.order.map((v,j)=>'<button class="choice '+(dr.show?q.key.includes(v)?'yes':dr.choices.includes(v)?'no':'':dr.choices.includes(v)?'sel':'')+'" data-v="'+v+'" aria-pressed="'+dr.choices.includes(v)+'" '+(dr.show?'disabled':'')+'><span>'+(j+1)+'</span>'+q.options[v]+(dr.show&&q.key.includes(v)?'　✓':'')+'</button>').join('')}
${dr.show?`<div class="answer" aria-live="polite"><b>${m===1?'정답입니다':'오답입니다'}</b><strong>정답 ${dr.order.map((v,i)=>q.key.includes(v)?'①②③④⑤'[i]:'').join(' ')}　${q.ans}</strong><p>${q.why}</p></div>`:''}
<div class="row spread foot"><button data-do="prev" ${s.idx?'':'disabled'}>이전</button>${dr.show?'<button data-do="redo">다시 풀기</button>':'<button data-do="check" class="primary" '+(!dr.choices.length?'disabled':'')+'>'+ '채점하기' +'</button>'}<button data-do="next" class="${m?'primary':''}">${s.idx===n-1?'결과 보기':m?'다음 →':'건너뛰기'}</button></div>`
if(scroll)requestAnimationFrame(()=>{let target=scroll==='answer'?$('.answer'):c;if(target)target.scrollIntoView({block:scroll==='answer'?'nearest':'start',behavior:'smooth'})})
save()
}
function go(j){s.idx=j;s.done=false;draw(true)}
function reset(i){delete s.marks[i];delete s.draft[i]}
function retry(){let ids=list.filter(i=>s.marks[i]===-1);if(!ids.length)return;s.retry=ids;ids.forEach(reset);go(0)}
for(let k of ['a','b','c','d','scope'])$('#'+k).onchange=e=>{s[k]=e.target.value;s.retry=null;s.done=false;s.idx=0;draw()}
$('#mix').onclick=()=>{if(s.retry)s.retry=shuffle(s.retry);else s.order=shuffle(s.order);go(0)}
$('#seq').onclick=()=>{if(s.retry)s.retry.sort((a,b)=>a-b);else s.order=D.map(x=>x.i);go(0)}
$('#wrong').onclick=()=>{if(s.retry){s.retry=null;go(0)}else retry()}
$('#clear').onclick=()=>{if(list.length&&confirm('현재 선택한 '+list.length+'문항의 풀이 기록을 초기화할까요?')){list.forEach(reset);go(0)}}

root.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b||b.disabled)return;let {j,v,do:act}=b.dataset
if(j!=null)return go(+j)
if(v!=null){v=+v;dr.choices=q.key.length===1?[v]:dr.choices.includes(v)?dr.choices.filter(x=>x!==v):[...dr.choices,v];draw();return}
if(!act)return
if(act==='all'){Object.assign(s,{a:'',b:'',c:'',d:'',scope:'',retry:null});return go(0)}
if(act==='retry')return retry()
if(act==='again'){list.forEach(reset);return go(0)}
if(act==='back')return go(0)
if(act==='prev')return go(s.idx-1)
if(act==='redo'){reset(q.i);return go(s.idx)}
if(act==='next'){if(s.idx+1<list.length)return go(s.idx+1);s.done=true;draw();$('#card').scrollIntoView({block:'nearest'});return}
if(act==='check'){dr.show=true;if(q.key.length)s.marks[q.i]=q.key.length===dr.choices.length&&q.key.every(v=>dr.choices.includes(v))?1:-1}

draw('answer')
})
document.addEventListener('keydown',e=>{
if(!q||!host.getClientRects().length||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return
let t=e.composedPath()[0];if(t.tagName==='SELECT'||(t!==document.body&&!root.contains(t)))return
if(e.key==='Enter'&&t.tagName!=='BUTTON'){let b=dr.show?s.marks[q.i]&&$('[data-do=next]'):$('[data-do=check]');if(b){e.preventDefault();b.click()}}
if(/^[1-5]$/.test(e.key)&&q.key.length&&!dr.show)root.querySelectorAll('.choice')[+e.key-1]?.click()
})
draw()
}

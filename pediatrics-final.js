import { PEDIATRICS_META, PEDIATRICS_TOPICS } from './pediatrics-final-data.js?v=20261217-21';
import { mountPediatricsMatching, isPastExamRow } from './pediatrics-matching.js?v=20261217-21';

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
  <button type="button" data-ped-tab="past" aria-pressed="true" aria-controls="ped-past-panel">족보 50</button>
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
const D=[{"i":0,"name":"21학번 중간 서술 7번","stem":"작은 알을 엄지와 집게손가락의 끝부분으로만 집어 드는 시기는 언제인가?","rest":[],"ans":"10개월","why":"소근육 발달 순서표 기준입니다. 21학번 복기 답은 9~10개월이며 정확히 집기는 12개월입니다.","options":[],"key":[],"ch":3},{"i":1,"name":"21학번 중간 서술 8번","stem":"다음 행동을 보이는 시기는 언제인가?","rest":["· 흘리면서 스스로 먹는다.","· 단어 10개를 말한다.","· 한 손을 잡고 층계를 걸어 올라간다.","· 자의로 그림을 그린다."],"ans":"18개월","why":"한 손을 잡고 층계 오르기, 10개 단어, 자의로 그림 그리기, 흘리면서 혼자 먹기입니다.","options":[],"key":[],"ch":3},{"i":2,"name":"22학번 중간 주관식","note":"번호 미복원","stem":"정육면체 3개를 쌓을 수 있는 개월 수는?","rest":[],"ans":"18개월","why":"표 3-14에서 정육면체 2개는 15개월, 3개는 18개월, 6개는 2세입니다.","options":[],"key":[],"ch":3},{"i":3,"name":"22학번 중간 주관식","note":"번호 미복원","stem":"까꿍놀이와 관련된 발달 개념을 쓰시오.","rest":[],"ans":"대상영속성","why":"눈앞에서 사라져도 대상이 계속 존재함을 이해하는 개념입니다.","options":[],"key":[],"ch":3},{"i":4,"name":"22학번 중간 18번","note":"연결할 월령 미복원 · 서술형 전환","stem":"다음 행동들이 공통으로 가리키는 월령은?","rest":["① 혼자 일어난다.","② 달라고 하면 장난감을 준다.","③ 엄마, 아빠 외의 단어를 말한다.","④ 컵을 들고 마신다.","⑤ 간단한 공놀이를 한다."],"ans":"12개월에 해당하는 행동","why":"②~⑤는 표 3-14의 12개월 항목입니다. ①은 표에 ‘혼자 선다’로 적혀 있습니다. 월령 보기가 없어 번호는 확정할 수 없습니다.","options":[],"key":[],"ch":3},{"i":5,"name":"21학번 중간 17번 · 22학번 중간 17번","note":"동일 문항 · 발달표 기준","stem":"발달에 관한 설명으로 올바르지 않은 것은?","rest":[],"ans":"걸음마 시기","why":"표 3-14에 따르면 12개월에 손잡고 걷고 15개월에 혼자 걷습니다. 9~10개월에 걷는다는 보기를 구분하세요.","options":["머리에서 다리로 발달한다.","3~4개월에 목을 가눈다.","2년에는 잘 뛴다.","7~8개월에 혼자 앉는다.","걸음마는 9~10개월에 가능하다."],"key":[4],"ch":3},{"i":6,"name":"21학번 중간 16번","note":"⑤ 복기 불확실","stem":"청소년기의 발달에 대한 설명으로 올바른 것은?","rest":[],"ans":"여아는 유방과 음모, 남아는 성기와 음모","why":"남자 PHV와 여자 초경은 주로 SMR 4, 사정은 SMR 3입니다.","options":["여자에서는 유방의 발달과 음모가 기준이고, 남자는 성기의 변화와 음모가 기준이다.","초경은 SMR 3에서 관찰된다.","SMR 1은 사춘기 시작, SMR 5는 성장 완료를 의미한다.","남자의 PHV는 SMR 3이다.","사정은 SMR 4에서 경험한다."],"key":[0],"ch":3},{"i":7,"name":"22학번 중간 19번","stem":"청소년기의 발달에 대한 설명으로 올바른 것은?","rest":[],"ans":"여아는 유방, 남아는 성기 변화","why":"평가에는 음모도 포함합니다. SMR 1은 사춘기 전, SMR 5는 성인 단계입니다.","options":["여자에서는 유방의 발달이, 남자는 성기의 변화가 기준이다.","초경은 SMR 3에서 관찰된다.","SMR 1은 사춘기 시작, SMR 5는 성장 완료를 의미한다.","남자의 PHV는 SMR 3이다.","음모의 발달은 사춘기 시작의 기준으로 보지 않는다."],"key":[0],"ch":3},{"i":8,"name":"21학번 기말 서답 1번","stem":"성염색체 열성 유전으로 취약 부위는 X염색체의 장완이며 정신지체의 흔한 원인이 되는 것은?","rest":[],"ans":"취약 X 증후군 (Fragile X syndrome)","why":"X염색체 장완의 취약 부위가 단서입니다.","options":[],"key":[],"ch":4},{"i":9,"name":"22학번 기말 1번","note":"백분위 수치와 발문 일부 미복원","stem":"환자의 체중 백분위가 두 달 동안 변한 사례가 제시되었다.","rest":["① 삼두근 부위에서 피하 지방을 측정한다.","② 한 달에 5백분위를 넘었다고 본다.","③ 말랐다고 판단하고 아연, 철분, 비타민 K를 준다.","④ 체중이 정상이니 6개월 후 다시 검사한다.","⑤ 신장은 포함하지 않았다. 〔복기 불확실〕"],"ans":"수치 미복원 · 정답 번호 보류","why":"삼두근 피부주름 두께로 피하지방을 평가합니다. 1개월간 5백분위수 이상 변하면 영양 평가가 필요합니다.","options":[],"key":[],"ch":5},{"i":10,"name":"22학번 기말 5번","note":"첫 족보 모음의 제시 답 기준","stem":"영아 필수 아미노산 중 성인에게는 필수가 아니고 영아에게만 필수인 것을 고르시오.","rest":["가. 히스티딘     나. 트레오닌     다. 아르기닌     라. 이소류신     마. 페닐알라닌"],"ans":"가·다  히스티딘·아르기닌","why":"처음 받은 족보 모음 14쪽 제시 답입니다. 원복기에 답이 없고 합본은 성인과의 차이를 명시하지 않습니다.","options":["가·나","가·다","가·다·라","가·다·마"],"key":[1],"ch":5},{"i":11,"name":"21학번 기말 1번","note":"복기 선지를 단답형으로 전환","stem":"헤모글로빈 및 미오글로빈 형성과 호흡효소에 관여하는 무기질은?","rest":[],"ans":"철","why":"헤모글로빈과 미오글로빈 형성, 호흡효소에 관여합니다.","options":[],"key":[],"ch":5},{"i":12,"name":"22학번 기말 9번","stem":"헴철의 흡수율은?","rest":[],"ans":"20~25%","why":"비헴철은 5%입니다.","options":[],"key":[],"ch":5},{"i":13,"name":"21학번 기말 4번","note":"복기 선지를 단답형으로 전환","stem":"피부염·치매·설사와 연결되는 비타민의 영문명 또는 한글명은?","rest":[],"ans":"나이아신","why":"펠레그라와 연결되는 피부염·치매·설사입니다.","options":[],"key":[],"ch":5},{"i":14,"name":"22학번 기말 13번","note":"선지 일부 미복원","stem":"비타민에 관한 설명으로 맞는 것을 고르시오.","rest":["① B1 결핍증     ② B2 결핍     ③ B6는 지질대사에 관여하며 빈혈과 관련이 없다.","④ B12 결핍     ⑤ 비타민 C와 골질화 관련 설명"],"ans":"B6 결핍과 빈혈은 관련 있음","why":"③의 ‘관련 없다’가 틀린 부분입니다. 나머지 선지가 불완전해 정답 번호는 보류합니다.","options":[],"key":[],"ch":5},{"i":15,"name":"22학번 기말 7번","note":"다의 문구 불확실, 마 미복원","stem":"지용성 비타민에 관한 설명으로 옳은 것을 고르시오.","rest":["가. 비타민 A는 소아에서 성인 용량의 20배로 급성중독이 나타난다.","나. 비타민 D 결핍 관련 설명","다. 비타민 E가 많으면 혈전이 생긴다.","라. 비타민 K는 소아에서 결핍이 잘 발생하고 담즙정체성 간질환이나 항생제 복용 시 결핍될 수 있다."],"ans":"라의 앞부분을 주의","why":"수업자료는 비타민 K 결핍이 소아에서 쉽게 생기지 않는다고 설명합니다. 담즙정체와 항생제 사용은 결핍 단서입니다. 전체 조합은 미복원입니다.","options":[],"key":[],"ch":5},{"i":16,"name":"22학번 기말 2번","note":"혈중 P·Ca 수치 미복원","stem":"제시된 혈액검사 결과를 보고 옳은 것을 고르시오.","rest":["① 비타민 C 결핍이고 white line이 형성된다.","② 비타민 D 결핍은 맞지만 칼슘 저하가 없기 때문에 구루병은 아니다.","③ 구루병이고 컵 함몰 증상이 나타난다.","④ 괴혈병이고 …     ⑤ 비타민 C 결핍이고 특징적으로 APL 증가가 나타난다. 〔원복기 표기〕"],"ans":"구루병과 컵 모양 함몰","why":"복기 ③과 일치합니다. 칼슘이 정상이어도 구루병을 배제하지 않습니다. 혈액검사 수치는 미복원입니다.","options":[],"key":[],"ch":5},{"i":17,"name":"22학번 기말 8번","note":"수치 불확실, 선지 일부 미복원","stem":"혈청 칼슘이 정상이고 alkaline phosphatase가 500 이상인 여아의 증상을 보고 옳은 내용을 고르시오.","rest":["① 비타민 C 결핍이고 …     ② 비타민 D 결핍이고 통증 없는 염주가 발생할 수 있다."],"ans":"비타민 D 결핍에 의한 구루병","why":"복기 ②의 통증 없는 염주가 단서입니다. 괴혈병의 염주는 뾰족하고 통증이 있습니다.","options":[],"key":[],"ch":5},{"i":18,"name":"21학번 기말 5번","note":"선지 순서 미복원","stem":"단백질-칼로리 영양실조에 대해 옳은 설명을 고르시오.","rest":[],"ans":"단백질 섭취·흡수·합성 장애","why":"복기 답입니다. Kwashiorkor는 주로 단백질 부족이며 심장은 초기에 작아지고 후기에 커집니다.","options":["단백질 섭취, 흡수·합성 장애가 원인이다.","단백질-열량 부족인 Kwashiorkor는 저개발 국가에서 9세 이상에게 흔히 발병한다.","심장이 초기에 커지다가 후기에 작아진다.","상태가 나아지면 고칼로리 고지방 식이를 시작한다."],"key":[0],"ch":5},{"i":19,"name":"22학번 기말 6번","note":"③·④ 일부 미복원","stem":"Marasmus와 Kwashiorkor를 비교하는 문제","rest":["① Marasmus는 저알부민으로 전신부종이 나타난다.","② Kwashiorkor는 탄수화물이 공급되므로 인슐린 대사가 유지된다.","③ Kwashiorkor의 합병증으로 인한 사망 위험 …","④ Kwashiorkor와 홍역 감염 …","⑤ Marasmus는 지방이 감소하고 복부팽만은 덜 일어난다."],"ans":"정답 번호 보류 · 부종의 구분","why":"Marasmus는 피하지방 소실과 근육 위축, Kwashiorkor는 부종·간비대·홍역 치사율 증가가 단서입니다.","options":[],"key":[],"ch":5},{"i":20,"name":"22학번 기말 3번","note":"복기 단서로 발문 재구성","stem":"호흡곤란과 관련하여 묻는 비타민 두 가지는 무엇인가?","rest":[],"ans":"비타민 A와 E","why":"수업자료의 호흡곤란증후군 영양 관리 항목입니다.","options":[],"key":[],"ch":5},{"i":21,"name":"22학번 기말 4번","note":"복기 단서로 발문 재구성","stem":"만성질환 소아의 열량과 단백질 필요량은 각각 어떻게 달라지는가?","rest":[],"ans":"열량 감소, 단백질 증가","why":"활동량이 줄어 열량 소모는 감소하고 조직 보수에 필요한 단백질은 증가합니다.","options":[],"key":[],"ch":5},{"i":22,"name":"21학번 기말 2번","note":"선지 순서 미복원","stem":"초유에 대한 내용 중 옳은 것을 고르시오.","rest":[],"ans":"하루 10~40 mL","why":"21학번 복기 답입니다. 진한 레몬빛이며 단백질·무기질·면역 성분이 많습니다.","options":["하루에 10~40 mL 생성된다.","단백질과 탄수화물이 많다.","연한 레몬빛 노란색이다.","임신 후반기부터 출산 후 1~2주까지 나온다."],"key":[0],"ch":5},{"i":23,"name":"21학번 기말 3번","note":"복원된 선지 2개","stem":"이유식에 대한 설명으로 옳은 것을 고르시오.","rest":[],"ans":"새로운 음식은 일주일에 하나씩","why":"처음에는 철분을 함유한 단일 곡분으로 반유동식을 시작합니다.","options":["새로운 음식물은 일주일에 하나씩 추가한다.","철분이 들어간 곡분 유동식으로 시작해 재료는 한 번에 하나씩 첨가한다."],"key":[0],"ch":5},{"i":24,"name":"22학번 기말 10번","note":"복기 선지를 단답형으로 전환","stem":"5개월 아이가 이유식을 시작하기 어려운 이유로 복기된 자세 관련 조건은?","rest":[],"ans":"앉아서 균형 유지가 어려움","why":"복기 ①과 연결됩니다. 이유식 시작 조건에는 혀 내밀기 반사 소실도 있습니다.","options":[],"key":[],"ch":5},{"i":25,"name":"22학번 기말 11번","note":"선지 미복원 · 서술형 전환","stem":"이유식 초기·중기·후기의 월령과 하루 횟수를 순서대로 쓰세요.","rest":[],"ans":"초기 4~6개월 · 중기 7~9개월 · 후기 10~12개월","why":"이번 합본 148쪽 기준으로 하루 1회 → 2회 → 3회입니다. 완료기는 만 1세경입니다.","options":[],"key":[],"ch":5},{"i":26,"name":"21학번 기말 서답 2번","stem":"모성의 태교뿐만 아니라 부성의 태교도 강조한 서적은?","rest":[],"ans":"태교신기 (胎敎新記)","why":"부성태교와 임신 전 태교를 강조했습니다.","options":[],"key":[],"ch":6},{"i":27,"name":"21학번 기말 서답 3번","stem":"양자십법에서 서늘하게 해야 하는 곳을 쓰시오.","rest":[],"ans":"머리와 가슴 (頭·心胸部)","why":"要頭凉·要心胸凉입니다. 등·배·발은 따뜻하게 합니다.","options":[],"key":[],"ch":6},{"i":28,"name":"22학번 기말 14번","note":"강의자료에 따른 복수 선택","stem":"전통 태교에서 임산부에게 추천하지 않는 음식을 고르시오.","rest":[],"ans":"당나귀고기·비늘 없는 물고기·방게·보리길금","why":"제6장 16쪽 전통 태교의 음식 분류입니다. 장닭은 권장 항목입니다.","options":["당나귀고기","비늘 없는 물고기","닭","방게","보리길금"],"key":[0,1,3,4],"ch":6},{"i":29,"name":"22학번 기말 15번","note":"신계 보기 뒷부분 미복원 · 강의 표 기준","stem":"허약아에 관한 설명으로 옳은 조합을 고르시오.","rest":[],"ans":"비·간·폐·심에 대한 네 설명","why":"신계 허약아의 모발은 가늘고 윤기가 없으며 짙은 흑색이 아닙니다.","options":["비 — 지도설이 흔하고 복벽이 얇아서 장이 촉진된다.","간 — 코피가 자주 나고 손발톱의 발육 상태가 나쁘며 계절을 잘 탄다.","폐 — 야간에 기침을 많이 하고 추위를 잘 탄다.","심 — 학동기에는 총명하지만 산만하고 지구력이 떨어진다.","신 — 모발이 윤기가 있고 흑색인데 …"],"key":[0,1,2,3],"ch":6},{"i":30,"name":"21학번 기말 서답 5번","note":"수치 미복원, 발문 재구성","stem":"소아의 체중과 투약 일수를 이용해 총 첩수를 계산하는 식을 쓰세요.","rest":[],"ans":"소아 체중(kg) ÷ 70 × 성인 1일 용량 × 일수","why":"복기에서 성인 기준은 하루 2첩입니다. 사례 수치는 남아 있지 않습니다.","options":[],"key":[],"ch":7},{"i":31,"name":"22학번 기말 16번","note":"발문 방향과 ⑤ 미복원","stem":"복약 시간에 관한 문제","rest":["① 자보약은 공복","② 흉격 이상은 식전","③ 심복 이하는 식후","④ 사지는 새벽 공복"],"ans":"자보약 공복 · 사지 새벽 공복","why":"흉격 이상은 식후, 심복 이하는 식전입니다. 발문 방향이 없어 정답 번호는 보류합니다.","options":[],"key":[],"ch":7},{"i":32,"name":"21학번 기말 서답 4번","stem":"경혈 혹은 기타 특정한 부위에 양의 장으로 만든 실, 돼지의 갈기, 동물 내장의 조직 혹은 약물 등을 매립하여 오랫동안 자극을 주게 하여 치료하는 방법은?","rest":[],"ans":"매장요법 (埋藏療法)","why":"특정 부위에 재료를 매립해 지속적으로 자극합니다.","options":[],"key":[],"ch":7},{"i":33,"name":"22학번 기말 12번","note":"선지 미복원 · 서술형 전환","stem":"소아추나 보법의 강도·속도·회전 방향·직추 방향과 시행 부위 순서를 쓰세요.","rest":[],"ans":"경수법·저속·반시계·심장 쪽","why":"머리 → 상지 → 흉복 → 요배 → 하지 순서입니다. 가벼운 수법에서 강한 수법으로 진행하고 揉로 마칩니다.","options":[],"key":[],"ch":7},{"i":34,"name":"22학번 기말 18번","note":"증례 일부와 수법 조합 미복원","stem":"남아가 식욕부진과 묽은 변을 보이고 맥이 세삭하다. 이때 쓸 수 있는 추나법은?","rest":[],"ans":"비허사 수법과 대조","why":"보비경·보대장·추삼관·마복·추상칠절골·날척입니다. 남은 단서만으로 증례의 정답은 확정하기 어렵습니다.","options":[],"key":[],"ch":7},{"i":35,"name":"22학번 기말 19번","note":"④·⑤ 일부 미복원","stem":"신생아 피부에 관한 설명으로 옳은 것을 고르시오.","rest":["① Erythema toxicum은 출생 직후 발생한다.","② Café-au-lait macules는 평평한 갈색 반점이며 피부·신경과 관련이 있을 수 있다.","③ 몽고반점은 혈관성 모반이다.","④ Congenital nevus 관련 설명","⑤ 연어반 관련 설명"],"ans":"카페오레반의 특징 확인","why":"평평한 갈색 반점입니다. 몽고반점은 혈관성 모반이 아닙니다. ④·⑤가 없어 정답 번호는 보류합니다.","options":[],"key":[],"ch":8},{"i":36,"name":"22학번 기말 21번","note":"증례 세부 내용과 ③·④ 미복원","stem":"말초성 청색증의 증상을 보이는 신생아에게 해야 할 일을 고르시오.","rest":["① 산소 공급이 필요하다.","② 패혈증 배제를 위한 진단이 필요하다.","⑤ 경과를 관찰한다."],"ans":"말초성과 중심성 청색증 구분","why":"말단에 국한되는지, 혀와 점막까지 푸른지 확인합니다. 증례와 선지가 불완전하므로 처치 번호는 보류합니다.","options":[],"key":[],"ch":8},{"i":37,"name":"22학번 기말 26번","note":"실제 보기는 영어, ④·⑤ 미복원","stem":"출산 직후 두피에 종창과 멍이 관찰되며 병변이 봉합선을 넘는다. 가장 적절한 진단은?","rest":["① 산류","② 두혈종","③ 모상건막하출혈"],"ans":"산류 (Caput succedaneum)","why":"출생 직후 확인되고 봉합선을 넘는다는 복기 단서입니다. 모상건막하출혈도 봉합선을 넘을 수 있어 출혈의 범위와 진행도 구분합니다.","options":[],"key":[],"ch":8},{"i":38,"name":"21학번 기말 서답 6번","note":"한문 증상 복기 불확실","stem":"齒齦腫脹, 白色小泡上起에 해당하는 질병의 한의학적 병명과 현대의학적 병명을 쓰시오.","rest":[],"ans":"重齦(중간) · 엡스타인 진주","why":"21학번 복기의 대응입니다. 한문 증상은 완전히 복원되지 않았습니다.","options":[],"key":[],"ch":8},{"i":39,"name":"21학번 기말 20번","note":"선지 순서 미복원","stem":"사경에 대해 옳은 것을 고르시오.","rest":[],"ans":"편측 흉쇄유돌근의 구축과 수축","why":"머리는 환측으로 기울고 턱은 반대로 돌아갑니다. 지속되면 안면 비대칭이 생길 수 있습니다.","options":["사경의 원인은 편측 흉쇄유돌근의 구축과 수축이다.","침범 근육의 중앙에 종괴가 만져지며 크고 압통이 느껴진다.","얼굴은 건측, 턱은 반대쪽으로 기운다.","지속되는 경우 두부나 안면의 대칭적 변형을 초래한다."],"key":[0],"ch":8},{"i":40,"name":"22학번 기말 23번","note":"① 뒷부분과 ③~⑤ 미복원","stem":"사경에 대한 설명 중 옳지 않은 것은?","rest":["① 보존법 이후 6개월 내 치료되지 않으면 수술 …","② 1~2주 내 자연히 소실된다."],"ans":"1~2주 만에 자연 소실한다는 설명이 부적절","why":"통상 수개월 내 호전됩니다. 1세 이상에서 6개월 이상 보존치료에도 효과가 없는 경우 등이 수술 고려 기준입니다.","options":[],"key":[],"ch":8},{"i":41,"name":"22학번 기말 22번","note":"② 일부와 ④·⑤ 미복원","stem":"태아순환에서 신생아순환으로 전환될 때 옳은 것은?","rest":["① 폐혈관 압력으로 난원공이 폐쇄된다.","② 제대동맥혈은 산소포화 …","③ 제대정맥에서 들어온 혈액은 일부 정맥관으로 들어간다."],"ans":"제대정맥 혈액 일부가 정맥관으로 이동","why":"복기 ③의 경로가 맞습니다. 나머지 보기가 불완전합니다.","options":[],"key":[],"ch":8},{"i":42,"name":"22학번 기말 24번","stem":"소아가 출생부터 6개월 동안 고환이 촉진되지 않았다. 예후가 무엇인가?","rest":[],"ans":"고환고정술 고려","why":"강의자료는 6개월 이후에도 미하강이면 수술을 고려한다고 설명합니다.","options":["생후 1년까지 자연하강하기를 기다린다.","6개월 동안 비정상적이었으므로 수술한다(고환고정술).","정상적인 변이라 그대로 둔다.","초음파검사를 할 필요가 없다.","음낭수종이 있는지 먼저 확인해야 한다."],"key":[1],"ch":8},{"i":43,"name":"21학번 기말 6번","note":"태변 색상 복기 불확실","stem":"신생아의 생리로 옳은 것을 고르시오.","rest":[],"ans":"간의 효소계 발달 미숙","why":"21학번 복기 답입니다. 장 근육이 약해 팽창하기 쉽고 우전사위에서 통과가 빠릅니다.","options":["간의 기능이 불완전하여 효소계의 발달이 미숙하다.","태변은 녹갈색, 이행변은 녹색이다.","바로 세우거나 좌전사위 시 통과 속도가 빠르다.","장의 근육은 약하므로 장이 팽창하지 못한다.","폐확장이 일단 일어났다가 폐가 다시 수축되어 선천성 무기폐가 발생한다."],"key":[0],"ch":8},{"i":44,"name":"21학번 기말 11번","note":"첫 보기의 항목명 불확실","stem":"Apgar 가사 점수로 측정할 때 점수가 다른 하나를 고르시오.","rest":["· 100회 이상 호흡","· 호흡이 느리거나 불규칙하다.","· 비강 자극 시 얼굴을 찡그린다.","· 사지를 약간 굴곡한다.","· 동체는 홍색이고 손발은 청색이다."],"ans":"심박수 100회/분 이상에 해당하는 보기","why":"원복기의 ‘호흡’은 심박수 문맥으로 해석했습니다. 나머지 네 소견은 각 1점입니다.","options":[],"key":[],"ch":8},{"i":45,"name":"22학번 기말 25번","note":"복기 단서로 발문 재구성","stem":"강의자료에서 즉각적 소생술이 필요하다고 제시한 Apgar 점수 범위는?","rest":[],"ans":"0~3점","why":"합본 256쪽의 시험용 표현입니다. 기본 평가는 생후 1분과 5분입니다.","options":[],"key":[],"ch":8},{"i":46,"name":"22학번 기말 20번","note":"⑤ 질환명 미복원","stem":"발뒤꿈치 혈액검사로 판명이 가능하지 않은 것은?","rest":["① Galactosemia","② Maple syrup urine disease","③ Phenylketonuria","④ Congenital adrenal hyperplasia","⑤ 심장 관련 질환 〔복기 불확실〕"],"ans":"심장 관련 질환으로 복기된 보기","why":"나머지 네 항목은 강의의 혈액 선별검사 대상입니다. ⑤의 정확한 질환명은 미복원입니다.","options":[],"key":[],"ch":8},{"i":47,"name":"22학번 기말 27번","note":"발문 방향과 ① 일부, ③~⑤ 미복원","stem":"고위험 신생아에 관한 문제","rest":["① 출생 체중이 400 g에서 3,000 g으로 …","② 임신 주수가 23주에서 39주로 증가하면 신생아 사망률이 크게 감소한다."],"ans":"출생체중 400→3,000 g, 재태주령 23→39주","why":"각 구간에서 신생아 사망률이 크게 감소합니다. 발문 방향이 없어 선지 번호는 보류합니다.","options":[],"key":[],"ch":8},{"i":48,"name":"21학번 기말 9번","note":"선지 순서 미복원","stem":"미숙아가 불리한 점에 대해 옳은 것을 고르시오.","rest":[],"ans":"열 생산 부족으로 저체온에 취약","why":"조산아는 열을 만들기 어렵고 체중에 비해 체표면적이 넓습니다.","options":["열 생산이 부족해 쉽게 저체온증이 유발된다.","두개 내 출혈은 가장 흔한 합병증이다.","높은 빌리루빈 수치여야 황달이 나타난다."],"key":[0],"ch":8},{"i":49,"name":"21학번 기말 서답 9번","stem":"미숙아 신경학적 장애의 가장 중요한 원인은?","rest":[],"ans":"뇌실주위백질연화증 (PVL)","why":"‘가장 중요한 원인’은 21학번 복기의 표현입니다. 합본 286쪽에서 관련 내용을 확인할 수 있습니다.","options":[],"key":[],"ch":8}],root=host.attachShadow({mode:'open'}),$=s=>root.querySelector(s),key='ped-finals-2122-v1',fresh=()=>({a:'',b:'',c:'',d:'',order:D.map(x=>x.i),idx:0,marks:{},draft:{},retry:null,done:false})
let s=fresh(),volatile=false
try{Object.assign(s,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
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
</style><div class="wrap"><div class="row spread"><span class="tag">본2-2　 /　소아과학</span><small id="mem">이 기기에 자동 저장</small></div><h1>21·22학번 기말 범위 족보</h1>
<div class="group">${[['학번','전체 학번','21학번','22학번'],['시험','중간 + 기말','중간','기말'],['단원','전체 단원','3장 발달','4장 유전','5장 영양','6장 소아 양생','7장 치료법','8장 신생아'],['유형','전체 유형','객관식','직접 채점']].map(([l,...o],i)=>'<select aria-label="'+l+'" id="'+('abcd'[i])+'">'+o.map((t,j)=>'<option value="'+(j?t:'')+'">'+t+'</option>').join('')+'</select>').join('')}</div>
<div class="row" id="tools"><button id="mix">⇄ 무작위</button><button id="seq">순서대로</button><button id="wrong">오답만 풀기</button><button id="clear">↻ 기록 초기화</button></div>
<div class="row spread count" id="stats"></div><div class="track"><div id="bar"></div></div><nav id="nav" aria-label="문항 바로가기"></nav><section class="card" id="card"></section><div class="note foot">번호는 문항 모음 순서입니다. 원래 시험 번호는 문제 위에 표시됩니다. 복기에서 빠진 선지는 임의로 추가하지 않았습니다.</div></div>`
const base=()=>s.order.filter(i=>{let q=D[i];return q.name.includes(s.a)&&q.name.includes(s.b)&&(!s.c||s.c[0]==q.ch)&&(!s.d||(s.d==='객관식')===!!q.key.length)})
let list,q,dr
const get=i=>s.draft[i]||(s.draft[i]={txt:'',choices:[],show:false,order:shuffle(D[i].options.map((_,j)=>j))})
function draw(scroll=false){
save();$('#mem').textContent=volatile?'현재 탭에서만 저장':'이 기기에 자동 저장'
for(let k of 'abcd')$('#'+k).value=s[k]
list=s.retry||base();let n=list.length,yes=list.filter(i=>s.marks[i]===1).length,no=list.filter(i=>s.marks[i]===-1).length,total=yes+no
$('#wrong').textContent=s.retry?'전체로 돌아가기':'오답만 풀기 ('+no+')';$('#wrong').disabled=!s.retry&&!no
$('#stats').innerHTML='<span>'+(s.retry?'오답 복습　':'')+total+' / '+n+' 채점</span><span>정답 '+yes+'　오답 '+no+'　남음 '+(n-total)+'</span>'
$('#bar').style.width=(n?100*total/n:0)+'%'
$('#nav').innerHTML=list.map((i,j)=>'<button data-j="'+j+'" aria-current="'+(j===s.idx&&!s.done)+'" class="'+(s.marks[i]===1?'yes':s.marks[i]?'no':'')+'">'+(i+1)+'</button>').join('')
const cur=$('[aria-current=true]');if(cur)$('#nav').scrollLeft=cur.offsetLeft-$('#nav').offsetLeft-$('#nav').clientWidth/2
let c=$('#card');q=null
if(!n){c.innerHTML='<h2>조건에 맞는 문제가 없습니다.</h2><button data-do="all">전체 50문항 보기</button>';return}
if(s.done){c.innerHTML='<span class="tag">풀이 결과</span><div id="result">'+yes+' / '+n+'</div><p>정답 '+yes+'개 · 오답 '+no+'개 · 미채점 '+(n-total)+'개</p><div class="row">'+(no?'<button data-do="retry" class="primary">오답 '+no+'개 다시 풀기</button>':'')+'<button data-do="again">이 세트 다시 풀기</button><button data-do="back">문항 보기</button></div>';return}
q=D[list[s.idx]];dr=get(q.i);const m=s.marks[q.i],auto=q.key.length>0,multi=q.key.length>1
c.innerHTML=`<div class="row spread"><span class="tag">${q.name}</span><small>${s.idx+1} / ${n}　·　${multi?'복수 선택':auto?'단일 선택':'직접 채점'}</small></div>
${q.note?'<div class="note">'+q.note+'</div>':''}<h2>${q.stem}</h2>
${q.rest.length?'<div class="soft">'+q.rest.join('<br>')+'</div>':''}
${auto?dr.order.map((v,j)=>'<button class="choice '+(dr.show?q.key.includes(v)?'yes':dr.choices.includes(v)?'no':'':dr.choices.includes(v)?'sel':'')+'" data-v="'+v+'" aria-pressed="'+dr.choices.includes(v)+'" '+(dr.show?'disabled':'')+'><span>'+(j+1)+'</span>'+q.options[v]+(dr.show&&q.key.includes(v)?'　✓':'')+'</button>').join(''):'<textarea aria-label="내 답" placeholder="답을 적거나 머릿속으로 떠올려 보세요." '+(dr.show?'readonly':'')+'>'+esc(dr.txt)+'</textarea>'}
${dr.show?`<div class="answer" aria-live="polite"><b>${m===1?'정답입니다':m===-1?'오답입니다':'복기 답 · 확인 기준'}</b><strong>${q.ans}</strong><p>${q.why}</p>${auto?'':'<div class="row"><button data-do="bad" class="no">틀렸어요</button><button data-do="good" class="yes">맞았어요</button></div>'}</div>`:''}
<div class="row spread foot"><button data-do="prev" ${s.idx?'':'disabled'}>이전</button>${dr.show?'<button data-do="redo">다시 풀기</button>':'<button data-do="check" class="primary" '+(auto&&!dr.choices.length?'disabled':'')+'>'+(auto?'채점하기':'답 확인')+'</button>'}<button data-do="next" class="${m?'primary':''}">${s.idx===n-1?'결과 보기':m?'다음 →':'건너뛰기'}</button></div>`
if(scroll)requestAnimationFrame(()=>{let target=scroll==='answer'?$('.answer'):c;if(target)target.scrollIntoView({block:scroll==='answer'?'nearest':'start',behavior:'smooth'})})
save()
}
function go(j){s.idx=j;s.done=false;draw(true)}
function reset(i){delete s.marks[i];delete s.draft[i]}
function retry(){let ids=list.filter(i=>s.marks[i]===-1);if(!ids.length)return;s.retry=ids;ids.forEach(reset);go(0)}
for(let k of 'abcd')$('#'+k).onchange=e=>{s[k]=e.target.value;s.retry=null;s.done=false;s.idx=0;draw()}
$('#mix').onclick=()=>{if(s.retry)s.retry=shuffle(s.retry);else s.order=shuffle(s.order);go(0)}
$('#seq').onclick=()=>{if(s.retry)s.retry.sort((a,b)=>a-b);else s.order=D.map(x=>x.i);go(0)}
$('#wrong').onclick=()=>{if(s.retry){s.retry=null;go(0)}else retry()}
$('#clear').onclick=()=>{if(list.length&&confirm('현재 선택한 '+list.length+'문항의 풀이 기록을 초기화할까요?')){list.forEach(reset);go(0)}}
root.addEventListener('input',e=>{if(e.target.tagName==='TEXTAREA'){dr.txt=e.target.value;save()}})
root.addEventListener('click',e=>{
let b=e.target.closest('button');if(!b||b.disabled)return;let {j,v,do:act}=b.dataset
if(j!=null)return go(+j)
if(v!=null){v=+v;dr.choices=q.key.length===1?[v]:dr.choices.includes(v)?dr.choices.filter(x=>x!==v):[...dr.choices,v];draw();return}
if(!act)return
if(act==='all'){Object.assign(s,{a:'',b:'',c:'',d:'',retry:null});return go(0)}
if(act==='retry')return retry()
if(act==='again'){list.forEach(reset);return go(0)}
if(act==='back')return go(0)
if(act==='prev')return go(s.idx-1)
if(act==='redo'){reset(q.i);return go(s.idx)}
if(act==='next'){if(s.idx+1<list.length)return go(s.idx+1);s.done=true;draw();$('#card').scrollIntoView({block:'nearest'});return}
if(act==='check'){dr.show=true;if(q.key.length)s.marks[q.i]=q.key.length===dr.choices.length&&q.key.every(v=>dr.choices.includes(v))?1:-1}
if(act==='bad'||act==='good')s.marks[q.i]=act==='good'?1:-1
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

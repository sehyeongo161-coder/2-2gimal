import { PEDIATRICS_META, PEDIATRICS_TOPICS } from './pediatrics-final-data.js?v=20261217-3';

const root = document.querySelector('#pediatrics-area');
if (root) {
  const esc = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const nl2br = s => esc(s).replace(/\n/g, '<br>');
  const norm = s => String(s ?? '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');

  const TAG_META = {
    all: { label: '전체' },
    core: { label: '핵심 기말' },
    supplement: { label: '보충 (18~20)' },
    check: { label: '진도 확인' }
  };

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
#pediatrics-area .ped-legend{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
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
<div class="summary-card">
  <div class="summary-title">
    <strong>${esc(PEDIATRICS_META.title)}</strong>
    <div class="summary-metrics" id="ped-metrics"></div>
  </div>
  <div class="ped-legend" aria-label="색상 규칙 안내">
    ${PEDIATRICS_META.legend.map(l => `<span class="ped-legend-chip is-${l.key}"><span class="ped-legend-dot" aria-hidden="true"></span>${esc(l.label)}: ${esc(l.desc)}</span>`).join('')}
  </div>
</div>
<div class="ped-toolbar">
  <div class="ped-toolbar-row">
    <div class="ped-segmented" role="group" aria-label="범위 구분 필터" id="ped-tag-filter"></div>
    <select id="ped-chapter-filter" class="ped-chapter" aria-label="장별 필터">
      <option value="all">전체 장</option>
      ${chapters.map(ch => `<option value="${esc(ch)}">${esc(ch)}</option>`).join('')}
    </select>
    <label class="checkbox"><input type="checkbox" id="ped-exclude-supp">보충 숨기기</label>
    <label class="checkbox"><input type="checkbox" id="ped-exclude-check">진도 확인 숨기기</label>
  </div>
  <div class="ped-toolbar-row">
    <div class="ped-search-wrap">
      <input id="ped-search" class="ped-search" type="search" placeholder="질환명·비타민·월령·기출·표 내용 검색" aria-label="소아과 암기표 검색">
      <button type="button" id="ped-clear-search" class="ped-clear" hidden>초기화</button>
    </div>
    <button type="button" id="ped-hide-answers" class="ped-toggle is-red" aria-pressed="false">정답 가리기</button>
    <button type="button" id="ped-hide-cells" class="ped-toggle is-orange" aria-pressed="false">강의 내용 가리기</button>
    <button type="button" id="ped-hide-col0" class="ped-toggle" aria-pressed="false">첫 열(연령·항목) 가리기</button>
  </div>
  <nav id="ped-number-strip" class="bj-number-strip ped-strip" aria-label="소아과 암기표 주제 번호 바로가기"></nav>
</div>
<div id="ped-cards" class="ped-cards"></div>
<dialog class="ped-zoom" aria-label="소아과 참고 그림 확대">
  <div class="ped-zoom-bar">
    <button type="button" class="ped-zoom-out">축소</button>
    <button type="button" class="ped-zoom-in">확대</button>
    <button type="button" class="ped-zoom-close primary">닫기</button>
  </div>
  <img alt="소아과 참고 그림 확대">
</dialog>`;

  const $ = s => root.querySelector(s);
  const metricsEl = $('#ped-metrics');
  const tagFilterEl = $('#ped-tag-filter');
  const chapterSel = $('#ped-chapter-filter');
  const searchInput = $('#ped-search');
  const clearSearchBtn = $('#ped-clear-search');
  const hideAnswersBtn = $('#ped-hide-answers');
  const hideCellsBtn = $('#ped-hide-cells');
  const hideCol0Btn = $('#ped-hide-col0');
  const excludeSuppCb = $('#ped-exclude-supp');
  const excludeCheckCb = $('#ped-exclude-check');
  const stripEl = $('#ped-number-strip');
  const cardsEl = $('#ped-cards');
  const dlg = $('dialog.ped-zoom');
  const dlgImg = $('dialog.ped-zoom img');

  let activeTag = 'all';
  let activeChapter = 'all';
  let searchQuery = '';
  let hideAnswers = false;
  let hideCells = false;
  let hideCol0 = false;
  let excludeSupp = false;
  let excludeCheck = false;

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

  function renderTagButtons() {
    const counts = {
      all: indexedTopics.length,
      core: indexedTopics.filter(t => t.tag === 'core').length,
      supplement: indexedTopics.filter(t => t.tag === 'supplement').length,
      check: indexedTopics.filter(t => t.tag === 'check').length
    };
    tagFilterEl.innerHTML = Object.entries(TAG_META).map(([key, meta]) => {
      const disabled = key !== 'all' && counts[key] === 0;
      return `<button type="button" data-ped-tag="${key}" aria-pressed="${activeTag === key}"${disabled ? ' disabled' : ''}>${esc(meta.label)} (${counts[key]})</button>`;
    }).join('');
    tagFilterEl.querySelectorAll('button').forEach(btn => {
      btn.onclick = () => {
        activeTag = btn.dataset.pedTag;
        renderTagButtons();
        renderCards();
      };
    });
  }

  function filteredTopics() {
    const q = norm(searchQuery);
    return indexedTopics.filter(t => {
      if (activeTag !== 'all' && t.tag !== activeTag) return false;
      if (excludeSupp && t.tag === 'supplement') return false;
      if (excludeCheck && t.tag === 'check') return false;
      if (activeChapter !== 'all' && t.chapter !== activeChapter) return false;
      if (q && !t._search.includes(q)) return false;
      return true;
    });
  }

  function renderTable(tb) {
    const isTextbook = tb.style === 'textbook';
    const colCount = (tb.headers || []).length;
    const widthCls = colCount >= 5 ? ' is-xwide' : colCount === 4 ? ' is-wide' : '';
    const cls = (isTextbook ? 'ped-table is-textbook' : 'ped-table is-lecture') + widthCls;
    const thead = `<thead><tr>${tb.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>`;
    const tbody = tb.rows.map(row => {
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
        return `<td${tdClass ? ` class="${tdClass}"` : ''}${attrs}>${nl2br(cell)}</td>`;
      }).join('');
      return `<tr>${tds}</tr>`;
    }).join('');
    return `
<div class="ped-table-block">
  ${tb.caption ? `<p class="ped-table-cap">${esc(tb.caption)}</p>` : ''}
  <div class="ped-scroll"><table class="${cls}">${thead}<tbody>${tbody}</tbody></table></div>
</div>`;
  }

  function renderTopicCard(t) {
    const tagBadge = t.tag === 'supplement'
      ? '<span class="ped-badge is-supp">보충 · 18~20학번</span>'
      : t.tag === 'check'
        ? '<span class="ped-badge is-check">진도 확인 필요</span>'
        : '<span class="ped-badge">핵심 기말</span>';

    const cardExtraCls = t.tag === 'supplement' ? ' is-supp' : t.tag === 'check' ? ' is-check' : '';
    const figuresBefore = ['04', '20', '22', '33', '34'].includes(t.num) ? (t.figures || []) : [];
    const figuresAfter = ['04', '20', '22', '33', '34'].includes(t.num) ? [] : (t.figures || []);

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
<article id="ped-topic-${esc(t.num)}" class="content-card ped-card${cardExtraCls}">
  <header class="ped-card-head">
    <div>
      <div class="ped-title-wrap">
        <span class="ped-num">${esc(t.num)}</span>
        <h2>${esc(t.title)}</h2>
      </div>
      <p class="ped-meta">${esc(t.pastRefs)} / ${esc(t.chapterDetail)}</p>
    </div>
    <div class="ped-badges">${tagBadge}<span class="ped-badge">${esc(t.chapter)}</span></div>
  </header>
  ${renderFigures(figuresBefore)}
  ${(t.tables || []).map(renderTable).join('')}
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
  excludeSuppCb.onchange = () => {
    excludeSupp = excludeSuppCb.checked;
    if (excludeSupp && activeTag === 'supplement') {
      activeTag = 'all';
      renderTagButtons();
    }
    renderCards();
  };
  excludeCheckCb.onchange = () => {
    excludeCheck = excludeCheckCb.checked;
    if (excludeCheck && activeTag === 'check') {
      activeTag = 'all';
      renderTagButtons();
    }
    renderCards();
  };

  renderTagButtons();
  renderCards();
}

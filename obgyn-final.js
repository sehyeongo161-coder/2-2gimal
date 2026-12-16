import { CHAPTERS, FIGURES, PAST_QUESTIONS, SUBJECTIVE_QUESTIONS } from './obgyn-final-data.js?v=20261216-1';

const root = document.querySelector('#obgyn-area');
if (root) {
  const SOURCE_META = [
    { key: 'recent', label: '18~22학번' },
    { key: 'classic', label: '~17 고전 족보' }
  ];
  const CIRCLED = ['①', '②', '③', '④', '⑤'];
  const UNIT_GROUPS = [
    { unit: '제2단원 여성의 일생에 따른 임상의 기초', ids: [0, 1, 2] },
    { unit: '제3단원 산과학의 기초 이론', ids: [3, 4, 5] }
  ];

  const shuffle = arr => {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  };

  const esc = s => String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  root.innerHTML = `
<style>
#obgyn-area{min-width:0;overflow-wrap:anywhere}
#obgyn-area .ob-tabs{margin-top:0;margin-bottom:18px}
#obgyn-area .ob-tabs button{font-weight:750}
#obgyn-area details{margin:15px 0 0;border-top:1px solid var(--border);padding-top:13px;font-size:14px}
#obgyn-area summary{cursor:pointer;font-weight:700;color:var(--navy)}
#obgyn-area .yg{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr));gap:3px 12px;margin-top:6px}
#obgyn-area label{display:flex;align-items:center;gap:6px;min-height:34px;cursor:pointer}
#obgyn-area input[type="checkbox"]{accent-color:var(--navy);width:17px;height:17px;flex-shrink:0}
#obgyn-area h4{margin:12px 0 2px;color:var(--muted);font-size:13px}
#obgyn-area .ob-note{display:block;color:var(--muted);font-size:13px;line-height:1.6;margin:10px 0 0}
#obgyn-area .content-card{scroll-margin-top:80px}
#obgyn-area .ob-head-meta{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-bottom:10px}
#obgyn-area .ob-pill{display:inline-flex;align-items:center;padding:3px 9px;border-radius:7px;font-size:12px;font-weight:750;background:#eaf2fb;color:#244d83}
#obgyn-area .ob-pill.is-classic{background:#f5effb;color:#623d8b}
#obgyn-area .ob-pill.is-merged{background:#eaf6f0;color:#1e6b48}
#obgyn-area .ob-pill.is-kind{background:#f2f5f8;color:#556780}
#obgyn-area .ob-chapter{font-size:12px;color:var(--muted);font-weight:650}
#obgyn-area .ob-cohort{font-size:14px;font-weight:780;color:var(--navy)}
#obgyn-area h2{font-size:clamp(18px,2vw,21px);line-height:1.6;margin:6px 0 16px;white-space:pre-line;word-break:keep-all}
#obgyn-area .ob-fig{margin:0 0 16px;text-align:center}
#obgyn-area .ob-fig button{display:inline-block;max-width:100%;padding:8px;cursor:zoom-in;border:1px solid #dbe4f0;border-radius:12px;background:#fff}
#obgyn-area .ob-fig img{display:block;max-width:100%;max-height:360px;object-fit:contain;margin:0 auto;border-radius:6px;background:#fff}
#obgyn-area .ob-fig small{display:block;margin-top:6px;font-size:12px;color:var(--muted)}
#obgyn-area .ob-choices{display:grid;gap:8px;margin-bottom:14px}
#obgyn-area .ob-choices.is-ox{grid-template-columns:repeat(2,minmax(0,1fr));max-width:340px}
#obgyn-area .ob-choice{display:flex;gap:10px;width:100%;text-align:left;line-height:1.55;align-items:baseline;white-space:normal;padding:11px 14px}
#obgyn-area .ob-choices.is-ox .ob-choice{justify-content:center;font-size:18px;font-weight:800;padding:12px}
#obgyn-area .ob-choice:disabled{opacity:1;cursor:default}
#obgyn-area .ob-choice.ob-selected{background:#eaf2fb;border-color:#6493c8;box-shadow:inset 0 0 0 1px #6493c8}
#obgyn-area .ob-choice.ob-good{color:#176b43;border-color:#8cc8a2;background:#e6f5ec}
#obgyn-area .ob-choice.ob-bad{color:#a43932;border-color:#e4a7a0;background:#fff0ee}
#obgyn-area .ob-ref-list{margin:0 0 14px;padding:12px 15px;border:1px solid #e2e9f2;border-radius:11px;background:#f8fafd;font-size:14px;line-height:1.7}
#obgyn-area .ob-ref-list div{padding:3px 0}
#obgyn-area textarea{width:100%;font:inherit;font-size:16px;line-height:1.65;border:1px solid #cbd9e9;border-radius:10px;padding:12px;resize:vertical;background:#fff;color:#202e42}
#obgyn-area textarea[readonly]{background:#f7f9fc;color:#475870}
#obgyn-area .answer-feedback{line-height:1.75;scroll-margin-top:85px}
#obgyn-area .ob-ans-block{white-space:pre-line;font-size:15px;font-weight:650;color:#1e3552;margin:6px 0 0}
#obgyn-area .ob-section{margin-top:13px;padding-top:11px;border-top:1px solid #e3eaf2;font-size:14px;line-height:1.75;white-space:pre-line}
#obgyn-area .ob-section strong{display:block;font-size:13px;margin-bottom:4px}
#obgyn-area .ob-section.is-correction strong{color:#24599b}
#obgyn-area .ob-section.is-note strong{color:#2f629a}
#obgyn-area .ob-section.is-summary strong{color:#a85a1c}
#obgyn-area .ob-section.is-summary{color:#5e4630}
#obgyn-area .ob-corr-list{margin:4px 0 0;padding:0;list-style:none;display:grid;gap:5px}
#obgyn-area .ob-corr-list li{padding:5px 9px;border-radius:8px;background:#f1f6fd;color:#244162}
#obgyn-area .ob-corr-list li.is-right-line{background:#eaf6ee;color:#1c5f3c;font-weight:650}
#obgyn-area .ok{color:#176b43}
#obgyn-area .bad{color:#ad352e}
#obgyn-area .ob-yes[aria-pressed="true"]{background:#e6f5ec;border-color:#8cc8a2;font-weight:750}
#obgyn-area .ob-no[aria-pressed="true"]{background:#fff0ee;border-color:#e4a7a0;font-weight:750}
#obgyn-area .answer-actions{scroll-margin-bottom:28px}
#obgyn-area .answer-actions button{flex:1 0 auto}
#obgyn-area .ob-zoom{max-width:96vw;width:min(96vw,960px);max-height:95dvh;border:0;border-radius:14px;padding:12px;overscroll-behavior:contain}
#obgyn-area .ob-zoom::backdrop{background:#101722cc}
#obgyn-area .ob-zoom-bar{position:sticky;left:0;top:0;background:#fff;display:flex;justify-content:flex-end;gap:6px;padding:4px 0 10px}
#obgyn-area .ob-zoom-bar button{min-height:34px;padding:5px 12px;font-size:13px}
#obgyn-area .ob-zoom img{display:block;max-width:none;width:100%;margin:0 auto;border-radius:6px;background:#fff}
</style>
<div class="controls ob-tabs" role="tablist" aria-label="부인과학 학습 모드"></div>
`;

  const tabBar = root.querySelector('.ob-tabs');
  const panels = [];

  function hasSource(item, key) {
    if (Array.isArray(item.sources)) return item.sources.includes(key);
    return item.source === key;
  }

  function sourceBadge(item) {
    if (Array.isArray(item.sources)) {
      if (item.sources.includes('recent') && item.sources.includes('classic')) {
        return { text: '18~22 · 고전 통합', cls: 'is-merged' };
      }
      return item.sources.includes('classic')
        ? { text: '~17 고전 족보', cls: 'is-classic' }
        : { text: '18~22학번', cls: '' };
    }
    return item.source === 'classic'
      ? { text: '~17 고전 족보', cls: 'is-classic' }
      : { text: '18~22학번', cls: '' };
  }

  function buildTab(mode, title, itemsAll, subtitle) {
    const isPast = mode === 'past';
    const host = document.createElement('div');
    host.className = 'ob-panel';
    host.hidden = !isPast;

    const tabBtn = document.createElement('button');
    tabBtn.type = 'button';
    tabBtn.setAttribute('role', 'tab');
    tabBtn.setAttribute('aria-pressed', String(isPast));
    tabBtn.setAttribute('aria-selected', String(isPast));
    if (isPast) tabBtn.classList.add('primary');
    tabBtn.textContent = `${title} (${itemsAll.length})`;
    tabBar.append(tabBtn);
    root.append(host);

    const srcChecksHtml = SOURCE_META.map(s => {
      const cnt = itemsAll.filter(q => hasSource(q, s.key)).length;
      return `<label><input type="checkbox" checked class="ob-src" value="${s.key}">${s.label} · ${cnt}문항</label>`;
    }).join('');

    const chGroupsHtml = UNIT_GROUPS.map(g => {
      const boxes = g.ids.map(cid => {
        const ch = CHAPTERS[cid];
        const cnt = itemsAll.filter(q => q.ch === cid).length;
        return `<label><input type="checkbox" checked class="ob-ch" value="${cid}">${ch.title} · ${cnt}문항</label>`;
      }).join('');
      return `<h4>${g.unit}</h4><div class="yg">${boxes}</div>`;
    }).join('');

    host.innerHTML = `
<div class="summary-card">
  <div class="summary-title">
    <strong>부인과학 · ${title}</strong>
    <div class="summary-metrics"></div>
  </div>
  <div class="track"><div class="track-fill"></div></div>
  <details>
    <summary></summary>
    <h4>족보 구분</h4>
    <div class="yg">${srcChecksHtml}</div>
    <label style="margin-top:8px"><input type="checkbox" checked class="ob-ch-all">전체 단원·장 선택</label>
    ${chGroupsHtml}
  </details>
  <small class="ob-note">${subtitle}</small>
</div>
<div class="controls">
  <select class="ob-order" aria-label="출제 순서">
    <option value="ordered">순서대로</option>
    <option value="random">무작위</option>
  </select>
  <button type="button" class="summary-action ob-reset">↻ 새로고침</button>
  <button type="button" class="summary-action ob-mix">⇄ 셔플</button>
  <button type="button" class="ob-retry">틀린 문제만 다시 풀기</button>
</div>
<section class="content-card" tabindex="-1"></section>
<dialog class="ob-zoom" aria-label="문제 그림 확대">
  <div class="ob-zoom-bar">
    <button type="button" class="ob-zoom-out">축소</button>
    <button type="button" class="ob-zoom-in">확대</button>
    <button type="button" class="ob-zoom-close primary">닫기</button>
  </div>
  <img alt="문제 그림 확대">
</dialog>`;

    const $ = s => host.querySelector(s);
    const $$ = s => [...host.querySelectorAll(s)];

    const srcBoxes = $$('.ob-src');
    const chBoxes = $$('.ob-ch');
    const chMaster = $('.ob-ch-all');
    const orderSel = $('.ob-order');
    const card = $('section.content-card');
    const dlg = $('dialog.ob-zoom');
    const dlgImg = $('dialog.ob-zoom img');

    $('.ob-zoom-out').onclick = () => {
      const cur = parseInt(dlgImg.style.width || '100', 10);
      dlgImg.style.width = Math.max(100, cur - 50) + '%';
    };
    $('.ob-zoom-in').onclick = () => {
      const cur = parseInt(dlgImg.style.width || '100', 10);
      dlgImg.style.width = Math.min(400, cur + 50) + '%';
    };
    $('.ob-zoom-close').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

    let list = [];
    let pos = 0;
    let round = 1;
    let retry = false;

    const wrongItems = () => list.filter(r => r.pass === false);

    function filteredPool() {
      const activeSrc = new Set(srcBoxes.filter(b => b.checked).map(b => b.value));
      const activeCh = new Set(chBoxes.filter(b => b.checked).map(b => Number(b.value)));
      return itemsAll.filter(q => {
        const chOk = activeCh.has(q.ch);
        if (!chOk) return false;
        return [...activeSrc].some(s => hasSource(q, s));
      });
    }

    function updateFilterSummary(poolLen) {
      const sc = srcBoxes.filter(b => b.checked).length;
      const cc = chBoxes.filter(b => b.checked).length;
      chMaster.checked = cc === chBoxes.length;
      chMaster.indeterminate = cc > 0 && cc < chBoxes.length;
      $('summary').textContent = `범위 선택 · 족보 ${sc}/${srcBoxes.length} · 단원·장 ${cc}/${chBoxes.length} (${poolLen}문항)`;
    }

    function makeRecord(q) {
      return { q, pick: null, text: '', shown: false, pass: null };
    }

    function start(items = filteredPool(), isRetry = false, focus = true) {
      retry = isRetry;
      pos = 0;
      const arranged = orderSel.value === 'random' ? shuffle(items) : items.slice();
      list = arranged.map(makeRecord);
      render(focus);
    }

    function reset(focus = false) {
      const pool = filteredPool();
      updateFilterSummary(pool.length);
      round = 1;
      start(pool, false, focus);
    }

    srcBoxes.forEach(b => { b.onchange = () => reset(false); });
    chBoxes.forEach(b => { b.onchange = () => reset(false); });
    chMaster.onchange = () => {
      chBoxes.forEach(b => { b.checked = chMaster.checked; });
      reset(false);
    };
    orderSel.onchange = () => {
      if (orderSel.value === 'random') {
        list = shuffle(list);
      } else {
        list.sort((a, b) => itemsAll.indexOf(a.q) - itemsAll.indexOf(b.q));
      }
      pos = 0;
      render(false);
    };
    $('.ob-reset').onclick = () => reset(true);
    $('.ob-mix').onclick = () => {
      orderSel.value = 'random';
      orderSel.onchange();
      card.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    $('.ob-retry').onclick = () => {
      const missed = wrongItems().map(r => r.q);
      if (missed.length) start(missed, true, true);
    };

    function progress() {
      const done = list.filter(r => r.pass != null).length;
      const wrongCount = wrongItems().length;
      $('.summary-metrics').textContent = `${round}세트${retry ? ' · 오답 복습' : ''}　완료 ${done} / ${list.length}　오답 ${wrongCount}`;
      $('.track-fill').style.width = (done / (list.length || 1) * 100) + '%';
      $('.ob-retry').disabled = !wrongCount;

      const nav = card.querySelector('.bj-number-strip');
      if (!nav || !list.length) return;
      nav.innerHTML = list.map((r, i) => {
        const cls = 'bj-number'
          + (i === pos ? ' is-current' : '')
          + (r.pass == null ? '' : r.pass ? ' is-correct' : ' is-wrong');
        const label = `${i + 1}번 · ${r.q.cohort}`;
        return `<button type="button" class="${cls}" title="${esc(label)}" aria-label="${esc(label)}"${i === pos ? ' aria-current="step"' : ''}>${i + 1}</button>`;
      }).join('');
      nav.querySelectorAll('button').forEach((btn, i) => {
        btn.onclick = () => { pos = i; render(true); };
      });
      const active = nav.querySelector('.is-current');
      if (active && nav.clientWidth) {
        nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
      }
      const nextBtn = card.querySelector('.ob-next');
      if (nextBtn && done === list.length && pos === list.length - 1) {
        nextBtn.textContent = wrongCount ? '오답 다시 풀기' : '새 세트 시작';
      }
    }

    function next() {
      const r = list[pos];
      if (r?.shown && r.pass == null) return;
      if (pos + 1 < list.length) {
        pos++;
        render(true);
        return;
      }
      const pending = list.findIndex(item => item.pass == null);
      if (pending >= 0) {
        pos = pending;
        render(true);
        return;
      }
      const missed = wrongItems().map(item => item.q);
      if (missed.length) {
        start(missed, true, true);
      } else {
        round++;
        start(filteredPool(), false, true);
      }
    }

    function render(focus = true) {
      if (!list.length) {
        card.innerHTML = '<div class="empty"><h3>선택한 범위에 해당하는 문항이 없습니다.</h3><p>위 필터에서 족보 구분과 교과서 단원·장을 하나 이상 선택해 주세요.</p></div>';
        progress();
        return;
      }

      const r = list[pos];
      const q = r.q;
      const shown = r.shown;
      const ch = CHAPTERS[q.ch];
      const badge = sourceBadge(q);
      const hasInteractiveChoices = isPast && Array.isArray(q.options) && Array.isArray(q.correct);
      const isOx = hasInteractiveChoices && q.kind === 'OX';
      const figInfo = q.fig ? FIGURES[q.fig] : null;

      let choicesHtml = '';
      if (hasInteractiveChoices) {
        choicesHtml = `<div class="ob-choices${isOx ? ' is-ox' : ''}">` + q.options.map((opt, idx) => {
          const picked = r.pick === idx;
          let cls = 'ob-choice';
          if (shown) {
            if (q.correct.includes(idx)) cls += ' ob-good';
            else if (picked) cls += ' ob-bad';
          } else if (picked) {
            cls += ' ob-selected';
          }
          const prefix = isOx ? '' : `<b>${CIRCLED[idx] || (idx + 1) + '.'}</b>`;
          return `<button type="button" class="${cls}" data-idx="${idx}" aria-pressed="${picked}"${shown ? ' disabled' : ''}>${prefix}<span>${esc(opt)}</span></button>`;
        }).join('') + '</div>';
      } else if (isPast && Array.isArray(q.refOptions)) {
        choicesHtml = '<div class="ob-ref-list">' + q.refOptions.map((opt, idx) =>
          `<div><b>${CIRCLED[idx] || (idx + 1) + '.'}</b> ${esc(opt)}</div>`
        ).join('') + '</div>';
      }

      const figHtml = figInfo ? `
        <div class="ob-fig">
          <button type="button" class="ob-fig-btn" title="그림 크게 보기">
            <img src="${figInfo.src}" alt="${esc(figInfo.alt)}">
          </button>
          <small>${esc(figInfo.caption)}</small>
        </div>` : '';

      const taRows = hasInteractiveChoices ? 2 : 5;
      const taPlaceholder = hasInteractiveChoices
        ? '답안 근거나 오답 교정 내용을 직접 적어 볼 수 있습니다. (선택 · Ctrl/⌘+Enter로 답안 공개)'
        : '답안을 직접 작성한 뒤 답안 공개를 눌러 자가채점하세요. (Enter 줄바꿈 · Ctrl/⌘+Enter로 답안 공개)';

      card.innerHTML = `
        <nav class="bj-number-strip" aria-label="문항 번호 바로가기"></nav>
        <div class="question-head">
          <span class="ob-cohort">${esc(q.cohort)}</span>
          <span class="question-count">${pos + 1} / ${list.length}</span>
        </div>
        <div class="ob-head-meta">
          <span class="ob-pill ${badge.cls}">${esc(badge.text)}</span>
          <span class="ob-pill is-kind">${esc(isPast ? q.kind : q.origin)}</span>
          <span class="ob-chapter">${esc(ch.shortUnit)} · ${esc(ch.title)}</span>
        </div>
        <h2>${esc(q.q)}</h2>
        ${figHtml}
        ${choicesHtml}
        <textarea rows="${taRows}" aria-label="내 답안 입력" placeholder="${taPlaceholder}"${shown ? ' readonly' : ''}></textarea>
        <div class="answer-feedback" tabindex="-1" aria-live="polite" hidden></div>
        <div class="answer-actions">
          <button type="button" class="ob-prev"${pos ? '' : ' disabled'}>이전 문제</button>
          ${shown
            ? '<button type="button" class="ok ob-yes">맞았어요</button><button type="button" class="bad ob-no">틀렸어요</button><button type="button" class="ob-redo">다시 풀기</button>'
            : '<button type="button" class="primary ob-reveal">답안 공개</button>'}
          <button type="button" class="ob-next${shown ? ' primary' : ''}">다음 문제</button>
        </div>`;

      const textarea = card.querySelector('textarea');
      textarea.value = r.text;
      const autoResize = () => {
        textarea.style.height = 'auto';
        textarea.style.height = Math.max(textarea.scrollHeight + 3, hasInteractiveChoices ? 68 : 126) + 'px';
      };
      textarea.oninput = () => {
        r.text = textarea.value;
        autoResize();
      };
      if (textarea.value) autoResize();

      if (!shown) {
        textarea.onkeydown = e => {
          if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && !e.isComposing) {
            e.preventDefault();
            reveal();
          }
        };
      }

      const figBtn = card.querySelector('.ob-fig-btn');
      if (figBtn && figInfo) {
        figBtn.onclick = () => {
          dlgImg.src = figInfo.src;
          dlgImg.alt = figInfo.alt;
          dlgImg.style.width = '100%';
          dlg.showModal();
          dlg.scrollTo(0, 0);
        };
      }

      if (hasInteractiveChoices && !shown) {
        card.querySelectorAll('.ob-choice').forEach(btn => {
          btn.onclick = () => {
            const idx = Number(btn.dataset.idx);
            r.pick = r.pick === idx ? null : idx;
            card.querySelectorAll('.ob-choice').forEach(b => {
              const on = Number(b.dataset.idx) === r.pick;
              b.classList.toggle('ob-selected', on);
              b.setAttribute('aria-pressed', String(on));
            });
          };
        });
      }

      card.querySelector('.ob-prev').onclick = () => { pos--; render(true); };
      const nextBtn = card.querySelector('.ob-next');
      nextBtn.onclick = next;

      function reveal() {
        if (r.shown) return;
        r.shown = true;
        if (hasInteractiveChoices && r.pick != null) {
          r.pass = q.correct.includes(r.pick);
        }
        render(false);
        const fb = card.querySelector('.answer-feedback');
        fb.focus({ preventScroll: true });
        fb.scrollIntoView({ block: 'start', behavior: 'instant' });
      }

      function mark(pass, moveFocus = true) {
        r.pass = pass;
        const yesBtn = card.querySelector('.ob-yes');
        const noBtn = card.querySelector('.ob-no');
        if (yesBtn) yesBtn.setAttribute('aria-pressed', String(pass === true));
        if (noBtn) noBtn.setAttribute('aria-pressed', String(pass === false));
        nextBtn.disabled = pass == null;
        progress();
        if (moveFocus && pass != null) {
          nextBtn.focus({ preventScroll: true });
          nextBtn.scrollIntoView({ block: 'nearest', behavior: 'instant' });
        }
      }

      if (shown) {
        const fb = card.querySelector('.answer-feedback');
        fb.hidden = false;
        let heading = isPast ? '정답 및 해설' : '모범답안';
        let headCls = '';
        if (hasInteractiveChoices && r.pick != null) {
          const ok = q.correct.includes(r.pick);
          heading = ok ? '선택 결과: 정답 · 자가채점 확인' : '선택 결과: 오답 · 자가채점 확인';
          headCls = ok ? 'ok' : 'bad';
        }
        let html = `<h3 class="${headCls}">${esc(heading)}</h3>`;
        html += `<div class="ob-ans-block">${esc(q.answer)}</div>`;

        if (Array.isArray(q.corrections) && q.corrections.length) {
          html += `<div class="ob-section is-correction"><strong>선지별 오답 교정</strong><ul class="ob-corr-list">` +
            q.corrections.map(line => {
              const isRight = line.includes('[정답]');
              return `<li class="${isRight ? 'is-right-line' : ''}">${esc(line)}</li>`;
            }).join('') +
            '</ul></div>';
        }
        if (q.note) {
          html += `<div class="ob-section is-note"><strong>보충·교정 메모</strong>${esc(q.note)}</div>`;
        }
        if (q.summary) {
          html += `<div class="ob-section is-summary"><strong>써머리 해설</strong>${esc(q.summary)}</div>`;
        }
        fb.innerHTML = html;

        card.querySelector('.ob-yes').onclick = () => mark(true, true);
        card.querySelector('.ob-no').onclick = () => mark(false, true);
        card.querySelector('.ob-redo').onclick = () => {
          r.pick = null;
          r.text = '';
          r.shown = false;
          r.pass = null;
          render(true);
        };
        mark(r.pass, false);
      } else {
        card.querySelector('.ob-reveal').onclick = reveal;
        nextBtn.disabled = false;
        progress();
      }

      if (focus) {
        (shown || hasInteractiveChoices ? card : textarea).focus({ preventScroll: true });
        card.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
    }

    const panel = {
      host,
      tabBtn,
      ready: false,
      activate() {
        panels.forEach(p => {
          const on = p === panel;
          p.host.hidden = !on;
          p.tabBtn.classList.toggle('primary', on);
          p.tabBtn.setAttribute('aria-pressed', String(on));
          p.tabBtn.setAttribute('aria-selected', String(on));
        });
        if (!panel.ready) {
          panel.ready = true;
          reset(false);
        } else {
          progress();
        }
      },
      recenterStrip() {
        const nav = card.querySelector('.bj-number-strip');
        const active = nav?.querySelector('.is-current');
        if (active && nav.clientWidth) {
          nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
        }
      }
    };

    tabBtn.onclick = () => panel.activate();
    panels.push(panel);
  }

  buildTab(
    'past',
    '기존 족보',
    PAST_QUESTIONS,
    '객관식·OX·단답형·서술형·그림 원형을 유지했습니다. 직접 답을 선택하거나 작성한 뒤 「답안 공개」를 눌러 해설·오답 교정을 확인하고 맞음/틀림으로 자가채점하세요.'
  );
  buildTab(
    'subjective',
    '주관식화',
    SUBJECTIVE_QUESTIONS,
    '기존 주관식·그림·수치 빈칸과 함께 객관식의 정답 및 오답 교정 선지, OX 핵심 개념을 모두 독립된 주관식 문항으로 변환·통합했습니다.'
  );

  panels[0].activate();

  new ResizeObserver(() => {
    const visible = panels.find(p => !p.host.hidden);
    visible?.recenterStrip();
  }).observe(root);
}

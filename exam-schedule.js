// 본과 2-2 기말고사 시험 일정 표시 및 남은 시험 / 종료 시험 상태 관리

const EXAM_SCHEDULE = {
  sanghan:    { label: '12/8(화) 09:30',  start: '2026-12-08T09:30:00+09:00', end: '2026-12-08T10:10:00+09:00' },
  heechim:    { label: '12/8(화) 14:10',  start: '2026-12-08T14:10:00+09:00', end: '2026-12-08T15:40:00+09:00' },
  kimchim:    { label: '12/8(화) 14:10',  start: '2026-12-08T14:10:00+09:00', end: '2026-12-08T15:40:00+09:00' },
  neuro:      { label: '12/10(목) 09:10', start: '2026-12-10T09:10:00+09:00', end: '2026-12-10T10:10:00+09:00' },
  wenbing:    { label: '12/11(금) 10:10', start: '2026-12-11T10:10:00+09:00', end: '2026-12-11T10:50:00+09:00' },
  choichim:   { label: '12/11(금) 14:10', start: '2026-12-11T14:10:00+09:00', end: '2026-12-11T15:10:00+09:00' },
  yangjin:    { label: '12/14(월) 16:10', start: '2026-12-14T16:10:00+09:00', end: '2026-12-14T17:10:00+09:00' },
  hanjin:     { label: '12/15(화) 11:10', start: '2026-12-15T11:10:00+09:00', end: '2026-12-15T12:10:00+09:00' },
  bangjae:    { label: '12/16(수) 11:10', start: '2026-12-16T11:10:00+09:00', end: '2026-12-16T12:40:00+09:00' },
  obgyn:      { label: '12/17(목) 11:10', start: '2026-12-17T11:10:00+09:00', end: '2026-12-17T12:10:00+09:00' },
  pediatrics: { label: '12/18(금) 11:10', start: '2026-12-18T11:10:00+09:00', end: '2026-12-18T12:10:00+09:00' }
};

function kstDayNumber(date) {
  const kstMs = date.getTime() + 9 * 60 * 60 * 1000;
  return Math.floor(kstMs / (24 * 60 * 60 * 1000));
}

function getExamStatus(info, now = new Date()) {
  const start = new Date(info.start);
  const end = new Date(info.end);
  if (now > end) return { state: 'done', badge: '종료' };
  if (now >= start && now <= end) return { state: 'live', badge: '시험 중' };
  const diffDays = kstDayNumber(start) - kstDayNumber(now);
  if (diffDays <= 0) return { state: 'upcoming', badge: 'D-DAY' };
  return { state: 'upcoming', badge: `D-${diffDays}` };
}

function initExamSchedule() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;

  const buttons = [...sidebar.querySelectorAll('.subject-button[data-subject]')];
  if (!buttons.length) return;

  // 각 과목 버튼의 원본 제목과 설명을 1회 추출해 구조화
  const entries = buttons.map(btn => {
    const key = btn.dataset.subject;
    const smallEl = btn.querySelector('small');
    const subDesc = smallEl ? smallEl.textContent.trim() : '';
    const titleText = [...btn.childNodes]
      .filter(n => n.nodeType === Node.TEXT_NODE)
      .map(n => n.textContent)
      .join('')
      .trim();

    btn.innerHTML = `
      <span class="subj-top">
        <span class="subj-name">${titleText}</span>
        <span class="subj-status" data-exam-badge></span>
      </span>
      <span class="subj-bottom">
        <span class="subj-date" data-exam-date></span>
        ${subDesc ? `<small class="subj-desc">${subDesc}</small>` : ''}
      </span>`;

    return { btn, key, titleText };
  });

  // 남은 시험 요약 박스 삽입 (사이드바 상단)
  let summaryBox = document.getElementById('exam-remaining-box');
  if (!summaryBox) {
    summaryBox = document.createElement('div');
    summaryBox.id = 'exam-remaining-box';
    summaryBox.className = 'exam-remaining-box';
    const head = sidebar.querySelector('.sidebar-head');
    if (head) head.insertAdjacentElement('afterend', summaryBox);
    else sidebar.prepend(summaryBox);
  }

  function update() {
    const now = new Date();
    const upcomingList = [];

    for (const { btn, key, titleText } of entries) {
      const info = EXAM_SCHEDULE[key];
      const badgeEl = btn.querySelector('[data-exam-badge]');
      const dateEl = btn.querySelector('[data-exam-date]');
      if (!info) continue;

      const st = getExamStatus(info, now);
      dateEl.textContent = info.label;
      badgeEl.textContent = st.badge;

      btn.classList.toggle('is-exam-done', st.state === 'done');
      btn.classList.toggle('is-exam-upcoming', st.state === 'upcoming' || st.state === 'live');
      badgeEl.className = `subj-status is-${st.state}`;

      if (st.state !== 'done') {
        upcomingList.push({ key, titleText, info, st, startMs: new Date(info.start).getTime() });
      }
    }

    upcomingList.sort((a, b) => a.startMs - b.startMs);

    if (upcomingList.length) {
      summaryBox.classList.remove('is-all-done');
      summaryBox.innerHTML = `
        <div class="exam-rem-head">남은 시험 <strong>${upcomingList.length}과목</strong></div>
        <div class="exam-rem-list">
          ${upcomingList.map(item => `
            <button type="button" class="exam-rem-item" data-jump-subject="${item.key}">
              <span class="exam-rem-name">${item.titleText}</span>
              <span class="exam-rem-meta">${item.info.label} · <b>${item.st.badge}</b></span>
            </button>`).join('')}
        </div>`;

      summaryBox.querySelectorAll('[data-jump-subject]').forEach(el => {
        el.onclick = () => {
          const targetBtn = sidebar.querySelector(`.subject-button[data-subject="${el.dataset.jumpSubject}"]`);
          if (targetBtn) targetBtn.click();
        };
      });
    } else {
      summaryBox.classList.add('is-all-done');
      summaryBox.innerHTML = `<div class="exam-rem-head">모든 기말 시험 종료!</div>`;
    }
  }

  update();
  setInterval(update, 60 * 1000);
}

initExamSchedule();

// 소아과학 암기표 항목 매칭 객관식 연습 모듈 (01~29쪽)

const STORAGE_KEY = 'final-2026-pediatrics-matching-v1';

// 21·22학번 기출 빈도·변형도 기준 주제별 중요도 (★★★ / ★★ / ★) 및 출제 문항 수
const TOPIC_STARS = {
  '01': { stars: '★★',  count: 2 },
  '02': { stars: '★★★', count: 5 },
  '03': { stars: '★',   count: 2 },
  '04': { stars: '★★',  count: 2 },
  '05': { stars: '★★',  count: 3 },
  '06': { stars: '★',   count: 1 },
  '07': { stars: '★★',  count: 2 },
  '08': { stars: '★★',  count: 2 },
  '09': { stars: '★★★', count: 2 },
  '10': { stars: '★★',  count: 2 },
  '11': { stars: '★★',  count: 2 },
  '12': { stars: '★★★', count: 4 },
  '13': { stars: '★',   count: 1 },
  '14': { stars: '★★★', count: 3 },
  '15': { stars: '★★★', count: 2 },
  '16': { stars: '★',   count: 1 },
  '17': { stars: '★',   count: 1 },
  '18': { stars: '★',   count: 1 },
  '19': { stars: '★★',  count: 2 },
  '20': { stars: '★',   count: 1 },
  '21': { stars: '★★★', count: 3 },
  '22': { stars: '★',   count: 1 },
  '23': { stars: '★★',  count: 2 },
  '24': { stars: '★★★', count: 2 },
  '25': { stars: '★',   count: 1 },
  '26': { stars: '★★★', count: 2 },
  '27': { stars: '★★',  count: 2 },
  '28': { stars: '★',   count: 1 },
  '29': { stars: '★★',  count: 7 },
  '30': { stars: '★★★', count: 3 },
  '31': { stars: '★★',  count: 1 },
  '32': { stars: '★',   count: 1 }
};

// 21·22학번 기출에 직접 출제·변형된 표 행 매핑 (`${topicNum}:${tableIdx}` -> 첫 열 텍스트 Set)
const PAST_EXAM_ROWS = {
  '01:0': ['10개월'],
  '02:0': ['12개월', '18개월'],
  '03:0': ['관련 현상'],
  '03:2': ['6개월', '8개월'],
  '04:0': ['Tanner 평가', '신장 급증', 'PHV', '생식 기능'],
  '05:0': ['클라인펠터', '터너', '누난', '취약 X'],
  '06:1': ['Galactosemia', 'Maple syrup urine disease', 'Phenylketonuria', 'Congenital adrenal hyperplasia'],
  '07:0': ['체중 변화'],
  '07:2': ['22 기말 복기 선지'],
  '08:0': ['철', '칼슘', '아연'],
  '08:1': ['종류별 흡수율', '동물성 식품 구성'],
  '09:0': ['Vitamin B3 (Niacin)', 'Vitamin B6 (Pyridoxine)', 'Vitamin B12 (Cyanocobalamine)', 'Vitamin C (Ascorbic acid)'],
  '09:1': ['B3', 'B6', 'B12', 'C'],
  '10:1': ['A', 'D', 'E', 'K'],
  '11:0': ['결핍', '염주', 'X선 모양', '검사·자세'],
  '12:0': ['호흡기질환', '호흡곤란증후군', '만성질환', '심한 영양실조', '장기 스테로이드'],
  '12:1': ['부족', '외형', '복부'],
  '13:0': ['초유'],
  '13:1': ['초유에 더 많음', '숙유에 더 많음', '초유의 특징'],
  '14:0': ['초기', '중기', '후기', '완료기'],
  '14:1': ['시작', '첫 재료', '새 재료'],
  '15:0': ['체중', '체표면적'],
  '15:1': ['滋補藥·驅蟲藥·瀉下藥', '胸膈 이상 / 心腹 이하', '四肢 / 骨髓', '胸膈 이상', '心腹 이하', '四肢', '骨髓'],
  '16:0': ['강도', '속도', '회전', '직추'],
  '16:1': ['부위 순서', '좌우', '수법 순서'],
  '17:0': ['脾虛瀉 비허사', '傷食瀉 상식사', '濕熱瀉 습열사'],
  '18:1': ['埋藏療法 매장'],
  '19:0': ['독성홍반', '몽고반점', '연어반'],
  '19:1': ['말단청색증', '중앙청색증'],
  '20:0': ['산류', '두혈종', '모상건막하출혈'],
  '21:0': ['방향', '종괴군', '검사·경과', '수술 고려 기준'],
  '21:1': ['미하강고환', '음낭수종'],
  '22:0': ['제대정맥', '정맥관', '난원공', '동맥관', '제대동맥'],
  '23:0': ['태변', '이행변', '전체 위장관 통과'],
  '23:1': ['프로트롬빈 시간'],
  '24:0': ['심박수', '호흡', '비강 자극에 대한 반응', '근긴장도(Muscle Tone)', '피부의 색깔'],
  '24:1': ['생후 1분·5분', '5분 점수 7점 미만', '0~3점'],
  '25:0': ['발뒤꿈치 혈액', '산소포화도'],
  '26:0': ['극조산아', '중증 조산아', '중등도 조산아', '후기 조산아', '만삭아', '과숙아'],
  '26:1': ['사망률이 높은 군', '사망률 최저 구간', '부당경량아 SGA', '부당중량아 LGA'],
  '27:0': ['체열 생성', '열손실', '피하지방'],
  '27:1': ['PVL'],
  '28:0': ['엡스타인 진주'],
  '29:1': ['1', '7', '13', '16', '18'],
  '30:0': ['胎敎新記'],
  '30:1': ['권장', '금기'],
  '30:2': ['①~③ 따뜻하게', '④~⑤ 서늘하게'],
  '31:0': ['脾系', '肺系', '心系', '肝系', '腎系'],
  '32:0': ['비뇨생식기 및 골격계 항목 (weakness of Shin or kidney system)']
};

export function isPastExamRow(topicNum, tableIdx, col0Text) {
  const list = PAST_EXAM_ROWS[`${topicNum}:${tableIdx}`];
  if (!list) return false;
  const normVal = String(col0Text ?? '').replace(/\s+/g, ' ').trim();
  return list.includes(normVal);
}

// 비교표(열 헤더를 고르는 표) 지정: `${topic.num}:${tableIdx}`
const COMPARE_TABLES = new Set([
  '03:0', // REM 수면 vs NREM 수면
  '11:0', // 구루병 vs 괴혈병
  '12:1', // Marasmus vs Kwashiorkor
  '16:0', // 보법 vs 사법 vs 조법
  '24:0'  // Apgar 0점 vs 1점 vs 2점
]);

// 자동 생성 시 거저주기/어색한 문제가 되는 표는 실전 암기형 객관식 문항으로 직접 정의
const CUSTOM_TABLE_QUESTIONS = {
  '04:0': [
    {
      idSuffix: 'menarche',
      isPast: true,
      questionText: '여아에서 초경이 주로 나타나는 성 성숙도(SMR) 단계는?',
      clueLines: [{ label: '여아 생식 기능', value: '초경 시기 (SMR 단계)' }],
      answer: 'SMR 4',
      distractorPool: ['SMR 1', 'SMR 2', 'SMR 3', 'SMR 5'],
      explanation: '여아의 초경은 주로 SMR 4에서 나타납니다. (남아 사정은 SMR 3)'
    },
    {
      idSuffix: 'ejaculation',
      isPast: true,
      questionText: '남아에서 사정이 시작되는 성 성숙도(SMR) 단계는?',
      clueLines: [{ label: '남아 생식 기능', value: '사정 시기 (SMR 단계)' }],
      answer: 'SMR 3',
      distractorPool: ['SMR 1', 'SMR 2', 'SMR 4', 'SMR 5'],
      explanation: '남아의 사정은 SMR 3에서 나타납니다. (여아 초경은 주로 SMR 4)'
    },
    {
      idSuffix: 'female-phv',
      isPast: true,
      questionText: '여아의 최대 신장 성장속도(PHV)가 시작되는 시기는?',
      clueLines: [{ label: '여아 PHV', value: '최대 신장 성장속도 시작 시점' }],
      answer: 'SMR 2가 끝난 후 시작',
      distractorPool: ['SMR 1 시작 직후', 'SMR 3가 끝난 후 시작', 'SMR 4', 'SMR 5'],
      explanation: '여아 PHV는 SMR 2가 끝난 후 시작합니다. (남아 PHV는 SMR 4)'
    },
    {
      idSuffix: 'male-phv',
      isPast: true,
      questionText: '남아의 최대 신장 성장속도(PHV)에 해당하는 성 성숙도 단계는?',
      clueLines: [{ label: '남아 PHV', value: '최대 신장 성장속도 시기' }],
      answer: 'SMR 4',
      distractorPool: ['SMR 1', 'SMR 2', 'SMR 3', 'SMR 5'],
      explanation: '남아 PHV는 SMR 4입니다. (여아 PHV는 SMR 2가 끝난 후 시작)'
    },
    {
      idSuffix: 'female-spurt',
      isPast: true,
      questionText: '여아의 신장 급증 시기와 평균 연령은?',
      clueLines: [{ label: '여아 신장 급증', value: '연령 구간 및 평균' }],
      answer: '10~13세, 평균 12세',
      distractorPool: ['12.5~15세, 평균 14세', '8~11세, 평균 10세', '11~14세, 평균 13세'],
      explanation: '여아 신장 급증: 10~13세(평균 12세) / 남아: 12.5~15세(평균 14세)'
    },
    {
      idSuffix: 'male-spurt',
      isPast: true,
      questionText: '남아의 신장 급증 시기와 평균 연령은?',
      clueLines: [{ label: '남아 신장 급증', value: '연령 구간 및 평균' }],
      answer: '12.5~15세, 평균 14세',
      distractorPool: ['10~13세, 평균 12세', '11~13.5세, 평균 12.5세', '14~17세, 평균 15.5세'],
      explanation: '남아 신장 급증: 12.5~15세(평균 14세) / 여아: 10~13세(평균 12세)'
    },
    {
      idSuffix: 'female-vel',
      isPast: false,
      questionText: '여아의 청소년기 연간 최대 신장 성장 속도는?',
      clueLines: [{ label: '여아 성장 속도', value: '연간 최대 성장 속도' }],
      answer: '평균 9 cm',
      distractorPool: ['평균 7 cm', '평균 8 cm', '평균 10 cm', '평균 12 cm'],
      explanation: '연간 최대 신장 성장 속도: 여아 평균 9 cm / 남아 평균 10 cm'
    },
    {
      idSuffix: 'male-vel',
      isPast: false,
      questionText: '남아의 청소년기 연간 최대 신장 성장 속도는?',
      clueLines: [{ label: '남아 성장 속도', value: '연간 최대 성장 속도' }],
      answer: '평균 10 cm',
      distractorPool: ['평균 8 cm', '평균 9 cm', '평균 11 cm', '평균 12 cm'],
      explanation: '연간 최대 신장 성장 속도: 남아 평균 10 cm / 여아 평균 9 cm'
    },
    {
      idSuffix: 'female-tanner',
      isPast: true,
      questionText: '여아의 Tanner 성 성숙도 평가 기준은?',
      clueLines: [{ label: '여아 Tanner 평가', value: '성 성숙도 평가 항목' }],
      answer: '유방 발달과 음모',
      distractorPool: ['성기 변화와 음모', '유방 발달과 초경', '음모와 액모'],
      explanation: 'Tanner 평가: 여아는 유방 발달과 음모, 남아는 성기 변화와 음모(음모는 남녀 공통)'
    },
    {
      idSuffix: 'male-tanner',
      isPast: true,
      questionText: '남아의 Tanner 성 성숙도 평가 기준은?',
      clueLines: [{ label: '남아 Tanner 평가', value: '성 성숙도 평가 항목' }],
      answer: '성기 변화와 음모',
      distractorPool: ['유방 발달과 음모', '고환 용적과 사정', '음모와 변성기'],
      explanation: 'Tanner 평가: 남아는 성기 변화와 음모, 여아는 유방 발달과 음모(음모는 남녀 공통)'
    },
    {
      idSuffix: 'spurt-order',
      isPast: false,
      questionText: '청소년기 신체 부위별 성장 급증 순서로 옳은 것은?',
      clueLines: [{ label: '성장 급증 순서', value: '원위부 → 근위부 순' }],
      answer: '손발 → 팔·다리 → 몸통·가슴',
      distractorPool: [
        '몸통·가슴 → 팔·다리 → 손발',
        '팔·다리 → 손발 → 몸통·가슴',
        '손발 → 몸통·가슴 → 팔·다리'
      ],
      explanation: '성장 급증 순서: 손발 → 팔·다리 → 몸통·가슴 (SMR 1은 사춘기 전, SMR 5는 성인 단계)'
    }
  ],
  '14:0': [
    {
      idSuffix: 'start-cond',
      isPast: true,
      questionText: '생후 5개월이지만 이유보충식을 시작하기 어려운 단서(21 기말 3)로 옳은 것은?',
      clueLines: [{ label: '이유식 시작 조건', value: '4~6개월 · 6~7 kg 외 필수 발달 조건' }],
      answer: '혼자 중심을 잡고 앉지 못하거나 혀 내밀기 반사가 남아 있음',
      distractorPool: [
        '체중이 6.5 kg이고 혼자 앉아 균형을 유지함',
        '혀 내밀기 반사가 사라지고 숟가락에 관심을 보임',
        '모유 수유 중이며 아직 치아가 나지 않음'
      ],
      explanation: '시작 조건: 4~6개월, 6~7 kg, 앉아 균형을 유지하고 혀 내밀기 반사가 사라져야 합니다.'
    },
    {
      idSuffix: 'stage-early',
      isPast: true,
      questionText: '이유보충식 [초기]의 시기·하루 횟수·형태로 옳은 것은?',
      clueLines: [{ label: '단계', value: '초기 이유식' }],
      answer: '4~6개월 · 1회 · 숟가락으로 반유동식(미음)',
      distractorPool: [
        '4~6개월 · 2회 · 혀로 으깨는 반고형식',
        '7~9개월 · 1회 · 숟가락으로 반유동식(미음)',
        '7~9개월 · 2회 · 잇몸으로 으깨는 고형식'
      ],
      explanation: '초기: 4~6개월, 하루 1회, 숟가락으로 반유동식(미음 등 새 음식에 익숙해지기)'
    },
    {
      idSuffix: 'stage-mid',
      isPast: true,
      questionText: '이유보충식 [중기]의 시기·하루 횟수·형태로 옳은 것은?',
      clueLines: [{ label: '단계', value: '중기 이유식' }],
      answer: '7~9개월 · 2회 · 혀로 으깨는 반고형식(묽은 죽·식후 수유)',
      distractorPool: [
        '7~9개월 · 3회 · 잇몸으로 으깨는 고형식',
        '4~6개월 · 2회 · 혀로 으깨는 반고형식',
        '10~12개월 · 2회 · 혀로 으깨는 반고형식'
      ],
      explanation: '중기: 7~9개월, 하루 2회, 혀로 으깨는 반고형식(묽은 죽, 으깬 채소·생선), 식후 수유'
    },
    {
      idSuffix: 'stage-late',
      isPast: true,
      questionText: '이유보충식 [후기]의 시기·하루 횟수·형태로 옳은 것은?',
      clueLines: [{ label: '단계', value: '후기 이유식' }],
      answer: '10~12개월 · 3회 · 잇몸으로 으깨는 고형식(손으로 집어 먹기)',
      distractorPool: [
        '10~12개월 · 2회 · 혀로 으깨는 반고형식',
        '7~9개월 · 3회 · 잇몸으로 으깨는 고형식',
        '만 1세경 · 3회 및 간식 2회 · 잇몸으로 으깨는 고형식'
      ],
      explanation: '후기: 10~12개월, 하루 3회, 잇몸으로 으깨는 고형식(다진 고기 등), 손으로 집어 먹고 수유량 감소'
    },
    {
      idSuffix: 'stage-done',
      isPast: true,
      questionText: '이유보충식 [완료기]의 시기·횟수 및 권장 우유 섭취량은?',
      clueLines: [{ label: '단계', value: '완료기 이유식' }],
      answer: '만 1세경 · 3회 및 간식 2회 · 컵으로 우유 하루 약 400 mL',
      distractorPool: [
        '만 1세경 · 3회 및 간식 1회 · 젖병으로 우유 하루 약 600 mL',
        '10~12개월 · 3회 및 간식 2회 · 컵으로 우유 하루 약 400 mL',
        '만 2세경 · 3회 및 간식 2회 · 컵으로 우유 하루 약 200 mL'
      ],
      explanation: '완료기: 만 1세경, 하루 3회 및 간식 2회, 음식으로 대부분 영양 섭취, 우유는 컵으로 하루 약 400 mL'
    },
    {
      idSuffix: 'first-food',
      isPast: true,
      questionText: '이유보충식의 첫 번째 재료로 가장 적절한 것은?',
      clueLines: [{ label: '첫 재료', value: '이유식 시작 시 최초 제공 식품' }],
      answer: '철분 함유 단일 곡분 (이후 녹황색 채소·단백질 점차 추가)',
      distractorPool: [
        '달걀흰자·생선 등 고단백 혼합식',
        '생우유와 과일즙을 섞은 혼합 곡분',
        '소금·설탕으로 간을 맞춘 다진 채소죽'
      ],
      explanation: '첫 재료는 철분 함유 단일 곡분으로 시작하고, 녹황색 채소와 단백질을 점차 추가합니다.'
    },
    {
      idSuffix: 'timing-amount',
      isPast: false,
      questionText: '처음 이유보충식을 시도할 때의 적절한 시각·순서와 양은?',
      clueLines: [{ label: '시각·양', value: '초기 이유식 최초 급여 기준' }],
      answer: '오전 10시경 수유 전 · 1찻숟가락에서 5큰숟가락까지 증량',
      distractorPool: [
        '오전 10시경 수유 후 · 1큰숟가락에서 10큰숟가락까지 증량',
        '오후 4시경 수유 전 · 1찻숟가락에서 5큰숟가락까지 증량',
        '취침 전 수유 후 · 1찻숟가락에서 3큰숟가락까지 증량'
      ],
      explanation: '처음은 오전 10시경 수유 전에 시도하며, 1찻숟가락에서 5큰숟가락까지 점차 늘립니다.'
    },
    {
      idSuffix: 'new-food-interval',
      isPast: true,
      questionText: '이유보충식에 새로운 재료를 추가하는 원칙으로 옳은 것은?',
      clueLines: [{ label: '새 재료 추가', value: '알레르기·소화 이상 관찰 기준' }],
      answer: '한 번에 한 가지씩 1주 간격으로 추가하며 설사·구토·발진 관찰',
      distractorPool: [
        '한 번에 2~3가지씩 2~3일 간격으로 추가하며 체중 관찰',
        '한 번에 한 가지씩 1일 간격으로 추가하며 소변량 관찰',
        '한 번에 한 가지씩 1개월 간격으로 추가하며 발열만 관찰'
      ],
      explanation: '새 재료는 한 번에 한 가지씩 1주 간격으로 추가하며 설사·구토·발진 여부를 관찰합니다.'
    },
    {
      idSuffix: 'cooking-temp',
      isPast: false,
      questionText: '이유보충식 조리 및 온도 조절 기준으로 옳은 것은?',
      clueLines: [{ label: '조리 기준', value: '간 맞추기 및 데우기 방법' }],
      answer: '소금·설탕 등 조미료 없이 위생적으로 조리, 중탕으로 체온 정도까지',
      distractorPool: [
        '약간의 소금으로 간을 맞추고 전자레인지로 뜨겁게 데워 제공',
        '설탕·꿀을 소량 넣어 기호도를 높이고 실온 상태로 제공',
        '조미료 없이 조리하되 냉장 보관 후 차갑게 바로 제공'
      ],
      explanation: '소금·설탕 등 조미료 없이 위생적으로 조리하고, 중탕으로 체온 정도까지 데워 먹입니다.'
    },
    {
      idSuffix: 'late-caution',
      isPast: false,
      questionText: '이유보충식 후기에 특히 주의해야 할 위험은?',
      clueLines: [{ label: '후기 주의', value: '고형식 진행 시 안전 주의사항' }],
      answer: '고형식 기도 흡인 주의',
      distractorPool: [
        '수분 과다 섭취로 인한 저나트륨혈증',
        '단백질 과잉으로 인한 고암모니아혈증',
        '비타민 C 과다로 인한 요로결석'
      ],
      explanation: '후기에는 잇몸으로 으깨는 고형식으로 넘어가므로 기도 흡인에 주의해야 합니다.'
    }
  ]
};

// 중복/매칭 부적합 표 제외
const SKIP_TABLES = new Set([
  '06:1', // 영어 선지-질환명 4행 단순 단어장(06:0 표 4-3 유전대사질환 증상·치료만 출제)
  '07:2', // 영아 필수 아미노산 2행 단순 목록
  '10:0', // 표 5-2 비타민 A 하위 분절행(10:1에서 A/D/E/K 깔끔히 다룸)
  '13:0', // 초유/모유 2행(13:1에서 5행 비교)
  '14:1', // 14:0 실전 객관식 10문항에 통합 수록
  '29:0'  // 5번 보기 전부 '포함'
]);

function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function nl2br(s) {
  return esc(s).replace(/\n/g, '<br>');
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function cleanText(s) {
  return String(s ?? '').replace(/\s+/g, ' ').trim();
}

// 03:1 수면 시간 표, 15:1 복용 시간 표 등 한 행에 '/'로 2개 항목이 묶인 표를 개별 1:1 쌍으로 분해해 출제한다.
const ATOMIC_TABLE_OVERRIDES = {
  '03:1': {
    headers: ['연령', '수면 시간'],
    rows: [
      ['신생아', '15~20시간'],
      ['영아', '14~16시간'],
      ['2세', '13시간'],
      ['5세', '11시간'],
      ['10세', '10시간'],
      ['사춘기', '8~9시간']
    ]
  },
  '15:1': {
    headers: ['약물·병의 위치', '복용 시간'],
    rows: [
      ['滋補藥·驅蟲藥·瀉下藥', '공복'],
      ['消食導滯藥', '식후 바로'],
      ['安神藥', '취침 전'],
      ['胸膈 이상', '식후'],
      ['心腹 이하', '식전'],
      ['四肢', '새벽 공복'],
      ['骨髓', '포식한 후 밤'],
      ['소화기 장애가 심한 약물', '식후 30분경'],
      ['일반 약물', '식간 또는 식후 2시간'],
      ['급성·중증', '시간에 구애받지 않음']
    ]
  },
  '16:1': {
    headers: ['구분', '순서·횟수'],
    rows: [
      ['부위 순서', '머리 → 상지 → 흉복 → 요배 → 하지'],
      ['첫 접촉', '친밀감을 형성하기 위해 손과 팔에서 시작 가능'],
      ['좌우', '전신·다리는 양측, 손·팔은 남녀 모두 왼쪽'],
      ['수법 순서', '推·摩 등 경수법 → 拿·捏 등 중수법 → 揉로 완화'],
      ['경수법 횟수', '100~300회'],
      ['중수법 횟수', '빠르게 1~3회 이하'],
      ['두면부 횟수', '30~50회'],
      ['전신 시행 시간', '30분 이내'],
      ['일반 질환', '5~7일간 하루 1~2회'],
      ['만성 질환', '1~2개월간 매일 또는 격일로 하루 1~2회']
    ]
  },
  '21:1': {
    headers: ['비뇨생식기', '시기와 감별 단서'],
    rows: [
      ['첫 배뇨', '대부분 생후 12시간 이내. 2일이 지나도 없으면 추가 검사'],
      ['요산뇨', '분홍색, 시간이 지나도 색 유지'],
      ['출혈 (기저귀)', '시간이 지나며 갈색으로 변화'],
      ['미하강고환', '양측은 초음파 평가. 단측은 수개월 관찰 가능. 6개월 이후에도 미하강이면 수술 고려'],
      ['일시적 이동', '울거나 추울 때 서혜관으로 들어가 촉지되지 않을 수 있음'],
      ['음낭수종', '12~18개월 이후에도 지속되면 수술 고려']
    ]
  }
};

const GENERIC_SKIP_MASK = new Set([
  '수면', '자세', '복부', '근육', '강도', '속도', '반점', '주의', '순서', '시간', '이상', '이하', '기준', '변화', '기능', '결핍'
]);

function maskDirectLeak(text, secretPhrase) {
  const tokens = String(secretPhrase ?? '')
    .split(/[·\s,\/()]+/)
    .map(t => t.trim())
    .filter(t => t.length >= 2 && !GENERIC_SKIP_MASK.has(t) && !/^\d/.test(t));
  if (!tokens.length) return text;
  let out = String(text ?? '');
  for (const tk of tokens) {
    const escaped = tk.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    out = out.replace(new RegExp(escaped, 'gi'), '○○');
  }
  return out;
}

function formatApgarHeader(h) {
  return /^[012]$/.test(String(h).trim()) ? `${h}점` : String(h);
}

/**
 * PEDIATRICS_TOPICS에서 매칭 문제 풀을 생성한다.
 * direction: 'desc2term' (설명 → 항목) | 'term2desc' (항목 → 설명)
 */
export function buildMatchingPool(topics, direction = 'desc2term') {
  const items = [];

  for (const topic of topics) {
    (topic.tables || []).forEach((tb, tIdx) => {
      const tableKey = `${topic.num}:${tIdx}`;
      if (SKIP_TABLES.has(tableKey)) return;

      // 09:1 수용성 비타민 요약표: (1) 성분명↔비타민 번호, (2) 결핍증·단서↔비타민 번호, (3) 결핍증·단서↔성분명 으로 분리 출제
      if (tableKey === '09:1') {
        const vitRows = (tb.rows || []).filter(r => r && r.length >= 3);
        const allNums = vitRows.map(r => String(r[0]).trim());
        const allNames = vitRows.map(r => String(r[1]).trim());
        const allDefs = vitRows.map(r => String(r[2]).trim());

        vitRows.forEach((r, rIdx) => {
          const num = String(r[0]).trim();
          const name = String(r[1]).trim();
          const def = String(r[2]).trim();
          const isPast = isPastExamRow(topic.num, tIdx, num);
          const exp = `비타민 ${num} (${name}) · 결핍증: ${def}`;

          if (direction === 'desc2term') {
            // 1) 성분명 → 비타민 번호
            items.push({
              id: `09-t1-r${rIdx}-name2num-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '성분명 ↔ 비타민 번호',
              questionText: '다음 성분명에 해당하는 비타민 번호는?',
              clueLines: [{ label: '성분명', value: name }],
              answer: num,
              distractorPool: allNums.filter(x => x !== num),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            // 2) 결핍증·단서 → 비타민 번호
            items.push({
              id: `09-t1-r${rIdx}-def2num-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '결핍증·단서 → 비타민 번호',
              questionText: '다음 결핍증·단서에 해당하는 비타민 번호는?',
              clueLines: [{ label: '결핍증·단서', value: def }],
              answer: num,
              distractorPool: allNums.filter(x => x !== num),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            // 3) 결핍증·단서 → 성분명
            items.push({
              id: `09-t1-r${rIdx}-def2name-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '결핍증·단서 → 성분명',
              questionText: '다음 결핍증·단서에 해당하는 비타민 성분명은?',
              clueLines: [{ label: '결핍증·단서', value: def }],
              answer: name,
              distractorPool: allNames.filter(x => x !== name),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
          } else {
            // 1) 비타민 번호 → 성분명
            items.push({
              id: `09-t1-r${rIdx}-num2name-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '비타민 번호 ↔ 성분명',
              questionText: '다음 비타민 번호에 해당하는 성분명은?',
              clueLines: [{ label: '비타민 번호', value: num }],
              answer: name,
              distractorPool: allNames.filter(x => x !== name),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            // 2) 비타민 번호 → 결핍증·단서
            items.push({
              id: `09-t1-r${rIdx}-num2def-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '비타민 번호 → 결핍증·단서',
              questionText: '다음 비타민 번호의 결핍증·단서는?',
              clueLines: [{ label: '비타민 번호', value: num }],
              answer: def,
              distractorPool: allDefs.filter(x => x !== def),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            // 3) 성분명 → 결핍증·단서
            items.push({
              id: `09-t1-r${rIdx}-name2def-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '성분명 → 결핍증·단서',
              questionText: '다음 비타민 성분명의 결핍증·단서는?',
              clueLines: [{ label: '성분명', value: name }],
              answer: def,
              distractorPool: allDefs.filter(x => x !== def),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
          }
        });
        return;
      }

      // 19:0 신생아 피부 병변: (1) 영어↔한글, (2) 감별 단서↔한글, (3) 감별 단서↔영어 로 분리 출제
      if (tableKey === '19:0') {
        const skinRows = (tb.rows || []).filter(r => r && r.length >= 3);
        const allKo = skinRows.map(r => String(r[0]).trim());
        const allEn = skinRows.map(r => String(r[1]).trim());
        const allDesc = skinRows.map(r => String(r[2]).trim());

        skinRows.forEach((r, rIdx) => {
          const ko = String(r[0]).trim();
          const en = String(r[1]).trim();
          const desc = String(r[2]).trim();
          const isPast = isPastExamRow(topic.num, tIdx, ko);
          const exp = `${ko} (${en})\n${desc}`;

          if (direction === 'desc2term') {
            items.push({
              id: `19-t0-r${rIdx}-en2ko-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '영어 선지 ↔ 한글 병변명',
              questionText: '다음 영어 병변명에 해당하는 한글 명칭은?',
              clueLines: [{ label: '영어 선지', value: en }],
              answer: ko,
              distractorPool: allKo.filter(x => x !== ko),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `19-t0-r${rIdx}-desc2ko-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '감별 단서 → 한글 병변명',
              questionText: '다음 감별 단서에 해당하는 신생아 피부 병변은?',
              clueLines: [{ label: '감별 단서', value: desc }],
              answer: ko,
              distractorPool: allKo.filter(x => x !== ko),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `19-t0-r${rIdx}-desc2en-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '감별 단서 → 영어 선지',
              questionText: '다음 감별 단서에 해당하는 영어 병변명은?',
              clueLines: [{ label: '감별 단서', value: desc }],
              answer: en,
              distractorPool: allEn.filter(x => x !== en),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
          } else {
            items.push({
              id: `19-t0-r${rIdx}-ko2en-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '한글 병변명 ↔ 영어 선지',
              questionText: '다음 신생아 피부 병변의 영어 명칭은?',
              clueLines: [{ label: '병변', value: ko }],
              answer: en,
              distractorPool: allEn.filter(x => x !== en),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `19-t0-r${rIdx}-ko2desc-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '한글 병변명 → 감별 단서',
              questionText: '다음 신생아 피부 병변의 감별 단서는?',
              clueLines: [{ label: '병변', value: ko }],
              answer: desc,
              distractorPool: allDesc.filter(x => x !== desc),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `19-t0-r${rIdx}-en2desc-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '영어 선지 → 감별 단서',
              questionText: '다음 영어 병변명의 감별 단서는?',
              clueLines: [{ label: '영어 선지', value: en }],
              answer: desc,
              distractorPool: allDesc.filter(x => x !== desc),
              maxChoices: 4,
              explanation: exp,
              notes: topic.notes || []
            });
          }
        });
        return;
      }

      // 20:0 신생아 두피 병변: 영어 명칭 포함 (1) 영어↔한글, (2) 감별 단서↔한글, (3) 감별 단서↔영어
      if (tableKey === '20:0') {
        const SCALP_EN = {
          '산류': 'Caput succedaneum',
          '두혈종': 'Cephalhematoma',
          '모상건막하출혈': 'Subgaleal hemorrhage'
        };
        const scalpRows = (tb.rows || []).filter(r => r && r.length >= 3).map(r => {
          const ko = String(r[0]).trim();
          const en = SCALP_EN[ko] || ko;
          const pos = String(r[1]).trim();
          const clue = String(r[2]).trim();
          return { ko, en, pos, clue, combined: `위치·봉합선: ${pos}\n발견 시점과 단서: ${clue}` };
        });
        const allKo = scalpRows.map(r => r.ko);
        const allEn = scalpRows.map(r => r.en);
        const allDesc = scalpRows.map(r => r.combined);

        scalpRows.forEach((r, rIdx) => {
          const isPast = isPastExamRow(topic.num, tIdx, r.ko);
          const exp = `${r.ko} (${r.en})\n${r.combined}`;
          const descClues = [
            { label: '위치·봉합선', value: r.pos },
            { label: '발견 시점과 단서', value: r.clue }
          ];

          if (direction === 'desc2term') {
            items.push({
              id: `20-t0-r${rIdx}-en2ko-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '영어 명칭 ↔ 한글 병변명',
              questionText: '다음 영어 두피 병변명에 해당하는 한글 명칭은?',
              clueLines: [{ label: '영어 명칭', value: r.en }],
              answer: r.ko,
              distractorPool: allKo.filter(x => x !== r.ko),
              maxChoices: 3,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `20-t0-r${rIdx}-desc2ko-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '감별 단서 → 한글 병변명',
              questionText: '다음 소견에 해당하는 신생아 두피 병변은?',
              clueLines: descClues,
              answer: r.ko,
              distractorPool: allKo.filter(x => x !== r.ko),
              maxChoices: 3,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `20-t0-r${rIdx}-desc2en-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '감별 단서 → 영어 선지 (22 기말 26)',
              questionText: '다음 소견에 해당하는 두피 병변의 영어 명칭은?',
              clueLines: descClues,
              answer: r.en,
              distractorPool: allEn.filter(x => x !== r.en),
              maxChoices: 3,
              explanation: exp,
              notes: topic.notes || []
            });
          } else {
            items.push({
              id: `20-t0-r${rIdx}-ko2en-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '한글 병변명 ↔ 영어 명칭',
              questionText: '다음 신생아 두피 병변의 영어 명칭은?',
              clueLines: [{ label: '병변', value: r.ko }],
              answer: r.en,
              distractorPool: allEn.filter(x => x !== r.en),
              maxChoices: 3,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `20-t0-r${rIdx}-ko2desc-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '한글 병변명 → 감별 단서',
              questionText: '다음 신생아 두피 병변의 소견으로 옳은 것은?',
              clueLines: [{ label: '병변', value: r.ko }],
              answer: r.combined,
              distractorPool: allDesc.filter(x => x !== r.combined),
              maxChoices: 3,
              explanation: exp,
              notes: topic.notes || []
            });
            items.push({
              id: `20-t0-r${rIdx}-en2desc-${direction}`,
              isPast,
              topicNum: topic.num,
              topicTitle: topic.title,
              chapter: topic.chapter,
              chapterDetail: topic.chapterDetail,
              tableCaption: '영어 명칭 → 감별 단서 (22 기말 26)',
              questionText: '다음 영어 두피 병변명의 소견으로 옳은 것은?',
              clueLines: [{ label: '영어 명칭', value: r.en }],
              answer: r.combined,
              distractorPool: allDesc.filter(x => x !== r.combined),
              maxChoices: 3,
              explanation: exp,
              notes: topic.notes || []
            });
          }
        });
        return;
      }

      if (CUSTOM_TABLE_QUESTIONS[tableKey]) {
        CUSTOM_TABLE_QUESTIONS[tableKey].forEach(cq => {
          items.push({
            id: `${topic.num}-t${tIdx}-${cq.idSuffix}-${direction}`,
            isPast: cq.isPast,
            topicNum: topic.num,
            topicTitle: topic.title,
            chapter: topic.chapter,
            chapterDetail: topic.chapterDetail,
            tableCaption: tb.caption || '',
            questionText: cq.questionText,
            clueLines: cq.clueLines,
            answer: cq.answer,
            distractorPool: cq.distractorPool,
            maxChoices: Math.min(4, cq.distractorPool.length + 1),
            explanation: cq.explanation,
            notes: topic.notes || []
          });
        });
        return;
      }

      const effectiveTb = ATOMIC_TABLE_OVERRIDES[tableKey] || tb;
      const headers = effectiveTb.headers || [];
      const rows = (effectiveTb.rows || []).filter(r => r && r.length >= 2);
      if (rows.length < 2) return;

      if (COMPARE_TABLES.has(tableKey)) {
        const colHeaders = headers.slice(1).map(formatApgarHeader);
        if (colHeaders.length < 2) return;

        rows.forEach((row, rIdx) => {
          const aspect = cleanText(row[0]);
          if (!aspect) return;

          for (let c = 1; c < headers.length; c++) {
            const val = String(row[c] ?? '').trim();
            if (!val) continue;
            // 같은 행의 다른 열과 완전히 같은 값이면 모호하므로 건너뜀
            const siblingVals = headers.slice(1).map((_, idx) => cleanText(row[idx + 1]));
            const sameCount = siblingVals.filter(v => v === cleanText(val)).length;
            if (sameCount > 1) continue;

            const colLabel = colHeaders[c - 1];
            const id = `${topic.num}-t${tIdx}-r${rIdx}-c${c}-${direction}`;
            const isPast = isPastExamRow(topic.num, tIdx, row[0]);

            if (direction === 'desc2term') {
              // 설명(비교 항목 + 내용)을 보고 어느 열(예: 구루병 vs 괴혈병)인지 고르기
              items.push({
                id,
                isPast,
                topicNum: topic.num,
                topicTitle: topic.title,
                chapter: topic.chapter,
                chapterDetail: topic.chapterDetail,
                tableCaption: tb.caption || '',
                questionText: `다음 [${aspect}] 설명에 해당하는 것은?`,
                clueLines: [{ label: aspect, value: val }],
                answer: colLabel,
                distractorPool: colHeaders.filter(h => h !== colLabel),
                maxChoices: colHeaders.length,
                explanation: `[${colLabel}] ${aspect}: ${val}`,
                notes: topic.notes || []
              });
            } else {
              // 항목(예: 구루병 · 염주)을 보고 해당하는 내용 고르기
              // 같은 대상(열)의 다른 행 값이 오답 선지로 섞여 모호해지지 않도록 반드시 다른 열(oc !== c)에서만 오답 추출
              const sameRowOthers = [];
              const otherRowVals = [];
              rows.forEach((orow, orIdx) => {
                for (let oc = 1; oc < headers.length; oc++) {
                  if (oc === c) continue;
                  const ov = String(orow[oc] ?? '').trim();
                  if (!ov || cleanText(ov) === cleanText(val)) continue;
                  if (orIdx === rIdx) sameRowOthers.push(ov);
                  else otherRowVals.push(ov);
                }
              });
              const pool = [...new Set([...sameRowOthers, ...otherRowVals])];
              if (pool.length < 1) continue;

              items.push({
                id,
                isPast,
                topicNum: topic.num,
                topicTitle: topic.title,
                chapter: topic.chapter,
                chapterDetail: topic.chapterDetail,
                tableCaption: tb.caption || '',
                questionText: `[${colLabel}]의 '${aspect}'에 해당하는 내용은?`,
                clueLines: [
                  { label: headers[0] || '항목', value: aspect },
                  { label: '대상', value: colLabel }
                ],
                answer: val,
                distractorPool: pool,
                priorityDistractors: sameRowOthers,
                maxChoices: Math.min(4, pool.length + 1),
                explanation: `[${colLabel}] ${aspect}: ${val}`,
                notes: topic.notes || []
              });
            }
          }
        });
        return;
      }

      // 일반 표: 첫 열(col0) ↔ 나머지 열(col1..N) 매칭
      // 단, 29:1(22기말 선지 점검)은 문항 번호 대신 '바꿔 낸 표현·단서'(col1) ↔ '대조 기준'(col2)으로 매칭
      const keyCol = tableKey === '29:1' ? 1 : 0;
      const valStartCol = tableKey === '29:1' ? 2 : 1;

      const validRows = rows
        .map((row, rIdx) => {
          const rawCol0 = String(row[0] ?? '').trim();
          const term = String(row[keyCol] ?? '').trim();
          const pairs = [];
          for (let c = valStartCol; c < headers.length; c++) {
            const v = String(row[c] ?? '').trim();
            if (v) pairs.push({ label: headers[c], value: v });
          }
          const combined = pairs
            .map(p => (headers.length - valStartCol > 1 ? `${p.label}: ${p.value}` : p.value))
            .join('\n');
          return { rIdx, rawCol0, term, pairs, combined };
        })
        .filter(item => {
          if (!item.term || !item.pairs.length) return false;
          if (topic.num === '29' && item.rawCol0 === '17') return false; // 미복원 문항 제외
          return true;
        });

      const uniqueTerms = [...new Set(validRows.map(r => r.term))];
      const uniqueDescs = [...new Set(validRows.map(r => r.combined))];
      if (uniqueTerms.length < 2 || uniqueDescs.length < 2) return;

      const col0Name = headers[keyCol] || '항목';

      if (direction === 'desc2term') {
        validRows.forEach(item => {
          const id = `${topic.num}-t${tIdx}-r${item.rIdx}-${direction}`;
          const isPast = isPastExamRow(topic.num, tIdx, item.rawCol0);
          const distractors = uniqueTerms.filter(t => cleanText(t) !== cleanText(item.term));
          if (!distractors.length) return;
          const maskedClues = tableKey === '29:1'
            ? item.pairs
            : item.pairs.map(p => ({ label: p.label, value: maskDirectLeak(p.value, item.term) }));
          items.push({
            id,
            isPast,
            topicNum: topic.num,
            topicTitle: topic.title,
            chapter: topic.chapter,
            chapterDetail: topic.chapterDetail,
            tableCaption: tb.caption || '',
            questionText: `다음 설명에 해당하는 [${col0Name}]은?`,
            clueLines: maskedClues,
            answer: item.term,
            distractorPool: distractors,
            maxChoices: Math.min(4, distractors.length + 1),
            explanation: `${item.term}\n${item.combined}`,
            notes: topic.notes || []
          });
        });
      } else {
        // 같은 term(예: 01번 표의 4개월 2행)은 하나로 묶어 동일 항목의 다른 설명이 오답 선지로 나오지 않게 방지
        const grouped = new Map();
        validRows.forEach(item => {
          const k = cleanText(item.term);
          if (!grouped.has(k)) {
            grouped.set(k, {
              rIdx: item.rIdx,
              rawCol0: item.rawCol0,
              term: item.term,
              isPast: isPastExamRow(topic.num, tIdx, item.rawCol0),
              descs: [item.combined]
            });
          } else {
            const g = grouped.get(k);
            if (!g.descs.includes(item.combined)) g.descs.push(item.combined);
            if (isPastExamRow(topic.num, tIdx, item.rawCol0)) g.isPast = true;
          }
        });

        const groupList = [...grouped.values()];
        groupList.forEach(g => {
          const rawAnswerText = g.descs.join('\n');
          const answerText = tableKey === '29:1' ? rawAnswerText : maskDirectLeak(rawAnswerText, g.term);
          const distractors = groupList
            .filter(other => cleanText(other.term) !== cleanText(g.term))
            .map(other => {
              const rawOther = other.descs.join('\n');
              return tableKey === '29:1' ? rawOther : maskDirectLeak(rawOther, other.term);
            })
            .filter(d => cleanText(d) !== cleanText(answerText));
          if (!distractors.length) return;
          const id = `${topic.num}-t${tIdx}-r${g.rIdx}-${direction}`;
          items.push({
            id,
            isPast: g.isPast,
            topicNum: topic.num,
            topicTitle: topic.title,
            chapter: topic.chapter,
            chapterDetail: topic.chapterDetail,
            tableCaption: tb.caption || '',
            questionText: `다음 [${col0Name}]에 해당하는 설명은?`,
            clueLines: [{ label: col0Name, value: g.term }],
            answer: answerText,
            distractorPool: [...new Set(distractors)],
            maxChoices: Math.min(4, distractors.length + 1),
            explanation: `${g.term}\n${rawAnswerText}`,
            notes: topic.notes || []
          });
        });
      }
    });
  }

  return items;
}

function pickChoices(item) {
  const need = Math.max(1, (item.maxChoices || 4) - 1);
  const chosen = [];
  const used = new Set([cleanText(item.answer)]);

  const priority = shuffle(item.priorityDistractors || []);
  for (const d of priority) {
    if (chosen.length >= need) break;
    const key = cleanText(d);
    if (!used.has(key)) {
      used.add(key);
      chosen.push(d);
    }
  }

  const rest = shuffle(item.distractorPool || []);
  for (const d of rest) {
    if (chosen.length >= need) break;
    const key = cleanText(d);
    if (!used.has(key)) {
      used.add(key);
      chosen.push(d);
    }
  }

  return shuffle([item.answer, ...chosen]);
}

export function mountPediatricsMatching(container, topics, { onJumpToTable } = {}) {
  const pools = {
    desc2term: buildMatchingPool(topics, 'desc2term'),
    term2desc: buildMatchingPool(topics, 'term2desc')
  };

  const chapters = [...new Set(topics.map(t => t.chapter).filter(Boolean))]
    .sort((a, b) => a.localeCompare(b, 'ko', { numeric: true }));

  let state = loadState();

  function defaultState() {
    return {
      scope: 'all',
      direction: 'desc2term',
      orderMode: 'ordered',
      set: 1,
      phase: 'main', // 'main' | 'retry'
      round: 1,
      order: [],
      retryIds: [],
      results: {}, // id -> boolean
      selected: {}, // id -> chosen string
      optionOrders: {}, // id -> string[]
      position: null,
      attempts: 0,
      sessions: {} // `${scope}|${direction}` -> saved progress snapshot
    };
  }

  function sessionKey(scope = state.scope, direction = state.direction) {
    return `${scope}|${direction}`;
  }

  function saveCurrentSession() {
    if (!state.sessions || typeof state.sessions !== 'object') state.sessions = {};
    state.sessions[sessionKey()] = {
      set: state.set,
      phase: state.phase,
      round: state.round,
      order: [...(state.order || [])],
      retryIds: [...(state.retryIds || [])],
      results: { ...(state.results || {}) },
      selected: { ...(state.selected || {}) },
      optionOrders: { ...(state.optionOrders || {}) },
      position: state.position
    };
  }

  function switchScopeOrDirection(nextScope, nextDirection) {
    if (nextScope === state.scope && nextDirection === state.direction) {
      render();
      return;
    }
    saveCurrentSession();
    state.scope = nextScope;
    state.direction = nextDirection;
    transitionMsg = '';
    bannerInfo = null;
    const saved = state.sessions && state.sessions[sessionKey(nextScope, nextDirection)];
    if (saved && Array.isArray(saved.order) && saved.order.length) {
      state.set = saved.set || 1;
      state.phase = saved.phase || 'main';
      state.round = saved.round || 1;
      state.order = [...saved.order];
      state.retryIds = [...(saved.retryIds || [])];
      state.results = { ...(saved.results || {}) };
      state.selected = { ...(saved.selected || {}) };
      state.optionOrders = { ...(saved.optionOrders || {}) };
      state.position = saved.position || state.order[0] || null;
      persist();
      render();
    } else {
      state.set = 1;
      resetCurrentScope();
    }
  }

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (raw && typeof raw === 'object') {
        return { ...defaultState(), ...raw };
      }
    } catch {}
    return defaultState();
  }

  function persist() {
    saveCurrentSession();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function scopedItems() {
    const all = pools[state.direction] || pools.desc2term;
    if (state.scope === 'all') return all;
    if (state.scope.startsWith('ch:')) {
      const ch = state.scope.slice(3);
      return all.filter(x => x.chapter === ch);
    }
    if (state.scope.startsWith('tp:')) {
      const num = state.scope.slice(3);
      return all.filter(x => x.topicNum === num);
    }
    return all;
  }

  function ensureRoundOrder() {
    const items = scopedItems();
    const byId = new Map(items.map(x => [x.id, x]));
    const baseIds = state.phase === 'retry'
      ? state.retryIds.filter(id => byId.has(id))
      : items.map(x => x.id);

    if (!baseIds.length) {
      state.phase = 'main';
      state.retryIds = [];
      const fallbackIds = items.map(x => x.id);
      state.order = state.orderMode === 'random' ? shuffle(fallbackIds) : fallbackIds;
      state.results = {};
      state.selected = {};
      state.optionOrders = {};
      state.position = state.order[0] || null;
      return;
    }

    const baseSet = new Set(baseIds);
    const existing = (state.order || []).filter(id => baseSet.has(id));
    if (existing.length !== baseIds.length) {
      state.order = state.orderMode === 'random' ? shuffle(baseIds) : [...baseIds];
    }
    if (!state.position || !baseSet.has(state.position)) {
      state.position = state.order.find(id => !Object.hasOwn(state.results, id)) || state.order[0];
    }
  }

  container.innerHTML = `
<style>
.ped-quiz-card{padding:24px 26px;scroll-margin-top:18px}
.ped-quiz-btn-group{display:inline-flex;align-items:center;gap:8px;flex-wrap:nowrap}
.ped-quiz-num-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:0 0 4px}
.ped-quiz-num-row .question-number{margin:0}
.ped-past-badge{display:inline-flex;align-items:center;padding:3px 8px;border-radius:7px;background:#fdecec;border:1px solid #f2b8b5;color:#c22d2d;font-size:12px;font-weight:820;letter-spacing:-.2px}
.ped-quiz-qtitle{font-size:19px;margin:16px 0 12px;color:#1b314d;letter-spacing:-.4px;line-height:1.45}
.ped-quiz-clue{padding:16px 18px;border:1px solid #dce6f2;border-radius:12px;background:#f8fbff;margin-bottom:18px;display:grid;gap:8px}
.ped-quiz-clue-row{font-size:15.5px;line-height:1.72;color:#20324a;word-break:keep-all;overflow-wrap:anywhere}
.ped-quiz-clue-label{display:inline-block;margin-right:8px;padding:1px 7px;border-radius:6px;background:#e6f0fb;color:#244d83;font-size:12px;font-weight:760;vertical-align:1px}
.ped-quiz-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.ped-quiz-choices.is-long{grid-template-columns:1fr}
.ped-quiz-choice{display:flex;align-items:flex-start;gap:11px;width:100%;min-width:0;min-height:56px;padding:13px 14px;text-align:left;font-size:15px;line-height:1.65;word-break:keep-all;overflow-wrap:anywhere;border:1px solid #d7e2ef;border-radius:11px;background:#fff;color:#202e42;transition:background .12s,border-color .12s}
.ped-quiz-choice:hover:not(:disabled){background:#f2f7fd;border-color:#9cb9dc}
.ped-quiz-choice-num{display:grid;place-items:center;width:26px;height:26px;flex:none;background:#edf2f8;border-radius:7px;color:#577396;font-size:13px;font-weight:780;margin-top:1px}
.ped-quiz-choice:disabled{opacity:1;color:#6c7b8f;background:#fafbfd;cursor:default}
.ped-quiz-choice.is-correct,.ped-quiz-choice.is-correct:disabled{background:#e8f5ec;color:#205f3e;border-color:#6fb488;font-weight:650}
.ped-quiz-choice.is-correct .ped-quiz-choice-num{background:#2d8553;color:#fff}
.ped-quiz-choice.is-wrong,.ped-quiz-choice.is-wrong:disabled{background:#fff0ed;color:#a53c34;border-color:#d47870}
.ped-quiz-choice.is-wrong .ped-quiz-choice-num{background:#c54b41;color:#fff}
.ped-quiz-footer{display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:22px;margin-top:14px;font-size:13px;color:#4d6684;flex-wrap:wrap}
.ped-quiz-exp{white-space:pre-line}
.ped-quiz-note{margin-top:10px;padding:10px 13px;border-radius:9px;background:#f1f6fd;border-left:3px solid #3c70b2;color:#214f8a;font-size:13px;line-height:1.7}
.ped-quiz-banner{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin:14px 0 6px;padding:13px 16px;border-radius:12px;border:1px solid #96d1ab;background:#eaf7ee;color:#1d5e39;font-size:14px;font-weight:750;line-height:1.55}
.ped-quiz-banner.is-retry{border-color:#f0c38e;background:#fff6ea;color:#934d0d}
.ped-quiz-banner-actions{display:flex;align-items:center;gap:6px;flex:none}
.ped-quiz-banner-actions button{min-height:32px;padding:4px 10px;font-size:12px;font-weight:750;border-radius:8px}
@media(max-width:650px){
  .ped-quiz-card{padding:18px 14px}
  .ped-quiz-choices{grid-template-columns:1fr}
  .ped-quiz-choice{font-size:14.5px;padding:11px 12px;min-height:50px}
  .ped-quiz-qtitle{font-size:17px}
}
</style>
<div class="summary-card">
  <div class="summary-title">
    <strong>소아과학 · 표 항목 매칭 객관식</strong>
    <div class="summary-metrics">
      <span data-pq="stage"></span>
      <span data-pq="progress"></span>
      <span data-pq="attempts"></span>
    </div>
  </div>
  <div class="track"><div class="track-fill" data-pq="bar"></div></div>
</div>
<section class="content-card ped-quiz-card">
  <div class="study-head">
    <div>
      <h2>표 항목 매칭 연습</h2>
      <p class="muted" style="font-size:13px">01~32쪽 암기표 항목을 객관식으로 빠르게 대조합니다 · 단축키 1~4, Enter</p>
    </div>
  </div>
  <div class="controls">
    <select data-pq="scope" aria-label="출제 범위">
      <option value="all">전체 범위 (01~32쪽)</option>
      <optgroup label="장별 선택">
        ${chapters.map(ch => `<option value="ch:${esc(ch)}">${esc(ch)}</option>`).join('')}
      </optgroup>
      <optgroup label="주제별 선택">
        ${topics.map(t => {
          const info = TOPIC_STARS[t.num] || { stars: '★', count: 1 };
          return `<option value="tp:${esc(t.num)}">${esc(t.num)}. ${esc(t.title)} ${info.stars} (${info.count}문제)</option>`;
        }).join('')}
      </optgroup>
    </select>
    <select data-pq="direction" aria-label="출제 방향">
      <option value="desc2term">설명 → 항목</option>
      <option value="term2desc">항목 → 설명</option>
    </select>
    <select data-pq="order" aria-label="출제 순서">
      <option value="ordered">순서대로</option>
      <option value="random">무작위</option>
    </select>
    <div class="ped-quiz-btn-group">
      <button class="summary-action" type="button" data-pq="shuffle" title="진도는 유지하고 남은 문제 순서만 변경">⇄ 셔플</button>
      <button class="summary-action" type="button" data-pq="reset" title="현재 범위 처음부터 다시 시작">↺ 새로고침</button>
    </div>
  </div>
  <div class="ped-quiz-banner" data-pq="banner" role="status" aria-live="polite" hidden>
    <span data-pq="banner-text"></span>
    <div class="ped-quiz-banner-actions">
      <button type="button" data-pq="banner-full-reset" hidden>전체 처음부터</button>
      <button type="button" data-pq="banner-close">닫기</button>
    </div>
  </div>
  <div data-pq="body">
    <nav class="bj-number-strip" data-pq="numbers" aria-label="소아과 매칭 문제 번호 바로가기"></nav>
    <div class="question-head">
      <span class="question-count" data-pq="count"></span>
      <div class="question-navigation">
        <button type="button" data-pq="prior">← 이전</button>
        <button type="button" data-pq="forward">다음 →</button>
      </div>
    </div>
    <div class="ped-quiz-num-row">
      <h3 class="question-number" data-pq="number"></h3>
      <span class="ped-past-badge" data-pq="past-badge" hidden>족보</span>
    </div>
    <div class="question-meta" data-pq="meta"></div>
    <h3 class="ped-quiz-qtitle" data-pq="question"></h3>
    <div class="ped-quiz-clue" data-pq="clue"></div>
    <div class="ped-quiz-choices" data-pq="choices"></div>
    <div class="answer-actions">
      <button type="button" data-pq="reveal">정답 보기</button>
      <button type="button" data-pq="open-table">해당 표 보기</button>
      <button class="primary" type="button" data-pq="next" hidden>다음 문제 →</button>
    </div>
    <div class="answer-feedback" data-pq="feedback" aria-live="polite" hidden>
      <h3 data-pq="verdict"></h3>
      <div class="translation ped-quiz-exp" data-pq="explanation"></div>
      <div class="ped-quiz-note" data-pq="note" hidden></div>
    </div>
  </div>
  <div class="ped-quiz-footer">
    <span data-pq="transition" role="status" aria-live="polite"></span>
    <span data-pq="stats" class="question-count"></span>
  </div>
</section>`;

  const $ = name => container.querySelector(`[data-pq="${name}"]`);
  let currentItem = null;
  let currentChoices = [];
  let graded = false;
  let transitionMsg = '';
  let bannerInfo = null; // { text: string, isRetry: boolean }

  function advanceIfFinished() {
    const ids = state.order;
    const allDone = ids.length > 0 && ids.every(id => Object.hasOwn(state.results, id));
    if (!allDone) return false;

    const total = ids.length;
    const correctCount = ids.filter(id => state.results[id] === true).length;
    const pct = Math.round((correctCount / total) * 100);
    const wrong = ids.filter(id => state.results[id] === false);
    const finishedLabel = state.phase === 'retry'
      ? `${state.set}세트 오답 ${state.round}회차`
      : `${state.set}세트`;

    if (wrong.length) {
      state.phase = 'retry';
      state.round = (state.round || 1) + 1;
      state.retryIds = wrong;
      state.order = state.orderMode === 'random' ? shuffle(wrong) : [...wrong];
      state.results = {};
      state.selected = {};
      state.optionOrders = {};
      state.position = state.order[0];
      transitionMsg = `${finishedLabel} 완료 (${correctCount}/${total}, ${pct}%) · 오답 ${wrong.length}문항 다시 학습`;
      bannerInfo = {
        text: `${finishedLabel}가 끝났습니다! (정답 ${correctCount}/${total} · ${pct}%) — 틀린 ${wrong.length}문항을 초기화해 다시 시작합니다.`,
        isRetry: true
      };
    } else {
      state.set = (state.set || 1) + 1;
      state.phase = 'main';
      state.round = 1;
      state.retryIds = [];
      const items = scopedItems();
      state.order = state.orderMode === 'random' ? shuffle(items.map(x => x.id)) : items.map(x => x.id);
      state.results = {};
      state.selected = {};
      state.optionOrders = {};
      state.position = state.order[0] || null;
      transitionMsg = `${finishedLabel} 모두 정답! (${total}/${total}) · ${state.set}세트로 초기화됨`;
      bannerInfo = {
        text: `🎉 ${finishedLabel} 완료! (${total}/${total} 모두 정답) — 문제를 초기화하고 ${state.set}세트를 시작합니다.`,
        isRetry: false
      };
    }
    persist();
    return true;
  }

  function renderNumberStrip(items) {
    const strip = $('numbers');
    strip.replaceChildren();
    const activeSet = new Set(state.order);
    const visible = state.phase === 'retry'
      ? items.filter(x => activeSet.has(x.id))
      : items;

    visible.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      const done = Object.hasOwn(state.results, item.id);
      const selected = currentItem && item.id === currentItem.id;
      btn.className = 'bj-number'
        + (done ? (state.results[item.id] ? ' is-correct' : ' is-wrong') : '')
        + (selected ? ' is-current' : '');
      btn.textContent = String(idx + 1);
      btn.disabled = !activeSet.has(item.id);
      btn.title = `${idx + 1}번 · ${item.topicNum} ${item.topicTitle}`;
      if (selected) btn.setAttribute('aria-current', 'step');
      btn.onclick = () => {
        transitionMsg = '';
        state.position = item.id;
        persist();
        render();
      };
      strip.append(btn);
    });

    const cur = strip.querySelector('[aria-current="step"]');
    if (cur) {
      strip.scrollTo({
        left: Math.max(0, cur.offsetLeft - (strip.clientWidth - cur.offsetWidth) / 2),
        behavior: 'instant'
      });
    }
  }

  function showResult() {
    if (!currentItem) return;
    const isCorrect = state.results[currentItem.id];
    const picked = state.selected[currentItem.id];
    [...$('choices').children].forEach((btn, idx) => {
      btn.disabled = true;
      const val = currentChoices[idx];
      if (cleanText(val) === cleanText(currentItem.answer)) btn.classList.add('is-correct');
      else if (picked !== undefined && cleanText(val) === cleanText(picked)) btn.classList.add('is-wrong');
    });

    const allDoneNow = state.order.length > 0 && state.order.every(id => Object.hasOwn(state.results, id));
    const hasWrongNow = state.order.some(id => state.results[id] === false);
    $('reveal').hidden = true;
    $('next').hidden = false;
    $('next').textContent = allDoneNow
      ? (hasWrongNow ? '세트 완료 · 오답 다시 풀기 →' : '세트 완료 · 초기화 →')
      : '다음 문제 →';
    $('feedback').hidden = false;
    $('verdict').className = isCorrect ? 'feedback-good' : 'feedback-bad';
    $('verdict').textContent = isCorrect
      ? 'O · 정답입니다'
      : (picked === '__reveal__' ? '정답 확인' : 'X · 오답입니다');
    $('explanation').textContent = currentItem.explanation;

    const noteEl = $('note');
    if (currentItem.notes && currentItem.notes.length) {
      noteEl.hidden = false;
      noteEl.innerHTML = currentItem.notes.map(n => `<div>${esc(n)}</div>`).join('');
    } else {
      noteEl.hidden = true;
      noteEl.innerHTML = '';
    }
  }

  function scrollToQuestion() {
    requestAnimationFrame(() => {
      const card = container.querySelector('.ped-quiz-card');
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function scrollToFeedback() {
    requestAnimationFrame(() => {
      const fb = $('feedback');
      if (fb && !fb.hidden) fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function grade(choiceText) {
    if (graded || !currentItem) return;
    const isCorrect = choiceText !== '__reveal__' && cleanText(choiceText) === cleanText(currentItem.answer);
    state.results[currentItem.id] = isCorrect;
    state.selected[currentItem.id] = choiceText;
    state.attempts = (state.attempts || 0) + 1;
    graded = true;
    persist();
    updateMetrics();
    renderNumberStrip(scopedItems());
    showResult();
    scrollToFeedback();
  }

  function updateMetrics() {
    const ids = state.order;
    const done = ids.filter(id => Object.hasOwn(state.results, id)).length;
    const correctCount = ids.filter(id => state.results[id] === true).length;
    $('scope').value = state.scope;
    $('direction').value = state.direction;
    $('order').value = state.orderMode;
    $('stage').textContent = `${state.set}세트` + (state.phase === 'retry' ? ` · 오답 ${state.round}회차` : '');
    $('progress').textContent = `완료 ${done} / ${ids.length}문항`;
    $('attempts').textContent = `누적 ${state.attempts || 0}회`;
    $('bar').style.width = ids.length ? `${(done / ids.length) * 100}%` : '0%';
    $('stats').textContent = done ? `현재 회차 정답률 ${Math.round((correctCount / done) * 100)}% (${correctCount}/${done})` : '';
  }

  function render() {
    ensureRoundOrder();
    const items = scopedItems();
    const byId = new Map(items.map(x => [x.id, x]));

    if (!state.order.length) {
      $('body').hidden = true;
      $('transition').textContent = '선택한 범위에 매칭 문항이 없습니다.';
      updateMetrics();
      return;
    }

    $('body').hidden = false;
    currentItem = byId.get(state.position) || byId.get(state.order[0]);
    state.position = currentItem.id;
    graded = Object.hasOwn(state.results, currentItem.id);

    const cached = state.optionOrders[currentItem.id];
    const allowedSet = new Set([cleanText(currentItem.answer), ...(currentItem.distractorPool || []).map(cleanText)]);
    if (Array.isArray(cached) && cached.length >= 2 && cached.some(c => cleanText(c) === cleanText(currentItem.answer)) && cached.every(c => allowedSet.has(cleanText(c)))) {
      currentChoices = cached;
    } else {
      currentChoices = pickChoices(currentItem);
      state.optionOrders[currentItem.id] = currentChoices;
    }

    updateMetrics();
    renderNumberStrip(items);

    const posIdx = state.order.indexOf(currentItem.id);
    $('count').textContent = `${posIdx + 1} / ${state.order.length}`;
    $('prior').disabled = posIdx <= 0;
    $('forward').disabled = posIdx >= state.order.length - 1;
    $('number').textContent = `${posIdx + 1}번`;
    $('past-badge').hidden = !currentItem.isPast;
    $('meta').textContent = `${currentItem.topicNum}. ${currentItem.topicTitle} · ${currentItem.chapterDetail}`
      + (currentItem.tableCaption ? ` · ${currentItem.tableCaption}` : '');
    $('question').textContent = currentItem.questionText;

    $('clue').innerHTML = currentItem.clueLines
      .map(cl => `<div class="ped-quiz-clue-row"><span class="ped-quiz-clue-label">${esc(cl.label)}</span>${nl2br(cl.value)}</div>`)
      .join('');

    const choicesEl = $('choices');
    const isLong = currentChoices.some(c => c.length > 26 || c.includes('\n'));
    choicesEl.className = 'ped-quiz-choices' + (isLong ? ' is-long' : '');
    choicesEl.replaceChildren();

    currentChoices.forEach((choiceText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ped-quiz-choice';
      btn.innerHTML = `<span class="ped-quiz-choice-num">${idx + 1}</span><span>${nl2br(choiceText)}</span>`;
      btn.onclick = () => grade(choiceText);
      choicesEl.append(btn);
    });

    $('feedback').hidden = true;
    $('next').hidden = true;
    $('next').textContent = '다음 문제 →';
    $('reveal').hidden = false;
    $('transition').textContent = transitionMsg;

    const bannerEl = $('banner');
    if (bannerInfo) {
      bannerEl.hidden = false;
      bannerEl.className = 'ped-quiz-banner' + (bannerInfo.isRetry ? ' is-retry' : '');
      $('banner-text').textContent = bannerInfo.text;
      $('banner-full-reset').hidden = !bannerInfo.isRetry;
    } else {
      bannerEl.hidden = true;
    }

    if (graded) showResult();
  }

  function goNext() {
    transitionMsg = '';
    bannerInfo = null;
    if (advanceIfFinished()) {
      render();
      scrollToQuestion();
      return;
    }
    const idx = state.order.indexOf(currentItem.id);
    const nextUnanswered = state.order.slice(idx + 1).find(id => !Object.hasOwn(state.results, id))
      || state.order.find(id => !Object.hasOwn(state.results, id));
    if (nextUnanswered) {
      state.position = nextUnanswered;
    } else if (idx < state.order.length - 1) {
      state.position = state.order[idx + 1];
    }
    persist();
    render();
    scrollToQuestion();
  }

  function resetCurrentScope() {
    transitionMsg = '';
    bannerInfo = null;
    state.phase = 'main';
    state.round = 1;
    state.retryIds = [];
    state.results = {};
    state.selected = {};
    state.optionOrders = {};
    const items = scopedItems();
    state.order = state.orderMode === 'random' ? shuffle(items.map(x => x.id)) : items.map(x => x.id);
    state.position = state.order[0] || null;
    persist();
    render();
  }

  $('scope').onchange = () => {
    switchScopeOrDirection($('scope').value, state.direction);
  };
  $('direction').onchange = () => {
    switchScopeOrDirection(state.scope, $('direction').value);
  };
  $('order').onchange = () => {
    state.orderMode = $('order').value;
    const doneIds = state.order.filter(id => Object.hasOwn(state.results, id));
    const remainIds = state.order.filter(id => !Object.hasOwn(state.results, id));
    const allIds = scopedItems().map(x => x.id);
    const sortedRemain = allIds.filter(id => remainIds.includes(id));
    state.order = [...doneIds, ...(state.orderMode === 'random' ? shuffle(remainIds) : sortedRemain)];
    if (!Object.hasOwn(state.results, state.position) && remainIds.length) {
      state.position = state.order[doneIds.length];
    }
    persist();
    render();
  };
  $('shuffle').onclick = () => {
    const doneIds = state.order.filter(id => Object.hasOwn(state.results, id));
    const remainIds = state.order.filter(id => !Object.hasOwn(state.results, id));
    if (remainIds.length > 1) {
      state.order = [...doneIds, ...shuffle(remainIds)];
      state.position = state.order[doneIds.length];
      persist();
      render();
    }
  };
  $('reset').onclick = () => {
    state.set = 1;
    resetCurrentScope();
  };
  $('prior').onclick = () => {
    const idx = state.order.indexOf(currentItem.id);
    if (idx > 0) {
      transitionMsg = '';
      state.position = state.order[idx - 1];
      persist();
      render();
      scrollToQuestion();
    }
  };
  $('forward').onclick = () => {
    const idx = state.order.indexOf(currentItem.id);
    if (idx < state.order.length - 1) {
      transitionMsg = '';
      state.position = state.order[idx + 1];
      persist();
      render();
      scrollToQuestion();
    }
  };
  $('reveal').onclick = () => grade('__reveal__');
  $('next').onclick = () => goNext();
  $('banner-close').onclick = () => {
    bannerInfo = null;
    $('banner').hidden = true;
  };
  $('banner-full-reset').onclick = () => {
    state.set = (state.set || 1) + 1;
    resetCurrentScope();
  };
  $('open-table').onclick = () => {
    if (currentItem && typeof onJumpToTable === 'function') {
      onJumpToTable(currentItem.topicNum);
    }
  };

  // 키보드 단축키 (소아과 문제 탭이 활성화되어 보일 때만 동작)
  document.addEventListener('keydown', e => {
    if (container.hidden || !container.offsetParent) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;

    if (!graded && /^[1-4]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < currentChoices.length) {
        e.preventDefault();
        grade(currentChoices[idx]);
      }
    } else if (graded && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      goNext();
    }
  });

  render();

  return {
    openTopic(topicNum) {
      switchScopeOrDirection(`tp:${topicNum}`, state.direction);
      scrollToQuestion();
    }
  };
}

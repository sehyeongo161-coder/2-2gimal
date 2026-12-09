// 족보에 직접 출제된 내용과 같은 범주의 감별 항목만 학습 대상으로 사용한다.
// source의 ID를 유지해 기존 정답·오답 기록을 이어간다.
export function minimalCatalog(source){
 const categories=new Map(source.map(c=>[c.id,c]));
 const pick=(id,indices)=>indices.map(i=>categories.get(id).pairs[i]);
 const whole=id=>categories.get(id).pairs;
 const category=(id,title,pairs,page)=>({id,title,pairs,page:page||categories.get(id)?.page});
 return [
  category('pathogenesis','병기 19조',whole('pathogenesis')),
  category('defense','방어기제',pick('defense',[0,1,2,3,6,8,9,10,12,13,16,17,18])),
  category('consciousness','의식장애',pick('consciousness',[0,1,2,3])),
  category('repetition','반복행동·실행증',[...whole('repetition'),...pick('apraxia',[0,2])],'5–6'),
  category('thought-process','사고과정 장애',[...pick('thought-process',[0,1,2,3,5]),...pick('thought-detail',[4])],8),
  category('thought-content','사고내용 장애',pick('thought-content',[0,1,2,3,12,13])),
  category('eeg','뇌파 종류',whole('eeg')),
  category('tests','진찰·검사',[
   ...pick('tests',[0,1,2,3,4,5,7,8]),
   ...pick('diagnostic-tests',[0,1,2]),
   ...pick('history-order',[0]),
   {id:'history-order-sequence',term:'주소 → 현병력 → 개인력 → 생활력 → 과거병력 → 가족력 → 병전성격',definition:'자료에 제시된 병력조사 순서는?'}
  ],'11–13'),
  category('complementary','보완대체요법',whole('complementary')),
  category('transference','전이와 역전이',pick('transference',[0,1,2,3])),
  category('ethics','생명의료윤리 4대 원칙',whole('ethics')),
  category('classification','정신장애 분류체계',whole('classification')),
  category('affect-mood','공황·불안 감별',pick('affect-mood',[8,9,11,12])),
  category('memory','기억증상 감별',pick('memory',[1,4,5,6])),
  category('etiology','발병원인·담 형성',[
   ...whole('etiology'),
   {id:'phlegm-sequence-whole',term:'칠정내상 → 간기울체 → 화로 전화 → 진액 작열 → 담 형성',definition:'자료에 제시된 칠정내상으로 담이 생기는 기전은?'}
  ],1),
  category('sasang','내경 중심 한의학·사상의학',whole('sasang')),
  {...category('psychiatry-law','법·후견제도(자료 기준)',[
   ...pick('psychiatry-law',[0,1,5]),...whole('guardianship-reasons')
  ],'15–16'),note:'첨부 정리본의 구법·구제도 설명을 기준으로 한 학습 항목입니다.'}
 ].map((c,i)=>({...c,number:i+1}));
}

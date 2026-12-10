export const GAGAM_SPECS = {
  "wen-0-0-1": {
    "add": [
      "천화분"
    ]
  },
  "wen-0-1-1": {
    "add": [
      "마발",
      "현삼",
      "판람근",
      "적작약"
    ]
  },
  "wen-0-2-1": {
    "add": [
      "행인"
    ]
  },
  "wen-0-3-1": {
    "add": [
      "백모근",
      "측백탄",
      "치자탄"
    ],
    "remove": [
      "형개",
      "두시"
    ]
  },
  "wen-0-4-1": {
    "add": [
      "곽향",
      "울금"
    ]
  },
  "wen-0-5-1": {
    "add": [
      "생지황",
      "맥문동"
    ]
  },
  "wen-0-6-1": {
    "add": [
      "지모",
      "황금",
      "황련",
      "치자"
    ]
  },
  "wen-1-0-1": {
    "add": [
      "맥문동",
      "생지황",
      "옥죽",
      "목단피"
    ],
    "remove": [
      "박하",
      "노근"
    ]
  },
  "wen-2-0-1": {
    "add": [
      "황금",
      "과루",
      "절패모"
    ]
  },
  "wen-2-1-1": {
    "add": [
      "사과락",
      "비파엽",
      "울금"
    ]
  },
  "wen-2-2-1": {
    "add": [
      "포공영",
      "금은화",
      "연교"
    ]
  },
  "wen-2-3-1": {
    "add": [
      "백모근",
      "흑탄치"
    ],
    "reduce": [
      "마황"
    ]
  },
  "wen-practice-0-8": {
    "remove": [
      "박하",
      "노근"
    ]
  },
  "wen-practice-1-4": {
    "add": [
      "백모근",
      "흑탄치"
    ],
    "reduce": [
      "마황"
    ]
  }
};
const ALIASES = {
  "천화분": [
    "天花粉"
  ],
  "마발": [
    "馬勃"
  ],
  "현삼": [
    "玄參",
    "원삼",
    "元參"
  ],
  "판람근": [
    "板藍根"
  ],
  "적작약": [
    "赤芍藥",
    "적작",
    "赤芍"
  ],
  "행인": [
    "杏仁"
  ],
  "백모근": [
    "白茅根"
  ],
  "측백탄": [
    "側柏炭"
  ],
  "치자탄": [
    "梔子炭"
  ],
  "형개": [
    "荊芥"
  ],
  "두시": [
    "豆豉",
    "담두시",
    "淡豆豉"
  ],
  "곽향": [
    "藿香"
  ],
  "울금": [
    "鬱金"
  ],
  "생지황": [
    "生地黃",
    "생지",
    "生地"
  ],
  "맥문동": [
    "麥門冬",
    "맥동",
    "麥冬"
  ],
  "지모": [
    "知母"
  ],
  "황금": [
    "黃芩"
  ],
  "황련": [
    "黃連"
  ],
  "치자": [
    "梔子"
  ],
  "박하": [
    "薄荷"
  ],
  "노근": [
    "蘆根"
  ],
  "옥죽": [
    "玉竹"
  ],
  "목단피": [
    "牡丹皮",
    "단피",
    "丹皮"
  ],
  "과루": [
    "瓜蔞"
  ],
  "절패모": [
    "浙貝母"
  ],
  "사과락": [
    "絲瓜絡"
  ],
  "비파엽": [
    "枇杷葉"
  ],
  "포공영": [
    "蒲公英"
  ],
  "금은화": [
    "金銀花",
    "은화",
    "銀花"
  ],
  "연교": [
    "連翹"
  ],
  "흑탄치": [
    "黑炭梔"
  ],
  "마황": [
    "麻黃"
  ],
  "반하": [
    "半夏"
  ],
  "진피": [
    "陳皮"
  ],
  "인삼": [
    "人蔘"
  ],
  "감초": [
    "甘草"
  ],
  "길경": [
    "桔梗"
  ],
  "우방자": [
    "牛蒡子"
  ]
};
const clean = s=>String(s||'').normalize('NFKC').replace(/[\s,，、·ㆍ.。;；()（）/]+/gu,'');
const lexicon=Object.entries(ALIASES).flatMap(([herb,alts])=>[herb,...alts].map(alias=>({herb,alias:clean(alias)}))).sort((a,b)=>b.alias.length-a.alias.length);
export function parseHerbs(text){
 const herbs=new Set(),unknown=[];let value=clean(text);
 while(value){
  const found=lexicon.find(x=>value.startsWith(x.alias));
  if(found){herbs.add(found.herb);value=value.slice(found.alias.length);}
  else {unknown.push(value[0]);value=value.slice(1);}
 }
 return {herbs:[...herbs],unknown:unknown.join('')};
}
export function gradeGagam(id,input){
 const spec=GAGAM_SPECS[id];if(!spec)return null;
 const details=[],labels={add:'+ 추가',remove:'− 제거',reduce:'감량'};
 for(const kind of ['add','remove','reduce']){
  const expected=spec[kind]||[],parsed=parseHerbs(input[kind]);
  const missing=expected.filter(h=>!parsed.herbs.includes(h));
  const extra=parsed.herbs.filter(h=>!expected.includes(h));
  if(missing.length)details.push(labels[kind]+' 누락: '+missing.join('·'));
  if(extra.length)details.push(labels[kind]+' 잘못 입력: '+extra.join('·'));
  if(parsed.unknown)details.push(labels[kind]+' 인식하지 못한 입력: '+parsed.unknown);
 }
 return {correct:details.length===0,details};
}

const SPECS={
 'wen-practice-0-9':{ordered:true,terms:[['상국음','桑菊飮'],['은교산','銀翹散'],['백호탕','白虎湯']]},
 'wen-practice-2-3':{terms:[['대열','大熱'],['대갈','大渴'],['대한출','大汗出','대한','大汗'],['맥홍대','脈洪大','홍대맥','洪大脈','홍대','洪大']]},
 'wen-practice-2-11':{terms:[['승청','升淸','승청지사','升淸止瀉']]},
 'wen-practice-3-5':{terms:[['인삼','人蔘'],['맥문동','麥門冬','맥동','麥冬'],['오미자','五味子'],['익기렴음','익기염음','益氣斂陰']]}
};
const normalize=s=>String(s||'').normalize('NFKC').replace(/(?:구성약재|구성약물|구성|약재|효능|효과|정답|답안)\s*[:：]?/gu,'').replace(/[\s,，、·ㆍ.。;；:：()（）/→➡➜>+＝=\-]+/gu,'');
export function gradeShort(id,input){
 const spec=SPECS[id];if(!spec)return null;
 const terms=spec.terms.map(xs=>xs.map(normalize)),lexicon=terms.flatMap((xs,index)=>xs.map(alias=>({index,alias}))).sort((a,b)=>b.alias.length-a.alias.length);
 let value=normalize(input),unknown='',seen=[];
 while(value){
  const hit=lexicon.find(x=>value.startsWith(x.alias));
  if(hit){if(!seen.includes(hit.index))seen.push(hit.index);value=value.slice(hit.alias.length);}
  else{unknown+=value[0];value=value.slice(1);}
 }
 const details=[],missing=terms.map((_,i)=>i).filter(i=>!seen.includes(i));
 if(missing.length)details.push('누락: '+missing.map(i=>spec.terms[i][0]).join('·'));
 if(unknown)details.push('불필요하거나 인식하지 못한 입력: '+unknown);
 if(spec.ordered&&seen.some((v,i)=>v!==i))details.push('순서: 상국음 → 은교산 → 백호탕');
 return {correct:details.length===0,details};
}
export const SHORT_AUTO_IDS=Object.keys(SPECS);

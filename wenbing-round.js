export function makeRound(ids,{set=1,random=false,shuffle=a=>[...a]}={}){
 const baseIds=[...ids];return {schema:2,baseIds,ids:random?shuffle(baseIds):[...baseIds],answers:{},set,pass:1,phase:'active',notice:''};
}
export function roundFinished(s){return s.ids.length>0&&s.ids.every(id=>Object.hasOwn(s.answers,id));}
export function settleRound(s,{random=false,shuffle=a=>[...a]}={}){
 if(s.phase!=='active'||!roundFinished(s))return false;
 const wrong=s.ids.filter(id=>s.answers[id]===false),previous=s.ids.length;
 if(wrong.length){
  s.notice=(s.pass===1?'첫 회차':'오답 '+(s.pass-1)+'회차')+' 완료 · '+previous+'문제 중 틀린 '+wrong.length+'문제만 다시 풉니다.';
  s.ids=random?shuffle(wrong):wrong;s.answers={};s.pass++;s.phase='active';
 }else{s.phase='done';s.notice=s.set+'세트 완료 · 모든 문제를 맞혔습니다.';}
 return true;
}

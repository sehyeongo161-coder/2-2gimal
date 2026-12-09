import { CATEGORIES } from './neuro-matching-data.js?v=20261210-remove15-11';
export function shuffle(items,random=Math.random){
 const out=[...items];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
const catalog=new Map(CATEGORIES.flatMap(c=>c.pairs.map(p=>[p.id,p])));
const categoryOf=id=>CATEGORIES.find(c=>c.pairs.some(p=>p.id===id));
export function fresh(scope='all',set=1,orderMode='random'){
 const categories=scope==='all'?(orderMode==='ordered'?CATEGORIES:shuffle(CATEGORIES)):CATEGORIES.filter(c=>c.id===scope);
 return {version:3,scope,set,orderMode,phase:'first',round:0,queue:categories.map(c=>({category:c.id,ids:orderMode==='ordered'?c.pairs.map(p=>p.id):shuffle(c.pairs.map(p=>p.id))})),index:0,matched:[],wrong:[],results:{},selectedChoices:{},optionOrders:{},position:null,attempts:0,misses:0};
}
// Keep retained question results when the study catalog is narrowed or categories merge.
export function reconcileCatalog(value){
 if(!value||![2,3].includes(value.version)||!Array.isArray(value.queue)||!value.queue.length||value.queue.some(g=>!g||!Array.isArray(g.ids)))return value;
 const allIds=value.queue.flatMap(g=>g.ids);
 const needsRebase=!['all',...CATEGORIES.map(c=>c.id)].includes(value.scope)||value.queue.some(g=>g.ids.some(id=>categoryOf(id)?.id!==g.category));
 if(!needsRebase)return value;
 const next=structuredClone(value),oldPosition=value.position||value.queue[value.index]?.ids[0];
 let scope=value.scope;
 if(scope!=='all'&&!CATEGORIES.some(c=>c.id===scope)){
  const scopedIds=value.queue.filter(g=>g.category===scope).flatMap(g=>g.ids);
  scope=categoryOf([...scopedIds,...allIds].find(id=>catalog.has(id)))?.id||'all';
 }
 const allowed=CATEGORIES.filter(c=>scope==='all'||c.id===scope),allowedIds=new Set(allowed.flatMap(c=>c.pairs.map(p=>p.id)));
 const results=value.version===2?{}:{...(value.results||{})};
 if(value.version===2){
  for(const g of value.queue.slice(0,value.index))for(const id of g.ids)results[id]=!value.wrong?.includes(id);
  for(const id of value.matched||[])results[id]=!value.wrong?.includes(id);
 }
 let ids=[...new Set(allIds.filter(id=>allowedIds.has(id)))];
 if(value.phase==='first')ids=[...ids,...[...allowedIds].filter(id=>!ids.includes(id))];
 if(!ids.length){
  const reset=fresh(scope,(Number(value.set)||1)+1,value.orderMode);
  reset.attempts=Number(value.attempts)||0;reset.misses=Number(value.misses)||0;return reset;
 }
 const rank=new Map(ids.map((id,i)=>[id,i]));
 next.queue=allowed.map(c=>({category:c.id,ids:c.pairs.filter(p=>rank.has(p.id)).map(p=>p.id)})).filter(g=>g.ids.length);
 if(value.orderMode!=='ordered'){
  for(const g of next.queue)g.ids.sort((a,b)=>rank.get(a)-rank.get(b));
  next.queue.sort((a,b)=>Math.min(...a.ids.map(id=>rank.get(id)))-Math.min(...b.ids.map(id=>rank.get(id))));
 }
 next.version=3;next.scope=scope;
 next.results=Object.fromEntries(Object.entries(results).filter(([id])=>ids.includes(id)));
 next.wrong=(value.wrong||[]).filter(id=>ids.includes(id));
 next.selectedChoices=Object.fromEntries(Object.entries(value.selectedChoices||{}).filter(([id])=>ids.includes(id)));
 next.optionOrders=Object.fromEntries(Object.entries(value.optionOrders||{}).filter(([id])=>ids.includes(id)));
 const target=ids.includes(oldPosition)?oldPosition:ids.find(id=>!Object.hasOwn(next.results,id))||ids[0];
 selectQuestion(next,target);return next;
}
export function restore(value){
 value=reconcileCatalog(value);
 if(!value||![2,3].includes(value.version)||!['all',...CATEGORIES.map(c=>c.id)].includes(value.scope))return fresh();
 const allowed=CATEGORIES.filter(c=>value.scope==='all'||value.scope===c.id);
 const allowedIds=new Set(allowed.flatMap(c=>c.pairs.map(p=>p.id)));
 if(!['first','retry'].includes(value.phase)||!Number.isInteger(value.index)||!Array.isArray(value.queue)||!value.queue.length||value.index<0||value.index>=value.queue.length)return fresh(value.scope);
 if(![value.matched,value.wrong].every(a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(id=>allowedIds.has(id))))return fresh(value.scope);
 const ids=value.queue.flatMap(g=>Array.isArray(g.ids)?g.ids:[]);
 if(new Set(ids).size!==ids.length||value.queue.some(g=>!allowed.some(c=>c.id===g.category)||!Array.isArray(g.ids)||!g.ids.length||g.ids.some(id=>categoryOf(id)?.id!==g.category)))return fresh(value.scope);
 if(value.phase==='first'&&ids.some(id=>!allowedIds.has(id)))return fresh(value.scope);
 if(value.matched.some(id=>!value.queue[value.index].ids.includes(id)))return fresh(value.scope);
 if(!['set','round','attempts','misses'].every(k=>Number.isInteger(value[k])&&value[k]>=0))return fresh(value.scope);
 const restored=structuredClone(value);
 if(value.version===2){
  restored.results={};
  for(const g of value.queue.slice(0,value.index))for(const id of g.ids)restored.results[id]=!value.wrong.includes(id);
  for(const id of value.matched)restored.results[id]=!value.wrong.includes(id);
 }
 restored.orderMode=value.orderMode==='ordered'?'ordered':'random';
 restored.version=3;restored.results ||= {};restored.selectedChoices ||= {};restored.optionOrders ||= {};
 for(const [id,result] of Object.entries(restored.results))if(!ids.includes(id)||typeof result!=='boolean')return fresh(value.scope);
 restored.matched=restored.queue[restored.index].ids.filter(id=>Object.hasOwn(restored.results,id));
 if(!restored.queue[restored.index].ids.includes(restored.position))restored.position=null;
 if(restored.phase==='first'){
  const savedPosition=restored.position||restored.queue[restored.index].ids.find(id=>!Object.hasOwn(restored.results,id))||restored.queue[restored.index].ids[0];
  const queued=new Set(ids);
  for(const category of allowed){
   const missing=category.pairs.filter(p=>!queued.has(p.id)).map(p=>p.id);
   if(!missing.length)continue;
   const group=restored.queue.find(g=>g.category===category.id);
   if(group)group.ids.push(...missing);else restored.queue.push({category:category.id,ids:missing});
  }
  if(restored.orderMode==='ordered'){
   const categoryRank=new Map(CATEGORIES.map((c,i)=>[c.id,i]));
   const pairRank=new Map(CATEGORIES.flatMap(c=>c.pairs).map((p,i)=>[p.id,i]));
   restored.queue.sort((a,b)=>categoryRank.get(a.category)-categoryRank.get(b.category));
   for(const group of restored.queue)group.ids.sort((a,b)=>pairRank.get(a)-pairRank.get(b));
  }
  selectQuestion(restored,savedPosition);
 }
 return restored;
}
export function roundIds(state){return state.queue.flatMap(g=>g.ids);}
export function selectQuestion(state,id){
 const index=state.queue.findIndex(g=>g.ids.includes(id));if(index<0)return false;
 state.index=index;state.position=id;
 state.matched=state.queue[index].ids.filter(id=>Object.hasOwn(state.results,id));
 return true;
}
export function setOrderMode(state,mode){
 state.orderMode=mode==='ordered'?'ordered':'random';
 const categoryRank=new Map(CATEGORIES.map((c,i)=>[c.id,i]));
 const pairRank=new Map(CATEGORIES.flatMap(c=>c.pairs).map((p,i)=>[p.id,i]));
 const groups=state.queue.map(g=>({...g,ids:state.orderMode==='ordered'?[...g.ids].sort((a,b)=>pairRank.get(a)-pairRank.get(b)):shuffle(g.ids)}));
 state.queue=state.orderMode==='ordered'?groups.sort((a,b)=>categoryRank.get(a.category)-categoryRank.get(b.category)):shuffle(groups);
 const target=roundIds(state).find(id=>!Object.hasOwn(state.results,id))||state.position||roundIds(state)[0];
 selectQuestion(state,target);
}
export function current(state){
 const group=state.queue[state.index];
 return {category:CATEGORIES.find(c=>c.id===group.category),pairs:group.ids.map(id=>catalog.get(id))};
}
export function answer(state,id,choice){
 const ids=state.queue[state.index].ids;
 if(!ids.includes(id)||!catalog.has(choice)||state.matched.includes(id))return null;
 state.attempts++;
 state.matched.push(id);
 state.results[id]=id===choice;state.selectedChoices[id]=choice;
 if(id===choice)return true;
 state.misses++;
 if(!state.wrong.includes(id))state.wrong.push(id);
 return false;
}
export function optionsFor(pair,category,previous=[]){
 const seen=new Set([pair.term]);
 const pool=shuffle(category.pairs.filter(p=>p.id!==pair.id&&!seen.has(p.term)&&seen.add(p.term)));
 const distractors=pool.slice(0,3);
 if(pool.length>3&&distractors.every(p=>previous.includes(p.id))){
  const alternative=pool.find(p=>!previous.includes(p.id));
  if(alternative)distractors[distractors.length-1]=alternative;
 }
 return shuffle([pair,...distractors]);
}
export function complete(state){return state.matched.length===state.queue[state.index].ids.length;}
export function advance(state){
 if(!complete(state))return false;
 for(let step=1;step<=state.queue.length;step++){
  const index=(state.index+step)%state.queue.length;
  const pending=state.queue[index].ids.find(id=>!Object.hasOwn(state.results,id));
  if(pending){selectQuestion(state,pending);return 'category';}
 }
 if(state.wrong.length){
  const wrong=new Set(state.wrong);
  const categories=CATEGORIES.filter(c=>c.pairs.some(p=>wrong.has(p.id)));
  state.queue=(state.scope==='all'&&state.orderMode!=='ordered'?shuffle(categories):categories).map(c=>({category:c.id,ids:state.orderMode==='ordered'?c.pairs.filter(p=>wrong.has(p.id)).map(p=>p.id):shuffle(c.pairs.filter(p=>wrong.has(p.id)).map(p=>p.id))}));
  state.index=0;state.matched=[];state.position=null;state.results={};state.selectedChoices={};state.optionOrders={};state.wrong=[];state.phase='retry';state.round++;
  return 'retry';
 }
 const next=fresh(state.scope,state.set+1,state.orderMode);
 next.attempts=state.attempts;next.misses=state.misses;
 Object.assign(state,next);return 'reset';
}

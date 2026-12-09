import { CATEGORIES } from './neuro-matching-data.js';
export function shuffle(items,random=Math.random){
 const out=[...items];
 for(let i=out.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
const catalog=new Map(CATEGORIES.flatMap(c=>c.pairs.map(p=>[p.id,p])));
const categoryOf=id=>CATEGORIES.find(c=>c.pairs.some(p=>p.id===id));
export function fresh(scope='all',set=1){
 const categories=scope==='all'?shuffle(CATEGORIES):CATEGORIES.filter(c=>c.id===scope);
 return {version:1,scope,set,phase:'first',round:0,queue:categories.map(c=>({category:c.id,ids:c.pairs.map(p=>p.id)})),index:0,matched:[],wrong:[],attempts:0,misses:0};
}
export function restore(value){
 if(!value||value.version!==1||!['all',...CATEGORIES.map(c=>c.id)].includes(value.scope))return fresh();
 const allowed=CATEGORIES.filter(c=>value.scope==='all'||value.scope===c.id);
 const allowedIds=new Set(allowed.flatMap(c=>c.pairs.map(p=>p.id)));
 if(!['first','retry'].includes(value.phase)||!Number.isInteger(value.index)||!Array.isArray(value.queue)||!value.queue.length||value.index<0||value.index>=value.queue.length)return fresh(value.scope);
 if(![value.matched,value.wrong].every(a=>Array.isArray(a)&&new Set(a).size===a.length&&a.every(id=>allowedIds.has(id))))return fresh(value.scope);
 const ids=value.queue.flatMap(g=>Array.isArray(g.ids)?g.ids:[]);
 if(new Set(ids).size!==ids.length||value.queue.some(g=>!allowed.some(c=>c.id===g.category)||!Array.isArray(g.ids)||!g.ids.length||g.ids.some(id=>categoryOf(id)?.id!==g.category)))return fresh(value.scope);
 if(value.phase==='first'&&(ids.length!==allowedIds.size||ids.some(id=>!allowedIds.has(id))))return fresh(value.scope);
 if(value.matched.some(id=>!value.queue[value.index].ids.includes(id)))return fresh(value.scope);
 if(!['set','round','attempts','misses'].every(k=>Number.isInteger(value[k])&&value[k]>=0))return fresh(value.scope);
 return structuredClone(value);
}
export function current(state){
 const group=state.queue[state.index];
 return {category:CATEGORIES.find(c=>c.id===group.category),pairs:group.ids.map(id=>catalog.get(id))};
}
export function match(state,left,right){
 const ids=state.queue[state.index].ids;
 if(!ids.includes(left)||!ids.includes(right)||state.matched.includes(left)||state.matched.includes(right))return null;
 state.attempts++;
 if(left===right){state.matched.push(left);return true;}
 state.misses++;
 for(const id of [left,right])if(!state.wrong.includes(id))state.wrong.push(id);
 return false;
}
export function complete(state){return state.matched.length===state.queue[state.index].ids.length;}
export function advance(state){
 if(!complete(state))return false;
 state.index++;state.matched=[];
 if(state.index<state.queue.length)return 'category';
 if(state.wrong.length){
  const wrong=new Set(state.wrong);
  const categories=CATEGORIES.filter(c=>c.pairs.some(p=>wrong.has(p.id)));
  state.queue=(state.scope==='all'?shuffle(categories):categories).map(c=>({category:c.id,ids:c.pairs.filter(p=>wrong.has(p.id)).map(p=>p.id)}));
  state.index=0;state.wrong=[];state.phase='retry';state.round++;
  return 'retry';
 }
 const next=fresh(state.scope,state.set+1);
 next.attempts=state.attempts;next.misses=state.misses;
 Object.assign(state,next);return 'reset';
}

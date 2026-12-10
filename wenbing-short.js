const SPECS={
 'wen-3-6-1':{terms:[['사삼','沙參'],['옥죽','玉竹'],['생감초','감초','生甘草','甘草'],['동상엽','상엽','冬桑葉','桑葉'],['맥문동','맥동','麥門冬','麥冬'],['생편두','백편두','편두','生扁豆','白扁豆'],['천화분','天花粉']]},
 'wen-3-0-1':{terms:[['생석고','석고','生石膏','石膏'],['지모','知母'],['생감초','감초','生甘草','甘草'],['백갱미','갱미','白粳米','粳米']]},
 'wen-3-1-1':{terms:[['인삼','人蔘'],['맥문동','맥동','麥門冬','麥冬'],['오미자','五味子']]},
 'wen-3-2-1':{terms:[['익기렴음','익기염음','益氣斂陰']]},
 'wen-3-3-1':{terms:[['서각','犀角'],['주사','朱砂'],['사향','麝香']]},
 'wen-3-4-1':{terms:[['배즙','이즙','배','梨汁'],['신선한노근즙','선위근즙','선노근즙','생노근즙','노근즙','위근즙','노근','鮮葦根汁'],['맥문동즙','맥동즙','맥문동','麥門冬汁'],['연근즙','우즙','연근','藕汁'],['발제즙','발제','荸薺汁']]},
 'wen-3-5-1':{minimum:3,terms:[['원삼심','현삼심','元參心','玄參心'],['연자심','蓮子心'],['죽엽권심','竹葉卷心'],['연교심','連翹心'],['연심맥동','연심맥문동','連心麥冬']]},
 'wen-4-0-1':{terms:[['금은화','은화','金銀花','銀花'],['연교','連翹'],['박하','薄荷'],['형개','荊芥'],['두시','담두시','豆豉','淡豆豉'],['우방자','牛蒡子'],['길경','桔梗'],['감초','생감초','甘草','生甘草'],['죽엽','竹葉'],['노근','蘆根']]},
 'wen-4-1-1':{terms:[['위경','葦莖'],['의이인','薏苡仁'],['동과인','동과자','冬瓜仁','冬瓜子'],['도인','桃仁']]},
 'wen-4-2-1':{terms:[['생석고','석고','生石膏','石膏'],['생대황','대황','生大黃','大黃'],['행인','杏仁'],['과루피','瓜蔞皮']]},
 'wen-4-3-1':{terms:[['황련','黃連'],['반하','半夏'],['과루','과루실','瓜蔞','瓜蔞實'],['지실','枳實']]},
 'wen-5-0-1':{dosing:true,terms:[['금은화','은화','金銀花','銀花'],['박하','薄荷']]},
 'wen-5-1-1':{dosing:true,terms:[['인삼','人蔘']]},
 'wen-practice-0-9':{ordered:true,terms:[['상국음','桑菊飮'],['은교산','銀翹散'],['백호탕','白虎湯']]},
 'wen-practice-2-3':{terms:[['대열','大熱'],['대갈','大渴'],['대한출','大汗出','대한','大汗'],['맥홍대','脈洪大','홍대맥','洪大脈','홍대','洪大']]},
 'wen-practice-2-11':{terms:[['승청','升淸','승청지사','升淸止瀉']]},
 'wen-practice-3-5':{terms:[['인삼','人蔘'],['맥문동','麥門冬','맥동','麥冬'],['오미자','五味子'],['익기렴음','익기염음','益氣斂陰']]}
};
const normalize=s=>String(s||'').normalize('NFKC').replace(/(?:구성약재|구성약물|구성|약재|효능|효과|정답|답안)\s*[:：]?/gu,'').replace(/[\s,，、·ㆍ.。;；:：()（）/→➡➜>+＝=\-]+/gu,'');
export function gradeShort(id,input,overrideSpec=null){
 const spec=overrideSpec||SPECS[id];if(!spec)return null;
 const terms=spec.terms.map(xs=>xs.map(normalize)),lexicon=terms.flatMap((xs,index)=>xs.map(alias=>({index,alias}))).sort((a,b)=>b.alias.length-a.alias.length);
 let value=normalize(input);if(spec.dosing)value=value.replace(/(?:달인물|달인것|탕하|湯下|탕|湯|물)$/u,'');let unknown='',seen=[];
 while(value){
  const hit=lexicon.find(x=>value.startsWith(x.alias));
  if(hit){if(!seen.includes(hit.index))seen.push(hit.index);value=value.slice(hit.alias.length);}
  else{unknown+=value[0];value=value.slice(1);}
 }
 const details=[],missing=terms.map((_,i)=>i).filter(i=>!seen.includes(i));
 if(spec.minimum){if(seen.length<spec.minimum)details.push('서로 다른 약재 '+spec.minimum+'가지 필요 · 현재 '+seen.length+'가지');}
 else if(missing.length)details.push('누락: '+missing.map(i=>spec.terms[i][0]).join('·'));
 if(unknown)details.push('불필요하거나 인식하지 못한 입력: '+unknown);
 if(spec.ordered&&seen.some((v,i)=>v!==i))details.push('순서: '+spec.terms.map(xs=>xs[0]).join(' → '));
 return {correct:details.length===0,details};
}
export const SHORT_AUTO_IDS=Object.keys(SPECS);

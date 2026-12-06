'use strict';
function encode(order, ranks={}) {
 let s='';
 for(let i=0;i<order.length;i+=2){
  const a=Math.min(5,ranks[order[i]]||0), b=i+1<order.length?Math.min(5,ranks[order[i+1]]||0):0;
  s+=(a*6+b).toString(36);
 }
 return '1'+s.replace(/0+$/,'');
}
function decode(order, str, maxRanks={}) {
 const out={};
 if(typeof str!=='string'||str[0]!=='1'||!/^[0-9a-z]*$/.test(str.slice(1))) return out;
 for(let j=0;j<str.length-1&&j*2<order.length;j++){
  const v=parseInt(str[j+1],36), a=Math.floor(v/6), b=v%6;
  if(a)out[order[j*2]]=Math.min(a,maxRanks[order[j*2]]??a);
  if(b&&j*2+1<order.length)out[order[j*2+1]]=Math.min(b,maxRanks[order[j*2+1]]??b);
 }
 return out;
}
module.exports={encode,decode};

'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const {encode,decode}=require('./codec');
const tree=JSON.parse(fs.readFileSync('data/talents/stormbringer.json','utf8'));
const order=tree.nodes.map(n=>n.k);
const max=Object.fromEntries(order.map(k=>[k,5]));
const sample='1600711000000006000000100100001071182u000001000010000060167c';
const ranks=decode(order,sample,max);
assert.equal(encode(order,ranks),sample,'provided build round-trip');
assert.deepEqual(decode(order,encode(order,{}),max),{});
for(let seed=0;seed<100;seed++){
 const r={}; order.forEach((k,i)=>{const v=(seed*17+i*13)%6;if(v)r[k]=v;});
 assert.deepEqual(decode(order,encode(order,r),max),r);
}
const full=Object.fromEntries(order.map(k=>[k,5]));
assert.deepEqual(decode(order,encode(order,full),max),full);
assert.equal(order.filter(k=>k.startsWith('p')).length,48);
console.log('codec tests passed; nodes='+order.length+' sample ranks='+Object.keys(ranks).length);

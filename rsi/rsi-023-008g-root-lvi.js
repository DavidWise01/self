function run(){
let checks=0;function ck(v){if(!v)throw Error("qualification failed at "+checks);checks++}
const n=56,p=3n**56n,t=2n**56n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(55,k)*2n**BigInt(k)));ck(p-t+(t-1n)+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const offsets=[-361,-360,-1,0,1,360,361],states=[null,-360,-1,0,1,360];
function valid(v){return Array.isArray(v)&&v.length===3&&v.every(Number.isSafeInteger)}
function same(a,b){return a.every((v,i)=>v===b[i])}
function qualify(o,a,b){if(!valid(o)||(a!==null&&!valid(a))||(b!==null&&!valid(b)))return -1;if(a===null||b===null||!same(a,b))return 0;return same(o,a)?1:-1}
let cases=0,accept=0,hold=0,refuse=0,malformed=0,sharedWrong=0;
for(let tick=0;tick<1080;tick++)for(const x of offsets)for(const y of offsets)for(const z of offsets){const o=[tick+x,tick+y,tick+z];for(const u of states)for(const v of states){const A=u===null?null:o.map(k=>k+u),B=v===null?null:o.map(k=>k+v);const expected=u===null||v===null||u!==v?0:u===0?1:-1;const q=qualify(o,A,B);ck(q===expected);ck(q===qualify(o,B,A));if(q===1)accept++;else if(q===0)hold++;else refuse++;cases++}ck(qualify(o,[NaN,0,0],null)===-1);malformed++;ck(qualify(o.map(k=>k+360),o.map(k=>k+360),o.map(k=>k+360))===1);sharedWrong++}
ck(cases===accept+hold+refuse);
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,decisions:{accept,hold,refuse},malformed,sharedWrong,ticks:1080,offsets,states,next:String(p*3n),scope:"Synthetic dual-reference comparison. Shared erroneous references can still accept erroneous observations; real independence and authenticity remain unverified."}
}
console.log(JSON.stringify(run(),null,2));

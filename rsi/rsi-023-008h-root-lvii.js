function run(){
let checks=0;function ck(v){if(!v)throw Error("failed at "+checks);checks++}
const n=57,p=3n**57n,t=2n**57n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(56,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const states=[null,-360,-1,0,1,360],offsets=[-361,-360,-1,0,1,360,361];
function qualify(o,r){if(!Number.isSafeInteger(o)||r.some(x=>x!==null&&!Number.isSafeInteger(x)))return -1;if(r.includes(null)||!r.every(x=>x===r[0]))return 0;return r[0]===o?1:-1}
let cases=0,accept=0,hold=0,refuse=0,majorityOnly=0;
for(const x of states)for(const y of states)for(const z of states){const r=[x,y,z],q=qualify(0,r);const expected=x===null||y===null||z===null||x!==y||y!==z?0:x===0?1:-1;ck(q===expected);ck(q===qualify(0,[z,x,y])&&q===qualify(0,[y,x,z]));if(q===1)accept++;else if(q===0)hold++;else refuse++;if(q===0&&r.filter(v=>v===0).length===2)majorityOnly++;cases++}
let projections=0;for(let tick=0;tick<1080;tick++)for(const d of offsets){const o=tick+d;for(const s of states){const r=s===null?null:o+s;ck(qualify(o,[r,r,r])===(s===null?0:s===0?1:-1));projections++}ck(qualify(o,[o,o,NaN])===-1);ck(qualify(o+360,[o+360,o+360,o+360])===1)}
ck(cases===accept+hold+refuse);const peak=a.reduce((x,y)=>x>y?x:y);
return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,decisions:{accept,hold,refuse},majorityOnly,projections,offsets,states,next:String(p*3n),scope:"Exhaustive abstract reference triples and separate bounded translation tests; not full cross-product enumeration. Independence and authenticity unverified."}
}
console.log(JSON.stringify(run(),null,2));

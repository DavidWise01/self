function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=58,p=3n**58n,t=2n**58n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(57,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
function qualify(o,r,s,w){if(!Number.isSafeInteger(o)||r.length!==3||s.length!==3||r.some(v=>v!==null&&!Number.isSafeInteger(v))||s.some(v=>v!==null&&![0,1,2].includes(v))||![-1,0,1].includes(w))return -1;if(w===-1)return -1;if(w===0||r.includes(null)||s.includes(null)||new Set(s).size!==3||!r.every(v=>v===r[0]))return 0;return r[0]===o?1:-1}
const states=[null,-360,-1,0,1,360],sources=[null,0,1,2];let cases=0,accept=0,hold=0,refuse=0;
for(const x of states)for(const y of states)for(const z of states)for(const u of sources)for(const v of sources)for(const k of sources)for(const w of [-1,0,1]){let r=[x,y,z],s=[u,v,k];let q=qualify(0,r,s,w);let expected=w===-1?-1:w===0||x===null||y===null||z===null||u===null||v===null||k===null||u===v||v===k||u===k||x!==y||y!==z?0:x===0?1:-1;ck(q===expected);ck(q===qualify(0,[z,x,y],[k,u,v],w));ck(q===qualify(0,[y,x,z],[v,u,k],w));if(q===1)accept++;else if(q===0)hold++;else refuse++;cases++}
ck(cases===accept+hold+refuse);ck(qualify(0,[0,0,NaN],[0,1,2],0)===-1);ck(qualify(0,[0,0,0],[0,0,0],1)===0);ck(qualify(360,[360,360,360],[0,1,2],1)===1);
let peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,decisions:{accept,hold,refuse},next:String(p*3n),scope:"Synthetic provenance labels and supplied witness status; no actual source independence or authentication. False labels can still produce acceptance."}}
console.log(JSON.stringify(run(),null,2));

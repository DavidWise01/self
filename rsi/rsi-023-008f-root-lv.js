function run(){
let checks=0;function ck(v){if(!v)throw Error("qualification failed at "+checks);checks++}
const n=55,p=3n**55n,t=2n**55n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(54,k)*2n**BigInt(k)));ck(p-t+(t-1n)+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const offsets=[-361,-360,-1,0,1,360,361],shifts=[-360,-1,1,360];
function qualify(obs,reference){if(obs.some(x=>!Number.isSafeInteger(x)))return -1;if(reference===null)return 0;if(reference.length!==3||reference.some(x=>!Number.isSafeInteger(x)))return -1;return obs.every((v,i)=>v===reference[i])?1:-1}
let cases=0,shifted=0;
for(let tick=0;tick<1080;tick++)for(const x of offsets)for(const y of offsets)for(const z of offsets){const ref=[tick+x,tick+y,tick+z];ck(qualify(ref,ref.slice())===1);ck(qualify(ref,null)===0);for(const s of shifts){const o=ref.map(v=>v+s);ck(o[1]-o[0]===ref[1]-ref[0]&&o[2]-o[1]===ref[2]-ref[1]&&o[0]-o[2]===ref[0]-ref[2]);ck(qualify(o,ref)===-1);shifted++}cases++}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,shifted,ticks:1080,offsets,shifts,next:String(p*3n),scope:"Synthetic trusted absolute reference; common displacement tests only. No independently administered reference or actual clock synchronization."}
}
console.log(JSON.stringify(run(),null,2));

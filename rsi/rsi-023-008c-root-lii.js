function run(){
let checks=0;function ck(x){if(!x)throw Error("qualification failed");checks++}
const n=52,p=3n**52n,t=2n**52n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(51,k)*2n**BigInt(k)));ck(p-t+(t-1n)+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const offsets=[-361,-360,-1,0,1,360,361];
function encode(t,d){const local=t+d,g=Math.floor(local/360);return {g,phase:local-360*g}}
function decode(r,d){return 360*r.g+r.phase-d}
for(let tick=0;tick<1080;tick++)for(const d of offsets){
const r=encode(tick,d),s=encode(tick+1,d);
ck(r.phase>=0&&r.phase<360);ck(decode(r,d)===tick);ck(s.phase===(r.phase+1)%360&&s.g===r.g+(r.phase===359?1:0));
const original=Object.freeze({id:"individual",history:Object.freeze([0,1,-1])});const shared=Object.freeze({tick});const observed={...original,clock:shared};ck(observed.id===original.id&&observed.history===original.history);
}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,ticks:1080,offsets,next:String(p*3n),scope:"Synthetic integer offsets and immutable in-memory references; local generation may be negative relative to chosen epoch. No actual clock synchronization, authority enforcement or independent custody."}
}
console.log(JSON.stringify(run(),null,2));

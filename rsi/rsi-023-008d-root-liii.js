function run(){
let checks=0;function ck(x){if(!x)throw Error("qualification failed at "+checks);checks++}
const n=53,p=3n**53n,t=2n**53n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(52,k)*2n**BigInt(k)));ck(p-t+(t-1n)+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const offsets=[-361,-360,-1,0,1,360,361];
function encode(t){const g=Math.floor(t/360);return [g,t-360*g]}
function decode(r){return 360*r[0]+r[1]}
let cases=0;
for(let tick=0;tick<1080;tick++)for(const x of offsets)for(const y of offsets){
const A=Object.freeze({id:"A",history:Object.freeze([1,0,-1]),clock:Object.freeze(encode(tick+x))});
const B=Object.freeze({id:"B",history:Object.freeze([-1,0,1]),clock:Object.freeze(encode(tick+y))});
const d=y-x;
const ab=encode(decode(A.clock)+d),ba=encode(decode(B.clock)-d);
ck(ab[0]===B.clock[0]&&ab[1]===B.clock[1]);ck(ba[0]===A.clock[0]&&ba[1]===A.clock[1]);ck(decode(ab)-d===decode(A.clock));ck(decode(ba)+d===decode(B.clock));ck(ab[1]>=0&&ab[1]<360&&ba[1]>=0&&ba[1]<360);
const observation=Object.freeze({observer:A.id,subject:B.id,clock:ab});
ck(A.id!==B.id&&A.history!==B.history&&A.history.join(",")==="1,0,-1"&&B.history.join(",")==="-1,0,1"&&observation.subject==="B");cases++;
}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,ticks:1080,offsets,next:String(p*3n),scope:"Bounded synthetic integer offsets and frozen in-memory records; no real synchronization, authentication or authority enforcement."}
}
console.log(JSON.stringify(run(),null,2));

function run(){
let checks=0;function ck(x){if(!x)throw Error("qualification failed");checks++}
const n=51,p=3n**51n,t=2n**51n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(50,k)*2n**BigInt(k)));ck(p-t+(t-1n)+1n===p);ck(2n*((p-1n)/2n)+1n===p);
function qualify(records){let prev=-1;for(const r of records){if(!Number.isInteger(r.tick)||r.tick<0||r.tick>=1080||r.tick<=prev||r.id!=="R"+r.tick||r.parent!==(r.tick===0?null:"R"+(r.tick-1)))return -1;prev=r.tick}return records.length===1080?1:0}
const records=Array.from({length:1080},(_,tick)=>({tick,id:"R"+tick,parent:tick===0?null:"R"+(tick-1)}));
ck(qualify(records)===1);
for(let i=0;i<1080;i++){const g=Math.floor(i/360),phase=i%360;ck(g*360+phase===i);if(i<1079){let j=i+1;ck(Math.floor(j/360)===(phase===359?g+1:g)&&j%360===(phase+1)%360)}ck(qualify(records.filter((_,k)=>k!==i))===0);const changed=records.slice();changed[i]={...changed[i],parent:"WRONG"};ck(qualify(changed)===-1);const mixed=changed.filter((_,k)=>k!==(i+1)%1080);ck(qualify(mixed)===-1)}
for(let i=0;i<1079;i++){let swapped=records.slice();[swapped[i],swapped[i+1]]=[swapped[i+1],swapped[i]];ck(qualify(swapped)===-1)}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,ticks:1080,next:String(p*3n),scope:"Synthetic deterministic IDs and fixed 1080-tick reference, not cryptographic authentication or physical recovery."}
}
console.log(JSON.stringify(run(),null,2));

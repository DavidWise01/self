function run(){
let checks=0;function ck(x){if(!x)throw Error("qualification failed "+checks);checks++}
const n=54,p=3n**54n,t=2n**54n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(53,k)*2n**BigInt(k)));ck(p-t+(t-1n)+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const offsets=[-361,-360,-1,0,1,360,361];function enc(t){let g=Math.floor(t/360);return [g,t-360*g]}function dec(r){return 360*r[0]+r[1]}function qualify(edges){if(edges.some(e=>e!==null&&!Number.isSafeInteger(e)))return -1;if(edges.some(e=>e===null))return 0;return edges.reduce((a,b)=>a+b,0)===0?1:-1}
let cases=0;for(let tick=0;tick<1080;tick++)for(const x of offsets)for(const y of offsets)for(const z of offsets){const A=enc(tick+x),B=enc(tick+y),D=enc(tick+z),ab=y-x,bc=z-y,ca=x-z;ck(ab+bc+ca===0);ck(dec(A)+ab===dec(B));ck(dec(B)+bc===dec(D));ck(dec(D)+ca===dec(A));ck(dec(A)+ab+bc+ca===dec(A));ck([A,B,D].every(r=>r[1]>=0&&r[1]<360));ck(qualify([ab,bc,ca])===1);ck(qualify([ab,bc,ca+1])===-1);ck(qualify([ab,null,ca])===0);cases++}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,ticks:1080,offsets,next:String(p*3n),scope:"Bounded synthetic integer clock offsets and cycle closure; zero-sum consistency does not authenticate evidence or establish actual synchronization."}}
console.log(JSON.stringify(run(),null,2));

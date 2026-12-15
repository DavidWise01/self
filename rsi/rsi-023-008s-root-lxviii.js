function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=68,p=3n**68n,t=2n**68n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(67,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const speeds=[[0n,1n,1n],[3n,4n,5n],[-3n,4n,5n],[5n,12n,13n],[-5n,12n,13n],[8n,15n,17n],[-8n,15n,17n]];
const durations=[1n,2n,60n];const segments=speeds.flatMap(([v,r,h])=>durations.map(k=>[k*h,k*v,k*r]));
function append(history,s){const prev=history[history.length-1];return [...history,[prev[0]+s[0],prev[1]+s[1],prev[2]+s[2]]]}
let cases=0,closed=0;for(const A of segments)for(const B of segments)for(const C of segments){let h=[[0n,0n,0n]];for(const s of [A,B,C]){const old=h;h=append(h,s);ck(old.every((v,i)=>v===h[i]));const q=h[h.length-1],r=h[h.length-2];ck(q[0]>r[0]&&q[2]>r[2]);ck((q[0]-r[0])**2n-(q[1]-r[1])**2n===(q[2]-r[2])**2n)}
const end=h[3],sum=[0,1,2].map(i=>A[i]+B[i]+C[i]);ck(end.every((v,i)=>v===sum[i]));ck(end[0]**2n-end[1]**2n>=end[2]**2n);let back=end;for(const s of [C,B,A])back=back.map((v,i)=>v-s[i]);ck(back.every(v=>v===0n));if(end[1]===0n)closed++;cases++}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,closed,open:cases-closed,segmentTypes:segments.length,next:String(p*3n),scope:"Exact integer piecewise inertial 1+1 dimensional worldlines. Append preserves in-memory prefix references, not durable storage. No continuous acceleration or physical measurements."}}
console.log(JSON.stringify(run(),null,2));

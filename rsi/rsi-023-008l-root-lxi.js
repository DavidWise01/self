function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=61,p=3n**61n,t=2n**61n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(60,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const cycle=1296000;function enc(t){let g=Math.floor(t/cycle),r=t-g*cycle;return [g,Math.floor(r/3600),Math.floor(r%3600/60),r%60]}function dec([g,d,m,s]){return g*cycle+d*3600+m*60+s}
let cases=0,minutes=0,degrees=0,generations=0;
for(let t=-cycle;t<cycle;t++){let r=enc(t),q=enc(t+1);ck(dec(r)===t);ck(r[1]>=0&&r[1]<360&&r[2]>=0&&r[2]<60&&r[3]>=0&&r[3]<60);ck(dec(q)-dec(r)===1);ck(q[3]===(r[3]+1)%60);ck(q[2]===(r[2]+(r[3]===59?1:0))%60);ck(q[1]===(r[1]+(r[2]===59&&r[3]===59?1:0))%360);ck(q[0]===r[0]+(r[1]===359&&r[2]===59&&r[3]===59?1:0));if(r[3]===59)minutes++;if(r[3]===59&&r[2]===59)degrees++;if(r[3]===59&&r[2]===59&&r[1]===359)generations++;cases++}
ck(minutes===43200);ck(degrees===720);ck(generations===2);
let peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),angular_states:String(p*1296000n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,minutes,degrees,generations,next:String(p*3n),scope:"Two complete signed integer angular cycles; no actual clock synchronization, independent custody or external authentication."}}
console.log(JSON.stringify(run(),null,2));

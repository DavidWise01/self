function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=62,p=3n**62n,t=2n**62n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(61,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const cycle=1296000n,periods=[1n,59n,60n,61n,360n,3600n,43200n,86400n];function gcd(a,b){if(a<0n)a=-a;while(b){[a,b]=[b,a%b]}return a}function reduce(n,d){if(d<=0n)throw Error("invalid period");let g=gcd(n,d);return [n/g,d/g]}function project(t,P){return reduce(t*cycle,P)}function inverse([n,d],P){return reduce(n*P,d*cycle)}
let cases=0;for(let t=-3600n;t<=3600n;t++)for(const P of periods){const r=project(t,P),q=inverse(r,P),s=project(t+P,P);ck(q[0]===t&&q[1]===1n);ck(r[0]*P===t*cycle*r[1]);ck(r[1]>0n&&gcd(r[0],r[1])===1n);ck(s[0]*r[1]-r[0]*s[1]===cycle*r[1]*s[1]);cases++}
for(const P of [0n,-1n]){let refused=false;try{project(1n,P)}catch{refused=true}ck(refused)}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,periods:periods.map(String),next:String(p*3n),scope:"Exact rational arithmetic for bounded signed integer seconds and eight positive integer periods. Uniform rotation, common zero origin assumed; no physical synchronization or external authentication."}}
console.log(JSON.stringify(run(),null,2));

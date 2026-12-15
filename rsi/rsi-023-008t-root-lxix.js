function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=69,p=3n**69n,t=2n**69n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(68,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const speeds=[[0n,1n,1n],[3n,4n,5n],[-3n,4n,5n],[5n,12n,13n],[-5n,12n,13n],[8n,15n,17n],[-8n,15n,17n]],divisions=[1,2,3,4,5,6,10,12,15,20,30,60];let cases=0,children=0;
for(const [v,r,h] of speeds)for(let k=1n;k<=60n;k++)for(const count of divisions){const parent=Object.freeze([60n*k*h,60n*k*v,60n*k*r]);let sum=[0n,0n,0n];const d=BigInt(count);const child=parent.map(x=>x/d);for(let j=0;j<count;j++){ck(child[0]>0n&&child[2]>0n);ck(child[0]**2n-child[1]**2n===child[2]**2n);ck(child[1]*parent[0]===parent[1]*child[0]);sum=sum.map((x,i)=>x+child[i]);children++}ck(sum.every((x,i)=>x===parent[i]));ck(Object.isFrozen(parent));ck(sum[0]**2n-sum[1]**2n===sum[2]**2n);cases++}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,children,divisions,next:String(p*3n),scope:"Exact equal subdivisions of bounded inertial segments; frozen in-memory parent only, no durable ancestry or arbitrary accelerated trajectories."}}
console.log(JSON.stringify(run(),null,2));

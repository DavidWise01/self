function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=67,p=3n**67n,t=2n**67n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(66,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const speeds=[[0n,1n,1n],[3n,4n,5n],[4n,3n,5n],[5n,12n,13n],[12n,5n,13n],[8n,15n,17n],[15n,8n,17n]];
let cases=0,equal=0,different=0;
for(const [v,r,h] of speeds){ck(v*v+r*r===h*h&&r>0n);for(let k=1n;k<=3600n;k++)for(const sign of [-1n,1n]){const leg=k*h,T=2n*leg,x=sign*k*v,proper=2n*k*r;ck(x-x===0n);ck(leg*leg-x*x===(k*r)**2n);ck(proper*h===T*r);ck(proper<=T);ck((proper===T)===(v===0n));ck(4n*(leg*leg-x*x)===proper*proper);cases++;if(proper===T)equal++;else different++}}
ck(equal+different===cases);
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,equal,different,speeds:speeds.map(v=>v.map(String)),next:String(p*3n),scope:"Exact integer Pythagorean speed fixtures, symmetric two-leg worldlines, instantaneous reversal idealization. No physical clock measurements or curved spacetime."}}
console.log(JSON.stringify(run(),null,2));

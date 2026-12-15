function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=63,p=3n**63n,t=2n**63n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(62,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a}
function rat(n,d=1n){if(!d)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]}
function add(x,y){return rat(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function mul(x,y){return rat(x[0]*y[0],x[1]*y[1])}
function eq(x,y){return x[0]===y[0]&&x[1]===y[1]}
function apply(f,x){return add(mul(f[0],x),f[1])}
function compose(f,g){return [mul(f[0],g[0]),add(mul(f[0],g[1]),f[1])]}
function inv(f){let s=rat(f[0][1],f[0][0]);return [s,mul(rat(-f[1][0],f[1][1]),s)]}
const scales=[rat(-2n),rat(-1n),rat(1n,2n),rat(1n),rat(2n)],offsets=[-360n,-1n,0n,1n,360n];const frames=scales.flatMap(s=>offsets.map(o=>[s,rat(o)]));let cases=0;
for(let x=-60n;x<=60n;x++)for(const f of frames)for(const g of frames){let r=rat(x),u=apply(g,apply(f,r)),h=compose(g,f);ck(eq(u,apply(h,r)));ck(eq(apply(inv(h),u),r));ck(eq(apply(inv(f),apply(inv(g),u)),r));cases++}
let nested=0;for(let x=-60n;x<=60n;x++)for(let i=0;i<frames.length;i++){let fs=Array.from({length:5},(_,j)=>frames[(i+j*7)%frames.length]);let r=rat(x),u=r,h=[rat(1n),rat(0n)];for(const f of fs){u=apply(f,u);h=compose(f,h)}ck(eq(u,apply(h,r)));for(const f of fs.slice().reverse())u=apply(inv(f),u);ck(eq(u,r));nested++}
let rejected=false;try{inv([rat(0n),rat(1n)])}catch{rejected=true}ck(rejected);
let peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,nested,next:String(p*3n),scope:"Exact rational one-dimensional affine maps; exhaustive bounded pair tests, selected five-link chains. No physical orbital dynamics or external authentication."}}
console.log(JSON.stringify(run(),null,2));

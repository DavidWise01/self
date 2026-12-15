function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=66,p=3n**66n,t=2n**66n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(65,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const boosts=[[1n,0n,1n],[5n,3n,4n],[5n,-3n,4n],[13n,12n,5n],[13n,-12n,5n],[17n,8n,15n],[17n,-8n,15n]];
function norm(v){return v[0]**2n-v[1]**2n-v[2]**2n-v[3]**2n}
function apply(v,axis,[g,h,d]){const out=v.map(x=>x*d);out[0]=g*v[0]-h*v[axis];out[axis]=g*v[axis]-h*v[0];return out}
let cases=0,classes={timelike:0,null:0,spacelike:0};for(const B of boosts){const [g,h,d]=B;ck(g*g-h*h===d*d&&g>0n&&d>0n);for(let axis=1;axis<=3;axis++)for(let w=-3n;w<=3n;w++)for(let x=-3n;x<=3n;x++)for(let y=-3n;y<=3n;y++)for(let z=-3n;z<=3n;z++){const v=[w,x,y,z],u=apply(v,axis,B),back=apply(u,axis,[g,-h,d]),s=norm(v),sp=norm(u);ck(sp===s*d*d);ck(back.every((k,i)=>k===v[i]*d*d));ck((sp>0n)===(s>0n)&&(sp<0n)===(s<0n));ck(s<0n||w===0n||(u[0]>0n)===(w>0n));classes[s>0n?"timelike":s<0n?"spacelike":"null"]++;cases++}}
ck(classes.timelike+classes.null+classes.spacelike===cases);
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,classes,boosts:boosts.map(b=>b.map(String)),next:String(p*3n),scope:"Exact rational axis-aligned boosts on bounded integer displacement vectors. Numerators retain a common denominator. Null count includes zero vector. Flat spacetime only; no physical measurements, curved metric or external authentication."}}
console.log(JSON.stringify(run(),null,2));

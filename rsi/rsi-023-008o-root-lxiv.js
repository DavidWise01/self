function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=64,p=3n**64n,t=2n**64n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(63,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),tr=m=>m[0].map((_,i)=>m.map(r=>r[i])),mv=(m,v)=>m.map(r=>dot(r,v)),mm=(a,b)=>a.map(r=>tr(b).map(c=>dot(r,c))),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b),I=[[1,0,0],[0,1,0],[0,0,1]];
function det(m){return m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0])}
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],rot=[],mir=[];
for(const q of perms)for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){const m=q.map((j,i)=>[0,1,2].map(k=>k===j?[x,y,z][i]:0));ck(eq(mm(tr(m),m),I));(det(m)===1?rot:mir).push(m)}
ck(rot.length===24&&mir.length===24);ck(new Set(rot.map(JSON.stringify)).size===24);
for(const r of rot)for(const s of rot){const m=mm(r,s);ck(det(m)===1&&rot.some(v=>eq(v,m)))}
const vectors=[];for(let x=-2;x<=2;x++)for(let y=-2;y<=2;y++)for(let z=-2;z<=2;z++)vectors.push([x,y,z]);
const offsets=[];for(const x of [-60,0,60])for(const y of [-60,0,60])for(const z of [-60,0,60])offsets.push([x,y,z]);
let cases=0;for(const r of rot)for(const b of offsets)for(const v of vectors){const u=add(mv(r,v),b),d=sub(u,b);ck(eq(mv(tr(r),d),v));ck(dot(d,d)===dot(v,v));ck(eq(add(mv(r,[0,0,0]),b),b));cases++}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,rotations:rot.length,reflections:mir.length,vectors:vectors.length,offsets:offsets.length,next:String(p*3n),scope:"Exact integer signed permutation matrices and bounded translations; no general continuous rotations, physical dynamics or independent authentication."}}
console.log(JSON.stringify(run(),null,2));

function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=65,p=3n**65n,t=2n**65n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(64,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),tr=m=>m[0].map((_,i)=>m.map(r=>r[i])),mv=(m,v)=>m.map(r=>dot(r,v)),add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),eq=(a,b)=>a.every((v,i)=>v===b[i]),mul=(v,t)=>v.map(x=>x*t);
const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]],rot=[];
for(const q of perms)for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){let parity=1;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(q[i]>q[j])parity=-parity;if(parity*x*y*z===1)rot.push(q.map((j,i)=>[0,1,2].map(k=>k===j?[x,y,z][i]:0)))}
ck(rot.length===24);
const vectors=[];for(const x of [-1,0,1])for(const y of [-1,0,1])for(const z of [-1,0,1])vectors.push([x,y,z]);
const times=[-360,-1,0,1,360],offsets=[-60,0,60];let cases=0;
for(const R of rot)for(const v of vectors)for(const x of vectors)for(const t of times)for(const tau of offsets){const b=[tau,-tau,0],tp=t+tau, xp=add(add(mv(R,x),mul(v,t)),b),back=tp-tau;ck(back===t);ck(eq(mv(tr(R),sub(sub(xp,mul(v,back)),b)),x));const y=add(x,[1,-1,1]),yp=add(add(mv(R,y),mul(v,t)),b);ck(dot(sub(yp,xp),sub(yp,xp))===3);ck(tp+1-tp===1);cases++}
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,rotations:24,velocities:27,positions:27,times,offsets,next:String(p*3n),scope:"Bounded exact integer Galilean-style affine model. Spatial offsets tied to temporal offset in fixtures; no Lorentz invariance, physical measurements or independent authentication."}}
console.log(JSON.stringify(run(),null,2));

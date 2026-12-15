'use strict';
function qualify(){
 const stats={checks:0,constructed:0,exhaustive:0,grids:0,vertices:0};
 function ck(x){stats.checks++;if(!x)throw Error("invariant "+stats.checks)}
 function grid(w,h){
 const n=w*h, idx=(x,y)=>((y+h)%h)*w+(x+w)%w, ids=Array.from({length:n},(_,i)=>i);
 const U=ids.map(i=>idx(i%w+1,Math.floor(i/w))), L=ids.map(i=>idx(i%w-1,Math.floor(i/w))), R=ids.map(i=>idx(i%w,Math.floor(i/w)+1)), D=ids.map(i=>idx(i%w,Math.floor(i/w)-1));
 const exact=f=>[ids.map(i=>f[U[i]]-f[i]),ids.map(i=>f[R[i]]-f[i])];
 const coexact=g=>[ids.map(i=>g[i]-g[D[i]]),ids.map(i=>g[L[i]]-g[i])];
 const curl=a=>ids.map(i=>a[0][i]+a[1][U[i]]-a[0][R[i]]-a[1][i]);
 const adj=a=>ids.map(i=>a[0][L[i]]-a[0][i]+a[1][D[i]]-a[1][i]);
 const sum=a=>a.reduce((s,v)=>s+v,0), dot=(a,b)=>sum(ids.map(i=>a[0][i]*b[0][i]+a[1][i]*b[1][i]));
 const add=(a,b,c)=>[0,1].map(j=>ids.map(i=>a[j][i]+b[j][i]+c[j][i]));
 function verify(a,e,c,k){
  ck(dot(e,c)===0);ck(dot(e,k)===0);ck(dot(c,k)===0);
  ck(dot(a,a)===dot(e,e)+dot(c,c)+dot(k,k));
  const z=add(e,c,k), ce=curl(e), ac=adj(c), ch=curl(k), ah=adj(k), ca=curl(a), cc=curl(c), aa=adj(a), ae=adj(e);
  for(const i of ids){ck(z[0][i]===a[0][i]);ck(z[1][i]===a[1][i]);ck(ce[i]===0);ck(ac[i]===0);ck(ch[i]===0);ck(ah[i]===0);ck(ca[i]===cc[i]);ck(aa[i]===ae[i]);}
  for(let j=0;j<2;j++){ck(sum(e[j])===0);ck(sum(c[j])===0);ck(n*k[j][0]===sum(a[j]));ck(k[j].every(v=>v===k[j][0]));}
  stats.vertices+=n;
 }
 return {ids,n,exact,coexact,curl,adj,add,sum,verify};
 }
 for(let h=2;h<=12;h++)for(let w=2;w<=12;w++){
 const g=grid(w,h);stats.grids++;
 for(let s=0;s<60;s++){
 const f=g.ids.map(i=>((i*17+s*31+i*i*3+s*i*7)%47)-23);
 const b=g.ids.map(i=>((i*29+s*11+i*i*5+s*i*13)%53)-26);
 const e=g.exact(f),c=g.coexact(b),k=[g.ids.map(()=>s%9-4),g.ids.map(()=>s%11-5)];
 const a=g.add(e,c,k);g.verify(a,e,c,k);stats.constructed++;
 }}
 const g=grid(2,2);
 // Walsh eigenvectors for the periodic 2x2 Laplacian. Eigenvalues 4,4,8.
 // Solve L p = rhs, returning 32*p exactly, without floating point.
 function poisson32(rhs){
 ck(g.sum(rhs)===0);
 const modes=[[1,-1,1,-1],[1,1,-1,-1],[1,-1,-1,1]];
 return g.ids.map(i=>modes.reduce((v,m,j)=>v+m[i]*g.sum(m.map((x,k)=>x*rhs[k]))*(j===2?1:2),0));
 }
 for(let t=0;t<3**8;t++){
 let q=t;const a=[[],[]];for(let j=0;j<2;j++)for(let i=0;i<4;i++){a[j].push(q%3-1);q=Math.floor(q/3);}
 const e=g.exact(poisson32(g.adj(a))),c=g.coexact(poisson32(g.curl(a)));
 const k=a.map(v=>g.ids.map(()=>8*g.sum(v))), scaled=a.map(v=>v.map(x=>32*x));
 g.verify(scaled,e,c,k);stats.exhaustive++;
 }
 const n=81n,pop=3n**n,hold=2n**n-1n,refuse=pop-hold-1n;
 let bin=1n,total=0n,even=0n,odd=0n,peak=0n,peak_indices=[];
 for(let i=0n;i<=n;i++){const v=bin*2n**i;total+=v;if(i%2n)odd+=v;else even+=v;if(v>peak){peak=v;peak_indices=[Number(i)]}else if(v===peak)peak_indices.push(Number(i));if(i<n)bin=bin*(n-i)/(i+1n);}
 ck(total===pop);ck(odd-even===1n);ck(pop===443426488243037769948249630619149892803n);ck(pop===27n**27n);ck(refuse+hold+1n===pop);ck(peak_indices.join(",")==="54");
 return {root:81,population:String(pop),refuse:String(refuse),hold:String(hold),accept:"1",mirror_pairs:String((pop-1n)/2n),peak:String(peak),peak_indices, ...stats,next:String(pop*3n),scope:"Constructed integer Hodge fields on 121 periodic grids; exhaustive arbitrary ternary 1-cochains on 2x2 periodic grid solved exactly with scaled Walsh inversion. No universal computational solver or physical claims."};
}
console.log(JSON.stringify(qualify(),null,2));

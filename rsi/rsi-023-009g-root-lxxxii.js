'use strict';
function qualify(){
 let checks=0, grids=0,modes=0,fixtures=0,zero=0,edgeZero=0,vertexObservations=0,maxError=0,minGap=Infinity;
 const ck=(q)=>{checks++;if(!q)throw Error("failed "+checks)};
 const near=(a,b)=>{let err=Math.abs(a-b);maxError=Math.max(maxError,err);ck(err<=1e-8*Math.max(1,Math.abs(a),Math.abs(b)))};
 const sum=a=>a.reduce((x,y)=>x+y,0),dot=(a,b)=>sum(a.map((x,i)=>x*b[i]));
 for(let h=2;h<=12;h++)for(let w=2;w<=12;w++){
  grids++;const n=w*h,ids=Array.from({length:n},(_,i)=>i),at=(x,y)=>((y+h)%h)*w+(x+w)%w;
  const U=ids.map(i=>at(i%w+1,Math.floor(i/w))),L=ids.map(i=>at(i%w-1,Math.floor(i/w))),R=ids.map(i=>at(i%w,Math.floor(i/w)+1)),D=ids.map(i=>at(i%w,Math.floor(i/w)-1));
  const lap=f=>ids.map(i=>4*f[i]-f[U[i]]-f[L[i]]-f[R[i]]-f[D[i]]);
  const grad=f=>[ids.map(i=>f[U[i]]-f[i]),ids.map(i=>f[R[i]]-f[i])];
  const adj=a=>ids.map(i=>a[0][L[i]]-a[0][i]+a[1][D[i]]-a[1][i]);
  const curl=a=>ids.map(i=>a[0][i]+a[1][U[i]]-a[0][R[i]]-a[1][i]);
  const curlAdj=b=>[ids.map(i=>b[i]-b[D[i]]),ids.map(i=>b[L[i]]-b[i])];
  const basis=ids.map(m=>{const k=m%w,l=Math.floor(m/w),lambda=4*Math.sin(Math.PI*k/w)**2+4*Math.sin(Math.PI*l/h)**2;const theta=ids.map(i=>2*Math.PI*(k*(i%w)/w+l*Math.floor(i/w)/h));return {lambda,c:theta.map(Math.cos),s:theta.map(Math.sin)}});
  const lambda=basis.map(b=>b.lambda);
  near(sum(lambda),4*n);near(sum(lambda.map(x=>x*x)),sum(ids.map(i=>{const row=ids.map(j=>4*(i===j)-Number(U[i]===j)-Number(L[i]===j)-Number(R[i]===j)-Number(D[i]===j));return dot(row,row)})));
  const z=lambda.filter(x=>x<1e-12).length;ck(z===1);zero+=z;edgeZero+=2*z;minGap=Math.min(minGap,...lambda.filter(x=>x>1e-12));
  for(const b of basis){modes++;ck(b.lambda>=0&&b.lambda<=8+1e-12);const lc=lap(b.c),ls=lap(b.s);for(const i of ids){near(lc[i],b.lambda*b.c[i]);near(ls[i],b.lambda*b.s[i]);}near(dot(b.c,b.c)+dot(b.s,b.s),n);}
  for(let s=0;s<24;s++){
   const f=ids.map(i=>((i*17+s*13+i*i*3+s*i*7)%31)-15),g=ids.map(i=>((i*29+s*19+i*i*5+s*i*11)%37)-18);
   const a=[f,g],d=grad(adj(a)),c=curlAdj(curl(a)),lf=lap(f),lg=lap(g);
   const e=grad(f);ck(sum(lf)===0);ck(sum(lg)===0);ck(dot(f,lf)===dot(e[0],e[0])+dot(e[1],e[1]));
   ck(dot(f,lf)+dot(g,lg)===dot(adj(a),adj(a))+dot(curl(a),curl(a)));
   for(const i of ids){ck(d[0][i]+c[0][i]===lf[i]);ck(d[1][i]+c[1][i]===lg[i]);}
   const fc=basis.map(b=>dot(f,b.c)),fs=basis.map(b=>dot(f,b.s));
   const gc=basis.map(b=>dot(g,b.c)),gs=basis.map(b=>dot(g,b.s));
   const energies=ids.map(m=>(fc[m]**2+fs[m]**2+gc[m]**2+gs[m]**2)/n);
   near(sum(energies),dot(f,f)+dot(g,g));near(dot(f,lf)+dot(g,lg),sum(energies.map((v,m)=>v*lambda[m])));
   near(energies[0],(sum(f)**2+sum(g)**2)/n);
   for(const i of ids){
     near(sum(basis.map((b,m)=>fc[m]*b.c[i]+fs[m]*b.s[i]))/n,f[i]);
     near(sum(basis.map((b,m)=>gc[m]*b.c[i]+gs[m]*b.s[i]))/n,g[i]);
   } fixtures++;vertexObservations+=n;
  }
 }
 const n=82n,pop=3n**n,hold=2n**n-1n,refuse=pop-hold-1n;
 let b=1n,total=0n,even=0n,odd=0n,peak=0n,peak_indices=[];
 for(let k=0n;k<=n;k++){const v=b*2n**k;total+=v;if(k%2n)odd+=v;else even+=v;if(v>peak){peak=v;peak_indices=[Number(k)]}else if(v===peak)peak_indices.push(Number(k));if(k<n)b=b*(n-k)/(k+1n);}
 ck(total===pop);ck(even-odd===1n);ck(pop===1330279464729113309844748891857449678409n);ck(refuse+hold+1n===pop);ck(peak_indices.join(",")==="55");
 return {root:82,population:String(pop),refuse:String(refuse),hold:String(hold),accept:"1",mirror_pairs:String((pop-1n)/2n),peak:String(peak),peak_indices,checks,grids,modes,fixtures,zero,edgeZero,vertexObservations,maxError,minGap,next:String(pop*3n),scope:"Periodic rectangular lattices 2..12 along each axis. Exact integer spatial Hodge operator and energy identities; numerical Fourier eigenmodes, Parseval, inversion and spectral energy with relative/absolute tolerance 1e-8. No physical or universal numerical claim."};
}
console.log(JSON.stringify(qualify(),null,2));

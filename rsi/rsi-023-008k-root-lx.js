function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=60,p=3n**60n,t=2n**60n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(59,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
function enc(t){let g=Math.floor(t/360),r=t-360*g;return [g,Math.floor(r/60),r%60]}
function dec([g,s,u]){return 360*g+60*s+u}
let ticks=0,sectorRollovers=0,generationRollovers=0;for(let k=-3600;k<3600;k++){let r=enc(k),s=enc(k+1);ck(dec(r)===k);ck(r[1]>=0&&r[1]<6&&r[2]>=0&&r[2]<60);ck(dec(s)-dec(r)===1);ck(s[2]===(r[2]+1)%60);ck(s[1]===(r[1]+(r[2]===59?1:0))%6);ck(s[0]===r[0]+(r[1]===5&&r[2]===59?1:0));if(r[2]===59)sectorRollovers++;if(r[1]===5&&r[2]===59)generationRollovers++;ticks++}
function converge(v){return Math.min(...v)}
let decisions={accept:0,hold:0,refuse:0};for(let x of [-1,0,1])for(let y of [-1,0,1])for(let z of [-1,0,1]){let q=converge([x,y,z]);ck(q===(x===-1||y===-1||z===-1?-1:x===0||y===0||z===0?0:1));ck(q===converge([z,x,y]));decisions[q===1?"accept":q===0?"hold":"refuse"]++}
ck(decisions.accept+decisions.hold+decisions.refuse===27);
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),accept:"1",mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,ticks,sectorRollovers,generationRollovers,decisions,next:String(p*3n),scope:"Bounded signed integer temporal coordinates and symbolic gate judgments; no external authenticity, custody or actual clock synchronization."}}
console.log(JSON.stringify(run(),null,2));

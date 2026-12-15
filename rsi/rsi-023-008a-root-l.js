// Root L: standalone Node.js verifier
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
function qualify(old,received){if(!Array.isArray(received))return -1;let j=-1;for(const item of received){if(!Array.isArray(item)||item.length!==2)return -1;const k=old.findIndex(x=>x[0]===item[0]);if(k<=j||k<0||old[k][1]!==item[1])return -1;j=k}return received.length===old.length?1:0}
let a=[3n],checks=0; function ck(v){if(!v)throw Error("qualification failed");checks++}
for(let i=1;i<50;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
const p=3n**50n,t=2n**50n;ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(49,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
for(const x of [-1,0,1])for(const y of [-1,0,1])for(const z of [-1,0,1]){const old=[["origin",0],["observation",1],["parent",0],["A",x],["B",y],["decision",Math.min(x,y,z)]];ck(qualify(old,JSON.parse(JSON.stringify(old)))===1);for(let i=0;i<6;i++){const short=old.filter((_,j)=>j!==i);ck(qualify(old,short)===0);for(let j=0;j<5;j++){const changed=short.map(v=>[...v]);changed[j][1]+=10;ck(qualify(old,changed)===-1)}}ck(qualify(old,null)===-1)}
for(const r of [-1,0,1])for(const s of [-1,0,1])for(const w of [-1,0,1]){const q=Math.min(r,s,w);ck((q===1)===(r===1&&s===1&&w===1));ck((q===-1)===[r,s,w].includes(-1));ck(q===Math.min(w,s,r))}
console.log(checks+" assertions passed");

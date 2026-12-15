function run(){
let checks=0;function ck(v){if(!v)throw Error("failed "+checks);checks++}
const n=59,p=3n**59n,t=2n**59n;let a=[3n];for(let i=1;i<n;i++){let b=Array(i+1).fill(0n);a.forEach((v,k)=>{b[k]+=v;b[k+1]+=2n*v});a=b}
function C(n,k){let v=1n;for(let i=1;i<=k;i++)v=v*BigInt(n-i+1)/BigInt(i);return v}
ck(a.reduce((x,y)=>x+y,0n)===p);ck(a.every((v,k)=>v===3n*C(58,k)*2n**BigInt(k)));ck(p-t+t-1n+1n===p);ck(2n*((p-1n)/2n)+1n===p);
function qualify(g,refs){let missing=false,cycle=false;function walk(v,path,out){if(path.has(v)){cycle=true;return}if(!Object.hasOwn(g,v)){missing=true;return}if(out.has(v))return;out.add(v);const q=new Set(path);q.add(v);for(const u of g[v])walk(u,q,out)}
const sets=refs.map(v=>{let s=new Set();walk(v,new Set(),s);return s});if(cycle)return -1;if(missing)return 0;for(let i=0;i<sets.length;i++)for(let j=i+1;j<sets.length;j++)if([...sets[i]].some(v=>sets[j].has(v)))return 0;return 1}
const states=[0,1,2,3,4,5];let cases=0,decisions={accept:0,hold:0,refuse:0};for(const x of states)for(const y of states)for(const z of states){const v=[x,y,z],g={O0:[],O1:[],O2:[]};for(let i=0;i<3;i++){const r="R"+i,m="M"+i;g[r]=[m];g[m]=v[i]<3?["O"+v[i]]:v[i]===3?["O0","O1"]:v[i]===4?["UNKNOWN"]: [r]}
const roots=v.map(k=>k<3?[k]:k===3?[0,1]:[]);const expected=v.includes(5)?-1:v.includes(4)?0:roots.flat().length===new Set(roots.flat()).size?1:0;const q=qualify(g,["R0","R1","R2"]);ck(q===expected);ck(q===qualify(g,["R2","R0","R1"]));ck(q===qualify(g,["R1","R0","R2"]));decisions[q===1?"accept":q===0?"hold":"refuse"]++;cases++}
ck(cases===decisions.accept+decisions.hold+decisions.refuse);
const peak=a.reduce((x,y)=>x>y?x:y);return {root:n,population:String(p),refuse:String(p-t),hold:String(t-1n),mirror_pairs:String((p-1n)/2n),phase_states:String(p*360n),peak:String(peak),peak_indices:a.flatMap((v,k)=>v===peak?[k]:[]),counts:a.map(String),checks,cases,decisions,next:String(p*3n),scope:"Synthetic graph fixtures with three references and six ancestry states; graph completeness and real-world independence not established."}}
console.log(JSON.stringify(run(),null,2));

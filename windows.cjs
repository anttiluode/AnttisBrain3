const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('// BROWSER')[0]
const F=Function(code+'\nreturn Field')()
let seed=631219, rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
const starts=[80,108,140,180,220,260],modes=['both','turn','inertia','neither']
const table=Object.fromEntries(starts.map(s=>[s,Object.fromEntries(modes.map(m=>[m,0]))]))
for(let i=0;i<100;i++){
 const a=.25+rand(), off=Math.floor(rand()*25)-12,t=140+Math.floor(rand()*160)
 for(let j=0;j<3;j++){
  const trace=F.imprint(j,a,off,t).m
  for(let mode of modes){
   const f=F.blank(),scores=starts.map(()=>[0,0,0])
   f.m.set(trace);F.probe(f)
   for(let n=0;n<360;n++){
    F.step(f,1/3,false,mode)
    starts.forEach((s,l)=>{
      if(n>=s&&n<s+100)for(let r=0;r<3;r++)scores[l][r]+=F.level(f,r)**2
    })
   }
   starts.forEach((s,l)=>table[s][mode]+=Number(F.choice(scores[l])===j))
  }
 }
}
console.table(table)

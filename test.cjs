const assert=require('node:assert/strict')
const code=require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('// BROWSER')[0]
const {F,trials}=Function(code+'\nreturn {F:Field,trials}')()
const results=trials(F)
console.table(results)
assert.deepEqual(results,{retained:84,erased:30,noWrite:30,rotated:0,turn:90,inertia:60,neither:30,direct:90,total:90})
let f=F.imprint(1)
for(let z of [f.x,f.y,f.u,f.v])assert(z.every(v=>v===0))
let m=f.m.slice()
F.read(f)
assert(f.m.every((v,i)=>Math.abs(v-m[i]*.99958**208)<1e-12))
for(let t=0;t<10000;t++){
 if(t%100===0)F.pulse(f,t/100%3,1.5)
 F.step(f,(t%1000)/1000,true)
 assert(f.m.every(v=>v>=0&&v<=1))
 assert(f.x.every(Number.isFinite)&&f.y.every(Number.isFinite))
}
console.log('Wave erasure, decay and 10,000 driven steps passed.')

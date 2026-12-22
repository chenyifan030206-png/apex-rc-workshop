const fs=require('node:fs'), vm=require('node:vm'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8'),nodes={},dls={}
const sandbox={document:{querySelector:s=>nodes[s]??={},addEventListener(){}},assert,nodes,console,download:(s,n)=>dls[n]=s,save(){}}
vm.createContext(sandbox)
for (const [,file] of read('classic.html').matchAll(/<script src="([\w.-]+\.js)/g)){
 const js=read(file)
 vm.runInContext(file==='app.js'?js.split('modal.onclick=')[0]:js,sandbox,{filename:file})
}
vm.runInContext(`
for(let i=0;i<7;i++){
 const s=renderGuide(i,days[i])
 assert(!/NaN|undefined|�/.test(s))
 assert(days[i].refs.every(j=>refs[j]))
}
assert.equal(lesson01[0]()[8][0],'带着这份清单去量样件')
presets.forEach(([r,...p],i)=>{
 scenario(i)
 const c=driveCalc(r,p)
 console.log(i,fmt(c.n),fmt(c.req),fmt(c.avail),c.pass)
 assert.equal(c.pass,i<2)
 assert(!$('#curve').innerHTML.includes('NaN'))
})
$('#stand').value=4.5;$('#bolt').value=4;face01();assert($('#fitAnswer').textContent.includes('通过简化包络初筛'))
$('#stand').value=6;face01();assert($('#fitAnswer').textContent.includes('低于'))
db.rcSpecs={rear:18.5,hub:14,boss:4,wheel:1256.64,weight:1162,pull:.47}
measure01();assert($('#check01').textContent.includes('796 rpm'))
assert.equal(modules01[4][2],-71.5)
assert.equal(modules01[5][2]+48,71.5)
assert.equal(mass01().rows.reduce((s,[k,m,x])=>s+m*x,0),166747)
for(let i=0;i<3;i++)assert(!routeFig(i).includes('NaN'))
bomDownload();rcDXF();fit01()
`,sandbox)
for(let [n,v] of Object.entries(dls))assert.equal(v,read(n))
console.log('RC-01 checks passed')

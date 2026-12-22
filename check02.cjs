const fs=require('node:fs'),assert=require('node:assert/strict')
const nodes={},document={querySelector:s=>nodes[s]??={},querySelectorAll:()=>[]},location={hash:''},window={scrollTo(){},addEventListener(){}},localStorage={}
eval(['kit.js','build.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
assert.equal(kit.length,38)
assert.equal(kit.reduce((s,k)=>s+amount(k),0),733)
assert.equal(lessons.length,7)
const pages=['#home','#parts','#print','#tools','#boards',...lessons.flatMap((a,i)=>a.map((v,j)=>href(i,j)))]
for(const url of pages){location.hash=url;render();assert(root.innerHTML.includes('<h1>')&&!/undefined|NaN|Infinity/.test(root.innerHTML),url)}
for(const [name,data] of Object.entries({'RC02-BOM.csv':csv(),'RC02-layout.dxf':dxf(),'RC02-fit.scad':scad})){
if(process.argv.includes('--write'))fs.writeFileSync(name,data);else assert.equal(fs.readFileSync(name,'utf8'),data)}
console.log(pages.length+' routes validated',loads(startMass))
`)

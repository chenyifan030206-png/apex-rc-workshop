const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],modal=$('dialog'),pad=n=>('0'+n).slice(-2),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const paths={time:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',play:'M6 4v16l13-8Z',pause:'M7 5v14M17 5v14',cal:'M3 6h18v15H3ZM7 3v5M17 3v5M3 11h18M8 15h1M14 15h1',cube:'M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10M7 4.5l10 5',note:'M15 4H4v17h16V10M10 12l9-9 2 2-9 9-3 1Z',reset:'M3 5v6h6M3 11a9 9 0 1 1 3 8',link:'M14 3h7v7M21 3 10 14M10 5H4v15h15v-6',sliders:'M3 6h4m4 0h10M3 17h10m4 0h4M7 3h4v6H7ZM13 14h4v6h-4Z'}
function ic(key,w=18){return '<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(key=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(key=='pause'?4:1.8)+'" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'}
let db={done:{},tasks:{},notes:{},quotes:[],grid:Array(9).fill(0),day:0},day,mode=0
try{Object.assign(db,JSON.parse(localStorage.apexrc||'{}'))}catch{}
function save(){db.day=day;try{localStorage.apexrc=JSON.stringify(db)}catch{$('#status').textContent='浏览器未允许存储，请导出笔记'}}
function show(t,s){$('#modalTitle').textContent=t;$('#inside').innerHTML=s;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()}
const pts=[['前悬架',24,49,20,36,3,'弹簧支撑车身，减振器抑制反复弹跳。观察下支点离摆臂内铰点有多远。'],['转向机构',34,51,34,41,2,'从舵机摇臂沿拉杆找到转向节。转向臂上的球头位置决定两个前轮如何分配转角。'],['电池与底盘',52,55,52,63,0,'电池沿车长布置在底板上，一侧由压条固定。移动重件会改变前后轴荷，设计压条时还要保留拔插路径。'],['后桥传动',70,49,71,64,4,'电机上的小齿轮驱动大齿轮，动力经后桥传至两只后轮。设计时从齿轮中心距反推电机孔位。'],['轮毂与轴承',37,81,21,87,1,'轮毂随轮轴转动，轴承外圈装在轮座内。轮胎中心离外侧轴承越远，悬伸弯矩越大。']]
function cam(n){mode=n;$('#angle').hidden=!!n;$('#above').hidden=!n;all('.camera button').forEach((e,i)=>e.classList.toggle('chosen',i===n));$('#pins').innerHTML=pts.map((p,i)=>'<button class="pin" aria-label="'+p[0]+'" style="left:'+p[1+2*n]+'%;top:'+p[2+2*n]+'%" onclick="part('+i+')">+</button>').join('')}
function part(i){let p=pts[i];show(p[0],'<p>'+p[6]+'</p><br><button class="main" onclick="go('+p[5]+')">学习第 '+(p[5]+1)+' 天 · '+days[p[5]].short+'</button>')}
function home(){window.scrollTo(0,0)}
function go(n,initial=false){modal.close();pause();day=n;save();const d=days[n],wk=n>6?1:0,count=days.slice(wk*7,wk*7+7).filter((_,i)=>db.done[i+wk*7]).length
$('#weekname').textContent=wk?'第二周 · 电控与调试':'第一周 · 机械与结构设计'
$('#lead').textContent=wk?'从电源、信号与驱动接线开始，逐步完成舵机调节、电调校准和封闭场地低速试车。':'从认清一个轮子如何转动开始，逐步画出底盘、转向、悬架和后桥，学会为自己的赛车配重。'
$('.facts').innerHTML=[['cal','7 天课程'],['time',wk?'每天 1.5 小时':'每天 2.5–3 小时'],['cube',wk?'实车联调':'9 段讲解视频']].map(([k,v])=>'<span>'+ic(k,17)+v+'</span>').join('')
$('#start').innerHTML=ic('play',17)+(count||n?'继续学习':'开始学习');$('#overview').innerHTML=ic('book')+'课程概览'
$('.progress span').innerHTML='本周进度 <b>'+count+' / 7</b>';$('.progress').setAttribute('aria-label','本周完成 '+count+' 天，查看课程概览');$('.progress i').style.setProperty('--p',count/7*100+'%')
$('#nDone').textContent=count+' / 7 已完成'
all('.switch button').forEach((e,i)=>e.classList.toggle('on',i==wk))
$('#list').innerHTML=days.map((a,i)=>Math.floor(i/7)!=wk?'':'<button class="row '+(db.done[i]?'done ':'')+(i==n?'sel':'')+'" onclick="go('+i+')"><b>'+pad(i+1)+'</b><span>'+a.short+'</span><i>'+(db.done[i]?'✓':i==n?'▶':'')+'</i></button>').join('')
let row=$('.sel');$('#list').scrollLeft=row.offsetLeft-$('#list').offsetLeft-8
$('#lesson').innerHTML=`<div class="meta"><b>DAY ${pad(n+1)}</b>${ic('time',16)} ${d.time.reduce((a,b)=>a+b,0)} 分钟<button class="tool" onclick="notes(day)">${ic('note')} 记笔记</button></div><h2>${d.title}</h2><p class="deck">${d.desc}</p>${wk?'<div id="lab"></div>':''}
<div class="timing">${['原理与选读','观察与读图','动手实践','记录复盘'].map((v,i)=>v+' '+d.time[i]+' 分').join('<i>/</i>')}</div>
${wk? `<div class="text">${d.sections.map(([t,...ps],i)=>'<h3>'+t+'</h3>'+ps.map((p,j)=>'<p data-p="'+i+'-'+j+'">'+p+'</p>').join('')).join('')}</div>`:renderGuide(n,d)}
<section class="box"><h3>动手实践 · ${d.out}</h3><ol>${d.steps.map(p=>'<li>'+p+'</li>').join('')}</ol><h4>完成前核对</h4>${d.check.map((p,i)=>'<label><input type="checkbox" '+(db.tasks[n+'-'+i]?'checked':'')+' onchange="db.tasks[day+\'-'+i+'\']=this.checked;save()">'+p+'</label>').join('')}</section>
<h3 class="chapter">本课参考资料</h3><small>按需选读相关章节，部分课程需要登录或等待开课。</small>${d.refs.map(source).join('')}
<div class="end"><button class="sub" onclick="notes(day)">${ic('note')} 记录设计思路</button><button class="main" id="finish" onclick="finish()"></button></div>${n<13?'<button class="sub" onclick="go('+(n+1)+')">下一课 · '+days[n+1].short+'</button>':''}`
$('#finish').textContent=db.done[n]?'已完成 · 撤销标记':'标记本课完成';highlights();lab();massTool();if(!initial)$('#learn').scrollIntoView({behavior:'instant'})
}
function finish(){
db.done[day]=!db.done[day];save()
let count=all('#list .row').filter((e,i)=>db.done[i+(day>=7?7:0)]).length
$('.sel').classList.toggle('done',db.done[day]);$('.sel i').textContent=db.done[day]?'✓':'▶'
$('#finish').textContent=db.done[day]?'已完成 · 撤销标记':'标记本课完成'
$('#nDone').textContent=count+' / 7 已完成';$('.progress span b').textContent=count+' / 7';$('.progress i').style.setProperty('--p',count/7*100+'%')
$('.progress').setAttribute('aria-label','本周完成 '+count+' 天，查看课程概览')
}
function plan(){show('两周学习计划','<p>第一周用 19.5 小时做出底盘初版，第二周用 10.5 小时学习电控与调试。时间按主动学习计算，另留打印、采购与返工时间。</p><p class="muted">建议准备 SolidWorks 或同类参数化 CAD、卡尺、切片软件和 FDM 打印机。暂时没有实物时，把验证项留在清单中。点击课名即可进入。</p>'+days.map((d,i)=>(i%7==0?'<h3 class="chapter">'+(i?'第二周 · 电控与调试':'第一周 · 机械与结构设计')+'</h3>':'')+'<div class="entry"><button onclick="go('+i+')">DAY '+pad(i+1)+'　'+d.short+(db.done[i]?' ✓':'')+'</button><p>'+d.out+'　·　'+d.time.reduce((a,b)=>a+b)+' 分钟</p></div>').join(''))}
function source(i){let [c,t,b,p,url]=refs[i];return '<a class="resource" target="_blank" rel="noopener" href="'+url+'"><small>'+c+'　/　'+b+'</small><strong>'+t+ic('link',16)+'</strong><p>'+p+'</p></a>'}
function library(c='全部'){show('资料库','<p class="muted">优先读每项下方指定的章节。课程可能需要登录，转载或修改项目文件前请核对原作者许可。</p><div class="filter">'+['全部',...new Set(refs.map(r=>r[0]))].map(t=>'<button class="'+(c==t?'on':'')+'" onclick="library(\''+t+'\')">'+t+'</button>').join('')+'</div>'+refs.map((r,i)=>c=='全部'||r[0]==c?source(i):'').join(''))}
function download(text,name){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));a.download=name;document.body.appendChild(a);a.click();a.remove();let box=document.getElementById('exportCopy')
if(box&&/\.(csv|dxf)$/i.test(name)){box.hidden=false;box.querySelector('summary').textContent='已生成 '+name+' · 未自动下载时，展开复制文件内容';box.querySelector('textarea').value=text}
setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function notes(n=day){show('学习笔记','<p class="muted">在原理讲解中选中一段文字即可划线。笔记与进度自动保存在当前浏览器，建议定期导出。</p><div class="filter"><button onclick="backup()">导出学习记录</button><button onclick="handoff()">下载交接表 CSV</button></div><div class="filter">'+days.map((_,i)=>'<button class="'+(i===n?'on':'')+'" onclick="notes('+i+')">'+pad(i+1)+(db.notes[i]||db.quotes.some(q=>q.day==i)?' ·':'')+'</button>').join('')+'</div><div class="entry"><b>'+days[n].short+'</b>'+db.quotes.map((q,i)=>q.day==n?'<p><mark>'+esc(q.str)+'</mark>　<button onclick="db.quotes.splice('+i+',1);save();highlights();notes('+n+')">移除划线</button></p>':'').join('')+'<textarea aria-label="学习笔记" placeholder="记下尺寸、改动原因、验证结果或想继续追问的问题…" oninput="db.notes['+n+']=this.value;save()">'+esc(db.notes[n]||'')+'</textarea><button onclick="go('+n+')">查看本课</button></div>')}
function backup(){download(days.map((d,i)=>'## Day '+(i+1)+' '+d.short+(db.done[i]?'（完成）':'')+'\n'+d.check.map((v,j)=>'- ['+(db.tasks[i+'-'+j]?'x':' ')+'] '+v).join('\n')+'\n'+db.quotes.filter(q=>q.day==i).map(q=>'> '+q.str).join('\n')+'\n'+(db.notes[i]||'')).join('\n\n')+'\n\n九状态（行：下垂、中位、压缩。列：左、中、右）\n'+db.grid.map((s,i)=>['未查','通过','干涉'][s]+(i%3===2?'\n':'　')).join(''),'APEX-notes.md')}
function handoff(){download('\ufeff部件,类型,数量,测量项目,实测值及单位,尺寸来源,版本,试装状态,备注\n'+['轮胎及轮圈,外购,4,直径/胎宽/偏距','轴承,外购,,内径/外径/宽度','前转向节,打印,2,轴承座/主销/外球头','摆臂,打印,,孔距/销径/下支点','底板,打印,,轴距/轮距/厚度/离地间隙','舵机,外购,1,孔距/输出轴/电压/扫掠范围','电机,外购,1,轴径/安装孔/中心距','电池,外购,1,包络/串数/插头/抽出路径','电调,外购,1,包络/散热/BEC','接收机,外购,1,包络/天线','差速及半轴,外购,,轴长/偏角/插入深度'].map(x=>x+',,,,待核对,').join('\n'),'APEX-interface.csv')}
let selection
document.addEventListener('selectionchange',()=>{let m=$('#mark'),s=getSelection();if(!s.rangeCount||s.isCollapsed||modal.open){m.hidden=true;return}let r=s.getRangeAt(0),p=r.startContainer.parentElement.closest('[data-p]');if(!p||!p.contains(r.endContainer)||!s.toString().trim()){m.hidden=true;return}
selection={day,p:p.dataset.p,str:s.toString().trim()};let a=r.getBoundingClientRect();m.style.top=Math.max(5,a.top-46)+'px';m.style.left=Math.max(4,Math.min(innerWidth-150,a.x))+'px';m.hidden=false})
$('#mark').onmousedown=e=>e.preventDefault()
$('#mark').onclick=()=>{if(selection&&!db.quotes.some(q=>q.day==day&&q.p==selection.p&&q.str==selection.str))db.quotes.push(selection);save();getSelection().removeAllRanges();$('#mark').hidden=true;highlights();notes()}
function highlights(){all('[data-p]').forEach(p=>{let s=p.textContent,range=[];db.quotes.filter(q=>q.day==day&&q.p==p.dataset.p).forEach(q=>{let a=s.indexOf(q.str);if(a>=0)range.push([a,a+q.str.length])});let z=0,html='';range.sort((a,b)=>a[0]-b[0]).forEach(([a,b])=>{if(b<=z)return;html+=esc(s.slice(z,a))+'<mark onclick="notes()">'+esc(s.slice(Math.max(z,a),b))+'</mark>';z=b});p.innerHTML=html+esc(s.slice(z))})}
cam(0);go(db.day,true)

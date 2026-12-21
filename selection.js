// RC-01: model the gearbox OUTPUT, not the bare motor.
const specLinks=[
['#3201 输出特性','https://www.pololu.com/product/3201/specs'],
['#3202 输出特性','https://www.pololu.com/product/3202/specs'],
['25D 电机尺寸 · 第 1 页','https://www.pololu.com/file/0J1634/25d-metal-gearmotor-dimension-diagram.pdf'],
['#2676 支架三视图','https://www.pololu.com/file/0J825/2676-bracket-dimensions.pdf'],
['#3690 轮毂剖面 · 第 3 页','https://www.pololu.com/file/0J1535/pololu-multi-hub-wheel-80-10mm-dimensions.pdf#page=3'],
['25D 径向载荷答复','https://forum.pololu.com/t/wild-thumper-6wd-suspension-compression-springs/23210'],
['WP-860 设置手册',catalog[6][5]]]
function docs01(...ids){return '<div class="docline">'+ids.map(i=>'<a target="_blank" rel="noopener" href="'+specLinks[i][1]+'">'+specLinks[i][0]+' ↗</a>').join('')+'</div>'}
const knobs=[['车速','km/h',4,22,.5,12],['质量','g',900,1600,1,1200],['滚动直径','mm',60,100,1,80],['电机端电压','V',6,8.4,.1,7.2],['加速度','m/s²',0,2,.1,1],['坡度','%',0,10,1,0],['滚阻系数','',.01,.08,.005,.04]]
function driveCalc(rpm,[v,m,d,u,a,grade,c]){
 const radius=d/2000,k=m/1000,angle=Math.atan(grade/100)
 const n=v*1000/60/(2*Math.PI*radius),free=rpm*u/12,stall=(rpm===2200?1.7:3.9)*98.0665*u/12
 const roll=k*9.81*c*Math.cos(angle),hill=k*9.81*Math.sin(angle),push=k*a
 const req=(roll+hill+push)*radius*500,avail=Math.max(0,stall*(1-n/free))
 return {n,free,stall,req,avail,roll,hill,push,delta:avail-req,pass:avail>=req&&n<free}
}
const presets=[[2200,12,1200,80,7.2,1,0,.04],[2200,12,1162,80,7.2,0,0,.04],[2200,12,1200,80,6,1,0,.04],[2200,12,1200,80,7.2,1,5,.04],[1000,8,1200,80,7.2,1,0,.04]]
function scenario(i){
 let [rpm,...args]=presets[i];$('#ratio01').value=rpm;args.forEach((v,j)=>$('#knob'+j).value=v);power01()
}
function chart01(){
return '<div class="bench gears"><strong>在同一台车上换电机</strong><div class="scenarios">'+['基准加速','平路巡航','电压下降','爬 5% 坡','慢速大齿比'].map((s,i)=>'<button onclick="scenario('+i+')">'+s+'</button>').join('')+'</div><label>输出端<select id="ratio01" onchange="power01()"><option value="2200">#3201 · 4.4∶1</option><option value="1000">#3202 · 9.7∶1</option></select></label><div class="knobs">'+knobs.map(([name,unit,min,max,step,v],i)=>'<label><span>'+name+'</span><b id="kv'+i+'"></b><input type="range" id="knob'+i+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" oninput="power01()"></label>').join('')+'</div><div id="curve"></div><output id="answer" aria-live="polite"></output><div id="forces"></div></div>'
}
function power01(){
 let args=knobs.map((k,i)=>{let v=+$('#knob'+i).value;$('#kv'+i).textContent=v+' '+k[1];return v})
 let {n,free,stall,req,avail,delta,roll,hill,push,pass}=driveCalc(+$('#ratio01').value,args)
 let xmax=Math.ceil(Math.max(n,free)*1.1/200)*200,ymax=Math.ceil(Math.max(stall,req)*1.08/20)*20,X=x=>72+504*x/xmax,Y=y=>263-215*y/ymax
 let s=txt(18,24,'单台轴矩 / mN·m',ink,'start')+txt(575,321,'减速箱输出转速 / rpm',ink,'end')
 for(let i=0;i<=4;i++){let x=xmax*i/4,y=ymax*i/4;s+=line(72,Y(y),576,Y(y),'#d0dce2',1)+txt(59,Y(y)+6,y,ink,'end')+txt(X(x),288,x,ink)}
 s+=line(72,48,72,263,ink)+line(72,263,576,263,ink)+line(72,Y(stall),X(free),263,blue,4)+line(X(n),263,X(n),Math.min(Y(req),Y(avail)),metal,2,'6 4')
 if(n<=free)s+=circ(X(n),Y(avail),7,blue,white)
 s+=circ(X(n),Y(req),7,hot,white)
 $('#curve').innerHTML='<svg viewBox="0 0 610 333" role="img" aria-label="蓝线为预测可用转矩，橙点为行驶要求">'+s+'</svg><b style="color:#276586">蓝线 · 估算上限</b>　<b style="color:#b64009">橙点 · 所需转矩</b>'
 $('#answer').textContent=n>=free?'转速不够。需要 '+fmt(n,0)+' rpm，空载估计只有 '+fmt(free,0)+' rpm。':(pass?'按简化模型，转矩还余 ':'转速够，转矩仍差 ')+fmt(Math.abs(delta))+' mN·m。目标 '+fmt(n,0)+' rpm 时可用 '+fmt(avail)+'，需要 '+fmt(req)+' mN·m。'
 $('#forces').textContent='滚阻 '+fmt(roll,2)+' N ＋ 坡道阻力 '+fmt(hill,2)+' N ＋ 加速推力 '+fmt(push,2)+' N。每侧需要 '+fmt(req)+' mN·m。空载估计 '+fmt(free,0)+' rpm。'
}
function fitBench(){return '<div class="bench"><b>车尾局部剖面 · 单位 mm</b><div id="fitScene"></div><label>轮毂内端到电机端面 g<input type="range" id="stand" min="2" max="8" step=".1" value="4.5" oninput="face01()"></label><label>支架及螺钉凸出 b<input type="range" id="bolt" min="2" max="6" step=".1" value="4" oninput="face01()"></label><output id="fitAnswer"></output></div>'}
function face01(){
 let g=+$('#stand').value,b=+$('#bolt').value,h=12.5-g,clear=g-b,X=x=>144+x*15
 let s=rect(26,61,118,154,ink,5)+rect(144,50,30,176,blue,1)+rect(174,70,X(b)-174,31,hot,2)+rect(174,175,X(b)-174,31,hot,2)+rect(144,128,187.5,20,metal,1)
 for(let y of [81,148])s+=rect(X(g),y,285,47,'#92c5bf99',2,'#23796d')
 s+=rect(X(g+9),43,150,190,'#226c611a',3,'#23796d')+line(X(g+14),37,X(g+14),240,'#23796d',2,'6 4')+txt(85,144,'电机',white)+txt(X(g+14),26,'胎面中心',ink)+txt(160,28,'支架',blue)+dim(144,261,g*15,'g')+dim(X(g),293,h*15,'可用 '+fmt(h))
 $('#fitScene').innerHTML='<svg viewBox="0 0 610 310" role="img" aria-label="输出轴与轮毂的轴向包络">'+s+'</svg>'
 $('#fitAnswer').textContent='g = '+fmt(g)+'，b = '+fmt(b)+'，净空 '+fmt(clear)+'，余轴 '+fmt(h)+'。'+(clear<.5?'未留足本例的 0.5 间距。':h<7.5?'低于本例保守预留的 7.5 轴长。':'通过简化包络初筛，仍须复核 D 面和夹头啮合。')+' 保持轮距 180 时，电机端面距中线 '+fmt(90-14-g)+'。'
}
const stages01=[
['把需求拆成四次独立测试',
'第一次设计时最容易把几个愿望放在同一工况里。直线跑到 12 km/h，和在半径 600 mm 的弯里保持这个速度，对轮胎的要求相差很大。把一只橡皮放在纸上，沿直线匀速拖纸，橡皮很容易跟着走。突然把纸横向抽开，橡皮来不及跟随。汽车在弯中也需要轮胎把车往圆心方向拉。',
eq('弯中所需横向加速度 = 车速平方 ÷ 半径','12 km/h → 3.33 m/s，3.33² ÷ 0.60 ≈ 18.5 m/s²','约为重力加速度的 1.89 倍。这里把重心轨迹半径近似取作 0.60 m。降到 3 km/h，需求约为原来的十六分之一。'),
table('场景|怎么量|决定哪项设计',['直线稳速|通过 5 m 测量段用 1.50 秒，对应 12 km/h，另留加速和制动区|轮径和减速比','平地起步|记录从静止到 6 km/h 所用时间，若为 1.67 秒，平均加速度约 1 m/s²|轮端扭矩和电池负载','低速绕圆|先断电推车，以两后轮中点画轨迹|主销、拉杆与舵机行程','连续运行|分时记录左右电机电流、温升和电池电压|散热与持续工作能力']),
tip('同样是后驱，为什么不能照搬别人的底盘','若用一台高速电机配差速器，需要布置主齿轮、差速器、两根半轴和外侧支承。RC-01 把减速和驱动分放在两侧，省出中间空间，同时把轮子承受的冲击带到了电机轴。下一步必须检查这根轴。'),
quiz('把小弯半径增加一倍，同时把车速增加一倍，横向加速度会怎样？','变成原来的两倍。速度平方增至四倍，半径只增至两倍。')],
['拿产品图纸检查轮子能否套上去',
'先把车轮侧放，用卡尺夹住轮胎左右侧壁，量到的是胎宽。再把卡尺打开，跨过轮心处突出的夹头，量到的是轮毂总宽。选择轮胎要看第一项，确定电机装在哪里要看第二项。',
docs01(2,3,4),
table('查哪一张图|读到的数据|把它用在哪里',['#3690 轮子|轮径 80、胎宽 10、总宽 19|按突出端朝内、外面齐平作保守包络，内端到胎中心暂取 19 − 5 = 14','25D 无编码器版|轴径 4，伸出 12.5，端面两 M3 孔相距 17，孔深 6|轮轴长度与螺钉啮合分开核算。孔深不能直接当作应旋入长度','4.4∶1 对应的长度行|齿轮箱 17，电机段 30.8|合计 47.8，先按 48 占位。焊片和电线另留空间','#2676 支架|板厚 2，底脚长 52，孔槽节距 6.35|电机机身长度不能代替支架长度。底脚向车内伸，留出装螺钉的路径']),
'蓝色是固定支架，橙色是螺钉头，绿色是轮毂包络，灰色是伸出的轴。轮子离电机远一点，不容易碰到螺钉；但能伸进轮子的轴就短了。拖动滑块，让两种限制同时满足。',
fitBench(),
'厂家建议车轮搭配至少 7.5 mm 长的轴。这里把它保守地当作扣除前方空间后仍要保留的长度，另取 0.5 mm 示例净空。真实夹头有效接触还取决于入口位置、削平段和倒角。图中只沿轴向按比例，突出物按最不利的径向重叠处理。',
eq('可选范围　b + 0.5 ≤ g ≤ 12.5 − 7.5','若支架加螺钉头共 4 mm，则 4.5 ≤ g ≤ 5.0 mm','若实测 b 为 5 mm，左边需要 5.5，右边只能给 5。此时移动电机底座解决不了这个局部问题，先查螺钉头和轮毂是否真在同一半径，再考虑合适的薄头螺钉或改变结构。'),
'本版取 g = 4.5 mm，端面到胎中心暂按 4.5 + 14 = 18.5 mm。两边车轮中心仍在 ±90 mm，端面移到 ±71.5 mm。先用这一组数排布。测量时要连夹头和紧固件一起装，最后用实测偏置替换。'],
['轴能带动车轮，也能长期托住车身吗',
'把筷子横着握在手里，另一只手在筷子末端往下压。握得越靠近末端，手腕越轻松。电机输出轴也一样。驱动车轮靠绕轴旋转的扭矩，而轮胎从地面托起车身会使轴受弯。这两种力矩虽然都用 N·mm 表示，方向和损伤部位不同。',
eq('静态单侧地面反力 ≈ 后轴秤读数 × 9.81 ÷ 2','0.6413 × 9.81 ÷ 2 ≈ 3.15 N','先用第五天预算做左右均分估算。忽略车轮自重的抵消，用地面反力近似轴上的径向力。'),
eq('端面处弯矩 ≈ 径向力 × 端面到胎中心距离','3.15 × 18.5 ≈ 58 N·mm','若某次冲击使载荷达到静态的两倍，约为 116 N·mm。这只是假设工况。轴承实际支点还在机壳内，不能用这个结果代替内部强度校核。'),
'Pololu 在讨论另一辆车时给过 25D 系列约 0.5 至 1 kg 对应重力的径向载荷上限建议，同时说明缺少单型号的详细寿命表征。静态约 0.32 kg，假设两倍冲击就到 0.64 kg，已经超过建议区间的低端。该回复没有给出本车 18.5 mm 偏置下的寿命。',docs01(5),
tip('后桥的设计决定','保留直装后轮作为平地低速样机方案，先验证装配。若要求经常过坎或供应商不能确认承载，改成独立轮轴加两只轴承，由联轴器传递扭矩。届时先核算联轴器和支座占宽，再更新轮距及后桥，不沿用本版托座孔位。')]]
const first01=lesson01[0]
lesson01[0]=()=>{
 let a=first01()
 a[1].splice(1,0,routes01())
 a[2].push(docs01(0,1))
 a[3].push('看蓝线时，从横轴找到需要的转速，向上直到碰到蓝线。这个交点表示该转速下估算能给的最大转矩。橙点比蓝线低，才有余量。两者相交的位置并不代表能长期保持这个温度和电流。',
 table('按键|只看这一个变化|读图结论',['基准加速|7.2 V、12 km/h、1 m/s²|单台约需 33.4 mN·m，估计可用 39.7','电压下降|假设电机端只有 6 V|空载仍有 1100 rpm，但在 796 rpm 只剩约 23.1 mN·m','爬 5% 坡|水平前进 1 m 同时上升 50 mm|额外阻力约 0.59 N，每台需求增至约 45.2 mN·m','慢速大齿比|换 #3202 并把车速降到 8 km/h|只剩约 26.6 mN·m，仍低于 33.4。把加速度降到 0 再看']),
 '蓝线采用有刷直流电机的一阶近似。用目录的 12 V 数据反查一次：#3201 最大效率点为 1700 rpm、0.36 kgf·cm、1.2 A。直线模型给出 1.7 × (1 − 1700 ÷ 2200) ≈ 0.386 kgf·cm，比目录高约 7%。这是一个点的差异，不能作为全曲线误差上限。电压表示满驱动时电机端的等效电压，不能把油门百分比直接当成速度百分比。')
 a[4].push(docs01(6),'WP-860 手册把出厂电池类型列为 LiPo，运行模式列为 Crawler。RC-01 用六节镍氢，接电前先对照实物版本和说明书核对拨码。两台电机均为有刷，仍须确认双机绕组限制。目录若只列输出转速，不能拿减速后的 2200 rpm 去比裸电机转速上限。',
 '把稳压供电看成车上的第二个电源。电池主线负责牵引，电调内置的 BEC 给接收机和舵机供电。HS-311 的 24T 是摇臂花键齿数，电调手册中的电机 T 数指绕组匝数，两个 T 不能相互比较。',
 quiz('电机一启动接收机就重启，应该先换更大容量的电池吗？','先停止运行并检查接头、极性与线束。核对电池带载压降，以及接收机端 5 V 在舵机动作时是否下跌。容量、瞬间供电和 BEC 输出是不同问题。'))
 a[5].push('<h4>到货前先完成四项纸面复核</h4>',review01())
 return [a[0],a[1],stages01[0],a[2],a[3],a[4],stages01[1],stages01[2],a[5]]
}
const items01=[['rear','端面到胎中心','mm',18.5],['boss','固定突出量 b','mm',4],['hub','胎中心到夹头内侧','mm',14],['wheel','五圈滚动总长','mm',1256.64],['pull','等载匀速拖力','N',.47],['weight','实际总质量','g',1162]]
function review01(){return '<div class="bench"><b>选型记录 · 保存在本浏览器</b><p>灰字是示例，空白表示未测。前三项分别量，不能用一个假设推算另一项再当作实测。五圈距离沿直线量，拖力在驱动脱开并等载时测。</p>'+items01.map(([k,t,u,v])=>'<label>'+t+' / '+u+'<input type="number" min="0" step="any" placeholder="'+v+'" value="'+(Number.isFinite(db.rcSpecs?.[k])?db.rcSpecs[k]:'')+'" oninput="measure01(this,\''+k+'\')"></label>').join('')+'<output id="check01"></output><button class="sub" onclick="export01()">导出我的实测记录 CSV</button></div>'}
function measure01(el,key){
 db.rcSpecs??={}
 if(el){if(el.value!==''&&el.valueAsNumber>=0&&Number.isFinite(el.valueAsNumber))db.rcSpecs[key]=el.valueAsNumber;else delete db.rcSpecs[key];save()}
 let {rear:r,boss:b,hub:h,wheel:w,pull:p,weight:m}=db.rcSpecs,g=r-h
 $('#check01').textContent=[r>0?'① 端面间距 '+fmt(180-2*r)+' mm，机尾间距 '+fmt(84-2*r)+' mm。'+(r>=42?'机身相撞，须重排。':''):'① 待测后轮偏置。',r>0&&h>0&&b>=0?'② 净空 '+fmt(g-b)+' mm，余轴 '+fmt(12.5-g)+' mm。'+(g-b>=.5&&12.5-g>=7.5?'包络初筛通过。':'需要调整。'):'② 待核夹头与螺钉。',w>0?'③ 滚动直径 '+fmt(w/5/Math.PI)+' mm，12 km/h 需要 '+fmt(1000000/w,0)+' rpm。':'③ 待测滚动周长。',m>0&&p>=0?'④ 滚阻系数约 '+fmt(p/(m*.00981),3)+'。':'④ 待测质量和拖力。'].join(' ')
}
function export01(){download('\ufeff项目,单位,实测值,示例值\n'+items01.map(([k,t,u,v])=>[t,u,db.rcSpecs?.[k]??'',v].join(',')).join('\n'),'RC01-measured.csv')}
days[0].time=[55,40,65,20]
days[0].desc='今天按 180 分钟安排。先看车和设计目标，再算电机，接着读实物图纸。最后整理清单。没有样件时先做纸面复核，实测栏留空。'
function routeFig(i=0){
 const paths=[
 ['M122 0V-49H137 M137 -49H221L260 -45V-90 M221 -49V10L260 45V90','电池 → 电调 → 两台电机 → 后轮','按下油门后，电调改变两台电机的供电。分别沿两条支路找到后轮。两只轮子之间没有刚性通轴。'],
 ['M119 45H47V0H18V-30L18 -63.65L0 -70 M18 0V30L18 63.65L0 70','接收机 → 舵机 → 滑块 → 转向节','接收机传的是位置命令。舵机提供推拉力，摇臂和滑块把旋转变成横移，两根拉杆再把横移变回转动。'],
 ['M0 -90V-30L45 -20L121 0 M0 90V30L45 20L121 0 M260 -90V-48L214 -20L145 0 M260 90V48L214 20L145 0','轮胎 → 前桥或后座 → 底板 → 重件','看清前后区别。前面经过轴承、转向节、摆臂与弹簧，后面由减速箱及支架支承。虚线表示传力路径，载荷本身没有沿线流动。']]
 let [path,name,info]=paths[i]
 return blueprint().replace('</svg>','<path d="'+path+'" fill="none" stroke="white" stroke-width="4"/><path class="flow01" d="'+path+'" fill="none" stroke="#ac2c0b" stroke-width="2.4" stroke-dasharray="5 4"/></svg>')+'<strong>'+name+'</strong><p>'+info+'</p>'
}
function routes01(){return '<div class="bench"><div class="scenarios">'+['推动车轮','改变方向','支撑车身'].map((t,i)=>'<button onclick="document.getElementById(\'trace01\').innerHTML=routeFig('+i+')">'+t+'</button>').join('')+'</div><div id="trace01">'+routeFig()+'</div></div>'}

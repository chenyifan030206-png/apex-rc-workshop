function art(n){
const a=ink,b=blue,c=hot,g='#00806b',l=light,w=white,m=metal
let s=''
const arrow=(x,y,u,v,k=c)=>line(x,y,u,v,k,3)+rotate(u,v,Math.atan2(v-y,u-x)*180/pi,'<path fill="'+k+'" d="M0 0L-11 5V-5Z"/>')
const note=(x,y,t,k=a)=>txt(x,y,t,k)
const call=(x,y,u,v,t,k=b)=>line(x,y,u,v,k,1.5)+circ(x,y,3,k,k)+note(u,v-8,t,k)
const block=(x,y,t,k=a,W=112)=>rect(x-W/2,y-21,W,42,k,7)+note(x,y+6,t,w)
let h=286
if(n===0||n===7||n===9){
let rows=n===0?[['驱动','电机','减速齿轮','后桥','后轮'],['转向','舵机','摇臂','拉杆','转向节'],['支撑','轮胎','轮轴与轴承','轮座与摆臂','车架']]:n===7?[['转速','9 000','3 000','1 500','约 18.1'],['单位','转 / 分','转 / 分','转 / 分','千米 / 时'],['位置','电机轴','减速 3 倍','再减 2 倍','直径 64 mm']]:[['装入','轮轴','摆臂','转向拉杆','轮胎'],['检查','自转','轮跳','摆角','组合间隙'],['复查','锁紧阻力','减振行程','球头偏角','胎肩扫掠']]
rows.forEach(([title,...row],j)=>{let y=60+82*j,k=[b,'#bd490f',g][j];s+=note(40,y+6,title,k);row.forEach((t,i)=>{let x=139+147*i;s+=block(x,y,t,k,121);if(i&&!(n===7&&j===1))s+=arrow(x-83,y,x-63,y,m)})})}
if(n===1){
h=315;s+=rect(46,210,566,65,l)+note(321,255,'底板占用区',b)+line(46,210,612,210,b)+line(44,101,617,101,m,1,'5 5')
for(let x of [165,462])s+=rect(x-116,54,232,94,'none',1,m)+circ(x,101,5,c,c)
s+=rotate(462,30+71,30,rect(-116,-47,232,94,'#fde1ccaa',1,c)+line(-116,0,116,0,c,1))+note(165,38,'直行 · 胎宽 26 mm')+note(457,31,'绕轮心转 30°',c)+dim(264,148,62,'',90)+note(180,187,'直行余量 17 mm',b)+circ(539,200,5,c,c)+note(330,299,'轮距 180 mm　·　板宽 120 mm　·　胎角余量约 2.7 mm')
}
if(n===2){
h=280;s+=line(23,229,637,229,a,3)+rect(151,197,378,8,b,1)+rect(261,129,148,68,'#dae7ee',4,b)+note(334,170,'电池包',b)+rect(296,205,23,6,c,1)
for(let x of [126,518])s+=circ(x,144,85,a,a)+circ(x,144,61,l,m)+circ(x,144,17,w,a)+circ(x,144,6,c,c)
s+=line(29,144,236,144,m,1,'5 4')+note(127,110,'轮心高',a)+note(127,187,'32 mm')+call(250,198,284,86,'安装面 11 mm')+call(385,205,418,98,'板底 8 mm')+note(330,262,'地面为高度零点　·　橙色螺钉头离地 6 mm',c)
}
if(n===3){
h=229;for(let x of [170,495]){s+=rect(x-119,137,238,19,b,2)+line(x-146,147,x+146,147,m,1,'6 4')+arrow(x,42,x,124,c)}
for(let x of [376,596])s+=rect(x,72,18,69,b,2)
s+=note(170,196,'平板')+note(495,196,'两侧立筋')+note(329,32,'相同方向的弯曲载荷')}
if(n===4){
h=330;s+=rect(48,152,573,26,'#99a7ba',1)+rect(73,131,48,68,a,2)+rect(494,128,56,74,c,3)+rect(550,137,42,56,a,4)
for(let sign of [-1,1]){
let y=(t,H)=>165+sign*t-H/2
s+=rect(98,y(89,23),404,23,l,2,m)+rect(185,y(22,18),245,18,'#f6b386',1)
for(let x of [121,430])s+=rect(x,y(68,15),64,15,b,2)+rect(x,y(23,20),64,20,c,2)+circ(x+32,165+sign*47,13,w,a)}
s+=call(151,96,112,46,'外圈 · 固定',b)+call(178,143,246,74,'内圈 · 随轴转',c)+call(331,143,355,109,'内圈隔套','#af460a')+call(469,118,496,45,'钢球',a)+call(565,185,582,255,'螺母',a)+call(90,196,72,251,'轴肩',a)+note(323,305,'夹紧力沿螺母、轮毂、内圈和隔套传向轴肩')
}
if(n===5){
h=298;s+=note(325,36,'车头朝上')+line(328,52,328,267,m,1.5,'7 5')
for(let k of [-1,1]){let x=328+209*k;s+=wheel(x,126,90,47,148)+line(x,126,x-55*k,210,b,15)+circ(x,126,9,w,b)+circ(x-55*k,210,8,w,c)}
s+=line(174,210,482,210,c,6)+note(328,192,'横拉杆',c)+call(119,126,200,75,'主销中心')+call(510,167,433,105,'转向臂')+call(174,210,125,264,'球头',c)+arrow(259,247,386,247,g)
}
if(n===6){
h=283;for(let i=0;i<3;i++){let x=110+220*i;s+=note(x,36,['俯视 · 前束','正视 · 外倾','侧视 · 后倾'][i],b);if(i<2){for(let f of [-1,1]){let z=x+f*63;s+=line(z,67,z,210,m,2,'5 4')+wheel(z,138,90-f*(i==0?10:12),29,104)}}
else s+=circ(x,147,62,l,a)+line(x,60,x,221,m,2,'5 5')+line(x-25,209,x+27,72,c,4)+circ(x+14,107,6,w,c)+circ(x-13,177,6,w,c)+line(x-91,210,x+91,210,a,3)
s+=note(x,252,['前缘靠内','上端靠内','车头在左'][i]);if(i!=2)s+=line(x+110,53,x+110,258,l,2)}
}
if(n===8){
h=288;for(let i=0;i<2;i++){let X=48+i*322;s+=rect(X,122,237,84,l,20,b)+rect(X-5,95,27,141,a,2)
for(let j=0;j<15;j++){let p=X+31+j*13;s+=i?line(X+25,128+5*j,X+180,128+5*j,b,2):line(p,128,p,198,m,3)}
s+=circ(X+189,164,34,l,b)+circ(X+189,164,18,w,b)+arrow(X+189,50,X+189,115,c)+note(X+118,265,i?'沿长度铺线并绕孔':'层面横穿支耳根部')}
s+=line(81,123,81,207,c,5)}
return '<svg viewBox="0 0 660 '+h+'" role="img" aria-label="'+['驱动、转向与支承关系','胎角扫过底板边缘','侧视车高与地面','底板截面比较','轮轴及轴承轴向剖面','转向梯形俯视图','车轮定位三个角度','传动两级减速','打印路径比较','装配次序'][n]+'">'+s+'</svg>'}
function renderGuide(n,d){
let chapters=coursePart[n]()
let links=chapters.map(([t],j)=>'<button onclick="jump('+j+')"><span>'+pad(j+1)+'</span>'+t+'</button>').join('')
let p=(str,id)=>'<p data-p="'+id+'">'+str+'</p>'
return '<div class="studyMap"><b>本课路线</b><div>'+links+'</div></div><div class="text">'+chapters.map(([title,...pieces],j)=>'<section class="unit" id="u'+j+'"><h3><span>'+pad(j+1)+'</span>'+title+'</h3>'+pieces.map((t,k)=>typeof t==='object'?t.idx.map(i=>{let [title,...arr]=d.sections[i];return '<h4>'+title+'</h4>'+arr.map((t,k)=>p(t,i+'-'+k)).join('')}).join(''):t.startsWith('<')?t:p(t,'g'+j+'-'+k)).join('')+'</section>').join('')+'</div>'
}
function jump(j){$('#u'+j).scrollIntoView({block:'start'})}
function layoutDXF(){
let [L,T,b]=v,out='0\nSECTION\n2\nHEADER\n9\n$INSUNITS\n70\n4\n0\nENDSEC\n0\nSECTION\n2\nENTITIES\n'
function seg(a,b,c,d,layer='CENTER'){out+=['0','LINE',8,layer,10,a,20,b,30,0,11,c,21,d,31,0].join('\n')+'\n'}
seg(-52,0,L+52,0)
for(let x of [0,L]){
seg(x,-T/2-b,x,T/2+b)
for(let y of [-T/2,T/2]){
let u=x-32,z=x+32,q=y-b/2,t=y+b/2
seg(u,q,z,q,'TIRES');seg(z,q,z,t,'TIRES');seg(z,t,u,t,'TIRES');seg(u,t,u,q,'TIRES');seg(x-5,y,x+5,y)
}}
download(out+'0\nENDSEC\n0\nEOF\n','APEX-L'+L+'-T'+T+'-D64.dxf')
}
function massTool(){
if(!$('#balance'))return
db.scale??={L:260,rows:[['其余整车',900,130],['电池',300,130]]}
let q=db.scale
$('#balance').innerHTML='<div class="masshead"><strong>两台秤读数实验</strong><button class="sub" onclick="massExport()">导出 CSV</button></div><label>轴距（mm） <input type="number" min="1" step="any" value="'+q.L+'" oninput="db.scale.L=this.value;massCalc()"></label><div id="weigh"></div><div class="massrow"><b>部件名称</b><b>质量 / g</b><b>距前轴 / mm</b><b></b></div>'+q.rows.map((r,i)=>'<div class="massrow">'+r.map((x,k)=>'<input aria-label="第'+(i+1)+'行'+['部件','质量','距前轴'][k]+'" '+(k?'type="number" step="any"':'maxlength="32"')+' value="'+esc(x).replaceAll('"','&quot;')+'" oninput="db.scale.rows['+i+']['+k+']=this.value;massCalc()">').join('')+'<button onclick="db.scale.rows.splice('+i+',1);massTool()" aria-label="删除第'+(i+1)+'行">×</button></div>').join('')+'<div class="kit"><button class="sub" onclick="db.scale.rows.push([\'新部件\',0,0]);massTool()">添加零件</button><button class="sub" onclick="if(confirm(\'用示例替换当前配重表？\')){delete db.scale;massTool()}">恢复示例</button></div><small>本表独立保存。改变上方轮位图的轴距后，请同步修改这里的轴距及各部件位置。所有位置均从前轴向后量。</small>'
massCalc()
}
function massCalc(){
save();let q=db.scale,L=+q.L,M=0,S=0,bad=!Number.isFinite(L)||L<=0
for(let [name,m,x] of q.rows){if(m===''||x===''||m<0||!Number.isFinite(m*x))bad=true;M+=+m;S+=m*x}
let X=S/M,r=X/L
if(bad||M<=0||!isFinite(r)||r<0||r>1||!isFinite(M)){$('#weigh').textContent='请检查各行数值。总质量和轴距应为正，整车重心应落在两轴之间。';return}
let x=98+464*r
$('#weigh').innerHTML='<svg viewBox="0 0 660 190" role="img" aria-label="静态重心与轴荷">'+rect(47,67,566,19,ink)+[98,562].map((t,i)=>circ(t,87,32,ink)+circ(t,87,16,white)+rect(t-79,120,158,62,light)+txt(t,144,(i?'后轴 ':'前轴 ')+fmt(M*(i?r:1-r))+' g')+txt(t,168,fmt((i?r:1-r)*100,2)+'%',blue)).join('')+line(x,36,x,88,hot,4)+circ(x,75,8,hot)+txt(Math.min(558,Math.max(102,x)),25,'重心距前轴 '+fmt(X,2)+' mm',hot)+txt(330,142,'总质量 '+fmt(M)+' g')+txt(330,169,'轴距 '+L+' mm')+'</svg>'
}
function massExport(){let q=db.scale;download('\ufeff轴距 (mm),'+q.L+'\n零件,质量 (g),距前轴 (mm),质量矩 (g mm)\n'+q.rows.map(([t,m,x])=>'"'+(/^[=+@\-]/.test(t.trim())?"'":'')+t.replaceAll('"','""')+'",'+m+','+x+','+(m*x)).join('\n'),'APEX-mass.csv')}

document.addEventListener('click',e=>{let el=e.target.closest('.plate svg');if(el)show(el.getAttribute('aria-label'),'<div class="zoomFig">'+el.outerHTML+'</div><p>'+el.nextElementSibling.textContent+'</p>')})

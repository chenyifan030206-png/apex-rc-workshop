let timer=0,v=[],parallel=false,phase=0
const ranges=[
[['轴距',220,300,260,'mm'],['作图点间距',120,210,140,'mm'],['胎宽',20,36,26,'mm']],
[['径向力',5,50,20,'N'],['支承跨度',8,35,14,'mm'],['悬伸',5,30,14,'mm']],
[['转弯半径',350,1000,600,'mm',10],['轴距',220,300,260,'mm'],['作图点间距',120,210,140,'mm']],
[['轮心上跳',0,6,6,'mm',.5],['下支点',40,90,80,'%'],['弹簧刚度',.5,6,1.3,'N/mm',.1]],
[['主动齿数',18,32,20,'齿'],['从动齿数',44,72,60,'齿'],['电机转速',1000,12000,9000,'rpm',100]],
[['销实测',3,8,5,'mm',.01],['直径间隙',0,.5,.2,'mm',.01],['孔径偏差',-.4,.4,-.12,'mm',.01]]]
function lab(){let a=$('#lab');if(day>6){wiring(a);return}a.className='lab';parallel=false;phase=0
a.innerHTML='<div class="labHead"><h3>'+ic('sliders',20)+days[day].lab+'</h3><div>'+(day<5?'<button onclick="play()" id="play">'+ic('play',15)+'演示</button>':'')+(day<6?'<button onclick="pause();lab()" aria-label="还原参数">'+ic('reset',17)+'复位</button>':'')+'</div></div><div class="diagram"></div><div class="controls"></div><p class="hint">'+days[day].hint+'</p><div class="below"></div>'
if(day==6){$('.controls').hidden=true;grid();$('.below').innerHTML='<button class="sub" onclick="handoff()">下载交接表 CSV</button><button class="sub" onclick="backup()">导出检查记录</button>';return}
v=ranges[day].map(r=>r[3]);$('.controls').innerHTML=ranges[day].map(([name,min,max,val,u,step=1],i)=>'<div><label for="r'+i+'">'+name+'<output id="o'+i+'"></output></label><input type="range" id="r'+i+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+val+'" oninput="pause();v['+i+']=+this.value;draw()"></div>').join('')
let b=$('.below');if(day==2)b.innerHTML='<button class="sub" onclick="parallel=!parallel;this.textContent=parallel?\'切回阿克曼转向\':\'对比平行转向\';draw()">对比平行转向</button>'
else if(day==5)b.innerHTML='<button class="sub" onclick="coupon()">下载可编辑试片 .scad</button><a class="sub" href="apex-5mm.stl" download>下载固定 Ø5.00–5.40 mm 试片 .stl</a>'
else b.hidden=true;draw()}
function grid(){let count=db.grid.filter(x=>x==1).length;$('.diagram').innerHTML='<div class="grid9"><b>'+count+'/9 通过</b><span>左极限</span><span>直行</span><span>右极限</span>'+db.grid.map((s,i)=>(i%3==0?'<b>'+['下垂','中位','压缩'][i/3]+'</b>':'')+'<button class="s'+s+'" onclick="db.grid['+i+']='+(s+1)%3+';grid();save()">'+['未查','通过','干涉'][s]+'</button>').join('')+'</div>'}
function coupon(){download('// APEX | mm | first hole by chamfer\nd = '+v[0]+';\n$fn=128;\ndifference(){\n linear_extrude(5) polygon([[0,4],[4,0],[80,0],[80,22],[0,22]]);\n for(i=[0:4]) translate([10+15*i,11,-1]) cylinder(h=7,d=d+0.10*i);\n}\n','APEX-coupon.scad')}
function pause(){cancelAnimationFrame(timer);timer=0;if(document.getElementById('play'))$('#play').innerHTML=ic('play',15)+'演示'}
function play(){all('.movie video').forEach(el=>el.pause());if(timer){pause();return}$('#play').innerHTML=ic('pause',16)+'暂停';let t0=performance.now(),last=-50,init=phase,idx=day==1?2:0,[,min,max,,,step=1]=ranges[day][idx],offset=Math.asin(2*(v[idx]-min)/(max-min)-1)
function tick(t){if(t-last>32){last=t;if(day==4)phase=init+(t-t0)*.06*v[2]/9000;else v[idx]=Math.round(((1+Math.sin(offset+(t-t0)/1400))*(max-min)/2+min)/step)*step;draw()}timer=requestAnimationFrame(tick)}timer=requestAnimationFrame(tick)}
const ink='#303947',metal='#929faf',hot='#e45313',light='#dce2e9',blue='#276586',white='#fff',pi=Math.PI
const line=(x,y,X,Y,c=ink,w=2,d='')=>`<path d="M${x} ${y}L${X} ${Y}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d}"/>`,
rect=(x,y,w,h,c=ink,r=4,s='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${s}" stroke-width="1.6"/>`,
circ=(x,y,r,c=white,s=ink,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${w}"/>`,
txt=(x,y,t,c=ink,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}" fill="${c}">${t}</text>`,
rotate=(x,y,ang,s)=>`<g transform="translate(${x} ${y}) rotate(${ang})">${s}</g>`,
dim=(x,y,len,t,ang=0)=>rotate(x,y,ang,line(0,0,len,0,hot,1.4)+[0,len].map(k=>line(k,-6,k,6,hot)).join('')+txt(len/2,-9,t,'#b03c0c')),
wheel=(x,y,a=0,h=30,w=76)=>rotate(x,y,a,rect(-w/2,-h/2,w,h,ink,6)+[-.26,0,.26].map(f=>line(-w*.43,f*h,w*.43,f*h,'#5a687c',1.7)).join('')+circ(0,0,3,white,'none')),
fmt=(n,p=1)=>Number(n).toFixed(p)
function draw(){v.forEach((val,i)=>{$('#o'+i).textContent=(day===5?fmt(val,2):val)+' '+ranges[day][i][4];$('#r'+i).value=val})
let [A,B,C]=v,s=''
if(day==0){
let x=327-A*.59,y=327+A*.59,h=B*.59
s=rect(x-18,113,y-x+36,114,light,15,metal)+rect(222,120,210,100,'#e5ebf1',10,metal)
for(let k of [x,y]){
 s+=line(k,34,k,314,metal,1,'5 5')
 for(let z of [-1,1]){let Y=170+z*h
 for(let f of [-1,1])s+=line(k+f*36,170+z*24,k,Y,ink,6)
 s+=wheel(k,Y,0,C*1.18,75.52)+line(k-10,Y,k+10,Y,white,1.2)+line(k,Y-9,k,Y+9,white,1.2)}
 s+=rect(k-19,139,38,62,ink)+rect(k-13,145,26,50,'#647184')
}
s+=rect(233,178,y-300,36,ink)+txt((233+y-67)/2,202,'电池',white)+rect(234,126,64,34,blue)+txt(266,149,'舵机',white)+rect(y-65,129,42,73,hot,9)+rotate(y-44,165,-90,txt(0,6,'电机',white))
s+=line(45,170,606,170,metal,1.3,'9 6')+txt(59,158,'车头')+dim(x,27,y-x,'轴距 L  '+A+' mm')+dim(621,170+h,2*h,'轮距 T  '+B+' mm',-90)+line(y+47,170+h,626,170+h,metal,1)+line(y+47,170-h,626,170-h,metal,1)+txt(330,345,'外宽 '+(B+C)+' mm　·　两轮内侧净宽 '+(B-C)+' mm')
}
if(day==1){
let x=110,y=x+B*7,z=y+C*7,rb=A*(1+C/B),ra=A*C/B
s=rect(54,151,z,25,metal)+rect(z-15,89,43,149,ink,12)+rect(z-10,135,33,55,light)
for(let k of [x,y]){
 s+=rect(k-22,115,44,97,blue,5)+rect(k-24,149,48,29,metal)
 for(let a of [132,195])s+=circ(k,a,10)
}
function arrow(k,h,p,c){return line(k,h,k,p,c,4)+line(k-7,p+Math.sign(h-p)*11,k,p,c,3)+line(k+7,p+Math.sign(h-p)*11,k,p,c,3)}
s+=arrow(z,28,83,hot)+txt(z+18,42,A+' N',hot,'start')+arrow(x,218,274,blue)+arrow(y,275,218,blue)+txt(x,106,'A')+txt(y,106,'B')+dim(x,78,y-x,'s')+dim(y,78,z-y,'e')+txt(330,307,'A ↓ '+fmt(ra)+' N　　B ↑ '+fmt(rb)+' N',blue)+txt(330,337,'B 处弯矩  '+fmt(A*C,0)+' N·mm',hot)
}
if(day==2){
let sc=Math.min(446/(A+C/2),210/B),x=62,y=286,X=x+A*sc,Y=y-B*sc,w=C*sc/2,ai=Math.atan2(B,A-C/2)*180/pi,ao=parallel?ai:Math.atan2(B,A+C/2)*180/pi
s=rect(X-w*.58,Y-9,w*1.16,y-Y+16,light,7,metal)+line(30,y,610,y,ink,1.6,'6 5')+line(X,y,X,Y,metal,2)
for(let j of [-1,1]){let k=X+j*w,t=j<0?ai:ao,c=j<0?hot:blue,J=parallel&&j>0?x+2*w:x
s+=line(J,y,k,Y,c,2,'6 5')+circ(J,y,5,c,c)+wheel(k,y,90,20,53)+wheel(k,Y,90-t,20,53)+rotate(k,Y,90-t,line(-43,0,43,0,c,2))}
s+=txt(330,31,'内轮 '+fmt(ai)+'°　　外轮 '+fmt(ao)+'°　　角差 '+fmt(ai-ao)+'°')+txt(x,266,'圆心',hot)+dim(x,336,X-x,'R '+A+' mm')
}
if(day==3){
let L=260,Y=254,H=A*6.5,r=B/100,X=151+Math.sqrt(L*L-H*H),x=151+(X-151)*r,y=Y-H*r,xt=151+L*r,len=Math.hypot(y-55,x-xt),angle=Math.atan2(xt-x,y-55)*180/pi
s=rect(64,45,88,246,light,8,metal)+line(125,55,xt,55,ink,9)+line(151,Y-104,X,Y-104-H,ink,10)+line(151,Y,X,Y-H,ink,11)+line(X,Y-H-104,X,Y-H,metal,16)+line(X,Y-H-52,X+51,Y-H-52,metal,15)+rect(X+40,Y-H-133,57,163,ink,12)
for(let j of [0,104])s+=circ(151,Y-j,7)+circ(X,Y-j-H,7)
let shock=line(0,0,0,len,metal,9)+line(0,7,0,75,blue,20)
let p=[];for(let j=0;j<19;j++)p.push((j%2?14:-14)+','+(17+(len-52)*j/18))
s+=rotate(xt,55,angle,shock+'<polyline points="'+p.join(' ')+'" stroke="'+hot+'" stroke-width="5" fill="none"/>')+circ(xt,55,8,white,hot)+circ(x,y,8,hot)+txt(110,164,'车架')+txt(535,70,'轮跳 '+A+' mm')+txt(535,102,'压缩 '+fmt((199-len)/6.5,2)+' mm',hot)+txt(330,331,'中位运动比 '+fmt(r,2)+'　·　轮端刚度约 '+fmt(C*r*r,2)+' N/mm')
}
if(day==4){
function gear(x,n,a,c){let p=[],R=n*1.68;for(let i=0;i<n;i++)for(let [f,h] of [[-.5,-3.4],[-.34,-3.4],[-.16,3],[.16,3],[.34,-3.4]]){let t=2*pi*(i+f)/n;p.push((R+h)*Math.cos(t)+','+(R+h)*Math.sin(t))}
return rotate(x,147,a,'<polygon points="'+p.join(' ')+'" fill="'+c+'"/>'+circ(0,0,R*.76,'none','#ffffff60',2)+circ(0,0,R*.22,white)+line(R*.32,0,R*.7,0,white,4))}
let x=284-1.68*A,y=284+1.68*B
s=gear(x,A,phase,hot)+gear(y,B,180+180/B-phase*A/B,ink)+txt(98,78,'主动 '+A+' 齿',hot)+txt(565,78,'从动 '+B+' 齿')+txt(330,304,'减速比 '+fmt(B/A,2)+'　·　中心距 '+fmt((A+B)*.3)+' mm')+txt(330,336,'轮速 '+fmt(C*A/B,0)+' rpm　·　理论速度 '+fmt(pi*64*C*A/B*60/1e6)+' km/h',blue)
}
if(day==5){
s='<path d="M55 108L82 81H605V218H55Z" fill="#dce3eb" stroke="#98a3b3" stroke-width="2"/>'+txt(330,43,'试片 80 × 22 × 5 mm　·　缺角端起读')
for(let i=0;i<5;i++)s+=circ(123+i*103,143,(A+i*.1)*4.4,white,hot,3)+txt(123+i*103,203,'Ø'+fmt(A+i*.1,2))
s+=txt(330,269,'成品目标 Ø'+fmt(A+B,2)+'　·　单边间隙 '+fmt(B/2,3)+' mm')+txt(330,310,'建议复试的 CAD 孔径 Ø'+fmt(A+B-C,2)+' mm',hot)}
$('.diagram').innerHTML='<svg role="img" aria-label="'+days[day].lab+'" viewBox="0 0 660 355">'+s+'</svg>'}
function wiring(a){
const groups=[['动力','电池经电调给电机供能。先核对电池串数、极性、电调支持的电机类型和接口。'],['低压供电','此例使用电调内置 BEC，经接收机给舵机供电。确认稳压输出能满足两者的电压和电流要求。'],['控制信号','接收机将油门信号发给电调，将转向信号发给舵机。图中把共缆的信号与供电分开表示。']]
a.className='lab';a.innerHTML='<div class="labHead"><h3>'+ic('sliders')+'电控连接原理</h3></div><div class="diagram"></div><div class="filter" style="padding:0 16px">'+groups.map(([t],i)=>'<button>'+t+'</button>').join('')+'</div><p class="hint"></p>'
function choose(i){
let svg='',colors=[hot,blue,'#007959']
function arrow(x,y,X,Y,k){let c=i==k?colors[k]:metal
return line(x,y,X,Y,c,k==i?5:2)+rotate(X,Y,Math.atan2(Y-y,X-x)*180/pi,'<path d="M0 0L-13 -7V7Z" fill="'+c+'"/>')}
function part(x,y,t){return rect(x-72,y-29,144,58,ink,8)+txt(x,y+7,t,white)}
svg=part(100,80,'电池')+part(330,80,'电调 / BEC')+part(560,80,'两台后电机')+part(330,239,'接收机')+part(560,239,'转向舵机')+arrow(172,80,258,80,0)+arrow(402,80,488,80,0)+arrow(306,109,306,210,1)+arrow(354,210,354,109,2)+arrow(402,226,488,226,1)+arrow(402,252,488,252,2)+txt(272,164,'供电',blue,'end')+txt(383,164,'油门信号',colors[2],'start')+txt(330,320,'功能示意 · 端子与线序按实际型号手册核对')
a.querySelector('.diagram').innerHTML='<svg viewBox="0 0 660 355" role="img" aria-label="内置 BEC 电调的连接关系">'+svg+'</svg>';a.querySelector('.hint').textContent=groups[i][1]
a.querySelectorAll('button').forEach((b,j)=>{b.className=j==i?'on':'';b.onclick=()=>choose(j)})}
choose([0,1,0,2,2,1,2][day-7])}

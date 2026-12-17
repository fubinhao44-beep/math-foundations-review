let frame=0,phase=0,turn=.69
function ocean(){
 clearTimeout(frame)
 let el=$('#ascii'),w=el.width=innerWidth,h=el.height=innerHeight,ctx=el.getContext('2d')
 ctx.font='11px monospace'
 ctx.fillStyle=S.dark?'#b0c2ce':'#32556d'
 for(let x=0;x<w;x+=10)for(let y=0;y<h;y+=15){
  let wave=Math.sin(x*.007+phase+y*.013)+.6*Math.cos(y*.02-phase+x*.009)
  let d=Math.abs(y-h*.4-80*wave)
  ctx.globalAlpha=.013+.064*Math.exp(-d*d/11000)
  ctx.fillText('.,:;+-=~*^01'[Math.floor((wave+1.6)*3.7)],x,y)
 }
 if(!S.pause){phase+=.035;frame=setTimeout(ocean,110)}
}
function saddle(){
 const el=$('#saddle'),w=el.clientWidth,h=el.clientHeight,ctx=el.getContext('2d'),r=Math.min(w/3.5,h/2.1)
 el.width=w*2;el.height=h*2;ctx.scale(2,2)
 let ink=getComputedStyle(document.body).getPropertyValue('--ink'),wine=getComputedStyle(document.body).getPropertyValue('--wine')
 const point=(x,y,z)=>[w*.5+r*(x*Math.cos(turn)-y*Math.sin(turn)),h*.52+r*(.32*(x*Math.sin(turn)+y*Math.cos(turn))-.58*z)]
 function path(pts,color=ink,width=.7,dash=[],fill=false){
  ctx.beginPath();pts.forEach(q=>ctx.lineTo(...point(...q)));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash)
  if(fill){ctx.fillStyle=S.dark?'#203449':'#f7f4ea';ctx.fill()}
  ctx.stroke()
 }
 function label(q,l){ctx.font='italic 18px Times New Roman';ctx.fillStyle=ink;ctx.fillText(l,...point(...q))}
 const axes=[[[ -1.43,0,0],[1.52,0,0]],[[0,-1.45,0],[0,1.48,0]],[[0,0,-1.45],[0,0,1.58]]]
 for(let i=-6;i<=6;i++){
  let a=i/5;ctx.globalAlpha=.26
  path([[a,-1.2,-.98],[a,1.2,-.98]],ink,.55,[2,3]);path([[-1.2,a,-.98],[1.2,a,-.98]],ink,.55,[2,3])
 }
 ctx.globalAlpha=.72
 axes.forEach(a=>path(a,ink,.85,[5,4]))
 for(let x of [-1,1])for(let y of [-1,1])path([[x,y,-.98],[x,y,0]],ink,.6,[3,3])
 ctx.globalAlpha=1
 const xyz=(x,y)=>[x,y,x*x-y*y]
 let cells=[]
 for(let i=-14;i<14;i++)for(let j=-14;j<14;j++){
  let x=i/14,y=j/14,a=1/14
  cells.push([x*Math.sin(turn)+y*Math.cos(turn),[xyz(x,y),xyz(x+a,y),xyz(x+a,y+a),xyz(x,y+a),xyz(x,y)]])
 }
 cells.sort((a,b)=>a[0]-b[0]).forEach(([_,q])=>path(q,ink,.62,[],true))
 for(let s of [-1,1])for(let b of [0,1])path(Array.from({length:81},(_,i)=>b?xyz(s,i/40-1):xyz(i/40-1,s)),ink,1.3)
 for(let b of [0,1])path(Array.from({length:81},(_,i)=>b?xyz(0,i/40-1):xyz(i/40-1,0)),wine,1.8)
 axes.forEach(([a,b],i)=>{
  let end=point(...b),o=point(0,0,0),angle=Math.atan2(end[1]-o[1],end[0]-o[0])
  path([[0,0,0],b],ink,.95,i===2?[]:[4,3])
  ctx.save();ctx.translate(...end);ctx.rotate(angle);ctx.fillStyle=ink;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-8,2.6);ctx.lineTo(-8,-2.6);ctx.fill();ctx.restore()
  label(b.map((v,j)=>v*1.05+(i===2&&j===0?.05:0)),'xyz'[i])
 })
 ctx.beginPath();ctx.arc(...point(0,0,0),3,0,7);ctx.fillStyle=wine;ctx.fill()
 el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);let x=e.clientX;el.onpointermove=ev=>{turn+=(ev.clientX-x)/135;x=ev.clientX;saddle()}}
 el.onpointerup=el.onpointercancel=()=>el.onpointermove=null
}
const labs=[
 ['韦恩图与集合运算','Venn diagrams',0,14,['A ∩ B','A ∪ B','A ∖ B','B ∖ A','Aᶜ','(A ∪ B)ᶜ'],['d',30,140,90]],
 ['单射、满射与双射','Types of maps',1,3,['1 → 1','1 → 2','1 → 3'],['#E',2,4,3],['#F',2,4,3]],
 ['复合函数与反函数','Composition and inverses',1,5,['g ∘ f','f ∘ g','(g ∘ f)⁻¹','(f ∘ g)⁻¹'],['x',-6,6,1]],
 ['单位圆与三角函数','Unit circle and graphs',2,3,['sin','cos','tan'],['θ°',0,360,45]],
 ['复平面与复数运算','Complex arithmetic',2,20,['z + w','z − w','z × w','z / w','z̄'],['Re z',-3,3,2],['Im z',-3,3,1],['Re w',-3,3,1],['Im w',-3,3,2]],
 ['收敛与发散（拓展）','Limits (extension)',3,10,['1/n','(−1)ⁿ','(−0.8)ⁿ','n/10'],['N',4,48,24],['ε × 100',5,80,22]],
 ['排列与组合','Permutations and combinations',4,6,['A(n,m)','C(n,m)'],['n',1,8,5],['m',0,8,3]],
 ['扩展欧几里得算法','Extended Euclidean algorithm',5,7,[],['a',-1500,1500,1071],['b',-1500,1500,462]],
 ['整除、同余与模','Divisibility and residues',5,3,[],['a',-40,40,17],['b',-40,40,-3],['m',2,16,5]]
]
let step=0
function lab(){
 let [z,e,i,j,modes,...ranges]=labs[c];step=0
 return `<div class="reader showLabs"><aside>${labs.map((l,k)=>`<a href="#labs/${k}" class="${c===k?'on':''}">${t(...l)}</a>`).join('')}</aside><section class="paper"><div class="crumb"><a href="${link(i,j)}">${roman[i]}　${t(...names[i])}</a>${pageSource(i,j)}</div><h1>${both(z,e)}</h1><div class="controls">${modes.length?`<select aria-label="Operation" id="op" onchange="draw()">${modes.map(m=>`<option>${m}</option>`).join('')}</select>`:''}${ranges.map(([n,min,max,v])=>`<label>${n} <input type="${c===7?'number':'range'}" min="${min}" max="${max}" value="${v}" oninput="step=0;draw()"><output></output></label>`).join('')}${c===7?`<button onclick="step=0;draw()">↺</button><button class="primary" id="advance" onclick="step++;draw()">${t('下一步','Next step')}</button>`:''}</div><div id="plot" aria-live="polite"></div><p>${fmt(both(...books[i].notes[j-1].slice(3)))}</p></section></div>`
}
function draw(){
 let m=$('#op')?.selectedIndex||0,[a,b,d,e]=[...document.querySelectorAll('.controls input')].map(el=>{if(el.type==='range')el.nextElementSibling.value=el.value;return el.valueAsNumber})
 const line=(x,y,u,v,col='currentColor',dash='')=>`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="${col}" stroke-width="1.6" stroke-dasharray="${dash}"/>`
 const circle=(x,y,r,f='currentColor',col='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${col}" stroke-width="2"/>`
 const txt=(x,y,v,col='currentColor')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="19" fill="${col}">${v}</text>`
 const red='var(--wine)',blue='var(--teal)',pi=Math.PI,round=x=>+x.toFixed(3),list=n=>Array.from({length:n},(_,k)=>k)
 const path=(pts,col)=>`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.6"/>`
 let g='',msg='',extra=''
 if(!c){
  let x=300-a/2,y=300+a/2
  let A=circle(x,150,108,'white'),B=circle(y,150,108,'white')
  g=`<defs><mask id="region"><rect width="600" height="300" fill="${m>3?'white':'black'}"/>${[A,B].map((v,k)=>[4,5].includes(m)&&(!k||m===5)||m===2&&k||m===3&&!k?v.replace('white','black'):m===4&&k||m===0&&k?'':v).reverse().sort((l,r)=>Number(l.includes('black'))-Number(r.includes('black'))).join('')}</mask><clipPath id="second">${B}</clipPath></defs><rect x="28" y="12" width="544" height="276" stroke="currentColor" fill="none"/><rect x="28" y="12" width="544" height="276" fill="${blue}" opacity=".45" mask="url(#region)" ${m===0?'clip-path="url(#second)"':''}/>`+circle(x,150,108,'none',red)+circle(y,150,108,'none','currentColor')+txt(x-63,153,'A',red)+txt(y+63,153,'B')+txt(55,44,'E')
  msg=$('#op').value+'　'+t(['同时属于 A 和 B','至少属于其一','属于 A 且不属于 B','属于 B 且不属于 A','全集中不属于 A','两者都不属于'][m],['In both sets','In either or both','Only in A','Only in B','Outside A','Outside both'][m])
 }else if(c===1){
  let dest=list(a).map(k=>k?(k%b):m%b),count=new Set(dest).size
  const y=(i,n)=>160+60*(i-(n-1)/2)
  g=txt(140,30,'E')+txt(460,30,'F')
  dest.forEach((v,k)=>{let l=y(k,a),r=y(v,b)
   g+=circle(140,l,6)+txt(109,l+6,k+1)+line(150,l,450,r,k?'currentColor':red)+txt(444,r+5,'›',k?'currentColor':red)})
  list(b).forEach(k=>g+=circle(460,y(k,b),6,blue)+txt(492,y(k,b)+6,k+1))
  msg=t('单射','Injective')+(count===a?' ✓':' ×')+'　'+t('满射','Surjective')+(count===b?' ✓':' ×')+'　'+t('双射','Bijective')+(count===a&&a===b?' ✓':' ×')
  extra=t('调整集合大小和第一个输入的去向，检查是否有撞点或遗漏。','Change the set sizes and first arrow to test for collisions or omissions.')
  $('#op').options[2].disabled=b<3
  if(b<3&&m===2){$('#op').selectedIndex=0;return draw()}
  if(b===4&&$('#op').length===3)$('#op').add(new Option('1 → 4'))
  if(b<4&&$('#op').length>3){$('#op').remove(3);if(m===3){$('#op').selectedIndex=0;return draw()}}
 }else if(c===2){
  let mid=[a+3,2*a,a/2,a-3][m],value=[mid*2,mid+3,mid-3,mid/2][m]
  ;[a,mid,value].forEach((v,k)=>{let x=96+204*k;g+=circle(x,150,48,'none',blue)+txt(x,156,v);if(k<2)g+=line(x+48,150,x+156,150)+txt(x+148,155,'›')+txt(x+102,126,[['f','g'],['g','f'],['g⁻¹','f⁻¹'],['f⁻¹','g⁻¹']][m][k],red)})
  msg=`f(x) = x + 3　 g(x) = 2x　 ${$('#op').value} (${a}) = ${value}`
 }else if(c===3){
  let theta=a*pi/180,X=132+102*Math.cos(theta),Y=150-102*Math.sin(theta),fn=[Math.sin,Math.cos,Math.tan][m]
  g=circle(132,150,102,'none','currentColor')+line(12,150,248,150)+line(132,30,132,272)+line(132,150,X,Y,red)+line(X,150,X,Y,blue)+line(132,150,X,150,blue)+circle(X,Y,5,red)+line(280,150,585,150)+line(280,25,280,275)+txt(280,174,0)+txt(430,174,'π')+txt(577,174,'2π')+txt(264,75,'1')+txt(261,235,'−1')
  let pts=[]
  for(let k=0;k<=360;k++){
   let v=fn(k*pi/180)
   if(Math.abs(v)>1.55){g+=path(pts,blue);pts=[]}else pts.push([280+k*300/360,150-v*80])
  }
  g+=path(pts,blue)+line(280+a*300/360,20,280+a*300/360,280,red,'4 3')
  if(Math.abs(fn(theta))<=1.55)g+=circle(280+a*300/360,150-fn(theta)*80,5,red)
  msg=`θ = ${a}°　 sin θ = ${round(Math.sin(theta))}　 cos θ = ${round(Math.cos(theta))}　 tan θ = ${a%180===90?t('未定义','undefined'):round(Math.tan(theta))}`
 }else if(c===4){
  let h=d*d+e*e,[u,v]=[[a+d,b+e],[a-d,b-e],[a*d-b*e,a*e+b*d],[(a*d+b*e)/h,(b*d-a*e)/h],[a,-b]][m],scale=118/Math.max(4,Math.abs(u||0),Math.abs(v||0))
  g=line(35,150,565,150)+line(300,15,300,282)+txt(567,138,'Re')+txt(280,25,'Im')
  let str=(x,y)=>round(x)+(y<0?' − ':' + ')+round(Math.abs(y))+'i'
  ;[[a,b,'z','currentColor'],[d,e,'w',blue],[u,v,'R',red]].forEach(([x,y,n,col])=>{if(!isFinite(x))return;let X=300+x*scale,Y=150-y*scale;g+=line(300,150,X,Y,col)+circle(X,Y,4,col)+txt(X+12,Y-6,n,col)})
  msg=`z = ${str(a,b)}　 w = ${str(d,e)}　 R = ${isFinite(u)?str(u,v):t('除数为零','Zero divisor')}`
 }else if(c===5){
  let eps=b/100,scale=m===3?116/(a/10):110
  g=`<rect x="38" y="${150-Math.min(135,eps*scale)}" width="530" height="${2*Math.min(135,eps*scale)}" fill="${blue}" opacity=".16"/>`+line(38,150,575,150)+line(38,12,38,288)+txt(583,172,'n')+txt(22,156,0)
  list(a).forEach(i=>{let n=i+1,v=[1/n,(-1)**n,(-.8)**n,n/10][m],x=38+n*522/a;g+=circle(x,150-v*scale,4,Math.abs(v)<eps?blue:red);if(n===a||n===1)g+=txt(x,289,n)})
  msg='ε = '+eps+'　'+t(['趋于 0','在 ±1 振荡，无极限','交替趋于 0','趋于正无穷'][m],['Tends to zero','Oscillates between ±1','Alternates towards zero','Grows without bound'][m])
  extra=t('阴影表示零附近的 ε 带。收敛到零要求任意 ε>0 下最终所有项都留在带内。有限图像不能代替证明。','Shading marks the ε-band at zero. Convergence to zero requires eventual containment for every ε>0. A finite plot alone cannot prove a limit.')
 }else if(c===6){
  let el=document.querySelectorAll('.controls input')[1];el.max=a;b=+el.value;el.nextElementSibling.value=b
  let choices=[]
  function pick(row){if(row.length===b){choices.push(row.join('')||'∅');return}
   for(let j=m&&row.length?row.at(-1)+1:1;j<=a;j++)if(!row.includes(j))pick([...row,j])}
  pick([])
  list(a).forEach(k=>g+=circle(300+(k-(a-1)/2)*68,50,23,'none',blue)+txt(300+(k-(a-1)/2)*68,56,k+1))
  choices.slice(0,15).forEach((s,k)=>g+=txt(110+190*(k%3),122+37*Math.floor(k/3),s,red))
  msg=`${m?'C':'A'}(${a}, ${b}) = ${choices.length}${choices.length>15?t('　仅示前 15 项','　First 15 shown'):''}`
 }else if(c===7){
  if([a,b].some(v=>!Number.isInteger(v)||Math.abs(v)>1500)){ $('#plot').textContent=t('请输入 −1500 到 1500 的整数','Enter integers from −1500 to 1500');return }
  let rows=[],x=1,y=0,u=0,v=1,A=a,B=b
  while(B){let q=Math.floor(A/Math.abs(B))*Math.sign(B),r=A-q*B
   rows.push(`<tr><td>${A} = ${q} × (${B}) + ${r}</td><td>${x-q*u}</td><td>${y-q*v}</td></tr>`)
   ;[x,u,y,v,A,B]=[u,x-q*u,v,y-q*v,B,r]}
  $('#advance').disabled=step>=rows.length
  let sign=A<0?-1:1
  $('#plot').innerHTML=`<table><tr><th>a = qb + r</th><th>x</th><th>y</th></tr>${rows.slice(0,step).join('')}</table><p>${step<rows.length?t('每行满足','Each row satisfies')+` r = ${a}x + (${b})y`:`gcd = ${Math.abs(A)} = ${a} × (${sign*x}) + (${b}) × (${sign*y})`}</p>`;return
 }else{
  let mod=v=>(v%d+d)%d,r=mod(a),s=mod(b)
  list(d).forEach(i=>{let angle=i*2*pi/d,X=300+112*Math.sin(angle),Y=150-112*Math.cos(angle)
   g+=circle(X,Y,19,i===r?red:i===s?blue:'none','currentColor')+txt(X,Y+6,i,i===r||i===s?'var(--paper)':'currentColor')})
  msg=`${a} mod ${d} = ${r}　 ${b} mod ${d} = ${s}　 ${d} ${r===s?'∣':'∤'} (${a} − ${b})`
  extra=`${a} ${r===s?'≡':'≢'} ${b} (mod ${d})　 (a+b) mod m = ${mod(a+b)}　 ab mod m = ${mod(a*b)}`
 }
 $('#plot').innerHTML=`<svg viewBox="0 0 600 300" role="img" aria-label="${esc(msg)}">${g}</svg><strong>${msg}</strong><div>${extra}</div>`
}

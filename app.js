const $=s=>document.querySelector(s), main=$('main'), modal=$('#modal')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const S={lang:0,dark:false,pause:matchMedia('(prefers-reduced-motion: reduce)').matches,read:[],fav:[],wrong:[],done:[],last:[0,1],...restore()}
function restore(){try{return JSON.parse(localStorage.foundation3||'{}')}catch{return {}}}
function save(){try{localStorage.foundation3=JSON.stringify(S)}catch{toast(t('存储不可用，进度仅本次有效','Storage unavailable. Session only.'))}}
function toggle(a,x){a.includes(x)?a.splice(a.indexOf(x),1):a.push(x);save()}
function t(z,e){return S.lang===1?e:z}
function both(z,e){return S.lang===2?z+'<span class="parallel">'+e+'</span>':t(z,e)}
let timer
function toast(x){$('#toast').textContent=x;clearTimeout(timer);timer=setTimeout(()=>$('#toast').textContent='',2500)}
const roman=['I','II','III','IV','V','VI']
const names=[['逻辑与集合','Logic and Sets'],['映射与函数','Maps and Functions'],['三角函数与复数','Trigonometric Functions and Complex Numbers'],['数列','Sequences'],['求和、求积与计数','Sum, Product and Counting'],['整数算术','Arithmetic on ℤ']]
const recap=[
['列真值表时先写原子命题。证明集合相等要双向包含，否定量词保留顺序。','Start truth tables with atoms. Prove both inclusions for set equality and preserve order when negating quantifiers.'],
['标明定义域和陪域。验证双射可对任意目标解出唯一输入。有限等势才可只证其中一项。','State domain and codomain. Solve uniquely for each target. One direction suffices for equally large finite sets.'],
['先查主值范围与分母。复数乘方先判象限，开方先补全 2kπ 再除以 n。','Check principal ranges and denominators. Choose the correct quadrant and add 2kπ before dividing angles by n.'],
['归纳写足初值。等比求和单列 q=1，二阶递推按判别式选解，再用两项初值定系数。','Check all base cases. Separate q=1. Classify roots by discriminant and fit both initial values.'],
['先画指标区域再换序。计数先问是否有序。奇偶和试 ±1，模 m 分类试单位根。','Sketch the index set before swapping sums. Decide if order matters. Try ±1 for parity and roots of unity for residues.'],
['余数必须非负且小于除数绝对值。辗转相除保留商，回代验算符号，消去前检查互素。','Keep remainders nonnegative and below the divisor magnitude. Save quotients, check signs after substitution and verify coprimality before cancellation.']]
const paths=[[[1,3,4,7,8],[9,13,14,15,16,17]],[[1,3,4,6,7],[13,14,18,19,23]],[[3,6,8,9,10],[11,12,17,20,22,23]],[[1,2,3,5],[7,13,15,16,18,23]],[[1,3,4,5,6],[6,7,8,9,10]],[[1,2,7,8,10],[4,11,12,13]]]
let offset=0
books.forEach((b,c)=>{b.notes=notes.slice(offset,offset+=b.pages.length);b.pages.forEach(pg=>pg.topics=topics[c].filter(x=>x[0]===pg.n))})
const kindNames={Définition:['定义','Definition'],Remarque:['注记','Remark'],Exemple:['例','Example'],Théorème:['定理','Theorem'],Proposition:['命题','Proposition'],Corollaire:['推论','Corollary'],Lemma:['引理','Lemma'],Exercise:['练习','Exercise'],Exercice:['练习','Exercise'],Mathshell:['选读','Further reading']}
function sourceList(pg){
 return pg.topics.map(([j,y,k,id,z,e])=>`<button onclick="original(${c},${j},${y})"><span>${t(...kindNames[k])} ${id}</span> <span>${both(z,e)}</span>${ic('arrow')}</button>`).join('')
}
const iconPaths={
book:'M12 6Q7 2 2 4V19Q7 17 12 21Q17 17 22 19V4Q17 2 12 6V21 M5 8L9 9 M5 12L9 13 M19 8L15 9 M19 12L15 13',
search:'M17 10a7 7 0 1 0-14 0 7 7 0 1 0 14 0 M15 15L21 21',
moon:'M20 15A9 9 0 0 1 9 3A9 9 0 1 0 20 15Z',
sun:'M17 12A5 5 0 1 0 7 12A5 5 0 1 0 17 12 M12 1V4 M12 20V23 M1 12H4 M20 12H23 M4 4L6 6 M18 18L20 20 M4 20L6 18 M18 6L20 4',
next:'M4 12H20M14 6L20 12L14 18',star:'M12 2L15 9L22 9L17 14L18 22L12 18L6 22L7 14L2 9L9 9Z',
menu:'M2 5H22 M2 12H22 M2 19H22',pause:'M8 5V19 M16 5V19',play:'M6 4L19 12L6 20Z',
redo:'M20 10A8 8 0 1 0 19 17 M20 4V10H14',arrow:'M9 5L16 12L9 19',close:'M5 5L19 19M5 19L19 5',
plane:'M2 18L12 22L22 18L12 14Z M2 12L12 16L22 12L12 8Z M2 6L12 10L22 6L12 2Z',
pen:'M3 21L8 20L21 7L17 3L4 16Z M14 6L18 10',list:'M3 5H4 M3 12H4 M3 19H4 M9 5H21 M9 12H21 M9 19H21'}
const ic=k=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${iconPaths[k]}"/></svg>`
const ib=(name,label,act)=>`<button class="ib" aria-label="${label}" title="${label}" onclick="${act}">${ic(name)}</button>`
let view,c,p
function header(){
 document.documentElement.lang=t('zh-CN','en')
 document.body.classList.toggle('dark',S.dark)
 $('header').innerHTML=`<div class="bar"><a class="brand" href="#home">${ic('book')}${t('数学基础','Mathematics')}</a><nav>${[['home','复习总览','Overview'],['read','章节阅读','Chapters'],['labs','交互演示','Lab'],['quiz','题库练习','Practice'],['exam','模拟考试','Exam'],['record','学习记录','Records']].map(([v,z,e])=>`<a class="${view===v?'active':''}" href="#${v}${v==='read'?'/'+S.last.join('/'):''}">${t(z,e)}</a>`).join('')}</nav><div class="tools">${ib('search',t('全文搜索','Search')+'  /','search()')}<select aria-label="语言 Language" onchange="S.lang=+this.value;save();render(true)">${['中文','EN','对照'].map((x,i)=>`<option value="${i}" ${i===S.lang?'selected':''}>${x}</option>`).join('')}</select>${ib(S.dark?'sun':'moon',t('切换主题','Theme'),'S.dark=!S.dark;save();header();ocean()')}${ib(S.pause?'play':'pause',S.pause?t('播放字符背景','Play ASCII'):t('暂停字符背景','Pause ASCII'),'S.pause=!S.pause;save();header();ocean()')}</div></div>`
}
const link=(i,j=1)=>'#read/'+i+'/'+j
const progress=i=>S.read.filter(x=>x.startsWith(i+'-')).length
const title=i=>both(...names[i])
function math(tex,display=false){
 let m=mathML[tex]
 if(window.katex)try{m=katex.renderToString(tex,{output:'mathml',displayMode:display,strict:'ignore'})}catch(err){console.warn(tex,err)}
 return `<span class="${display?'display':'inline'}" data-tex="${esc(tex)}">${m?display?m.replace('<math ','<math display="block" '):m:esc(tex)}</span>`
}
const fmt=x=>x.replace(/\$([^$]+)\$/g,(_,s)=>math(s))
function home(){
 const last=S.last
 return `<div class="cover"><div class="intro"><div class="edition"><span></span>${t('期末复习讲义','Final examination review')}</div><h1>${t('数学基础','Foundations of Mathematics')}</h1><div class="subtitle">${t('Foundations of Mathematics','数学基础')}</div><p>${t('全六章　·　110 页课件　·　48 道习题','6 chapters　·　110 pages　·　48 exercises')}</p><div class="actions"><a class="primary" href="${link(...last)}">${S.visited?t('继续阅读','Resume'):t('开始复习','Start reading')} ${ic('next')}</a><a href="#sheet/0"><i>ƒx</i> ${t('公式速查','Formulas')}</a></div></div><figure class="plate"><canvas id="saddle"></canvas><figcaption>${t('图 1　双曲抛物面','Fig. 1　Hyperbolic paraboloid')}　<i>z = x² − y²</i></figcaption></figure></div>
 <div class="lower"><section class="contents"><div class="sectionHead"><h2>${t('章节目录','Contents')}</h2><small>${t('已掌握','Mastered')}　${S.read.length} / 110</small></div>${books.map((b,i)=>`<a class="chapter" href="${link(i,last[0]===i?last[1]:1)}"><b>${roman[i]}</b><div>${t(...names[i])}<em>${names[i][S.lang===1?0:1]}</em></div><progress max="${b.pages.length}" value="${progress(i)}"></progress><small>${progress(i)} / ${b.pages.length}</small>${ic('arrow')}</a>`).join('')}</section><section class="daily"><div class="sectionHead"><h2>${ic('pen')} ${t('随堂一练','Quick practice')}</h2>${ib('redo',t('换一题','Another question'),'another()')}</div><div id="quick"></div></section></div>`
}
const tabs=()=>`<div class="tabs">${[['read','逐页精读','Read'],['map','知识图谱','Map'],['sheet','公式速查','Formulas'],['quiz','章节习题','Practice']].map(([v,z,e])=>`<a href="#${v}/${c}/${v==='read'?p:1}" class="${view===v?'on':''}">${t(z,e)}</a>`).join('')}</div>`
const choose=(v)=>`<select class="chooser" aria-label="Chapter" onchange="location.hash='#${v}/'+this.value+'/1'">${names.map((n,i)=>`<option value="${i}" ${i===c?'selected':''}>${roman[i]}　${t(...n)}</option>`).join('')}</select>`
// The only image request in the reader is for the selected page.
const pageImg=(i,j)=>'pages/'+(i+1)+'-'+String(j).padStart(2,'0')+'.png'
function pageSource(i,j){
 return `<button class="ref" title="${esc(books[i].file)}" onclick="original(${i},${j})">${ic('book')} ${t('课件','Lecture')} ${i+1} · p. ${j}</button>`
}
function inlinePage(el,i,j){
 if(el.open&&!el.querySelector('img')){
  el.insertAdjacentHTML('beforeend',`<button class="preview" onclick="original(${i},${j})"><img src="${pageImg(i,j)}" alt="${esc(books[i].file)} p. ${j}" width="1273" height="1800"></button>`)
 }
}
let pageView=null
function original(i,j,y=0){
 const b=books[i],n=b.notes[j-1],pg=b.pages[j-1],tip=margins[(i+1)+'.'+j]
 const image=pageImg(i,j), lang=(z,e)=>S.lang===1?both(z,e)+'<span class="parallel">'+z+'</span>':both(z,e)
 const menu=pg.topics.map(([,v,k,id,z,e])=>`<button aria-pressed="${v===y}" onclick="focusTopic(${v})"><span>${t(...kindNames[k])} ${id}</span><span>${both(z,e)}</span>${ic('arrow')}</button>`).join('')
 const full=pageView?.full||false
 const focusId=modal.contains(document.activeElement)?document.activeElement.id:''
 pageView={i,j,y,full,scale:1}
 modal.classList.add('comparing')
 modal.setAttribute('aria-label',t('原页对照阅读','Compare lecture and notes'))
 modal.innerHTML=`<div class="orig" data-page="${i}:${j}">
 <div class="folioBar">
  <div class="folioNav">
   <button id="prevPage" aria-label="${t('上一页','Previous page')}" onclick="flip(-1)" ${j===1?'disabled':''}>←</button>
   <label>${roman[i]}　<select aria-label="${t('选择页码','Go to page')}" onchange="original(${i},+this.value)">${b.pages.map(a=>`<option ${a.n===j?'selected':''} value="${a.n}">p. ${a.n}</option>`).join('')}</select> / ${b.pages.length}</label>
   <button id="nextPage" aria-label="${t('下一页','Next page')}" onclick="flip(1)" ${j===b.pages.length?'disabled':''}>→</button>
  </div>
  <div class="folioZoom">
   <button id="minus" aria-label="${t('缩小','Zoom out')}" onclick="zoomPage(1/1.25)">−</button>
   <output id="percent">100%</output>
   <button id="plus" aria-label="${t('放大','Zoom in')}" onclick="zoomPage(1.25)">+</button>
   <button id="fitPage" onclick="resetPage()">${t('适应宽度','Fit width')}</button>
   <button id="actualSize" onclick="zoomPage(1273/$('#pageFrame').offsetWidth)">${t('原始尺寸','Actual size')}</button>
  </div>
  <div class="folioEnd"><button id="fullPage" onclick="fullPageMode()"></button>${ib('close',t('关闭','Close'),'modal.close()')}</div>
 </div>
 <div class="spread">
  <div id="viewport" tabindex="0" aria-label="${t('拖动或双指缩放原页','Drag or pinch to zoom')}">
   <div class="facsimile" id="pageFrame"><img width="1273" height="1800" draggable="false" src="${image}" alt="${esc(b.file)} · p. ${j}"><span id="locationMark" aria-hidden="true">▶</span></div>
  </div>
  <section class="pageNotes" tabindex="0"><div class="eyeline">${t('第','Chapter ')}${i+1}${t('章','')}　${t(...names[i])}　·　p. ${j}</div>
   <h2>${lang(...n)}</h2>${math(n[2],true)}<p>${fmt(lang(n[3],n[4]))}</p>
   ${menu?`<div class="entries">${menu}</div>`:''}
   ${n[5]?`<details><summary>${t('展开证明与例解','Proof and worked reasoning')}</summary><p>${fmt(lang(n[5],n[6]))}</p></details>`:''}
   ${tip?`<div class="margin"><strong>${t('条件与易错点','Conditions and pitfalls')}</strong>　${lang(...tip)}</div>`:''}
   <div class="citation">${t('原课件','Source')}　${esc(b.file)} · p. ${j}<br><a href="${image}" target="_blank" rel="noopener">${t('单独查看高清原页','Open original image')} ↗</a></div>
  </section>
 </div></div>`
 if(!modal.open)modal.showModal()
 const box=$('#viewport'),frame=$('#pageFrame')
 Object.assign(pageView,{box,frame})
 frame.querySelector('img').onerror=()=>{frame.innerHTML=`<p>${t('原页加载失败','Image unavailable')}　<button onclick="original(${i},${j},${y})">${t('重试','Retry')}</button></p>`}
 bindPan(box)
 showFullState()
 focusTopic(y)
 const keep=['nextPage','prevPage'].includes(focusId)?document.getElementById(focusId):null
 ;(keep&&!keep.disabled?keep:box).focus({preventScroll:true})
}
function flip(dir){
 const {i,j}=pageView
 if(books[i].pages[j+dir-1])original(i,j+dir)
}
function focusTopic(y){
 const {box,frame,i,j}=pageView
 pageView.y=y
 const mark=$('#locationMark')
 if(!mark)return
 mark.hidden=!y
 mark.style.top=y+'%'
 const items=books[i].pages[j-1].topics
 modal.querySelectorAll('.entries button').forEach((el,k)=>el.setAttribute('aria-pressed',String(items[k][1]===y)))
 box.scrollTop=Math.max(0,frame.offsetHeight*y/100-box.clientHeight*.16)
 box.scrollLeft=Math.max(0,frame.offsetWidth*.09-30)
}
function zoomPage(factor,x,y,dx=0,dy=0){
 const v=pageView,{frame,box}=v
 const area=box.getBoundingClientRect(),before=frame.getBoundingClientRect()
 x??=area.left+box.clientWidth/2
 y??=area.top+box.clientHeight/2
 const u=(x-before.left)/before.width,w=(y-before.top)/before.height
 v.scale=Math.max(.5,Math.min(6,v.scale*factor))
 if(Math.abs(v.scale-1)<1e-10)v.scale=1
 frame.style.width=v.scale*100+'%'
 const after=frame.getBoundingClientRect()
 box.scrollLeft+=after.left+u*after.width-x-dx
 box.scrollTop+=after.top+w*after.height-y-dy
 $('#percent').value=Math.round(v.scale*100)+'%'
 $('#minus').disabled=v.scale<=.5
 $('#plus').disabled=v.scale>=6
}
function resetPage(){
 zoomPage(1/pageView.scale)
 focusTopic(pageView.y)
}
function bindPan(box){
 const pointers=new Map()
 function centre(){
  const [a,b]=pointers.values()
  if(!b)return {...a,d:0}
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)}
 }
 box.onpointerdown=e=>{
  if(e.button!==0||pointers.size>=2||e.target.closest('button'))return
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(box.hasPointerCapture(e.pointerId)||e.isTrusted)box.setPointerCapture(e.pointerId)
  box.classList.add('moving')
 }
 box.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  const from=centre()
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  const to=centre()
  zoomPage(from.d?to.d/from.d:1,from.x,from.y,to.x-from.x,to.y-from.y)
 }
 box.onpointerup=box.onpointercancel=box.onlostpointercapture=e=>{
  pointers.delete(e.pointerId)
  if(!pointers.size)box.classList.remove('moving')
 }
 box.addEventListener('wheel',e=>{
  if(e.shiftKey)return
  e.preventDefault()
  zoomPage(Math.exp(Math.max(-.35,Math.min(.35,-e.deltaY*(e.deltaMode ? .05 : .002)))),e.clientX,e.clientY)
 },{passive:false})
 box.ondblclick=e=>pageView.scale>1?resetPage():zoomPage(2,e.clientX,e.clientY)
}
let ownsScreen=false
function showFullState(){
 modal.classList.toggle('fullPage',pageView.full)
 $('#fullPage').textContent=pageView.full?t('退出全屏','Exit full screen'):t('全屏','Full screen')
}
async function fullPageMode(){
 const enter=!pageView.full
 pageView.full=enter
 showFullState()
 // A dialog cannot itself request native fullscreen. Expand the document instead.
 try{
  if(enter&&!document.fullscreenElement&&document.fullscreenEnabled){
   ownsScreen=true
   await document.documentElement.requestFullscreen()
   if(!modal.open&&document.fullscreenElement)await document.exitFullscreen()
  }else if(!enter&&ownsScreen&&document.fullscreenElement)await document.exitFullscreen()
 }catch{ownsScreen=false} // The full-window layout also works without the API.
}
document.addEventListener('fullscreenchange',()=>{
 if(ownsScreen&&!document.fullscreenElement){
  ownsScreen=false
  if(pageView){pageView.full=false;showFullState()}
 }
})
function releaseReader(){
 if(!pageView)return
 if(ownsScreen&&document.fullscreenElement)document.exitFullscreen().catch(()=>{})
 ownsScreen=false
 pageView=null
 modal.replaceChildren()
 modal.classList.remove('comparing','fullPage')
 modal.removeAttribute('aria-label')
}
modal.addEventListener('close',()=>{if(!modal.open)releaseReader()})
modal.addEventListener('keydown',e=>{
 if(!pageView||e.target.tagName==='SELECT'||e.altKey||e.metaKey||e.ctrlKey)return
 const actions={ArrowLeft:()=>flip(-1),ArrowRight:()=>flip(1),'+':()=>zoomPage(1.25),'=':()=>zoomPage(1.25),'-':()=>zoomPage(.8),'0':resetPage}
 if(e.key==='Escape'&&pageView.full){e.preventDefault();fullPageMode()}
 else if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
})


function sidebar(){
 return `<aside>${choose('read')}${books[c].notes.map((n,k)=>`<a href="${link(c,k+1)}" class="${p===k+1?'on':''}"><small>${S.read.includes(c+'-'+(k+1))?'✓':String(k+1).padStart(2,'0')}</small> ${t(...n)}</a>`).join('')}</aside>`
}
function read(){
 let b=books[c],n=b.notes[p-1],pg=b.pages[p-1],done=S.read.includes(c+'-'+p)
 let prev=p>1?link(c,p-1):c?link(c-1,books[c-1].pages.length):'#home',next=p<b.pages.length?link(c,p+1):c<5?link(c+1):'#exam'
 let tip=margins[(c+1)+"."+p]
 let targets=labs.map((a,i)=>[a,i]).filter(([a])=>a[2]===c||c===1&&a[2]===5&&p===15)
 return `<div class="reader ${S.fold?'fold':''}">${sidebar()}<section class="paper"><div class="crumb">${ib('menu',t('章节目录','Contents'),"document.querySelector('.reader').classList.toggle(innerWidth<860?'show':'fold');S.fold=document.querySelector('.reader').classList.contains('fold');if(innerWidth<860)document.querySelector('aside').scrollTop=Math.max(0,document.querySelector('aside .on').offsetTop-150);save()")} ${roman[c]}　${t(...names[c])} ${pageSource(c,p)}</div>${tabs()}<article><div class="eyeline">${pg.topics.map(x=>t(...kindNames[x[2]])+' '+x[3]).join('　')||'p. '+p}</div><h1>${both(...n)}</h1>${math(n[2],true)}<p>${fmt(both(n[3],n[4]))}</p>
 ${n[5]?`<details><summary>${t('展开证明与例解','Proof and worked reasoning')}</summary><p>${fmt(both(n[5],n[6]))}</p></details>`:''}
 ${tip?`<div class="margin"><strong>${t("条件与易错点","Conditions and pitfalls")}</strong>　${both(...tip)}</div>`:""}
 <div class="entries">${sourceList(pg)}</div>
 <details class="scan" ontoggle="inlinePage(this,${c},${p})"><summary>${t('课件原文 · 完整证明与图表','Original page · proofs and figures')}　p. ${p}</summary></details>
 <div class="related">${targets.map(([a,i])=>`<a href="#labs/${i}">${ic('plane')} ${t(...a)}</a>`).join('')}</div></article>
 <div class="actions pager"><a href="${prev}">← ${t('上一页','Back')}</a><button class="${done?'':'primary'}" onclick="toggle(S.read,'${c}-${p}');render(true)">${done?t('✓ 已掌握','✓ Mastered'):t('标为掌握','Mark mastered')}</button><a href="${next}">${t('下一页','Next')} →</a></div></section></div>`
}
function sheet(){
 return `<section class="wide">${choose(view)}${tabs()}<h1>${title(c)}</h1><h3>${t('考前重点','Before the exam')}</h3><p>${both(...recap[c])}</p>${view==='map'?`<div class="tree">${paths[c].map(row=>`<div>${row.map(j=>`<a href="${link(c,j)}">${both(...books[c].notes[j-1])}<small>p. ${j}</small></a>`).join('<i>↓</i>')}</div>`).join('')}</div>`:`<button class="primary" onclick="print()">${t('打印本章提纲','Print outline')}</button>${books[c].notes.map((n,k)=>`<div class="formula"><a href="${link(c,k+1)}">${both(...n)}</a>${math(n[2],true)}${pageSource(c,k+1)}</div>`).join('')}`}</section>`
}
function popup(html){releaseReader();modal.innerHTML=ib('close',t('关闭','Close'),'modal.close()')+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left)modal.close()}
function search(){
 popup(`<input id="query" placeholder="${t('搜索原文、公式、题目…','Search notes, formulas, exercises…')}" oninput="results(this.value)"><div id="hits"></div>`)
 $('#query').focus();results('')
}
function results(v){
 let rows=[],norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s]/g,''),key=norm(v)
 books.forEach((b,i)=>b.pages.forEach((pg,j)=>{
  let n=b.notes[j],raw=[...names[i],...n,pg.text,...pg.topics.flat(),...(margins[(i+1)+"."+(j+1)]||[])].join(' ')
  if(norm(raw).includes(key)){
   let inSource=key&&norm(pg.text).includes(key)
   let snippet=inSource&&pg.text.split('\n').find(line=>norm(line).includes(key))
   rows.push(`<div class="sourceMatch"><a href="${link(i,j+1)}"><small>${roman[i]} · p. ${j+1}</small> ${both(...n)}${snippet?`<span class="parallel">${esc(snippet)}</span>`:''}</a>${inSource?`<button class="searchSource" onclick="original(${i},${j+1})">${t('查看原页','Original')}</button>`:''}</div>`)
  }
 }))
 bank.forEach(q=>{if(norm(Object.values(q).join(' ')).includes(key))rows.push(`<a href="#quiz/${q.c}/${q.id%8+1}"><small>Q ${q.id+1}</small> ${fmt(t(q.zh,q.en))}</a>`)})
 $('#hits').innerHTML=`<small>${rows.length} ${t('条结果','results')}</small>`+rows.join('')
}
function render(keep=false,hash=location.hash.slice(1)){
 let y=scrollY
 modal.close();releaseReader()
 let [route,i,j]=hash.split('/')
 view=route||'home';c=+i||0;p=+j||1
 if(!Number.isInteger(c)||c<0||c>=(view==='labs'?labs.length:6))c=0
 if(!Number.isInteger(p)||p<1||p>(view==='quiz'?8:(books[c]?.pages.length||1)))p=1
 if(view==='read'){S.last=[c,p];S.visited=true;save()}
 header()
 const routes={home,read,map:sheet,sheet,labs:lab,quiz:practice,record:records,exam:examView}
 main.innerHTML=(Object.hasOwn(routes,view)?routes[view]:home)()
 if($('#saddle')){saddle();quick()}
 if($('#plot'))draw()
 if($('aside .on')){
  let pane=$('aside'),a=$('aside .on')
  if(view==='labs')pane.scrollLeft=a.offsetLeft-60
  else if(a.offsetTop>pane.clientHeight-90)pane.scrollTop=a.offsetTop-pane.clientHeight/2
 }
 window.scrollTo(0,keep?y:0)
}
function start(){
 onhashchange=()=>render()
 document.addEventListener('keydown',e=>{if(e.key==='/'&&!modal.open&&!/INPUT|TEXTAREA/.test(e.target.tagName)){e.preventDefault();search()}})
 document.addEventListener('click',e=>{if(e.target.closest('#hits a'))modal.close()})
 render();ocean()
 onresize=()=>{ocean();if($('#saddle'))saddle()}
 loadKatex()
}

async function loadKatex(){
 const hash='sha384-a1WQdjRj162i159OYq041X6I4K8NenkrI09LlPmiHg0YOb7CR+wJOraXwK9abpnE'
 const url='https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.js'
 try{
  let js=localStorage.katex0191
  if(!js){
   const r=await fetch(url,{integrity:hash,referrerPolicy:'no-referrer'})
   if(!r.ok)return
   js=await r.text()
  }
  const digest=await crypto.subtle.digest('SHA-384',new TextEncoder().encode(js))
  if('sha384-'+btoa(String.fromCharCode(...new Uint8Array(digest)))!==hash){localStorage.removeItem('katex0191');return}
  let tag=document.createElement('script');tag.textContent=js;document.head.appendChild(tag)
  document.querySelectorAll('[data-tex]').forEach(el=>el.outerHTML=math(el.dataset.tex,el.classList.contains('display')))
  localStorage.katex0191=js
 }catch{ /* The local typeset edition is already visible. */ }
}

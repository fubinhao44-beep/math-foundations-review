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
const books=[17,24,23,23,10,13].map(count=>({pages:Array.from({length:count},(_,i)=>({n:i+1,text:''}))}))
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
const localImages=new Map(),localDocs=new Map()
const pageImg=(i,j)=>localImages.get(i+':'+j)
function pageSource(i,j){return `<button class="ref" onclick="original(${i},${j})">${ic('book')} ${t('课件','Lecture')} ${i+1} · p. ${j}</button>`}
function selectMaterial(i,j,y){
 const input=document.createElement('input')
 input.type='file'
 input.multiple=true
 input.accept='.pdf,.png,.js'
 input.onchange=async()=>{
  let loaded=0
  for(const file of input.files){
   const m=/^([1-6])-(\d{2})\.png$/i.exec(file.name)
   if(m&&file.type==='image/png'&&books[m[1]-1].pages[m[2]-1]){
    const key=(m[1]-1)+':'+Number(m[2])
    if(localImages.has(key))URL.revokeObjectURL(localImages.get(key))
    localImages.set(key,URL.createObjectURL(file));loaded++
   }else if(file.type==='application/pdf'){
    const k=/^[1-6][. _-]/.test(file.name)?Number(file.name[0])-1:i
    if(localDocs.has(k))URL.revokeObjectURL(localDocs.get(k))
    localDocs.set(k,URL.createObjectURL(file));loaded++
   }else if(file.name==='source.js'&&file.size<2000000){
    // Parse data as JSON only. Never execute selected files.
    try{
     const index=JSON.parse((await file.text()).replace(/^const books=/,''))
     if(!Array.isArray(index)||index.length!==books.length||!index.every((b,k)=>b.pages.length===books[k].pages.length&&b.pages.every(pg=>typeof pg.text==='string')))continue
     books.forEach((b,k)=>b.pages.forEach((pg,h)=>pg.text=index[k].pages[h].text))
     loaded++
    }catch{}
   }
  }
  if(!loaded)return toast(t('未找到匹配的文件','No matching files'))
  if(document.querySelector('.scan'))document.querySelector('.scan').innerHTML=`<summary>${t('本地课件 · 原页对照','Local lecture material')}　p. ${p}</summary>${localPanel(c,p)}`
  original(i,j,y)
 }
 input.click()
}
function localPanel(i,j,y=0){
 const img=pageImg(i,j),pdf=localDocs.get(i)
 const controls=`<button class="ref" onclick="selectMaterial(${i},${j},${y})">${ic('book')} ${t('选择本地资料','Select local files')}</button>`
 if(img)return `<div class="facsimile"><img width="1273" height="1800" src="${img}" alt="p. ${j}" onclick="original(${i},${j})">${y?`<span style="top:${y}%">▶</span>`:''}</div>`+controls
 if(pdf)return `<iframe title="PDF p. ${j}" style="width:100%;height:62vh;border:0" src="${pdf}#page=${j}"></iframe>`+controls
 const n=books[i].notes[j-1],topic=books[i].pages[j-1].topics.find(v=>v[1]===y)
 return `<h3>${topic?topic[3]+' '+both(topic[4],topic[5]):both(...n)}</h3>${math(n[2],true)}<p>${fmt(both(n[3],n[4]))}</p><p>${t('公开版未附课件原件。可选择本章 PDF 或本地 pages 文件夹中的原页 PNG 对照阅读。另选本地复习网站的 source.js 可搜索课件原文。所选资料仅在本页临时使用，不上传。','Originals are excluded. Select your lecture PDF or original PNG pages from the local pages folder. Select the local source.js for full-text search. Files stay in this tab and are never uploaded.')}</p>${controls}`
}
function original(i,j,y=0){
 const url=pageImg(i,j)||(localDocs.has(i)?localDocs.get(i)+'#page='+j:'')
 popup(`<div class="orig" data-page="${i}:${j}"><div class="sectionHead">${url?`<a target="_blank" rel="noopener" href="${url}">${t('打开原页','Open page')} ↗</a>`:roman[i]}<div>${j>1?`<button onclick="original(${i},${j-1})">←</button>`:''} p. ${j} ${j<books[i].pages.length?`<button onclick="original(${i},${j+1})">→</button>`:''}</div></div>${localPanel(i,j,y)}</div>`)
 if(y&&pageImg(i,j)){
  const image=modal.querySelector('.facsimile')
  modal.scrollTop=image.offsetTop+image.offsetHeight*y/100-125
 }
}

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
 <details class="scan"><summary>${t("本地课件 · 原页对照","Local lecture material")}　p. ${p}</summary>${localPanel(c,p)}</details>
 <div class="related">${targets.map(([a,i])=>`<a href="#labs/${i}">${ic('plane')} ${t(...a)}</a>`).join('')}</div></article>
 <div class="actions pager"><a href="${prev}">← ${t('上一页','Back')}</a><button class="${done?'':'primary'}" onclick="toggle(S.read,'${c}-${p}');render(true)">${done?t('✓ 已掌握','✓ Mastered'):t('标为掌握','Mark mastered')}</button><a href="${next}">${t('下一页','Next')} →</a></div></section></div>`
}
function sheet(){
 return `<section class="wide">${choose(view)}${tabs()}<h1>${title(c)}</h1><h3>${t('考前重点','Before the exam')}</h3><p>${both(...recap[c])}</p>${view==='map'?`<div class="tree">${paths[c].map(row=>`<div>${row.map(j=>`<a href="${link(c,j)}">${both(...books[c].notes[j-1])}<small>p. ${j}</small></a>`).join('<i>↓</i>')}</div>`).join('')}</div>`:`<button class="primary" onclick="print()">${t('打印本章提纲','Print outline')}</button>${books[c].notes.map((n,k)=>`<div class="formula"><a href="${link(c,k+1)}">${both(...n)}</a>${math(n[2],true)}${pageSource(c,k+1)}</div>`).join('')}`}</section>`
}
function popup(html){modal.innerHTML=ib('close',t('关闭','Close'),'modal.close()')+html;if(!modal.open)modal.showModal();modal.scrollTop=0}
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
   let snippet=pg.text.split('\n').find(line=>key&&norm(line).includes(key))
   rows.push(`<a href="${link(i,j+1)}"><small>${roman[i]} · p. ${j+1}</small> ${both(...n)}${snippet?`<span class="parallel">${esc(snippet)}</span>`:''}</a>`)
  }
 }))
 bank.forEach(q=>{if(norm(Object.values(q).join(' ')).includes(key))rows.push(`<a href="#quiz/${q.c}/${q.id%8+1}"><small>Q ${q.id+1}</small> ${fmt(t(q.zh,q.en))}</a>`)})
 $('#hits').innerHTML=`<small>${rows.length} ${t('条结果','results')}</small>`+rows.join('')
}
function render(keep=false,hash=location.hash.slice(1)){
 let y=scrollY
 modal.close()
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

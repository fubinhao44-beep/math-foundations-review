let quickId=0,session=null
const types=[['选择题','Multiple choice'],['填空题','Fill in'],['计算题','Calculation'],['证明题','Proof']]
const rand=a=>a[Math.floor(Math.random()*a.length)]
function another(){quickId=rand(bank.filter(q=>q.type===0&&q.id!==quickId)).id;quick()}
function quick(){$('#quick').innerHTML=question(bank[quickId],true)}
function practice(){
 let q=bank[c*8+p-1]
 return `<section class="wide">${choose('quiz')}${tabs()}<div class="sectionHead"><h2>${title(c)}</h2><button onclick="location.hash='#quiz/${c}/'+rand([1,2,3,4,5,6,7,8].filter(v=>v!==p))">${ic('redo')} ${t('随机刷题','Shuffle')}</button></div>
 <div class="numbers">${bank.slice(c*8,c*8+8).map((v,i)=>`<a href="#quiz/${c}/${i+1}" class="${p===i+1?'on':''}">${i+1} ${S.wrong.includes(v.id)?'×':S.done.includes(v.id)?'✓':''}</a>`).join('')}</div>${question(q)}
 <div class="pager actions"><a href="#quiz/${c}/${p===1?8:p-1}">← ${t('上一题','Previous')}</a><a href="#quiz/${c}/${p%8+1}">${t('下一题','Next')} →</a></div></section>`
}
function question(q,short=false,test=false){
 let {id,type,opts}=q,proof=type===3,answered=test&&session.ended,entry=test?session.responses[id]??'':''
 let field=opts.length?opts.map((o,k)=>`<label><input type="radio" name="a${id}" value="${k}" ${entry===String(k)?'checked':''}><b>${'ABCD'[k]}.</b> ${o.includes('~')?both(...o.split('~').reverse()):o}</label>`).join(''):proof?`<textarea aria-label="Proof" rows="5" placeholder="${t('写下你的证明…','Write your proof…')}">${esc(entry)}</textarea>`:`<input aria-label="Answer" type="text" inputmode="text" value="${esc(entry)}" placeholder="${t('输入数值','Enter a number')}">`
 return `<div class="question" id="q${id}"><div class="crumb"><small>${roman[q.c]}　${t(...types[type])}　·　${q.src?t('课件原题','Lecture')+' '+q.src:t('自编模拟','Original practice')}</small>${ib('star',t('收藏题目','Bookmark'),`toggle(S.fav,${id});this.classList.toggle('saved')`).replace('class="ib"',`class="ib ${S.fav.includes(id)?'saved':''}"`)}</div>
 <div class="stem">${fmt(both(q.zh,q.en))}</div>${S.lang===2?'':`<details><summary>${t('英文题干','中文翻译')}</summary>${fmt(t(q.en,q.zh))}</details>`}
 <fieldset ${answered?'disabled':''} ${test?`oninput="session.responses[${id}]=answer(${id})"`:''}>${field}</fieldset>
 ${test&&!answered?'':`<div class="actions">${test?'':`<button class="primary" onclick="grade(${id})">${proof?t('参考证明与自评','Compare proof'):t('提交答案','Check answer')}</button><button onclick="this.parentNode.nextElementSibling.hidden=false">${t('提示','Hint')}</button>`}</div><div hidden>${fmt(both(q.hz,q.he))} <button onclick="reveal(${id})">${t('查看解析','Solution')}</button></div><div class="verdict" role="status"></div><div class="solution"></div>`}
 ${!test||answered?`<div class="related"><a href="${link(q.c,q.p)}">${t(...books[q.c].notes[q.p-1])} · p. ${q.p}</a></div>`:''}</div>`
}
function answer(id){
 let el=$('#q'+id)
 return (el.querySelector('input:checked,textarea,input[type=text]')?.value||'').trim()
}
function correct(q,raw){
 if(!raw)return false
 let v=raw.replace(/−/g,'-')
 return q.type===0?v===q.key:/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(v)&&+v===+q.key
}
function record(id,ok){
 if(!S.done.includes(id))S.done.push(id)
 if(S.wrong.includes(id)===ok)toggle(S.wrong,id)
 save()
}
function feedback(id,ok){
 $('#q'+id+' .verdict').textContent=ok?t('✓ 回答正确','✓ Correct'):t('× 已记入错题本','× Saved for review')
}
function grade(id){
 let q=bank[id],raw=answer(id)
 if(q.type!==3){
  if(!raw)return toast(t('请先作答','Enter an answer first'))
  let ok=correct(q,raw);record(id,ok);feedback(id,ok)
 }
 reveal(id)
}
function reveal(id){
 let q=bank[id],proof=q.type===3
 let steps=q.sz.split(/(?<=。)\//).map((z,k)=>fmt(both(z,q.se.split(' / ')[k]))).join('</li><li>')
 $('#q'+id+' .solution').innerHTML=proof?`<h3>${t('参考证明 · 逐项自评','Reference proof · self-check')}</h3><ol><li>${steps}</li></ol><div class="actions"><button onclick="assess(${id},true)">${t('全部满足','All met')}</button><button onclick="assess(${id},false)">${t('仍需复习','Needs review')}</button></div>`:`<h3>${t('答案','Answer')}　${q.type===0?'ABCD'[q.key]:q.key}</h3>${fmt(both(q.sz,q.se))}`
}
function assess(id,ok){record(id,ok);feedback(id,ok);if(view==='exam'){session.proofs[id]=ok;score()}}
function records(){
 return `<section class="wide"><h1>${t('学习记录','Study records')}</h1><p>${t('已掌握页数','Mastered pages')}　${S.read.length} / 110　　 ${t('已判题','Graded')}　${S.done.length} / 48</p>${books.map((b,k)=>`<a class="crumb row" href="${link(k)}">${title(k)}<small>${progress(k)} / ${b.pages.length}</small></a>`).join('')}${[[S.wrong,'错题本','Mistakes'],[S.fav,'收藏题目','Bookmarks']].map(([ids,z,e])=>`<h2>${t(z,e)} · ${ids.length}</h2>${ids.map(id=>{let q=bank[id];return `<a class="row" href="#quiz/${q.c}/${id%8+1}">${roman[q.c]}　${fmt(t(q.zh,q.en))}</a>`}).join('')||`<a href="#quiz">${t('暂无题目，前往练习','Empty. Go to practice')} →</a>`}`).join('')}<h2>${t('模考成绩','Exam results')}</h2>${(S.history||[]).map(v=>`<p>${esc(v.date)}　${v.grade} / 12</p>`).join('')||'—'}</section>`
}
function newExam(){
 let ids=[]
 books.forEach((_,k)=>[k%2,k%2+2].forEach(ty=>ids.push(k*8+2*ty+rand([0,1]))))
 session={ids,responses:{},proofs:{},date:new Date().toLocaleString()};render()
}
function examView(){
 if(!session)return `<section class="wide"><h1>${t('综合模拟考试','Mock final')}</h1><p>${t('每章随机抽取两题，共 12 题，建议用时 45 分钟。选择、填空、计算各 3 题，交卷后自动判分。另有 3 道证明题，按参考证明自评，每题 1 分。','Two random questions per chapter. Allow 45 minutes for 12 questions. Three each of multiple choice, fill-in and calculation are marked on submission. Self-assess the three proofs. One point per problem.')}</p><button class="primary" onclick="newExam()">${t('开始考试','Start exam')}</button></section>`
 let html=`<section class="wide"><div class="sectionHead"><h1>${t('综合模拟考试','Mock final')}</h1><div id="score"></div></div>${session.ids.map((id,k)=>`<h3>Q ${k+1}</h3>`+question(bank[id],false,true)).join('')}<button class="primary" onclick="${session.ended?'newExam()':'submitExam()'}">${session.ended?t('再考一次','New exam'):t('交卷','Submit exam')}</button></section>`
 if(session.ended)queueMicrotask(()=>{session.ids.forEach(id=>{if(bank[id].type!==3)feedback(id,correct(bank[id],session.responses[id]));else if(id in session.proofs)feedback(id,session.proofs[id]);reveal(id)});score()})
 return html
}
function submitExam(){
 session.ended=true
 session.ids.forEach(id=>{session.responses[id]=answer(id);if(bank[id].type!==3)record(id,correct(bank[id],session.responses[id]))})
 render()
}
function score(){
 let grade=session.ids.filter(id=>bank[id].type===3?session.proofs[id]:correct(bank[id],session.responses[id])).length
 let left=3-Object.keys(session.proofs).length
 $('#score').textContent=grade+' / 12　'+(left?t('待自评 ','Pending ')+left:t('已完成','Finished'))
 if(!left){let date=session.date;S.history=[{date,grade},...(S.history||[]).filter(row=>row.date!==date)].slice(0,30);save()}
}

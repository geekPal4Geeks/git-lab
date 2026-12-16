let cursor=null
let activeLesson=-1
let state={},persistent=true
try{
 if(localStorage.gitBeginner13)state=JSON.parse(localStorage.gitBeginner13)
 else{
 const old=JSON.parse(localStorage.gitBeginner11||'{}')
 state={en:old.en,dark:old.dark,draft:old.draft}
 for(const i of [8,10,11,12,13,15,16,17,18,19,20,21,22]){
 const j=({8:7,10:9,13:3})[i]??i
 if(old[j])state[i]=old[j]
 }
 }
}catch{persistent=false}
let spanish=!state.en
const $=s=>document.querySelector(s),t=s=>s.split('|')[spanish?0:1]||s.split('|')[0],esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function save(){try{localStorage.gitBeginner13=JSON.stringify(state)}catch{persistent=false}}
function draw(){
 save();document.body.classList.toggle('dark',!!state.dark);document.documentElement.lang=spanish?'es':'en'
 header();langControl()
 const i=units.findIndex(u=>'#'+u.id.replace(' ','-')===location.hash),u=units[i],el=$('main')
 const url=j=>'#'+units[j].id.replace(' ','-'),count=j=>state[j]?.length||0,done=j=>count(j)===units[j].steps.length
 const n=units.slice(0,15).filter((_,j)=>done(j)).length
 const warning=persistent?'':'<p>'+t('El navegador no permite guardar el progreso.|Browser storage unavailable.')+'</p>'
 el.classList.toggle('practice',!!u&&activeLesson===i)
 if(u&&activeLesson!==i)return reading(el,i,u,warning)
 if(!u){
  if(location.hash==='#recursos')resources(el,url)
  else home(el,url,count,done,n,warning)
  return
 }
 const history=state[i]??=[],k=Math.min(cursor??history.length,history.length),list=history.slice(0,k),s=u.steps[k],{r,log}=replay(i,list),cmd=s?.[0],guided=i<7||i>=15||i===8||i===9||i===10||i===13,terminal=s&&cmd!=='?'&&cmd!=='edit',level=i>=15?'Avanzado · Opcional|Advanced · Optional':guided?'Aprendo|Learn':i>=13?'Demuestro|Apply':'Practico|Practice'
 const prev=k?'<button id="back">← '+t('Paso anterior|Previous step')+'</button>':i?'<a class="action" href="'+url(i-1)+'">← '+t('Unidad anterior|Previous unit')+'</a>':''
 const button=(id,label)=>'<button id="'+id+'">'+t(label)+'</button>'
 const target='<div class="hint"><b>'+t('Resultado esperado|Expected result')+'</b><pre>'+goal+'</pre></div>'
 let task=''
 let next=''
 if(!s){task='<h2 class="good">✓ '+t('Unidad superada|Unit complete')+'</h2><p>'+explain(i,k,list)+'</p>';next='<a class="action primary" href="'+(i===14||i===units.length-1?'#':url(i+1))+'">'+(i===14||i===units.length-1?t('Ver mi progreso|View progress'):t('Siguiente unidad|Next unit'))+' →</a>'}
 else{
 task='<h2>'+t(s[1])+'</h2>'
 if(cmd==='?')task+=s[3].map((x,j)=>'<button type="button" class="option" aria-pressed="false" data-j="'+j+'"><span class="mark" aria-hidden="true">✓</span>'+t(x)+'</button>').join('')+'<button id="validate" class="primary" disabled>'+t('Comprobar respuesta|Check answer')+'</button>'
 if(terminal&&guided)task+='<p>'+(i>=8&&i<=10?stepHint(i,k,cmd):t(s[2]))+'</p><button id="fill"><code>'+esc(cmd)+'</code></button><p><small>'+t('Pulsa el comando y luego Ejecutar.|Click the command, then Run.')+'</small></p>'
 if(!guided||!terminal)task+='<div class="help">'+(terminal?'<div class="hint">'+stepHint(i,k,cmd)+'</div><button id="fill"><code>'+esc(cmd)+'</code></button>':'<button id="ask">'+icon('book')+t('Pedir pista|Get a hint')+'</button><div id="hint" aria-live="polite"></div>')+'</div>'
 if(cmd==='edit')task+=target
 }
 if(terminal&&!guided&&i!==13)task=task.replace('<button id="fill">','<details class="reveal"><summary>'+t('Ver comando|Show command')+'</summary><button id="fill">').replace('</code></button>','</code></button></details>')
 if(k&&s)task='<p class="good">✓ '+t('Paso completado|Step complete')+' · '+k+'</p><p class="muted">'+explain(i,k,list)+'</p>'+task
 if(k<history.length){
 next=button('forward','Paso siguiente →|Next step →')
 task='<small>'+t('Estás revisando un paso ya completado.|Reviewing a completed step.')+'</small>'+task
 }
 const menu=history.length?'<details class="unitOptions"><summary>'+t('Opciones|Options')+'</summary>'+button('reset','Reiniciar unidad|Restart unit')+'</details>':''
 let right=''
 if(i===12&&k<2)right='<article><div class="cols"><div class="hint"><b>'+t('Tu versión · main|Your version · main')+'</b><br>Status: open for orders</div><div class="hint"><b>'+t('Otra rama · tasting|Other branch · tasting')+'</b><br>Status: ready for tasting</div></div>'+(k===0?'<pre>'+esc(r.work['banner.txt'])+'</pre>':'<p>'+t('Hemos combinado las dos versiones. Puedes editar el texto y comprobarlo antes de seguir.|Both versions are combined. Edit and check the text before moving on.')+'</p><textarea aria-label="banner.txt" spellcheck="false">'+esc(state.draft??goal)+'</textarea><div id="checks"></div><div class="controls"><button id="store" class="primary">'+t('Guardar archivo|Save file')+'</button>'+button('combine','Volver a combinar|Combine again')+'</div>')+'</article>'
 else if(terminal||log.length)right='<div class="terminal"><div class="foot"><b>›_ Terminal · Café App</b><span class="branch">⑂ '+(r.emptyFolder?t('Carpeta vacía|Empty folder'):r.branch)+'</span></div><pre id="out">'+esc(log.join('\n\n')||t('Escribe un comando para empezar.|Enter a command to begin.'))+'</pre>'+(terminal?'<form><span>$</span><input aria-label="Git" autocomplete="off" spellcheck="false" placeholder="git …"><button class="primary">'+t('Ejecutar|Run')+'</button></form>':'')+'</div><details class="box" '+(i===12?'open':'')+'><summary>'+t('Repositorio|Repository')+' · '+(r.emptyFolder?t('Carpeta vacía|Empty folder'):r.branch)+'</summary>'+(r.emptyFolder||r.unborn?[]:repoPaths(r)).map(f=>'<b>'+f+'</b><pre>'+esc(r.work[f])+'</pre>').join('')+'</details>'
 else right='<article><b>'+t('Guía rápida|Quick guide')+'</b><p>'+prose(readings[i][0])+'</p></article>'
 if(r.emptyFolder||r.unborn)right=right.split('<details class="box"')[0]
 el.innerHTML=warning+lessonShell(i,'<div class="foot"><button id="review" type="button" class="action">'+icon('book')+t('Volver a la lectura|Review lesson')+'</button><span class="unitbadge">'+t(level)+' · '+Math.min(k+1,u.steps.length)+' / '+u.steps.length+'</span>'+menu+'</div><h1>'+u.id+' · '+t(u.name)+'</h1><p>'+t(u.goal)+'</p><div class="grid"><section><article>'+task+'<div role="alert" id="error"></div></article><div class="foot">'+prev+next+'</div></section><section>'+right+'</section></div>')
 bindLesson(i)
 $('#review').onclick=()=>{activeLesson=-1;draw();scrollTo(0,0)}
 const error=m=>{$('#error').textContent=t(m)}
 const advance=c=>{history[k]=c;cursor=k+1;draw()}
 if($('#forward'))$('#forward').onclick=()=>{cursor=k+1;draw()}
 if($('#back'))$('#back').onclick=()=>{cursor=k-1;draw()}
 if($('#reset'))$('#reset').onclick=()=>{if(confirm(t('¿Borrar solo el progreso de esta unidad?|Clear progress in this unit only?'))){state[i]=[];cursor=null;activeLesson=-1;if(i===12)delete state.draft;draw()}}
 if($('#out'))$('#out').scrollTop=$('#out').scrollHeight
 if(!s)return
 if($('#ask'))$('#ask').onclick=()=>{
 $('#hint').innerHTML='<div class="hint">'+stepHint(i,k,cmd)+'</div>'
 $('#ask').hidden=true
 }
 function fill(){$('input').value=cmd;$('input').focus()}
 if($('#fill'))$('#fill').onclick=fill
 if(cmd==='?'){
 let selected=null
 const options=document.querySelectorAll('.option')
 options.forEach(b=>b.onclick=()=>{
 selected=Number(b.dataset.j)
 options.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
 $('#validate').disabled=false
 error('')
 })
 $('#validate').onclick=()=>{if(selected===s[4])advance('?');else error(t('Revisa tu elección. |Review your choice. ')+stepHint(i,k,cmd))}
 }
 if(cmd==='edit'){
 const area=$('textarea')
 function check(){
 const v=area.value.replace(/\n$/,''),checks=[[v.split('\n')[0]===goal.split('\n')[0],'Título correcto|Correct title'],[!/(<{7}|={7}|>{7})/.test(v),'Sin marcadores|No markers'],[v.split('\n')[1]===goal.split('\n')[1],'Estado combinado exacto|Exact combined status'],[v.split('\n').length===2,'Solo dos líneas|Only two lines']]
 $('#checks').innerHTML=checks.map(([ok,m])=>'<div class="'+(ok?'good':'')+'">'+(ok?'✓ ':'○ ')+t(m)+'</div>').join('')
 $('#store').disabled=v!==goal;return v===goal
 }
 area.oninput=()=>{state.draft=area.value;save();check()}
 $('#combine').onclick=()=>{area.value=goal;area.oninput()}
 $('#store').onclick=()=>{if(check())advance('edit')};check()
 }
 if(terminal)$('form').onsubmit=e=>{
 e.preventDefault()
 let c=$('input').value.trim().replace(/^\$\s*/,'').replace(/\s+/g,' ')
 const isCommit=cmd.startsWith('git commit')
 if(c==='git log'&&cmd==='git log --oneline')c=cmd
 if(c!==cmd&&!(isCommit&&/^git commit -m ("[^"\n]+"|'[^'\n]+')$/.test(c)&&c.slice(15,-1).trim()&&!c.includes('&&'))){
 if(['git status','git log --oneline','git diff','git diff --cached','git branch'].includes(c)){
 const out=$('#out');out.textContent+='\n$ '+c+'\n'+run(r,c).out;out.scrollTop=out.scrollHeight;$('input').value='';error('Consulta realizada. Sigue con el objetivo del paso.|Query complete. Continue with the step.');return}
 error(t('El paso sigue pendiente. |Step pending. ')+stepHint(i,k,cmd));return
 }
 const result=run(r,c);if(!result.ok)return error(result.out)
 advance(c)
 }
}
$('#theme').onclick=()=>{state.dark=!state.dark;draw()}
onhashchange=()=>{cursor=null;activeLesson=-1;draw();scrollTo(0,0)}
draw()

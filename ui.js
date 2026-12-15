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
 header()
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
 const list=state[i]??=[],k=list.length,s=u.steps[k],{r,log}=replay(i,list),cmd=s?.[0],guided=i<7||i>=15,terminal=s&&cmd!=='?'&&cmd!=='edit',level=i>=15?'Avanzado · Opcional|Advanced · Optional':guided?'Aprendo|Learn':i>=13?'Demuestro|Apply':'Practico|Practice'
 const prev=k?'<button id="back">← '+t('Paso anterior|Previous step')+'</button>':i?'<a class="action" href="'+url(i-1)+'">← '+t('Unidad anterior|Previous unit')+'</a>':''
 const button=(id,label)=>'<button id="'+id+'">'+t(label)+'</button>'
 const target='<div class="hint"><b>'+t('Resultado esperado|Expected result')+'</b><pre>'+goal+'</pre></div>'
 let task=''
 if(!s)task='<h2 class="good">✓ '+t('Unidad superada|Unit complete')+'</h2><p>'+explain(i,k,list)+'</p><a class="action primary" href="'+(i===14||i===units.length-1?'#':url(i+1))+'">'+(i===14||i===units.length-1?t('Ver mi progreso|View progress'):t('Siguiente unidad|Next unit'))+' →</a>'
 else{
 task='<h2>'+t(s[1])+'</h2>'
 if(cmd==='?')task+=s[3].map((x,j)=>'<button class="option" data-j="'+j+'">'+t(x)+'</button>').join('')
 if(terminal&&guided)task+='<p>'+t(s[2])+'</p><button id="fill"><code>'+esc(cmd)+'</code></button><p><small>'+t('Pulsa el comando y luego Ejecutar.|Click the command, then Run.')+'</small></p>'
 if(!guided||!terminal)task+='<div id="hint"></div>'+button('ask','Pedir pista|Hint')
 if(cmd==='edit')task+=target
 }
 if(k&&s)task='<p class="good">✓ '+t('Paso completado|Step complete')+' · '+k+'</p><p class="muted">'+explain(i,k,list)+'</p>'+task
 let right=''
 if(i===12&&k<2)right='<article><div class="cols"><div class="hint"><b>'+t('Tu versión · main|Your version · main')+'</b><br>Status: open for orders</div><div class="hint"><b>'+t('Otra rama · tasting|Other branch · tasting')+'</b><br>Status: ready for tasting</div></div>'+(k===0?'<pre>'+esc(r.work['banner.txt'])+'</pre>':'<p>'+t('Hemos combinado las dos versiones. Puedes editar el texto y comprobarlo antes de seguir.|Both versions are combined. Edit and check the text before moving on.')+'</p><textarea aria-label="banner.txt" spellcheck="false">'+esc(state.draft??goal)+'</textarea><div id="checks"></div><div class="controls"><button id="store" class="primary">'+t('Guardar archivo|Save file')+'</button>'+button('combine','Volver a combinar|Combine again')+'</div>')+'</article>'
 else if(terminal||log.length)right='<div class="terminal"><div class="foot"><b>›_ Terminal · Café App</b><span class="branch">⑂ '+(r.emptyFolder?t('Carpeta vacía|Empty folder'):r.branch)+'</span></div><pre id="out">'+esc(log.join('\n\n')||t('Escribe un comando para empezar.|Enter a command to begin.'))+'</pre>'+(terminal?'<form><span>$</span><input aria-label="Git" autocomplete="off" spellcheck="false" placeholder="git …"><button class="primary">'+t('Ejecutar|Run')+'</button></form>':'')+'</div><details class="box" '+(i===12?'open':'')+'><summary>'+t('Repositorio|Repository')+' · '+(r.emptyFolder?t('Carpeta vacía|Empty folder'):r.branch)+'</summary>'+(r.emptyFolder||r.unborn?[]:repoPaths(r)).map(f=>'<b>'+f+'</b><pre>'+esc(r.work[f])+'</pre>').join('')+'</details>'
 else right='<article><b>'+t('Guía rápida|Quick guide')+'</b><p>'+prose(readings[i][0])+'</p></article>'
 el.innerHTML=warning+'<div class="foot"><a class="tag" href="#">← Git Lab · '+t('Temario|Course')+'</a><button id="review" type="button" class="action">'+icon('book')+t('Volver a la lectura|Review lesson')+'</button><span class="unitbadge">'+t(level)+' · '+Math.min(k+1,u.steps.length)+' / '+u.steps.length+'</span></div><h1>'+u.id+' · '+t(u.name)+'</h1><p>'+t(u.goal)+'</p><div class="grid"><section><article>'+task+'<div role="alert" id="error"></div></article><div class="foot">'+prev+(k?button('reset','Reiniciar unidad|Restart unit'):'')+'</div></section><section>'+right+'</section></div>'
 $('#review').onclick=()=>{activeLesson=-1;draw();scrollTo(0,0)}
 const error=m=>{$('#error').textContent=t(m)}
 const advance=c=>{list.push(c);draw()}
 if($('#back'))$('#back').onclick=()=>{list.pop();draw()}
 if($('#reset'))$('#reset').onclick=()=>{if(confirm(t('¿Borrar solo el progreso de esta unidad?|Clear progress in this unit only?'))){state[i]=[];activeLesson=-1;if(i===12)delete state.draft;draw()}}
 if($('#out'))$('#out').scrollTop=$('#out').scrollHeight
 if(!s)return
 if($('#ask'))$('#ask').onclick=()=>{
 $('#hint').innerHTML='<div class="hint">'+t(s[2])+'</div>'
 if(terminal){$('#ask').textContent=t('Ver comando|Show command');$('#ask').onclick=()=>{$('#ask').textContent=cmd;$('#ask').onclick=fill}}
 else $('#ask').hidden=true
 }
 function fill(){$('input').value=cmd;$('input').focus()}
 if($('#fill'))$('#fill').onclick=fill
 document.querySelectorAll('.option').forEach(b=>b.onclick=()=>Number(b.dataset.j)===s[4]?advance('?'):error(t('Inténtalo de nuevo. |Try again. ')+t(s[2])))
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
 error(t('Este paso sigue pendiente. No se modificó nada. |Step pending. Nothing changed. ')+t(s[2]));return
 }
 const result=run(r,c);if(!result.ok)return error(result.out)
 advance(c)
 }
}
$('#theme').onclick=()=>{state.dark=!state.dark;draw()}
onhashchange=()=>{activeLesson=-1;draw();scrollTo(0,0)}
draw()

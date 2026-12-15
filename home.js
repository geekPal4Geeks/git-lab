const paths={
book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
box:'M2 7L12 2L22 7V18L12 23L2 18ZM2 7L12 12L22 7M12 12V23M7 5L17 10',
moon:'M21 14A9 9 0 0 1 10 3A9 9 0 1 0 21 14Z',
sun:'M12 7a5 5 0 1 0 .1 0M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M5 19l1-1M18 6l1-1',
play:'M6 4L20 12L6 20Z',code:'M8 6L2 12L8 18M16 6L22 12L16 18M14 3L10 21',
quiz:'M5 4H19V22H5ZM9 2H15V6H9ZM9 13L11 15L16 10',
flag:'M5 22V3Q10 1 14 4L21 3V14Q16 16 12 13L5 14',
tick:'M4 13L10 19L21 6',download:'M12 2V16M6 10L12 16L18 10M3 16V21H21V16',
copy:'M9 9H21V21H9ZM5 15H3V3H15V5',terminal:'M4 6L10 12L4 18M12 18H21',level:'M5 20V15M12 20V9M19 20V4',
next:'M9 5L16 12L9 19',branch:'M6 3V16M6 16a3 3 0 1 0 .1 0M18 3a3 3 0 1 0 .1 0M18 9Q18 16 6 16'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="'+(k=='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'}
function header(){
 const res=location.hash==='#recursos'
 for(const [id,pic,label,active] of [['route','book','Ruta de aprendizaje|Learning path',!res],['resources','box','Recursos|Resources',res]]){
 const a=$('#'+id);a.innerHTML=icon(pic)+t(label);a.classList.toggle('active',active)
 }
 $('#theme').innerHTML=icon(state.dark?'sun':'moon')
 document.querySelectorAll('[data-lang]').forEach(b=>{
 b.setAttribute('aria-pressed',String(b.lang===document.documentElement.lang))
 b.onclick=()=>{spanish=b.lang==='es';state.en=!spanish;draw()}
 })
}
function home(el,url,count,done,n,warning){
 const labels=['Pendiente|Pending','En curso|In progress','Completado|Completed'].map(t)
 const statusOf=j=>done(j)?2:count(j)?1:0
 const c=units.slice(0,15).filter((_,j)=>statusOf(j)===1).length,p=Math.round(n*100/15)
 let next=units.slice(0,15).findIndex((_,j)=>!done(j))
 const topics=['Introducción|Introduction','Gestiona las versiones de tu proyecto|Learn to save changes','Trabaja con ramas|Practice branches and commits','Demuestra lo aprendido|Collaborate and apply your skills','Avanzado · Opcional|Advanced · Optional']
 const rows=filter=>topics.map((topic,g)=>{
 let a=units.map((u,j)=>{
 if((j>=15?4:Number(u.id.slice(0,2)))!==g||filter!=='all'&&statusOf(j)!==Number(filter))return ''
 const [pic,name]=j===0?['book','Introducción|Introduction']:j===14?['flag','Reto final|Final challenge']:[7].includes(j)?['quiz','Evaluación|Assessment']:['terminal','Práctica|Practice']
 return '<a href="'+url(j)+'" class="row '+(j===14?'final':'')+'"><b class="tile t'+Math.min(g,3)+'">'+icon(pic)+'</b><div><small>'+u.id+' &nbsp; · &nbsp; '+t(name)+'</small><strong>'+t(u.name)+'</strong></div><span class="badge '+['','blue','green'][statusOf(j)]+'">'+labels[statusOf(j)]+'</span>'+icon('next')+'</a>'
 }).join('')
 return a?'<section><h3><span>'+(g===4?'+':'0'+g)+'</span> '+t(topic)+'</h3>'+a+'</section>':''
 }).join('')||'<p>'+t('No hay unidades con este estado.|No units match this filter.')+'</p>'
 const progress='<aside><section class="panel"><h2>'+t('Tu progreso|Your progress')+'</h2><div class="stats"><div class="ring" style="--p:'+p+'%"><strong>'+p+'%</strong></div><div><strong>'+n+t(' de 15| of 15')+'</strong>'+t('unidades completadas|units completed')+'</div></div>'+['Completadas|Completed','En curso|In progress','Pendientes|Pending'].map((m,j)=>'<p><i class="dot d'+j+'"></i>'+t(m)+'<b>'+[n,c,15-n-c][j]+'</b></p>').join('')+'<hr><p>'+icon('level')+t('Nivel actual|Current level')+'<b>'+t('Principiante|Beginner')+'</b></p></section><a href="#recursos" class="panel resource">'+icon('box')+'<div><strong>'+t('Recursos del curso|Course resources')+'</strong><small>'+t('Comandos y material opcional|Commands and optional material')+'</small></div>'+icon('next')+'</a></aside>'
 el.innerHTML=warning+'<article class=hero><div class=eyebrow>'+icon('branch')+' GIT LAB</div><h1>'+t('Ejercicios de Git<span>:</span><br>Resuelve problemas reales|Git exercises<span>:</span><br>Solve real problems')+'</h1><p>'+t('Practica Git paso a paso en tu navegador. Escribe comandos, observa los cambios y comprueba tu solución sin instalar nada.|Practice Git step by step in your browser. Type commands, observe changes and check your solution without installing anything.')+'</p><a class=primary href="'+url(Math.max(0,next))+'">'+icon('play')+t(next<0?'Repasar curso|Review course':n+c?'Continuar curso|Continue course':'Empezar curso|Start course')+'</a></article><div class=columns><div><div class=bar><h2>'+t('Ruta de aprendizaje|Learning path')+'</h2><select aria-label="'+t('Filtrar por estado|Filter by status')+'" id="filter"><option value="all">'+t('Todos los estados|All statuses')+'</option>'+labels.map((v,j)=>'<option value="'+j+'">'+v+'</option>').join('')+'</select></div><div class=meta>'+t('15 unidades · 12 prácticas · 1 evaluación · 1 reto final · 8 extras opcionales|15 units · 12 labs · 1 assessment · 1 final challenge · 8 optional labs')+'</div><div id="list">'+rows('all')+'</div><button id="restartAll">'+t('Reiniciar todo el curso|Reset entire course')+'</button></div>'+progress+'</div>'
 $('#filter').onchange=e=>$('#list').innerHTML=rows(e.target.value)
 $('#restartAll').onclick=()=>{if(confirm(t('¿Borrar todos los avances de este curso en este navegador, incluidos los extras?|Clear all course progress in this browser, including optional labs?'))){state={en:state.en,dark:state.dark};draw()}}
}
function resources(el,url){
 const seen=new Set()
 el.innerHTML='<a href="#">← '+t('Ruta de aprendizaje|Learning path')+'</a><h1>'+t('Recursos del curso|Course resources')+'</h1><section class="panel read"><h2>'+t('Guía de comandos|Command guide')+'</h2><p>'+t('Abre un comando para ver cuándo usarlo y acceder a su práctica.|Open a command to see when to use it and visit its lab.')+'</p>'+units.slice(0,15).map((u,i)=>u.steps.map(([cmd,what,why])=>{
 const key=cmd.startsWith('git commit')?'commit':cmd
 if(!cmd.startsWith('git ')||seen.has(key))return ''
 seen.add(key)
 return '<details><summary><code>'+esc(cmd)+'</code></summary><div class="inside">'+t(what)+' '+t(why)+'<a href="'+url(i)+'">'+u.id+' · '+t(u.name)+' →</a></div></details>'
 }).join('')).join('')+'</section><h2>'+t('Avanzado · Opcional|Advanced · Optional')+'</h2>'+units.map((_,j)=>j).slice(15).map(i=>'<a class="panel resource" href="'+url(i)+'">'+icon('terminal')+t(units[i].name)+icon('next')+'</a>').join('')
}

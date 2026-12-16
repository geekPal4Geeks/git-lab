let menuOpen=false,queryText=''
const lessonLink=i=>'#'+units[i].id.replace(' ','-')
function langControl(){
 const picker=$('.languages')
 if(!picker)return
 const flag=spanish?'<svg viewBox="0 0 24 16" aria-hidden="true"><path fill="#aa151b" d="M0 0h24v16H0z"/><path fill="#f1bf00" d="M0 4h24v8H0z"/><path fill="#a72626" d="M6 6h2v4H6z"/></svg>':'<svg viewBox="0 0 24 16" aria-hidden="true"><path fill="#fff" d="M0 0h24v16H0z"/><path stroke="#b22234" stroke-width="1.22" d="M0 .6h24M0 3h24M0 5.5h24M0 8h24M0 10.5h24M0 13h24M0 15.4h24"/><path fill="#3c3b6e" d="M0 0h11v8.6H0z"/><path stroke="#fff" stroke-dasharray="1 1" d="M1 2h9M1 4h9M1 6h9"/></svg>'
 picker.innerHTML='<button id="swapLang" aria-label="'+t('Cambiar idioma a inglés|Switch language to Spanish')+'" title="'+t('Cambiar a English|Cambiar a Español')+'">'+flag+(spanish?'es':'en')+'</button>'
 $('#swapLang').onclick=()=>{spanish=!spanish;state.en=!spanish;queryText='';draw()}
}
function linksFor(i){
 const arrow=(j,title,dir)=>'<a class="stepArrow" aria-label="'+title+'" title="'+title+'" '+(units[j]?'href="'+lessonLink(j)+'"':'aria-disabled="true"')+'><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path transform="'+(dir?'rotate(180 12 12)':'translate(0 0)')+'" d="M20 12H4m7-7-7 7 7 7"/></svg></a>'
 return arrow(i-1,t('Unidad anterior|Previous unit'),false)+arrow(i+1,t('Unidad siguiente|Next unit'),true)
}
function lessonShell(i,body){
 return '<div class="lp"><div class="lpbar"><div class="lparrows">'+linksFor(i)+'</div><div class="lptitle">'+t('Git Lab · Fundamentos de control de versiones|Git Lab · Version Control Fundamentals')+'</div><button id="toggleMenu" aria-controls="unitIndex" aria-expanded="'+menuOpen+'" aria-label="'+t('Menú de unidades|Lesson menu')+'"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.3"><path d="M2 5h20M6 12h16M10 19h12"/></svg></button></div><div class="lpbody"><div class="lpcontent">'+body+'</div><aside id="unitIndex" '+(menuOpen?'':'hidden')+'><h2>'+t('Menú|Menu')+'</h2><label class="lpsearch"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="M15 15l7 7"/></svg><input type="search" id="findLesson" autocomplete="off" placeholder="'+t('Buscar en estos ejercicios|Search these exercises')+'" aria-label="'+t('Buscar unidad|Search units')+'"></label><div id="unitLinks"></div></aside></div></div>'
}
function bindLesson(i){
 const btn=$('#toggleMenu'),panel=$('#unitIndex'),search=$('#findLesson'),list=$('#unitLinks')
 if(!btn)return
 const norm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 function populate(){
 list.innerHTML=units.map((u,j)=>{
 const label=t(u.name),completed=state[j]?.length===u.steps.length
 if(!norm([u.id,label,t(u.goal),...u.steps.map(x=>x[0])].join(' ')).includes(norm(queryText.trim())))return ''
 return '<a '+(i===j?'aria-current="page" ':'')+'href="'+lessonLink(j)+'"><span>'+u.id+'</span><span>'+label+'</span><span class="lpicon '+(completed?'completed':'pending')+'" aria-label="'+t(completed?'Completada|Completed':'Pendiente|Pending')+'">'+icon(completed?'tick':'book')+'</span></a>'
 }).join('')||'<p>'+t('No hay coincidencias.|No matches found.')+'</p>'
 }
 search.value=queryText;populate()
 search.oninput=()=>{queryText=search.value;populate();list.scrollTop=0}
 function show(open){
 menuOpen=open;panel.hidden=!open;btn.setAttribute('aria-expanded',String(open))
 if(open){const current=list.querySelector?.('[aria-current]');if(current)list.scrollTop=Math.max(0,current.offsetTop-list.clientHeight/3)}
 }
 btn.onclick=()=>show(!menuOpen)
 panel.onkeydown=e=>{if(e.key==='Escape'){show(false);btn.focus()}}
 list.onclick=e=>{if(e.target.closest('a')){queryText='';show(false);search.value=''}}
 show(menuOpen)
}

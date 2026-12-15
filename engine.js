// Snapshot-based simulator. Only the supported grammar below is interpreted.
const tr=(a,b)=>spanish?a:b, clone=x=>JSON.parse(JSON.stringify(x)), keys=(...maps)=>[...new Set(maps.flatMap(m=>Object.keys(m)))].sort()
const same=(a,b)=>keys(a,b).every(k=>a[k]===b[k]),has=(o,k)=>Object.hasOwn(o,k)
const current=r=>r.cs[r.branches[r.branch]], dirty=r=>!same(r.work,r.idx)||!same(r.idx,current(r).tree)
function requireLab(ok,es,en){if(!ok)throw Object.assign(Error(tr(es,en)),{english:en})}
function historyOf(r,start=current(r).id){
 let seen=new Set(),out=[]
 function walk(id){if(!id||seen.has(id))return;seen.add(id);let c=r.cs[id];out.push(c);c.parents.forEach(walk)}
 walk(start);return out
}
function initRepo(id){
 const r={...clone(seeds[id]),id,stack:[],conflicts:[],merge:null,events:{},commands:[],screen:[],patch:null,seq:0}
 if(id===8)mergeBranch(r,'feature-banner')
 return r
}
function repoPaths(r){return keys(r.work,r.idx,current(r).tree)}
function short(r,f){
 if(r.conflicts.includes(f))return 'UU'
 const h=current(r).tree[f],a=r.idx[f],w=r.work[f]
 if(h==null&&a==null)return '??'
 return (h===a?' ':h==null?'A':a==null?'D':'M')+(w===a?' ':w==null?'D':'M')
}
function statusText(r,compact){
 const lines=repoPaths(r).filter(f=>short(r,f)!=='  ').map(f=>short(r,f)+' '+f)
 if(compact)return lines.join('\n')
 let out=['On branch '+r.branch],staged=[],modified=[],unknown=[],conflicts=[]
 const label={A:'new file:',M:'modified:',D:'deleted:'}
 if(r.initial)out.push("","No commits yet")
 if(r.up[r.branch]&&r.remote[r.up[r.branch]]===current(r).id)out.push("Your branch is up to date with 'origin/"+r.up[r.branch]+"'.")
 if(r.up[r.branch]&&r.remote[r.up[r.branch]]!==current(r).id)out.push("Your branch is "+(historyOf(r).some(c=>c.id===r.remote[r.up[r.branch]])?'ahead of':'behind')+" 'origin/"+r.up[r.branch]+"' by 1 commit.")
 if(r.merge)out.push(r.conflicts.length?'You have unmerged paths.\n  (fix conflicts and run "git commit")':'All conflicts fixed but you are still merging.\n  (use "git commit" to conclude merge)')
 for(let f of repoPaths(r)){
  let [x,y]=short(r,f)
  if(x==='U')conflicts.push('both modified:   '+f)
  else if(x==='?')unknown.push(f)
  else{
   if(label[x])staged.push(label[x].padEnd(13)+f)
   if(label[y])modified.push(label[y].padEnd(13)+f)
  }
 }
 function group(title,help,list){if(list.length)out.push('\n'+title+':\n  ('+help+')\n\t'+list.join('\n\t'))}
 group('Changes to be committed','use "git restore --staged <file>..." to unstage',staged)
 group('Unmerged paths','use "git add <file>..." to mark resolution',conflicts)
 group('Changes not staged for commit','use "git add <file>..." to update what will be committed',modified)
 group('Untracked files','use "git add <file>..." to include in what will be committed',unknown)
 if(!lines.length&&!r.merge)out.push('nothing to commit, working tree clean')
 else if(!staged.length&&!r.merge)out.push(modified.length?'\nno changes added to commit (use "git add" and/or "git commit -a")':'\nnothing added to commit but untracked files present (use "git add" to track)')
 return out.join('\n')
}
function hunks(a='',b=''){
 const lines=s=>s.match(/[^\n]*\n|[^\n]+$/g)||[],x=lines(a),y=lines(b)
 const m=x.length,n=y.length,D=Array.from({length:m+1},()=>new Uint16Array(n+1))
 for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)D[i][j]=x[i]===y[j]?1+D[i+1][j+1]:Math.max(D[i+1][j],D[i][j+1])
 let i=0,j=0,all=[]
 while(i<m||j<n){
  if(x[i]===y[j]){i++;j++;continue}
  const h={i,j,minus:[],plus:[]}
  while((i<m||j<n)&&x[i]!==y[j]){
   if(i<m&&(j===n||D[i+1][j]>=D[i][j+1]))h.minus.push(x[i++]);else h.plus.push(y[j++])
  }
  all.push(h)
 }
 return all
}
function diffText(a,b,mode='',files=keys(a,b)){
 return files.filter(f=>a[f]!==b[f]).map(f=>{
  if(mode==='name')return f
  let hs=hunks(a[f],b[f])
  if(mode==='stat')return f+' | '+hs.map(h=>'+'.repeat(h.plus.length)+'-'.repeat(h.minus.length)).join('')
  return 'diff --git a/'+f+' b/'+f+'\n--- '+(a[f]==null?'/dev/null':'a/'+f)+'\n+++ '+(b[f]==null?'/dev/null':'b/'+f)+'\n'+hs.map(h=>'@@ -'+(h.i+1)+','+h.minus.length+' +'+(h.j+1)+','+h.plus.length+' @@\n'+h.minus.map(l=>'-'+l).join('')+h.plus.map(l=>'+'+l).join('')).join('').trimEnd()
 }).join('\n')
}
function applyTree(base,ours,theirs,label){
 let tree={...ours},conflicts=[]
 for(const f of keys(base,ours,theirs)){
  const a=base[f],b=ours[f],c=theirs[f]
  if(c===a||b===c)continue
  if(b===a){if(c==null)delete tree[f];else tree[f]=c;continue}
  let x=(b||'').split('\n'),y=(c||'').split('\n'),pre=[],post=[]
  while(x.length&&x[0]===y[0]){pre.push(x.shift());y.shift()}
  while(x.length&&x.at(-1)===y.at(-1)){post.unshift(x.pop());y.pop()}
  tree[f]=[...pre,'<<<<<<< HEAD',...x,'=======',...y,'>>>>>>> '+label,...post].join('\n')
  conflicts.push(f)
 }
 return {tree,conflicts}
}
function record(r,msg,extra={}){
 let h=2166136261
 const parents=extra.parents||[current(r).id,...(r.merge?[r.merge]:[])]
 for(const c of JSON.stringify([msg,parents,r.idx,++r.seq]))h=Math.imul(h^c.charCodeAt(0),16777619)
 const id=(h>>>0).toString(16).padStart(8,'0').slice(0,7)
 r.cs[id]={id,msg,parents,tree:{...r.idx},...extra}
 r.branches[r.branch]=id;r.merge=null
 return '['+r.branch+' '+id+'] '+msg
}
function mergeBranch(r,b){
 requireLab(has(r.branches,b),'No existe esa rama. Consulta git branch.','Unknown branch. Check git branch.')
 requireLab(!dirty(r)&&!r.merge,'Guarda tus cambios antes de fusionar.','Save your changes before merging.')
 const id=r.branches[b],other=historyOf(r,id),base=historyOf(r).find(c=>other.includes(c))
 if(base.id===id)return 'Already up to date.'
 if(base.id===current(r).id){r.branches[r.branch]=id;r.work={...r.cs[id].tree};r.idx={...r.work};return 'Fast-forward'}
 let m=applyTree(base.tree,r.work,r.cs[id].tree,b)
 if(r.id===10)r.events.savedBeforeMerge=r.stack[0]?.key
 r.merge=id;r.work=m.tree;r.conflicts=m.conflicts;r.idx={...m.tree}
 for(let f of r.conflicts)r.idx[f]=current(r).tree[f]
 if(r.conflicts.length)return r.conflicts.map(f=>'Auto-merging '+f+'\nCONFLICT (content): Merge conflict in '+f).join('\n')+'\nAutomatic merge failed; fix conflicts and then commit the result.'
 return record(r,'Merge '+b)
}
function resolve(r,name='HEAD'){
 let [,ref,suffix]=name.match(/^([^~^]+)((?:[~^]\d*)*)$/)||[]
 let id=ref==='HEAD'?current(r).id:has(r.branches,ref)?r.branches[ref]:has(r.tags,ref)?r.tags[ref]:ref?.startsWith('origin/')&&has(r.remote,ref.slice(7))?r.remote[ref.slice(7)]:Object.keys(r.cs).find(k=>ref?.length>=4&&k.startsWith(ref))
 for(const [,op,num] of (suffix||'').matchAll(/([~^])(\d*)/g)){
  if(op==='^')id=r.cs[id]?.parents[(+num||1)-1]
  else for(let j=0;j<(num===''?1:+num)&&id;j++)id=r.cs[id]?.parents[0]
 }
 requireLab(id,'Referencia desconocida. Busca el identificador real en git log.','Unknown reference. Look up the actual ID in git log.')
 return r.cs[id]
}
function describe(r,c){
 let names=[]
 for(const b of Object.keys(r.branches))if(r.branches[b]===c.id)names.push((b===r.branch?'HEAD -> ':'')+b)
 for(const b of Object.keys(r.tags))if(r.tags[b]===c.id)names.push('tag: '+b)
 for(const b of Object.keys(r.remote))if(r.remote[b]===c.id)names.push('origin/'+b)
 return c.id+(names.length?' ('+names.join(', ')+')':'')+' '+c.msg
}
function patchPrompt(r){
 let p=r.patch,h=p.todo[0]
 return p.f+' · '+(p.total-p.todo.length+1)+'/'+p.total+'\n'+h.minus.map(x=>'-'+x).join('')+h.plus.map(x=>'+'+x).join('')+'\n'+'Stage this hunk [y,n,q,?]?'
}
function tokens(line){
 let list=[],word='',q=''
 for(let c of line.trim()){
  if(q){if(c===q)q='';else word+=c}
  else if(c==="'"||c==='"')q=c
  else if(/\s/.test(c)){if(word)list.push(word);word=''}
  else if(c==='#'&&!word)break
  else word+=c
 }
 requireLab(!q,'Cierra las comillas del mensaje.','Close the quotation marks.')
 if(word)list.push(word)
 return list
}
function runOne(r,line){
 const E=r.events,H=current(r),h=H.tree
 if(r.patch){
  let p=r.patch,c=line.trim().toLowerCase()
  if(c==='?')return 'y - stage this hunk\nn - do not stage this hunk\nq - quit\n'+patchPrompt(r)
  requireLab(['y','n','q','s'].includes(c),'Responde y, n o q antes de escribir otro comando.','Answer y, n or q before entering another command.')
  if(c==='s')return 'Sorry, cannot split this hunk'+'\n'+patchPrompt(r)
  let x=p.todo.shift()
  if(c==='y'){
   let a=r.idx[p.f].match(/[^\n]*\n|[^\n]+$/g)||[]
   a.splice(x.i+p.delta,x.minus.length,...x.plus);p.delta+=x.plus.length-x.minus.length;r.idx[p.f]=a.join('');E.patch=true
  }
  if(c==='q'||!p.todo.length){r.patch=null;return statusText(r,true)}
  return patchPrompt(r)
 }
 const args=tokens(line.replace(/^\$\s*/,'')),program=args.shift()
 if(!program)return ''
 const args0=args[0]; const usage=()=>{
   const examples={add:'git add README.md',diff:'git diff --cached',status:'git status',log:'git log --oneline',show:'git show HEAD',revert:'git revert <id>',branch:'git branch -vv',push:'git push -u origin <rama>',merge:'git merge main',stash:'git stash list',switch:'git switch <rama>'}
   const hint=program==='git'&&has(examples,args0)?examples[args0].replace('<rama>',tr('<rama>','<branch>')):'help'
   throw Error(tr('No reconozco esa instrucción u opción. Revisa los espacios y la ortografía. Ejemplo: ','Unknown command or option. Check spacing and spelling. Example: ')+hint)
 }
 if(program==='help'||program==='git'&&['help','--help'].includes(args[0]))return labHelp(true)
 if(program==='clear'){r.screen=[];return ''}
 if(program==='history')return r.commands.slice(-30).join('\n')
 if(program==='ls'&&args.length)usage();if(program==='ls')return keys(r.work).join('\n')
 const checkFile=f=>requireLab(repoPaths(r).includes(f),tr('Archivo desconocido. Usa ls y copia la ruta exacta.','Unknown file. Use ls and copy the exact path.'),'Unknown file. Use ls and copy the exact path.')
 if(program==='cat'||program==='grep'){
  if(program==='grep'&&args.splice(0,2).join(' ')!=='-n .')usage()
  if(!args.length)usage()
  return args.map(f=>{checkFile(f);return program==='cat'?r.work[f]:r.work[f].split('\n').map((l,k)=>l?f+':'+(k+1)+':'+l:'').filter(Boolean).join('\n')}).join('\n')
 }
 requireLab(program==='git','Empieza por git y un espacio. Prueba git status o escribe help.','Start with git and a space. Try git status or type help.')
 const cmd=args.shift(),flag=(...s)=>s.some(k=>args.includes(k)),opt=(...ok)=>{if(args.some(a=>a.startsWith('-')&&!ok.includes(a)))usage()}
 const vals=args.filter(a=>!a.startsWith('-')).map(a=>a.replace(/^\.\//,''))
 const mode=flag('--name-only')?'name':flag('--stat')?'stat':''
 const clean=()=>requireLab(!dirty(r)&&!r.merge,'Hay cambios pendientes. Revísalos con git status y guárdalos primero.','Pending changes. Check git status and save your work first.')
 const ready=()=>requireLab(!r.conflicts.length,'Resuelve el conflicto en el editor, guarda y usa git add con el archivo.','Resolve the conflict in the editor, save and stage the file with git add.')
 if(cmd==='status'){
  opt('-s','--short','-sb','-bs','--branch','-b','--porcelain');if(vals.length)usage()
  E.status=true;return (flag('-sb','-bs','-s','--short')&&flag('-sb','-bs','-b','--branch')?'## '+r.branch+'\n':'')+statusText(r,flag('-s','--short','-sb','-bs','--porcelain'))
 }
 if(cmd==='log'){
  opt('--oneline','--decorate','--all','--graph','--reverse','--stat','--name-only','-n',...args.filter(a=>/^-\d+$/.test(a)))
  if(vals.length>(flag('-n')?2:1)||flag('-n')&&!/^\d+$/.test(args[args.indexOf('-n')+1]))usage()
  let num=args.find(a=>/^-\d+$/.test(a))?.slice(1)|| (flag('-n')?args[args.indexOf('-n')+1]:null)
  let ref=vals.filter(x=>x!==num)[0],cs=historyOf(r,resolve(r,ref).id)
  if(flag('--all'))for(let id of [...Object.values(r.branches),...Object.values(r.remote)])for(let c of historyOf(r,id))if(!cs.includes(c))cs.push(c)
  if(num)cs=cs.slice(0,+num)
  if(flag('--reverse'))cs.reverse()
  if(cs.length>=2)E.log=true
  return cs.map(c=>(flag('--graph')?(c.parents.length>1?'*   ':'* '):'')+describe(r,c)+(mode?'\n'+diffText(r.cs[c.parents[0]]?.tree||{},c.tree,mode):'')).join('\n')
 }
 if(cmd==='show'){
  opt('--stat','--format=','--name-only','--oneline','--decorate','--no-patch','-s','--')
  if(vals.length>1&&!flag('--'))usage()
  let c=resolve(r,vals[0]);E.shown=c.id;let a=r.cs[c.parents[0]]?.tree||{}
  return (flag('--format=')?'':describe(r,c)+'\n')+(flag('-s','--no-patch')?'':diffText(a,c.tree,mode,vals.length>1?vals.slice(1):keys(a,c.tree)))
 }
 if(cmd==='diff'){
  opt('--cached','--staged','--','--stat','--name-only')
  let cached=flag('--cached','--staged'),base=cached?h:r.idx,end=cached?r.idx:r.work,files=keys(base,r.idx)
  if(vals.length&&!repoPaths(r).includes(vals[0])&&!flag('--')){base=resolve(r,vals.shift()).tree;files=keys(base,r.idx)}
  if(vals.length){vals.forEach(checkFile);files=vals}
  let out=diffText(base,end,mode,files)
  if(out&&!mode){if(cached&&files.includes('config.txt'))E.index=true;if(!cached&&files.includes('README.md'))E.work=true}
  if(!cached&&!mode)E.inspected=JSON.stringify(r.work)
  if(cached&&out&&!mode&&!vals.length)E.checked=JSON.stringify(r.idx)
  return out
 }
 if(cmd==='add'){
  opt('--','-A','--all','-p','--patch')
  let broad=flag('-A','--all')||vals.some(v=>v==='.'||v.includes('*'))
  if(broad&&[2,4,10].includes(r.id))throw Error(tr('Este reto exige una selección precisa. Indica los archivos o bloques necesarios.','This lab requires selective staging. Specify files or hunks.'))
  let fs=broad?repoPaths(r):vals
  if(flag('-p','--patch')){
   if(!fs.length)fs=keys(r.idx).filter(f=>r.idx[f]!==r.work[f])
   if(fs.length!==1)usage()
   let f=fs[0];checkFile(f);ready()
   const todo=hunks(r.idx[f],r.work[f])
   if(!todo.length)return 'No changes.'
   r.patch={f,todo,total:todo.length,delta:0};return patchPrompt(r)
  }
  requireLab(fs.length,'Indica qué archivo quieres preparar después de git add. Usa ls para ver los nombres.','Give git add a file name. Use ls to list files.')
  fs.forEach(checkFile)
  for(const f of fs){r.idx[f]=r.work[f];r.conflicts=r.conflicts.filter(x=>x!==f)}
  return ''
 }
 if(cmd==='reset'||cmd==='restore'){
  requireLab(!r.conflicts.length,'Termina la resolución del conflicto o cancela la fusión con git merge --abort.','Resolve the conflict or cancel with git merge --abort.')
  opt('--','--staged','-S')
  const staged=cmd==='reset'||flag('--staged','-S')
  if(cmd==='reset'&&vals[0]==='HEAD')vals.shift()
  if(cmd==='restore'&&!vals.length)usage()
  const fs=!vals.length||vals.includes('.')?repoPaths(r):vals
  fs.forEach(checkFile)
  for(const f of fs){if(staged){if(has(h,f))r.idx[f]=h[f];else delete r.idx[f]}else if(has(r.idx,f))r.work[f]=r.idx[f]}
  return statusText(r,true)
 }
 if(cmd==='commit'){
  ready()
  if(r.id===8&&args[0]==='--amend'){
   const old=current(r)
   requireLab(!r.merge&&old.parents.length===2&&!seeds[8].cs[old.id]&&args.length===2&&args[1]==='--no-edit','Usa git commit --amend --no-edit después de terminar la fusión.','Use git commit --amend --no-edit after completing the merge.')
   return record(r,old.msg,{parents:[...old.parents]})
  }
  let msg=args[1]
  if(args.length===1&&flag('--no-edit')&&r.merge)msg='Merge branches'
  else if(!args.length&&r.merge)msg='Merge branches'
  else if(args.length!==2||!['-m','--message'].includes(args[0])||!msg?.trim())throw Error(tr('Escribe git commit -m "Mensaje breve" con el mensaje entre comillas.','Use git commit -m "Short message" with quotes around your message.'))
  requireLab(r.merge||!same(h,r.idx),'No hay cambios preparados. Revisa git status y selecciona los archivos con git add.','Nothing staged. Check git status and select files with git add.')
  let output=record(r,msg,{patch:!!E.patch,reviewed:E.checked===JSON.stringify(r.idx)})
  E.patch=false;E.checked=null;return output
 }
 if(cmd==='merge'){
  if(args.length!==1)usage()
  if(args[0]==='--abort'&&r.merge){r.merge=null;r.conflicts=[];r.idx={...h};r.work={...h};return statusText(r,true)}
  return mergeBranch(r,args[0])
 }
 if(cmd==='revert'){
  opt('--no-edit');if(vals.length!==1)usage()
  clean();let c=resolve(r,vals[0])
  if(c.parents.length!==1)usage()
  let m=applyTree(c.tree,h,r.cs[c.parents[0]].tree,c.id)
  requireLab(!m.conflicts.length&&!same(h,m.tree),'No se puede invertir limpiamente. Comprueba qué commit introdujo el error.','Cannot apply the inverse cleanly. Check which commit introduced the error.')
  r.idx=m.tree;r.work={...m.tree}
  return record(r,'Revert "'+c.msg+'"',{undo:c.id})
 }

 if(cmd==='switch'||cmd==='checkout'){
  if(args.length!==1)usage()
  const b=args[0]==='-'?r.last:args[0]
  requireLab(has(r.branches,b),'Rama desconocida. Consulta git branch para ver las disponibles.','Unknown branch. Run git branch to see available names.')
  if(b===r.branch)return "Already on '"+b+"'"
  clean();r.last=r.branch;r.branch=b;r.idx={...current(r).tree};r.work={...r.idx}
  if(b==='bugfix'&&r.stack.length&&E.listed)E.visit=r.stack[0].key
  if(b==='main'&&E.visit)E.back=E.visit
  return "Switched to branch '"+b+"'"
 }
 if(cmd==='stash'){
  let action=args[0]?.startsWith('-')?'push':args.shift()||'push'
  ready()
  if(action==='push'||action==='save'){
   if(args.length&&!(args.length===2&&args[0]==='-m')&&!(action==='save'&&args.length===1))usage()
   requireLab(!r.merge,'Termina primero la fusión.','Finish the merge first.')
   let files=keys(h,r.idx),work=Object.fromEntries(files.map(f=>[f,r.work[f]]))
   if(same(h,work)&&same(h,r.idx))return 'No local changes to save'
   let entry={key:++r.seq,work,idx:{...r.idx},base:h,msg:args.at(-1)||H.msg,b:r.branch}
   r.stack.unshift(entry);r.idx={...h};r.work={...r.work,...h};for(let f of files)if(!has(h,f))delete r.work[f]
   E.listed=false;return 'Saved working directory and index state On '+r.branch+': '+entry.msg
  }
  if(action==='list'){if(args.length)usage();if(r.stack.length)E.listed=true;return r.stack.map((s,k)=>'stash@{'+k+'}: On '+s.b+': '+s.msg).join('\n')}
  if(!['apply','pop','drop','show'].includes(action))usage()
  if(action==='show')opt('-p');else if(action==='drop')opt();else opt('--index')
  if(args.filter(a=>!a.startsWith('-')).length>1)usage()
  let ref=args.filter(a=>!a.startsWith('-'))[0]||'0',n=ref.match(/^(?:stash@\{(\d+)\}|(\d+))$/)
  const k=Number(n?.[1]??n?.[2]),s=r.stack[k]
  requireLab(s,'No existe esa copia. Comprueba git stash list.','No such entry. Check git stash list.')
  if(action==='show')return diffText(s.base,s.work)
  if(action==='drop'){
   if(E.restored===s.key&&!(E.filesVerified||r.id===10&&h['config.ini']===s.work['config.ini']))E.early=true
   r.stack.splice(k,1);return 'Dropped stash@{'+k+'}'
  }
  clean()
  let merged=applyTree(s.base,h,s.work,'Stashed changes')
  requireLab(!merged.conflicts.length,'Los cambios se solapan. Revisa la configuración y revierte primero el cambio incorrecto. Tu copia sigue guardada.','Changes overlap. Review configuration and revert the incorrect change first. The backup is safe.')
  r.work=merged.tree
  if(flag('--index'))r.idx=applyTree(s.base,h,s.idx,'index').tree
  E.afterUndo=!!H.undo
  E.restored=s.key;E.filesVerified=false;E.post={}
  if(action==='pop'){r.stack.splice(k,1);E.early=true}
  return statusText(r,false)
 }
 if(cmd==='branch'){
  opt('-m','--move','-vv','-v','-a','-r','--show-current','--list')
  if(flag('-m','--move')){
   let b=vals.at(-1),old=r.branch
   if(!b||vals.length>2||vals.length===2&&vals[0]!==old||!validBranch(b))usage()
   requireLab(!has(r.branches,b),'Ese nombre ya existe. Consulta git branch.','That name exists. Check git branch.')
   r.branches[b]=H.id;delete r.branches[old];r.branch=b
   if(r.up[old]){r.up[b]=r.up[old];delete r.up[old]}
   return ''
  }
  if(vals.length)usage()
  if(flag('--show-current'))return r.branch
  let out=flag('-r')?[]:keys(r.branches).map(b=>(b===r.branch?'* ':'  ')+b+(flag('-vv','-v')?' '+r.branches[b]+(r.up[b]?' [origin/'+r.up[b]+']':'')+' '+r.cs[r.branches[b]].msg:''))
  if(flag('-r','-a'))out.push(...keys(r.remote).map(b=>'  origin/'+b))
  return out.join('\n')
 }
 if(['push','fetch','ls-remote','remote'].includes(cmd)){
  requireLab(Object.keys(r.remote).length,'Este repositorio no tiene un remoto configurado.','This repository has no configured remote.')
  if(cmd==='remote'&&(!args.length||args.join(' ')==='-v'))return 'origin'
  if(cmd==='fetch'){opt('--prune','-p');if(vals.length&&vals.join(' ')!=='origin')usage();return ''}
  if(cmd==='ls-remote'){opt('--heads');if(vals[0]!=='origin')usage();return keys(r.remote).filter(b=>!vals[1]||vals[1]===b).map(b=>r.remote[b]+'  refs/heads/'+b).join('\n')}
  if(cmd!=='push')usage()
  opt('-u','--set-upstream','--delete','-d')
  if(vals.length>2||vals.length&&vals[0]!=='origin')usage()
  const b=vals[1]==='HEAD'?r.branch:vals[1]||r.branch
  if(flag('--delete','-d')){
   if(vals.length!==2)usage()
   requireLab(b===seeds[r.id].branch&&has(r.remote,b)&&r.branch!==b&&r.remote[r.branch]===H.id,'Publica primero la nueva rama. Solo puedes retirar el nombre anterior de este laboratorio.','Publish the new branch first. Only the original feature branch can be removed in this lab.')
   delete r.remote[b];return '[deleted] '+b
  }
  if(!vals[1]&&!flag('-u','--set-upstream')&&r.up[b]!==b)usage()
  requireLab(b===r.branch&&b!=='main','Usa la rama de trabajo activa. main está protegida.','Use the active feature branch. main is protected.')
  r.remote[b]=H.id;if(flag('-u','--set-upstream'))r.up[b]=b
  return 'To origin\n   '+H.id+'  '+b+' -> '+b+(flag('-u','--set-upstream')?"\nbranch '"+b+"' set up to track 'origin/"+b+"'.":'')
 }
 usage()
}
function validBranch(b){return /^[a-zA-Z0-9][a-zA-Z0-9._/-]*$/.test(b)&&!/\.\.|\/\/|\/$|\.$|\.lock$/.test(b)&&!['HEAD','constructor','prototype'].includes(b)}
function execute(r,input){
 let parts=[],q='',start=0,ok=true,lines=[]
 for(let k=0;k<input.length;k++){
  let c=input[k];if(q){if(c===q)q='';continue}
  if(c==='"'||c==="'")q=c
  if(c==='\n'||input.slice(k,k+2)==='&&'){parts.push(input.slice(start,k));if(c==='&')k++;start=k+1}
 }
 parts.push(input.slice(start))
 for(let line of parts.map(x=>x.trim()).filter(x=>x&&!x.startsWith('#'))){
  r.commands.push(line)
  let prompt=r.patch?'?':'$',copy=clone(r),out='',hint=''
  try{
   const before=JSON.stringify([r.idx,r.work,r.branches,r.stack,r.merge])
   out=runOne(copy,line)
   if(r.id===1&&before!==JSON.stringify([copy.idx,copy.work,copy.branches,copy.stack,copy.merge]))copy.events.touched=true
   if(copy.events.restored){
    let e=copy.events
    if(/^git status\b/.test(line))e.post.status=true
    if(/^git diff\b/.test(line))e.post[/--cached|--staged/.test(line)?'idx':'work']=true
    if(/^cat /.test(line))for(let file of tokens(line).slice(1))e.post[file]=true
    if(e.post.status||e.post.idx&&e.post.work||e.post['RELEASE.md']&&e.post['app.txt'])e.filesVerified=true
   }
   Object.assign(r,copy)
  }catch(err){
   ok=false;hint=err.message
   let [program,cmd,...rest]=line.trim().split(/\s+/)
   out=r.patch?'Please answer y, n or q.':program!=='git'?'bash: '+program+': command not found':
    /archivo desconocido|unknown file/i.test(hint)?"fatal: pathspec '"+rest.at(-1)+"' did not match any files":
    /desconocida|unknown reference/i.test(hint)?"fatal: bad revision '"+rest.at(-1)+"'":
    /no hay cambios preparados|nothing staged/i.test(hint)?statusText(r,false):
    /selección precisa|selective staging/i.test(hint)?'error: broad staging is disabled in this lab':
    /no existe esa copia|no such entry/i.test(hint)?'error: stash entry not found':
    /conflicto en el editor|resolve the conflict/i.test(hint)?'error: Committing is not possible because you have unmerged files.':
    !cmd?'usage: git <command> [<args>]':
    !'status log show diff add reset restore commit merge revert switch checkout stash branch push fetch remote ls-remote help'.split(' ').includes(cmd)?"git: '"+cmd+"' is not a git command. See 'git --help'.":'error: git '+cmd+': '+(err.english||"invalid arguments or operation unavailable in this state")
  }
  if(line!=='clear')r.screen.push({prompt,line,out,ok,hint,locale:spanish?"es":"en",patch:!!copy.patch})
  lines.push(out)
  if(!ok||r.conflicts.length&&/^git merge /.test(line))break
 }
 r.commands=r.commands.slice(-150);r.screen=r.screen.slice(-60)
 return {ok,out:lines.join('\n')}
}
function editFile(r,f,value){
 requireLab(has(r.work,f)&&!r.patch,'Termina la selección antes de editar.','Finish staging hunks before editing.')
 requireLab(value.length<=5000&&value.split('\n').length<=180,'El archivo supera el límite de esta práctica.','File exceeds this lab’s size limit.')
 r.work[f]=value&&!value.endsWith('\n')?value+'\n':value
 if(r.id===1)r.events.touched=true
}


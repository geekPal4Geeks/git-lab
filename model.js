const goal='Welcome to Café App\nStatus: open for orders and ready for tasting'
function repo(i){
 const a='abc1001',b='abc1002',f='banner.txt',base={'menu.txt':'Espresso\n','hours.txt':'9–17\n'},latte='Espresso\nLatte\n'
 if(i===12){base[f]='Welcome to Café App\nStatus: closed\n'}
 const r={id:99,branch:'main',branches:{main:a},cs:{[a]:{id:a,msg:'Start Café App',parents:[],tree:base}},remote:{},up:{},tags:{},commands:[],screen:[],events:{},stack:[],seq:0,merge:null,conflicts:[],patch:null}
 if([8,10,11,16].includes(i))r.cs[b]={id:b,msg:'Add latte',parents:[a],tree:{...base,'menu.txt':latte}}
 if(i===8)r.branches.menu=b
 if(i===16)r.branches.main=b
 if(i===10||i===13){r.branch='menu';r.branches.menu=i===10?b:a;r.up.menu='menu';r.remote.menu=a}
 if(i===11){r.remote.main=b;r.up.main='main'}
 r.work={...current(r).tree};r.idx={...r.work}
 if([1,2,3,5,13,15].includes(i))r.work['menu.txt']=latte
 if([5,6].includes(i))r.work['hours.txt']='9–18\n'
 if(i===6)r.idx={...r.work}
 if(i===12){
  r.idx[f]='Welcome to Café App\nStatus: open for orders\n';record(r,'Open orders')
  r.cs[b]={id:b,msg:'Start tasting',parents:[a],tree:{...base,[f]:'Welcome to Café App\nStatus: ready for tasting\n'}}
  r.branches.tasting=b;r.work={...r.idx};mergeBranch(r,'tasting')
 }
 if(i===18)r.branches.menu=a
 if(i===19||i===20)return {emptyFolder:true,branch:'',work:{},idx:{}}
 return r
}
function run(r,c){
 if(r.emptyFolder){
  if(c==='git init'){
   delete r.emptyFolder;r.unborn=true;r.branch='main'
   return {ok:true,out:'Initialized empty Git repository in /lab/.git/'}
  }
  if(c.startsWith('git clone ')){
   delete r.emptyFolder;Object.assign(r,repo(0));r.remote.main=current(r).id;r.up.main='main'
   return {ok:true,out:"Cloning into '.'...\nReceiving objects: 100%, done."}
  }
  return {ok:false,out:'fatal: not a git repository'}
 }
 if(r.unborn)return {ok:true,out:c==='git status'?'On branch main\n\nNo commits yet\n\nnothing to commit (create/copy files and use "git add" to track)':c.startsWith('git log')?"fatal: your current branch 'main' does not have any commits yet":''}
 if(c==='git branch feature'){r.branches.feature=current(r).id;return {ok:true,out:''}}

 if(c==='git switch -c menu'){r.branches.menu=current(r).id;c='git switch menu'}
 if(c==='git pull'){r.branches.main=r.remote.main;r.idx={...current(r).tree};r.work={...r.idx};return {ok:true,out:'Fast-forward\n menu.txt | 1 +'}}
 return execute(r,c)
}
const scenarios=[0,1,19,20,3,5,4,17,7,18,9,8,12,13,14,2,3,6,6,10,11,15,16]
function replay(i,list){
 const r=repo(scenarios[i]),log=[]
 if(i===18)r.idx={...current(r).tree}
 if(i===13){r.remote={};r.up={}}
 for(const c of list){
 if(c==='edit')editFile(r,'banner.txt',goal)
 else if(c!=='?'){let result=run(r,c);if(!result.ok)throw Error(c+' '+result.out);log.push('$ '+c+'\n'+result.out)}
 }
 return {r,log}
}

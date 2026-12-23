const $=id=>document.getElementById(id),board=$('board'),modal=$('modal'),key='shiv-horizon-27'
let goals=JSON.parse(localStorage.getItem(key)||'null')??[
['Career','Salesforce Architect','Design a multi-cloud reference architecture|Lead a design review|Apply for architect roles'],
['Travel','Dreamforce 2027','Plan a San Francisco budget|Check event registration|Arrange travel and attend'],
['Learning','Build AI Agents','Choose a mentoring workflow|Build an agent with tool calling|Test with sample Salesforce cases|Teach a live demo'],
['Startup','Launch My Startup','Interview five potential customers|Ship an MVP|Win a paying customer'],
['Health','Make Gym a Habit','Block two weekly sessions|Complete one busy week|Keep the routine for a month'],
['Finance','Grow My Income','Set an annual income target|Benchmark architect roles|Launch a paid mentoring program|Review quarterly income'],
['Education','Graduate in 2028','Map remaining credits|Complete 2027 coursework|Prepare a final project proposal']
].map(([cat,title,s],photo)=>({cat,title,steps:s.split('|'),done:[],photo}))
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const icon=d=>'<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
$('grid').innerHTML=icon('M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z')+'Board'
$('list').innerHTML=icon('M4 5h16M4 12h16M4 19h16')+'List'
$('download').insertAdjacentHTML('afterbegin',icon('M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5'))
$('owner').textContent='Shiv Kumar Shakya'
$('owner').disabled=true
function paint(dark){document.body.classList.toggle('dark',dark);$('theme').innerHTML=icon(dark?'M12 2v2m0 16v2M2 12h2m16 0h2M7 12a5 5 0 1 0 10 0 5 5 0 1 0-10 0':'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11')}
paint(localStorage.getItem(key+'theme')==='dark')
$('theme').onclick=()=>{paint(!document.body.classList.contains('dark'));localStorage.setItem(key+'theme',document.body.className)}
function tick(){let d=Math.ceil((new Date(2027,0,1)-Date.now())/86400000);$('clock').textContent=d>0?d+' days until 2027':'2027 · Year of growth'}
tick();setInterval(tick,60000)
const photos=[],sheet=new Image()
sheet.onload=()=>{for(let i=0;i<9;i++){let c=document.createElement('canvas');c.width=c.height=410;c.getContext('2d').drawImage(sheet,i%3*418+4,Math.floor(i/3)*418+4,410,410,0,0,410,410);photos.push(c.toDataURL('image/jpeg',.96))}render()}
sheet.src=window.boardPhotos
const src=g=>g.image||photos[g.photo],pct=g=>Math.round(g.done.length*100/g.steps.length)
let drag
function move(i,j){goals.splice(j,0,goals.splice(i,1)[0]);save()}
function save(){try{localStorage.setItem(key,JSON.stringify(goals));$('saveState').textContent='Saved on this browser'}catch{$('saveState').textContent='Storage full · Changes only in memory'}render()}
function render(){
$('status').textContent=goals.length+' goals · '+Math.round(goals.reduce((s,g)=>s+pct(g),0)/(goals.length||1))+'% complete'
board.replaceChildren()
goals.forEach((g,i)=>{
let a=document.createElement('article');a.draggable=true;a.tabIndex=0;a.setAttribute('role','button')
a.innerHTML='<img draggable=false alt="" src="'+src(g)+'"><span class=tag>'+esc(g.cat)+'</span><span class=open>'+icon('M5 19 19 5M6 5h13v13')+'</span><div class=info><h3>'+esc(g.title)+'</h3><div class=row><progress max=100 value='+pct(g)+'></progress><small>'+pct(g)+'%</small></div></div>'
a.onclick=()=>detail(i);a.onkeydown=e=>{if(e.key==='Enter')detail(i)}
a.ondragstart=e=>{drag=i;e.dataTransfer.setData('text/plain',i)};a.ondragend=()=>drag=null;a.ondragover=e=>e.preventDefault();a.ondrop=e=>{e.preventDefault();if(drag!=null)move(drag,i);drag=null}
board.append(a)
})}
for(let id of ['grid','list'])$(id).onclick=()=>{board.className=id;for(let v of ['grid','list'])$(v).classList.toggle('active',v===id)}
function show(title,html){modal.innerHTML='<button class="push round" aria-label="Close" id=close>✕</button><h2>'+esc(title)+'</h2>'+html;$('close').onclick=()=>modal.close();if(!modal.open)modal.showModal()}
function detail(i){let g=goals[i];show(g.title,'<small>Milestones</small>'+g.steps.map((s,k)=>'<label><input type=checkbox '+(g.done.includes(k)?'checked':'')+'> '+esc(s)+'</label>').join('')+'<div class=row><button id=edit class=primary>Edit goal</button><button id=prev aria-label="Move earlier">←</button><button id=next aria-label="Move later">→</button></div>')
modal.querySelectorAll('input').forEach((el,k)=>el.onchange=()=>{g.done=el.checked?[...g.done,k]:g.done.filter(x=>x!==k);save()})
$('edit').onclick=()=>edit(i)
for(let [id,d] of [['prev',-1],['next',1]]){$(id).disabled=!goals[i+d];$(id).onclick=()=>{move(i,i+d);detail(i+d)}}}
$('add').onclick=()=>edit(goals.length)
function edit(i){let old=goals[i],g=old||{title:'',cat:'',steps:[],done:[],photo:7}
show(old?'Edit goal':'Add goal','<form><label>Goal<input required maxlength=46 id=t></label><label>Category<input required maxlength=18 id=c></label><label>Milestones · one per line<textarea required rows=4 id=m></textarea></label><label>Replace photo<input type=file accept="image/*" id=f></label><div class=row><button class=primary>Save goal</button>'+(old?'<button type=button id=del>Delete</button>':'')+'</div></form>')
$('t').value=g.title;$('c').value=g.cat;$('m').value=g.steps.join('\n')
if(old)$('del').onclick=()=>{if(confirm('Delete this goal?')){goals.splice(i,1);save();modal.close()}}
modal.querySelector('form').onsubmit=async e=>{e.preventDefault()
let title=$('t').value.trim(),cat=$('c').value.trim(),steps=$('m').value.split('\n').map(s=>s.trim()).filter(Boolean),image=g.image,file=$('f').files[0]
if(!title||!cat||!steps.length)return alert('Complete all three fields.')
if(file)try{let pic=await createImageBitmap(file),c=document.createElement('canvas');c.width=900;c.height=Math.max(1,Math.min(1400,900*pic.height/pic.width));c.getContext('2d').drawImage(pic,0,0,c.width,c.height);image=c.toDataURL('image/jpeg',.8)}catch{return alert('Choose a valid photo.')}
goals[i]={title,cat,steps,image,photo:g.photo,done:steps.flatMap((s,k)=>g.done.includes(g.steps.indexOf(s))?[k]:[])};save();modal.close()}}
$('download').onclick=()=>{show('Export board','<button id=png>Desktop PNG · 2560 × 1440</button><button id=phone>Phone wallpaper · 1440 × 2560</button><button id=pdf>Print / Save as PDF</button>')
for(let id of ['png','phone','pdf'])$(id).onclick=async()=>{
let phone=id==='phone',c=document.createElement('canvas'),x=c.getContext('2d'),w=c.width=phone?1440:2560,h=c.height=phone?2560:1440
x.fillStyle=getComputedStyle(document.body).backgroundColor;x.fillRect(0,0,w,h);x.fillStyle=getComputedStyle(document.body).color;x.font='90px Georgia';x.fillText('My 2027 Vision Board',60,140);x.font='32px Arial';x.fillText('SHIV KUMAR SHAKYA',65,205)
let n=phone?2:4,wide=goals.length%n===n-1,rows=Math.ceil(goals.length/n)||1,b=(h-290)/rows-20
for(let [i,g] of goals.entries()){
let k=i+(wide&&i?1:0),a=(w-100)/n,u=60+k%n*a,v=250+Math.floor(k/n)*(b+20),l=a*(wide&&!i?2:1)-20,p=new Image();p.src=src(g);await p.decode()
x.save();x.beginPath();x.roundRect(u,v,l,b,28);x.clip();let scale=Math.max(l/p.width,b/p.height);x.drawImage(p,u+(l-p.width*scale)/2,v+(b-p.height*scale)/2,p.width*scale,p.height*scale)
let grad=x.createLinearGradient(0,v,0,v+b);grad.addColorStop(0,'transparent');grad.addColorStop(1,'#000d');x.fillStyle=grad;x.fillRect(u,v,l,b);x.fillStyle='white';x.font='26px Arial';x.fillText(g.cat.toUpperCase()+'  /  '+pct(g)+'%',u+32,v+b-104,l-64);x.font='52px Georgia';x.fillText(g.title,u+32,v+b-40,l-64);x.restore()}
if(id==='pdf'){let style=document.createElement('style');style.textContent='@page{size:landscape;margin:6mm}@media print{header,main,dialog{display:none!important}body{margin:0}canvas{width:100%}}';modal.close();document.body.append(style,c);window.print();style.remove();c.remove()}else{let a=document.createElement('a');a.download='Horizon-2027-'+id+'.png';a.href=c.toDataURL();a.click()}}}


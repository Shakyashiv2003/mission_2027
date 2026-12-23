const menu=document.querySelector('.menu'),links=document.querySelector('.links')
menu.onclick=()=>menu.setAttribute('aria-expanded',links.classList.toggle('visible'))
document.addEventListener('keydown',e=>{if(e.key==='Escape'){links.classList.remove('visible');menu.setAttribute('aria-expanded','false')}})
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('seen');observer.unobserve(item.target)}}))
 document.querySelectorAll('.tile,.arrow,.reveal').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('wait');observer.observe(el)}})
}
const find=id=>document.getElementById(id)
function showEntries(id,items,empty){
 if(!find(id))return
 if(!items.length){find(id).textContent=empty;return}
 items.forEach(item=>{
  let row=document.createElement(item.url?'a':'div')
  if(item.url&&/^https:\/\//.test(item.url))row.href=item.url
  row.className='arrow'
  let heading=document.createElement('h3'),text=document.createElement('p')
  heading.textContent=item.title+(item.url?' ↗':'')
  text.textContent=item.description||''
  row.append(heading,text)
  if(item.copy){
   const copy=document.createElement('button')
   copy.type='button'
   copy.className='pill'
   copy.textContent='Copy username'
   copy.setAttribute('aria-live','polite')
   copy.onclick=async()=>{
    try{
     await navigator.clipboard.writeText(item.description)
     copy.textContent='Copied ✓'
    }catch{
     const range=document.createRange()
     range.selectNodeContents(text)
     const selection=window.getSelection()
     selection.removeAllRanges()
     selection.addRange(range)
     copy.textContent='Selected · Copy manually'
    }
    setTimeout(()=>copy.textContent='Copy username',3000)
   }
   row.append(copy)
  }
  find(id).append(row)
 })
}
showEntries('profiles',profile.social,'No public profile links are listed yet.')
showEntries('history',profile.history,'')
showEntries('projects',profile.projects,'')
if(find('draft')){
 let details=find('details')
 for(let [value,prefix] of [[profile.email,'mailto:'],[profile.phone,'tel:']]){
  if(value){let a=document.createElement('a');a.href=prefix+value;a.textContent=value;a.className='arrow';details.append(a)}
 }
 if(!details.children.length)details.textContent='Direct contact details are not listed yet. You can draft and copy a message here.'
 if(profile.email)find('draft').textContent='Open email app ↗'
 find('draft').onclick=async()=>{
  const msg=find('message').value.trim()
  if(!msg){find('message').focus();return}
  const full='Hi Shiv,\n\n'+msg+'\n\n'+find('sender').value.trim()
  if(profile.email){location.href='mailto:'+profile.email+'?subject=Portfolio%20inquiry&body='+encodeURIComponent(full);return}
  try{await navigator.clipboard.writeText(full);find('result').textContent='Copied. No message was sent.'}
  catch{find('message').select();find('result').textContent='Press Ctrl+C to copy the selected message.'}
 }
}


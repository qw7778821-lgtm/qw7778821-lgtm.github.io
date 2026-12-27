const $=q=>document.querySelector(q), island=$('.isle'),hint=$('.hint'),reduce=matchMedia('(prefers-reduced-motion: reduce)')
let tracks=[]
function toggle(){
 const open=island.getAttribute('aria-expanded')!=='true'
 island.setAttribute('aria-expanded',String(open))
 island.setAttribute('aria-label',open?'收起灵境岛':'展开灵境岛截图演示')
 hint.textContent=open?'收起示例截图':'点一下岛，试试看'
 if(reduce.matches){tracks.forEach(t=>t.cancel());return}
 if(tracks.some(t=>t.playState==='running')){tracks.forEach(t=>t.reverse());return}
 tracks.forEach(t=>t.cancel())
 const motion=(q,frames)=>$(q).animate(frames.map(([offset,opacity,scale])=>({offset,opacity,transform:'scale('+scale+')',easing:'ease-in-out'})),{duration:510,direction:open?'normal':'reverse'})
 tracks=[motion('.pill',[[0,1,1],[.26,0,'.52,1.44'],[1,0,0]]),motion('.lens',[[0,0,'.9,.48'],[.25,1,1],[.34,1,1.04],[.54,0,'1.9,1.4'],[1,0,1]]),motion('.shelf',[[0,0,.1],[.32,0,'.2,.45'],[.52,1,'.64,.86'],[.84,1,1.012],[1,1,1]])]
}
island.onclick=hint.onclick=toggle
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('dialog').open&&island.getAttribute('aria-expanded')==='true')toggle()})
document.addEventListener('click',e=>{if(!e.target.closest('.screen')&&island.getAttribute('aria-expanded')==='true')toggle()})
$('#switch').onclick=e=>e.currentTarget.setAttribute('aria-pressed',String(!$('#silk-web').classList.toggle('off')))
document.querySelectorAll('[data-angle]').forEach(b=>b.onclick=()=>{document.querySelectorAll('[data-angle]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('.lamp').style.setProperty('--h',b.dataset.angle+'deg')})
const modal=$('dialog'),movie=$('video')
document.querySelectorAll('[data-film]').forEach(b=>b.onclick=()=>{movie.src=b.dataset.film+'.mp4';$('#project').href='https://github.com/qw7778821-lgtm/'+b.dataset.film;modal.showModal();movie.play().catch(()=>{})})
$('#close').onclick=()=>modal.close()
modal.onclick=e=>{if(e.target===modal)modal.close()}
modal.onclose=()=>{movie.pause();movie.removeAttribute('src');movie.load()}

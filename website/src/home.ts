const q = <T extends HTMLElement=HTMLElement>(s:string) => document.querySelector<T>(s)!;
const all = (s:string) => Array.from(document.querySelectorAll<HTMLButtonElement>(s));
const en=document.documentElement.lang==='en',base=document.body.dataset.base;
const t=(a:string,b:string)=>en?b:a;
const demo=q('#demo'), pause=q('#pause'), toggle=q('#toggle');
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
let timer:number | undefined;
function flip(){
  const raw=demo.classList.toggle('raw');
  toggle.setAttribute('aria-pressed',String(raw));
  q('.equation code').setAttribute('aria-hidden',String(!raw));
  q('.typeset').setAttribute('aria-hidden',String(raw));
}
function schedule(){
  clearInterval(timer);
  if(!paused) timer=window.setInterval(()=>{if(!document.hidden&&demo.getBoundingClientRect().bottom>0)flip()},3800);
  pause.setAttribute('aria-label',paused?t('继续演示','Play demo'):t('暂停演示','Pause demo'));
  pause.querySelector('path')!.setAttribute('d',paused?'M7 4L20 12 7 20Z':'M9 5v14M15 5v14');
}
toggle.onclick=()=>{paused=true;flip();schedule()};
pause.onclick=()=>{paused=!paused;schedule()};
schedule();
const video=q<HTMLVideoElement>('#video');
if(video){
  const chapters=all('[data-start]');
  const play=(s:number)=>{video.currentTime=s;video.play().catch(()=>{});};
  q('#watch').onclick=()=>play(0);
  chapters.forEach(btn=>btn.onclick=()=>{play(Number(btn.dataset.start));if(innerWidth<800)video.scrollIntoView({block:'center'})});
  video.ontimeupdate=()=>{
    const cur=chapters.filter(c=>Number(c.dataset.start)<=video.currentTime).pop();
    for(const c of chapters)c.setAttribute('aria-pressed',String(c===cur&&video.currentTime<77));
  };
}
const src=q<HTMLTextAreaElement>('#tex'), target=q('#visual'), note=q('#note'), initial=note.textContent;
const samples=all('[data-tex]');
let chosen=samples[0],mf:any;
function sync(){
  if(mf)mf.setValue(src.value,{silenceNotifications:true});
  note.textContent=initial;
}
function choose(btn:HTMLButtonElement){
  chosen=btn;
  samples.forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));
  src.value=btn.dataset.tex!;
  sync();
}
samples.forEach(btn=>btn.onclick=()=>choose(btn));
src.oninput=sync;
q('#restore').onclick=()=>choose(chosen);
q('#clear').onclick=()=>{src.value='';sync();src.focus()};
q('#copy').onclick=async()=>{
  if(!src.value.trim()){note.textContent=t('请先输入公式。','Enter an equation first.');return}
  try{await navigator.clipboard.writeText(src.value);note.textContent=t('已复制 LaTeX 源码。','LaTeX copied.')}
  catch{src.select();note.textContent=t('已选中源码，请按 ⌘ C 或 Ctrl C。','Source selected. Press ⌘ C or Ctrl C.')}
};
const buttons=all('[data-insert]');
buttons.forEach(b=>b.disabled=true);
function init(){
  const script=document.createElement('script');
  script.src=base+'runtime/mathlive.min.js';
  script.onload=()=>{
    const M=(window as any).MathfieldElement;
    M.fontsDirectory=base+'runtime/fonts';M.soundsDirectory=null;
    mf=document.createElement('math-field');
    mf.setAttribute('aria-label',t('可视化数学公式','Visual equation'));
    target.replaceChildren(mf);
    mf.addEventListener('compositionstart',()=>mf._mathfield?.flushInlineShortcutBuffer?.(),true);
    mf.mathVirtualKeyboardPolicy='manual';mf.menuItems=[];
    mf.addEventListener('input',()=>{src.value=mf.value;note.textContent=initial});
    sync();
    buttons.forEach(b=>{
      b.disabled=false;
      b.onmousedown=e=>e.preventDefault();
      b.onclick=()=>{
        mf.focus();
        let value=b.dataset.insert!;
        if(/^[_^]/.test(value)){
          if(!mf.selectionIsCollapsed)value='\\left(#0\\right)'+value;
          else if(!mf.position)value='#?'+value;
        }
        mf.insert(value,{format:'latex',selectionMode:'placeholder'});src.value=mf.value;
      };
    });
  };
  script.onerror=()=>{target.textContent=t('编辑器加载失败，请刷新页面。','Reload to start the editor.')};
  document.head.append(script);
}
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){io.disconnect();init()}},{rootMargin:'220px'});
 io.observe(q('#playground'));
}else init();

import { useEffect } from 'react';
import { state } from './state.js';

// Scroll-driven world transitions. Each section has its own entrance.
export function useWorlds() {
  useEffect(() => {
    const ac = new AbortController();
    const on = (type, fn, opts) => window.addEventListener(type, fn, { ...opts, signal: ac.signal });
const secs=[...document.querySelectorAll('section')],worlds=[...document.querySelectorAll('.world')],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
state.near=0;
const mark=()=>{state.near=0;const h=innerHeight,compact=innerWidth<=800,open=secs.map((sec,i)=>{const top=sec.getBoundingClientRect().top;if(top<h*.4)state.near=i;return i?Math.max(0,Math.min(1,(h*.75-top)/(h*.65))):1});
secs.forEach((sec,i)=>{const k=open[i],next=open[i+1]||0,e=k*k*(3-2*k),r=(1-e)*100;
if(i)worlds[i].style.clipPath=still?(k>.5?'none':'inset(100%)'):k>=1?'none':[
'',
`polygon(0 0,${e*140}% 0,${e*140-40}% 100%,0 100%)`,
`circle(${e*80}% at 50% 50%)`,
`inset(0 ${r/2}%)`,
`inset(0 0 ${r}% 0)`,
`inset(0 0 0 ${r}%)`,
`inset(${r/2}% 0)`][i];
const q=Math.max(0,Math.min(1,(k-.55)/.45)),out=Math.max(0,1-next/.35),m=still?0:1-q;
[...sec.children].forEach(c=>{const st=c.style;st.opacity=(still?+(k>.5):Math.min(1,q*1.6))*out;st.visibility=(still?k>.5:q>0)&&out?'':'hidden';
st.transform=!m?'':compact?['',`translateY(${m*28}px)`,`scale(${1-m*.12})`,'','',`translateY(${m*28}px)`,''][i]:['',`translateX(${-m*140}px)`,`scale(${1-m*.3})`,'',''  ,`rotate(${-m*5}deg) translateY(${-m*90}px)`,''][i];
st.filter=m&&(i===2||i===6)?`blur(${m*14}px)`:'';
st.clipPath=m&&i===4?`inset(-10% ${m*100}% -10% 0)`:'';
st.letterSpacing=m&&i===6?`${m*.12}em`:''});
if(i===3)sec.querySelectorAll('.card').forEach((c,j)=>{const x=still?1:Math.max(0,Math.min(1,q*2.2-j*.18));c.style.transform=x<1?compact?`translateY(${(1-x)*18}px)`:`perspective(900px) rotateY(${(1-x)*90}deg)`:'';c.style.opacity=x})});
document.body.dataset.w=state.near;document.querySelectorAll('header nav a').forEach(a=>a.classList.toggle('on',a.hash==='#s'+state.near))};
on('scroll',mark,{passive:true});on('resize',mark);mark();

    return () => ac.abort();
  }, []);
}

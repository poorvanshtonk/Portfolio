import { useEffect } from 'react';
import * as THREE from 'three';
import { state } from './state.js';

// One particle field that changes shape as you move between sections.
export function useParticles(ref) {
  useEffect(() => {
    const canvas = ref.current;
    const ac = new AbortController();
    const on = (type, fn) => window.addEventListener(type, fn, { signal: ac.signal });
    let raf = 0;
    const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let renderer;
    try {

const ren=renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true,alpha:true});
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);cam.position.z=14;
const N=innerWidth<800?3600:24000,TAU=6.2832;
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
const J=a=>(R()-.5)*a;
const make=f=>{const a=new Float32Array(N*3);for(let i=0;i<N;i++)a.set(f(i,i/N),i*3);return a};
const ball=r=>{const u=R()*2-1,t=R()*TAU,s=Math.sqrt(1-u*u);return[r*s*Math.cos(t),r*u,r*s*Math.sin(t)]};
const nodes=Array.from({length:16},()=>ball(2.2+R()*1.8));
const word=(()=>{const c=document.createElement('canvas');c.width=240;c.height=160;const x=c.getContext('2d');x.font='130px Georgia,serif';x.textAlign='center';x.textBaseline='middle';x.fillText('PT',120,84);const d=x.getImageData(0,0,240,160).data,p=[];for(let j=0;j<160;j++)for(let i=0;i<240;i++)if(d[(j*240+i)*4+3]>128)p.push([(i-120)/27,(80-j)/27]);return p})();
const shapes=[
  make(()=>{const r=Math.pow(R(),.6)*5.5,a=(R()*3|0)*TAU/3+r*.9+J(.7);return[Math.cos(a)*r,J(.5)*(1.6-r/5),Math.sin(a)*r]}),
  make(()=>ball(3.4+J(.12))),
  make(()=>{const p=[0,1,2].map(()=>Math.round(R()*6)-3),ax=R()*3|0;p[ax]=J(6);return p.map(v=>v*.85+J(.04))}),
  make((i)=>{const k=i%3,r=2+k*.9,a=R()*TAU,c=Math.cos(a)*r,s=Math.sin(a)*r,j=J(.14);return k==0?[c,s,j]:k==1?[c,j,s]:[j,c,s]}),
  make(()=>{const x=J(7),y=J(7);return[x,y,Math.sin(Math.hypot(x,y)*2.2)*.45]}),
  make((i)=>{const a=nodes[i%16],b=nodes[(i*7+3)%16];if(i%3){const t=R();return a.map((v,k)=>v+(b[k]-v)*t+J(.03))}return ball(R()*.3).map((v,k)=>v+a[k])}),
  make((i)=>{const l=i%6,a=R()*TAU,r=Math.sqrt(R())*(3.6-l*.2);return[Math.cos(a)*r,(l-2.5)*1.05+J(.06),Math.sin(a)*r]}),
  make(()=>{const p=word[R()*word.length|0];return[p[0]+J(.06),p[1]+J(.06),J(.5)]})
];
const geo=new THREE.BufferGeometry(),A=new THREE.BufferAttribute(shapes[0].slice(),3),B=new THREE.BufferAttribute(shapes[1].slice(),3);
geo.setAttribute('position',A);geo.setAttribute('b',B);
geo.setAttribute('s',new THREE.BufferAttribute(Float32Array.from({length:N},R),1));
const U={o:{value:.85},m:{value:0},t:{value:0},px:{value:1},c1:{value:new THREE.Color()},c2:{value:new THREE.Color()},mouse:{value:new THREE.Vector2(9,9)}};
const M=new THREE.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,
vertexShader:`attribute vec3 b;attribute float s;uniform float m,t,px;uniform vec2 mouse;varying float v,d;
void main(){float k=smoothstep(0.,1.,clamp(m*1.5-s*.5,0.,1.));vec3 p=mix(position,b,k);
p+=sin(k*3.14159)*1.4*vec3(sin(s*40.+t),cos(s*57.),sin(s*71.));
p+=.04*vec3(sin(t+s*30.),cos(t*.8+s*50.),sin(t*.6+s*20.));
vec4 q=modelViewMatrix*vec4(p,1.);vec4 c=projectionMatrix*q;
vec2 o=c.xy/c.w-mouse;c.xy+=normalize(o+.0001)*smoothstep(.25,0.,length(o))*.06*c.w;
gl_Position=c;gl_PointSize=px*(.7+s*s*2.2)*14./-q.z;v=s;d=clamp((-q.z-9.)/10.,0.,1.);}`,
fragmentShader:`uniform vec3 c1,c2;uniform float o;varying float v,d;
void main(){float a=smoothstep(.5,.1,length(gl_PointCoord-.5));gl_FragColor=vec4(mix(c1,c2,step(.72,v)),a*(1.-d*.75)*o);}`});
const pts=new THREE.Points(geo,M),g=new THREE.Group();g.add(pts);scene.add(g);
M.blending=THREE.NormalBlending;
let wide=true,cur=0,seg=0,last=0,x=0,lastNear=-1;
const size=()=>{wide=innerWidth>800;const r=wide?Math.min(devicePixelRatio,2):1;ren.setPixelRatio(r);ren.setSize(innerWidth,innerHeight,false);U.px.value=r*innerHeight/800;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};
size();on('resize',size);
on('pointermove',e=>{if(e.pointerType==='mouse')U.mouse.value.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)});
const order=[0,1,3,4,2,5,7],css=n=>getComputedStyle(document.body).getPropertyValue(n).trim();
const syncColors=()=>{U.c1.value.set(css('--fg'));U.c2.value.set(css('--p2'))};
syncColors();
(function frame(ms){
  if(document.hidden){raf=requestAnimationFrame(frame);return}
  const t=still?0:ms/1000||0,dt=Math.min((ms-last)/1000||.016,.05);last=ms||0;
  cur=still?state.near:cur+(state.near-cur)*(1-Math.exp(-dt*2.6));
  const i=Math.min(5,Math.floor(cur));
  if(i!==seg){seg=i;A.array.set(shapes[order[i]]);B.array.set(shapes[order[i+1]]);A.needsUpdate=B.needsUpdate=true}
  if(state.near!==lastNear){lastNear=state.near;syncColors()}
  U.m.value=cur-i;U.t.value=t;
  U.o.value+=((state.near>=1&&state.near<=5?.07:.8)-U.o.value)*.08;
  const w=Math.tan(.3927)*14*cam.aspect,tx=wide?w*.46*(state.near===1?-1:1):0;
  x=still?tx:x+(tx-x)*.05;g.position.set(x,wide?0:2.4,0);
  g.scale.setScalar(wide?Math.min(1,w/8):.55);
  g.rotation.y=state.near>=4?Math.sin(t*.4)*.3:t*.12;g.rotation.x=state.near===0?.55:state.near===6?0:.25;
  ren.render(scene,cam);raf=requestAnimationFrame(frame);
})(0);

    } catch (err) {
      console.warn('3D unavailable', err);
      canvas.hidden = true;
    }
    return () => {
      ac.abort();
      cancelAnimationFrame(raf);
      renderer?.dispose();
    };
  }, [ref]);
}

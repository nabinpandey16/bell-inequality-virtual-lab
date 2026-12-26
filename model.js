/* Original Bell–CHSH simulator. All trials are synthetic. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Bell=api;})(globalThis,function(){
'use strict';
const sign=[1,1,1,-1],clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x)),rad=x=>x*Math.PI/180;
const cos=x=>Math.cos(2*rad(x)),sin=x=>Math.sin(2*rad(x));
function rng(seed){let x=seed>>>0;return()=>{x=(x+0x6D2B79F5)>>>0;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
const DEFAULT={model:'phi',a0:0,a1:45,b0:22.5,b1:-22.5,chi:45,v:1,etaA:1,etaB:1,n:8000,seed:20261226};
function wrapDelta(a,b){let d=((a-b)%180+180)%180;return Math.min(d,180-d);}
function moments(p,x,y){const a=p['a'+x],b=p['b'+y],v=p.v;let ma=0,mb=0,e=0;
switch(p.model){
case 'singlet':e=-v*cos(a-b);break;
case 'phi':case 'separable':{const z=Math.cos(2*rad(p.chi)),k=p.model==='phi'?Math.sin(2*rad(p.chi)):0;ma=v*z*cos(a);mb=v*z*cos(b);e=v*(cos(a)*cos(b)+k*sin(a)*sin(b));break;}
case 'local':e=v*(1-wrapDelta(a,b)/45);break;
case 'loophole':e=sign[2*x+y];break;
default:throw Error('Unknown model');}
return {ma,mb,e:clamp(e,-1,1)};}
function joint(p,x,y){const {ma,mb,e}=moments(p,x,y);return [[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>({a,b,p:clamp((1+a*ma+b*mb+a*b*e)/4,0,1)}));}
function exact(p){let rows=Array.from({length:4},(_,i)=>{let x=i>>1,y=i&1,{ma,mb,e}=moments(p,x,y),qa=p.etaA,qb=p.etaB;let coincidence=qa*qb,all,aa,bb;if(p.model==='loophole'){coincidence*=.25;all=coincidence*e+(1-qa*.5)*(1-qb*.5);aa=1-qa*.5;bb=1-qb*.5;}else{all=qa*qb*e+qa*(1-qb)*ma+(1-qa)*qb*mb+(1-qa)*(1-qb);aa=qa*ma+1-qa;bb=qb*mb+1-qb;}return {x,y,e,all,coincidence,ma:aa,mb:bb};});let post=rows.reduce((s,r,i)=>s+sign[i]*r.e,0),all=rows.reduce((s,r,i)=>s+sign[i]*r.all,0);return {rows,post,all,win:.5+all/8};}
function drawQuantum(p,x,y,r){let u=r();for(let j of joint(p,x,y)){u-=j.p;if(u<=0)return [j.a,j.b];}return [-1,-1];}
function event(p,r){let x=r()<.5?0:1,y=r()<.5?0:1,a,b;
if(p.model==='loophole'){let hx=r()<.5?0:1,hy=r()<.5?0:1,z=r()<.5?1:-1;a=x===hx?z:0;b=y===hy?z*sign[2*hx+hy]:0;}
else if(p.model==='local'){let theta=r()*180;if(r()<p.v){a=cos(p['a'+x]-theta)>=0?1:-1;b=cos(p['b'+y]-theta)>=0?1:-1;}else{a=r()<.5?1:-1;b=r()<.5?1:-1;}}
else [a,b]=drawQuantum(p,x,y,r);
if(r()>=p.etaA)a=0;if(r()>=p.etaB)b=0;return {x,y,a,b};}
function initRow(x,y){return {x,y,n:0,coinc:0,pp:0,pm:0,mp:0,mm:0,detA:0,detB:0,aSum:0,bSum:0,allSum:0,wins:0};}
function tally(events){let rows=Array.from({length:4},(_,i)=>initRow(i>>1,i&1));let win=0;for(let d of events){let c=rows[2*d.x+d.y],a=d.a||1,b=d.b||1;c.n++;c.detA+=d.a!==0?1:0;c.detB+=d.b!==0?1:0;c.aSum+=a;c.bSum+=b;c.allSum+=a*b;if(a*b===sign[2*d.x+d.y]){c.wins++;win++;}if(d.a&&d.b){c.coinc++;c[(d.a===1?'p':'m')+(d.b===1?'p':'m')]++;}}
return {rows,win,n:events.length};}
function seMean(e,n){return n>1?Math.sqrt(Math.max(0,1-e*e)/(n-1)):null;}
function summarize(t){const rows=t.rows.map(c=>{let e=c.coinc?(c.pp+c.mm-c.pm-c.mp)/c.coinc:null,all=c.n?c.allSum/c.n:null;return {...c,e,all,se:e===null?null:seMean(e,c.coinc),seAll:all===null?null:seMean(all,c.n),ma:c.n?c.aSum/c.n:null,mb:c.n?c.bSum/c.n:null};});
function sum(key,err){if(rows.some(r=>r[key]===null))return {s:null,se:null};return {s:rows.reduce((a,r,i)=>a+sign[i]*r[key],0),se:rows.some(r=>r[err]===null)?null:Math.hypot(...rows.map(r=>r[err]))};}
let w=t.n?t.win/t.n:null;return {rows,post:sum('e','se'),all:sum('all','seAll'),win:w,n:t.n,wins:t.win,coinc:rows.reduce((s,r)=>s+r.coinc,0),pBound:t.n?Math.exp(-2*t.n*Math.max(0,w-.75)**2):null};}
function run(p){const r=rng(p.seed),events=Array.from({length:p.n},()=>event(p,r));return {events,summary:summarize(tally(events))};}
function stateInfo(p){if(!['phi','singlet','separable'].includes(p.model))return null;const v=p.v,k=p.model==='singlet'?1:Math.sin(2*rad(p.chi));let chi=rad(p.chi),c=Math.cos(chi),s=Math.sin(chi),d=(1-v)/4,rho=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?d:0));
if(p.model==='singlet'){rho[1][1]+=v/2;rho[2][2]+=v/2;rho[1][2]=rho[2][1]=-v/2;}else{rho[0][0]+=v*c*c;rho[3][3]+=v*s*s;if(p.model==='phi')rho[0][3]=rho[3][0]=v*c*s;}
const concurrence=p.model==='separable'?0:Math.max(0,v*k-(1-v)/2),purity=rho.flat().reduce((a,x)=>a+x*x,0),sMax=p.model==='separable'?2*v:2*v*Math.sqrt(1+k*k);
return {rho,concurrence,purity,sMax};}
function optimal(p){let k=p.model==='singlet'?1:p.model==='phi'?Math.sin(2*rad(p.chi)):0,theta=Math.atan(k)*90/Math.PI;return {a0:0,a1:45,b0:theta,b1:-theta};}
function noSignalling(rows){return [[0,1,'ma','Alice x=0'],[2,3,'ma','Alice x=1'],[0,2,'mb','Bob y=0'],[1,3,'mb','Bob y=1']].map(([i,j,k,label])=>{let a=rows[i],b=rows[j],d=a[k]===null||b[k]===null?null:(a[k]-b[k])/2;return {label,d,se:d===null||a.n<2||b.n<2?null:Math.hypot(seMean(a[k],a.n),seMean(b[k],b.n))/2};});}
function sweep(p,n=2000){return Array.from({length:21},(_,i)=>{let q={...p,v:i/20,n,seed:(p.seed+Math.imul(i+1,7919))>>>0};return {v:q.v,theory:exact(q),sample:run(q).summary};});}
return {DEFAULT,sign,rng,moments,joint,exact,event,tally,summarize,run,stateInfo,optimal,noSignalling,sweep,seMean};
});

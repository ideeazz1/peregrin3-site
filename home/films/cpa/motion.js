// Use a single paused clock for the browser, proof stills and encoded frames.
const tl=gsap.timeline({paused:true}),set=gsap.set;
const show=(s,t,d=.46,from={y:15})=>{
  const end={opacity:1,duration:d,ease:'power2.out'};
  for(const k of Object.keys(from))end[k]=k==='scale'?1:0;
  tl.fromTo(s,{opacity:0,...from},end,t);
};
const hide=(s,t,d=.35)=>tl.to(s,{opacity:0,y:-18,duration:d,ease:'power2.in'},t);
const times=[0,5.1,11,16.4,22,28];
times.forEach((t,i)=>{
  const ref='#scene'+i;
  if(i)show(ref,t,.47,{y:23});
  if(i<5)hide(ref,times[i+1]-.29,.28);
  tl.to('.tick'+i,{backgroundColor:'#efa472',duration:.3},t);
});
// Separate documents enter the same physical folder from two directions.
tl.fromTo('.forms',{x:-45,y:-37,rotation:-3},{x:0,y:0,rotation:0,duration:1.37,ease:'power2.inOut'},.51);
tl.fromTo('.idcard',{x:65,y:-64,rotation:16},{x:0,y:0,rotation:9,duration:1.19,ease:'power2.inOut'},.92);
show('.source1',.14,.41,{x:-34});show('.source2',.61,.41,{x:30});
show('.clip',1.81,.51,{y:-28});
tl.from('#folder',{scale:.92,rotation:-4,duration:3.7,ease:'sine.inOut'},0);
hide('.origin',4.83);
tl.to('#folder',{y:150,scale:.86,opacity:0,duration:.61,ease:'power2.in'},4.95);
show('.stack',5.15,.5,{y:39,rotation:5});
const pages=['#profile','#transfer','#bill','#advance','#post'];
pages.forEach((page,i)=>{
  const at=i===2?17.42:times[i+1];
  if(i)tl.to(pages[i-1],{rotation:-8,x:-120,y:70,opacity:0,duration:.51,ease:'power2.in'},at-.18);
  show(page,at+.03,.68,{rotation:5,y:-70,x:52});
});
show('.contact',5.61,.43);
for(let i=0;i<3;i++)show('.e'+i,6.15+i*.37,.37,{x:26});
show('#profile .receipt',7.57,.49);
tl.fromTo('.link span',{x:0,opacity:0},{x:90,opacity:1,duration:.7,stagger:.63,ease:'sine.inOut'},11.68);
tl.fromTo('.transferred .pair',{opacity:0,x:-21},{opacity:1,x:0,duration:.37,stagger:.2},12.39);
show('.ribbon',13.3,.4);show('.ribbon b',13.83,.43,{x:12});
tl.to('.link span',{x:0,duration:.48,stagger:-.48},15.04);
show('.reply',15.66,.29,{y:7});
tl.fromTo('.rubber',{scale:1.67,opacity:0},{scale:1,opacity:1,duration:.24,ease:'power3.in'},18.06);
tl.from('.dollars',{clipPath:'inset(0 100% 0 0)',duration:.63},18.36);
show('.fold div',19.14,.57,{y:147});
show('#bill .receipt',19.67,.4,{y:15});
show('.letter',22.6,.46);
show('.choices',23.42,.49);
tl.to('.choices span:first-child',{scale:.93,duration:.16,repeat:1,yoyo:true},25.51);
hide('.choices',25.87,.28);
show('.reply-detail',26.16,.4);
tl.from('.seal',{rotation:-42,duration:.94,ease:'sine.inOut'},22.25);
tl.to('.months span',{backgroundColor:'#21564e',color:'#ffffff',duration:.37,stagger:.31},28.6);
show('.card-body',28.49,.54,{x:-32});show('.services',29.96,.5);
show('#offer',32.88,.47,{});
show('#offer strong',33.18,.42);
tl.set('#offer',{opacity:1},40);
window.__timelines={tierra:tl};

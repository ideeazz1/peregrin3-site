// Three horizons and two continuous families of ink contours, drawn to each aspect.
module.exports=function landscape(W,H,phone){
  let state=126;
  function rnd(){state=(48271*state)%2147483647;return state/2147483647}
  const round=n=>Math.round(n*10)/10;
  const n=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
  const pts=a=>a.map(([x,y])=>[W*x/100,H*y/100]);
  const line=(d,c,w,op,fill='none',cls='')=>`<path class="${cls}" d="${d}" stroke="${c}" stroke-width="${w}" opacity="${op}" fill="${fill}"/>`;
  // Recurse along a broken ridgeline. Let each lower stratum follow that same geology.
  function cut(a,depth,displace){
    if(!depth)return a;
    let b=[a[0]];
    for(let i=1;i<a.length;i++){
      const [x,y]=a[i-1],[u,v]=a[i],t=.38+rnd()*.24;
      b.push([x+(u-x)*t,y+(v-y)*t+(rnd()-.5)*displace],a[i]);
    }
    return cut(b,depth-1,displace*.58);
  }
  const skyline=(points,weight=1)=>points.map(([x,y],i)=>(i?'L':'M')+round(x)+' '+round(y)).join(' ');
  function layer(profile,col,edge,opacity,strata,baseline){
    const ridge=cut(pts(profile),4,phone?22:27);
    let ink=line(skyline(ridge)+' L'+W*1.15+' '+H+' H'+(-W*.15)+' Z','none',0,opacity,col);
    ink+=line(skyline(ridge),edge,1.04,.55);
    for(let k=0;k<strata;k++){
      let h=(k+1)/(strata+1);
      const row=ridge.map(([x,y],i)=>{
        const f=Math.pow(h,1.05);
        return [x+f*13*Math.sin(x/97),y+(Math.max(12,baseline*H-y))*f+Math.sin(x/70+1.6*h)*4*h+Math.sin(x/21+3*h)*1.4*h];
      });
      ink+=line(skyline(row),edge,k%4?.68:1,.39-h*.28);
    }
    return ink;
  }
  const far=[[-14,33],[-2,30],[5,37],[9,35],[15,41],[22,44],[30,46],[42,47],[51,43],[58,41],[64,32],[66,33],[72,24],[75,27],[77,25],[80,30],[83,30],[86,33],[93,23],[97,24],[99,20],[108,22]];
  const middle=[[-14,37],[-3,33],[0,30],[2,31],[6,42],[12,45],[19,45],[29,53],[44,53],[54,44],[63,44],[72,36],[75,37],[79,32],[81,34],[84,38],[90,36],[96,28],[98,29],[101,24],[111,22]];
  const close=[[-14,48],[-1,44],[5,48],[9,53],[18,54],[26,57],[43,59],[53,48],[66,50],[76,43],[88,46],[93,40],[98,38],[108,29]];
  if(phone){
    for(const row of [far,middle,close])for(const p of row){
      p[1]+=p[0]>50?5:1;
    }
  }
  const sunX=phone?644:W*.84,sunY=phone?284:H*.275,R=phone?65:H*.094;
  const paper=`<defs>
    <linearGradient id="satin" x1="0%" y1="80%" x2="100%" y2="30%">
      <stop stop-color="#e5ded3" stop-opacity=".42"/><stop offset=".38" stop-color="#fff" stop-opacity=".12"/><stop offset=".54" stop-color="#fff" stop-opacity=".54"/><stop offset=".79" stop-color="#f4f2ea" stop-opacity=".2"/><stop offset="1" stop-color="#e5ded3" stop-opacity=".35"/>
    </linearGradient>
    <linearGradient id="dawn" x1="0" x2="0" y2="1"><stop stop-color="#ad6448"/><stop offset="1" stop-color="#d99065" stop-opacity=".35"/></linearGradient>
    <linearGradient id="side"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity=".14"/><stop offset=".52" stop-color="#fff" stop-opacity=".1"/><stop offset=".87" stop-color="#fff" stop-opacity=".94"/></linearGradient>
    <linearGradient id="horizon" x1="0" y1=".15" x2="0" y2=".62"><stop stop-color="#fff"/><stop offset=".42" stop-color="#fff" stop-opacity=".82"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="edges"><rect x="-20%" width="140%" height="120%" fill="url(#side)"/></mask>
    <mask id="mist"><rect width="140%" x="-20%" height="100%" fill="url(#horizon)"/></mask>
    </defs>
    <rect width="100%" height="100%" fill="#F4F2EA"/><rect width="100%" height="100%" fill="url(#satin)"/>`;
  const sun=`<g id="west"><circle cx="${sunX}" cy="${sunY}" r="${R}" fill="url(#dawn)" opacity=".45"/><path d="M${sunX-1.38*R} ${sunY+6}h${R*2.55}m${-R*.7} 5h${R*1.02}" stroke="#F4F2EA" stroke-width="1.5"/></g>`;
  let horizon='<g mask="url(#mist)"><g mask="url(#edges)" fill="none" stroke-linejoin="round">'+
    '<g id="sierra1">'+layer(far,'#d9bbaa','#AD6448',.66,6,.43)+'</g>'+
    '<g id="sierra2">'+layer(middle,'#ded7ca','#7a766e',.88,8,.52)+'</g>'+
    '<g id="sierra3">'+layer(close,'#b3bfc0','#243b50',.48,5,.605)+'</g></g></g>';
  // Deliberately asymmetric, unclosed contours at the edges of the sheet.
  function stratum(k,side){
    let a=k/20;
    const y=H*(.63+a*.44),v=H*(.975-a*.011)+65;
    const u=side?1:-1;
    const p=(x,y)=>round((side?W:0)-u*W*x)+' '+round(y);
    const start=p(-.11,y);
    return 'M'+start+'C'+p(.018,y-32)+' '+p(.018+a*.10,y+H*.10)+' '+p(.118+a*.03,y+H*.114)+
      ' S'+p(.15+a*.065,v-37+H*a*.2)+' '+p(.28+a*.065,v+H*a*.19)+' S'+p(.33,v+15+H*a*.18)+' '+p(.49,v+180+H*a*.19);
  }
  const slopes=[0,1].map(side=>`<g transform="translate(0 ${side?-32:0})">`+n(18,i=>line(stratum(i,side),side?'#AD6448':'#243B50',i%5?.78:1.16,.18+.065*Math.sin(i*.32),'none',i<6?'etch':''))+'</g>').join('');
  return paper+sun+horizon+'<g id="foreground">'+slopes+'</g>';
};

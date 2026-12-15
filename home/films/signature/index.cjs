// Embed the approved drawing on the same paused clock as the story.
// The isolated document keeps the signature independent of each film's CSS.
const fs=require('node:fs'),path=require('node:path');
const seconds=3;
const source=fs.readFileSync(path.join(__dirname,'signature.html'),'utf8')
  .replaceAll('&','&amp;').replaceAll('"','&quot;');

function finish(html,duration){
  const start=duration-seconds;
  const layer=`<iframe id="flight" title="peregrin3.com" aria-hidden="true"
    style="position:fixed;inset:0;width:100%;height:100%;border:none;opacity:0;z-index:999;pointer-events:none"
    srcdoc="${source}"></iframe>
  <script>
  (()=>{
    const frame=document.getElementById('flight'),clock={time:0};
    const timeline=window.__timelines.tierra;
    const draw=()=>frame.contentWindow.seekSignature?.(clock.time);
    frame.addEventListener('load',draw);
    timeline.to(frame,{opacity:1,duration:.36,ease:'sine.inOut'},${start});
    timeline.to(clock,{time:${seconds},duration:${seconds},ease:'none',onUpdate:draw},${start});
  })();
  </script>`;
  return html.replace(/<\/body>|<\/html>|$/i,match=>layer+match);
}
module.exports={seconds,finish};

(() => {
const get = id => document.getElementById(id);
const repeat = (n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const rect=(x,y,w,h,c,r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const colors=['#e88849','#507785','#f9e7bc','#234951','#a3b19a','#cd6848'];
const names=['打招呼','逗小狗','阅读','追剧','钢琴','唱歌','羽毛球'];
const ids=['person','dog','books','tv','piano','mic','racket'];
const icons=[
'M8 12V5a1.5 1.5 0 0 1 3 0v6-8a1.5 1.5 0 0 1 3 0v8-6a1.5 1.5 0 0 1 3 0v7-4a1.5 1.5 0 0 1 3 0v7a7 7 0 0 1-13 4l-4-6q-1-4 2-3l3 3',
'M6 16Q12 6 18 16Q22 23 12 20Q2 23 6 16ZM3 8a1.6 2.2 0 1 0 .1 0M9 3a1.6 2.3 0 1 0 .1 0M15 3a1.6 2.3 0 1 0 .1 0M21 8a1.6 2.2 0 1 0 .1 0',
'M2 5q6-2 10 1 4-3 10-1v15q-6-2-10 0-4-2-10 0ZM12 6v14',
'M2 6h20v13H2ZM8 22h8M8 2l4 4 4-4M10 10l5 2.5-5 2.5Z',
'M2 4h20v16H2ZM7 4v16m5-16v16m5-16v16M6 4v9h2V4m8 0v9h2V4',
'M8 6a4 4 0 0 1 8 0v6a4 4 0 0 1-8 0ZM5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8',
'M11 13C4 6 19-3 21 5s-7 12-10 8Zm0 0-9 9m3-5 2 2m6-13 5 5m0-7-7 7'
];
function plant(x,y,scale){
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    ${repeat(7,i=>`<path transform="rotate(${i*24-72})" d="M0 4Q-20 -42 2 -${50+i%3*12}Q19 -33 0 4" fill="${['#417266','#739476','#305f58'][i%3]}"/>`)}
    <path d="M-24-5H24L18 29H-18Z" fill="#bd623f"/>${rect(-27,-8,54,10,'#e98a54',3)}</g>`;
}
function item(i,body){
  // Fixed targets keep small and moving objects easy to tap.
  const targets=[[408,96,205,357],[564,309,146,166],null,null,null,[677,233,55,183],[844,36,119,182]];
  if(targets[i]) body=rect(...targets[i],'transparent')+body;
  return `<g class="item" id="${ids[i]}" role="button" aria-label="${names[i]}" tabindex="0"><title>${names[i]}</title>${body}</g>`;
}
const shelf=repeat(3,j=>`<g transform="translate(48 ${214+j*78})">
  ${repeat(9,i=>{
    const height=42+(i*11+j*7)%26;
    return `<g transform="translate(${i*16} 0) rotate(${i===8?12:0})">${rect(0,-height,15,height,colors[(i+j*4)%6],2)}${rect(3,8-height,9,3,'#fffa')}${rect(4,-10,7,2,'#fffa')}</g>`;
  })}${rect(-12,0,171,9,'#bf8053',1)}</g>`);
const keyboard=repeat(24,i=>rect(745+8.5*i,303,8,21,'#fff9e9',1))+repeat(23,i=>[2,6].includes(i%7)?'':rect(751+8.5*i,303,5,12,'#193336',1));
const room=`<svg viewBox="0 0 1000 520" xmlns="http://www.w3.org/2000/svg" stroke-linecap="round" stroke-linejoin="round">
<defs>
  <linearGradient id="wall" x2="0" y2="1"><stop stop-color="#f6efdf"/><stop offset="1" stop-color="#ebd7bb"/></linearGradient>
  <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#95c6d4"/><stop offset="1" stop-color="#ffefc8"/></linearGradient>
  <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#ce9666"/><stop offset="1" stop-color="#f6cf9f"/></linearGradient>
  <pattern id="net" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M7 0H0V7" fill="none" stroke="#507677" stroke-width="1.25"/></pattern>
  <clipPath id="window"><rect x="399" y="37" width="282" height="245"/></clipPath>
  <clipPath id="screen"><rect x="237" y="218" width="169" height="95" rx="5"/></clipPath>
</defs>
${rect(0,0,1000,390,'url(#wall)')}
${rect(0,308,1000,77,'#b6c4b6')}
${repeat(34,i=>rect(30*i,308,2,78,'#9eb1a8'))}
${rect(0,301,1000,8,'#91a89b')}${rect(0,375,1000,15,'#fdf1d8')}
${rect(0,390,1000,130,'url(#floor)')}
<path stroke="#ac744a" stroke-width="1.4" opacity=".45" d="M0 411H1000M0 445H1000M0 487H1000${repeat(10,i=>'M'+(i*120)+' 390l'+((i-4)*44)+' 130')}"/>
<path fill="#fff9cd" opacity=".42" d="M407 219h264l329 220v81H837Z"/>
<ellipse cx="512" cy="449" rx="339" ry="61" fill="#a56d52" opacity=".28"/>
<ellipse cx="512" cy="444" rx="339" ry="61" fill="#678b91"/>
<ellipse cx="512" cy="444" rx="322" ry="53" fill="none" stroke="#e5e3c9" stroke-width="4"/>
<ellipse cx="512" cy="444" rx="313" ry="48" fill="none" stroke="#c9d8c8" stroke-dasharray="6 8" stroke-width="2"/>
${rect(382,22,317,283,'#a886682e',3)}${rect(386,24,307,272,'#fffaf0')}
<g clip-path="url(#window)">
${rect(399,37,282,245,'url(#sky)')}${dot(613,96,31,'#fff4bc')}
<g class="clouds">${[ [426,84],[534,125],[669,69] ].map(([x,y])=>dot(x,y,17,'#fff9eb')+dot(x+21,y+4,12,'#fff9eb')+rect(x-32,y+4,80,11,'#fff9eb',6)).join('')}</g>
<path d="M390 212Q470 114 553 184T700 141V290H390" fill="#9bb7ae"/>
${repeat(11,i=>rect(395+i*28,175+(17*i)%46,28,110,i%2?'#7e9ea0':'#b2c7bf')+repeat(4,j=>rect(401+i*28,183+(17*i)%46+17*j,9,7,'#f7e6bf')))}
${repeat(15,i=>dot(389+i*23,269-(i*13)%26,30,i%2?'#628c7b':'#789b79'))}
<path stroke="#fffaf0" stroke-width="9" d="M490 30v260m98 0V30M392 151h300"/>
</g>
${rect(374,285,330,13,'#ba835c',3)}${rect(372,281,334,8,'#fffaed',3)}
<path d="M363 21q15 86-1 137l-17 132h41l9-131q25-83 31-138M713 21q-12 78 4 141l9 128h-39l-2-131q-20-78-29-138" fill="#719397"/>
<path d="M373 284l7-129 18-128m303 257-4-129-15-128" stroke="#507780" stroke-width="8" fill="none"/>
<path stroke="#bf8053" stroke-width="9" d="M346 20h386M362 158h31m293 0h29"/>
${plant(649,263,.61)}
<path stroke="#364548" stroke-width="4" d="M278 0V73"/>
${dot(278,105,17,'#fff7c1')}
<path d="M224 106q5-28 41-36V56h26v14q36 8 41 36Z" fill="#df7838"/>
${rect(221,103,114,7,'#a75029',4)}
<path d="M238 110h80l60 139H183Z" fill="#fff8b8" opacity=".2"/>
${plant(88,99,.91)}
${rect(139,48,57,77,'#986243',2)}${rect(144,53,47,67,'#fff9ec')}${dot(163,73,11,'#ef9650')}
<path d="M148 112V98l19-12 19 10v16Z" fill="#628889"/>
${item(2,`<g>
${rect(40,132,175,265,'#53382830',4)}${rect(28,122,183,271,'#a86a42',3)}
${rect(39,134,161,240,'#5d4637')}${shelf}${rect(22,120,195,13,'#d59760',3)}
${rect(31,377,177,15,'#c38757')}
<g class="flipper">${rect(135,155,17,59,'#f09350',2)}${rect(139,162,9,4,'white')}</g></g>`)}
${rect(225,335,194,62,'#a2613d',4)}${rect(216,332,207,10,'#d6965e',3)}
${rect(231,345,86,45,'#c98954')}${dot(299,368,4,'#70442d')}
${rect(324,345,88,45,'#674432')}${rect(329,366,78,18,'#273f43',3)}${dot(395,375,3,'#fda453')}
${item(3,`<path stroke="#233638" stroke-width="7" d="M263 311l-13 18m127-18 13 18"/>
${rect(228,209,187,113,'#21383c',9)}
<g clip-path="url(#screen)"><g id="show"></g>
<g id="play">${dot(321,265,19,'#172f35ae')}<path d="M316 256v18l14-9Z" fill="white"/></g></g>`)}
${rect(737,49,69,91,'#b87951',2)}${rect(742,54,59,81,'#fff8eb')}${rect(748,61,47,67,'#d5dbca')}
<path d="M748 123l21-37 13 15 13-11v38h-47Z" fill="#55807e"/>${dot(780,76,10,'#fb9956')}
${item(6,`<g class="bat" transform="translate(894 93) rotate(25)">
<ellipse rx="32" ry="44" fill="url(#net)" stroke="#20454a" stroke-width="7"/>
<path d="M0 45v65" stroke="#234649" stroke-width="6"/><path d="M0 81v34" stroke="#e27637" stroke-width="13"/>
<path d="M-5 90l10-3m-10 14 10-3m-10 14 10-3" stroke="#853922" stroke-width="2"/></g>
<g id="birdie"><g transform="translate(945 150) rotate(27)"><path d="M-8 0l-11-32 12 5 6-6 8 6 12-5L8 0Z" fill="#fffff7" stroke="#95aaa3" stroke-width="2"/>${dot(0,1,9,'#faf5df')}${rect(-10,-6,20,7,'#2d5054',2)}</g></g>`)}
${plant(931,212,.7)}
${item(4,`<g>
${rect(728,230,239,178,'#1a353a',6)}${rect(720,226,255,13,'#36585a',4)}
${rect(741,245,213,51,'#28494f',3)}${rect(741,291,213,3,'#d7a667')}
${rect(755,337,185,73,'#355358')}${rect(718,300,259,34,'#152c30',3)}${keyboard}
<path d="M808 282v-58l38 5 38-5v58l-38 5Z" fill="#fff7e0" stroke="#d7b381" stroke-width="2"/>
<path d="M846 230v53${repeat(5,i=>'M815 '+(237+i*8)+'l23 3m15 0 23-3')}" stroke="#a99c89" stroke-width="2"/>
<text x="817" y="266" fill="#1b3739" font-size="27">♫　♪</text>
<path d="M796 387v51m97-51v51" stroke="#543c31" stroke-width="13"/>
${rect(779,374,132,24,'#724737',7)}${rect(779,371,132,19,'#d78043',7)}</g>`)}
${item(5,`<path d="M703 293v130m-27 11 27-14 29 14" stroke="#213b40" stroke-width="7" fill="none"/>
<g class="singer" transform="rotate(-14 703 277)">
${rect(684,241,38,58,'#293e42',18)}${rect(689,246,28,47,'#b2c9c5',14)}
${repeat(5,i=>rect(689,254+i*7,28,3,'#304547',2))}
<path d="M679 272v5a24 24 0 0 0 48 0v-5" stroke="#db853e" stroke-width="6" fill="none"/></g>
${rect(681,302,42,117,'transparent')}`)}
${'<ellipse cx="493" cy="447" rx="84" ry="11" fill="#16383844"/>'}
${item(0,`<g stroke="#253539" stroke-width="3.5">
<path d="M448 341l1 88 38 1 8-56 9 56 38-1-1-91Z" fill="#e7d5aa"/>
<path d="M455 414h29m23 0h28m-40-40v-17" stroke="#b29879"/>
<path d="M451 425q-27 7-21 22h60l-3-22Zm53 0-3 22h60q3-17-22-22Z" fill="#213d45"/>
<path d="M433 444h54m18 0h53m-104-16 6 5m-13-2 6 5m84-8-6 5m13-2-6 5" stroke="#fff7e6"/>
<g class="upper">
<path d="M423 326q-2 24 11 26t10-24" fill="#ffcd9d"/>
<path d="M472 257q-54 0-55 71l25 5 8-36-5 51q43 10 99 0l-4-60 18 18 22-26q-28-31-68-25Z" fill="#f38d42"/>
<path d="M437 330l8-36m86-1 7 50h-88m-5-77q-20 13-22 49" stroke="#c6602c" stroke-width="7" fill="none"/>
<path d="M465 261q29 36 56-1" fill="#fff1d5"/>
<path d="M478 243v19q14 15 29 0v-19Z" fill="#eeb081"/>
<path d="M473 308q-1 13-9 16v11h60v-11q-7-4-9-16Z" fill="#eb8038" stroke="#c66231"/>
<path d="M483 278v19m21-19v15" stroke="#ffefc9"/>
<g id="arm">
<path d="M568 257q-15-17-8-21 5-4 10 6l-6-22q-1-7 6-6l9 19-1-25q2-7 8-2l2 26 5-21q6-4 7 2l-3 23 6-14q6-3 6 5-2 29-15 38Z" fill="#ffcf9f"/>
<path d="M552 283l12-31 35 10q-13 60-44 43-8-5-3-22Z" fill="#f58d43"/>
<path d="M564 260l31 10" stroke="#c9622f"/>
</g>
<g class="face">
<path fill="#202b33" d="M430 212q-23-13-11-46l-11 3q8-20 28-27l-10-3q21-19 48-17l-9-9q22-5 41 6 28-5 50 24l-1-9q21 18 11 56l-12 28Z"/>
${dot(431,208,15,'#ffbd8a')}${dot(555,208,15,'#ffbd8a')}
<path d="M432 177q-11 82 61 83 69 1 62-80l-25-25-60-1Z" fill="#ffcf9f"/>
<path fill="#202b33" d="M426 201l-1-40 20-18 69-13 39 25 6 39-13-14-13-23q-12 21-40 23l10-15q-16 15-38 17l9-14-29 14-12 20Z" stroke="none"/>
<path d="M435 158q18-19 39-19m9-3q30-10 55 15" fill="none" stroke="#42505c" stroke-width="6"/>
<g fill="#ffffff26" stroke-width="5">
<rect x="436" y="186" width="49" height="36" rx="12"/><rect x="501" y="186" width="49" height="36" rx="12"/><path d="M485 197q8-5 16 0m-65-4-7-3m121 3 7-4" fill="none"/></g>
<g class="eyes" fill="#20272b"><ellipse cx="464" cy="204" rx="4" ry="7"/><ellipse cx="522" cy="204" rx="4" ry="7"/></g>
<path d="M442 226h10m82 0h10" stroke="#eb9370" stroke-width="7"/>
<path d="M482 234q11 10 23-1" fill="none"/>
</g></g></g>`)}
<ellipse id="shadow" cx="628" cy="467" rx="64" ry="10" fill="#173a3c55"/>
${item(1,`<g id="pup" stroke-linejoin="round" stroke="#433c34" stroke-width="3.5">
<path id="tail" d="M656 437q32 4 24-23t16-15q13 14 2 32l9-4q-2 26-45 28Z" fill="#a2937c"/>
<path d="M600 398q-38 64 4 66h54q41-4-1-67Z" fill="#908674"/>
<path d="M611 418l7 25 8-7 6 10 13-28" fill="#f8e1bc" stroke="none"/>
<g class="paws" fill="#d6c3a4"><path d="M599 432l-2 17q-14 16 3 18h13q9 0 6-28"/><path d="M652 431l3 18q15 16-2 18h-13q-9 0-6-28"/></g>
<path d="M602 414q23 11 49 0" fill="none" stroke="#db6f32" stroke-width="10"/>${dot(627,424,7,'#ffc860')}
<g id="snout">
<path class="ear" d="M587 339q-24-2-24 41l5-4q-2 31 25 20l69-3q21 13 25-13l4 6q3-48-24-47Z" fill="#746857"/>
<path d="M577 363q-2-25 25-31l-8-5q14-3 22 1l-3-9q16 1 22 10 14-8 25 0l-6 4q23 4 22 40l6 14-9-3q2 22-23 24l-45-1q-24-3-24-24l-7 7Z" fill="#a69a84"/>
<path d="M586 352q9-15 26-5m28-1q17-7 27 6M617 338l11 11 8-9" fill="none" stroke="#e3d4b8" stroke-width="6"/>
<path d="M616 402q-2 23 11 22t10-22" fill="#f68875"/>
<path d="M627 412v5" stroke="#ad554a" stroke-width="2"/>
<g stroke="#202526" fill="#23282a" stroke-width="5"><rect x="580" y="352" width="39" height="30" rx="12"/><rect x="633" y="352" width="39" height="30" rx="12"/><path d="M619 360h14m-53 0-7-2m99 2 9-2"/></g>
<path stroke="#7e9397" d="M590 368l8-9m-1 12 9-11m37 7 7-8m-1 12 9-11"/>
<path d="M626 375q-31-4-35 23l7-4q-1 14 10 20l1-7q13 10 17-3 7 11 19 3l-1 6q12-4 11-19l7 5q-5-28-36-24Z" fill="#dfcdb0"/>
<path d="M627 399q-22-18-5-18h10q17 0-5 18" fill="#272622"/>
<path d="M621 386l6-1" stroke="#938576"/>
</g></g>`)}
<g id="effects" pointer-events="none"></g>
</svg>`;
get('stage').innerHTML=room;
const stage=get('stage'), message=get('message'), extra=get('extra');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let audio, enabled=true, paused=true, channel=0, page=0, key=0, hits=0, timer;
const pitches=[262,294,330,349,392,440,494,523];
function play(notes,beat=.17){
  if(!enabled || !window.AudioContext)return;
  audio??=new AudioContext();
  if(audio.state==='suspended')audio.resume();
  notes.forEach((n,i)=>{
    const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime+beat*i;
    osc.frequency.value=pitches[n];
    gain.gain.setValueAtTime(0,t);
    gain.gain.linearRampToValueAtTime(.095,t+.015);
    gain.gain.exponentialRampToValueAtTime(.0001,t+.73);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);osc.stop(t+.8);
  });
}
get('sound').onclick=()=>{
  enabled=!enabled;
  get('sound').setAttribute('aria-pressed',enabled);
  if(!enabled&&audio){audio.close();audio=null}
  if(enabled)play([4]);
};
const expand=get('expand');
expand.onclick=()=>{
  const big=get('room').classList.toggle('big');
  expand.setAttribute('aria-pressed',big);
  stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2;
  expand.title=big?'收起陈列室':'放大陈列室';
  expand.setAttribute('aria-label',expand.title);
  for(const el of document.querySelectorAll('header,aside,#work,footer'))el.inert=big;
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&get('room').classList.contains('big'))expand.click();
});
function scene(){
  const night=channel===2;
  get('show').innerHTML=rect(230,210,185,110,['#89b4c1','#ffad72','#253556'][channel])+
    dot(354,248,19,night?'#ffefc9':'#fff1b7')+
    (night?repeat(20,i=>dot(240+i*9,225+(i*17)%44,1,'white')):'')+
    '<path d="M228 282l44-48 40 39 19-16 84 29v32H228" fill="#426675"/>'+
    rect(228,277,190,44,night?'#172a42':'#567e89')+
    '<g class="boat"><path d="M309 290h27l-7 7h-15Z" fill="#863c2c"/><path d="M321 287v-23l-12 23Z" fill="#fff5df"/></g>';
  get('play').style.display=paused?'':'none';
  get('tv').classList.toggle('playing',!paused);
}
scene();
function float(x,y,chars){
  get('effects').innerHTML=Array.from(chars,(s,i)=>`<text class="pop" x="${x+32*i}" y="${y-(i%2)*18}" style="animation-delay:${i*.13}s" stroke="white" stroke-width="5" paint-order="stroke" fill="#da5d2b" font-size="38" font-weight="bold">${s}</text>`).join('');
}
function button(label,fn){
  const b=document.createElement('button');
  b.textContent=label;b.onclick=fn;extra.append(b);
}
function read(){
  const lines=['一只戴墨镜的小狗，叼来了一封没有署名的信。','信里只有一行字：“今晚八点，请到钢琴旁。”','钟敲了八下。小狗抬起前爪，弹响了第一个音。'];
  message.textContent='《小狗的来信》 '+(page+1)+'/3　'+lines[page];
  page=(page+1)%3;
  animate('books');
  float(82,143,'✦');
}
function animate(id){
  clearTimeout(timer);
  stage.className='';
  void stage.offsetWidth;
  stage.className='go-'+id;
  timer=setTimeout(()=>stage.className='',2200);
}
function interact(i){
  extra.replaceChildren();
  get('effects').replaceChildren();
  for(const [j,b] of [...get('objects').children].entries()) b.setAttribute('aria-pressed',i===j);
  animate(ids[i]);
  switch(i){
    case 0:
      message.textContent='嗨，我是 White！欢迎来坐坐，先和小狗打个招呼吧。';
      float(517,116,'Hi!');break;
    case 1:
      message.textContent='汪！再点一下，陪我多跑一圈。';
      float(590,306,'♥♥');break;
    case 2:
      read();button('翻页 →',read);break;
    case 3:
      if(!paused || !channel){channel=channel%2+1;scene()}
      paused=false;get('play').style.display='none';get('tv').classList.add('playing');
      message.textContent=channel===1?'正在放映《落日前的帆船》':'正在放映《星夜航行》';
      button('换台',()=>interact(3));
      button('暂停',()=>{paused=true;get('play').style.display='';get('tv').classList.remove('playing');message.textContent='已暂停，点击电视继续播放。';extra.replaceChildren();button('继续播放',()=>interact(3))});
      break;
    case 4:{
      const note=n=>{
        play([n]);float(776,214,'♪♫');
        [...extra.children].forEach((b,j)=>b.classList.toggle('lit',j===n));
        const k=get('piano').querySelectorAll('rect')[6+n];
        if(!reduced.matches)k.animate([{fill:'#ef8029'},{fill:'#fff9e9'}],350);
      };
      message.textContent='试试这八个琴键';
      ['Do','Re','Mi','Fa','Sol','La','Si','Do′'].forEach((s,j)=>button(s,()=>note(j)));
      note(key++%8);break;
    }
    case 5:
      message.textContent='跟着旋律唱一段　♪　哆 · 咪 · 嗦 · 啦 · 嗦 · 咪 · 哆';
      float(653,230,'♫♪♬');play([0,2,4,5,4,2,0],.23);break;
    case 6:
      message.textContent='挥拍 '+(++hits)+' 次，看看羽毛球飞向哪里！';
      button('再来一球',()=>interact(6));break;
  }
}
ids.forEach((id,i)=>{
  const obj=get(id);
  obj.onclick=()=>interact(i);
  obj.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();interact(i)}};
  const b=document.createElement('button');
  b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[i]}"/></svg>${names[i]}`;
  b.onclick=obj.onclick;
  b.onmouseenter=()=>obj.classList.add('lit');
  b.onmouseleave=()=>obj.classList.remove('lit');
  get('objects').append(b);
});
})();
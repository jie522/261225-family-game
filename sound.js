/* 喵喵島的音樂和音效。全部由程式現場演奏，沒有音檔，曲子是為這座島寫的。
   index.html 只用到最下面 MeowSound 列出的那幾個功能。 */
(()=>{
const SR=22050,T=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const midi=n=>{const m=/^([A-G])([#b]?)(\d)$/.exec(n);return SEMI[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+12*(+m[3]+1)};
const QUAL={'':[0,4,7],m:[0,3,7],7:[0,4,7,10],m7:[0,3,7,10],maj7:[0,4,7,11]};
const chord=c=>{const m=/^([A-G][#b]?)(.*)$/.exec(c),r=midi(m[1]+'3');return{root:r,notes:QUAL[m[2]].map(i=>r+i)}};

/* ---------- songs: one line per bar, "note beats" ---------- */
const bars=s=>s.trim().split('|').map(b=>b.trim().split(',').map(t=>{const[n,d]=t.trim().split(' ');return[n==='_'?0:midi(n),+d]}));
const SONGS={
 day:{bpm:102,beats:4,swing:.12,lead:['kalimba','box'],style:'bossa',ch:'C|Am7|Dm7|G7|C|Am7|Dm7 G7|C|Fmaj7|Em7|Dm7|C|Fmaj7|Em7 A7|Dm7 G7|C',
  mel:bars('E5 1,G5 .5,A5 .5,G5 1,E5 1|C5 .5,D5 .5,E5 1,_ .5,D5 .5,C5 1|F5 1,E5 .5,D5 .5,A4 1,D5 1|B4 .5,D5 .5,G5 1.5,_ 1.5|E5 1,G5 .5,A5 .5,C6 1,G5 1|A5 .5,G5 .5,E5 1,C5 1,E5 1|D5 .5,F5 .5,E5 .5,D5 .5,B4 1,D5 1|C5 2,_ 2|A5 1.5,G5 .5,F5 1,A5 1|G5 1.5,F5 .5,E5 1,B4 1|F5 1,A5 .5,F5 .5,E5 1,D5 1|E5 1,G5 2,_ 1|A5 1,C6 1,B5 .5,A5 .5,G5 1|G5 .5,E5 .5,G5 1,C#5 1,E5 1|D5 1,F5 1,B4 1,G5 1|C5 3,_ 1')},
 stroll:{bpm:108,beats:3,swing:0,lead:['guitar','kalimba'],style:'waltz',ch:'G|Em7|C|D7|G|Em7|Am7|D7|C|Bm7|Am7|G|C|D7|G|G',
  mel:bars('D5 1,B4 .5,D5 .5,G5 1|E5 2,D5 1|C5 1,E5 .5,G5 .5,E5 1|D5 2,_ 1|B4 1,D5 1,B5 1|A5 .5,G5 .5,E5 1,G5 1|C5 1,E5 1,A5 1|F#5 2,_ 1|G5 1.5,E5 .5,C5 1|F#5 1.5,D5 .5,B4 1|E5 1,C5 .5,E5 .5,A5 1|G5 2,D5 1|E5 1,G5 1,C6 1|B5 .5,A5 .5,F#5 1,D5 1|G5 3|_ 3')},
 night:{bpm:66,beats:4,swing:0,lead:['box','box'],style:'arp',pad:1,ch:'Fmaj7|Bbmaj7|Gm7|C7|Am7|Dm7|Gm7 C7|Fmaj7|Bbmaj7|Am7|Gm7|C7|Bbmaj7|Am7|Gm7 C7|Fmaj7',
  mel:bars('A4 1,C5 1,E5 2|D5 1.5,C5 .5,A4 2|Bb4 1,D5 1,F5 2|E5 1.5,D5 .5,C5 2|C5 1,E5 1,G5 2|F5 1.5,E5 .5,D5 2|D5 1,Bb4 1,G4 1,C5 1|A4 3,_ 1|F5 2,D5 1,F5 1|E5 2,C5 2|D5 1,F5 1,A5 2|G5 3,_ 1|F5 1,D5 1,Bb4 2|E5 1,C5 1,A4 2|Bb4 1,D5 1,E5 1,G5 1|F5 3,_ 1')},
 home:{bpm:80,beats:4,swing:.08,lead:['kalimba','guitar'],style:'arp',ch:'Dmaj7|Bm7|Gmaj7|A7|Dmaj7|Bm7|Gmaj7 A7|D',
  mel:bars('F#5 1.5,E5 .5,D5 1,A4 1|D5 1,F#5 1,E5 2|B4 .5,D5 .5,G5 1,F#5 1,D5 1|E5 3,_ 1|F#5 1,A5 1,F#5 1,D5 1|B4 1,D5 .5,E5 .5,F#5 2|G5 1,F#5 .5,E5 .5,C#5 1,E5 1|D5 3,_ 1')},
 rain:{bpm:74,beats:4,swing:0,lead:['guitar','kalimba'],style:'arp',pad:1,ch:'Am7|Fmaj7|C|G|Fmaj7|Em7|Dm7 G7|C',
  mel:bars('E5 2,C5 1,E5 1|A5 1.5,G5 .5,E5 2|G5 1,E5 1,D5 1,C5 1|D5 3,_ 1|C5 1,E5 1,A5 2|G5 1.5,F5 .5,E5 2|F5 1,D5 1,B4 1,D5 1|C5 3,_ 1')},
 game:{bpm:138,beats:4,swing:0,lead:['kalimba','guitar'],style:'pop',ch:'F|Bb|C7|F|Dm|Gm|C7|F',
  mel:bars('C5 .5,F5 .5,A5 .5,F5 .5,C6 1,A5 1|Bb5 .5,A5 .5,G5 .5,F5 .5,D5 1,F5 1|E5 .5,G5 .5,Bb5 .5,G5 .5,E5 1,C5 1|F5 .5,A5 .5,G5 .5,E5 .5,F5 1,_ 1|D5 .5,F5 .5,A5 1,F5 .5,A5 .5,D6 1|Bb5 .5,A5 .5,G5 1,D5 1,G5 1|C5 .5,E5 .5,G5 .5,Bb5 .5,A5 .5,G5 .5,E5 1|F5 2,C5 1,F5 1')},
 cny:{bpm:112,beats:4,swing:0,lead:['guitar','box'],style:'drum',ch:'D|G|D|A|Bm|G|A|D',
  mel:bars('D5 .5,E5 .5,F#5 1,A5 1,B5 1|A5 .5,B5 .5,A5 .5,F#5 .5,E5 2|F#5 .5,A5 .5,B5 1,D6 1,B5 1|A5 3,_ 1|B5 1,A5 .5,F#5 .5,E5 1,F#5 1|D5 .5,E5 .5,F#5 .5,A5 .5,B5 2|A5 .5,F#5 .5,E5 1,B4 1,E5 1|D5 3,_ 1')}};

/* ---------- instruments and noises, worked out once as samples ---------- */
const fill=(s,f)=>{const a=new Float32Array(Math.round(s*SR));for(let i=0;i<a.length;i++)a[i]=f(i/SR,i);const n=Math.min(200,a.length);for(let i=0;i<n;i++)a[a.length-1-i]*=i/n;return a};
const noise=k=>{let v=0;return()=>v+=((Math.random()*2-1)-v)*k}; // smaller k is duller
const tone=(s,d,parts)=>f=>fill(s,t=>{let v=0;for(const[m,a,k]of parts)if(f*m<SR*.45)v+=Math.sin(T*f*m*t)*a*Math.exp(-t*k);return v*Math.min(1,t/d)});
const INST={
 kalimba:tone(1.6,.003,[[1,.62,3.4],[2,.12,6],[3,.10,9],[5.4,.09,26]]),
 box:tone(2.4,.002,[[1,.5,2],[2,.10,3.4],[4,.16,6],[7.1,.05,16]]),
 bass:tone(1.1,.008,[[1,.7,3],[2,.25,5],[3,.07,8]]),
 pad:f=>fill(4,t=>{const e=Math.min(1,t/1.1)*Math.min(1,(4-t)/1.5);return e*.22*(Math.sin(T*f*t)+Math.sin(T*f*1.004*t)+.5*Math.sin(T*f*.997*t)+.22*Math.sin(T*f*2*t))}),
 guitar:f=>{const n=Math.max(2,Math.round(SR/f)),r=noise(.5),b=Float32Array.from({length:n},r);let i=0,l=0;return fill(1.7,t=>{const v=b[i],w=b[(i+1)%n];b[i]=(v*.5+w*.5)*.9965;i=(i+1)%n;l+=(v-l)*.55;return l*1.5*Math.exp(-t*.9)})}};
const env=(a,d)=>t=>t<a?t/a:Math.exp(-(t-a)/d);
const sweep=(f0,f1,s)=>{let p=0;return t=>{p+=(f0*Math.pow(f1/f0,Math.min(1,t/s)))/SR;return Math.sin(T*p)}};
const drop=(s,f0,f1,v=.5)=>{const o=sweep(f0,f1,s*.8),e=env(.004,s*.3);return fill(s,t=>o(t)*e(t)*v)};
const mix=(...a)=>{const o=new Float32Array(Math.max(...a.map(([b,at])=>b.length+Math.round((at||0)*SR))));for(const[b,at=0,v=1]of a){const k=Math.round(at*SR);for(let i=0;i<b.length;i++)o[k+i]+=b[i]*v}return o};
const hiss=(s,k,a,d,v)=>{const n=noise(k),e=env(a,d);return fill(s,t=>n()*e(t)*v)};
const bright=(s,a,d,v)=>{const n=noise(.35),e=env(a,d);return fill(s,t=>((Math.random()*2-1)-n())*e(t)*v)};
// a cat's voice: a buzzy tone whose vowel opens and closes again
const meow=(f,s,curve)=>{let p=0,a1=0,b1=0,a2=0,b2=0;return fill(s,t=>{const u=t/s,fr=f*curve(u);p=(p+fr/SR)%1;const x=(p*2-1)*.5+noise1()*.03,o=Math.sin(Math.min(1,u*1.15)*Math.PI),F1=450+560*o,F2=1900-620*Math.max(0,u-.35)*1.4;
  const res=(x,F,q,s1,s2)=>{const w=2*Math.sin(Math.PI*F/SR);s1+=w*(x-s1*q-s2);s2+=w*s1;return[s1,s2]};[a1,b1]=res(x,F1,.28,a1,b1);[a2,b2]=res(x,F2,.2,a2,b2);return(a1*.3+a2*.22)*Math.min(1,u*9)*Math.min(1,(1-u)*4)*.75})};
const noise1=()=>Math.random()*2-1;
const FX={
 grass:()=>bright(.09,.012,.022,.16),sand:()=>hiss(.12,.45,.02,.03,.2),wood:()=>mix([drop(.09,240,150,.35)],[bright(.03,.002,.008,.12)]),floor:()=>drop(.08,190,110,.3),
 tap:()=>drop(.07,620,820,.16),shut:()=>drop(.08,700,460,.14),
 cast:()=>mix([hiss(.32,.3,.12,.07,.5)],[drop(.16,340,900,.3),.36],[bright(.2,.01,.06,.2),.37]),
 bite:()=>mix([drop(.12,420,1100,.5)],[drop(.12,420,1200,.5),.13]),
 splash:()=>mix([bright(.5,.01,.12,.4)],[hiss(.5,.25,.02,.14,.7)],[drop(.12,500,1300,.3),.10],[drop(.10,700,1600,.22),.2]),
 dig:()=>mix([hiss(.16,.2,.01,.045,1)],[hiss(.16,.16,.01,.05,1),.17],[drop(.09,300,520,.25),.34]),
 pour:()=>{const n=noise(.4);return mix([fill(.8,t=>n()*.3*Math.sin(Math.min(1,t/.8)*Math.PI)*(.7+.3*Math.sin(t*46)))],...Array.from({length:9},(_,i)=>[drop(.07,rnd(700,1200),rnd(1300,2200),.16),.08+i*.075]))},
 rustle:()=>mix(...Array.from({length:7},(_,i)=>[bright(.12,.02,.03,.22),i*.055+rnd(0,.02)]),[drop(.10,260,170,.4),.36],[drop(.10,230,150,.4),.5]),
 pluck:()=>mix([drop(.13,260,760,.5)],[bright(.09,.005,.02,.14),.03]),
 pick:()=>mix([drop(.07,800,1200,.25)],[drop(.09,1100,1700,.22),.07]),
 swish:()=>hiss(.22,.5,.07,.045,.55),
 coin:()=>mix([tone(.5,.002,[[1,.25,9],[2.76,.12,14]])(1568)],[tone(.6,.002,[[1,.28,7],[2.76,.12,12]])(2093),.08]),
 door:()=>mix([hiss(.10,.12,.004,.03,1.1)],[drop(.10,170,110,.5)],[tone(.9,.002,[[1,.16,5],[2.4,.07,8]])(1319),.12],[tone(.9,.002,[[1,.16,5],[2.4,.07,8]])(1760),.24]),
 spark:()=>mix(...[1047,1319,1568,2093,2637].map((f,i)=>[tone(.8,.002,[[1,.18,5],[3,.05,9]])(f),i*.06])),
 meow0:()=>meow(520,.52,u=>.86+.34*Math.sin(Math.min(1,u*1.5)*Math.PI*.62)-.25*Math.max(0,u-.6)),meow1:()=>meow(640,.3,u=>.9+.4*u),meow2:()=>meow(430,.75,u=>1.15-.35*u),
 purr:()=>{const n=noise(.12);return fill(1.3,t=>n()*1.3*(.5+.5*Math.sin(T*25*t))**2*Math.sin(t/1.3*Math.PI))},
 gull:()=>mix(...[0,.24,.46].map((at,i)=>{const o=sweep(1250-i*60,850,.2),p=sweep(2500-i*120,1700,.2),e=env(.03,.075);return[fill(.24,t=>(o(t)*.2+p(t)*.13)*e(t)),at]})),
 bird0:()=>mix(...[0,.13,.26,.45].map((at,i)=>[drop(.11,3000+i*180,i==3?2300:3900,.14),at])),bird1:()=>mix(...[0,.09,.18,.27,.36].map((at,i)=>[drop(.08,i%2?3600:2900,i%2?3000:3500,.12),at])),
 cricket:()=>mix(...[0,.07,.14].map(at=>[fill(.05,t=>Math.sin(T*4300*t)*Math.sin(t/.05*Math.PI)*.10),at])),
 frog:()=>mix(...[0,.2].map(at=>{const e=env(.02,.05);return[fill(.17,t=>Math.sin(T*(210+300*t)*t)*(.5+.5*Math.sin(T*46*t))*e(t)*.6),at]})),
 boom:()=>mix([hiss(1.4,.05,.004,.3,2.4)],[drop(.5,150,42,.8)],...Array.from({length:16},()=>[bright(.03,.002,.007,.16),rnd(.25,1.1)])),whistle:()=>{const o=sweep(700,2300,.7);return fill(.75,t=>o(t)*.08*Math.sin(t/.75*Math.PI))},
 kick:()=>drop(.22,120,45,.9),shake:()=>bright(.07,.012,.016,.22),block:()=>drop(.07,900,720,.3),drum:()=>mix([drop(.4,170,62,.9)],[hiss(.1,.3,.002,.02,.4)]),
 // loops: the end is folded into the beginning
 sea:()=>loop(9,(()=>{const a=noise(.05),b=noise(.3);return t=>{const s=.5+.5*Math.sin(T*t/4.5-1.2),w=s*s;return a()*(.5+w)*1.1+b()*w*w*.28}})()),
 rain:()=>{const n=noise(.5);let c=0;return loop(4,t=>{if(Math.random()<.004)c=rnd(.1,.5);c*=.93;return(noise1()-n())*.13+n()*.12+noise1()*c*.25})}};
function loop(s,f){const x=.6,a=new Float32Array((s+x)*SR|0);for(let i=0;i<a.length;i++)a[i]=f(i/SR);const n=s*SR|0,m=a.length-n,o=a.slice(0,n);for(let i=0;i<m;i++){const u=i/m;o[i]=a[i]*Math.sqrt(u)+a[n+i]*Math.sqrt(1-u)}return o}

/* ---------- playing ---------- */
function engine(ac){
  const bufs=new Map,out=ac.createGain(),lim=ac.createDynamicsCompressor(),mus=ac.createGain(),sfx=ac.createGain(),amb=ac.createGain();
  lim.threshold.value=-10;lim.ratio.value=6;out.connect(lim).connect(ac.destination);for(const b of[mus,sfx,amb])b.connect(out);
  // a little room, from two short echoes
  const wet=ac.createGain();wet.gain.value=.22;for(const[d,fb]of[[.137,.32],[.223,.28]]){const y=ac.createDelay(.5),f=ac.createBiquadFilter(),k=ac.createGain();y.delayTime.value=d;f.type='lowpass';f.frequency.value=2200;k.gain.value=fb;wet.connect(y);y.connect(f).connect(k).connect(y);f.connect(out)}mus.connect(wet);
  const buf=(id,make)=>{let b=bufs.get(id);if(!b){const a=make();b=ac.createBuffer(1,a.length,SR);b.getChannelData(0).set(a);bufs.set(id,b)}return b};
  const play=(b,to,at,v,rate=1)=>{const s=ac.createBufferSource(),k=ac.createGain();s.buffer=b;s.playbackRate.value=rate;k.gain.value=v;s.connect(k).connect(to);s.start(at);return s};
  const hz=m=>440*Math.pow(2,(m-69)/12),near=m=>Math.round(m/5)*5; // one sample serves five neighbouring notes
  const inst=(i,m)=>buf(i+near(m),()=>INST[i](hz(near(m))));
  const note=(i,m,at,v,to=mus)=>play(inst(i,m),to,at,v,Math.pow(2,(m-near(m))/12));
  const fx=n=>buf('fx'+n,FX[n]);
  function bar(s,n,pass,t0){ // one bar of a song; returns how long it lasts
    const beat=60/s.bpm,cs=s.ch.split('|')[n].split(' '),W=(b)=>t0+(b+(b%1===.5?s.swing:0))*beat,at=b=>chord(cs[Math.min(cs.length-1,Math.floor(b/s.beats*cs.length))]),soft=pass===2;
    if(!soft){let b=0;for(const[m,d]of s.mel[n]){if(m){const i=s.lead[pass%2];note(i,m,W(b)+rnd(0,.008),i==='guitar'?.40:.36);if(pass%2&&d>=1&&s.style!=='arp'){const c=at(b).notes.map(x=>x+12).filter(x=>x<m-2).pop();if(c)note('box',c,W(b)+.01,.10)}}b+=d}}
    const low=m=>m>50?m-12:m;
    if(s.style==='bossa'){for(const[b,k]of[[0,0],[1.5,2],[2,2],[3.5,0]]){const c=at(b);note('bass',low(c.notes[k]),W(b),.42)}for(const b of[0,1,2.5,3.5]){const c=at(b);c.notes.forEach((x,i)=>note('guitar',x+(i<1?12:0),W(b)+i*.012,.10))}for(let b=0;b<4;b+=.5)play(fx('shake'),mus,W(b),b%1?.24:.12)}
    else if(s.style==='waltz'){const c=at(0);note('bass',low(c.root),W(0),.45);for(const b of[1,2])c.notes.forEach((x,i)=>note('guitar',x+(i<1?12:0),W(b)+i*.012,.11));if(n%2)play(fx('shake'),mus,W(2.5),.14)}
    else if(s.style==='arp'){for(let i=0;i<8;i++){const c=at(i/2),q=[...c.notes,c.root+12],o=[0,2,1,3,q.length-1,3,1,2][i];note(s.pad?'box':'guitar',q[Math.min(o,q.length-1)]+(s.pad?12:0),W(i/2),s.pad?.10:.20)}const c=at(0);note('bass',low(c.root),W(0),.34);if(s.pad)c.notes.slice(0,3).forEach(x=>{const p=note('pad',x,W(0),.17);p.playbackRate.value=Math.pow(2,(x-near(x))/12)})}
    else if(s.style==='pop'){for(let b=0;b<4;b++){const c=at(b);note('bass',low(c.notes[b%2?2:0]),W(b),.42);play(fx(b%2?'block':'kick'),mus,W(b),b%2?.2:.34);c.notes.slice(0,3).forEach(x=>note('guitar',x+12,W(b+.5),.10));play(fx('shake'),mus,W(b+.5),.2)}}
    else{for(const b of[0,1.5,2,3])play(fx('drum'),mus,W(b),b?.2:.32);for(let b=0;b<4;b+=.5)play(fx('block'),mus,W(b),b%1?.10:.17);const c=at(0);note('bass',low(c.root),W(0),.4);note('bass',low(c.notes[2]),W(2),.34);c.notes.forEach((x,i)=>note('guitar',x+12,W(2)+i*.03,.12))}
    return s.beats*beat}
  return{ac,mus,sfx,amb,out,play,note,fx,bar,inst,buf}}

/* ---------- what the game calls ---------- */
let E=null,cur='',want='day',nBar=0,pass=0,next=0,timer=0,rest=0,sc={},loops={},turn=0,lastStep=0;
const set=(()=>{let o={m:1,s:1};try{o={...o,...JSON.parse(localStorage.getItem('meow.snd'))}}catch{}return o})();
const keep=()=>{try{localStorage.setItem('meow.snd',JSON.stringify(set))}catch{}};
const MV=.55,ok=()=>E&&E.ac.state==='running';
function wake(){try{if(!E){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;E=engine(new A({latencyHint:'interactive'}));E.mus.gain.value=0;E.sfx.gain.value=set.s?.8:0;E.amb.gain.value=set.s?.6:0;timer=setInterval(tick,140);
    // prepare the common noises a few at a time, so nothing stalls on first use
    const l=Object.keys(FX);const go=()=>{const k=l.shift();if(k){E.fx(k);setTimeout(go,60)}};setTimeout(go,300)}
  if(!document.hidden&&E.ac.state!=='running')E.ac.resume()}catch{}}
for(const e of['pointerup','touchend','keydown','click'])addEventListener(e,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(E)document.hidden?E.ac.suspend():E.ac.resume()});
const fade=(p,v,s)=>{const t=E.ac.currentTime;p.cancelScheduledValues(t);p.setTargetAtTime(v,t,s)};
const pickSong=()=>want==='day'?(turn%2?'stroll':'day'):want;
function tick(){if(!ok())return;const t=E.ac.currentTime;
  if(!set.m){cur='';return ambient(t)}
  if(sc.song==='mute'){if(cur){fade(E.mus.gain,0,.12);cur='';rest=0}return ambient(t)}
  const kind=cur==='stroll'?'day':cur;
  if(kind!==want){if(cur&&next>t-1&&!rest){rest=t+1.1;fade(E.mus.gain,0,.3)}if(!cur||t>=rest){cur=pickSong();nBar=pass=0;rest=0;next=t+.15;fade(E.mus.gain,MV,.25)}return ambient(t)}
  if(rest){if(t<rest)return ambient(t);rest=0;turn++;cur=pickSong();nBar=pass=0;next=t+.1}
  if(next<t)next=t+.05;
  if(next<t+.5){const s=SONGS[cur];next+=E.bar(s,nBar,pass,next);if(++nBar>=s.mel.length){nBar=0;const n=s.mel.length>8?2:4;if(++pass>=n&&cur!=='game'){rest=next+rnd(9,16);pass=0}else if(cur==='game')pass%=2}}
  ambient(t)}
const loopOn=(n,v)=>{let l=loops[n];if(!l){if(v<.01)return;const s=E.ac.createBufferSource(),k=E.ac.createGain();s.buffer=E.fx(n);s.loop=true;k.gain.value=0;s.connect(k).connect(E.amb);s.start();l=loops[n]={s,k}}fade(l.k.gain,v,.5);if(v<.01&&!l.off){l.off=setTimeout(()=>{l.s.stop();if(loops[n]===l)delete loops[n]},2500)}else if(v>=.01&&l.off){clearTimeout(l.off);l.off=0}};
let soon={};const due=(n,t,a,b)=>{if(!(n in soon)){soon[n]=t+rnd(0,b);return false}if(t<soon[n])return false;soon[n]=t+rnd(a,b);return true};
function ambient(t){if(!set.s)return;loopOn('sea',sc.sea||0);loopOn('rain',(sc.rain||0)*(sc.home?.35:1));
  if(sc.quiet)return;const say=(n,v,r=1)=>E.play(E.fx(n),E.amb,t+.02,v,r);
  if(!sc.home&&!sc.night&&!sc.rain){if(due('bird',t,3,9))say(Math.random()<.5?'bird0':'bird1',rnd(.25,.6),rnd(.85,1.2));if(sc.sea>.25&&due('gull',t,8,20))say('gull',rnd(.25,.5),rnd(.9,1.1))}
  if(!sc.home&&sc.night&&due('cricket',t,.7,2.2))say('cricket',rnd(.3,.7),rnd(.94,1.06));
  if(!sc.home&&sc.pond>.2&&(sc.night||sc.rain)&&due('frog',t,2,7))say('frog',sc.pond*rnd(.4,.8),rnd(.85,1.2))}
const NOTES=[60,62,64,67,69];const tune=f=>{const m=69+12*Math.log2(f/440);let b=m,d=99;for(let o=-24;o<=36;o+=12)for(const n of NOTES)if(Math.abs(n+o-m)<d){d=Math.abs(n+o-m);b=n+o}return b};
window.MeowSound={
 get music(){return!!set.m},get effects(){return!!set.s},
 setMusic(v){set.m=v?1:0;keep();wake();if(E){fade(E.mus.gain,v?MV:0,.2);if(v){cur='';rest=0}}},
 setEffects(v){set.s=v?1:0;keep();wake();if(E){fade(E.sfx.gain,v?.8:0,.05);fade(E.amb.gain,v?.6:0,.2)}},
 scene(o){sc=o;if(o.song!=='mute')want=o.song},
 note(m,v=.6){if(ok()&&set.s)E.note('kalimba',m,E.ac.currentTime,v,E.sfx)},
 play(n,v=1,r=1){if(ok()&&set.s)E.play(E.fx(n),E.sfx,E.ac.currentTime,v,r)},
 // little marimba phrases for the buttons, always in tune with one another
 chime(...f){if(!ok()||!set.s)return;const t=E.ac.currentTime;let l=0;f.forEach((x,i)=>{let m=tune(x);if(i&&x>f[i-1]&&m<=l)m=l+(l%12===4||l%12===9?3:2);l=m;E.note('kalimba',m,t+i*.09,.5,E.sfx)})},
 step(s,v=1){if(!ok()||!set.s)return;E.play(E.fx(s),E.sfx,E.ac.currentTime,v*rnd(.5,.75),rnd(.85,1.15))},
 _:{SONGS,FX,engine,state:()=>({cur,want,rest,pass,nBar,ctx:E?.ac.state,loops:Object.keys(loops),bufs:E&&1})}};
})();

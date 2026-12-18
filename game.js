
(()=>{'use strict';
const root=document.getElementById('orbital-aviary'),$=id=>root.querySelector('#'+id),canvas=$('oa-canvas'),ctx=canvas.getContext('2d'),W=960,H=540;
const spriteSources=['assets/personagens-1.webp','assets/personagens-2.webp','assets/mascote.webp','assets/personagens-3.webp','assets/personagens-4.webp','assets/personagens-5.webp'];
const atlasImages=spriteSources.map(s=>{const im=new Image();im.src=s;return im;});
const skins=[{n:'Laranjinha',emoji:'🍊',color:'#ff962a',atlas:0,cell:0,req:()=>true,desc:'Inicial'},{n:'Bolotinha',emoji:'🐦',color:'#dbcb66',atlas:0,cell:1,req:()=>true,desc:'Inicial'},{n:'Tucalima',emoji:'🍋',color:'#7ecb4f',atlas:0,cell:2,req:()=>true,desc:'Inicial'},{n:'Galo de Tênis',emoji:'🐓',color:'#bb774c',atlas:0,cell:3,req:p=>p.best>=5,desc:'Recorde 5'},{n:'Pug Pássaro',emoji:'🐶',color:'#5d6570',atlas:1,cell:0,req:p=>p.stars>=8,desc:'8 estrelas'},{n:'Dogossauro',emoji:'🦖',color:'#6c7966',atlas:1,cell:1,req:p=>p.best>=15,desc:'Recorde 15'},{n:'Pintinho Zen',emoji:'🐥',color:'#eed256',atlas:1,cell:2,req:p=>p.best>=30,desc:'Recorde 30'},{n:'Senhor Cachecol',emoji:'🧣',color:'#d7c68d',atlas:2,cell:0,single:true,req:p=>p.total+p.stars*2>=75,desc:'Nível 6'},
 {n:'Polvocão',emoji:'🐙',color:'#d8a577',atlas:3,cell:0,req:()=>true,desc:'Inicial'},
 {n:'Dog Dunk',emoji:'🏀',color:'#f3ab62',atlas:3,cell:1,req:p=>p.total>=7,desc:'7 portais no total'},
 {n:'Cobragato',emoji:'🐍',color:'#8fbd78',atlas:3,cell:2,req:p=>p.best>=12,desc:'Recorde 12'},
 {n:'Coelho Pão',emoji:'🐰',color:'#f4d7ad',atlas:3,cell:3,req:()=>true,desc:'Inicial'},
 {n:'Capivara',emoji:'🦫',color:'#caaa7b',atlas:4,cell:0,req:p=>p.stars>=4,desc:'4 estrelas'},
 {n:'Miau Mini',emoji:'🐱',color:'#fcc086',atlas:4,cell:1,req:p=>p.runs>=3,desc:'3 partidas'},
 {n:'Galinha Banana',emoji:'🍌',color:'#f2db6e',atlas:4,cell:2,req:p=>p.total+p.stars*2>=45,desc:'Nível 4'},
 {n:'Gatão',emoji:'🐈‍⬛',color:'#9ca7bc',atlas:4,cell:3,req:p=>p.total>=30,desc:'30 portais no total'},
 {n:'Gatipez',emoji:'🐟',color:'#a5d3dd',atlas:5,cell:0,req:p=>p.stars>=15,desc:'15 estrelas'},
 {n:'Orelhão',emoji:'😺',color:'#ad92c4',atlas:5,cell:1,req:p=>p.broken>=5,desc:'Quebre 5 portais com Rage'},
 {n:'Frangato',emoji:'🐔',color:'#e9b581',atlas:5,cell:2,req:p=>p.total+p.stars*2>=105,desc:'Nível 8'}];
const maps=[
 {n:'Ilhas Suspensas',emoji:'🌿',sky:['#2c8be0','#b4edfb','#d1fae0'],ground:'#4f927b',fog:'#93d9d3',stone:'#539a66',light:'#b8e68a',dark:'#306948',glow:'#eaff8a',kind:'ruins'},
 {n:'Cânion Dourado',emoji:'🏜️',sky:['#663969','#ffad75','#ffdcb0'],ground:'#bd7457',fog:'#f5b889',stone:'#c9864e',light:'#ffd68f',dark:'#805137',glow:'#fff0a6',kind:'rock'},
 {n:'Cidade Neon',emoji:'🌃',sky:['#160d40','#402d77','#7d7bd9'],ground:'#30345c',fog:'#5d5aaa',stone:'#484a83',light:'#73ebee',dark:'#222a53',glow:'#a6ffef',kind:'neon'},
 {n:'Picos de Gelo',emoji:'❄️',sky:['#32628e','#8acbeb','#ecf9ff'],ground:'#7daaC3',fog:'#b6dbe7',stone:'#80b8d0',light:'#d5fbff',dark:'#5188a9',glow:'#ffffff',kind:'ice'},
 {n:'Órbita Estelar',emoji:'🪐',sky:['#10152e','#392b67','#694e96'],ground:'#3b365a',fog:'#67579b',stone:'#65799f',light:'#e8aedc',dark:'#34385f',glow:'#fff7b0',kind:'space'},
 {n:'Pântano dos Memes',emoji:'🐸',sky:['#455d69','#a4c48d','#d9e4a5'],ground:'#477969',fog:'#91ba83',stone:'#6b8b5d',light:'#ccdf8b',dark:'#365b43',glow:'#e5ffa2',kind:'swamp'},
 {n:'Vulcão de Queijo',emoji:'🧀',sky:['#402237','#b95542','#efb35d'],ground:'#593e49',fog:'#c06a52',stone:'#8e513b',light:'#ffca68',dark:'#563244',glow:'#ffc45e',kind:'lava'}];
// V3.1: strictly shaped local saves, two checked copies, one-time legacy migration.
const settingsDefaults={difficulty:'classic',quality:'auto',sound:true,volume:60,musicVolume:35,track:"auto",particles:true,guide:true,tracking:true,animation:2,resolution:'auto',customWidth:960,windowWidth:'auto',fpsLimit:'auto',showFPS:false,wasd:true,touchPad:false};
const freshProfile=()=>({best:0,classicBest:0,turboBest:0,stars:0,runs:0,total:0,visited:[],ach:[],skin:0,map:-1,tokens:0,tokensEarned:0,inventory:{rage:0,speed:0,mini:0},broken:0,purchases:0,powersUsed:0,assistedBest:0,lastRewardLevel:1,rewardDebt:0,spent:0});
const scope=(typeof location==='undefined'?'/':location.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/'));
const saveKey='orbital-animals-save-v3.1:'+scope,backupKey=saveKey+':backup',settingsKey='orbital-animals-settings-v3.1:'+scope;
const legacyKey='bichos-orbita-v1',legacySettingsKey='orbital-animals-settings-v2';
const isRecord=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const int=(v,max=1000000000)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
const prices={rage:30,speed:18,mini:45};
const statFields=['best','classicBest','turboBest','stars','runs','total','tokens','tokensEarned','broken','purchases','powersUsed','assistedBest','lastRewardLevel','rewardDebt','spent'];
const getLevel=p=>1+Math.floor((p.total+p.stars*2)/15);
function cleanProfile(raw,legacy=false){
 if(!isRecord(raw))return null;
 const p=freshProfile();
 for(const k of statFields){
  if(legacy&&!own(raw,k))continue;
  if(!int(raw[k],k==='tokens'||k==='tokensEarned'||k==='spent'||k==='rewardDebt'?10000000000:1000000000))return null;
  p[k]=raw[k];
 }
 if(legacy&&!own(raw,'classicBest'))p.classicBest=p.best;
 if(legacy)p.best=Math.max(p.best,p.classicBest,p.turboBest);
 if(p.best!==Math.max(p.classicBest,p.turboBest)||p.best>p.total||p.assistedBest>p.total)return null;
 if(own(raw,'inventory')&&!isRecord(raw.inventory))return null;
 if(!legacy&&!isRecord(raw.inventory))return null;
 for(const k of Object.keys(prices)){
  const v=raw.inventory?.[k];
  if(legacy&&v===undefined)continue;
  if(!int(v,99))return null;p.inventory[k]=v;
 }
 const lv=getLevel(p),base=p.total*2+p.stars*3;
 if(legacy&&!own(raw,'tokens')){p.tokens=p.tokensEarned=base;p.lastRewardLevel=lv;}
 if(p.lastRewardLevel<1||p.lastRewardLevel>lv)return null;
 const expected=base+(p.lastRewardLevel-1)*5;
 if(legacy){p.rewardDebt=expected-p.tokensEarned;p.spent=p.tokensEarned-p.tokens;}
 if(!int(p.rewardDebt,10000000000)||p.rewardDebt%5!==0||p.rewardDebt>(p.lastRewardLevel-1)*5||p.tokensEarned!==expected-p.rewardDebt)return null;
 if(p.tokens>p.tokensEarned||p.spent!==p.tokensEarned-p.tokens||p.spent<0)return null;
 const stock=Object.values(p.inventory).reduce((a,b)=>a+b,0);
 const stockCost=Object.keys(prices).reduce((a,k)=>a+prices[k]*p.inventory[k],0);
 if(p.purchases!==p.powersUsed+stock||p.broken>p.powersUsed*5||p.spent<stockCost+18*p.powersUsed||p.spent>stockCost+45*p.powersUsed)return null;
 p.visited=Array.isArray(raw.visited)?[...new Set(raw.visited.slice(0,64).filter(i=>int(i,maps.length-1)))]:[];
 p.ach=Array.isArray(raw.ach)?[...new Set(raw.ach.slice(0,64).filter(x=>typeof x==='string'&&x.length<=32))]:[];
 p.skin=int(raw.skin,skins.length-1)&&skins[raw.skin].req(p)?raw.skin:0;
 p.map=Number.isInteger(raw.map)&&raw.map>=-1&&raw.map<maps.length?raw.map:-1;
 return p;
}
// FNV-1a checksum: detects accidental/simple edits, NOT cryptographic authentication.
function checksum(str){let h=2166136261;for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619);return (h>>>0).toString(16).padStart(8,'0');}
function decodeSave(raw){
 if(typeof raw!=='string'||raw.length>32768)return null;
 try{const e=JSON.parse(raw);if(!isRecord(e)||e.version!==1||!int(e.rev,Number.MAX_SAFE_INTEGER-1)||e.rev<1||typeof e.data!=='string'||e.sum!==checksum(e.rev+'|'+e.data))return null;
 const profile=cleanProfile(JSON.parse(e.data));return profile?{rev:e.rev,data:e.data,profile}:null;}catch(e){return null;}
}
let profile=freshProfile(),settings={...settingsDefaults},revision=0,expectedRaw=[null,null],lastPayload=null,saveBlocked=false,resetAllowed=false,saveNotice='',writerPending=typeof navigator!=='undefined'&&typeof navigator.locks?.request==='function';
function readRaw(){return [localStorage.getItem(saveKey)??null,localStorage.getItem(backupKey)??null];}
function equalRaw(a,b){return a[0]===b[0]&&a[1]===b[1];}
try{
 expectedRaw=readRaw();
 const entries=expectedRaw.map(decodeSave),valid=entries.filter(Boolean).sort((a,b)=>b.rev-a.rev);
 if(valid.length&&!(valid.length===2&&valid[0].rev===valid[1].rev&&valid[0].data!==valid[1].data)){
  profile=valid[0].profile;revision=valid[0].rev;lastPayload=valid[0].data;
  if(valid.length!==2||entries[0].rev!==entries[1].rev)saveNotice='Uma cópia do progresso foi recuperada. O jogo verificou o save disponível.';
 }else if(expectedRaw.some(v=>v!==null)){saveBlocked=true;resetAllowed=true;saveNotice='Progresso local inválido ou inconsistente. O original foi preservado. Treino disponível; reinicie o progresso somente se desejar.';}
 else{
  const old=localStorage.getItem(legacyKey);
  if(old!=null){
   let migrated=null;try{if(old.length<=32768)migrated=cleanProfile(JSON.parse(old),true);}catch(e){}
   if(migrated){profile=migrated;saveNotice='Progresso anterior importado. Os registros antigos não têm autenticação.';}
   else{saveBlocked=true;resetAllowed=true;saveNotice='Save antigo inconsistente. Nenhum dado foi apagado; o treino continua disponível.';}
  }
 }
}catch(e){saveBlocked=true;saveNotice='Armazenamento local indisponível. Você pode jogar no treino sem salvar.';}
try{
 const raw=localStorage.getItem(settingsKey)??localStorage.getItem(legacySettingsKey);
 const cfg=raw&&raw.length<=8192?JSON.parse(raw):null;
 if(isRecord(cfg))for(const k of Object.keys(settingsDefaults))if(own(cfg,k))settings[k]=cfg[k];
}catch(e){}
function normalizeSettings(){
 for(const [k,values] of Object.entries({difficulty:['practice','classic','turbo'],quality:['auto','low','medium','high'],resolution:['auto','640','960','1280','1600','1920','custom'],windowWidth:['auto','640','800','960','1280','1440'],fpsLimit:['auto','30','60','120']}))if(!values.includes(settings[k]))settings[k]=settingsDefaults[k];
 settings.animation=[0,1,2,3].includes(settings.animation)?settings.animation:2;
 settings.customWidth=Number.isFinite(settings.customWidth)?Math.max(480,Math.min(1920,Math.round(settings.customWidth/16)*16)):960;
 if(!['auto','random','off','0','1','2','3','4'].includes(settings.track))settings.track='auto';
 settings.musicVolume=Number.isFinite(settings.musicVolume)?Math.min(100,Math.max(0,settings.musicVolume)):35;
 settings.volume=Number.isFinite(settings.volume)?Math.max(0,Math.min(100,settings.volume)):70;
 for(const k of ['sound','particles','guide','tracking','showFPS','wasd','touchPad'])if(typeof settings[k]!=='boolean')settings[k]=settingsDefaults[k];
}
normalizeSettings();
const modes={practice:{name:'TREINO',speed:5.25,max:7.0,acc:.075,extraGap:.9,spacing:15.0,gravity:8.5,flap:4.0},classic:{name:'CLÁSSICO',speed:6.4,max:10.6,acc:.15,extraGap:0,spacing:13.5,gravity:9.45,flap:4.35},turbo:{name:'TURBO',speed:8,max:12.2,acc:.19,extraGap:-.25,spacing:13.2,gravity:9.45,flap:4.35}};
let runMode=settings.difficulty,quality='medium',renderInterval=1000/60,accumulator=0,lastDraw=0,mapFlash=0;
const powers={rage:{name:'Rage',icon:'🔥',price:30,duration:3,desc:'Fúria vermelha: atravessa e destrói até 5 portais em 3 s, sem colisão.'},speed:{name:'Velocidade',icon:'⚡',price:18,duration:4,desc:'Acelera o voo em 35% por 4 s. Ainda precisa desviar!'},mini:{name:'Hitbox',icon:'◉',price:45,duration:5,desc:'Reduz a área de colisão e o tamanho do bicho por 5 s.'}};
 let activePower=null,runAssisted=false,playerX=0,sideV=0,heldKeys=new Set(),fpsStart=0,fpsFrames=0;
 const ranked=()=>runMode!=='practice'&&!saveBlocked&&!writerPending;
const xp=()=>profile.total+profile.stars*2;
const level=()=>getLevel(profile);
function saveSettings(){try{localStorage.setItem(settingsKey,JSON.stringify(settings))}catch(e){}}
const achievements=[{id:'first',icon:'🪽',n:'Saiu do ninho',desc:'Complete sua primeira partida',ok:p=>p.runs>=1},{id:'five',icon:'🥉',n:'Piloto iniciante',desc:'Passe 5 portais numa partida',ok:p=>p.best>=5},{id:'ten',icon:'🥈',n:'Domador do céu',desc:'Passe 10 portais numa partida',ok:p=>p.best>=10},{id:'fifteen',icon:'🦖',n:'O rei dos céus',desc:'Passe 15 portais numa partida',ok:p=>p.best>=15},{id:'twenty',icon:'🏅',n:'Voo lendário',desc:'Passe 20 portais numa partida',ok:p=>p.best>=20},{id:'thirty',icon:'🏆',n:'Ascensão zen',desc:'Passe 30 portais numa partida',ok:p=>p.best>=30},{id:'star',icon:'⭐',n:'Brilho inicial',desc:'Colete sua primeira estrela',ok:p=>p.stars>=1},{id:'star8',icon:'✨',n:'Colecionador',desc:'Colete 8 estrelas no total',ok:p=>p.stars>=8},{id:'star30',icon:'🌟',n:'Constelação',desc:'Colete 30 estrelas no total',ok:p=>p.stars>=30},{id:'maps',icon:'🗺️',n:'Explorador',desc:'Visite os 5 mapas',ok:p=>p.visited.length>=5},{id:'tenruns',icon:'🔄',n:'Persistente',desc:'Complete 10 partidas',ok:p=>p.runs>=10},{id:'total50',icon:'🚀',n:'Correio intergaláctico',desc:'Passe 50 portais no total',ok:p=>p.total>=50},
{id:'allmaps',icon:'🌍',n:'Turista interplanetário',desc:'Visite os 7 mapas',ok:p=>p.visited.length>=maps.length},
{id:'turbo10',icon:'⚡',n:'Modo foguete',desc:'Passe 10 portais no Turbo',ok:p=>p.turboBest>=10},
{id:'level5',icon:'🎉',n:'Bicho graduado',desc:'Alcance o nível 5',ok:()=>level()>=5},
{id:'total100',icon:'👑',n:'Mestre da órbita',desc:'Passe 100 portais no total',ok:p=>p.total>=100},
 {id:'token100',icon:'✦',n:'Magnata dos bichos',desc:'Ganhe 100 tokens no total',ok:p=>p.tokensEarned>=100},
 {id:'shop',icon:'🛒',n:'Primeira comprinha',desc:'Compre um poder',ok:p=>p.purchases>=1},
 {id:'rage5',icon:'🔥',n:'Demolidor orbital',desc:'Destrua 5 portais com Rage',ok:p=>p.broken>=5},
 {id:'powers10',icon:'⚡',n:'Energia caótica',desc:'Use 10 poderes',ok:p=>p.powersUsed>=10},
 {id:'level10',icon:'🌟',n:'Veterano estelar',desc:'Alcance nível 10',ok:()=>level()>=10},
 {id:'collection',icon:'🐾',n:'Zoológico completo',desc:'Desbloqueie as 19 skins',ok:p=>skins.every(s=>s.req(p))}];
// Recalculate achievements from validated stats; never trust unlocked IDs from a save.
profile.ach=achievements.filter(a=>a.ok(profile)).map(a=>a.id);
function showSaveNotice(){const b=$('oa-save-banner');b.hidden=!saveNotice&&!writerPending;$('oa-save-message').textContent=writerPending?'Verificando o progresso local…':saveNotice;$('oa-save-reset').hidden=!resetAllowed||writerPending;}
function blockSave(message){
 saveBlocked=true;resetAllowed=false;saveNotice=message;showSaveNotice();
 if(status==='playing'&&runMode!=='practice')pause();
}
function canWrite(){
 if(saveBlocked||writerPending)return false;
 try{if(equalRaw(readRaw(),expectedRaw))return true;blockSave('O progresso mudou em outra aba ou fora do jogo. Salvamento interrompido; recarregue a página para continuar.');}
 catch(e){blockSave('Não foi possível acessar o save. Recarregue a página para tentar novamente.');}
 return false;
}
function save(){
 if(!canWrite())return false;
 if(!cleanProfile(profile)){blockSave('Progresso inconsistente. O último save válido foi preservado; recarregue a página.');return false;}
 const data=JSON.stringify(profile);
 if(data===lastPayload&&expectedRaw[0]===expectedRaw[1]&&expectedRaw[0]!==null)return true;
 const next=revision+1,raw=JSON.stringify({version:1,rev:next,data,sum:checksum(next+'|'+data)});
 try{
  localStorage.setItem(saveKey,raw);localStorage.setItem(backupKey,raw);
  expectedRaw=[raw,raw];lastPayload=data;revision=next;return true;
 }catch(e){blockSave('Falha ao gravar o progresso. Uma cópia válida pode estar disponível; recarregue antes de continuar.');return false;}
}

let status='menu',score=0,runStars=0,curMap=profile.map<0?0:profile.map,mapStart=curMap,time=0,y=3.45,v=0,gates=[],parts=[],road=0,last=0,clock=0,toastUntil=0,sound=settings.sound,audio=null,bank=0,lastFlap=0,recentSkinCount=skins.filter(s=>s.req(profile)).length;
let idSeq=0,visitedInRun=new Set();const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function shade(hex,f){let v=parseInt(hex.slice(1),16);return '#'+[16,8,0].map(k=>clamp(Math.round(((v>>k)&255)*f),0,255).toString(16).padStart(2,'0')).join('')}
// Música local. Um único canal evita sobreposição ao reiniciar rapidamente.
const licensed=root.dataset.pack==='km';
const titles=licensed?['Monkeys Spinning Monkeys','Pixel Peeker Polka - slower','Pixel Peeker Polka - faster','Space 1990','Space 1990-B']:['PatPat em Órbita','Salto Solar','Turbo de Queijo','Maré de Saturno','Luar de Neon'];
const music=typeof window.Audio==='function'?new window.Audio():null;
let unlocked=false,selected=-1,scene='',mix=0,failed=false;
if(music){
 music.loop=true;music.preload='none';
 music.addEventListener('error',()=>{failed=true;musicLabel()});
}
function musicLabel(){
 $('oa-now').textContent=failed?'Falha no áudio local':settings.track==='off'?'Música desligada':titles[selected]||'Toque para ouvir';
 $('oa-radio').textContent=settings.track==='off'?'♫ Ativar música':unlocked?'♫ '+$('oa-now').textContent+'  ·  Pausar':'♫ Ouvir trilha';
}
function playMusic(){
 if(!music||!unlocked||document.hidden||settings.track==='off'||!settings.musicVolume){music?.pause();return}
 if(music.paused)music.play().catch(e=>{if(e.name==='NotAllowedError'){unlocked=false;musicLabel()}});
}
function soundtrack(){
 const key=settings.track+'-'+(status==='menu'?'menu':curMap+'-'+runMode);
 if(scene!==key){
  scene=key;
  const t=settings.track;
  let n=t==='auto'?(status==='menu'?0:runMode==='turbo'?2:[1,2,4,4,3,1,2][curMap]):t==='random'?(selected+1+Math.floor(Math.random()*(selected<0?5:4)))%5:t==='off'?-1:Number(t);
  if(n!==selected){
   selected=n;failed=false;mix=0;
   if(music){music.pause();music.volume=0;if(n>=0)music.src='assets/music/'+(licensed?'km':'oa')+n+'.mp3'}
  }
 }
 musicLabel();playMusic();
}
function fade(dt){
 if(!music||music.paused)return;
 const target=settings.musicVolume/100*((status==='paused'||$('oa-settings').open) ? .42 : status==='over' ? .56 : 1);
 mix+=Math.min(1,dt*6)*(target-mix);
 if(Math.abs(music.volume-mix)>.001)music.volume=mix;
}
function unlock(e){if(e.target===$('oa-radio'))return;if(!unlocked){unlocked=true;soundtrack()}}
document.addEventListener('pointerdown',unlock);
document.addEventListener('keydown',unlock);
document.addEventListener('visibilitychange',playMusic);
$('oa-radio').addEventListener('click',()=>{const enable=!unlocked||settings.track==='off';unlocked=true;settings.track=enable?(settings.track==='off'?'auto':settings.track):'off';if(enable&&settings.musicVolume===0)settings.musicVolume=35;applySettings()});
$('oa-track').addEventListener('change',e=>{settings.track=e.target.value;applySettings()});
$('oa-mv').addEventListener('input',e=>{settings.musicVolume=Number(e.target.value);$('oa-mv-label').textContent=settings.musicVolume+'%';playMusic();saveSettings()});
$('oa-kcredits').hidden=!licensed;
titles.forEach((name,i)=>$('oa-track-'+i).textContent=name);
function beep(freq,d=.09,type='sine',gain=.07){
 if(!sound||settings.volume<=0||document.hidden)return;
 try{
  audio=audio||new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume();
  const phrases={425:[330],630:[392,523,784],780:[660,880],1120:[987,1318,1661],740:[660,831,988],270:[392,311,247],155:[330,247,165],900:[523,659,784,1046],1050:[587,740,880,1175],890:[294,440,587,880],170:[150,85]};
  const notes=phrases[freq]||[freq];
  notes.forEach((hz,i)=>{
   const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*(freq===155?.10:freq===780?.038:.063);
   o.type=type==='sawtooth'||freq===170?'triangle':i%2?'sine':type;
   o.frequency.setValueAtTime(hz,t);
   o.frequency.exponentialRampToValueAtTime(hz*(freq===425?1.82:freq===155||freq===170?.47:freq===740?1.1:1.006),t+d);
   g.gain.setValueAtTime(.0001,t);
   g.gain.linearRampToValueAtTime(gain*settings.volume/100,t+.008);
   g.gain.exponentialRampToValueAtTime(.0001,t+d+.055);
   o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+d+.06);
  });
 }catch{}
}
async function fullscreen(){
 if(status==='playing')pause();
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(root.requestFullscreen)await root.requestFullscreen();
  else throw Error();
 }catch{notify('Tela cheia indisponível. Tente F11.')}
}
$('oa-full').addEventListener('click',fullscreen);
document.addEventListener('fullscreenchange',()=>{
 $('oa-full').textContent=document.fullscreenElement?'↙':'⛶';
 $('oa-full').setAttribute('aria-label',document.fullscreenElement?'Sair da tela cheia':'Tela cheia');
 if(status==='playing')pause();
});
function notify(t){$('oa-toast').textContent=t;$('oa-toast').classList.add('show');toastUntil=performance.now()+2700;}
function earn(n){profile.tokens+=n;profile.tokensEarned+=n;}
 function checkAchievements(){let newOne=[];if(!saveBlocked&&level()>profile.lastRewardLevel){let count=level()-Math.max(1,profile.lastRewardLevel);profile.lastRewardLevel=level();earn(count*5);notify('⬆ Nível '+level()+'! +'+(count*5)+' tokens');}for(const a of achievements)if(a.ok(profile)&&!profile.ach.includes(a.id)){profile.ach.push(a.id);newOne.push(a.n)}let n=skins.filter(s=>s.req(profile)).length;if(n>recentSkinCount){recentSkinCount=n;notify('🔓 Skin desbloqueada!');beep(1050,.18,'triangle')}else if(newOne.length){notify('🏆 '+newOne.join(' · '));beep(900,.17,'triangle')}const saved=save();refreshMeta();return saved;}
function drawSkin(c,s,x,y,w,h){const im=atlasImages[s.atlas];if(im&&im.complete&&im.naturalWidth){const sw=im.naturalWidth/(s.single?1:2),sh=im.naturalHeight/(s.single?1:2),sx=s.single?0:(s.cell%2)*sw,sy=s.single?0:Math.floor(s.cell/2)*sh;const scale=Math.min(w/sw,h/sh);c.drawImage(im,sx,sy,sw,sh,x+(w-sw*scale)/2,y+(h-sh*scale)/2,sw*scale,sh*scale);return}c.save();c.font=Math.floor(Math.min(w,h)*.63)+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(s.emoji,x+w/2,y+h/2);c.restore();}
function updateAvatar(){let c=$('oa-avatar').getContext('2d');c.clearRect(0,0,144,144);drawSkin(c,skins[profile.skin],0,0,144,144);}
function refreshHud(){
 $('oa-score').textContent=score;
 $('oa-record-label').textContent=runAssisted?'Com poderes':'Recorde';$('oa-hud-tokens').textContent=profile.tokens;
 $('oa-record').textContent=runMode==='practice'?'—':runAssisted?profile.assistedBest:runMode==='turbo'?profile.turboBest:profile.classicBest;
 $('oa-stars-label').textContent=runMode==='practice'?'Estrelas (treino)':'Estrelas';
 $('oa-stars').textContent=runMode==='practice'?runStars:profile.stars;
 $('oa-biome').textContent=maps[curMap].n;
 $('oa-progress').value=score%6;
 $('oa-zone-value').textContent=' PORTAL '+(score%6+1)+' / 6';
 $('oa-mode-label').textContent=status==='menu'?modes[saveBlocked?'practice':settings.difficulty].name:modes[runMode].name+(runMode==='practice'?' · SEM PROGRESSO':runAssisted?' · COM PODERES':'');
 const count=skins.filter(s=>s.req(profile)).length;
 $('oa-menu-best').textContent=profile.best;
 $('oa-menu-stars').textContent=profile.stars;
 $('oa-menu-tokens').textContent=profile.tokens;$('oa-shop-tokens').textContent='✦ '+profile.tokens;$('oa-assisted-best').textContent=profile.assistedBest;updatePowerUI();
 $('oa-menu-skins').textContent=count+'/'+skins.length;
 $('oa-level-label').textContent='Nível '+level();
 $('oa-level-fill').style.width=(xp()%15/15*100)+'%';
 $('oa-level-detail').textContent=(xp()%15)+'/15 XP';
 $('oa-skin-count').textContent=count+'/'+skins.length;
 $('oa-ach-count').textContent=profile.ach.length+'/'+achievements.length;
 $('oa-ach-detail').textContent=profile.ach.length+' de '+achievements.length+' desbloqueados';
}
function refreshMeta(){refreshHud();if(root.dataset.screen==='game')return;renderSkins();renderAchievements();renderMaps();renderShop();}
function renderSkins(){const holder=$('oa-skins');holder.replaceChildren();skins.forEach((s,i)=>{let b=document.createElement('button');let unlocked=s.req(profile);b.className='oa-skin'+(i===profile.skin?' current':'')+(!unlocked?' locked':'');b.type='button';b.setAttribute('aria-label',s.n+' — '+(unlocked?'disponível':s.desc));b.setAttribute('aria-pressed',String(i===profile.skin));const c=document.createElement('canvas');c.width=110;c.height=100;let title=document.createElement('strong');title.textContent=s.n;let sm=document.createElement('small');sm.textContent=i===profile.skin?'EM USO':unlocked?'EQUIPAR':'🔒 '+s.desc;b.append(c,title,sm);holder.append(b);drawSkin(c.getContext('2d'),s,0,0,110,100);b.addEventListener('click',()=>{if(status==='playing')pause();if(!unlocked){$('oa-skin-detail').textContent=s.n+' · desbloqueie: '+s.desc;return}if(!canWrite())return;profile.skin=i;save();$('oa-skin-detail').textContent=s.n+' · selecionado';renderSkins();updateAvatar();});});}
function renderAchievements(){const holder=$('oa-achievements');holder.replaceChildren();for(const a of achievements){let d=document.createElement('div');d.className='oa-ach'+(profile.ach.includes(a.id)?' complete':'');let i=document.createElement('i');i.textContent=a.icon;let t=document.createElement('div'),b=document.createElement('b'),s=document.createElement('small');b.textContent=a.n+(profile.ach.includes(a.id)?' ✓':'');s.textContent=a.desc;t.append(b,s);d.append(i,t);holder.append(d)}}
function renderMaps(){const holder=$('oa-maps');holder.replaceChildren();maps.forEach((m,i)=>{let b=document.createElement('button');b.className='oa-map'+(profile.map===i?' selected':'');b.style.background='linear-gradient(145deg,'+m.sky[0]+','+m.dark+')';let e=document.createElement('em');e.textContent=m.emoji;let s=document.createElement('span');s.textContent=m.n;b.append(e,s);b.addEventListener('click',()=>{if(!canWrite())return;profile.map=i;save();renderMaps();if(status==='menu'){curMap=i;preview();refreshMeta();}else notify('Mapa inicial definido para a próxima partida.');});holder.append(b)});$('oa-random-map').style.borderColor=profile.map===-1?'var(--lime)':'var(--line)';}
function selectTab(tab){if(status==='playing')pause();root.querySelectorAll('.oa-tab').forEach(x=>{x.classList.toggle('active',x.dataset.tab===tab);x.setAttribute('aria-selected',String(x.dataset.tab===tab))});['skins','achievements','maps','shop'].forEach(x=>$('oa-'+x+'-panel').hidden=x!==tab);}
 root.querySelectorAll('.oa-tab').forEach(b=>b.addEventListener('click',()=>selectTab(b.dataset.tab)));
 function renderShop(){const holder=$('oa-shop-items');holder.replaceChildren();for(const [key,p] of Object.entries(powers)){const card=document.createElement('div');card.className='oa-shop-card '+key;const icon=document.createElement('div');icon.className='oa-shop-icon';icon.textContent=p.icon;const name=document.createElement('h3');name.textContent=p.name;const desc=document.createElement('p');desc.textContent=p.desc;const stock=document.createElement('small');stock.textContent='Estoque: '+profile.inventory[key];const buy=document.createElement('button');buy.className='primary';buy.textContent='✦ '+p.price+' · Comprar';buy.disabled=writerPending||saveBlocked||profile.tokens<p.price||profile.inventory[key]>=99;buy.addEventListener('click',()=>buyPower(key));card.append(icon,name,desc,stock,buy);holder.append(card);}}
 function buyPower(key){const p=own(powers,key)?powers[key]:null;if(!p||!canWrite()||profile.tokens<p.price||profile.inventory[key]>=99)return false;profile.tokens-=p.price;profile.spent+=p.price;profile.inventory[key]++;profile.purchases++;const saved=checkAchievements();$('oa-shop-message').textContent=saved?p.name+' comprado! Use durante a partida.':'Não foi possível confirmar a compra. Recarregue para verificar seu estoque.';return saved;}
 function ensureGates(count=5){const mode=modes[runMode];while(gates.filter(g=>!g.passed&&!g.broken).length<count){let zz=gates.length?gates[gates.length-1].z+Math.max(10.5,mode.spacing-idSeq*.045):16;gates.push(gate(zz,idSeq++));}}
 function activatePower(key){const p=own(powers,key)?powers[key]:null;if(!p||status!=='playing'||!ranked()||!canWrite()||activePower||profile.inventory[key]<=0||$('oa-settings').open)return false;profile.inventory[key]--;profile.powersUsed++;runAssisted=true;activePower={key,remaining:p.duration,broken:0,dash:0};if(key==='rage'){ensureGates(5);const next=gates.filter(g=>!g.passed&&!g.broken).slice(0,5);activePower.dash=Math.max(modes[runMode].speed,(next[4].z+next[4].thick+.8)/2.78);}
 beep(890,.17,'triangle');const saved=checkAchievements();updatePowerUI();return saved;}
 function updatePowerUI(){for(const [k,p] of Object.entries(powers)){const b=$('oa-use-'+k);const text=p.icon+' '+p.name+' · '+profile.inventory[k]+' ['+({rage:1,speed:2,mini:3}[k])+']';if(b.textContent!==text)b.textContent=text;const disabled=status!=='playing'||!ranked()||!!activePower||profile.inventory[k]<1;if(b.disabled!==disabled)b.disabled=disabled;}const label=$('oa-power-status');label.hidden=!activePower;if(activePower){const text=powers[activePower.key].icon+' '+powers[activePower.key].name+' · '+Math.max(0,activePower.remaining).toFixed(1)+'s'+(activePower.key==='rage'?' · '+activePower.broken+'/5':'');if(label.textContent!==text)label.textContent=text;}}
 for(const k of Object.keys(powers))$('oa-use-'+k).addEventListener('click',()=>activatePower(k));
$('oa-random-map').addEventListener('click',()=>{if(!canWrite())return;profile.map=-1;save();renderMaps();if(status==='menu'){curMap=Math.floor(Math.random()*maps.length);preview();refreshMeta()}else notify('O mapa inicial será aleatório.');});
function setScreen(next){
 root.dataset.screen=next;if(next==='game')window.scrollTo?.(0,0);
 $('oa-main-menu').hidden=next!=='menu';
 $('oa-game-view').hidden=next==='menu';
 if(next==='menu')resetMascot();else{endDrag();mascotHover=false;clearMascotReaction();}
}
function resolvedQuality(){if(settings.quality!=='auto')return settings.quality;
 const small=typeof matchMedia==='function'&&matchMedia('(max-width: 560px)').matches;
 const cores=typeof navigator!=='undefined'?(navigator.hardwareConcurrency||8):8;
 return cores<=4||small?'low':'medium';
}
function applyQuality(){
 quality=resolvedQuality();
 const width=settings.resolution==='auto'?(quality==='low'?640:quality==='high'?1280:960):settings.resolution==='custom'?settings.customWidth:Number(settings.resolution);
 if(canvas.width!==width||canvas.height!==Math.round(width*9/16)){canvas.width=width;canvas.height=Math.round(width*9/16);}
 renderInterval=1000/(settings.fpsLimit==='auto'?(quality==='low'?30:60):Number(settings.fpsLimit));
 root.dataset.quality=quality;
 if(root.dataset.screen==='game')render();
}
function applySettings(){
 normalizeSettings();sound=settings.sound;
 $('oa-sound').textContent=sound?'🔊 FX':'🔇 FX';
 $('oa-sound').setAttribute('aria-label',sound?'Desativar efeitos':'Ativar efeitos');
 $('oa-difficulty').value=settings.difficulty;
 $('oa-quality').value=settings.quality;
 $('oa-mv').value=settings.musicVolume;$('oa-mv-label').textContent=settings.musicVolume+'%';$('oa-track').value=settings.track;soundtrack();
 $('oa-setting-sound').checked=settings.sound;
 $('oa-volume').value=settings.volume;
 $('oa-volume-label').textContent=settings.volume+'%';
 $('oa-particles').checked=settings.particles;
 $('oa-guide').checked=settings.guide;
 $('oa-tracking').checked=settings.tracking;
 $('oa-animation').value=String(settings.animation);$('oa-resolution').value=settings.resolution;$('oa-custom-width').value=settings.customWidth;$('oa-custom-row').hidden=settings.resolution!=='custom';$('oa-window').value=settings.windowWidth;$('oa-fps-limit').value=settings.fpsLimit;$('oa-show-fps').checked=settings.showFPS;$('oa-wasd').checked=settings.wasd;$('oa-touch-pad').checked=settings.touchPad;
 $('oa-pad').hidden=!settings.touchPad;$('oa-fps').hidden=!settings.showFPS;root.style.setProperty('--window-width',settings.windowWidth==='auto'?'1100px':settings.windowWidth+'px');root.dataset.animation=String(settings.animation);if(!settings.wasd)heldKeys.clear();
 root.dataset.motion=settings.tracking&&settings.animation>0?'on':'off';
 if(!settings.tracking)resetMascot();
 applyQuality();
 if(status==='menu')runMode=saveBlocked?'practice':settings.difficulty;
 refreshHud();saveSettings();
}
function openSettings(){
 if(status==='playing')pause();
 applySettings();
 if(!$('oa-settings').open)$('oa-settings').showModal();
}
function closeSettings(){if($('oa-settings').open)$('oa-settings').close();}
$('oa-menu-settings').addEventListener('click',openSettings);
$('oa-game-settings').addEventListener('click',openSettings);
$('oa-settings-close').addEventListener('click',closeSettings);
$('oa-settings-done').addEventListener('click',closeSettings);
$('oa-settings-defaults').addEventListener('click',()=>{settings={...settingsDefaults};applySettings();});
$('oa-difficulty').addEventListener('change',e=>{settings.difficulty=e.target.value;applySettings()});
$('oa-quality').addEventListener('change',e=>{settings.quality=e.target.value;applySettings()});
for(const [id,key] of [['oa-setting-sound','sound'],['oa-particles','particles'],['oa-guide','guide'],['oa-tracking','tracking'],['oa-show-fps','showFPS'],['oa-wasd','wasd'],['oa-touch-pad','touchPad']]){
 $(id).addEventListener('change',e=>{settings[key]=e.target.checked;applySettings();if(key==='sound'&&settings.sound)beep(550,.12,'triangle')});
}
$('oa-volume').addEventListener('input',e=>{settings.volume=Number(e.target.value);applySettings()});
$('oa-sound').addEventListener('click',()=>{settings.sound=!settings.sound;applySettings();if(sound)beep(550,.12,'triangle')});
for(const [id,key] of [['oa-resolution','resolution'],['oa-window','windowWidth'],['oa-fps-limit','fpsLimit'],['oa-animation','animation']])$(id).addEventListener('change',e=>{settings[key]=key==='animation'?Number(e.target.value):e.target.value;applySettings()});
 $('oa-custom-width').addEventListener('change',e=>{settings.customWidth=Math.max(480,Math.min(1920,Math.round((Number(e.target.value)||960)/16)*16));applySettings()});
 let drag=null,mascotHover=false,mascotX=0,mascotY=0,dizzyUntil=0,patUntil=0;
 const mascot=$('oa-mascot-track');
 function moveMascot(x,y,tilt=0){mascotX=x;mascotY=y;mascot.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+tilt+'deg)';}
 function resetMascot(){if(!drag)moveMascot(0,0);}
 const mascotHint='Me arrasta! · Passe o mouse + P (carinho)';
 function clearMascotReaction(){dizzyUntil=patUntil=0;$('oa-dizzy').hidden=true;$('oa-pat-hearts').hidden=true;mascot.classList.remove('dizzy');mascot.classList.remove('patted');$('oa-mascot-note').textContent=mascotHint;}
 function mascotReact(){const now=performance.now();if(now<dizzyUntil)return;clearMascotReaction();dizzyUntil=now+1700;$('oa-dizzy').hidden=false;$('oa-mascot-note').textContent='EITA! 🐤';mascot.classList.add('dizzy');beep(270,.1,'triangle');}
 function mascotPat(){const now=performance.now();if(patUntil>now)return;clearMascotReaction();patUntil=now+1300;$('oa-pat-hearts').hidden=false;$('oa-mascot-note').textContent='PatPat! 💛';mascot.classList.add('patted');beep(740,.12,'sine',.045);}
 function endDrag(e){if(!drag||e&&e.pointerId!==undefined&&e.pointerId!==drag.id)return;const id=drag.id;drag=null;mascot.classList.remove('dragging');if(mascot.hasPointerCapture?.(id))mascot.releasePointerCapture(id);resetMascot();}
 mascot.addEventListener('pointerenter',()=>mascotHover=true);mascot.addEventListener('pointerleave',()=>mascotHover=false);
 mascot.addEventListener('pointerdown',e=>{if(root.dataset.screen!=='menu'||drag||e.button>0)return;e.preventDefault();const a=$('oa-mascot-area').getBoundingClientRect(),r=mascot.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:mascotX,sy:mascotY,minX:a.left-r.left+mascotX,maxX:a.right-r.right+mascotX,minY:a.top-r.top+mascotY,maxY:a.bottom-r.bottom+mascotY};mascot.classList.add('dragging');mascot.setPointerCapture?.(e.pointerId);});
 mascot.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=drag.sx+e.clientX-drag.x,dy=drag.sy+e.clientY-drag.y;const x=clamp(dx,Math.min(drag.minX,0),Math.max(drag.maxX,0)),yy=clamp(dy,Math.min(drag.minY,0),Math.max(drag.maxY,0));moveMascot(x,yy,settings.animation?clamp((dx-drag.sx)*.05,-15,15):0);if(Math.abs(x-dx)>8||Math.abs(yy-dy)>8)mascotReact();});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])mascot.addEventListener(ev,endDrag);
 window.addEventListener?.('storage',e=>{if(e.key===saveKey||e.key===backupKey||e.key===null){if(!saveBlocked)canWrite();}});
 $('oa-save-reset').addEventListener('click',()=>{
 if(writerPending||!resetAllowed||!window.confirm('Iniciar um progresso novo? Os dados inconsistentes não serão recuperados.'))return;
 try{if(!equalRaw(readRaw(),expectedRaw)){blockSave('O save mudou. Recarregue antes de tentar novamente.');return;}}catch(e){return;}
 profile=freshProfile();revision=0;lastPayload=null;saveBlocked=false;resetAllowed=false;saveNotice='';
 if(save()){showSaveNotice();home();}
 });
 window.addEventListener?.('blur',()=>{endDrag();heldKeys.clear();mascotHover=false;});
function trackMascot(e){
 if(drag||!settings.animation||!settings.tracking||root.dataset.screen!=='menu'||e.pointerType==='touch'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 const r=$('oa-main-menu').getBoundingClientRect(),x=clamp((e.clientX-r.left-r.width/2)/(r.width/2),-1,1),yy=clamp((e.clientY-r.top-r.height/2)/(r.height/2),-1,1);
 const a=settings.animation/2;moveMascot(x*31*a,yy*21*a,x*7*a);
}
$('oa-main-menu').addEventListener('pointermove',trackMascot);
$('oa-main-menu').addEventListener('pointerleave',resetMascot);
$('oa-menu-play').addEventListener('click',()=>{start();$('oa-menu-play').blur();});
$('oa-menu-collection').addEventListener('click',()=>{status='menu';setScreen('collection');selectTab('skins');refreshMeta();});
 $('oa-menu-shop').addEventListener('click',()=>{status='menu';setScreen('collection');selectTab('shop');refreshMeta();});
$('oa-collection-play').addEventListener('click',()=>{start();$('oa-collection-play').blur();});
$('oa-back').addEventListener('click',()=>{if(status==='playing')pause();home()});
function showOverlay(title,sub,cta,home=false){$('oa-title').textContent=title;$('oa-subtitle').textContent=sub;$('oa-play').textContent=cta;$('oa-home').hidden=!home;$('oa-overlay').hidden=false;updateAvatar();}
function visit(m){if(!visitedInRun.has(m)){visitedInRun.add(m);if(ranked()){if(!profile.visited.includes(m))profile.visited.push(m);checkAchievements()}else refreshHud()}}
function gate(z,idx){
 const m=modes[runMode],mapId=(mapStart+Math.floor(idx/6))%maps.length,level=idx;
 const base=idx===0?3.5:clamp((gates.length?gates[gates.length-1].base:3.45)+rand(-1.0,1.0),2.2,4.7);
 const gap=Math.max(2.32+m.extraGap,3.25+m.extraGap-level*.029);
 const moving=runMode!=='practice'&&level>=5&&((idx+1)%3===0||maps[mapId].kind==='neon'&&idx%2===0);
 const type=runMode!=='practice'&&idx>=8&&idx%7===1?'double':moving?'moving':runMode!=='practice'&&idx>=4&&idx%4===3?'pulse':idx%4===3?'split':'solid';
 return{z,idx,mapId,base,gap,baseGap:gap,phase:rand(0,Math.PI*2),amp:type==='moving'?Math.min(.66,.32+level*.009):0,type,thick:type==='double'?2.1:.73,passed:false,star:idx%2===0||idx%5===0,got:false,center:base,width:8.3};
}
function preview(){gates=[];mapStart=curMap;gates.push(gate(16,0),gate(30,1),gate(44,2));y=3.42;v=0;road=0;}
function start(){if($('oa-settings').open)return;if(!saveBlocked)canWrite();runMode=saveBlocked||writerPending?'practice':settings.difficulty;setScreen('game');accumulator=0;last=0;mapFlash=0;score=0;runStars=0;activePower=null;runAssisted=false;heldKeys.clear();playerX=sideV=0;fpsFrames=0;fpsStart=0;idSeq=0;time=0;road=0;y=3.45;v=3.65;parts=[];bank=0;lastFlap=0;visitedInRun=new Set();mapStart=profile.map<0?Math.floor(Math.random()*maps.length):profile.map;curMap=mapStart;gates=[];for(let i=0;i<5;i++)gates.push(gate(13+i*modes[runMode].spacing,idSeq++));status='playing';soundtrack();$('oa-overlay').hidden=true;$('oa-pause').textContent='Ⅱ Pausa';refreshMeta();render();beep(630,.12,'triangle')}
function pause(){if(status==='playing'){status='paused';heldKeys.clear();updatePowerUI();$('oa-power-status').hidden=!activePower;accumulator=0;showOverlay('Pausa','Seu voo está esperando.','▶ CONTINUAR',true);$('oa-pause').textContent='▶ Voltar'}else if(status==='paused'){if(saveBlocked&&runMode!=='practice'){home();return;}status='playing';updatePowerUI();$('oa-overlay').hidden=true;$('oa-pause').textContent='Ⅱ Pausa';last=performance.now();accumulator=0;}}
function home(){activePower=null;runAssisted=false;heldKeys.clear();playerX=sideV=0;status='menu';setScreen('menu');soundtrack();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});runMode=saveBlocked?'practice':settings.difficulty;score=0;runStars=0;curMap=profile.map<0?curMap:profile.map;preview();showOverlay('Voe sem cair!','Atravesse os portais, colete estrelas e descubra novos mundos.','▶ JOGAR');$('oa-pause').textContent='Ⅱ Pausa';refreshMeta()}
function die(reason){if(status!=='playing')return;status='over';activePower=null;heldKeys.clear();if(ranked()){profile.runs++;if(runAssisted)profile.assistedBest=Math.max(profile.assistedBest,score);else profile.best=Math.max(profile.best,score);checkAchievements()}else refreshHud();updatePowerUI();beep(155,.28,'sawtooth',.06);if(settings.particles&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){ $('oa-stage').classList.remove('oa-flash');void $('oa-stage').offsetWidth;$('oa-stage').classList.add('oa-flash');}showOverlay('Eita, caiu!',reason+' · '+score+' ponto'+(score===1?'':'s')+' · '+runStars+' estrela'+(runStars===1?'':'s'),'↻ TENTAR DE NOVO',true);}
function flap(){if($('oa-settings').open||root.dataset.screen==='collection')return;if(status==='menu'||status==='over'){start();return}if(status==='paused'){pause();return}if(status!=='playing')return;if(time-lastFlap<.11)return;lastFlap=time;v=modes[runMode].flap;beep(425,.065,'triangle',.035);if(settings.particles&&settings.animation)for(let i=0;i<Math.ceil((quality==='low'?3:6)*settings.animation/2);i++)parts.push({x:playerX+rand(-.25,.25),y:y+rand(-.15,.15),z:rand(-.1,.5),vx:rand(-.5,.5),vy:rand(-1.4,.2),vz:rand(1.3,3),life:rand(.25,.55),max:.55,color:maps[curMap].glow});}
$('oa-play').addEventListener('click',()=>{if(status==='paused')pause();else start();$('oa-play').blur();});$('oa-home').addEventListener('click',home);$('oa-pause').addEventListener('click',pause);$('oa-flap').addEventListener('click',flap);canvas.addEventListener('pointerdown',e=>{e.preventDefault();flap()});
document.addEventListener('keydown',e=>{
 if(!root.isConnected||$('oa-settings').open)return;
 const tag=e.target?.tagName?.toLowerCase();
 if(['input','select','textarea'].includes(tag))return;
 if(root.dataset.screen==='menu'&&e.code==='KeyP'&&mascotHover&&!e.repeat){e.preventDefault();mascotPat();return;}
 if(e.code==='KeyF'&&root.dataset.screen==='game'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();fullscreen();return}
 if(e.repeat)return;
 if(['Digit1','Digit2','Digit3'].includes(e.code)&&status==='playing'){e.preventDefault();activatePower(['rage','speed','mini'][Number(e.code.slice(-1))-1]);return;}
 if(settings.wasd&&status==='playing'&&['KeyA','KeyD','KeyS'].includes(e.code)){e.preventDefault();if(e.code==='KeyS')v=Math.min(v,-3.1);else heldKeys.add(e.code);return;}
 if(e.code==='Space'||e.code==='ArrowUp'||(settings.wasd&&e.code==='KeyW')){
  if((tag==='button'||tag==='a')&&e.code==='Space'&&status!=='playing')return;
  if(root.dataset.screen==='collection')return;
  e.preventDefault();flap();
 }else if(e.code==='KeyP'||e.code==='Escape'){
  if(status==='playing'||status==='paused'){e.preventDefault();pause();}
  else if(root.dataset.screen==='collection'){e.preventDefault();home();}
 }else if(e.code==='KeyR'&&status==='over'){e.preventDefault();start();}
});
document.addEventListener('keyup',e=>heldKeys.delete(e.code));
 for(const [key,id] of [['KeyA','oa-pad-a'],['KeyD','oa-pad-d']]){const b=$(id);b.addEventListener('pointerdown',e=>{if(status!=='playing')return;e.preventDefault();heldKeys.add(key);b.setPointerCapture?.(e.pointerId);});for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,()=>heldKeys.delete(key));}
 $('oa-pad-w').addEventListener('click',flap);$('oa-pad-s').addEventListener('click',()=>{if(status==='playing')v=Math.min(v,-3.1)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&status==='playing')pause()});
function step(dt){
 time+=dt;const mode=modes[runMode],normalSpeed=Math.min(mode.max,mode.speed+score*mode.acc);
 const rage=activePower?.key==='rage',mini=activePower?.key==='mini';
 const speed=rage?Math.max(normalSpeed,activePower.dash):normalSpeed*(activePower?.key==='speed'?1.35:1);
 sideV+=((Number(heldKeys.has('KeyD'))-Number(heldKeys.has('KeyA')))*3.6-sideV)*Math.min(1,dt*10);playerX=clamp(playerX+sideV*dt,-2.65,2.65);
 v-=mode.gravity*dt;y+=v*dt;road+=speed*dt;
 mapFlash=Math.max(0,mapFlash-dt);
 bank+=(clamp(-v*.075,-.38,.38)-bank)*Math.min(1,dt*10);
 const radius=mini?.15:.32;
 if(y<radius+.06||y>7-radius-.06){if(rage){y=clamp(y,.4,6.6);v=y<1?2.4:-2.4;}else{die(y<1?'Você tocou o chão':'Você saiu do corredor');return;}}
 for(const g of gates){
  g.z-=speed*dt;g.center=g.base+Math.sin(time*1.55+g.phase)*g.amp;
  g.gap=g.baseGap+(g.type==='pulse'?.25*Math.sin(time*2+g.phase):0);
  if(g.star&&!g.got&&Math.abs(g.z)<.65&&Math.abs(y-g.center)<.57&&Math.abs(playerX)<.75){
   g.got=true;beep(1120,.14,'triangle');
   if(settings.particles)for(let i=0;i<(quality==='low'?5:12);i++)parts.push({x:rand(-.3,.3),y:y+rand(-.25,.25),z:.1,vx:rand(-1.8,1.8),vy:rand(-1.8,1.8),vz:rand(-.5,2),life:.65,max:.65,color:'#ffdf66'});
  }
  if(rage&&!g.broken&&!g.passed&&g.z<.68&&g.z+g.thick>-.3&&activePower.broken<5){g.broken=true;activePower.broken++;profile.broken++;if(settings.particles)for(let i=0;i<(quality==='low'?10:26);i++)parts.push({x:rand(-3,3),y:rand(.4,6.6),z:g.z,vx:rand(-4,4),vy:rand(-3,3),vz:rand(-2,6),life:.65,max:.65,color:i%2?'#ff554e':maps[g.mapId].light});beep(170,.1,'triangle');checkAchievements();}
 if(!g.broken&&g.z<.68&&g.z+g.thick>-.22){let low=g.center-g.gap/2,high=g.center+g.gap/2;let inset=g.type==='split'&&Math.abs(playerX)>2.3?.20:0;if(y-radius<low+inset||y+radius>high-inset){if(!rage){die('Você bateu no portal');return;}}}
  if(g.z+g.thick<-.25&&!g.passed){
   g.passed=true;score++;if(g.got)runStars++;
   if(ranked()){if(g.got){profile.stars++;earn(3);}profile.total++;earn(2);if(runAssisted)profile.assistedBest=Math.max(profile.assistedBest,score);else{profile.best=Math.max(profile.best,score);if(runMode==='turbo')profile.turboBest=Math.max(profile.turboBest,score);else profile.classicBest=Math.max(profile.classicBest,score);}}
   beep(780,.09,'triangle',.05);
   visit(g.mapId);
   if(score%6===0){curMap=(mapStart+Math.floor(score/6))%maps.length;mapFlash=settings.particles?.40:0;soundtrack();notify('🌎 Novo mapa: '+maps[curMap].n);}
   if(ranked())checkAchievements();else refreshHud();
  }
 }
 while(gates.length&&gates[0].z<-9)gates.shift();
 ensureGates(5);
 if(activePower){activePower.remaining-=dt;if(activePower.remaining<=1e-8){activePower=null;notify('Poder encerrado!');}updatePowerUI();}
 for(const p of parts){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;}parts=parts.filter(p=>p.life>0);
}
// Perspective renderer: objects are modeled in 3D world coordinates and projected through a camera.
const cam={x:-.65,z:-7.4,y:3.55,f:465};
function proj(x,y,z){const depth=z-cam.z;if(depth<.25)return null;return [W/2+(x-cam.x)*cam.f/depth,H*.53-(y-cam.y)*cam.f/depth,depth]}
function poly(points,color,stroke){if(points.some(p=>!p))return;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function face(points,color,stroke){poly(points.map(p=>proj(...p)),color,stroke)}
function cuboid(x0,x1,y0,y1,z0,z1,col,top,dark,edge){if(z1<cam.z+.35)return;z0=Math.max(cam.z+.35,z0);if(y1<=y0)return;let A=[x0,y0,z0],B=[x1,y0,z0],C=[x1,y1,z0],D=[x0,y1,z0],E=[x0,y0,z1],F=[x1,y0,z1],G=[x1,y1,z1],J=[x0,y1,z1];face([E,F,G,J],dark);face([A,E,J,D],dark);face([B,F,G,C],shade(col,.73));face([D,C,G,J],top);face([A,B,F,E],shade(col,.6));face([A,B,C,D],col,edge);}
function ellipse(x,y,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,Math.PI*2);ctx.fill()}
function backdrop(m,t){let g=ctx.createLinearGradient(0,0,0,H);m.sky.forEach((s,i)=>g.addColorStop([0,.63,1][i],s));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);let isDark=m.kind==='space'||m.kind==='neon';if(isDark){for(let j=0;j<(quality==='low'?34:76);j++){let x=(j*131.71+29)%W,yy=(j*83.127+10)%(H*.57),a=.15+(.5+.5*Math.sin(j+t*.7))*.65;ellipse(x,yy,j%8===0?2.1:.9,j%8===0?2.1:.9,'rgba(255,255,255,'+a+')')}}
if(m.kind==='space'){let cx=790,cy=93;let ring=ctx.createRadialGradient(cx-18,cy-19,4,cx,cy,67);ring.addColorStop(0,'#e8b5fa');ring.addColorStop(1,'#6256b6');ellipse(cx,cy,67,67,ring);ctx.save();ctx.translate(cx,cy);ctx.rotate(-.27);ctx.strokeStyle='#d3a8de9e';ctx.lineWidth=12;ctx.beginPath();ctx.ellipse(0,0,103,23,0,0,Math.PI*2);ctx.stroke();ctx.restore()}else{let sun=ctx.createRadialGradient(765,98,4,765,98,66);sun.addColorStop(0,isDark?'#f2ccff':'#fff7d5');sun.addColorStop(.65,isDark?'#f2ccff82':'#fff1b992');sun.addColorStop(1,'#ffffff00');ellipse(765,98,66,66,sun)}
if(!isDark){for(let j=0;j<(quality==='low'?5:9);j++){let x=((j*149.1-t*3.5+150)%1120+1120)%1120-80,yy=55+(j*73)%125;ctx.globalAlpha=.35;ellipse(x,yy,46,13,'#fff');ellipse(x-20,yy+2,27,9,'#fff');ellipse(x+15,yy-9,25,15,'#fff');ctx.globalAlpha=1;}}
for(let l=0;l<3;l++){let off= road*.13*(l+1),base=H*.60+l*45;ctx.beginPath();ctx.moveTo(0,H);for(let x=0;x<=W+16;x+=16){let f=Math.sin((x+off*4)*(.009+l*.002)+l*2)*.55+Math.sin((x+off*5)*(.021+l*.002)+2)*.24;let yy=base-(52+l*12)*(f+.45);if(m.kind==='neon'){yy=Math.floor(yy/21)*21;}ctx.lineTo(x,yy)}ctx.lineTo(W,H);ctx.closePath();ctx.fillStyle=[shade(m.fog,.91),shade(m.ground,1.15),m.ground][l];ctx.globalAlpha=[.58,.75,1][l];ctx.fill();ctx.globalAlpha=1;}}
function world(m){let horizon=H*.53,ground=ctx.createLinearGradient(0,horizon,0,H);ground.addColorStop(0,shade(m.fog,.8));ground.addColorStop(1,shade(m.ground,.57));face([[-70,0,cam.z+.28],[70,0,cam.z+.28],[70,0,130],[-70,0,130]],ground);
// Luminous lane bounds and perspective grid animate with travel.
for(let x of [-12,-8,-4.25,-2,0,2,4.25,8,12]){let a=proj(x,.015,-6.9),b=proj(x,.015,110);if(a&&b){ctx.beginPath();ctx.moveTo(...a.slice(0,2));ctx.lineTo(...b.slice(0,2));ctx.strokeStyle=x===-4.25||x===4.25?m.glow+'77':m.light+'26';ctx.lineWidth=x===-4.25||x===4.25?2.5:1.2;ctx.stroke()}}
for(let j=0;j<(quality==='low'?22:30);j++){let z=110-j*4-(road%4),a=proj(-12,.02,z),b=proj(12,.02,z);if(a&&b){ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.strokeStyle=m.light+'25';ctx.lineWidth=1.2;ctx.stroke()}}
for(let j=(quality==='low'?7:12);j>=0;j--){let z=8+j*8-(road%8);if(z<0)continue;let h=.8+((j*13)%6)*.26;for(let side of [-1,1]){let x=side*(6.0+(j%3)*.9);if(m.kind==='swamp'||m.kind==='ruins'){
 cuboid(x-.14,x+.14,0,h+1,z,z+.4,m.dark,m.light,m.dark);
 face([[x-.9,.65,z],[x+.9,.65,z],[x,h+1.65,z+.2]],m.stone);
 face([[x-.65,h*.75+.6,z],[x+.65,h*.75+.6,z],[x,h+1.95,z+.2]],m.light);
 }else if(m.kind==='lava'){
 let p=proj(x,.04,z);if(p){let q=cam.f/p[2];ellipse(p[0],p[1],q*.75,q*.24,'#ec9a3c55');}
 face([[x-.9,0,z],[x+.9,0,z], [x,h+.9,z+.4]],m.dark);
 face([[x+.9,0,z],[x+.5,0,z+1.5],[x,h+.9,z+.4]],m.stone);
 face([[x-.18,.2,z-.02],[x+.18,.2,z-.02],[x,h+.7,z+.3]],m.glow);
 }else if(m.kind==='neon'||m.kind==='space'){cuboid(x-.52,x+.52,0,h+1,z,z+1,m.dark,m.light,m.stone);if(m.kind==='neon')cuboid(x-.37,x+.37,h*.7,h*.7+.13,z-.02,z+.07,m.glow,m.glow,m.light)}else{let A=[x-1.15,0,z],B=[x+1.15,0,z],C=[x,0,z+2.3],T=[x,h,z+.8];face([A,B,T],shade(m.stone,.9));face([B,C,T],m.dark);face([C,A,T],m.light)}}}}
function frameGate(g){if(g.broken)return;let m=maps[g.mapId],z=g.z;if(z+g.thick<-.4&&g.passed) return;let low=g.center-g.gap/2,high=g.center+g.gap/2,x0=-g.width/2,x1=g.width/2,thick=g.thick;
// Side pylons define the portal, leaving the center as a clear flight aperture.
for(let k=0;k<2;k++){let x=k?x1:x0;cuboid(x-.22,x+.22,0,7,z-.02,z+1.02,m.dark,m.light,m.stone);}
if(m.kind==='rock'||m.kind==='ice'||m.kind==='lava'){let col=m.stone;for(let i=0;i<4;i++){let left=x0+i*(g.width/4),right=x0+(i+1)*(g.width/4);let alt=(i%2)*.07;let lip=m.kind==='ice'?m.glow:m.light;cuboid(left,right,0,low-alt,z,z+thick,col,lip,m.dark,m.dark+'88');cuboid(left,right,high+alt,7.0,z,z+thick,col,lip,m.dark,m.dark+'88');if(m.kind==='ice'){face([[left,Math.max(0,low-.28),z-.01],[right,Math.max(0,low-.28),z-.01],[(left+right)/2,low,z-.02]],m.light);face([[left,high+.24,z-.01],[right,high+.24,z-.01],[(left+right)/2,high,z-.02]],m.glow)} }}else{cuboid(x0,x1,0,low,z,z+thick,m.stone,m.light,m.dark);cuboid(x0,x1,high,7,z,z+thick,m.stone,m.light,m.dark);if(m.kind==='ruins'||m.kind==='swamp'){for(let i=1;i<4;i++){let yy=i*low/4;face([[x0,yy,z-.008],[x1,yy,z-.008],[x1,yy+.035,z-.008],[x0,yy+.035,z-.008]],m.dark);let yt=high+i*(7-high)/4;face([[x0,yt,z-.008],[x1,yt,z-.008],[x1,yt+.035,z-.008],[x0,yt+.035,z-.008]],m.dark)}for(let i=0;i<4;i++){let x=x0+.3+i*(g.width-.6)/4;let w=.08;face([[x,0,z-.015],[x+w,0,z-.015],[x+w,low,z-.015],[x,low,z-.015]],m.dark+'60');face([[x,high,z-.015],[x+w,high,z-.015],[x+w,7,z-.015],[x,7,z-.015]],m.dark+'60')}}else{for(let i=0;i<6;i++){let x=x0+.25+i*(g.width-.5)/6;cuboid(x,x+.07,.12,Math.max(.15,low-.23),z-.05,z+.04,m.light,m.glow,m.dark);cuboid(x,x+.07,high+.23,6.9,z-.05,z+.04,m.light,m.glow,m.dark)}}}
// A long double portal has an illuminated rear lip; its collision uses actual depth.
if(g.type==='double'){cuboid(x0,x1,low-.14,low,z+thick-.13,z+thick+.12,m.glow,m.light,m.dark);cuboid(x0,x1,high,high+.14,z+thick-.13,z+thick+.12,m.glow,m.light,m.dark);}
// Glowing edges identify the exact safe opening.
cuboid(x0,x1,low-.095,low,z-.055,z+thick+.05,g.type==='moving'?'#ffd267':g.type==='pulse'?'#e6a8ff':m.glow,m.light,m.dark);cuboid(x0,x1,high,high+.095,z-.055,z+thick+.05,g.type==='moving'?'#ffd267':g.type==='pulse'?'#e6a8ff':m.glow,m.light,m.dark);
if(g.type==='split'){for(let side of [-1,1]){let x=side*2.8;cuboid(x-.45,x+.45,low-.28,low-.08,z-.12,z+.07,m.dark,m.light,m.dark);cuboid(x-.45,x+.45,high+.08,high+.28,z-.12,z+.07,m.dark,m.light,m.dark)}}
if((g.type==='moving'||g.type==='pulse'||g.type==='double')&&z>-.5){let p=proj(0,high+.27,z-.12);if(p&&p[0]>0&&p[0]<W&&p[1]>0&&p[1]<H){let size=clamp(14*8/p[2],9,22);ctx.font='bold '+size+'px system-ui';ctx.fillStyle='#fff';ctx.strokeStyle='#172238';ctx.lineWidth=2.5;ctx.textAlign='center';let label=g.type==='pulse'?'◇ PULSO':g.type==='double'?'▰ DUPLO':'↕ MÓVEL';ctx.strokeText(label,p[0],p[1]);ctx.fillText(label,p[0],p[1])}}
if(g.star&&!g.got){let p=proj(0,g.center,z);if(p){let s=cam.f/p[2]*.25;let rot=.35+Math.abs(Math.sin(clock*2.5+g.idx))*.65;let gr=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],s*2.4);gr.addColorStop(0,'#ffed8380');gr.addColorStop(1,'#ffed8300');ellipse(p[0],p[1],s*2.4,s*2.4,gr);ctx.save();ctx.translate(p[0],p[1]);ctx.scale(rot,1);ctx.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.43:s;let x=Math.cos(a)*r,yy=Math.sin(a)*r;i?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.closePath();ctx.fillStyle='#ffe66e';ctx.strokeStyle='#b77c25';ctx.lineWidth=Math.max(1,s*.08);ctx.fill();ctx.stroke();ctx.restore()}}
}
function drawPlayer(){let anim=(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches?0:settings.animation/2),py=status==='menu'?y+Math.sin(clock*2)*.12*anim:y,p=proj(playerX,py,0);if(!p)return;let size=cam.f/p[2]*1.38*(activePower?.key==='mini'?.57:1);let shadow=proj(playerX,.025,0);if(shadow){ellipse(shadow[0],shadow[1],size*.44,size*.14,'#17304665')}for(const part of parts){let pp=proj(part.x,part.y,part.z);if(pp){ctx.globalAlpha=part.life/part.max;ellipse(pp[0],pp[1],2.5*cam.f/pp[2]/50,2.5*cam.f/pp[2]/50,part.color);ctx.globalAlpha=1}}
ctx.save();ctx.translate(p[0],p[1]);ctx.rotate((status==='menu'?Math.sin(clock*2)*.04:bank)*anim+sideV*.035*anim);let squash=Math.max(0,1-(time-lastFlap)/.22)*.13*anim;ctx.scale(1-squash,1+squash);const rage=activePower?.key==='rage';ctx.shadowColor=rage?'#ff2525':'#051524b0';ctx.shadowBlur=rage?18:quality==='low'?0:12;ctx.shadowOffsetY=5;if(rage){ellipse(0,0,size*.56,size*.56,'#ff25254f');ctx.filter='sepia(1) saturate(7) hue-rotate(318deg)';}if(activePower?.key==='speed')for(let i=0;i<3;i++){ctx.globalAlpha=.3-i*.07;ellipse(-size*.6-i*13,(-1+i)*size*.17,17+i*6,3,'#c5f7ff');}ctx.globalAlpha=1;drawSkin(ctx,skins[profile.skin],-size/2,-size/2,size,size);ctx.restore();
}
function altitude(g){let X=W-43,Y=126,L=H-232,py=a=>Y+L*(1-clamp(a,0,7)/7);ctx.save();ctx.fillStyle='#0c1c2dbb';ctx.fillRect(X-25,Y-37,45,L+65);ctx.fillStyle='#ecf9ff';ctx.textAlign='center';ctx.font='bold 11px system-ui';ctx.fillText('ALTURA',X-3,Y-19);ctx.strokeStyle='#b0c7d766';ctx.lineWidth=2;ctx.strokeRect(X-7,Y,8,L);let lo=g.center-g.gap/2,hi=g.center+g.gap/2;ctx.fillStyle='#b7f36d92';ctx.fillRect(X-6,py(hi),6,py(lo)-py(hi));ctx.fillStyle='#ffe58b';ctx.beginPath();ctx.moveTo(X-13,py(y));ctx.lineTo(X-21,py(y)-6);ctx.lineTo(X-21,py(y)+6);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffe58b';ctx.beginPath();ctx.moveTo(X-12,py(y));ctx.lineTo(X+7,py(y));ctx.stroke();ctx.fillStyle='#c6f7a1';ctx.font='bold 10px system-ui';ctx.fillText('VÃO',X-3,Y+L+18);ctx.restore()}
function render(){ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);let m=maps[curMap];backdrop(m,clock);world(m);let sorted=[...gates].sort((a,b)=>b.z-a.z);for(const g of sorted)if(g.z>=0)frameGate(g);drawPlayer();for(const g of sorted)if(g.z<0)frameGate(g);if(status==='playing'){let target=gates.find(g=>!g.passed&&!g.broken);if(target){if(settings.guide)altitude(target);const p=proj(0,target.center,target.z);if(p){ctx.save();ctx.globalAlpha=.72;ctx.strokeStyle='#fff';ctx.lineWidth=1.3;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(p[0]-12,p[1]);ctx.lineTo(p[0]-4,p[1]);ctx.moveTo(p[0]+4,p[1]);ctx.lineTo(p[0]+12,p[1]);ctx.stroke();ctx.restore();}}}}
function tick(now){
 if(!last)last=now;
 const dt=Math.min(.12,Math.max(0,(now-last)/1000));last=now;fade(dt);
 if(status==='playing'){
  accumulator+=dt;
  const fixed=1/120;
  while(accumulator>=fixed&&status==='playing'){step(fixed);accumulator-=fixed;}
  if(status!=='playing'){accumulator=0;render();}
  clock+=dt;
  if(now-lastDraw>=renderInterval-1){lastDraw=now;render();if(!fpsStart)fpsStart=now;fpsFrames++;if(now-fpsStart>=600){$('oa-fps').textContent=Math.round(fpsFrames*1000/(now-fpsStart))+' FPS';fpsFrames=0;fpsStart=now;}if(mapFlash>0&&settings.particles){ctx.fillStyle='rgba(244,231,255,'+(mapFlash*.33)+')';ctx.fillRect(0,0,W,H);}}
 }
 if((dizzyUntil&&now>=dizzyUntil)||(patUntil&&now>=patUntil))clearMascotReaction();
 if(now>toastUntil)$('oa-toast').classList.remove('show');
 requestAnimationFrame(tick);
}
for(const im of atlasImages){im.onload=()=>{renderSkins();updateAvatar()}}
$('oa-skin-detail').textContent=skins[profile.skin].n+' · selecionado';preview();setScreen('menu');applySettings();showSaveNotice();checkAchievements();updateAvatar();requestAnimationFrame(tick);
 // On HTTPS/localhost-capable browsers, reserve a single writer tab.
 if(writerPending){
  navigator.locks.request(saveKey+':writer',{mode:'exclusive',ifAvailable:true},lock=>{
   writerPending=false;
   if(!lock){blockSave('O jogo está aberto em outra aba. Feche a primeira aba e recarregue para salvar progresso.');refreshMeta();return;}
   showSaveNotice();checkAchievements();refreshMeta();
   return new Promise(()=>{}); // lock is released automatically when this document closes.
  }).catch(()=>{writerPending=false;blockSave('Não foi possível reservar o save nesta aba. Recarregue a página; treino disponível.');refreshMeta();});
 }
})();

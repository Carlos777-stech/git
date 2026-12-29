
(()=>{'use strict';
const root=document.getElementById('orbital-aviary'),$=id=>root.querySelector('#'+id),canvas=$('oa-canvas'),ctx=canvas.getContext('2d',{alpha:false}),H=540;let W=960;
// Somente a origem privada injeta o perfil autenticado. O save local de visitante continua separado.
const connected=root.dataset.service==='yes',account=connected?(root.dataset.uid||''):'';
let rev4=Number(root.dataset.rev||0),pending4=null,busy4=false,conflict4=false;
const newEconomy=!account;
const CUR={"cachecol":["Senhor Cachecol","Inicial",{"normal":[19,14],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[19,14],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},0],"gerbil":["Gerbil","Comum",{"normal":[5,4],"selecao":[31,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},60],"papel":["Papelzinho","Comum",{"normal":[5,4],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},60],"banana":["Galinha Banana","Raro",{"normal":[5,23],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,23],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},120],"abelha":["Cavalo Abelha","Épico",{"normal":[5,18],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,18],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},200],"batman":["Galinha Batman","Lendário",{"normal":[5,4],"selecao":[30,4],"texto":[32,32],"carregando":[32,32],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},0],"ovinho":["Ovinho","Raro",{"normal":[5,4],"selecao":[31,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},120],"mestre":["Grande Mestre","Épico",{"normal":[5,4],"selecao":[32,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},200],"tabuleiro":["Tabuleiro","Épico",{"normal":[5,4],"selecao":[32,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},200],"orbital":["Orbital","Lendário",{"normal":[5,4],"selecao":[26,4],"texto":[32,32],"carregando":[32,32],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},320],"nuvinho":["Nuvinho","Comum",{"normal":[5,4],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},60],"pixel":["Pixel Animals","Raro",{"normal":[5,4],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[5,4],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},120],"dourado":["Cachecol Dourado","Recompensa",{"normal":[19,14],"selecao":[26,4],"texto":[32,32],"carregando":[35,35],"progresso":[19,14],"aberta":[32,32],"fechada":[32,32],"precisao":[32,32],"mover":[32,32],"horizontal":[32,32],"vertical":[32,32],"diagonal":[32,32],"indisponivel":[32,32],"ajuda":[5,4]},0]};
const cursorPrices=Object.freeze(Object.fromEntries(Object.entries(CUR).filter(([id,item])=>item[3]>0).map(([id,item])=>[id,item[3]])));
const cursorAchievementIds=new Set(["cur_first","cur_five","cur_all","cur_aura"]);
let cursorRemote4=null,refreshCursors4=()=>{};
const memory4=new Map(),store4=account?{getItem:k=>memory4.get(k),setItem:(k,v)=>memory4.set(k,v)}:null;
async function api4(path,data){
 const r=await fetch('/api/'+path,data?{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({...data,account})}:{cache:'no-store'});
 if(!r.ok)throw Error(r.status===409?'Conflito de save. Recarregue para usar a versão da nuvem.':r.status===401?'Sessão encerrada. Entre de novo.':'Conexão indisponível');
 const d=await r.json();if(d.error)throw Error(d.error);return d
}
async function sync4(){
 if(!account||busy4||!pending4||conflict4)return;
 busy4=true;$('sync4').textContent='Salvando…';
 try{while(pending4){
 const data=pending4;const d=await api4('save',{rev:rev4,data});
 rev4=d.rev;if(pending4===data)pending4=null
 }$('sync4').textContent='Sincronizado'}
 catch(e){$('sync4').textContent=e.message;if(e.message.startsWith('Conflito')||e.message.startsWith('Sessão')){conflict4=true;blockSave(e.message)}}
 finally{busy4=false}
}
let discordPets4=[],petMsg4='Carregando seus pets…',petEpoch4=0,petBusy4=false,petReady4=false,petLease4=0;
const petPhotos4=new Map();
function clearPets4(message){
 discordPets4=[];petPhotos4.clear();petReady4=false;petLease4=0;petMsg4=message;cursorRemote4=null;refreshCursors4();renderPets();
}
function profile4(d){
 if(d.uid!==account)throw Error('Conta alterada. Recarregue.');
 $('name4').textContent=d.name+' · Meu Ninho';
 if(d.avatar){$('avatar4').src=d.avatar;$('avatar4').hidden=false}
 $('balance4').textContent=d.info;
 if(!Array.isArray(d.pets)||typeof d.participating!=='boolean'){
  clearPets4('A integração do Galopeirando precisa da versão 4.0.1.');return
 }
 discordPets4=Array.isArray(d.pets)?d.pets.filter(p=>p&&typeof p.id==='string'&&/^[a-z0-9_]{1,64}$/.test(p.id)&&typeof p.name==='string'&&typeof p.rarity==='string'&&Number.isSafeInteger(p.bonus)&&p.bonus>=0):[];
 const ids=new Set(discordPets4.map(p=>p.id));
 for(const [id,im] of petPhotos4)if(!ids.has(id)||(im.complete&&!im.naturalWidth))petPhotos4.delete(id);
 petReady4=d.participating===true;
 petMsg4=petReady4?'Você ainda não adotou nenhum pet no Galopeirando.':(d.pet_message||'Participe do Projeto Ovinhos no Nosso Ninho para acessar seus pets.');
 petLease4=Date.now()+35000;
 const shop=d.cursor_shop;
 cursorRemote4=d.participating&&shop&&Array.isArray(shop.owned)&&shop.prices&&
   Number.isSafeInteger(shop.balance)&&shop.balance>=0&&typeof shop.maintenance==='boolean'&&
   Object.keys(cursorPrices).every(k=>Number.isSafeInteger(shop.prices[k])&&shop.prices[k]>0)?
   {owned:[...new Set(shop.owned.filter(k=>typeof k==='string'&&Object.hasOwn(cursorPrices,k)))],prices:shop.prices,balance:shop.balance,maintenance:shop.maintenance}:null;
 refreshCursors4();renderPets();
}
async function me4(){
 if(document.hidden||petBusy4)return;
 const epoch=++petEpoch4;
 try{const d=await api4('me');if(epoch===petEpoch4)profile4(d)}
 catch(e){if(epoch===petEpoch4){$('balance4').textContent=e.message;clearPets4(e.message+' · Consulte sua conta novamente.');}}
}
async function equipDiscord4(pet){
 if(!connected||!account||!petReady4||petBusy4||Date.now()>petLease4)return;
 if(pet!==null&&!discordPets4.some(p=>p.id===pet))return;
 petBusy4=true;++petEpoch4;renderPets();
 try{profile4(await api4('equip',{pet}));}
 catch(e){clearPets4(e.message);}
 finally{petBusy4=false;renderPets();if(!petReady4)me4()}
}
async function claim4(code){
 try{
 const d=await api4('claim',{code});me4();
 const msg='+'+d.value+' Ovinhos · '+d.stars+' ★ + '+d.bonus+' do pet';
 if(mission&&status==='over'&&replay===code.slice(17)){$('oa-subtitle').textContent=msg;$('oa-claim').hidden=true;$('oa-play').textContent='Voltar ao menu';paid4=true}
 else notify(msg)
 }catch(e){if(mission&&status==='over')$('oa-subtitle').textContent=e.message+' · Confira /ovo saldo antes de usar o código.'}
}
let paid4=false,runTokens4=0;
function setup4(){
 if(!account){
 const link=$('login4');if(connected)link.hidden=false;
 else if(/^https:\/\/[a-z0-9.-]+\/?$/i.test(root.dataset.online||'')){link.href=root.dataset.online;link.textContent='Abrir edição conectada ↗';link.hidden=false}
 return
 }
 $('user4').hidden=false;me4();setInterval(()=>{me4();sync4()},15000);
 window.addEventListener('beforeunload',e=>{if(pending4&&!conflict4){e.preventDefault();e.returnValue=''}});
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 $('exit4').onclick=async()=>{try{await sync4();if(pending4&&!conflict4)return notify('Espere o save sincronizar.');await api4('logout',{});++petEpoch4;clearPets4('Sessão encerrada.');location.replace('/')}catch(e){notify(e.message)}};
}

const spriteSources=['assets/personagens-1.webp','assets/personagens-2.webp','assets/mascote.webp','assets/personagens-3.webp','assets/personagens-4.webp','assets/personagens-5.webp','assets/personagens-6.webp','assets/personagens-7.webp','assets/personagens-8.webp','assets/personagens-9.webp'];
// A edição conectada usa apenas os IDs de skin aceitos pelo servidor.
if(!account)spriteSources.push('assets/personagens-10.webp');
const atlasImages=spriteSources.map(s=>{const im=new Image();im.src=s;return im;});
const skins=[{i:0,n:'Laranjinha',emoji:'🍊',color:'#ff962a',atlas:0,cell:0,req:()=>true,desc:'Inicial'},{i:1,n:'Bolotinha',emoji:'🐦',color:'#dbcb66',atlas:0,cell:1,req:()=>true,desc:'Inicial'},{i:2,n:'Tucalima',emoji:'🍋',color:'#7ecb4f',atlas:0,cell:2,req:()=>true,desc:'Inicial'},{i:3,n:'Galo de Tênis',emoji:'🐓',color:'#bb774c',atlas:0,cell:3,req:p=>p.best>=5,desc:'Recorde 5'},{i:4,n:'Pug Pássaro',emoji:'🐶',color:'#5d6570',atlas:1,cell:0,req:p=>p.stars>=8,desc:'8 estrelas'},{i:5,n:'Dogossauro',emoji:'🦖',color:'#6c7966',atlas:1,cell:1,req:p=>p.best>=15,desc:'Recorde 15'},{i:6,n:'Pintinho Zen',emoji:'🐥',color:'#eed256',atlas:1,cell:2,req:p=>p.best>=30,desc:'Recorde 30'},{i:7,n:'Senhor Cachecol',emoji:'🧣',color:'#d7c68d',atlas:2,cell:0,single:true,req:p=>p.total+p.stars*2>=75,desc:'75 XP total'},
 {i:8,n:'Polvocão',emoji:'🐙',color:'#d8a577',atlas:3,cell:0,req:()=>true,desc:'Inicial'},
 {i:9,n:'Dog Dunk',emoji:'🏀',color:'#f3ab62',atlas:3,cell:1,req:p=>p.total>=7,desc:'7 portais no total'},
 {i:10,n:'Cobragato',emoji:'🐍',color:'#8fbd78',atlas:3,cell:2,req:p=>p.best>=12,desc:'Recorde 12'},
 {i:11,n:'Coelho Pão',emoji:'🐰',color:'#f4d7ad',atlas:3,cell:3,req:()=>true,desc:'Inicial'},
 {i:12,n:'Capivara',emoji:'🦫',color:'#caaa7b',atlas:4,cell:0,req:p=>p.stars>=4,desc:'4 estrelas'},
 {i:13,n:'Miau Mini',emoji:'🐱',color:'#fcc086',atlas:4,cell:1,req:p=>p.runs>=3,desc:'3 partidas'},
 {i:15,n:'Gatão',emoji:'🐈‍⬛',color:'#9ca7bc',atlas:4,cell:3,req:p=>p.total>=30,desc:'30 portais no total'},
 {i:16,n:'Gatipez',emoji:'🐟',color:'#a5d3dd',atlas:5,cell:0,req:p=>p.stars>=15,desc:'15 estrelas'},
 {i:17,n:'Orelhão',emoji:'😺',color:'#ad92c4',atlas:5,cell:1,req:p=>p.broken>=5,desc:'Quebre 5 portais com Rage'},
 {i:18,n:'Frangato',emoji:'🐔',color:'#e9b581',atlas:5,cell:2,req:p=>p.total+p.stars*2>=105,desc:'105 XP total'},
 {i:19,n:'Galinha Banana',emoji:'🍌',color:'#ffcc52',atlas:6,cols:3,rows:1,cell:0,req:p=>p.total>=3||p.total+p.stars*2>=45,desc:'3 portais no total'},
 {i:20,n:'Galopêra',emoji:'🍐',color:'#c4d86a',atlas:6,cols:3,rows:1,cell:1,req:p=>p.stars>=8,desc:'8 estrelas'},
 {i:21,n:'Cavalelha',emoji:'🐝',color:'#eab05e',atlas:6,cols:3,rows:1,cell:2,req:p=>p.visited.length>=5,desc:'5 mapas visitados'},
 {i:22,n:'Galo Noel',emoji:'🐓',color:'#ef7774',atlas:8,cell:0,single:true,req:p=>p.total>=180,desc:'180 portais no total'},
 {i:23,n:'Pinguigato',emoji:'🐧',color:'#afd8ed',atlas:7,cell:0,req:p=>p.best>=40,desc:'Recorde 40'},
 {i:24,n:'Galo Elegante',emoji:'🐓',color:'#dc9d72',atlas:7,cell:1,req:p=>p.total>=350,desc:'350 portais no total'},
 {i:25,n:'Gatobaiacu',emoji:'🐟',color:'#a6dadf',atlas:7,cell:2,req:p=>p.stars>=80,desc:'80 estrelas'},
 {i:26,n:'Coruja Encharcada',emoji:'🦉',color:'#dbccad',atlas:7,cell:3,req:p=>p.visited.length>=10,desc:'10 mapas visitados'},
 {i:27,n:'Capinauta',emoji:'🪐',color:'#b3edff',atlas:9,cell:0,req:p=>p.eggs>=12,desc:'12 Cristais Orbitais'},
 {i:28,n:'Croissangato',emoji:'🥐',color:'#ffb85f',atlas:9,cell:1,req:p=>p.eggs>=60,desc:'60 Cristais Orbitais'},
 {i:29,n:'Ganso Radical',emoji:'🪿',color:'#5ac7ee',atlas:9,cell:2,req:p=>p.turboBest>=35,desc:'Recorde 35 no Turbo'},
 {i:30,n:'Rei do Brejo',emoji:'🐸',color:'#abeb72',atlas:9,cell:3,req:p=>p.secrets.length>=6,desc:'6 conquistas secretas'}];
if(!account)skins.push({i:31,n:'Salsicha Split',emoji:'🐶',color:'#ffd84f',atlas:10,cell:0,single:true,req:p=>p.total>=48,desc:'48 portais no total'});
// ID estável da skin = índice numérico da V4.0.1 (campo i), gravado em profile.skin. Não renumere ao reordenar/remover.
// 14 (Galinha Banana clássica, removida na V4.1) migra para 19 (Galinha Banana); quem tinha qualquer uma continua com ela desbloqueada.
const skinGoals={3:['best',5],4:['stars',8],5:['best',15],6:['best',30],7:['xp',75],9:['total',7],10:['best',12],12:['stars',4],13:['runs',3],15:['total',30],16:['stars',15],17:['broken',5],18:['xp',105],19:['total',3],20:['stars',8],21:['visited',5],22:['total',180],23:['best',40],24:['total',350],25:['stars',80],26:['visited',10],27:['eggs',12],28:['eggs',60],29:['turboBest',35],30:['secretCount',6],31:['total',48]};
const skinAlias={14:19},skinAt=i=>skins.find(x=>x.i===i)||skins[0],skinNow=()=>skinAt(profile.skin);
const maps=[
 {n:'Ilhas Suspensas',emoji:'🌿',sky:['#2c8be0','#b4edfb','#d1fae0'],ground:'#4f927b',fog:'#93d9d3',stone:'#539a66',light:'#b8e68a',dark:'#306948',glow:'#eaff8a',kind:'ruins'},
 {n:'Cânion Dourado',emoji:'🏜️',sky:['#663969','#ffad75','#ffdcb0'],ground:'#bd7457',fog:'#f5b889',stone:'#c9864e',light:'#ffd68f',dark:'#805137',glow:'#fff0a6',kind:'rock'},
 {n:'Cidade Neon',emoji:'🌃',sky:['#160d40','#402d77','#7d7bd9'],ground:'#30345c',fog:'#5d5aaa',stone:'#484a83',light:'#73ebee',dark:'#222a53',glow:'#a6ffef',kind:'neon'},
 {n:'Picos de Gelo',emoji:'❄️',sky:['#32628e','#8acbeb','#ecf9ff'],ground:'#7daaC3',fog:'#b6dbe7',stone:'#80b8d0',light:'#d5fbff',dark:'#5188a9',glow:'#ffffff',kind:'ice'},
 {n:'Órbita Estelar',emoji:'🪐',sky:['#10152e','#392b67','#694e96'],ground:'#3b365a',fog:'#67579b',stone:'#65799f',light:'#e8aedc',dark:'#34385f',glow:'#fff7b0',kind:'space'},
 {n:'Pântano dos Memes',emoji:'🐸',sky:['#455d69','#a4c48d','#d9e4a5'],ground:'#477969',fog:'#91ba83',stone:'#6b8b5d',light:'#ccdf8b',dark:'#365b43',glow:'#e5ffa2',kind:'swamp'},
 {n:'Vulcão de Queijo',emoji:'🧀',sky:['#402237','#b95542','#efb35d'],ground:'#593e49',fog:'#c06a52',stone:'#8e513b',light:'#ffca68',dark:'#563244',glow:'#ffc45e',kind:'lava'},
 {n:'Vale dos Blocos',emoji:'🌳',sky:['#4ea7fd','#c5efff','#def9ad'],ground:'#61a94c',fog:'#94d893',stone:'#946549',light:'#89da55',dark:'#4e382e',glow:'#c7ff73',kind:'blocks'},
 {n:'Parque de Peças',emoji:'🧱',sky:['#7556ca','#efbaff','#ffdeb9'],ground:'#6350b7',fog:'#ffb9d9',stone:'#f46662',light:'#ffca53',dark:'#483e9e',glow:'#68ffe6',kind:'toys'},
 {n:'Pátio de Areia',emoji:'📦',sky:['#619bc9','#efd3a5','#f9e5b9'],ground:'#c4a078',fog:'#e7bc8a',stone:'#ad8058',light:'#efce9e',dark:'#77563a',glow:'#ffd58b',kind:'port'},
 {n:'Expresso Urbano',emoji:'🚇',sky:['#35305b','#f87e82','#ffd47a'],ground:'#424761',fog:'#9b7698',stone:'#217b91',light:'#80eff3',dark:'#223454',glow:'#ffe764',kind:'metro'},
 {n:'Estação Eclipse',emoji:'🛸',sky:['#040e27','#29265b','#176986'],ground:'#254365',fog:'#275874',stone:'#424d76',light:'#9bb9ea',dark:'#191831',glow:'#86fffa',kind:'ship'}];
// V3.1: strictly shaped local saves, two checked copies, one-time legacy migration.
const defaults={flap:'Space',up:'KeyW',left:'KeyA',right:'KeyD',down:'KeyS',rage:'Digit1',speed:'Digit2',mini:'Digit3',slow:'Digit4',voice:'KeyV',pause:'KeyP',full:'KeyF',retry:'KeyR'};
const actions={flap:'Voar',up:'Subir',left:'Esquerda',right:'Direita',down:'Descer',rage:'Rage',speed:'Velocidade',mini:'Hitbox',slow:'Câmera lenta',voice:'Som da skin',pause:'Pausa',full:'Tela cheia',retry:'Reiniciar'};
const allowed=k=>typeof k==='string'&&/^(Key[A-Z]|Digit[0-9]|Space)$/.test(k);
const validKeys=obj=>obj&&typeof obj==='object'&&Object.keys(obj).length===Object.keys(defaults).length&&Object.keys(defaults).every(k=>allowed(obj[k]))&&new Set(Object.values(obj)).size===Object.keys(defaults).length;
const keyLabel=k=>k==='Space'?'Espaço':k.replace(/^(Key|Digit)/,'');

// IDs persistidos: mantenha a ordem das faixas publicadas; acrescente novas no final.
const musicTracks=[["nouvelle vague.","oji"],["(esperanza) linda aflição.","oji"],["Sax and Piano","Maarten Schellekens"],["2 (jazz)","HoliznaCC0"],["Find Yours Dreams","Art Flower"],["in the morning","oji"],["Classic","HoliznaCC0"],["Night Driving","HoliznaCC0"],["Dream Pop","HoliznaCC0"],["Make Funk","HoliznaCC0"],["Senhor Cachecol's Café","Orbital Animals"],["Bolotinha in Space","Orbital Animals"],["Midnight at the Ninho","Orbital Animals"],["Cosmic Feathers","Orbital Animals"],["Galinha Groove","Orbital Animals"],["Beyond the Orbit","Orbital Animals"]];
const settingsDefaults={keys:{...defaults},difficulty:'classic',quality:'auto',awardSound:true,lights:true,ambient:true,transition:true,reflectionHigh:35,reflectionPlus:65,sound:true,volume:60,musicVolume:35,track:"auto",musicEdition:0,musicResume:"auto",particles:true,guide:true,tracking:true,animation:2,resolution:'auto',customWidth:960,windowWidth:'auto',fpsLimit:'auto',showFPS:false,wasd:true,touchPad:false,showHitbox:false,tutorialDone:false,theme:'orbital',previousTheme:'orbital',tapFly:false,trail:'map'};
const secretList=[
 ['encore','Só mais uma!','Faça o Senhor Cachecol dançar, girar e agradecer.','🎩'],
 ['dream','Cinco minutinhos','Deixe o mascote dormir por 5 minutos com o menu visível.','🌙'],
 ['line','Por um fio','Passe por 30 portais seguidos com uma vida.','❤️'],
 ['cosmos','Passaporte carimbado','Complete portais nos 12 mapas em uma partida.','🌌'],
 ['banana5','Casca grossa','Escorregue 5 vezes e atravesse mais um portal na mesma partida.','🍌'],
 ['century','Gravidade? Que gravidade?','Passe 100 portais sem usar poderes.','🪽'],
 ['ice','Pista de patinação','Passe pelos 6 portais dos Picos de Gelo com o Ganso Radical.','⛸️'],
 ['echo','Sinal do espaço','Pegue as 3 estrelas de uma passagem pela Órbita Estelar.','🪐'],
 ...(account?[]:[
  ['jazz','Jazz no Ninho','Assista ao show inteiro de Sax and Piano.','🎷'],
  ['solo','No meio do solo?!','Cutuque o Senhor Cachecol durante o show.','🎹'],
  ['vigia','A guardiã do Ninho','Acenda o sinal da Galinha Batman no menu.','🌘']
 ]),
 ['master','Mestre da Órbita','Descubra os 8 segredos originais.','👑']
];
const originalSecrets=secretList.slice(0,8).map(([id])=>id);
const freshProfile=()=>({...(newEconomy?{economyStars:0}:{}),eggs:0,dry:0,secrets:[],best:0,classicBest:0,turboBest:0,stars:0,runs:0,total:0,visited:[],ach:[],skin:0,map:-1,tokens:0,tokensEarned:0,oldTotal:0,oldStars:0,inventory:{rage:0,speed:0,mini:0,slow:0},broken:0,purchases:0,powersUsed:0,assistedBest:0,lastRewardLevel:1,rewardDebt:0,spent:0});
const scope=(typeof location==='undefined'?'/':location.pathname.replace(/index\.html$/,'').replace(/\/?$/,'/'));
if(account&&root.dataset.cloud){const raw=root.dataset.cloud;memory4.set('orbital-animals-save-v3.1:'+scope+account,raw);memory4.set('orbital-animals-save-v3.1:'+scope+account+':backup',raw)}
const saveKey='orbital-animals-save-v3.1:'+scope+account,backupKey=saveKey+':backup',settingsKey='orbital-animals-settings-v3.1:'+scope;
const legacyKey='bichos-orbita-v1',legacySettingsKey='orbital-animals-settings-v2';
const isRecord=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const int=(v,max=1000000000)=>Number.isSafeInteger(v)&&v>=0&&v<=max;
// Purchase prices are also used when verifying the persisted expense ledger.
const trailCatalog={
 bubble:{name:'Bolhas',price:90,colors:['#7decff','#bdafea','#9affe3'],bg:'#174157'},
 love:{name:'Carinho',price:130,colors:['#ff809e','#ffb0e8','#ffceaf'],bg:'#663250'},
 notes:{name:'Jazz',price:180,colors:['#ffdb89','#faac65','#fff0ba'],bg:'#603950'},
 comet:{name:'Cometa',price:240,colors:['#ad93ff','#8ce9ff','#fff3a5'],bg:'#443377'}
};
const previousPrices={rage:30,speed:18,mini:45,slow:26};
const prices=newEconomy?{rage:58,speed:24,mini:48,slow:34}:previousPrices;
const starTokenReward=newEconomy?2:4;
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
  if((legacy||k==='slow'&&!own(raw,'oldTotal'))&&v===undefined)continue;
  if(!int(v,99))return null;p.inventory[k]=v;
 }
 p.oldTotal=own(raw,'oldTotal')?raw.oldTotal:p.total;
 p.oldStars=own(raw,'oldStars')?raw.oldStars:p.stars;
 if(!int(p.oldTotal,p.total)||!int(p.oldStars,p.stars)||p.stars-p.oldStars>p.total-p.oldTotal)return null;
 const lv=getLevel(p),base=p.total+p.oldTotal+p.stars*4-p.oldStars;
 // Checkpoint: stars earned before V4.4.4 retain their original value.
 // The authenticated/legacy economy still uses the previous server contract.
 const hasEconomy=newEconomy&&own(raw,'economyStars');
 if(hasEconomy&&(!int(raw.economyStars,p.stars)||raw.economyStars<p.oldStars))return null;
 if(newEconomy)p.economyStars=hasEconomy?raw.economyStars:p.stars;
 const starAdjustment=hasEconomy?2*(p.stars-p.economyStars):0;
 if(legacy&&!own(raw,'tokens')){p.tokens=p.tokensEarned=base;p.lastRewardLevel=lv;}
 if(p.lastRewardLevel<1||p.lastRewardLevel>lv)return null;
 const expected=base+(p.lastRewardLevel-1)*5-starAdjustment;
 if(legacy){p.rewardDebt=expected-p.tokensEarned;p.spent=p.tokensEarned-p.tokens;}
 if(!int(p.rewardDebt,10000000000)||p.rewardDebt%5!==0||p.rewardDebt>(p.lastRewardLevel-1)*5||p.tokensEarned!==expected-p.rewardDebt)return null;
 if(p.tokens>p.tokensEarned||p.spent!==p.tokensEarned-p.tokens||p.spent<0)return null;
 const stock=Object.values(p.inventory).reduce((a,b)=>a+b,0);
 // Prior purchases may coexist with the new price table; old stock is not repriced.
 const minStockCost=Object.keys(previousPrices).reduce((a,k)=>a+previousPrices[k]*p.inventory[k],0);
 const maxStockCost=Object.keys(prices).reduce((a,k)=>a+(hasEconomy?prices[k]:previousPrices[k])*p.inventory[k],0);
 let powerSpent=p.spent;
 if(newEconomy&&own(raw,'trails')){
  const ids=raw.trails;
  if(!hasEconomy||!Array.isArray(ids)||ids.length>Object.keys(trailCatalog).length||
     new Set(ids).size!==ids.length||ids.some(id=>typeof id!=='string'||!own(trailCatalog,id)))return null;
  p.trails=ids.slice();
  for(const id of ids)powerSpent-=trailCatalog[id].price;
 }
 if(newEconomy&&own(raw,'cursors')){
  const c=raw.cursors,pr=cursorPrices;
  if(!hasEconomy||!Array.isArray(c)||c.length>Object.keys(pr).length||new Set(c).size!==c.length||c.some(id=>typeof id!=='string'||!own(pr,id)))return null;
  p.cursors=c.slice();
  for(const id of c)powerSpent-=pr[id];
 }
 if(p.purchases!==p.powersUsed+stock||p.broken>p.powersUsed*5||powerSpent<minStockCost+18*p.powersUsed||powerSpent>maxStockCost+(hasEconomy?Math.max(...Object.values(prices)):45)*p.powersUsed)return null;
 p.visited=Array.isArray(raw.visited)?[...new Set(raw.visited.slice(0,64).filter(i=>int(i,maps.length-1)))]:[];
 p.ach=Array.isArray(raw.ach)?[...new Set(raw.ach.slice(0,64).filter(x=>typeof x==='string'&&x.length<=32))]:[];
 if(own(raw,'eggs')&&!int(raw.eggs)||own(raw,'dry')&&!int(raw.dry,2))return null;
 p.eggs=raw.eggs??0;p.dry=raw.dry??0;
 p.secrets=secretList.slice(0,-1).map(s=>s[0]).filter(id=>Array.isArray(raw.secrets)&&raw.secrets.includes(id));
 if(originalSecrets.every(id=>p.secrets.includes(id)))p.secrets.push('master');
 {const sk=own(skinAlias,raw.skin)?skinAlias[raw.skin]:raw.skin,t=int(sk)?skins.find(x=>x.i===sk):null;p.skin=t&&t.req(p)?sk:0;}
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
function readRaw(){return [(store4||localStorage).getItem(saveKey)??null,(store4||localStorage).getItem(backupKey)??null];}
function equalRaw(a,b){return a[0]===b[0]&&a[1]===b[1];}
try{
 expectedRaw=readRaw();
 const entries=expectedRaw.map(decodeSave),valid=entries.filter(Boolean).sort((a,b)=>b.rev-a.rev);
 if(valid.length&&!(valid.length===2&&valid[0].rev===valid[1].rev&&valid[0].data!==valid[1].data)){
  profile=valid[0].profile;revision=valid[0].rev;lastPayload=valid[0].data;
  if(newEconomy&&!own(JSON.parse(lastPayload),'economyStars')){
   try{const key=saveKey+':pre-economy-v444';if(localStorage.getItem(key)==null)localStorage.setItem(key,JSON.stringify({version:1,rev:revision,data:lastPayload,sum:checksum(revision+'|'+lastPayload)}));}catch{}
  }
  if(valid.length!==2||entries[0].rev!==entries[1].rev)saveNotice='Uma cópia do progresso foi recuperada. O jogo verificou o save disponível.';
 }else if(expectedRaw.some(v=>v!==null)){saveBlocked=true;resetAllowed=true;saveNotice='Progresso local inválido ou inconsistente. O original foi preservado. Treino disponível; reinicie o progresso somente se desejar.';}
 else{
  const old=(store4||localStorage).getItem(legacyKey);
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
let localFiles=[],localURL='',localIndex=-1,localResume='auto';
function trailAllowed(t){return !!profile.trails?.includes(t)||t==='map'||t==='gold'&&profile.secrets.length>=6||t==='aurora'&&profile.secrets.length>=2}
// A one-off season, using Brasília time even on devices in other zones.
const standardThemes=['orbital','oceano','floresta','sorvete','noturno','solar'];
const adventStart=Date.UTC(2026,11,23,3),adventEnd=Date.UTC(2027,0,7,3);
function christmasOpen(now=Date.now()){return now>=adventStart&&now<adventEnd}
function chooseTheme(name){
 if(name==='natal'&&settings.theme!=='natal')settings.previousTheme=settings.theme;
 settings.theme=name;
 applySettings();
}
function updateSeason(){
 const open=christmasOpen(),active=settings.theme==='natal';
 $('oa-natal-option').disabled=$('oa-natal-option').hidden=!open;
 $('oa-natal-shortcut').hidden=!open;
 $('oa-natal-shortcut').setAttribute('aria-pressed',String(active));
 $('oa-natal-label').textContent=active?'Sair do Natal':'Natal';
}
function normalizeSettings(){
 if(!standardThemes.includes(settings.previousTheme))settings.previousTheme='orbital';
 if(settings.theme==='natal'&&!christmasOpen())settings.theme=settings.previousTheme;
 if(!validKeys(settings.keys))settings.keys={...defaults};
 for(const [k,values] of Object.entries({theme:[...standardThemes,'natal'],difficulty:['practice','classic','turbo'],quality:['auto','batata','low','medium','high','plus'],resolution:['auto','640','960','1280','1600','1920','custom'],windowWidth:['auto','640','800','960','1280','1440'],fpsLimit:['auto','30','60','120']}))if(!values.includes(settings[k]))settings[k]=settingsDefaults[k];
 settings.animation=[0,1,2,3].includes(settings.animation)?settings.animation:2;
 settings.customWidth=Number.isFinite(settings.customWidth)?Math.max(480,Math.min(1920,Math.round(settings.customWidth/16)*16)):960;
 if(!trailAllowed(settings.trail))settings.trail='map';
 const musicModes=[...(localFiles.length?['local']:[]),'auto','random','calm','jazz','indie','instrumental','vocal','originals',...musicTracks.map((_,i)=>String(i))];
 // Fixed tracks from the old synthesized edition no longer have equivalents.
 if(settings.musicEdition!==1){if(/^\d+$/.test(settings.track))settings.track='auto';settings.musicEdition=1;}
 if(!['off',...musicModes].includes(settings.track))settings.track='auto';
 if(!musicModes.includes(settings.musicResume))settings.musicResume='auto';
 settings.musicVolume=Number.isFinite(settings.musicVolume)?Math.min(100,Math.max(0,settings.musicVolume)):35;
 settings.volume=Number.isFinite(settings.volume)?Math.max(0,Math.min(100,settings.volume)):70;
 for(const k of ['reflectionHigh','reflectionPlus']){
  settings[k]=Number.isFinite(settings[k])?Math.round(Math.max(0,Math.min(100,settings[k]))/5)*5:settingsDefaults[k];
 }
 for(const k of ['awardSound','lights','ambient','transition','tapFly','sound','particles','guide','tracking','showFPS','wasd','touchPad','showHitbox','tutorialDone'])if(typeof settings[k]!=='boolean')settings[k]=settingsDefaults[k];
}
normalizeSettings();
const modes={practice:{name:'TREINO',speed:5.25,max:7.0,acc:.075,extraGap:.9,spacing:15.0,gravity:8.5,flap:4.0},classic:{name:'CLÁSSICO',speed:6.4,max:8.85,acc:.09,extraGap:0,spacing:14,gravity:9.45,flap:4.35},turbo:{name:'TURBO',speed:7.65,max:10.35,acc:.12,extraGap:-.18,spacing:14,gravity:9.45,flap:4.35}};
let runMode=settings.difficulty,quality='medium',renderInterval=1000/60,accumulator=0,drawBudget=0,mapFlash=0,previousMap=null;
function resetFrameMeter(){drawBudget=renderInterval;fpsFrames=0;fpsStart=0;}
const powers={rage:{name:'Rage',icon:'🔥',price:prices.rage,duration:3,desc:'Fúria vermelha: atravessa e destrói até 5 portais em 3 s, sem colisão.'},speed:{name:'Velocidade',icon:'⚡',price:prices.speed,duration:4,desc:'Acelera o voo em 35% por 4 s. Ainda precisa desviar!'},mini:{name:'Hitbox',icon:'◉',price:prices.mini,duration:5,desc:'Reduz a área de colisão e o tamanho do bicho por 5 s.'},slow:{name:'Lento',icon:'⏱',price:prices.slow,duration:5,desc:'Reduz a velocidade dos portais em 32% durante 5 s.'}};
 let activePower=null,powerCooldown=0,runAssisted=false,playerX=0,sideV=0,heldKeys=new Set(),fpsStart=0,fpsFrames=0;
 const ranked=()=>runMode!=='practice'&&!saveBlocked&&!writerPending;
const xp=()=>profile.total+profile.stars*2;
// Legacy checkpoint stays in the checked save. New displayed milestones are slower.
function levelInfo(totalXP){
 let remaining=Math.max(0,totalXP),level=1;
 for(let cost=45;cost<120;cost+=15){let n=Math.min(5,Math.floor(remaining/cost));remaining-=n*cost;level+=n;if(n<5)return {level,current:remaining,need:cost};}
 return {level:level+Math.floor(remaining/120),current:remaining%120,need:120};
}
const level=()=>levelInfo(xp()).level;
function saveSettings(){try{localStorage.setItem(settingsKey,JSON.stringify({...settings,track:settings.track==="local"?localResume:settings.track,musicResume:settings.musicResume==="local"?localResume:settings.musicResume}))}catch(e){}}
const achievements=[{id:'first',icon:'🪽',n:'Saiu do ninho',desc:'Complete sua primeira partida',ok:p=>p.runs>=1},{id:'five',icon:'🥉',n:'Piloto iniciante',desc:'Passe 5 portais numa partida',ok:p=>p.best>=5},{id:'ten',icon:'🥈',n:'Domador do céu',desc:'Passe 10 portais numa partida',ok:p=>p.best>=10},{id:'fifteen',icon:'🦖',n:'O rei dos céus',desc:'Passe 15 portais numa partida',ok:p=>p.best>=15},{id:'twenty',icon:'🏅',n:'Voo lendário',desc:'Passe 20 portais numa partida',ok:p=>p.best>=20},{id:'thirty',icon:'🏆',n:'Ascensão zen',desc:'Passe 30 portais numa partida',ok:p=>p.best>=30},{id:'star',icon:'⭐',n:'Brilho inicial',desc:'Colete sua primeira estrela',ok:p=>p.stars>=1},{id:'star8',icon:'✨',n:'Colecionador',desc:'Colete 8 estrelas no total',ok:p=>p.stars>=8},{id:'star30',icon:'🌟',n:'Constelação',desc:'Colete 30 estrelas no total',ok:p=>p.stars>=30},{id:'maps',icon:'🗺️',n:'Explorador',desc:'Visite 5 mapas',ok:p=>p.visited.length>=5},{id:'tenruns',icon:'🔄',n:'Persistente',desc:'Complete 10 partidas',ok:p=>p.runs>=10},{id:'total50',icon:'🚀',n:'Correio intergaláctico',desc:'Passe 50 portais no total',ok:p=>p.total>=50},
{id:'allmaps',icon:'🌍',n:'Turista interplanetário',desc:'Visite 7 mapas',ok:p=>p.visited.length>=7},
{id:'turbo10',icon:'⚡',n:'Modo foguete',desc:'Passe 10 portais no Turbo',ok:p=>p.turboBest>=10},
{id:'level5',icon:'🎉',n:'Bicho graduado',desc:'Alcance o nível 5',ok:()=>level()>=5},
{id:'total100',icon:'👑',n:'Mestre da órbita',desc:'Passe 100 portais no total',ok:p=>p.total>=100},
 {id:'token100',icon:'✦',n:'Magnata dos bichos',desc:'Ganhe 100 tokens no total',ok:p=>p.tokensEarned>=100},
 {id:'shop',icon:'🛒',n:'Primeira comprinha',desc:'Compre um poder',ok:p=>p.purchases>=1},
 {id:'rage5',icon:'🔥',n:'Demolidor orbital',desc:'Destrua 5 portais com Rage',ok:p=>p.broken>=5},
 {id:'powers10',icon:'⚡',n:'Energia caótica',desc:'Use 10 poderes',ok:p=>p.powersUsed>=10},
 {id:'level10',icon:'🌟',n:'Veterano estelar',desc:'Alcance nível 10',ok:()=>level()>=10},
 {id:'galaxy',icon:'🌌',n:'Volta ao universo',desc:'Visite os 12 mapas',ok:p=>p.visited.length>=12},{id:'collector100',icon:'💫',n:'Via Láctea',desc:'Colete 100 estrelas',ok:p=>p.stars>=100},{id:'collection',icon:'🐾',n:'Zoológico completo',desc:'Desbloqueie todas as skins',ok:p=>skins.every(s=>s.req(p))}];
const progress4=(p,key)=>key==='visited'?p.visited.length:p[key];
const paths4=[
'M31 4L12 28H23L17 44L37 17H26Z',
'M5 29L23 10L44 29L31 24L24 42L18 24Z',
'M5 6L21 9L9 21Z M43 6L27 9L39 21Z M5 42L21 39L9 27Z M43 42L27 39L39 27Z',
'M12 6H36Q36 18 26 24Q36 30 36 42H12Q12 30 22 24Q12 18 12 6Z',
'M8 24Q2 11 12 8Q19 5 24 15Q30 5 37 9Q47 14 39 26L24 41Z',
'M6 15L16 21L24 7L32 21L42 15L38 36H10Z',
'M24 4L31 17L45 20L34 30L37 44L24 37L11 44L14 30L3 20L17 17Z',
'M9 22L24 4L39 22L24 44Z'];
function badge(n){
 const c=document.createElement('canvas');c.width=c.height=96;let b=c.getContext('2d');b.scale(2,2);
 const g=b.createLinearGradient(0,0,40,48);g.addColorStop(0,'#fffada');g.addColorStop(.55,['#ff8960','#ffe27a','#79ead1','#a7c4ff','#ff8eb4','#ffc255','#fff065','#bda3ff'][n%8]);g.addColorStop(1,'#8956bb');
 if(typeof Path2D!=='undefined'){const p=new Path2D(paths4[n%8]);b.lineJoin='round';b.lineWidth=4;b.strokeStyle='#28183b';b.stroke(p);b.fillStyle=g;b.fill(p);b.lineWidth=1.25;b.strokeStyle='#fff8';b.stroke(p)}
 else {b.fillStyle=g;b.fillRect(10,10,28,28)}return c
}
// Silhueta e gravação em uma grade de 48 unidades. O ID mantém o desenho
// estável ao filtrar, ordenar ou ocultar as conquistas do show.
const medalArt={
 first:['#ffad87','M6 27Q7 10 24 4Q41 10 42 27L35 23L30 28L24 23L18 28L12 23ZM5 31L12 28L18 33L24 28L30 33L36 28L43 31Q39 44 24 44Q9 44 5 31Z','M17 16v1M31 16v1M22 19l2 2 2-2'],
 five:['#81eac5','M4 20L43 5L30 43L21 28L10 35L12 24Z','M12 24L35 12L21 28'],
 ten:['#8cceff','M11 40A8 8 0 0 1 10 24Q11 13 22 15Q26 3 36 7Q43 10 40 22Q50 34 37 40Z','M16 30L25 21L34 30M25 22V36'],
 fifteen:['#ffd16b','M4 13L15 21L24 5L33 21L44 13L39 39H9Z','M10 33H38M24 19L28 24L24 29L20 24Z'],
 twenty:['#ff8ca4','M12 4L24 17L36 4H44L33 22A14 14 0 1 1 15 22L4 4Z','M16 21Q24 15 32 21M24 24L26 28L31 29L27 32L28 37L24 34L20 37L21 32L17 29L22 28Z'],
 thirty:['#ffd883',
  'M10 5H38V9H45Q45 24 33 26Q30 30 26 30V35L34 38V43H14V38L22 35V30Q18 30 15 26Q3 24 3 9H10Z '+
  'M8 13Q9 19 13 20L11 13Z M40 13H37L35 20Q39 19 40 13Z',
  'M24 10Q25 16 31 17Q25 18 24 24Q23 18 17 17Q23 16 24 10ZM15 38H33'],
 star:['#ffec78',paths4[6]],
 star8:['#95edff','M17 11Q19 25 31 28Q19 30 17 44Q14 30 3 28Q14 25 17 11ZM33 3Q35 12 43 14Q35 16 33 25Q31 16 24 14Q31 12 33 3ZM38 30L43 36L38 42L33 36Z'],
 star30:['#bfabff','M4 12L11 5L18 12L12 20ZM26 32L34 23L43 32L34 41ZM4 36L9 30L14 36L9 42ZM31 11L37 4L44 11L37 18Z M10 16L13 16L11 32L8 32ZM15 11H35V14H15ZM13 34L29 31V34L13 37ZM36 14H39L37 28H34Z'],
 maps:['#84f0bb','M4 11L17 5L31 11L44 5V37L31 43L17 37L4 43Z','M17 6V36M31 12V41M8 24L13 17M21 21L27 27M35 23L40 15'],
 tenruns:['#9bcafa','M34 13A15 15 0 0 0 9 22L3 21A21 21 0 0 1 38 8L43 4V21H26ZM14 35A15 15 0 0 0 39 26L45 27A21 21 0 0 1 10 40L5 44V27H22Z'],
 total50:['#ffb3c9','M5 10H43V38H5Z','M6 12L24 27L42 12M6 36L18 23M42 36L30 23'],
 allmaps:['#76e1cd','M4 24A20 20 0 1 0 44 24A20 20 0 1 0 4 24Z','M24 5C10 13 10 35 24 43C38 35 38 13 24 5ZM5 24H43M9 13Q24 17 39 13M9 35Q24 31 39 35'],
 turbo10:['#ff915f','M5 27L12 17L20 17Q27 5 43 5Q43 21 31 28V36L21 43L19 33L15 29ZM4 44Q5 34 11 34Q15 42 4 44Z','M15 28L20 17M20 33L31 28M26 17A5 5 0 1 0 36 17A5 5 0 1 0 26 17Z'],
 level5:['#b6b8ff','M3 18L24 6L45 18L38 22V35Q24 43 10 35V22Z','M10 22L24 29L38 22M43 20V33'],
 total100:['#82d9ff','M37 14A16 16 0 1 1 11 34Q-5 39 9 24A16 16 0 0 1 37 14Q53 9 39 24Z','M9 25Q-1 42 33 23Q47 14 37 15M13 35Q29 32 39 24'],
 token100:['#ffc663','M10 14Q10 5 24 5Q38 5 38 14V32Q38 42 24 42Q10 42 10 32Z','M11 14C11 23 37 23 37 14M11 21C11 30 37 30 37 21M11 28C11 37 37 37 37 28M20 13L25 11'],
 shop:['#f9aece','M9 15H39L43 42H5ZM15 15V12A9 9 0 0 1 33 12V15H28V12A4 4 0 0 0 20 12V15Z','M16 21V22M32 21V22M18 29Q24 36 30 29'],
 rage5:['#ff835d','M23 4Q37 12 33 22Q37 20 38 15Q54 42 24 44Q1 43 9 20Q11 24 16 24Q14 15 23 4Z','M16 41Q13 34 24 25Q34 34 31 41'],
 powers10:['#ffe679','M28 3L10 27H21L17 45L38 17H27ZM4 8L12 13L9 17ZM36 35L41 31L44 41Z'],
 level10:['#90e5d3','M24 4L42 10V23Q41 36 24 44Q7 36 6 23V10Z','M24 12L27 19L35 20L29 26L30 33L24 29L18 33L19 26L13 20L21 19Z'],
 galaxy:['#cb9dff','M43 25Q30 49 12 39Q2 32 8 22Q6 34 17 32Q31 30 29 21Q27 16 21 18Q31 9 40 15Q46 20 43 25ZM5 19Q17 -1 36 8Q22 8 17 18Q13 27 22 27Q13 33 7 29Q2 26 5 19Z'],
 collector100:['#83caff','M6 42L22 21L23 12L30 13L35 5L38 13L45 15L39 21L39 30L31 27L25 31Z M4 26L15 14L18 18ZM22 44L33 32L37 36Z','M22 21L31 27'],
 collection:['#ff95b5','M9 34Q9 28 19 22Q24 18 29 22Q39 28 39 34Q38 43 29 40Q24 38 19 40Q10 43 9 34ZM12 10A5 7 0 1 0 22 10A5 7 0 1 0 12 10ZM26 10A5 7 0 1 0 36 10A5 7 0 1 0 26 10ZM3 21A4 6 0 1 0 11 21A4 6 0 1 0 3 21ZM37 21A4 6 0 1 0 45 21A4 6 0 1 0 37 21Z'],
 skinbanana:['#ffed77','M5 29Q30 40 33 8L40 5L39 13Q48 44 19 42Q6 41 5 29Z','M11 35Q35 40 38 15M32 11L39 13'],
 skingalo:['#b7e886','M23 12Q15 3 7 6Q10 15 19 15Q16 21 10 25Q-2 44 24 44Q48 44 38 25Q32 20 31 15Q30 12 27 12L32 5L27 3Z','M17 28v1M30 28v1M21 32l3 3 3-3'],
 skincavalo:['#ffba70','M6 8L17 5L19 14Q8 34 24 34Q40 34 29 14L31 5L42 8L40 14Q52 44 24 44Q-4 44 8 14Z','M8 14L18 12M30 12L40 14M10 23V24M38 23V24M14 34L15 35M34 34L33 35'],
 jet4:['#ff8c86','M4 34A21 21 0 1 1 44 34L36 33A13 13 0 1 0 12 33ZM19 35L35 19L28 38Q22 45 19 35Z','M24 9V14M10 16L14 20M38 16L34 20'],
 bank4:['#fbd16d','M5 19Q5 8 16 8H32Q43 8 43 19V40H5Z','M6 23H19V31H29V23H42M19 24V20H29V24M13 17V10M35 17V10'],
 rage4:['#ff945e','M9 17L21 5L43 25L30 38L22 30L10 43L4 37L17 24Z','M14 19L24 9M28 33L38 23'],
 sky4:['#88e4d3','M4 22A19 19 0 0 1 42 22V35H26V44H18V35H4Z','M5 35V20Q14 1 23 20V35M8 24H18M28 25V12H38V18H28'],
 nova4:['#ff9ccd','M24 3L28 15L42 6L34 20L45 24L34 28L42 42L28 33L24 45L20 33L6 42L14 28L3 24L14 20L6 6L20 15Z','M24 18L29 24L24 30L19 24Z'],
 encore:['#bfacff','M8 7H40L35 31Q53 34 39 40Q24 44 9 40Q-5 34 13 31Z','M12 23Q24 27 36 23M13 31Q24 35 35 31'],
 dream:['#93c2ff','M27 4C-4 4 -3 44 24 44Q39 44 44 28Q17 37 27 4ZM36 5L38 11L44 14L38 16L36 22L34 16L28 14L34 11Z'],
 line:['#ff829d',paths4[4],'M7 22H16L21 16L26 30L30 22H41'],
 cosmos:['#7ed6eb','M9 5H36Q40 5 40 9V39Q40 43 36 43H9Z','M14 7V41M19 34H35M19 20A8 8 0 1 0 35 20A8 8 0 1 0 19 20ZM19 20H35M27 12Q21 20 27 28Q33 20 27 12'],
 banana5:['#ffda70','M21 7H28L27 18Q29 27 44 30Q40 39 26 30L21 43L13 39L20 29Q12 34 4 28Q16 26 21 17Z','M21 14H27M21 22L20 28M26 22V30'],
 century:['#8fe5ef','M5 39Q23 3 43 4Q44 24 12 40L4 44Z','M8 40L35 12M20 27V18M26 21H35M17 30H24'],
 ice:['#a0d6ff','M7 5H23L25 18Q27 22 38 22Q45 22 43 33H7ZM10 33H15V38H31V33H36V38L43 36Q43 43 34 43H6V38H10Z','M16 12H23M17 18H25M19 24H28'],
 echo:['#a9e996','M5 15L33 39Q13 49 5 15ZM15 42L22 32L26 36L27 44H13ZM18 19L20 14L25 18L21 23ZM20 4Q41 4 44 26L39 26Q37 10 20 9ZM29 16Q35 19 35 26L30 27L26 20Z'],
 jazz:['#ffc466','M16 7Q31 0 34 13L37 30Q40 44 23 44Q10 44 9 30L4 24L23 20L19 29Q19 36 24 35Q29 35 27 28L26 13L17 12Z','M10 30L19 28M28 17L34 16M29 23L35 22'],
 vigia:['#95d5ff','M27 5A19.5 19.5 0 1 0 43 30A16 16 0 0 1 27 5Z M36 5L38 12L44 14L38 16L36 23L34 16L28 14L34 12Z'],
 solo:['#cebeff','M4 10H44V38H4Z','M14 11V37M24 11V37M34 11V37M12 11V24H16V11M32 11V24H36V11'],
 master:['#ffd079','M24 2L30 9L40 8L39 18L46 24L39 30L40 40L30 39L24 46L18 39L8 40L9 30L2 24L9 18L8 8L18 9Z','M12 19L19 23L24 15L29 23L36 19L33 31H15Z']
};
function achievementIcon(a,inline=false){
 const art=medalArt[a.id];
 if(!art||typeof Path2D==='undefined')return document.createTextNode(a.icon||'✦');
 const [color,shape,detail]=art;
 const c=document.createElement('canvas');
 c.width=c.height=96;
 if(inline){
  c.className='oa-ui-icon';
  c.style.aspectRatio='1';
 }else{
  c.style.width=c.style.height='34px';
  c.style.display='block';
 }
 c.setAttribute('aria-hidden','true');
 const ctx=c.getContext('2d'),outline=new Path2D(shape);
 ctx.scale(2,2);
 const glow=ctx.createLinearGradient(6,1,35,47);
 glow.addColorStop(0,'#fffada');glow.addColorStop(.56,color);glow.addColorStop(1,'#8956bb');
 ctx.lineJoin=ctx.lineCap='round';
 ctx.lineWidth=4;ctx.strokeStyle='#28183b';ctx.stroke(outline);
 ctx.fillStyle=glow;ctx.fill(outline);
 ctx.lineWidth=1.15;ctx.strokeStyle='#fff9';ctx.stroke(outline);
 if(detail){ctx.lineWidth=2.8;ctx.strokeStyle='#342246da';ctx.stroke(new Path2D(detail))}
 return c;
}
for(const [id,n,label,key,goal] of [['skinbanana','Primeira bicada · Galinha Banana HD','portais atravessados','total',3],
 ['skingalo','Pera aí! · Galopêra','estrelas coletadas','stars',8],
 ['skincavalo','Galope nas nuvens · Cavalelha','mapas visitados','visited',5],
 ['jet4','Sem freio','portais no recorde Turbo','turboBest',18],['bank4','Tesouro da Lua','tokens acumulados','tokensEarned',500],['rage4','Desmonta-tudo','portais quebrados','broken',20],['sky4','Entrega expressa','portais atravessados','total',250],['nova4','Supernova','estrelas coletadas','stars',200]]){
 achievements.push({id,n,desc:goal+' '+label,key,goal,ok:p=>progress4(p,key)>=goal})
}
for(const [id,n,desc,icon] of secretList)achievements.push({id,n,desc,icon,secret:true,ok:p=>p.secrets.includes(id)});
let lineCount=0,slips=0,sectorStars=0,runEggs=0,combo='',napTime=0;
function reveal(id){
 if(profile.secrets.includes(id)||!canWrite())return;
 profile.secrets.push(id);
 if(!profile.secrets.includes('master')&&originalSecrets.every(key=>profile.secrets.includes(key)))profile.secrets.push('master');
 checkAchievements();
 if(root.dataset.screen==='menu'){
  $('oa-planet-help').classList.add('discovery');
  window.setTimeout(()=>$('oa-planet-help').classList.remove('discovery'),2400);
 }
}
function localChest(){
 if(!ranked()||mission)return;
 // Independent cosmetic progress only. Never sent to the vault verifier.
 if(profile.dry<2&&Math.random()>=.4){profile.dry++;save();return}
 profile.dry=0;
 const amount=Math.min(1000000000-profile.eggs,1+Math.floor(Math.random()*8));
 profile.eggs+=amount;runEggs+=amount;
 const note=$('oa-toast').textContent;
 checkAchievements();notify(note+' · +'+amount+' 💎 Cristais');
}
function el4(tag,label,cls){let e=document.createElement(tag);if(label!=null)e.textContent=label;if(cls)e.className=cls;return e}
function meter4(val,max){const bar=el4('progress');bar.max=max;bar.value=Math.min(max,val);return bar}
const petEmoji4={Pintinho:'🐤',Galo:'🐓',Galinha:'🐔',Coruja:'🦉',Cachorro:'🐶',Gato:'🐱',Cavalo:'🐴'};
function petImage4(p){
 if(!connected||!account||!p.photo)return null;
 if(!petPhotos4.has(p.id)){
  const im=new Image();petPhotos4.set(p.id,im);
  im.onload=()=>{if(petPhotos4.get(p.id)===im)renderPets()};
  im.src='/api/pet-photo/'+encodeURIComponent(p.id);
 }
 return petPhotos4.get(p.id);
}
function paintDiscordPet4(c,p,x,y,s){
 if(!p)return;
 const im=petImage4(p),r=s*.47;
 c.save();c.translate(x,y);c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fillStyle='#2e2547';c.fill();c.clip();
 if(im&&im.complete&&im.naturalWidth){const scale=Math.max(s/im.naturalWidth,s/im.naturalHeight);let w=im.naturalWidth*scale,h=im.naturalHeight*scale;c.drawImage(im,-w/2,-h/2,w,h)}
 else{c.font=Math.floor(s*.6)+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(petEmoji4[p.animal]||'🐾',0,0)}
 c.restore();c.save();c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.lineWidth=Math.max(1,s*.035);c.strokeStyle='#fbe3a4';c.stroke();c.restore();
}
function activeDiscordPet4(){
 return connected&&account&&petReady4&&Date.now()<=petLease4?discordPets4.find(p=>p.equipped===true):null;
}
function renderPets(){
 const box=$('oa-pets');box.replaceChildren();
 if(root.dataset.screen!=='collection'||$('oa-pets-panel').hidden)return;
 if(!connected||!account){
  const card=el4('div',null,'oa-pet-gate');
  card.append(el4('h3','🔒 Conecte sua conta do Discord'),el4('p','Seus pets do Galopeirando aparecem aqui após o login. Eles são adotados no Projeto Ovinhos, dentro do Nosso Ninho.'));
  const url=connected?'/login':(/^https:\/\/[a-z0-9.-]+\/?$/i.test(root.dataset.online||'')?root.dataset.online:null);
  if(url){const link=el4('a','Entrar com Discord','oa-main-button oa-discord');link.href=url;card.append(link)}
  else card.append(el4('small','A edição conectada ainda precisa ser configurada. Você pode continuar jogando como visitante, com todas as skins.'));
  box.append(card);return
 }
 if(!petReady4||!discordPets4.length||Date.now()>petLease4){
  box.append(el4('p',Date.now()>petLease4&&petReady4?'Atualizando a sua coleção…':petMsg4,'oa-pet-gate'));
  return
 }
 const list=[...discordPets4].sort((a,b)=>Number(b.equipped)-Number(a.equipped));
 for(const p of list){
  const on=p.equipped===true,card=el4('div',null,'oa-shop-card nest'+(on?' chosen':'')),c=el4('canvas');c.width=c.height=176;
  paintDiscordPet4(c.getContext('2d'),p,88,88,166);
  const btn=el4('button',on?'Desequipar':'Equipar no Discord','primary');btn.disabled=petBusy4;
  btn.addEventListener('click',()=>equipDiscord4(on?null:p.id));
  card.append(c,el4('h3',p.name),el4('small',p.rarity+(on?' · Equipado':' · Na coleção')),el4('p','+'+p.bonus+' Ovinhos por voo diário validado'),btn);box.append(card)
 }
}

// Recalculate from validated stats, honoring previously earned milestones under legacy rules.
const priorAchievements=new Set(profile.ach);
profile.ach=achievements.filter(a=>a.ok(profile)||priorAchievements.has(a.id)&&(
 a.id==='level5'&&getLevel(profile)>=5||a.id==='level10'&&getLevel(profile)>=10||
 a.id==='collection'&&skins.filter(s=>s.i<22).every(s=>s.req(profile))
)).map(a=>a.id);
if(newEconomy)profile.ach.push(...[...priorAchievements].filter(id=>cursorAchievementIds.has(id)));
const preCursorKey=saveKey+':pre-cursors',restoreUndoKey=saveKey+':before-cursor-restore';
function recoveryCandidate(undo=false){
 if(account)return null;
 try{
  if(!undo)return decodeSave(localStorage.getItem(preCursorKey));
  const pair=JSON.parse(localStorage.getItem(restoreUndoKey)||'null');
  return Array.isArray(pair)&&pair.length===2?pair.map(decodeSave).filter(Boolean).sort((a,b)=>b.rev-a.rev)[0]||null:null;
 }catch{return null}
}
function canRestore(undo=false){
 return !account&&!writerPending&&(!saveBlocked||resetAllowed)&&!!recoveryCandidate(undo);
}
function restoreCursorBackup(undo=false){
 if(!canRestore(undo))return;
 const candidate=recoveryCandidate(undo);
 const label=undo?'Desfazer a restauração e voltar ao progresso anterior?':'Restaurar o progresso de antes da primeira compra de cursor? Você voltará aos saldos, conquistas e partidas da época do backup.';
 if(!window.confirm(label+' O progresso atual será guardado em uma cópia de segurança.'))return;
 try{
  const pair=readRaw();
  if(!equalRaw(pair,expectedRaw)){blockSave('O save mudou. Recarregue antes de restaurar.');return;}
  if(!undo&&localStorage.getItem(restoreUndoKey)!==null){
   if(!window.confirm('Já existe uma cópia de uma restauração anterior. Substituir essa cópia pelo progresso atual?'))return;
  }
  localStorage.setItem(restoreUndoKey,JSON.stringify(pair));
  profile=candidate.profile;
  revision=Math.max(revision,candidate.rev);
  lastPayload=null;saveBlocked=false;resetAllowed=false;saveNotice='';
  if(save())location.reload();
 }catch{blockSave('Não foi possível guardar a cópia de segurança. Nenhuma restauração será iniciada.');}
}
function showSaveNotice(){
 const b=$('oa-save-banner');b.hidden=!saveNotice&&!writerPending;
 $('oa-save-message').textContent=writerPending?'Verificando o progresso local…':saveNotice;
 $('oa-save-reset').hidden=!resetAllowed||writerPending;
 $('oa-save-restore').hidden=!canRestore();
 $('oa-save-undo').hidden=!canRestore(true);
}

function blockSave(message){
 saveBlocked=true;resetAllowed=false;saveNotice=message;showSaveNotice();
 if((status==='playing'||status==='recovering')&&runMode!=='practice')pause();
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
  (store4||localStorage).setItem(saveKey,raw);(store4||localStorage).setItem(backupKey,raw);
  expectedRaw=[raw,raw];lastPayload=data;revision=next;if(account){pending4=raw;sync4()}return true;
 }catch(e){blockSave('Falha ao gravar o progresso. Uma cópia válida pode estar disponível; recarregue antes de continuar.');return false;}
}

let status='menu',score=0,runStars=0,curMap=profile.map<0?0:profile.map,mapStart=curMap,time=0,y=3.45,v=0,gates=[],parts=[],road=0,last=0,clock=0,toastUntil=0,sound=settings.sound,audio=null,bank=0,lastFlap=0,recentSkinCount=skins.filter(s=>s.req(profile)).length;
let idSeq=0,visitedInRun=new Set();const rand=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const shadeCache=new Map();
function shade(hex,f){const key=hex+'|'+f;const hit=shadeCache.get(key);if(hit)return hit;let v=parseInt(hex.slice(1),16),col='#'+[16,8,0].map(k=>clamp(Math.round(((v>>k)&255)*f),0,255).toString(16).padStart(2,'0')).join('');if(shadeCache.size>=512)shadeCache.clear();shadeCache.set(key,col);return col;}
// Rádio Orbital: gravações independentes CC0 e faixas originais; um elemento de áudio.
// A map change affects only the next choice, not the currently playing song.
const musicGroups={
 random:musicTracks.map((_,i)=>i),
 calm:[0,1,2,3,7,8,10,11,12,13],
 jazz:[0,1,2,3,4,9,10,12,14],
 indie:[4,5,6,7,8,11],
 instrumental:[2,3,4,6,7,8,9,10,11,12,13,14,15],
 vocal:[0,1,5],
 originals:[10,11,12,13,14,15]
};
const music=typeof window.Audio==='function'?new window.Audio():null;
let unlocked=false,selected=-1,musicMode='',mix=0,failed=false,loadTimer=0,pendingSrc='',musicSerial=0,playPending=false;
const playedMusic=new Set();
// A separate, temporary player leaves even a local file at its exact position.
// Only the current session may resume the radio or award the full performance.
let concert=null, scoldUntil=0;
// Menu secrets use a native modal. Only the night watch takes over the music.
const night=$('oa-night'), film=$('oa-film'), logo=$('oa-logo-secret');
const shorts=[
 ['gato','Eu? Derrubei nada.'],
 ['treino','Só mais uma série'],
 ['banho','Pós-treino']
];
let nightMode='',scorePlayer=null,aura=0,shortIndex=0,resumeShort=false;
let logoTaps=0,logoTimeout=0;
const watchLines=[
 'O crime não dorme. Ela também não.',
 'Tem penas. Não tem pena.',
 'O galinheiro está sob proteção.',
 'Até o galo espera ela cantar.'
];
function cueScore(){
 const player=scorePlayer;
 if(!player||document.hidden||player.ended||!player.paused)return;
 player.play().catch(()=>{}); // The signal can retry after autoplay was blocked.
}
function playShort(index){
 shortIndex=(index+shorts.length)%shorts.length;
 const [src,title]=shorts[shortIndex];
 $('oa-film-number').textContent='Cine Ninho  ·  0'+(shortIndex+1)+' / 0'+shorts.length;
 $('oa-film-title').textContent=title;
 film.setAttribute('aria-label',title);
 film.src='assets/cinema/'+src+'.mp4';
 film.muted=true;
 film.play().catch(()=>{}); // Native controls remain available.
}
function resetLogo(){
 window.clearTimeout(logoTimeout);logoTaps=0;logo.removeAttribute('data-taps');
}
function openNight(mode){
 if(nightMode||root.dataset.screen!=='menu'||$('oa-settings').open)return;
 resetLogo();endDrag();mascotHover=false;setMascotHelp(false);
 const watch=mode==='vigia';
 $('oa-watch').hidden=!watch;$('oa-cinema').hidden=watch;
 night.setAttribute('aria-labelledby',watch?'oa-watch-name':'oa-film-title');
 night.showModal();nightMode=mode;
 if(!watch){playShort(0);return}
 $('oa-watch-art').src='assets/galinha-batman.webp';
 $('oa-aura').textContent='Toque no sinal';
 aura=0;
 $('oa-watch-line').textContent=watchLines[0];
 playMusic();playConcert();
 if(music&&settings.musicVolume&&(settings.track!=='off'||concert)){
  scorePlayer=new window.Audio('assets/music/vigia.mp3');
  scorePlayer.volume=settings.musicVolume/100;
  cueScore();
 }
 if(!account)reveal('vigia');
}
function closeNight(){
 if(!nightMode)return;
 const watch=nightMode==='vigia';
 nightMode='';
 if(night.open)night.close();
 if(!watch){
  resumeShort=false;film.pause();film.removeAttribute('src');film.load();
  return;
 }
 if(scorePlayer){
  scorePlayer.pause();scorePlayer.removeAttribute('src');scorePlayer.load();scorePlayer=null;
 }
 if(concert)playConcert();else playMusic();
}
$('oa-moon').addEventListener('click',()=>openNight('vigia'));
$('oa-signal').addEventListener('click',()=>{
 if(nightMode!=='vigia')return;
 aura+=100;
 $('oa-aura').textContent='✦ +'+aura.toLocaleString('pt-BR')+' de aura';
 if(aura%500===0)$('oa-watch-line').textContent=watchLines[(aura/500)%watchLines.length];
 if(scorePlayer?.ended)scorePlayer.currentTime=0;
 cueScore();
});
$('oa-film-next').addEventListener('click',()=>playShort(shortIndex+1));
$('oa-film-prev').addEventListener('click',()=>playShort(shortIndex-1));
$('oa-film-replay').addEventListener('click',()=>{film.currentTime=0;film.play().catch(()=>{})});
$('oa-night-close').addEventListener('click',closeNight);
night.addEventListener('cancel',e=>{e.preventDefault();closeNight()});
night.addEventListener('close',()=>{if(!night.open)closeNight()});
night.addEventListener('click',e=>{
 if(e.target!==night)return;
 const b=night.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeNight();
});
document.addEventListener('visibilitychange',()=>{
 if(nightMode==='vigia'){
  if(document.hidden)scorePlayer?.pause();else cueScore();
 }else if(nightMode==='cinema'){
  if(document.hidden){resumeShort=!film.paused;film.pause()}
  else if(resumeShort){resumeShort=false;film.play().catch(()=>{})}
 }
});
function tapLogo(){
 if(!logoTaps)logoTimeout=window.setTimeout(resetLogo,2200);
 if(++logoTaps===3)openNight('cinema');
 else logo.setAttribute('data-taps',String(logoTaps));
}
logo.addEventListener('click',tapLogo);
logo.addEventListener('keydown',e=>{
 if(e.code!=='Space'&&e.code!=='Enter')return;
 e.preventDefault();e.stopPropagation();
 if(!e.repeat)tapLogo();
});

function jazzLabel(){
 const text=concert?'Encerrar show':'Jazz Night';
 $('oa-jazz-label').textContent=text;
 if(!concert)return;
 $('oa-now').textContent='Jazz Night · Sax and Piano · Maarten Schellekens';
 const b=$('oa-radio');
 b.textContent='♫ Sax and Piano · Encerrar';
 b.title='Encerrar o show e voltar à rádio';
 b.setAttribute('aria-label',b.title);
 $('oa-next-menu').disabled=$('oa-next-track').disabled=true;
}
function endConcert(complete=false,resume=true){
 const s=concert;if(!s)return;
 concert=null;s.serial++;
 s.player.pause();
 s.player.removeAttribute('src');s.player.load();
 $('oa-jazz').hidden=true;
 root.classList.remove('jazz-on','jazz-live','jazz-mad');
 scoldUntil=0;mascotHover=false;
 $('oa-jazz-status').textContent='';
 jazzLabel();musicLabel();
 if(resume)playMusic();
 if(complete&&!account)reveal('jazz');
}
function showJazzError(){
 endConcert();
 $('oa-jazz-status').textContent='Não foi possível iniciar o show. Tente de novo.';
}
function playConcert(){
 const s=concert;if(!s)return;
 const a=s.player;
 a.volume=settings.musicVolume/100;
 if(nightMode==='vigia'||document.hidden||!settings.musicVolume){
  s.serial++;s.pending=false;a.pause();
  if(!settings.musicVolume)$('oa-jazz-status').textContent='Show pausado · volume em zero';
  return;
 }
 if(!a.paused||s.pending||a.ended)return;
 $('oa-jazz-status').textContent='Afinando os instrumentos…';
 s.pending=true;
 const id=++s.serial;
 a.play().then(()=>{if(id===s.serial)s.pending=false},()=>{
  if(concert===s&&id===s.serial)showJazzError();
 });
}
function toggleJazz(){
 if(concert){endConcert();return}
 if(root.dataset.screen!=='menu'||$('oa-settings').open)return;
 setMascotHelp(false);
 if(!music||!settings.musicVolume){
  $('oa-jazz-status').textContent=music?'Aumente o volume da música em Áudio para começar.':'Áudio indisponível.';return;
 }
 endDrag();wakeMascot();clearMascotReaction();resetMascot();combo='';
 const a=new window.Audio(),s={player:a,serial:0,pending:false};
 concert=s;unlocked=true;
 playMusic();
 $('oa-jazz-status').textContent='Afinando os instrumentos…';
 root.classList.add('jazz-on');
 $('oa-jazz').hidden=false;
 jazzLabel();
 a.addEventListener('playing',()=>{
  if(concert!==s)return;
  root.classList.add('jazz-live');$('oa-jazz-status').textContent='';
 });
 for(const ev of ['waiting','pause'])a.addEventListener(ev,()=>{if(concert===s)root.classList.remove('jazz-live')});
 a.addEventListener('ended',()=>{if(concert===s&&a.ended)endConcert(true)});
 a.addEventListener('error',()=>{if(concert===s)showJazzError()});
 a.src='assets/music/oa2.mp3?v=4.4.1';
 playConcert();
}
function botherJazz(){
 if(!concert||concert.player.paused||performance.now()<scoldUntil)return;
 scoldUntil=performance.now()+1650;
 root.classList.add('jazz-mad');
 if(!account)reveal('solo');
}
$('oa-jazz-sax').addEventListener('pointerdown',e=>{e.preventDefault();botherJazz()});
$('oa-jazz-sax').addEventListener('keydown',e=>{
 if(e.code==='Space'||e.code==='Enter'){e.preventDefault();e.stopPropagation();if(!e.repeat)botherJazz()}
});
$('oa-jazz-sax').addEventListener('click',botherJazz);
$('oa-help-jazz').addEventListener('click',()=>{toggleJazz();$('oa-planet-help').focus({preventScroll:true})});
document.addEventListener('visibilitychange',playConcert);

if(music){
 music.loop=false;music.preload='none';
 music.addEventListener('error',()=>{if(music.getAttribute('src')){failed=true;playPending=false;musicLabel()}});
 music.addEventListener('ended',()=>{
  if(!concert&&!music.loop&&settings.track!=='off'&&settings.musicVolume>0&&!failed&&!pendingSrc)advanceMusic();
 });
}
function fixedTrack(t){return typeof t==='string'&&/^(?:0|[1-9]\d*)$/.test(t)&&Number(t)<musicTracks.length}
function localTitle(){return localFiles[localIndex]?.name.replace(/\.[^.]+$/,'')||'Minha playlist'}
function trackLabel(n){if(n===-2)return localTitle();return musicTracks[n]?musicTracks[n][0]+' · '+musicTracks[n][1]:'Selecione uma trilha'}
function musicLabel(){
 if(concert){jazzLabel();return}
 const t=settings.track, enabled=unlocked&&t!=='off'&&settings.musicVolume>0;
 $('oa-now').textContent=t==='off'?'Música desligada':failed?'Áudio indisponível · tente outra faixa':trackLabel(selected);
 const b=$('oa-radio');b.textContent=t==='off'?'♫ Ativar música':!enabled?'♫ Ouvir trilha':failed?'♫ Tentar novamente':'♫ '+(selected===-2?localTitle():musicTracks[selected]?.[0]||'Trilha')+' · Pausar';
 b.title=trackLabel(selected);b.setAttribute('aria-label',enabled&&!failed?'Pausar música — '+trackLabel(selected):'Ativar música');
 $('oa-next-menu').disabled=t==='off';$('oa-next-track').disabled=t==='off';
}
function canPlayMusic(){return nightMode!=='vigia'&&!concert&&!!music&&unlocked&&!document.hidden&&settings.track!=='off'&&settings.musicVolume>0;}
function playMusic(){
 if(!canPlayMusic()){window.clearTimeout(loadTimer);loadTimer=0;if(playPending){musicSerial++;playPending=false;}music?.pause();return}
 if(!music||failed)return;
 if(music.ended&&!music.loop&&!pendingSrc){advanceMusic();return}
 if(pendingSrc){
  if(!loadTimer){const serial=musicSerial;loadTimer=window.setTimeout(()=>{
   loadTimer=0;
   if(serial!==musicSerial||!canPlayMusic()||!pendingSrc)return;
   music.src=pendingSrc;pendingSrc='';playMusic();
  },150);}
  return;
 }
 if(music.paused&&music.getAttribute('src')&&!playPending){
  const serial=musicSerial;playPending=true;
  Promise.resolve(music.play()).then(()=>{if(serial===musicSerial)playPending=false}).catch(e=>{
   if(serial!==musicSerial)return;playPending=false;
   if(e.name==='NotAllowedError'){unlocked=false;musicLabel();}
   else if(e.name!=='AbortError'){failed=true;musicLabel();}
  });
 }
}
function setMusic(n){
 if(n===selected&&!failed&&n!==-2)return;
 selected=n;failed=false;mix=0;musicSerial++;playPending=false;
 if(music){
  window.clearTimeout(loadTimer);loadTimer=0;music.pause();music.volume=0;music.removeAttribute('src');music.load();
  if(localURL){URL.revokeObjectURL(localURL);localURL=''}
  if(n===-2){localURL=URL.createObjectURL(localFiles[localIndex]);pendingSrc=localURL}
  else pendingSrc='assets/music/oa'+n+'.mp3?v='+(n>=10?'4.9.1':'4.4.1');
 }
}
function chooseMusic(t){
 if(fixedTrack(t))return Number(t);
 const group=musicGroups[t]||musicGroups.random;
 // Play each track once before allowing repeats (within the chosen mode).
 let choices=group.filter(i=>!playedMusic.has(i)&&i!==selected);
 if(!choices.length){playedMusic.clear();choices=group.filter(i=>i!==selected);}
 if(!choices.length)choices=group;
 if(t==='auto'){
  const favorites=status==='menu'?[0,1,2,3,5,7,8,10,12]:runMode==='turbo'?[4,6,9,7,14,15]:[[0,1,3,10,12],[4,5,6,14],[7,8,9,11,15],[2,3,8,12,13],[7,8,0,11,13,15],[1,3,9,10,14],[4,6,9,14,15],[0,1,5,10,12],[6,9,4,11,14],[2,3,0,10,12],[5,6,9,11,14],[7,8,2,13,15]][curMap]||[0,1,2,3,10,12];
  const preferred=choices.filter(i=>favorites.includes(i));
  if(preferred.length)choices=preferred;
  // Stable, melodic entrance on first launch; subsequent choices shuffled.
  if(selected<0&&status==='menu'&&choices.includes(0))return 0;
 }
 return choices[Math.floor(Math.random()*choices.length)];
}
function selectMusic(n){setMusic(n);playedMusic.add(n);if(music)music.loop=fixedTrack(settings.track);musicLabel();playMusic();}
function soundtrack(){
 if(concert){jazzLabel();playConcert();return}
 const t=settings.track;
 if(t==='off'){musicLabel();playMusic();return}
 settings.musicResume=t;
 if(t==='local'&&localFiles.length){
  if(musicMode!=='local'||selected!==-2){musicMode='local';localIndex=Math.max(0,localIndex);selectMusic(-2)}
  else{musicLabel();playMusic()}
  return;
 }
 if(musicMode!==t||selected<0){
  musicMode=t;playedMusic.clear();selectMusic(chooseMusic(t));
 }else{if(music)music.loop=fixedTrack(t);musicLabel();playMusic();}
}
function advanceMusic(){
 if(concert)return;
 if(settings.track==='off')return;
 if(settings.track==='local'&&localFiles.length){localIndex=(localIndex+1)%localFiles.length;selectMusic(-2);return}
 if(fixedTrack(settings.track)){
  settings.track=String((selected+1)%musicTracks.length);$('oa-track').value=settings.track;
  soundtrack();saveSettings();
 }else selectMusic(chooseMusic(settings.track));
}
function fade(dt){
 if(!music||music.paused)return;
 const target=settings.musicVolume/100*((status==='paused'||$('oa-settings').open) ? .42 : status==='over' ? .56 : 1);
 mix+=Math.min(1,dt*6)*(target-mix);
 if(Math.abs(music.volume-mix)>.001)music.volume=mix;
}
function unlock(e){if(e.target===$('oa-radio')||e.target===$('oa-moon')||nightMode==='vigia')return;if(!unlocked){unlocked=true;soundtrack()}}
document.addEventListener('pointerdown',unlock);
document.addEventListener('keydown',unlock);
document.addEventListener('visibilitychange',playMusic);
$('oa-radio').addEventListener('click',()=>{
 if(concert){endConcert();return}
 const wasEnabled=unlocked&&settings.track!=='off'&&settings.musicVolume>0;
 unlocked=true;
 if(failed&&settings.track!=='off'){if(!settings.musicVolume)settings.musicVolume=35;setMusic(selected);applySettings();return}
 if(wasEnabled){settings.musicResume=settings.track;settings.track='off';}
 else{if(settings.track==='off')settings.track=settings.musicResume;if(!settings.musicVolume)settings.musicVolume=35;}
 applySettings();
});
for(const id of ['oa-next-menu','oa-next-track'])$(id).addEventListener('click',()=>{unlocked=true;advanceMusic()});
$('oa-track').addEventListener('change',e=>{
 endConcert(false,false);
 if(e.target.value==='local'&&settings.track!=='local'&&settings.track!=='off')localResume=settings.track;
 settings.track=e.target.value;applySettings()
});
$('local-files').addEventListener('change',e=>{
 const files=Array.from(e.target.files||[]);
 e.target.value='';
 if(!files.length)return;
 const valid=files.filter(f=>f.size>0&&f.size<=60*1024*1024&&/\.(mp3|m4a|ogg|oga|wav|flac|webm)$/i.test(f.name)&&(!f.type||f.type.startsWith('audio/'))).slice(0,30);
 if(!valid.length){$('local-info').textContent='Escolha um áudio compatível de até 60 MB.';return}
 endConcert(false,false);
 if(!['local','off'].includes(settings.track))localResume=settings.track;
 localFiles=valid;localIndex=0;musicMode='';unlocked=true;
 $('local-mode').disabled=false;$('local-clear').hidden=false;
 $('local-info').textContent=valid.length+' na fila · ordem de seleção'+(files.length>valid.length?' · '+(files.length-valid.length)+' ignorado(s)':'');
 settings.track='local';applySettings();
});
$('local-clear').addEventListener('click',()=>{
 endConcert(false,false);
 const muted=settings.track==='off';
 if(settings.track==='local'||muted&&settings.musicResume==='local'){settings.track=localResume;settings.musicResume=localResume;}
 if(muted){settings.track='off';if(selected===-2){setMusic(0);musicMode=''}}
 localFiles=[];localIndex=-1;
 $('local-mode').disabled=true;$('local-clear').hidden=true;$('local-info').textContent='';
 applySettings()
});
$('oa-mv').addEventListener('input',e=>{settings.musicVolume=Number(e.target.value);$('oa-mv-label').textContent=settings.musicVolume+'%';musicLabel();playMusic();playConcert();saveSettings()});
function beep(freq,d=.09,type='sine',gain=.07){
 if(!sound||settings.volume<=0||document.hidden)return;
 try{
  audio=audio||new (window.AudioContext||window.webkitAudioContext)();
  if(audio.state==='suspended')audio.resume();
  const phrases={1319:[659,830,988,1319],425:[330],630:[392,523,784],780:[660,880],1120:[987,1318,1661],740:[660,831,988],270:[392,311,247],155:[330,247,165],900:[523,659,784,1046],1050:[587,740,880,1175],890:[294,440,587,880],170:[150,85]};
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
function updateFullscreenLabel(){
 const button=$('oa-full');
 button.title=(document.fullscreenElement?'Sair da tela cheia':'Tela cheia')+' ('+keyLabel(settings.keys.full)+')';
 button.setAttribute('aria-label',button.title);
}
async function fullscreen(){
 if(status==='playing'||status==='recovering')pause();
 try{
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(root.requestFullscreen)await root.requestFullscreen();
  else throw Error();
 }catch{notify('Tela cheia indisponível. Tente F11.')}
}
actionButton('oa-full',fullscreen);
document.addEventListener('fullscreenchange',()=>{
 $('oa-full-icon').setAttribute('d',document.fullscreenElement?
  'M3 9H9V3M15 3V9H21M21 15H15V21M9 21V15H3':
  'M9 3H3V9M15 3H21V9M21 15V21H15M9 21H3V15');
 updateFullscreenLabel();
 if(status==='playing'||status==='recovering')pause();
});
const uiIcons={'🥚':['egg','Ovinhos'],'🪦':['gravestone','']};
function uiIcon(symbol){const [name,alt]=uiIcons[symbol],im=document.createElement('img');im.src='assets/icons/'+name+'.webp';im.className='oa-ui-icon oa-icon-'+name;im.alt=alt;im.draggable=false;return im;}
function iconText(node,value){
 if(!/[🥚🏆🪦]/u.test(value)){node.textContent=value;return node;}
 node.textContent='';
 for(const part of value.split(/(🥚|🏆|🪦)/u)){
  if(!part)continue;
  if(part==='🏆')node.append(achievementIcon({id:'thirty',icon:part},true));
  else node.append(own(uiIcons,part)?uiIcon(part):el4('span',part));
 }
 return node;
}
function notify(t){iconText($('oa-toast'),t);$('oa-toast').classList.add('show');toastUntil=performance.now()+2700;}
function earn(n){profile.tokens+=n;profile.tokensEarned+=n;}
// New achievements only. Pause the queue while a dialog or a narrow playfield
// would cover the message, and never intercept game controls.
const compactAwards=matchMedia('(max-width: 720px), (max-height: 520px)');
const awardQueue=[];
let awardLeft=0;
function tickAwards(dt){
 if(!awardLeft&&!awardQueue.length)return;
 const node=$('oa-award');
 if(nightMode||document.hidden||$('oa-settings').open||
   status==='recovering'||(status==='playing'&&compactAwards.matches)){
  if(!node.hidden)node.hidden=true;return;
 }
 if(!awardLeft){
  const item=awardQueue.shift();
  node.classList.toggle('is-secret',!!item.secret);
  $('oa-award-kind').textContent=item.secret?'Conquista secreta desbloqueada!':'Conquista desbloqueada!';
  const icon=$('oa-award-icon');
  icon.replaceChildren(achievementIcon(item));
  $('oa-award-title').textContent=item.n;
  $('oa-award-info').textContent=item.desc;
  awardLeft=4;
  if(settings.awardSound)beep(1319,.19,'sine',.047);
 }
 if(node.hidden)node.hidden=false;
 awardLeft=Math.max(0,awardLeft-dt);
 node.classList.toggle('leaving',awardLeft<.26);
 if(!awardLeft)node.hidden=true;
}

 function checkAchievements(){let newOne=[];if(!saveBlocked&&getLevel(profile)>profile.lastRewardLevel){
 const old=profile.lastRewardLevel,checkpoint=getLevel(profile),count=levelInfo((checkpoint-1)*15).level-levelInfo((old-1)*15).level;
 profile.lastRewardLevel=checkpoint;profile.rewardDebt+=(checkpoint-old-count)*5;
 if(count){earn(count*5);notify('⬆ Nível '+level()+'! +'+(count*5)+' tokens');}
 }for(const a of achievements)if(a.ok(profile)&&!profile.ach.includes(a.id)){profile.ach.push(a.id);newOne.push(a)}let n=skins.filter(s=>s.req(profile)).length;if(n>recentSkinCount){recentSkinCount=n;notify('🔓 Skin desbloqueada!');beep(1050,.18,'triangle')}
 const saved=save();
 if(saved&&newOne.length)awardQueue.push(...newOne);
 refreshMeta();return saved;
}
const spriteBounds=new Map();
function getSpriteBounds(s,im){
 if(spriteBounds.has(s.i))return spriteBounds.get(s.i);
 const cols=s.cols||(s.single?1:2),rows=s.rows||(s.single?1:2),sw=Math.floor(im.naturalWidth/cols),sh=Math.floor(im.naturalHeight/rows),sx=(s.cell%cols)*sw,sy=Math.floor(s.cell/cols)*sh;
 let rect=[sx,sy,sw,sh];
 try{
  const probe=document.createElement('canvas');probe.width=Math.min(sw,160);probe.height=Math.min(sh,160);const c=probe.getContext('2d',{willReadFrequently:true});c.drawImage(im,sx,sy,sw,sh,0,0,probe.width,probe.height);
  const pixels=c.getImageData(0,0,probe.width,probe.height).data;let loX=probe.width,loY=probe.height,hiX=-1,hiY=-1;
  for(let y=0;y<probe.height;y++)for(let x=0;x<probe.width;x++)if(pixels[(y*probe.width+x)*4+3]>54){loX=Math.min(loX,x);loY=Math.min(loY,y);hiX=Math.max(hiX,x);hiY=Math.max(hiY,y);}
  if(hiX>=loX&&hiY>=loY){loX=Math.max(0,loX-2);loY=Math.max(0,loY-2);hiX=Math.min(probe.width,hiX+3);hiY=Math.min(probe.height,hiY+3);rect=[sx+loX*sw/probe.width,sy+loY*sh/probe.height,(hiX-loX)*sw/probe.width,(hiY-loY)*sh/probe.height];}
 }catch{}spriteBounds.set(s.i,rect);return rect;
}
function drawSkin(c,s,x,y,w,h){const im=atlasImages[s.atlas];if(im&&im.complete&&im.naturalWidth){const [sx,sy,sw,sh]=getSpriteBounds(s,im),scale=Math.min(w/sw,h/sh);c.drawImage(im,sx,sy,sw,sh,x+(w-sw*scale)/2,y+(h-sh*scale)/2,sw*scale,sh*scale);return}c.save();c.font=Math.floor(Math.min(w,h)*.63)+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText(s.emoji,x+w/2,y+h/2);c.restore();}
function updateAvatar(){let c=$('oa-avatar').getContext('2d');c.clearRect(0,0,144,144);drawSkin(c,skinNow(),0,0,144,144);}
function refreshHud(){
 $('oa-pad').hidden=!mission&&!settings.touchPad;root.dataset.mission=mission?'yes':'no';
 lifeBar();
 $('oa-score').textContent=score;
 $('oa-record-label').textContent=runAssisted?'Com poderes':'Recorde';$('oa-hud-tokens').textContent=profile.tokens;
 $('oa-record').textContent=runMode==='practice'?'—':runAssisted?profile.assistedBest:runMode==='turbo'?profile.turboBest:profile.classicBest;
 $('oa-stars-label').textContent=runMode==='practice'?'Estrelas (treino)':'Estrelas';
 $('oa-stars').textContent=runMode==='practice'?runStars:profile.stars;
 $('oa-biome').textContent=maps[curMap].n;
 $('oa-progress').value=score%6;
 $('oa-zone-value').textContent=' PORTAL '+(score%6+1)+' / 6';
 $('oa-mode-label').textContent=status==='menu'?modes[saveBlocked?'practice':settings.difficulty].name:modes[runMode].name+(runMode==='practice'?' · SEM PROGRESSO':runAssisted?' · COM PODERES':'');
 if(mission){$('oa-mode-label').textContent='NINHO';$('oa-zone-value').textContent='PORTAL '+Math.min(6,score+1)+' / 6';$('oa-progress').value=score;$('oa-stars-label').textContent='Estrelas';}
 const count=skins.filter(s=>s.req(profile)).length;
 const baseSpeed=progressSpeed(runMode,score);
 $('oa-pace').hidden=mission||status==='menu'||root.dataset.screen!=='game';
 $('oa-pace').textContent='⚡ '+baseSpeed.toFixed(1)+' u/s';
 if(vaultMode){$('oa-mode-label').textContent='COFRE · VOO VALIDÁVEL';$('oa-stars-label').textContent='Ovinhos da rodada';$('oa-stars').textContent=vaultRunEggs;}
 $('oa-menu-best').textContent=profile.best;
 $('oa-menu-stars').textContent=profile.stars;
 $('oa-menu-tokens').textContent=profile.tokens;$('oa-shop-tokens').textContent='✦ '+profile.tokens;$('oa-assisted-best').textContent=profile.assistedBest;updatePowerUI();
 $('oa-menu-skins').textContent=count+'/'+skins.length;
 $('oa-level-label').textContent='Nível '+level();
 const lv=levelInfo(xp());$('oa-level-fill').style.width=(lv.current/lv.need*100)+'%';
 $('oa-level-detail').textContent=lv.current+'/'+lv.need+' XP';
 $('oa-skin-count').textContent=count+'/'+skins.length;
 $('oa-ach-count').textContent=profile.ach.length+'/'+achievements.length;
 $('oa-ach-detail').textContent=profile.ach.length+' de '+achievements.length+' desbloqueados';
}
function refreshMeta(){refreshHud();if(root.dataset.screen!=='collection')return;renderSkins();renderAchievements();renderMaps();renderShop();renderPets();}
function renderSkins(){const holder=$('oa-skins');holder.replaceChildren();skins.forEach(s=>{const i=s.i;let b=document.createElement('button');let unlocked=s.req(profile);b.className='oa-skin'+(i===profile.skin?' current':'')+(!unlocked?' locked':'');b.type='button';b.setAttribute('aria-label',s.n+' — '+(unlocked?'disponível':s.desc));b.setAttribute('aria-pressed',String(i===profile.skin));const c=document.createElement('canvas');c.width=110;c.height=100;let title=document.createElement('strong');title.textContent=s.n;let sm=document.createElement('small');sm.textContent=i===profile.skin?'EM USO':unlocked?'EQUIPAR':'🔒 '+s.desc;b.append(c,title,sm);holder.append(b);drawSkin(c.getContext('2d'),s,0,0,110,100);b.addEventListener('click',()=>{voice(i);if(status==='playing'||status==='recovering')pause();if(!unlocked){$('oa-skin-detail').textContent=s.n+' · desbloqueie: '+s.desc;return}if(!canWrite())return;profile.skin=i;save();$('oa-skin-detail').textContent=s.n+(sound&&settings.volume?' · selecionado':' · ative FX para ouvir');renderSkins();renderTrailShop();updateAvatar();holder.children[skins.findIndex(item=>item.i===i)]?.focus?.();});});}
const goals4={first:['runs',1],five:['best',5],ten:['best',10],fifteen:['best',15],twenty:['best',20],thirty:['best',30],star:['stars',1],star8:['stars',8],star30:['stars',30],maps:['visited',5],tenruns:['runs',10],total50:['total',50],allmaps:['visited',7],turbo10:['turboBest',10],level5:['level',5],total100:['total',100],token100:['tokensEarned',100],shop:['purchases',1],rage5:['broken',5],powers10:['powersUsed',10],level10:['level',10],galaxy:['visited',12],collector100:['stars',100],collection:['skins',skins.length]};
let filter4='all';
$('filter4').addEventListener('change',e=>{filter4=e.target.value;renderAchievements()});
function renderAchievements(){
 const holder=$('oa-achievements'),earned=new Set(profile.ach);
 const cards=document.createDocumentFragment();
 const sorted=[...achievements].sort((a,b)=>Number(earned.has(a.id))-Number(earned.has(b.id)));
 for(const a of sorted){
  const done=earned.has(a.id);
  if(filter4==='open'&&done||filter4==='done'&&!done||filter4==='secret'&&!a.secret)continue;
  const hidden=a.secret&&!done;
  const card=el4('div',null,'oa-ach'+(a.secret?' mystery':'')+(done?' complete':''));
  const icon=el4('i'),text=el4('div');
  icon.append(hidden?'🔒':achievementIcon(a));
  const title=el4('b',hidden?'???':a.n+(done?' ✓':''));
  const desc=el4('small',hidden?'Conquista secreta':a.desc);
  text.append(title,desc);
  if(!a.secret){
   const [key,goal]=goals4[a.id]||[a.key,a.goal];
   const val=done&&typeof a.progress==='function'?goal:typeof a.progress==='function'?a.progress():key==='level'?level():key==='skins'?skins.filter(u=>u.req(profile)).length:progress4(profile,key);
   desc.textContent+=' · '+Math.min(goal,val)+'/'+goal;
   text.append(meter4(val,goal));
  }
  card.append(icon,text);
  cards.append(card);
 }
 if(!cards.childElementCount)cards.append(el4('p',filter4==='done'?'Complete um voo para começar.':'Tudo desbloqueado!'));
 holder.replaceChildren(cards);
}
function renderMaps(){const holder=$('oa-maps');holder.replaceChildren();maps.forEach((m,i)=>{let b=document.createElement('button');b.className='oa-map'+(profile.map===i?' selected':'');b.style.background='linear-gradient(145deg,'+m.sky[0]+','+m.dark+')';let e=document.createElement('em');e.textContent=m.emoji;let s=document.createElement('span');s.textContent=m.n;b.append(e,s);b.addEventListener('click',()=>{if(!canWrite())return;profile.map=i;save();renderMaps();if(status==='menu'){curMap=i;preview();refreshMeta();}else notify('Mapa inicial definido para a próxima partida.');});holder.append(b)});$('oa-random-map').style.borderColor=profile.map===-1?'var(--lime)':'var(--line)';}
function selectTab(tab){if(status==='playing'||status==='recovering')pause();root.querySelectorAll('.oa-tab').forEach(x=>{x.classList.toggle('active',x.dataset.tab===tab);x.setAttribute('aria-selected',String(x.dataset.tab===tab))});['skins','pets','achievements','maps','shop','vault'].forEach(x=>$('oa-'+x+'-panel').hidden=x!==tab);if(tab==='pets')renderPets();if(tab==='vault')renderVault();}
 root.querySelectorAll('.oa-tab').forEach(b=>b.addEventListener('click',()=>selectTab(b.dataset.tab)));
// The same small vector stamps are used for the shop preview and the flight.
// Keep this ledger separate from consumable counts and Discord rewards.
function drawStamp(c,kind,i,x,y,size){
 const colors=trailCatalog[kind].colors;
 c.save();
 c.translate(x,y);c.scale(size,size);
 c.fillStyle=colors[i%colors.length];c.strokeStyle=c.fillStyle;
 c.lineCap='round';c.lineWidth=.22;
 c.beginPath();
 switch(kind){
  case 'bubble':
   c.arc(0,0,.84,0,Math.PI*2);c.stroke();
   c.beginPath();c.strokeStyle='#fff';c.arc(0,0,.48,3.55,4.5);c.stroke();break;
  case 'love':
   c.moveTo(0,.92);c.bezierCurveTo(-2,-.26,-.65,-1.56,0,-.54);
   c.bezierCurveTo(.65,-1.56,2,-.26,0,.92);c.fill();break;
  case 'notes':
   c.rotate(i%2?.22:-.13);c.ellipse(-.3,.53,.48,.35,-.32,0,Math.PI*2);c.fill();
   c.beginPath();c.moveTo(.06,.52);c.lineTo(.06,-1);c.quadraticCurveTo(.83,-.85,.73,-.32);c.stroke();break;
  case 'comet':
   for(let j=0;j<10;j++){
    const a=Math.PI*j/5-1.57,r=j%2?.48:1.06;
    c.lineTo(Math.cos(a)*r,Math.sin(a)*r);
   }
   c.closePath();c.fill();break;
 }
 c.restore();
}
function previewTrail(id){
 const preview=el4('canvas',null,'oa-trail-sample');preview.width=400;preview.height=132;
 preview.setAttribute('aria-hidden','true');
 const c=preview.getContext('2d');
 const bg=c.createLinearGradient(0,0,400,132);
 bg.addColorStop(0,'#121329');bg.addColorStop(1,trailCatalog[id].bg);
 c.fillStyle=bg;c.fillRect(0,0,400,132);
 for(let i=0;i<34;i++){
  c.fillStyle=i%4?'#ffffff40':'#fff9';
  c.fillRect((i*117.8)%400,(i*46.4)%132,2,2);
 }
 for(let i=0;i<10;i++){
  c.globalAlpha=.33+i*.071;
  drawStamp(c,id,i,23+i*29,72+Math.sin(i*.81)*21+(i%2?9:-9),5+i*1.1);
 }
 c.globalAlpha=1;drawSkin(c,skinNow(),285,14,104,104);
 return preview;
}
function equipTrail(id,purchased=false){
 if(!trailAllowed(id))return;
 settings.trail=id;
 applySettings();
 if(purchased)renderShop();else renderTrailShop();
 const name=id==='map'?'Rastro do mapa':trailCatalog[id].name;
 $('oa-trail-message').textContent=name+(purchased?' comprado e equipado.':' equipado.');
}
function buyTrail(id){
 if(!newEconomy||!own(trailCatalog,id)||!canWrite()||profile.trails?.includes(id))return;
 const price=trailCatalog[id].price;
 if(profile.tokens<price)return;
 const before=profile;
 try{
  // A pre-purchase snapshot is useful if the player rolls back to 4.5.1.
  const backup=saveKey+':pre-trails-v460';
  if(!before.trails?.length&&!localStorage.getItem(backup)){
   const current=expectedRaw.find(raw=>decodeSave(raw)?.rev===revision);
   if(!current)throw new Error('Save indisponível');
   localStorage.setItem(backup,current);
  }
 }catch{
  $('oa-trail-message').textContent='Não foi possível salvar a cópia de segurança. A compra foi cancelada.';return;
 }
 profile={...before,tokens:before.tokens-price,spent:before.spent+price,trails:[...(before.trails||[]),id]};
 if(!save()){
  profile=before;
  $('oa-trail-message').textContent='Não foi possível confirmar a compra. Recarregue para verificar o saldo.';
  return;
 }
 equipTrail(id,true);beep(780,.11);
}
function renderTrailShop(){
 $('oa-trail-store').hidden=!newEconomy;
 if(!newEconomy)return;
 $('oa-trail-message').textContent='';
 const shelf=$('oa-trail-items');shelf.replaceChildren();
 const balance=profile.tokens;
 for(const [id,item] of Object.entries(trailCatalog)){
  const owned=profile.trails?.includes(id),on=settings.trail===id;
  const card=el4('section',null,'oa-trail-card'),button=el4('button');
  const cost=item.price;
  button.type='button';button.disabled=!owned&&(writerPending||saveBlocked||balance<cost);
  button.className=owned?'':'primary';
  button.textContent=on?'Em uso · Tirar':owned?'Equipar':balance<cost?'Faltam ✦ '+(cost-balance):'Comprar · ✦ '+cost;
  button.setAttribute('aria-label',item.name+' · '+button.textContent);
  button.addEventListener('click',()=>{
   if(owned)equipTrail(on?'map':id);
   else buyTrail(id);
   $('oa-trail-buy-'+id)?.focus?.({preventScroll:true});
  });
  button.id='oa-trail-buy-'+id;
  const head=el4('div',null,'oa-trail-head');
  head.append(el4('b',item.name),el4('small',owned?(on?'Equipado':'Seu'):'✦ '+cost));
  card.append(previewTrail(id),head,button);shelf.append(card);
 }
}

 function renderShop(){renderTrailShop();$('oa-shop-rules').textContent='Ganhe 1 token por portal, '+starTokenReward+' por estrela confirmada e 5 por nível. Os poderes valem para o recorde assistido. Aguarde 3 s entre os efeitos.';const holder=$('oa-shop-items');holder.replaceChildren();for(const [key,p] of Object.entries(powers).sort((a,b)=>a[1].price-b[1].price)){const card=document.createElement('div');card.className='oa-shop-card '+key;const icon=document.createElement('div');icon.className='oa-shop-icon';icon.append(badge(Object.keys(powers).indexOf(key)));const name=document.createElement('h3');name.textContent=p.name;const desc=document.createElement('p');desc.textContent=p.desc;const stock=document.createElement('small');stock.textContent='Na mochila · '+profile.inventory[key]+' / 99';const buy=document.createElement('button');buy.className='primary';buy.textContent=profile.inventory[key]>=99?'Mochila cheia':profile.tokens<p.price?'✦ '+p.price+' · Faltam '+(p.price-profile.tokens):'Comprar · ✦ '+p.price;buy.disabled=writerPending||saveBlocked||profile.tokens<p.price||profile.inventory[key]>=99;buy.addEventListener('click',()=>buyPower(key));card.append(icon,name,desc,stock,meter4(profile.tokens,p.price),buy);holder.append(card);}const link=el4('button','Meus pets do Discord →','petslink');link.addEventListener('click',()=>selectTab('pets'));holder.append(link);}
 function buyPower(key){const p=own(powers,key)?powers[key]:null;if(!p||!canWrite()||profile.tokens<p.price||profile.inventory[key]>=99)return false;profile.tokens-=p.price;profile.spent+=p.price;profile.inventory[key]++;profile.purchases++;const saved=checkAchievements();$('oa-shop-message').textContent=saved?p.name+' comprado! Use durante a partida.':'Não foi possível confirmar a compra. Recarregue para verificar seu estoque.';return saved;}
 function ensureGates(count=5){const mode=modes[runMode];let pending=0;for(const g of gates)if(!g.passed&&!g.broken)pending++;while(pending++<count){let zz=gates.length?gates[gates.length-1].z+Math.max(runMode==='practice'?10.5:runMode==='turbo'?13.1:12.7,mode.spacing-idSeq*.025):16;gates.push(gate(zz,idSeq++));}}
 function activatePower(key){const p=own(powers,key)?powers[key]:null;if(!p||status!=='playing'||!ranked()||!canWrite()||activePower||powerCooldown>0||profile.inventory[key]<=0||$('oa-settings').open)return false;profile.inventory[key]--;profile.powersUsed++;runAssisted=true;activePower={key,remaining:p.duration,broken:0,dash:0};if(key==='rage'){ensureGates(5);const next=gates.filter(g=>!g.passed&&!g.broken).slice(0,5);activePower.dash=Math.max(modes[runMode].speed,(next[4].z+next[4].thick+.8)/2.78);}
 beep(890,.17,'triangle');const saved=checkAchievements();updatePowerUI();return saved;}
 function updatePowerUI(){for(const [k,p] of Object.entries(powers)){const b=$('oa-use-'+k);const text=p.icon+' '+p.name+' · '+profile.inventory[k]+' ['+(settings.keys[k]==='Space'?'␣':keyLabel(settings.keys[k]))+']';if(b.textContent!==text)b.textContent=text;const disabled=status!=='playing'||!ranked()||!!activePower||powerCooldown>0||profile.inventory[k]<1;if(b.disabled!==disabled)b.disabled=disabled;}const label=$('oa-power-status');label.hidden=!activePower&&powerCooldown<=0;if(!activePower&&powerCooldown>0){const text='Recarga · '+powerCooldown.toFixed(1)+'s';if(label.textContent!==text)label.textContent=text;}if(activePower){const text=powers[activePower.key].icon+' '+powers[activePower.key].name+' · '+Math.max(0,activePower.remaining).toFixed(1)+'s'+(activePower.key==='rage'?' · '+activePower.broken+'/5':'');if(label.textContent!==text)label.textContent=text;}}
 for(const k of Object.keys(powers))actionButton('oa-use-'+k,()=>activatePower(k));
$('oa-random-map').addEventListener('click',()=>{if(!canWrite())return;profile.map=-1;save();renderMaps();if(status==='menu'){curMap=Math.floor(Math.random()*maps.length);preview();refreshMeta()}else notify('O mapa inicial será aleatório.');});
function setScreen(next){
 if(next!=='menu'){resetLogo();closeNight();endConcert();$('oa-jazz-status').textContent=''}
 root.dataset.screen=next;if(next==='game')window.scrollTo?.(0,0);
 $('oa-main-menu').hidden=next!=='menu';
 $('oa-game-view').hidden=next==='menu';
 if(next==='menu')resetMascot();else{combo='';endDrag();mascotHover=false;clearMascotReaction();wakeMascot();setMascotHelp(false);}
}
// Visual preferences never select the simulation rate, gate layout or collision radius.
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
const profiles={
 batata:{name:'Batata',rank:0,trail:0,stars:0,burst:0},
 low:{name:'Baixo',rank:1,trail:2,stars:4,burst:7},
 medium:{name:'Médio',rank:2,trail:4,stars:7,burst:13},
 high:{name:'Alto',rank:3,trail:8,stars:14,burst:26},
 plus:{name:'Alto Plus',rank:4,trail:10,stars:18,burst:32}
};
let fx={...profiles.medium,reflections:0,lights:true,motion:true,particles:true,transition:true};
function reflectionKey(){return quality==='plus'?'reflectionPlus':'reflectionHigh'}
function applyEffects(){
 const preset=profiles[quality],canReflect=preset.rank>=3,enabled=preset.rank>0;
 const motion=enabled&&!reducedMotion.matches;
 const intensity=canReflect?settings[reflectionKey()]:0;
 fx={...preset,reflections:intensity/100,lights:enabled&&settings.lights,
     particles:motion&&settings.particles,motion:motion&&settings.ambient,transition:motion&&settings.transition};
 if(!fx.particles)parts.length=0;
 if(!fx.transition){mapFlash=0;previousMap=null}
 for(const [id,key] of [['oa-lights','lights'],['oa-particles','particles'],['oa-transition','transition'],['oa-ambient','motion']]){
  const input=$(id);input.disabled=id==='oa-lights'?!enabled:!motion;input.checked=fx[key];
 }
 const slider=$('oa-reflections');
 slider.disabled=!canReflect;slider.value=intensity;
 $('oa-reflections-label').textContent=canReflect?intensity+'%':'Alto ou superior';
 $('trail-choice').disabled=!fx.particles||!settings.animation;
 $('oa-trail-note').textContent=reducedMotion.matches?'Os rastros ficam ocultos com movimento reduzido.':
  !enabled?'O perfil Batata oculta os rastros. Escolha Baixo ou superior para vê-los.':
  !fx.particles||!settings.animation?'Ative partículas e animações em Efeitos para ver o rastro durante o voo.':
  'O rastro aparece a cada impulso.';
 $('trail-hint').textContent=profile.secrets.length+'/'+secretList.length+' secretas · '+(reducedMotion.matches?'Movimento reduzido no sistema.':!enabled?'O Batata desativa os efeitos de movimento.':!fx.particles||!settings.animation?'Ative partículas e animação para ver o rastro.':'O rastro aparece a cada impulso.');
 root.dataset.jazzLight=fx.lights?'on':'off';root.dataset.jazzNotes=fx.particles?'on':'off';
 slider.setAttribute('aria-valuetext',canReflect?intensity+'%':'Desativado neste perfil');
}
reducedMotion.addEventListener?.('change',()=>{applyEffects();if(root.dataset.screen==='game')render()});
function resolvedQuality(){if(settings.quality!=='auto')return settings.quality;
 const small=typeof matchMedia==='function'&&matchMedia('(max-width: 560px)').matches;
 const cores=typeof navigator!=='undefined'?(navigator.hardwareConcurrency||8):8;
 return cores<=4||small?'low':'medium';
}
const devicePortrait=matchMedia('(orientation: portrait)');
let lastPortrait=devicePortrait.matches;
window.addEventListener('resize',()=>{
 const rotated=lastPortrait!==devicePortrait.matches;
 lastPortrait=devicePortrait.matches;
 const portrait=matchMedia('(max-width: 560px) and (orientation: portrait)').matches;
 const framing=W!==stageWorldWidth();
 if((framing||rotated&&matchMedia('(any-pointer: coarse)').matches)&&(status==='playing'||status==='recovering'))pause();
 if(framing||quality!==resolvedQuality()){clearFlightInput();applyQuality();if(root.dataset.screen==='game')render()}
});
function stageWorldWidth(){
 const portrait=matchMedia('(max-width: 560px) and (orientation: portrait)').matches;
 if(!matchMedia('(orientation: landscape)').matches)return portrait?720:960;
 const stage=$('oa-stage');
 return root.dataset.screen==='game'&&stage.clientWidth>0&&stage.clientHeight>0?Math.max(1,Math.round(H*stage.clientWidth/stage.clientHeight)):960;
}
function applyQuality(){
 quality=resolvedQuality();
 W=stageWorldWidth();
 // Auto follows the viewport, never the preset. Manual widths always take precedence.
 const width=settings.resolution==='auto'?Math.min(1280,Math.max(1,Math.round(W*4/3))):settings.resolution==='custom'?settings.customWidth:Number(settings.resolution);
 const height=Math.round(width*H/W);
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
 const limit=settings.fpsLimit==='auto'?60:Number(settings.fpsLimit);
 renderInterval=1000/limit;
 root.dataset.quality=quality;resetFrameMeter();applyEffects();
 $('oa-quality-info').textContent=(settings.quality==='auto'?'Automático · ':'')+fx.name+' · '+width+' × '+height+' · até '+limit+' FPS';
 $('oa-quality-detail').textContent=[
  'Cenário simples, sem partículas, luzes extras ou reflexos.',
  'Luzes suaves, poucos detalhes e rastros curtos.',
  'Mais detalhes e metade das partículas do Alto.',
  'Cenários completos e reflexos ajustáveis em Efeitos.',
  'Mais luz, detalhes distantes e reflexos ajustáveis em Efeitos.'
 ][fx.rank];
 if(root.dataset.screen==='game')render();
}
// Observe the actual stage, including fullscreen and HUD layout changes.
if(typeof ResizeObserver==='function'){
 const stageObserver=new ResizeObserver(()=>{
  if(root.dataset.screen!=='game'||W===stageWorldWidth())return;
  clearFlightInput();applyQuality();
 });
 stageObserver.observe($('oa-stage'));
}
function applySettings(){
 normalizeSettings();showKeys();sound=settings.sound;
 $('oa-sound').textContent=sound?'🔊 FX':'🔇 FX';
 $('oa-sound').setAttribute('aria-label',sound?'Desativar efeitos':'Ativar efeitos');
 $('oa-difficulty').value=settings.difficulty;
 $('oa-quality').value=settings.quality;$('oa-theme').value=settings.theme;root.dataset.theme=settings.theme;updateSeason();
 $('oa-mv').value=settings.musicVolume;$('oa-mv-label').textContent=settings.musicVolume+'%';$('oa-track').value=settings.track;soundtrack();
 $('oa-setting-sound').checked=settings.sound;
 $('oa-award-sound').checked=settings.awardSound;
 $('oa-volume').value=settings.volume;
 $('oa-volume-label').textContent=settings.volume+'%';

 $('oa-guide').checked=settings.guide;
 $('tap-fly').checked=settings.tapFly;
 for(const id of Object.keys(trailCatalog)){
  const opt=$('trail-'+id);
  opt.hidden=opt.disabled=!profile.trails?.includes(id);
 }
 $('trail-choice').value=settings.trail;
 $('trail-1').disabled=!trailAllowed('aurora');$('trail-2').disabled=!trailAllowed('gold');

 $('oa-tracking').checked=settings.tracking;
 $('oa-animation').value=String(settings.animation);$('oa-resolution').value=settings.resolution;$('oa-custom-width').value=settings.customWidth;$('oa-custom-row').hidden=settings.resolution!=='custom';$('oa-window').value=settings.windowWidth;$('oa-fps-limit').value=settings.fpsLimit;$('oa-show-fps').checked=settings.showFPS;$('oa-wasd').checked=settings.wasd;$('oa-touch-pad').checked=settings.touchPad;$('oa-show-hitbox').checked=settings.showHitbox;
 $('oa-pad').hidden=!settings.touchPad;$('oa-fps').hidden=!settings.showFPS;root.style.setProperty('--window-width',settings.windowWidth==='auto'?'1100px':settings.windowWidth+'px');root.dataset.windowAuto=String(settings.windowWidth==='auto');root.dataset.animation=String(settings.animation);if(!settings.wasd)clearDirections();
 root.dataset.motion=settings.tracking&&settings.animation>0?'on':'off';
 if(!settings.tracking||!settings.animation)resetMascot();
 applyQuality();
 if(status==='menu')runMode=saveBlocked?'practice':settings.difficulty;
 refreshHud();saveSettings();
}
$('trail-choice').addEventListener('change',e=>{settings.trail=e.target.value;applySettings();if(root.dataset.screen==='collection')renderTrailShop()});
function openSettings(){
 $('oa-jazz-status').textContent='';
 if(status==='playing'||status==='recovering')pause();
 applySettings();
 if(!$('oa-settings').open)$('oa-settings').showModal();
}
function closeSettings(){if($('oa-settings').open)$('oa-settings').close();}
$('oa-menu-settings').addEventListener('click',openSettings);
actionButton('oa-game-settings',openSettings);
actionButton('oa-settings-close',closeSettings);
actionButton('oa-settings-done',closeSettings);
$('oa-settings-defaults').addEventListener('click',()=>{endConcert(false,false);settings={...settingsDefaults,tutorialDone:settings.tutorialDone};applySettings();if(root.dataset.screen==='collection')renderTrailShop();});
$('oa-difficulty').addEventListener('change',e=>{settings.difficulty=e.target.value;applySettings()});
$('oa-quality').addEventListener('change',e=>{settings.quality=e.target.value;applySettings()});
$('oa-theme').addEventListener('change',e=>chooseTheme(e.target.value));
$('oa-natal-shortcut').addEventListener('click',()=>chooseTheme(settings.theme==='natal'?settings.previousTheme:'natal'));
function checkSeason(){
 if(!christmasOpen()&&settings.theme==='natal')chooseTheme(settings.previousTheme);
 else updateSeason();
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkSeason()});
function scheduleSeason(){
 const now=Date.now();
 if(now>=adventEnd)return;
 const boundary=now<adventStart?adventStart:adventEnd;
 window.setTimeout(()=>{checkSeason();scheduleSeason()},Math.min(2147483647,boundary-now+50));
}
scheduleSeason();
$('oa-reflections').addEventListener('input',e=>{
 if(fx.rank<3)return;
 settings[reflectionKey()]=Number(e.target.value);
 applyEffects();saveSettings();
 if(root.dataset.screen==='game')render();
});
for(const [id,key] of [['oa-lights','lights'],['oa-ambient','ambient'],['oa-transition','transition'],['oa-award-sound','awardSound'],['oa-setting-sound','sound'],['oa-particles','particles'],['oa-guide','guide'],['oa-tracking','tracking'],['oa-show-fps','showFPS'],['oa-wasd','wasd'],['tap-fly','tapFly'],['oa-touch-pad','touchPad'],['oa-show-hitbox','showHitbox']]){
 $(id).addEventListener('change',e=>{settings[key]=e.target.checked;applySettings();if(key==='sound'&&settings.sound)beep(550,.12,'triangle')});
}
$('oa-volume').addEventListener('input',e=>{settings.volume=Number(e.target.value);$('oa-volume-label').textContent=settings.volume+'%';saveSettings()});
actionButton('oa-sound',()=>{settings.sound=!settings.sound;applySettings();if(sound)beep(550,.12,'triangle')});
for(const [id,key] of [['oa-resolution','resolution'],['oa-window','windowWidth'],['oa-fps-limit','fpsLimit'],['oa-animation','animation']])$(id).addEventListener('change',e=>{settings[key]=key==='animation'?Number(e.target.value):e.target.value;applySettings()});
 $('oa-custom-width').addEventListener('change',e=>{settings.customWidth=Math.max(480,Math.min(1920,Math.round((Number(e.target.value)||960)/16)*16));applySettings()});
 let drag=null,mascotHover=false,mascotX=0,mascotY=0,dizzyUntil=0,patUntil=0,mascotSleeping=false,mascotReactionUntil=0;
 const mascot=$('oa-mascot-track'),help=$('oa-mascot-help'),orb=$('oa-planet-help');
 function moveMascot(x,y,tilt=0){mascotX=x;mascotY=y;mascot.style.transform='translate3d('+x+'px,'+y+'px,0) rotate('+tilt+'deg)';}
 function resetMascot(){if(!drag&&!mascotSleeping)moveMascot(0,0);}
 function setMascotHelp(open){help.hidden=!open;orb.setAttribute('aria-expanded',String(open));}
 orb.addEventListener('click',()=>setMascotHelp(help.hidden));
 function clearMascotReaction(){dizzyUntil=patUntil=mascotReactionUntil=0;$('oa-dizzy').hidden=true;$('oa-anger').hidden=true;$('oa-pat-hearts').hidden=true;$('oa-mascot-spark').hidden=true;for(const c of ['dizzy','patted','dance','surprised','spin','bow','encore'])mascot.classList.remove(c);}
 function wakeMascot(){if(!mascotSleeping)return false;mascotSleeping=false;mascot.classList.remove('sleeping');$('oa-mascot-bed').hidden=true;$('oa-mascot-zzz').hidden=true;moveMascot(0,0);return true;}
 function sleepMascot(){if(mascotSleeping)return;combo='';endDrag();clearMascotReaction();mascotSleeping=true;napTime=0;moveMascot(0,0);mascot.classList.add('sleeping');$('oa-mascot-bed').hidden=false;$('oa-mascot-zzz').hidden=false;}
 function mascotReact(angry=false){const now=performance.now();if(now<dizzyUntil&&!angry)return;clearMascotReaction();dizzyUntil=now+1700;$('oa-dizzy').hidden=angry;$('oa-anger').hidden=!angry;mascot.classList.add('dizzy');beep(270,.1,'triangle');}
 function mascotPat(){combo='';wakeMascot();const now=performance.now();if(patUntil>now)return;clearMascotReaction();patUntil=now+2400;$('oa-pat-hearts').hidden=false;mascot.classList.add('patted');beep(740,.12,'sine',.045);}
 function mascotFun(kind){wakeMascot();clearMascotReaction();
 combo=(combo+({dance:'D',spin:'G',bow:'B'}[kind]||'-')).slice(-3);
 if(combo==='DGB'){kind='encore';reveal('encore')}
 mascotReactionUntil=performance.now()+1250;mascot.classList.add(kind);$('oa-mascot-spark').hidden=false;beep(kind==='surprised'?465:720,.12,'triangle',.045);}
 function endDrag(e){if(!drag||e&&e.pointerId!==undefined&&e.pointerId!==drag.id)return;const id=drag.id,moved=drag.moved,thrown=moved&&performance.now()-drag.motionAt<150&&drag.motionSpeed>1.05;drag=null;mascot.classList.remove('dragging');if(mascot.hasPointerCapture?.(id))mascot.releasePointerCapture(id);resetMascot();if(e?.type==='pointerup'&&!mascotSleeping){if(thrown)mascotReact(true);else if(!moved)mascotFun('surprised');}}
 mascot.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();mascotPat();}else if(['KeyC','KeyD','KeyG','KeyB','KeyP'].includes(e.code)){e.preventDefault();e.stopPropagation();mascotKey(e.code);}});
 function mascotKey(code){if(concert)endConcert();if(code==='KeyC')sleepMascot();else if(code==='KeyP')mascotPat();else if(code==='KeyD')mascotFun('dance');else if(code==='KeyG')mascotFun('spin');else if(code==='KeyB')mascotFun('bow');}
 for(const [id,code] of [['oa-help-pat','KeyP'],['oa-help-nap','KeyC'],['oa-help-dance','KeyD'],['oa-help-spin','KeyG'],['oa-help-bow','KeyB']])$(id).addEventListener('click',()=>{setMascotHelp(false);orb.focus?.({preventScroll:true});mascotKey(code)});
 $('oa-help-close').addEventListener('click',()=>setMascotHelp(false));
 mascot.addEventListener('pointerenter',()=>mascotHover=true);mascot.addEventListener('pointerleave',()=>mascotHover=false);
 mascot.addEventListener('pointerdown',e=>{if(root.dataset.screen!=='menu'||drag||e.button>0)return;e.preventDefault();wakeMascot();const a=$('oa-mascot-area').getBoundingClientRect(),r=mascot.getBoundingClientRect();drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:mascotX,sy:mascotY,minX:a.left-r.left+mascotX,maxX:a.right-r.right+mascotX,minY:a.top-r.top+mascotY,maxY:a.bottom-r.bottom+mascotY,moved:false,lastX:e.clientX,lastY:e.clientY,motionAt:performance.now(),motionSpeed:0};mascot.classList.add('dragging');mascot.setPointerCapture?.(e.pointerId);});
 mascot.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const now=performance.now(),delta=Math.hypot(e.clientX-drag.lastX,e.clientY-drag.lastY);if(delta>0){drag.motionSpeed=delta/Math.max(12,now-drag.motionAt);drag.motionAt=now;drag.lastX=e.clientX;drag.lastY=e.clientY;}const dx=drag.sx+e.clientX-drag.x,dy=drag.sy+e.clientY-drag.y;drag.moved=drag.moved||Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>6;const x=clamp(dx,Math.min(drag.minX,0),Math.max(drag.maxX,0)),yy=clamp(dy,Math.min(drag.minY,0),Math.max(drag.maxY,0));moveMascot(x,yy,settings.animation?clamp((dx-drag.sx)*.05,-15,15):0);if(Math.abs(x-dx)>8||Math.abs(yy-dy)>8)mascotReact();});
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])mascot.addEventListener(ev,e=>endDrag({...e,pointerId:e.pointerId,type:e.type}));
 window.addEventListener?.('storage',e=>{if(e.key===saveKey||e.key===backupKey||e.key===null){if(!saveBlocked)canWrite();}});
 $('oa-save-restore').addEventListener('click',()=>restoreCursorBackup());
 $('oa-save-undo').addEventListener('click',()=>restoreCursorBackup(true));
 $('oa-save-reset').addEventListener('click',()=>{
 if(writerPending||!resetAllowed||!window.confirm('Iniciar um progresso novo? Os dados inconsistentes não serão recuperados.'))return;
 try{if(!equalRaw(readRaw(),expectedRaw)){blockSave('O save mudou. Recarregue antes de tentar novamente.');return;}}catch(e){return;}
 profile=freshProfile();revision=0;lastPayload=null;saveBlocked=false;resetAllowed=false;saveNotice='';
 if(save()){showSaveNotice();home();}
 });
 window.addEventListener?.('blur',()=>{endDrag();clearDirections();mascotHover=false;});
function trackMascot(e){
 if(nightMode||concert||drag||mascotSleeping||!settings.animation||!settings.tracking||root.dataset.screen!=='menu'||e.pointerType==='touch'||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
 const r=$('oa-main-menu').getBoundingClientRect(),x=clamp((e.clientX-r.left-r.width/2)/(r.width/2),-1,1),yy=clamp((e.clientY-r.top-r.height/2)/(r.height/2),-1,1);
 const a=settings.animation/2;moveMascot(x*31*a,yy*21*a,x*7*a);
}
$('oa-main-menu').addEventListener('pointermove',trackMascot);
$('oa-main-menu').addEventListener('pointerleave',resetMascot);
$('oa-menu-play').addEventListener('click',()=>{playClick();$('oa-menu-play').blur();});
$('oa-menu-collection').addEventListener('click',()=>{status='menu';setScreen('collection');selectTab('skins');refreshMeta();});
 $('oa-menu-shop').addEventListener('click',()=>{status='menu';setScreen('collection');selectTab('shop');refreshMeta();});
$('oa-collection-play').addEventListener('click',()=>{playClick();$('oa-collection-play').blur();});
actionButton('oa-back',()=>{if(status==='playing'||status==='recovering')pause();home()});
function showOverlay(title,sub,cta,home=false){$('oa-vault-review').hidden=true;iconText($('oa-title'),title==='Eita, caiu!'?'🪦 '+title:title);iconText($('oa-subtitle'),sub);$('oa-play').textContent=cta;$('oa-home').hidden=!home;$('oa-skip-tut').hidden=!offerOpen;$('oa-summary').hidden=true;$('oa-pause').disabled=status==='over';$('oa-overlay').hidden=false;updateAvatar();}
function visit(m){if(!visitedInRun.has(m)){visitedInRun.add(m);if(ranked()){if(!profile.visited.includes(m))profile.visited.push(m);checkAchievements()}else refreshHud()}}
// Desafio do Nosso Ninho. Simulação inteira a 20 Hz, repetida pelo bot.
let ticket=/^#ovo=([a-f0-9]{16})$/.exec(window.location?.hash||'')?.[1];
let mission=false,replay='',sub=0,px=0,py=0,vy=0,queued=false,down=false,safe=0;
const rawVault=/^#cofre=([a-f0-9]{32})&saldo=(\d{1,4})&resgatados=(\d{1,10})&voo=([01])&ultimo=(\d{1,4})(?:&v=([23]))?$/.exec(window.location?.hash||'');
const vaultLink=rawVault?{seed:rawVault[1],bank:Math.min(2400,Number(rawVault[2])),redeemed:Number(rawVault[3]),available:rawVault[4]==='1',last:Math.min(2448,Number(rawVault[5])),version:Number(rawVault[6]||1)}:null;
let vaultMode=false,vaultProof='',vaultRunEggs=0,vaultEarned=0;
const vaultLimit=48,vaultBankLimit=192,vaultMaxLegacyWithdrawal=2448;
const vaultFull=()=>!!vaultLink&&vaultLink.bank>=vaultBankLimit;
function invalidateVaultCode(message=''){
 $('oa-vault-code').value='';$('oa-vault-copy').disabled=true;$('oa-vault-message').textContent=message;
}
// The two portraits share the skin atlas with the collection.
for(const id of [27,28]){
 const skin=skins.find(s=>s.i===id);
 const img=atlasImages[skin.atlas];
 const paint=()=>drawSkin($('vault-skin-'+id).getContext('2d'),skin,0,0,112,112);
 if(img.complete)paint();else img.addEventListener?.('load',paint,{once:true});
}
function renderVault(){
 const eggs=profile.eggs;
 $('egg-count').textContent=eggs+(eggs===1?' Cristal Orbital':' Cristais Orbitais');
 for(const [id,limit,meter] of [[27,12,'vault-meter-27'],[28,60,'egg-meter']]){
  $(meter).value=Math.min(limit,eggs);
  $('vault-goal-'+id).textContent=eggs>=limit?'✓ Liberada':eggs+' / '+limit;
 }
 $('egg-tip').textContent=profile.dry===2?'O próximo baú do Clássico ou Turbo tem Cristais garantidos!':'Cada baú tem 40% de chance de dar Cristais. Depois de dois sem Cristais, o próximo é garantido.';

 const total=vaultLink?vaultLink.bank+vaultEarned:0;
 const minimum=vaultProof?Math.max(0,total-vaultBankLimit):1;
 const canFly=!!vaultLink&&vaultLink.available&&!vaultProof&&!vaultFull();
 $('vault-guide').hidden=!!vaultLink;
 $('vault-connected').hidden=!vaultLink;
 $('vault-actions').hidden=total<=0;
 $('vault-flight').hidden=!canFly;
 $('egg-rules').textContent=(vaultLink?.version===3?'Cada portal dá de 1 a 8 Ovinhos. ':'Mire nos baús. ')+'Complete os 6 portais para gerar o código. Até '+vaultLimit+' Ovinhos por dia.';
 $('oa-vault-cap').textContent=vaultFull()?'Cofre cheio':'de '+vaultBankLimit;
 $('oa-vault-meter').value=vaultLink?Math.min(vaultBankLimit,vaultLink.bank):0;
 $('oa-vault-meter').hidden=!vaultLink;
 $('oa-vault-bank').textContent=vaultLink?String(vaultLink.bank):'—';
 $('oa-vault-pending').textContent=String(vaultEarned);
 $('oa-vault-redeemed').textContent=vaultLink?String(vaultLink.redeemed):'—';
 $('oa-vault-last').hidden=!vaultLink?.last;
 if(vaultLink?.last)iconText($('oa-vault-last'),'Último resgate confirmado · '+vaultLink.last+' 🥚');
 $('oa-vault-start').disabled=!canFly;
 $('oa-vault-code-all').disabled=!vaultLink||total<=0;
 $('oa-vault-code-part').disabled=!vaultLink||total<=0;
 $('oa-vault-code-store').disabled=!vaultLink||!vaultProof||minimum>0;
 $('oa-vault-code-store').hidden=$('oa-vault-code-store').disabled;
 const input=$('oa-vault-quantity');
 input.min=String(Math.max(1,minimum));
 input.max=String(Math.max(1,Math.min(vaultMaxLegacyWithdrawal,total)));
 if(total>0){const q=Number(input.value);if(!Number.isSafeInteger(q)||q<Number(input.min)||q>total)input.value=input.min;}
 input.disabled=!vaultLink||total<=0;
 $('vault-range').textContent=input.min===input.max?input.min:input.min+' a '+input.max;
 let note='Saldo da última consulta ao bot.';
 if(vaultProof){
  note=minimum>0?'Resgate pelo menos '+minimum+(minimum===1?' Ovinho':' Ovinhos')+' neste código para validar o voo sem passar de '+vaultBankLimit+' guardados.':'Voo concluído! Gere o código para guardar ou resgatar os Ovinhos antes de fechar a página.';
 }else if(vaultFull()){
  note+=' Seu saldo está preservado. Deixe menos de '+vaultBankLimit+' no cofre para liberar espaço para o próximo voo.';
 }else if(vaultLink&&!vaultLink.available){
  note+=' Você já validou o voo de hoje.'+(total>0?' Ainda pode resgatar o saldo guardado.':' Volte amanhã com um novo link.');
 }
 $('oa-vault-note').textContent=note;
}
function openVault(){if(status!=='menu')home();setScreen('collection');selectTab('vault');refreshMeta();}
function vaultCode(amount){
 if(!vaultLink)return;
 const total=vaultLink.bank+vaultEarned;
 if(!vaultProof&&total<=0)return;
 if(amount!=='t'&&(!Number.isSafeInteger(amount)||amount<0||amount>total||amount>vaultMaxLegacyWithdrawal||(!vaultProof&&!amount))){invalidateVaultCode('Escolha uma quantidade válida.');return;}
 if(vaultProof&&amount!=='t'&&total-amount>vaultBankLimit){invalidateVaultCode('Retire pelo menos '+(total-vaultBankLimit)+' Ovinhos para validar sem ultrapassar o limite do cofre.');return;}
 $('oa-vault-code').value='oc'+vaultLink.version+'.'+vaultLink.seed+'.'+(vaultProof||'-')+'.'+amount;
 const take=amount==='t'?total:amount;
 const action=take?'Resgatar '+take+(take===1?' Ovinho':' Ovinhos'):'Guardar os novos Ovinhos';
 const input=$('oa-vault-quantity');
 if(!Number.isSafeInteger(Number(input.value))||Number(input.value)<Number(input.min)||Number(input.value)>Number(input.max))input.value=input.min;
 input.removeAttribute('aria-invalid');
 $('oa-vault-message').textContent=action+' · Saldo no cofre após confirmação do bot será de '+(total-take)+'.';
 $('oa-vault-copy').disabled=false;
}
$('oa-menu-vault').addEventListener('click',openVault);
$('oa-vault-review').addEventListener('click',openVault);
$('oa-vault-start').addEventListener('click',()=>{if(!vaultLink?.available||vaultProof||vaultFull())return;vaultMode=true;mission=true;start();$('oa-vault-start').blur()});
$('oa-vault-code-all').addEventListener('click',()=>vaultCode('t'));
$('oa-vault-code-part').addEventListener('click',()=>{
 const input=$('oa-vault-quantity'),amount=Number(input.value);
 // Zero is reserved for the explicit "store" action. An empty field also converts to zero.
 if(!Number.isSafeInteger(amount)||amount<Number(input.min)||amount>Number(input.max)){
  input.setAttribute('aria-invalid','true');
  invalidateVaultCode('Informe uma quantidade inteira de '+input.min+' a '+input.max+'.');
  input.focus?.();return;
 }
 vaultCode(amount);
});
$('oa-vault-quantity').addEventListener('input',()=>{
 $('oa-vault-quantity').removeAttribute('aria-invalid');
 invalidateVaultCode('Gere o código com a nova quantidade.');
});
$('oa-vault-quantity').addEventListener('keydown',e=>{
 if(e.key==='Enter'&&!e.repeat){e.preventDefault();$('oa-vault-code-part').click();}
});
$('oa-vault-code-store').addEventListener('click',()=>vaultCode(0));
$('vault-copy-command').addEventListener('click',async()=>{
 const text=$('vault-command-text'),msg=$('vault-command-status');
 try{
  await navigator.clipboard.writeText(text.textContent);
  msg.textContent='Comando copiado. Cole no Discord.';
 }catch{
  window.getSelection()?.selectAllChildren(text);
  msg.textContent='Copie o comando selecionado e cole no Discord.';
 }
});
$('oa-vault-copy').addEventListener('click',async()=>{
 const input=$('oa-vault-code'),code=input.value;
 if(!code)return;
 try{
  await navigator.clipboard.writeText(code);
  if(input.value===code)$('oa-vault-message').textContent='Código copiado. Envie só ao bot no Discord.';
 }catch{
  if(input.value!==code)return;
  input.focus();input.select();
  $('oa-vault-message').textContent='Copie o código selecionado e envie só ao bot no Discord.';
 }
});
function vaultStart(){
 replay='';sub=px=safe=0;py=3500;vy=170;queued=down=false;vaultRunEggs=0;
 gates=Array.from({length:6},(_,i)=>{
  const n=parseInt(vaultLink.seed[i],16),c=2.75+.5*(n%4);
  return {...gate(12+i*12,i),base:c,center:c,star:false,sy:0,sx:vaultLink.version>=2?0:(n&4?1:-1)*(n&8?1.8:1.2),type:'solid',gap:3.6,thick:.73,banana:false,chest:false,vaultChest:true,eggReward:1+parseInt(vaultLink.seed[6+i],16)%8,amp:0};
 });
}
function vaultStep(){
 if(++sub<6)return;sub=0;
 const move=Number(heldKeys.has('KeyD'))-Number(heldKeys.has('KeyA'));
 replay+=String(move+1+(queued?3:down?6:0));
 px=clamp(px+move*180,-2650,2650);
 vy=(queued?216:down?Math.min(vy,-150):vy)-23;queued=down=false;py+=vy;
 const frame=replay.length;time=frame/20;road=frame*.3;
 const g=gates[score],cy=Math.round(g.center*1000),delta=frame-(score+1)*40;
 for(const a of gates)a.z=(a.idx+1)*12-road;
 if(py<380||py>6620||(delta>=-2&&delta<=3&&Math.abs(py-cy)>1480)){
  if(frame>=safe){lives--;safe=frame+30;lifeBar();beep(155,.13)}
  py=cy;vy=85;
 }
 y=py/1000;v=vy/50;playerX=px/1000;
 if(!lives){die('Acabaram as vidas · voe novamente para validar');return}
 if(!g.used&&delta===0&&(vaultLink.version===3||Math.abs(py-cy)<=(vaultLink.version===2?1300:785)&&Math.abs(px-Math.round(g.sx*1000))<=(vaultLink.version===2?1300:745))){
  g.used=true;const added=Math.min(vaultLimit-vaultRunEggs,g.eggReward);vaultRunEggs+=added;beep(900,.2);notify(added?'Baú do Cofre · +'+added+' 🥚':'Limite diário alcançado · conclua o voo');refreshHud();
 }
 if(delta===4){g.passed=true;score++;refreshHud();beep(780,.09);
  if(score===6){
   status='over';clearDirections();updatePowerUI();
   if(vaultRunEggs){vaultProof=replay;vaultEarned=vaultRunEggs;$('oa-vault-code').value='';$('oa-vault-copy').disabled=true;$('oa-vault-message').textContent='Gere um novo código para validar este voo.';renderVault();showOverlay('Cofre coletado!',vaultEarned+' 🥚 aguardando validação. Abra o cofre para gerar seu código.','↻ Voltar ao menu',true);$('oa-vault-review').hidden=false;paid4=true}
   else showOverlay('Voo do cofre','Nenhum baú coletado. Tente novamente!','↻ Repetir',true);
  }
 }
}
$('oa-ninho').hidden=!ticket&&!account;
$('oa-ninho').addEventListener('click',async()=>{if(account){const b=$('oa-ninho');b.disabled=true;try{ticket=(await api4('start',{})).seed;if(root.dataset.screen!=='menu')return}catch(e){$('mission4').textContent=e.message;return}finally{b.disabled=false}}if(ticket){$('mission4').textContent='';vaultMode=false;mission=true;start();$('oa-ninho').blur()}});
$('oa-copy').addEventListener('click',async()=>{
 const input=$('oa-code');input.select();
 try{await navigator.clipboard.writeText(input.value);$('oa-copy').textContent='Copiado!'}catch{$('oa-copy').textContent='Selecione e copie'}
});
function missionStart(){
 replay='';sub=px=safe=0;py=3500;vy=170;queued=down=false;
 gates=Array.from({length:6},(_,i)=>{
  let n=parseInt(ticket[i],16),c=2.75+.5*(n%4);
  return {...gate(12+i*12,i),base:c,center:c,star:true,sy:0,sx:(n&4?1:-1)*(n&8?1.8:1.2),type:'solid',gap:3.6,thick:.73,banana:false,chest:false,amp:0};
 });
}
function missionStep(){
 if(vaultMode){vaultStep();return}
 if(++sub<6)return;sub=0;
 const move=Number(heldKeys.has('KeyD'))-Number(heldKeys.has('KeyA'));
 replay+=String(move+1+(queued?3:down?6:0));
 px=clamp(px+move*180,-2650,2650);
 vy=(queued?216:down?Math.min(vy,-150):vy)-23;queued=down=false;py+=vy;
 const frame=replay.length;time=frame/20;road=frame*.3;
 const g=gates[score],cy=Math.round(g.center*1000),delta=frame-(score+1)*40;
 for(const a of gates)a.z=(a.idx+1)*12-road;
 if(py<380||py>6620||(delta>=-2&&delta<=3&&Math.abs(py-cy)>1480)){
  if(frame>=safe){lives--;safe=frame+30;lifeBar();beep(155,.13)}
  py=cy;vy=85;
 }
 y=py/1000;v=vy/50;playerX=px/1000;
 if(!lives){die('Acabaram as vidas');return}
 if(delta===0&&Math.abs(py-cy)<=785&&Math.abs(px-Math.round(g.sx*1000))<=745){g.got=true;runStars++;beep(1120,.14);refreshHud()}
 if(delta===4){g.passed=true;score++;refreshHud();beep(780,.09);
  if(score===6){
   status='over';clearDirections();updatePowerUI();
   showOverlay('Voo do Ninho',runStars?runStars+' ★ · Cole o código em /ovo orbital no Discord.':'Tente de novo e colete estrelas nas laterais.','↻ Repetir',true);
   $('oa-claim').hidden=!runStars;$('oa-code').value=ticket+'.'+replay;$('oa-copy').textContent='Copiar código';if(account&&runStars){$('oa-subtitle').textContent='Validando o voo…';claim4($('oa-code').value)}
  }
 }
}

const RECOVERY_SECONDS=2, RECOVERY_SHIELD=1.55;
let recoveryLeft=0;
let slipLeft=0,slipDirection=0;
let lives=3,grace=0,bonus=0,dragX=null,voiceUntil=0,tutorial=null,tutorialQueued=false,offerOpen=false,bestAtStart=0,assistedAtStart=0;
function lifeBar(){
 const text='♥'.repeat(lives)+'♡'.repeat(3-lives)+(bonus>0?'  ⏱ '+Math.ceil(bonus):'');
 const label=$('oa-lives'),aria='Vidas: '+lives+' de 3';
 if(label.textContent!==text)label.textContent=text;
 if(label.getAttribute('aria-label')!==aria)label.setAttribute('aria-label',aria);
}
// Casual only: the Ninho integer replay follows its original independent rules.
// A key, an arrow and several fingers can all hold the same direction.
const directions=new Map();
function holdDirection(source,key){directions.set(source,key);heldKeys.add(key)}
function releaseDirection(source){
 const key=directions.get(source);if(!key)return;
 directions.delete(source);
 for(const other of directions.values())if(other===key)return;
 heldKeys.delete(key);
}
function clearDirections(){directions.clear();heldKeys.clear()}
function clearFlightInput(){clearDirections();dragX=null;sideV=0;queued=down=false;flightEpoch++}
let flightEpoch=0;

// Touch flight buttons act on press. Other buttons wait for a valid release,
// including on browsers that omit click when a second finger is down.
function actionButton(id,action,instant=false){
 const button=$(id);
 let press=null,touch=false;
 button.addEventListener('pointerdown',e=>{
  if(e.button!==0||button.disabled)return;
  touch=e.pointerType==='touch';
  press={id:e.pointerId,x:e.clientX,y:e.clientY,epoch:flightEpoch,state:status};
  if(!touch)return;
  if(instant){e.preventDefault();press=null;action();return}
  button.setPointerCapture?.(e.pointerId);
 });
 function cancel(e){if(press?.id===e.pointerId)press=null}
 button.addEventListener('pointercancel',cancel);
 button.addEventListener('lostpointercapture',cancel);
 button.addEventListener('pointermove',e=>{
  if(touch&&press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>15)press=null;
 });
 button.addEventListener('pointerup',e=>{
  if(!touch||press?.id!==e.pointerId)return;
  const p=press;press=null;
  if(button.disabled||p.epoch!==flightEpoch||p.state!==status)return;
  const r=button.getBoundingClientRect();
  if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)action();
 });
 button.addEventListener('click',e=>{
  if(e.detail>0&&(touch||!press||press.epoch!==flightEpoch||press.state!==status))return;
  press=null;action();
 });
}
function flightClick(id,action){
 actionButton(id,()=>{if(status==='playing'||status==='recovering')action()},true);
}
function recoveryUI(){
 const card=$('oa-recovery');
 card.hidden=status!=='recovering';
 if(!card.hidden){
  const seconds=Math.ceil(recoveryLeft);
  if($('oa-recovery-count').textContent!==seconds+' s')$('oa-recovery-count').textContent=seconds+' s';
  $('oa-recovery-fill').style.transform='scaleX('+clamp(recoveryLeft/RECOVERY_SECONDS,0,1)+')';
  const hint=keyLabel(settings.keys.flap)+' / ↑ Voar para voltar';if($('oa-recovery-hint').textContent!==hint)$('oa-recovery-hint').textContent=hint;
 }
}
function clearRecovery(){recoveryLeft=0;$('oa-recovery').hidden=true;}
function beginRecovery(reason,gate){
 // Move only as far as necessary into the safe opening. Boundaries require a
 // new safe height; lateral position stays where the player left it.
 const next=gate||gates.find(g=>!g.passed&&!g.broken);
 const center=next?next.center:3.5;
 const half=next?Math.max(.2,next.gap/2-.55):1;
 y=gate?clamp(y,Math.max(.8,center-half),Math.min(6.2,center+half)):clamp(center,1.6,5.4);
 v=0;bank=0;slipLeft=slipDirection=0;clearFlightInput();parts=[];lastFlap=-1;
 grace=RECOVERY_SHIELD;recoveryLeft=RECOVERY_SECONDS;status='recovering';resetFrameMeter();
 $('oa-recovery-title').textContent=lives===1?'Última vida!':'Perdeu uma vida!';
 $('oa-recovery-detail').textContent=reason+' · '+lives+'/'+3+' vidas';
 recoveryUI();updatePowerUI();beep(155,.13);
}
function resumeRecovery(){
 if(status!=='recovering'||$('oa-settings').open||document.hidden)return false;
 clearRecovery();clearFlightInput();v=0;bank=0;lastFlap=-1;status='playing';
 if(saveBlocked&&runMode!=='practice'){home();return false;}
 accumulator=0;resetFrameMeter();last=performance.now();updatePowerUI();return true;
}
function advanceRecovery(dt){
 if(status!=='recovering'||document.hidden||$('oa-settings').open)return;
 recoveryLeft=Math.max(0,recoveryLeft-dt);
 if(recoveryLeft<=1e-8)resumeRecovery();else recoveryUI();
}
function hurt(reason,gate){
 if(grace>0){if(!gate){y=clamp(y,.345,6.655);v=0;}return}
 if(tutorial){grace=1.2;lastFlap=-1;y=gate?gate.center:clamp(gates.find(g=>!g.passed)?.center||3.5,2,5);v=0;bank=0;clearFlightInput();beep(155,.13);notify('Sem problema! Voe de novo.');return}
 lineCount=0;lives--;lifeBar();
 if(lives<=0){clearFlightInput();die(reason);return}
 beginRecovery(reason,gate);
}
function voice(i){
 if(!sound||settings.volume===0){if(root.dataset.screen==='collection')$('oa-skin-detail').textContent='Ative os efeitos nas configurações';else notify('Ative FX para ouvir a skin');return}
 if(performance.now()<voiceUntil)return;
 voiceUntil=performance.now()+380;
 const riffs=[[330,495,660],[810,630,900],[530,1060],[392,440,587,784],[220,165],[115,96,73],[880,1108,1318],[740,659,988],[275,550,412,825],[186,247,371],[540,405,303],[693,925],[147,220,196],[1047,1568,1397],[587,698,587,932],[163,130,98],[294,587,440],[1234,822],[349,523,466,698],[520,390,780,392],[460,690,350],[172,258,510,680],[522,440,660],[392,523,784],[300,480,720],[240,180,300],[190,145,120],[262,392,523,784],[515,638,522],[280,560,315],[150,225,300,450],[294,220,440,587]];
 riffs[i].forEach((f,j)=>window.setTimeout?.(()=>beep(f,.11+(i%3)*.025,i%2?'triangle':'sine',.055),j*84));
}
const eggArt444=new Image();eggArt444.src='assets/icons/egg.webp';
function drawItem(g){
 const p=proj(g.vaultChest?g.sx:g.bx,g.center,g.z-(g.vaultChest?0:4));if(!p)return;
 const size=clamp(cam.f/p[2]*.52,6,44);
 ctx.save();ctx.translate(p[0],p[1]);ctx.scale(size,size);ctx.lineWidth=.09;ctx.lineJoin='round';ctx.strokeStyle='#372141';
 if(g.chest||g.vaultChest){
  let lid=ctx.createLinearGradient(0,-.74,0,.6);['#ffe19c','#d87636','#833747','#512044'].forEach((c,i)=>lid.addColorStop(i/3,c));
  ctx.beginPath();ctx.moveTo(-.84,.62);ctx.lineTo(-.84,-.32);ctx.quadraticCurveTo(-.84,-.81,0,-.78);ctx.quadraticCurveTo(.84,-.81,.84,-.32);ctx.lineTo(.84,.62);ctx.closePath();ctx.fillStyle=lid;ctx.fill();ctx.stroke();
  ctx.fillStyle='#461f39';ctx.fillRect(-.84,-.23,1.68,.24);ctx.fillStyle='#ffd367';ctx.fillRect(-.84,-.17,1.68,.12);
  for(let x of [-.65,.65]){ctx.fillRect(x-.09,-.58,.18,1.15);for(let y of [-.39,.41])ellipse(x,y,.045,.045,'#853831')}
  if(g.vaultChest){if(eggArt444.complete&&eggArt444.naturalWidth)ctx.drawImage(eggArt444,-.62,-1.61,1.24,1.24);else{ellipse(0,-.98,.25,.34,'#fff2af');ellipse(-.07,-1.05,.065,.105,'#fffaf0');}}
  else{ctx.font='bold .43px system-ui';ctx.textAlign='center';ctx.fillStyle='#fff6c5';ctx.fillText(g.chestReward==='shield'?'ESC':g.chestReward==='slow'?'Ⅱ':'+',0,-.41);}
  ctx.rotate(Math.PI/4);ctx.fillStyle='#ffec94';ctx.fillRect(-.26,-.26,.52,.52);ctx.strokeRect(-.26,-.26,.52,.52);ctx.fillStyle='#44eae4';ctx.fillRect(-.15,-.15,.3,.3);ctx.fillStyle='#fff';ctx.fillRect(-.12,-.12,.13,.13);
 }else{
  // Casca aberta (três abas), com contorno legível em mapas claros.
  ctx.strokeStyle='#704528';ctx.lineWidth=.105;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-.12,.30);ctx.quadraticCurveTo(-.37,-.31,-.18,-.73);ctx.lineTo(-.11,-.89);ctx.lineTo(.12,-.88);ctx.quadraticCurveTo(.38,-.41,.22,.23);ctx.closePath();ctx.fillStyle='#ffe76b';ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-.06,.13);ctx.quadraticCurveTo(-.54,.06,-.96,-.4);ctx.quadraticCurveTo(-1.05,.26,-.54,.55);ctx.quadraticCurveTo(-.32,.7,.01,.39);ctx.closePath();ctx.fillStyle='#efbb32';ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(.06,.14);ctx.quadraticCurveTo(.60,.1,.96,-.37);ctx.quadraticCurveTo(1.04,.26,.61,.55);ctx.quadraticCurveTo(.33,.72,-.01,.39);ctx.closePath();ctx.fillStyle='#f9cf48';ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-.16,.17);ctx.quadraticCurveTo(-.21,-.37,-.07,-.70);ctx.lineTo(.06,-.69);ctx.quadraticCurveTo(.23,-.28,.16,.19);ctx.quadraticCurveTo(.36,.66,0,.89);ctx.quadraticCurveTo(-.32,.70,-.16,.17);ctx.closePath();ctx.fillStyle='#fff0a6';ctx.fill();ctx.stroke();
  ctx.fillStyle='#89512d';ctx.fillRect(-.11,-.95,.21,.13);
  ctx.strokeStyle='#fff3a3';ctx.lineWidth=.08;ctx.beginPath();ctx.moveTo(-.82,-.18);ctx.quadraticCurveTo(-.53,.25,-.28,.3);ctx.moveTo(.82,-.17);ctx.quadraticCurveTo(.53,.25,.28,.3);ctx.stroke();
 }
 ctx.restore();
}

function gate(z,idx){
 const m=modes[runMode],mapId=(mapStart+Math.floor(idx/6))%maps.length,level=idx,early=mission||runMode==='practice'?0:clamp(1-idx/6,0,1);
 const base=idx===0?3.5:clamp((gates.length?gates[gates.length-1].base:3.45)+rand(-1.0,1.0)*(1-.55*early),2.2,4.7);
 const minGap=runMode==='practice'?2.32+m.extraGap:runMode==='turbo'?2.42:2.62;
 const gap=Math.max(minGap,3.25+m.extraGap-level*.019)+.5*early;
 const moving=runMode!=='practice'&&level>=5&&((idx+1)%3===0||maps[mapId].kind==='neon'&&idx%2===0);
 const type=runMode!=='practice'&&idx>=8&&idx%7===1?'double':moving?'moving':runMode!=='practice'&&idx>=4&&idx%4===3?'pulse':idx%4===3?'split':'solid';
 return{z,idx,mapId,base,gap,baseGap:gap,phase:rand(0,Math.PI*2),amp:type==='moving'?Math.min(runMode==='turbo'?.54:.46,.27+level*.006):0,type,thick:type==='double'?2.1:.73,passed:false,star:idx%2===0,sx:((idx%4===2)?1:-1)*rand(1.08,1.95),sy:idx===0?0:rand(-.36,.36),
 chest:idx%4===1,chestReward:['life','slow','shield'][Math.floor(idx/4)%3],
 banana:runMode!=='practice'&&idx>=5&&idx%4!==1&&(runMode==='turbo'?idx%5===4:idx%11===8),
 bx:idx%4===1?(idx===1?0:idx%8===1?-.45:.45):(idx%2?1.35:-1.35),used:false,got:false,center:base,width:8.3};
}
function preview(){gates=[];mapStart=curMap;gates.push(gate(16,0),gate(30,1),gate(44,2));y=3.42;v=0;road=0;}
function start(){if(paid4){home();return}if($('oa-settings').open)return;lineCount=slips=sectorStars=runEggs=0;runTokens4=profile.tokens;clearRecovery();clearFlightInput();if(!saveBlocked)canWrite();{const tut=tutorialQueued&&!mission;tutorial=tut?{step:0,n:0}:null;}runMode=mission||saveBlocked||writerPending||tutorial?'practice':settings.difficulty;$('oa-claim').hidden=true;lives=3;grace=bonus=0;slipLeft=slipDirection=0;dragX=null;setScreen('game');accumulator=0;last=mission?0:performance.now();mapFlash=0;previousMap=null;score=0;runStars=0;activePower=null;powerCooldown=0;runAssisted=false;clearDirections();playerX=sideV=0;resetFrameMeter();idSeq=0;time=0;road=0;y=3.45;v=3.65;parts=[];bank=0;lastFlap=mission?0:-1;visitedInRun=new Set();mapStart=profile.map<0?Math.floor(Math.random()*maps.length):profile.map;curMap=mapStart;gates=[];const lead=mission||runMode==='practice'?0:3.5;for(let i=0;i<5;i++)gates.push(gate(13+lead+i*modes[runMode].spacing,idSeq++));if(vaultMode)vaultStart();else if(mission)missionStart();status='playing';bestAtStart=profile.best;assistedAtStart=profile.assistedBest;offerOpen=false;soundtrack();$('oa-overlay').hidden=true;$('oa-pause').disabled=false;$('oa-pause').textContent='Pausa';$('oa-pause').setAttribute('aria-label','Pausar jogo');if(tutorial)tutorialShow();else $('oa-coach').hidden=true;refreshMeta();render();beep(630,.12,'triangle')}
function pause(){
 if(status==='playing'||status==='recovering'){
  status='paused';resetFrameMeter();clearFlightInput();recoveryUI();updatePowerUI();$('oa-power-status').hidden=!activePower&&powerCooldown<=0;accumulator=0;
  $('oa-coach').hidden=true;showOverlay('Pausa','Seu voo está esperando.','▶ CONTINUAR',true);$('oa-pause').textContent='Voltar';$('oa-pause').setAttribute('aria-label','Continuar jogo');
 }else if(status==='paused'){
  if(saveBlocked&&runMode!=='practice'){home();return;}
  status=recoveryLeft>0?'recovering':'playing';updatePowerUI();$('oa-overlay').hidden=true;$('oa-pause').textContent='Pausa';$('oa-pause').setAttribute('aria-label','Pausar jogo');
  last=performance.now();accumulator=0;resetFrameMeter();recoveryUI();if(tutorial)tutorialShow();render();
 }
}
function home(){clearRecovery();clearFlightInput();slipLeft=slipDirection=0;paid4=false;vaultMode=false;mission=false;tutorial=null;offerOpen=false;$('oa-coach').hidden=true;$('oa-claim').hidden=true;bonus=grace=0;activePower=null;powerCooldown=0;runAssisted=false;clearDirections();playerX=sideV=0;status='menu';setScreen('menu');soundtrack();if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});runMode=saveBlocked?'practice':settings.difficulty;score=0;runStars=0;curMap=profile.map<0?curMap:profile.map;preview();showOverlay('Voe sem cair!','Atravesse os portais, colete estrelas e descubra novos mundos.','▶ JOGAR');$('oa-pause').textContent='Pausa';refreshMeta()}
function die(reason){if(status!=='playing')return;clearRecovery();clearFlightInput();status='over';slipLeft=slipDirection=0;tutorial=null;$('oa-coach').hidden=true;bonus=grace=0;lifeBar();activePower=null;powerCooldown=0;clearDirections();if(ranked()){profile.runs++;if(runAssisted)profile.assistedBest=Math.max(profile.assistedBest,score);else profile.best=Math.max(profile.best,score);checkAchievements()}else refreshHud();updatePowerUI();beep(155,.28,'sawtooth',.06);if(settings.particles&&!(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches)){ $('oa-stage').classList.remove('oa-flash');void $('oa-stage').offsetWidth;$('oa-stage').classList.add('oa-flash');}showOverlay('Eita, caiu!',reason+' · '+score+' ponto'+(score===1?'':'s')+' · '+runStars+' estrela'+(runStars===1?'':'s')+(ranked()?' · +'+(profile.tokens-runTokens4)+' ✦':''),'↻ TENTAR DE NOVO',true);if(!mission)fillSummary();}
function flap(){if($('oa-settings').open||root.dataset.screen==='collection')return;if(offerOpen){startTutorial();return}if(status==='menu'||status==='over'){start();return}if(status==='paused'){pause();return}if(status==='recovering'&&!resumeRecovery())return;if(status!=='playing')return;if(mission){queued=true;beep(425,.06,'triangle',.035);return}if(time-lastFlap<.11)return;lastFlap=time;v=modes[runMode].flap;beep(425,.065,'triangle',.035);if(tutorial)tutorialEvent('flap');if(fx.particles&&settings.animation)for(let i=0;i<Math.ceil(fx.trail*settings.animation/2);i++)parts.push({x:playerX+rand(-.25,.25),y:y+rand(-.15,.15),z:rand(-.1,.5),vx:rand(-.5,.5),vy:rand(-1.4,.2),vz:rand(1.3,3),life:rand(.25,.55),max:.55,stamp:own(trailCatalog,settings.trail)?settings.trail:null,tint:i,color:settings.trail==='gold'?'#ffdb70':settings.trail==='aurora'?(i%2?'#7cffe8':'#e2a2ff'):maps[curMap].glow});}
actionButton('oa-play',()=>{if(status==='paused')pause();else if(offerOpen)startTutorial();else start();$('oa-play').blur();});actionButton('oa-home',home);actionButton('oa-pause',pause);flightClick('oa-flap',flap);actionButton('oa-recovery-resume',()=>{flap();$('oa-recovery-resume').blur()});
// ===== V4.1 · tutorial interativo (usa o modo Treino: sem progresso, sem consumir poderes, sem perder vidas) =====
const tutSteps=[
 {t:'1/5 · Voar',m:'Dê 3 batidas de asa. Use ↑ Voar, um clique curto ou a tecla de voo.',goal:'flap',n:3},
 {t:'2/5 · Altura',m:'Passe pelo vão do portal. A barra ALTURA, à direita, mostra onde fica a abertura segura.',goal:'gate',n:1},
 {t:'3/5 · Estrelas',m:'Pegue uma estrela ★ a cada 2 portais. Use ← → ou arraste para os lados. Para subir enquanto arrasta, use ↑ Voar ou a tecla de voo.',goal:'star',n:1},
 {t:'4/5 · Portais e itens',m:'Passe mais 2 portais. Baús ajudam. No Clássico e Turbo, cascas de banana causam uma leve escorregada lateral. São 3 vidas, com recuperação de até 2 s e escudo curto após cada batida no voo normal.',goal:'gate',n:2},
 {t:'5/5 · Poderes',m:'Compre poderes na Lojinha ✦ e use na partida pelos botões ou teclas: 🔥 Rage [1] atravessa portais · ⚡ Velocidade [2] · ◉ Hitbox [3] encolhe · ⏱ Lento [4] desacelera.',goal:'ack',n:1}
];
function startTutorial(){tutorialQueued=true;offerOpen=false;start();tutorialQueued=false}
function tutorialShow(){const c=$('oa-coach');if(!tutorial){c.hidden=true;return}const s=tutSteps[tutorial.step];$('oa-coach-title').textContent=s.t;$('oa-coach-text').textContent=s.m;$('oa-coach-count').textContent=s.goal==='ack'?'':tutorial.n+'/'+s.n;$('oa-coach-ack').hidden=s.goal!=='ack';c.hidden=false}
function tutorialEvent(kind){if(!tutorial)return;const s=tutSteps[tutorial.step];if(!s||s.goal!==kind)return;tutorial.n++;if(tutorial.n>=s.n)tutorialNext();else tutorialShow()}
function tutorialNext(){tutorial.step++;tutorial.n=0;beep(1120,.12,'triangle');if(tutorial.step>=tutSteps.length)tutorialFinish();else tutorialShow()}
function tutorialFinish(){clearFlightInput();tutorial=null;$('oa-coach').hidden=true;settings.tutorialDone=true;saveSettings();status='over';activePower=null;updatePowerUI();render();showOverlay('Tutorial concluído!','Você já sabe o essencial. Agora vale recorde, estrelas e tokens!','▶ JOGAR',true)}
actionButton('oa-coach-ack',()=>tutorialEvent('ack'));
actionButton('oa-coach-skip',()=>{settings.tutorialDone=true;saveSettings();home()});
actionButton('oa-skip-tut',()=>{settings.tutorialDone=true;saveSettings();offerOpen=false;start()});
$('oa-tutorial-btn').addEventListener('click',()=>{closeSettings();startTutorial()});
function offerTutorial(){if($('oa-settings').open)return;offerOpen=true;status='menu';runMode=settings.difficulty;setScreen('game');preview();showOverlay('Primeira vez por aqui?','Um tutorial rápido (~30 s) mostra como voar, passar portais, pegar estrelas e usar poderes. Dá para pular agora e rever depois em Configurações.','▶ TUTORIAL',true);refreshMeta();render()}
function playClick(){if(!settings.tutorialDone&&profile.runs===0&&!saveBlocked&&!writerPending){offerTutorial();return}start()}

// ===== V4.1 · resumo do game over: recorde, recompensas e metas próximas =====
const statVal=k=>k==='secretCount'?profile.secrets.length:k==='xp'?profile.total+profile.stars*2:k==='visited'?profile.visited.length:profile[k];
function nextGoals(){
 let ns=null,na=null;
 for(const s of skins){if(s.req(profile))continue;const g=skinGoals[s.i];if(!g)continue;const val=statVal(g[0]),f=Math.min(1,val/g[1]);if(!ns||f>ns.f)ns={s,val,goal:g[1],f}}
 for(const a of achievements){if(profile.ach.includes(a.id)||a.id==='collection')continue;const g=goals4[a.id];if(!g)continue;const val=g[0]==='level'?level():g[0]==='skins'?skins.filter(u=>u.req(profile)).length:progress4(profile,g[0]),f=Math.min(1,val/g[1]);if(!na||f>na.f)na={a,val,goal:g[1],f}}
 return {ns,na};
}
function fillSummary(){
 const box=$('oa-summary');box.replaceChildren();
 if(!ranked()){box.append(el4('div','Treino: esta partida não conta recorde, estrelas nem tokens.','oa-sum-row'));box.hidden=false;return}
 const rec=runAssisted?profile.assistedBest:profile.best,prev=runAssisted?assistedAtStart:bestAtStart,isNew=score>prev&&score>0;
 box.append(iconText(el4('div',null,'oa-sum-row oa-sum-main'),(runAssisted?'Recorde com poderes: ':'Recorde: ')+rec+(isNew?'  🏆 Novo recorde!':score>0&&rec>score?'  ·  faltaram '+(rec-score+1)+' para superar':'')));
 const tok=profile.tokens-runTokens4;
 box.append(el4('div','Nesta partida: '+score+(score===1?' portal':' portais')+' · '+runStars+' ★ · +'+tok+' ✦ · +'+runEggs+' 💎 Cristais','oa-sum-row'));
 const {ns,na}=nextGoals();
 if(ns){const r=el4('div',null,'oa-sum-row');r.append(el4('span','Próxima skin: '+ns.s.n+' · '+Math.min(ns.goal,ns.val)+'/'+ns.goal+' ('+ns.s.desc+')'),meter4(ns.val,ns.goal));box.append(r)}
 if(na){const r=el4('div',null,'oa-sum-row');r.append(el4('span','Próxima conquista: '+na.a.n+' · '+Math.min(na.goal,na.val)+'/'+na.goal),meter4(na.val,na.goal));box.append(r)}
 box.hidden=false;
}

// ===== V4.1 · contorno opcional da hitbox real (raio fixo, igual para todas as skins) =====
function hitboxOverlay(){const p=proj(playerX,y,0);if(!p)return;const r=(activePower?.key==='mini'?.145:.285)*cam.f/p[2];ctx.save();ctx.strokeStyle='#ffffffd9';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();ctx.arc(p[0],p[1],r,0,Math.PI*2);ctx.stroke();ctx.restore()}

let listening='';
function showKeys(){
 for(const k of Object.keys(defaults))$('bind-'+k).textContent=listening===k?'…':keyLabel(settings.keys[k]);
 $('oa-kfly').textContent=keyLabel(settings.keys.flap);
 $('oa-kpause').textContent=keyLabel(settings.keys.pause);
 updateFullscreenLabel();
 for(const [k,id,arrow] of [['left','a','←'],['right','d','→'],['up','w','↑'],['down','s','↓']])$('oa-pad-'+id).textContent=keyLabel(settings.keys[k])+' '+arrow;
}
for(const k of Object.keys(defaults))$('bind-'+k).addEventListener('click',()=>{listening=k;showKeys();$('key-msg').textContent=actions[k]+' · pressione uma letra, número ou espaço. Esc cancela.'});
$('reset-keys').addEventListener('click',()=>{settings.keys={...defaults};listening='';applySettings();$('key-msg').textContent='Teclas restauradas.'});
for(const event of ['close','oa-category-change'])$('oa-settings').addEventListener(event,()=>{listening='';$('key-msg').textContent='';showKeys()});
document.addEventListener('keydown',e=>{
 if(nightMode||e.target===$('oa-code')||e.target===$('oa-vault-code'))return;
 if(!root.isConnected||e.ctrlKey||e.metaKey||e.altKey)return;
 const code=e.code;
 if($('oa-settings').open){
  if(!listening||e.repeat||code==='Tab')return;
  e.preventDefault();
  if(code==='Escape'){listening='';showKeys();$('key-msg').textContent='';return}
  if(!allowed(code)){$('key-msg').textContent='Use A–Z, 0–9 ou espaço.';return}
  const other=Object.keys(defaults).find(k=>settings.keys[k]===code);
  const next={...settings.keys};
  if(other)next[other]=next[listening];
  next[listening]=code;
  $('key-msg').textContent=other&&other!==listening?'Teclas trocadas com '+actions[other]+'.':'Tecla salva.';
  settings.keys=next;listening='';applySettings();return;
 }
 if(e.repeat||['input','select','textarea'].includes(e.target?.tagName?.toLowerCase()))return;
 if(root.dataset.screen==='menu'&&code==='KeyJ'){
  e.preventDefault();toggleJazz();return;
 }
 if(concert&&code==='Escape'){e.preventDefault();endConcert();return}
 const k=settings.keys;
 if(root.dataset.screen==='menu'&&mascotHover&&['KeyP','KeyC','KeyD','KeyG','KeyB'].includes(code)){e.preventDefault();mascotKey(code);return}
 if(code===k.voice){e.preventDefault();voice(profile.skin);return}
 if(code===k.full&&root.dataset.screen==='game'){e.preventDefault();fullscreen();return}
 if(code===k.pause||code==='Escape'){
  if(status==='playing'||status==='paused'||status==='recovering'){e.preventDefault();pause()}
  else if(root.dataset.screen==='collection')home();
  return;
 }
 if(root.dataset.screen==='collection')return;
 if(status==='recovering'){
  const fly=code===k.flap||code==='ArrowUp'||(settings.wasd&&code===k.up);
  const left=code==='ArrowLeft'||(settings.wasd&&code===k.left),right=code==='ArrowRight'||(settings.wasd&&code===k.right);
  const descend=code==='ArrowDown'||(settings.wasd&&code===k.down);
  if(fly||left||right||descend){
   e.preventDefault();
   if(fly)flap();
   else if(resumeRecovery()&&(left||right))holdDirection(code,left?'KeyA':'KeyD');
  }
  return;
 }
 if(status==='playing'){
  for(const id of Object.keys(powers))if(code===k[id]){e.preventDefault();activatePower(id);return}
  if(code==='ArrowLeft'||code==='ArrowRight'||(settings.wasd&&[k.left,k.right].includes(code))){e.preventDefault();holdDirection(code,code===k.left||code==='ArrowLeft'?'KeyA':'KeyD');return}
  if(code==='ArrowDown'||(settings.wasd&&code===k.down)){e.preventDefault();mission?down=true:v=Math.min(v,-3.1);return}
 }
 if(code===k.flap||code==='ArrowUp'||(settings.wasd&&code===k.up)){
  if(code==='Space'&&status!=='playing'&&['BUTTON','A'].includes(e.target?.tagName))return;
  e.preventDefault();flap();
 }else if(code===k.retry&&status==='over'){e.preventDefault();start()}
});
document.addEventListener('keyup',e=>releaseDirection(e.code));
// One gesture owns the flight area. A finger on a button can be the primary touch.
// Commit a flap only after release, when we know this was not a drag.
function flightPointerStart(e){
 if(dragX||e.button!==0||!['playing','recovering'].includes(status))return;
 const touch=e.pointerType==='touch';
 if(!touch&&e.isPrimary===false)return;
 e.preventDefault();
 const rect=canvas.getBoundingClientRect();
 // Invert the projection at the player's depth. Measure once, not per move.
 const scale=Math.min(rect.width/W,rect.height/H);
 dragX={id:e.pointerId,x:e.clientX,y:e.clientY,touch,when:performance.now(),
  moved:false,steer:false,slop:touch?9:5,target:playerX,origin:playerX,
  units:-cam.z/(cam.f*Math.max(.01,scale))};
 canvas.setPointerCapture?.(e.pointerId);
}
function flightPointerMove(e){
 const d=dragX;
 if(!d||d.id!==e.pointerId)return;
 const dx=e.clientX-d.x;
 if(Math.hypot(dx,e.clientY-d.y)>d.slop)d.moved=true;
 if(mission||(!d.steer&&Math.abs(dx)<=d.slop))return;
 if(status==='recovering'){
  if(!resumeRecovery())return;
  dragX=d;
 }
 if(status!=='playing')return;
 if(!d.steer){d.steer=true;d.origin=playerX}
 d.target=clamp(d.origin+dx*d.units,-2.65,2.65);
}
function flightPointerEnd(e){
 const d=dragX;
 if(!d||d.id!==e.pointerId)return;
 dragX=null;
 if(d.steer)sideV=0;
 if(e.type!=='pointerup'||e.button!==0||d.moved||d.touch&&!settings.tapFly)return;
 if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>d.slop||performance.now()-d.when>=(d.touch?300:450))return;
 if(status==='playing'||status==='recovering')flap();
}
canvas.addEventListener('pointerdown',flightPointerStart);
canvas.addEventListener('pointermove',flightPointerMove);
for(const ev of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(ev,flightPointerEnd);
window.addEventListener('blur',()=>{clearFlightInput();if(status==='playing'||status==='recovering')pause()});
for(const [key,id] of [['KeyA','oa-pad-a'],['KeyD','oa-pad-d'],['KeyA','left44'],['KeyD','right44']]){
 const b=$(id);
 b.addEventListener('pointerdown',e=>{
  if(e.button!==0||status==='recovering'&&!resumeRecovery()||status!=='playing')return;
  e.preventDefault();holdDirection(e.pointerId,key);b.setPointerCapture?.(e.pointerId);
 });
 for(const ev of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(ev,e=>releaseDirection(e.pointerId));
}
 flightClick('oa-pad-w',flap);flightClick('oa-pad-s',()=>{if(status==='recovering'){resumeRecovery();return}if(status==='playing')mission?down=true:v=Math.min(v,-3.1)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&(status==='playing'||status==='recovering'))pause()});
function progressSpeed(mode,points,seconds=time){
 const m=modes[mode];
 if(mode==='practice')return Math.min(m.max,m.speed+points*m.acc);
 // Keep a gentle start. After the first minute the curve continues up to 4 minutes.
 const base=m.speed+Math.min(1,points/26)*(m.max-m.speed);
 return base*Math.min(1,.8+.05*points)+clamp((seconds-60)/180,0,1)*(mode==='turbo'?.95:.85);
}
function step(dt){
 if(status!=='playing')return;
 if(mission){missionStep();return}
 grace=Math.max(0,grace-dt);if(bonus>0){bonus=Math.max(0,bonus-dt);lifeBar()}
 time+=dt;if(!tutorial&&Math.floor(time*4)!==Math.floor((time-dt)*4))$('oa-pace').textContent='⚡ '+progressSpeed(runMode,score).toFixed(1)+' u/s';const mode=modes[runMode],normalSpeed=runMode==='practice'&&tutorial?progressSpeed(runMode,score)*.85:progressSpeed(runMode,score);
 const rage=activePower?.key==='rage',mini=activePower?.key==='mini';
 const speed=rage?Math.max(normalSpeed,activePower.dash):normalSpeed*(activePower?.key==='speed'?1.35:activePower?.key==='slow'||bonus>0?.68:1);
 slipLeft=Math.max(0,slipLeft-dt);
 const slide=slipDirection*.9*(slipLeft/.7);
 const steering=dragX?.steer;
 const lateral=steering?clamp((dragX.target-playerX)*9,-3.6,3.6):(Number(heldKeys.has('KeyD'))-Number(heldKeys.has('KeyA')))*3.6;
 sideV+=(lateral-sideV)*Math.min(1,dt*12);
 const dx=steering?clamp(sideV*dt,Math.min(0,dragX.target-playerX),Math.max(0,dragX.target-playerX)):sideV*dt;
 playerX=clamp(playerX+dx+slide*dt,-2.65,2.65);
 if(playerX<=-2.65||playerX>=2.65||steering&&Math.abs(dragX.target-playerX)<.005)sideV=0;
 v-=mode.gravity*(runMode==='practice'?1:Math.min(1,.45+time*.55))*dt;y+=v*dt;road+=speed*dt;
 mapFlash=Math.max(0,mapFlash-dt);
 bank+=(clamp(-v*.075,-.38,.38)-bank)*Math.min(1,dt*10);
 const radius=mini?.145:.285;
 for(const g of gates){
  g.z-=speed*dt;g.center=g.base+Math.sin(time*1.55+g.phase)*g.amp;
  g.gap=g.baseGap+(g.type==='pulse'?.25*Math.sin(time*2+g.phase):0);
 }
 if(y<radius+.06||y>7-radius-.06){
  if(rage||grace>0){y=clamp(y,radius+.06,7-radius-.06);v=0;}
  else{hurt(y<1?'Você tocou o chão':'Você saiu do corredor');if(status!=='playing')return;}
 }
 for(const g of gates){
  if((g.chest||g.banana)&&!g.used&&Math.abs(g.z-4)<(g.chest?1.1:.62)&&((y-g.center)/(g.chest?1.18:.53))**2+((playerX-g.bx)/(g.chest?1.4:.64))**2<=1){
   g.used=true;
   if(g.chest){
    if(g.chestReward==='shield'){grace=Math.max(grace,2.5);notify('Baú · Escudo de 2,5 s')}
    else if(g.chestReward==='slow'){bonus=Math.max(bonus,5);notify('Baú · 5 s de câmera lenta')}
    else if(lives<3){lives++;notify('Baú · +1 vida')}else{bonus=Math.max(bonus,5);notify('Baú · 5 s de câmera lenta')}
    if(lives!==1)lineCount=0;lifeBar();beep(900,.2);localChest();
   }else if(!rage&&!grace){slips++;slipLeft=.7;slipDirection=playerX>=g.bx?1:-1;notify('Casca de banana! Escorregou!');beep(270,.16);beep(475,.09,'triangle',.035)}
  }
  if(g.star&&!g.got&&Math.abs(g.z)<.65&&((y-g.center-g.sy)/.81)**2+((playerX-g.sx)/.92)**2<=1){
   g.got=true;if(tutorial)tutorialEvent('star');beep(1120,.14,'triangle');
   if(fx.particles)for(let i=0;i<fx.stars;i++)parts.push({x:playerX+rand(-.3,.3),y:y+rand(-.25,.25),z:.1,vx:rand(-1.8,1.8),vy:rand(-1.8,1.8),vz:rand(-.5,2),life:.65,max:.65,color:'#ffdf66'});
  }
  if(rage&&!g.broken&&!g.passed&&g.z<.68&&g.z+g.thick>-.3&&activePower.broken<5){g.broken=true;activePower.broken++;profile.broken++;if(fx.particles)for(let i=0;i<fx.burst;i++)parts.push({x:rand(-3,3),y:rand(.4,6.6),z:g.z,vx:rand(-4,4),vy:rand(-3,3),vz:rand(-2,6),life:.65,max:.65,color:i%2?'#ff554e':maps[g.mapId].light});beep(170,.1,'triangle');checkAchievements();}
 if(!g.broken&&g.z<.32&&g.z+g.thick>-.22){let low=g.center-g.gap/2,high=g.center+g.gap/2;let inset=0;if(y-radius<low+inset||y+radius>high-inset){if(!rage){hurt('Você bateu no portal',g);if(status!=='playing')return;}}}
  if(g.z+g.thick<-.25&&!g.passed){
   g.passed=true;score++;if(g.got)runStars++;if(tutorial)tutorialEvent('gate');
   if(ranked()){if(g.got){profile.stars++;earn(starTokenReward);}profile.total++;earn(1);if(runAssisted)profile.assistedBest=Math.max(profile.assistedBest,score);else{profile.best=Math.max(profile.best,score);if(runMode==='turbo')profile.turboBest=Math.max(profile.turboBest,score);else profile.classicBest=Math.max(profile.classicBest,score);}}
   beep(780,.09,'triangle',.05);
   visit(g.mapId);
   if(ranked()){
    lineCount=lives===1?lineCount+1:0;
    if(lineCount>=30)reveal('line');
    if(slips>=5)reveal('banana5');
    if(score>=100&&!runAssisted)reveal('century');
    if(visitedInRun.size===maps.length)reveal('cosmos');
    if(g.got)sectorStars++;
    if(score%6===0){
     if(g.mapId===3&&profile.skin===29)reveal('ice');
     if(g.mapId===4&&sectorStars===3)reveal('echo');
     sectorStars=0;
    }
   }
   if(score%6===0){previousMap=maps[curMap];curMap=(mapStart+Math.floor(score/6))%maps.length;mapFlash=fx.transition?.75:0;soundtrack();notify('🌎 Novo mapa: '+maps[curMap].n);}
   if(ranked())checkAchievements();else refreshHud();
  }
 }
 while(gates.length&&gates[0].z<-9)gates.shift();
 ensureGates(5);
 if(activePower){const before=Math.ceil(activePower.remaining*10);activePower.remaining-=dt;if(activePower.remaining<=1e-8){activePower=null;powerCooldown=3;updatePowerUI();}else if(Math.ceil(activePower.remaining*10)!==before)updatePowerUI();}
 else if(powerCooldown>0){const before=Math.ceil(powerCooldown*10);powerCooldown=Math.max(0,powerCooldown-dt);if(powerCooldown<=1e-8)powerCooldown=0;if(powerCooldown===0||Math.ceil(powerCooldown*10)!==before)updatePowerUI();}
 let live=0;
 for(const p of parts){p.life-=dt;if(p.life<=0)continue;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;parts[live++]=p}
 parts.length=live;
}
// Perspective renderer: objects are modeled in 3D world coordinates and projected through a camera.
const cam={x:-.65,z:-7.4,y:3.55,f:465};
function proj(x,y,z){const depth=z-cam.z;if(depth<.25)return null;return [W/2+(x-cam.x)*cam.f/depth,H*.53-(y-cam.y)*cam.f/depth,depth]}
function poly(points,color,stroke){
 // Skip fully offscreen faces (including strokes). Physics and projection remain unchanged.
 let left=true,right=true,above=true,below=true;
 for(const p of points){if(!p)return;left=left&&p[0]<-2;right=right&&p[0]>W+2;above=above&&p[1]<-2;below=below&&p[1]>H+2;}
 if(left||right||above||below)return;ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke()}}
function face(points,color,stroke){poly(points.map(p=>proj(...p)),color,stroke)}
function cuboid(x0,x1,y0,y1,z0,z1,col,top,dark,edge){if(z1<cam.z+.35)return;z0=Math.max(cam.z+.35,z0);if(y1<=y0)return;let A=[x0,y0,z0],B=[x1,y0,z0],C=[x1,y1,z0],D=[x0,y1,z0],E=[x0,y0,z1],F=[x1,y0,z1],G=[x1,y1,z1],J=[x0,y1,z1];// Convex cuboid: the rear face never faces this forward-looking camera.
if(cam.x<x0)face([A,E,J,D],dark);else if(cam.x>x1)face([B,F,G,C],shade(col,.73));
if(cam.y>y1)face([D,C,G,J],top);else if(cam.y<y0)face([A,B,F,E],shade(col,.6));
face([A,B,C,D],col,edge);}
function ellipse(x,y,rx,ry,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),0,0,Math.PI*2);ctx.fill()}
function backdrop(m,t){
 // One opaque layer at the selected display resolution, shared by all 12 worlds.
 // While palettes blend, draw directly to avoid allocating a new canvas per frame.
 const r=fx.rank,night=['space','neon','ship'].includes(m.kind);
 if(mapFlash>0)paintLandscape(ctx,m,r,night);
 else{
  const tag=[m.kind,W,canvas.width,canvas.height,r,fx.lights,fx.reflections].join('/');
  if(backdrop.tag!==tag){
   const layer=backdrop.layer||(backdrop.layer=document.createElement('canvas'));
   layer.width=canvas.width;layer.height=canvas.height;
   const c=layer.getContext('2d',{alpha:false});
   c.setTransform(layer.width/W,0,0,layer.height/H,0,0);
   paintLandscape(c,m,r,night);backdrop.tag=tag;
  }
  ctx.drawImage(backdrop.layer,0,0,W,H);
 }
 if(!r||!fx.motion)return;
 if(night){
  for(let i=0;i<r*3;i++){
   const x=(i*131.71+29)%W,y=(i*83.127+10)%(H*.43);
   ctx.globalAlpha=.38+.35*Math.sin(i+t*1.3);ctx.fillStyle='#fff';
   ctx.fillRect(x-2,y,5,1);ctx.fillRect(x,y-2,1,5);
  }
 }else{
  ctx.fillStyle='#fff';ctx.globalAlpha=m.kind==='lava'?.10:.22;
  for(let i=0;i<r*2;i++){
   const x=(i*149.1+t*(2+i%3)+130)%(W+150)-75,y=39+i*73%93;
   if(m.kind==='blocks'){ctx.fillRect(x-42,y,90,9);ctx.fillRect(x-22,y-9,34,9);}
   else{
    ctx.beginPath();
    for(const [dx,dy,w,h] of [[0,0,43,8],[-13,-5,19,10],[14,-4,19,7]]){
     ctx.moveTo(x+dx+w,y+dy);ctx.ellipse(x+dx,y+dy,w,h,0,0,Math.PI*2);
    }
    ctx.fill();
   }
  }
 }
 ctx.globalAlpha=1;
}
function paintLandscape(c,m,r,night){
 const horizon=Math.ceil(H*.53+cam.y*cam.f/(130-cam.z)),k=m.kind;
 const gradient=c.createLinearGradient(0,0,0,horizon);
 gradient.addColorStop(0,m.sky[0]);gradient.addColorStop(.86,m.sky[1]);gradient.addColorStop(1,m.sky[2]);
 c.fillStyle=gradient;c.fillRect(0,0,W,horizon);
 const disc=(x,y,w,h,color)=>{c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fillStyle=color;c.fill();};
 const shape=(color,...p)=>{c.fillStyle=color;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.closePath();c.fill()};
 const shine=(x,y,radius,color)=>{
  const light=c.createRadialGradient(x,y,0,x,y,radius);
  light.addColorStop(0,color+'9c');light.addColorStop(.44,color+'42');light.addColorStop(1,color+'00');
  c.fillStyle=light;c.fillRect(x-radius,y-radius,2*radius,2*radius);
 };
 c.save();
 if(night){
  for(let j=0;j<16+r*26;j++){
   const x=(j*131.71+29)%W,y=(j*83.127+10)%(H*.43);
   c.fillStyle=j%5?'#fffa':'#c2f4ffc2';const s=j%8?1.2:2.1;c.fillRect(x,y,s,s);
  }
 }
 const sx=W*.814,sy=98,sun=k==='metro'||k==='rock'||k==='lava'?'#ffe2a0':night?'#efdaff':'#fffae0';
 if(fx.lights)shine(sx,sy,r===4?162:109,sun);
 if(k==='space'||k==='ship'){
  const size=k==='ship'?40:58;
  const sphere=c.createRadialGradient(sx-21,sy-23,1,sx,sy,size);
  sphere.addColorStop(0,k==='ship'?'#7bf3ff':'#ffd3ec');sphere.addColorStop(1,k==='ship'?'#223470':'#7952b5');
  disc(sx,sy,size,size,sphere);
  if(k==='space'){
   c.beginPath();c.ellipse(sx,sy,94,17,-.27,-.85,Math.PI+.85);c.lineWidth=8;c.strokeStyle='#ffe2f1ad';c.stroke();
  }
  if(r>=3)disc(sx-98,sy-39,10,10,'#fdffe560');
 }else if(k==='blocks'){c.fillStyle=sun;c.fillRect(sx-22,sy-22,44,44);}
 else{
  disc(sx,sy,k==='metro'?37:26,k==='metro'?37:26,sun+'e6');
  if(k==='neon'||k==='metro'){
   c.save();c.clip();c.fillStyle=m.sky[1]+'cc';
   for(let i=0;i<4;i++)c.fillRect(sx-40,sy+i*8,80,1+i);
   c.restore();
  }
 }
 // Distant silhouettes keep each biome recognizable even at minimum detail.
 for(let layer=0;layer<(r>=3?3:r>=1?2:1);layer++){
  const base=222+layer*31,step=r===0?95:59;
  c.globalAlpha=.55+layer*.14;
  const color=[m.fog,m.ground,m.dark][layer];
  for(let i=-1,x=-step;x<W;i++,x+=step){
   const height=22+Math.abs(Math.sin(i*3.71+layer*2.8))*49,top=base-height;
   if(k==='metro'||k==='neon'||k==='port'){
    const y=top+(k==='port'?42:0),width=step*.72;
    c.fillStyle=color;c.fillRect(x,y,width,horizon-y);c.fillRect(x+width,y+23,step-width+1,horizon-y-23);
    if(r>1&&i%3===0){c.fillRect(x+5,y-9,17,9);c.fillRect(x+12,y-31,2,25);}
    if(fx.lights&&r>=2&&k!=='port'){
     c.fillStyle=i%2?m.glow+'88':m.light+'88';
     for(let j=0;j<9;j++)if((i+j+layer)%3)c.fillRect(x+6+(j%3)*11,y+9+Math.floor(j/3)*12,5,3);
    }
   }else if(k==='blocks'||k==='rock'){
    c.fillStyle=color;c.fillRect(x,top+37,step+1,horizon-top-37);c.fillRect(x+10,top+16,step*.65,22);
    if(k==='rock'&&r>1){c.fillStyle=m.light+'80';c.fillRect(x+10,top+16,step*.65,4);}
   }else if(k==='ice'||k==='lava'){
    const peak=x+step/2;
    shape(color,x-step,horizon,peak,top,x+step*2,horizon);
    if(r>0){
     shape(m.dark+'70',peak,top,peak-7,horizon,x+step*2,horizon);
     shape(k==='ice'?'#effaff':m.glow,peak,top,peak+13,top+24,peak+3,top+17,peak,top+22,peak-12,top+18);
    }
   }else if(k!=='space'&&k!=='ship'){
    disc(x,base+39,step*1.32,height+11,color);
   }
  }
 }
 c.globalAlpha=1;
 if(k==='ruins'||k==='swamp'){
  for(let j=0;j<r+1;j++){
   const x=W*(j%2?.875:.10)+(j%2?-1:1)*Math.floor(j/2)*78,y=141+j*41%100;
   if(k==='ruins'){
    shape(m.dark+'a5',x-32,y,x+31,y,x+5,y+36,x-17,y+19);
    disc(x,y,32,5,m.light);c.fillStyle=m.stone;c.fillRect(x-4,y-18,7,16);disc(x,y-22,11,13,m.dark);
   }else{
    c.fillStyle=m.dark+'94';c.fillRect(x,y,5,155);
    disc(x,y,28,18,m.stone);disc(x+14,y-8,21,16,m.dark+'a0');
    for(let i=-2;i<3;i++)c.fillRect(x+i*9,y+8,2,10+Math.abs(i)*11);
   }
  }
 }
 if(k==='toys'&&r>0){
  const x=W*.17,y=173;c.strokeStyle=m.dark+'85';c.lineWidth=4;
  c.beginPath();c.arc(x,y,63,0,2*Math.PI);c.stroke();
  for(let j=0;j<8;j++){
   const a=j*Math.PI/4,dx=x+63*Math.cos(a),dy=y+63*Math.sin(a);
   c.beginPath();c.moveTo(x,y);c.lineTo(dx,dy);c.stroke();c.fillStyle=[m.light,m.glow,m.stone][j%3];c.fillRect(dx-8,dy,16,12);
  }
  shape(m.dark,x-32,horizon,x,y,x+32,horizon,x+20,horizon,x,y+29,x-20,horizon);
 }
 c.restore();
 const ground=c.createLinearGradient(0,horizon,0,H);
 ground.addColorStop(0,shade(m.fog,.84));ground.addColorStop(1,shade(m.ground,.57));
 c.fillStyle=ground;c.fillRect(0,horizon,W,H-horizon);
 // A short, broken band of sky colour reflected on the ground.
 // Baked into the background, away from the portal opening and collectibles.
 if(fx.reflections>0){
  const reach=r===4?139:96;
  c.save();
  c.translate(sx,horizon);c.scale(.65,1);
  const tone=night?m.glow:sun;
  c.globalAlpha=.37*fx.reflections;
  shine(0,0,reach,tone);
  c.fillStyle=tone;
  const strips=r===4?21:10;
  for(let i=0;i<strips;i++){
   const t=i/strips;
   c.globalAlpha=fx.reflections*(1-t)*.38;
   const line=(21+39*t)*(.48+.46*Math.sin(i*4.15)**2);
   c.fillRect(Math.sin(i*2.15)*12-line,t*reach,line*2,1.25+t);
  }
  c.restore();
 }
 // Fixed rails and lane bounds, baked once together with the sky.
 for(const x of (k==='metro'||r===0?[-4.25,4.25]:[-12,-8,-4.25,-2,0,2,4.25,8,12])){
  const a=proj(x,.015,-1.1),b=proj(x,.015,110),edge=Math.abs(x)===4.25;
  c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.strokeStyle=edge?m.glow+'88':m.light+'26';c.lineWidth=edge?2.5:1.2;c.stroke();
  if(edge&&fx.lights){c.strokeStyle=m.glow+'20';c.lineWidth=8;c.stroke();}
 }
}
function world(m){
 const r=fx.rank,metro=m.kind==='metro';
 // Group parallel lines in one path, excluding the invisible near plane.
 if(!metro&&r){
  ctx.beginPath();
  const spacing=r<2?8:4;
  for(let z=spacing-road%spacing;z<24+15*r;z+=spacing){
   const a=proj(-12,.02,z),b=proj(12,.02,z);
   ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);
  }
  ctx.strokeStyle=m.light+'25';ctx.lineWidth=1.2;ctx.stroke();
 }
 if(metro){
  const spacing=r<2?6:3;
  ctx.beginPath();
  for(let z=spacing-road%spacing;z<22+10*r;z+=spacing){
   const q=cam.f/(z-cam.z),yy=H*.53+(cam.y-.025)*q;
   for(const x of [-2.6,0,2.6])ctx.rect(W/2+q*(x-.80-cam.x),yy,q*1.6,Math.max(.6,q*.059));
  }
  ctx.fillStyle='#6c5848';ctx.fill();
  for(const x of [-2.6,0,2.6])for(const dx of [-.58,.58])face([[x+dx-.045,.035,-1.1],[x+dx+.045,.035,-1.1],[x+dx+.045,.035,106],[x+dx-.045,.035,106]],'#d5c5a4');
 }else if(m.kind==='blocks'&&r>0){
  for(let j=1;j<=r*3;j++){const z=j*5-road%5;for(const x of [-7,-5,5,7])face([[x,.045,z],[x+1,.045,z],[x+1,.045,z+1],[x,.045,z+1]],(j+Math.abs(x)+Math.floor(road/5))%2?'#76aa50':'#8aba57');}
 }else if(m.kind==='port'&&r>0){
  for(let j=1;j<=r*3;j++){const z=j*6-road%6;for(const x of [-3.7,3.2])face([[x,.04,z],[x+.45,.04,z],[x+.45,.04,z+2.2],[x,.04,z+2.2]],'#ecd2ab');}
 }
 const count=(metro?[2,3,4,6,7]:[2,4,5,8,10])[r];
 for(let j=count;j>=-1;j--){
  // Scenery keeps its identity as it moves through each eight-unit interval.
  const z=8+j*8-road%8,id=j+1+Math.floor(road/8);
  if(z<-(metro?7:3)||(metro&&id%2===0))continue;
  const h=.8+(id%6)*.26;
  for(let side of [-1,1]){
   const x=side*(metro?6:6+(id%3)*.9);
   if(r>=2&&z<22&&z>=0){
    const p=proj(x,.02,z),q=cam.f/p[2];
    ellipse(p[0],p[1],q*1.55,q*.23,'#17162e35');
   }
   if(m.kind==='blocks'){
 cuboid(x-1.8,x+1.8,0,.65,z-1,z+2.9,'#846141','#73bc55','#583c32');
 if(r>=2&&j<r-1)for(let u=0;u<3;u++)for(let k=0;k<2;k++){const px=x-1.55+u*1.05,c=(u+k+id)%3===0?'#8bcb56':'#69a846';face([[px,.66,z-1+k*1.8],[px+.95,.66,z-1+k*1.8],[px+.95,.66,z+.65+k*1.8],[px,.66,z+.65+k*1.8]],c);}
 cuboid(x-.35,x+.35,0,h+1,z,z+.7,m.stone,m.light,m.dark);
 cuboid(x-1,x+1,h+.6,h+2,z-.55,z+1.4,'#39864a',m.light,'#23633a');
 cuboid(x-.6,x+.6,h+2,h+2.7,z,z+1,'#64ad41',m.light,'#367944');
}else if(m.kind==='toys'){
 for(let k=0;k<3;k++){
 const w=1.1-.19*k;let c=[m.light,m.stone,m.glow][(k+id)%3];
 cuboid(x-w,x+w,k,k+.87,z,z+1.6,c,shade(c,1.2),shade(c,.68));
 if(r>=2&&j<r-1)for(const a of [-.4,.4])cuboid(x+a-.17,x+a+.17,k+.87,k+1,z+.35,z+.7,c,shade(c,1.2),m.dark);
 }
}else if(m.kind==='port'){
 const h2=3.6+(id%3)*.65;
 cuboid(x-1.65,x+1.65,.02,h2,z,z+5.7,'#bc956d','#e8c69b','#79573e');
 cuboid(x-1.78,x+1.78,h2,h2+.24,z-.12,z+5.85,'#d4b085','#ffe0af','#a47c58');
 cuboid(x-.62,x+.62,.02,2.05,z-.04,z+.015,'#725444','#ab8056','#493427');
 cuboid(x-.72,x+.72,2.05,2.18,z-.08,z+.07,'#e2be90','#f4d2a6','#9d7351');
 if(r>=1&&j<=r)for(const dx of [-1.17,.72])cuboid(x+dx,x+dx+.42,2.55,3.04,z-.03,z+.02,'#786252','#edd1aa','#564438');
 if(r&&id%2===0&&j<r+1){const bx=x-side*2.1;cuboid(bx-.55,bx+.55,0,.9,z-1,z+.2,'#977447','#cead71','#5c462e');for(const di of [-.37,.30])cuboid(bx+di,bx+di+.07,.06,.84,z-1.04,z-.97,'#59452e','#c9ab77','#382b20');}
}else if(m.kind==='metro'){
 // Flat front panels share one projection instead of a cuboid per window and bulb.
 const body=['#c94c56','#2e9baa','#d9954a'][id%3],q=cam.f/(z-cam.z);
 cuboid(x-1,x+1,0,3.35,z,z+7.6,body,shade(body,1.3),shade(body,.64));
 const xx=x-side*1.01;
 if(z<r*7&&r>0){
  for(let k=0;k<4;k++){const zz=z+.25+k*1.8;
   face([[xx,1.62,zz],[xx,1.62,zz+1.14],[xx,2.78,zz+1.14],[xx,2.78,zz]],(fx.lights&&k===id%4)?'#f4c183':'#203651');
  }
 }else face([[xx,1.62,z+.2],[xx,1.62,z+7.2],[xx,2.78,z+7.2],[xx,2.78,z+.2]],'#213d51');
 const cx=W/2+(x-cam.x)*q,base=H*.53+cam.y*q;
 if(cx+q<0||cx-q>W)continue;
 const panel=(u,v,w,d,c)=>{ctx.fillStyle=c;ctx.fillRect(cx+u*q,base-(v+d)*q,w*q,d*q)};
 panel(-.86,1.62,1.72,1.26,'#162e43');
 panel(-1,1.27,2,.16,'#f6d88c');panel(-1,0,2,.35,'#202b44');
 if(r>0&&z<26){panel(-.03,1.62,.06,1.26,body);panel(-.39,2.95,.78,.21,'#19263a');}
 if(fx.lights&&z<26)panel(-.31,3,.62,.1,m.glow);
 for(const dx of [-.58,.58]){
  panel(dx-.12,.64,.24,.24,m.glow);
  if(fx.lights&&z<16){
   ellipse(cx+dx*q,base-.76*q,q*.30,q*.30,'#ffe28b35');
   ellipse(cx+dx*q,base-.76*q,q*.09,q*.09,'#fff8d5');
  }
  if(fx.reflections>0&&z>=0&&z<17){
   ctx.globalAlpha=fx.reflections*.4;
   face([[x+dx-.15,.06,z],[x+dx+.15,.06,z],[x+dx+.33,.06,z-2.4],[x+dx-.33,.06,z-2.4]],'#ffe6a7');
   ctx.globalAlpha=1;
  }
 }
}else if(m.kind==='ship'){
 cuboid(x-.65,x+.65,0,7,z,z+1,m.stone,m.light,m.dark);
 if(r&&j<=r+1)for(let k=0;k<4;k++)cuboid(x-.71,x+.71,k*1.85+.3,k*1.85+.48,z-.02,z+1,m.glow,m.light,m.glow);
 cuboid(Math.min(0,x),Math.max(0,x),7,7.5,z,z+1,m.dark,m.light,m.stone);
}
else if(m.kind==='swamp'||m.kind==='ruins'){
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
const r=fx.rank,edge=g.type==='moving'?'#ffd267':g.type==='pulse'?'#e6a8ff':m.glow;
 // Local, clipped mirror of the nearest frame, fading on the floor. The
 // reflection uses the same projection as the portal, never the scene buffer.
 if(fx.reflections>0&&z>=0&&z<24){
  const p=proj(x0,0,z),q=cam.f/p[2],span=g.width*q;
  const depth=Math.min(H-p[1],q*2.6);
  if(depth>0){
   const sheen=ctx.createLinearGradient(0,p[1],0,p[1]+depth);
   sheen.addColorStop(0,m.stone+'ed');sheen.addColorStop(.72,m.light+'5a');sheen.addColorStop(1,m.stone+'00');
   ctx.globalAlpha=fx.reflections*.53*(1-z/24);ctx.fillStyle=sheen;ctx.fillRect(p[0],p[1],span,depth);
   ctx.fillStyle=edge+'bb';
   const lip=Math.min(low*q,depth*.76);
   ctx.fillRect(p[0],p[1]+lip,span,Math.max(.7,q*.09));
   if(r===4){
    for(let i=0;i<4;i++){
     const y=p[1]+depth*(.22+.14*i);
     ctx.fillRect(p[0]+span*(i%2?.77:.04),y,span*(i%2?.16:.21),1.4);
    }
   }
   ctx.globalAlpha=1;
  }
 }
 // Side pylons define the portal, leaving the center as a clear flight aperture.
for(let k=0;k<2;k++){let x=k?x1:x0;cuboid(x-.22,x+.22,0,7,z-.02,z+1.02,m.dark,m.light,m.stone);}
if(m.kind==='blocks'||m.kind==='port'||m.kind==='rock'||m.kind==='ice'||m.kind==='lava'){let col=m.stone;const segments=r===0||z>r*9+4?1:r===1?2:4;for(let i=0;i<segments;i++){let left=x0+i*(g.width/segments),right=x0+(i+1)*(g.width/segments);let alt=(i%2)*.07;let lip=m.kind==='ice'?m.glow:m.light;cuboid(left,right,0,low-alt,z,z+thick,col,lip,m.dark,m.dark+'88');cuboid(left,right,high+alt,7.0,z,z+thick,col,lip,m.dark,m.dark+'88');if(m.kind==='ice'&&r&&z<26){face([[left,Math.max(0,low-.28),z-.01],[right,Math.max(0,low-.28),z-.01],[(left+right)/2,low,z-.02]],m.light);face([[left,high+.24,z-.01],[right,high+.24,z-.01],[(left+right)/2,high,z-.02]],m.glow)} }}else{cuboid(x0,x1,0,low,z,z+thick,m.stone,m.light,m.dark);cuboid(x0,x1,high,7,z,z+thick,m.stone,m.light,m.dark);if(!r||z>r*12+4){}else if(m.kind==='ruins'||m.kind==='swamp'){for(let i=1;i<4;i++){let yy=i*low/4;face([[x0,yy,z-.008],[x1,yy,z-.008],[x1,yy+.035,z-.008],[x0,yy+.035,z-.008]],m.dark);let yt=high+i*(7-high)/4;face([[x0,yt,z-.008],[x1,yt,z-.008],[x1,yt+.035,z-.008],[x0,yt+.035,z-.008]],m.dark)}for(let i=0;i<4;i++){let x=x0+.3+i*(g.width-.6)/4;let w=.08;face([[x,0,z-.015],[x+w,0,z-.015],[x+w,low,z-.015],[x,low,z-.015]],m.dark+'60');face([[x,high,z-.015],[x+w,high,z-.015],[x+w,7,z-.015],[x,7,z-.015]],m.dark+'60')}}else{const lines=r<2?2:r===2?3:6;for(let i=0;i<lines;i++){let x=x0+.25+i*(g.width-.5)/lines;cuboid(x,x+.07,.12,Math.max(.15,low-.23),z-.05,z+.04,m.light,m.glow,m.dark);cuboid(x,x+.07,high+.23,6.9,z-.05,z+.04,m.light,m.glow,m.dark)}}}
if(r>0&&z<r*11+6&&m.kind==='metro'){
 for(const yy of [Math.max(.08,low-.45),Math.min(6.7,high+.35)])cuboid(x0,x1,yy,yy+.11,z-.06,z+.04,'#ebc867','#ffe296','#8b6639');
 for(const xx of [-3.4,0,3.4]){cuboid(xx-.22,xx+.22,.13,.35,z-.08,z+.02,'#ebf4ff','#ffffff','#5b788a');}
}else if(r>0&&z<r*11+6&&m.kind==='blocks'){
 const tiles=r<2?4:8,step=g.width/tiles;
 for(let j=0;j<tiles;j++){const xx=x0+j*step;const c=j%2?'#865c39':'#b78a58';
 cuboid(xx+.04,xx+step-.04,.28,Math.max(.3,low-.14),z-.05,z+.01,c,'#74b54b','#503a2a');
 cuboid(xx+.04,xx+step-.04,Math.min(6.9,high+.13),6.8,z-.05,z+.01,c,'#74b54b','#503a2a');}
}else if(r>0&&z<r*11+6&&m.kind==='port'){
 for(let j=0;j<5;j++){const xx=x0+.15+j*1.6;for(const yy of [.22,high+.38])cuboid(xx,xx+.60,yy,Math.min(6.9,yy+.22),z-.065,z+.01,'#8e6548','#e0b987','#614330');}
}
// A long double portal has an illuminated rear lip; its collision uses actual depth.
if(g.type==='double'){cuboid(x0,x1,low-.14,low,z+thick-.13,z+thick+.12,m.glow,m.light,m.dark);cuboid(x0,x1,high,high+.14,z+thick-.13,z+thick+.12,m.glow,m.light,m.dark);}
// Light only the solid panel surfaces. Never spill into the safe opening.
if(fx.lights&&r>=2&&z>=0&&z<19){
 const p=proj(x0,low,z-.052),q=cam.f/p[2],span=g.width*q;
 const band=Math.min(.52,low,7-high)*q;
 if(band>0){
  ctx.fillStyle=edge+'36';ctx.fillRect(p[0],p[1],span,band);ctx.fillRect(p[0],p[1]-q*g.gap-band,span,band);
  if(r===4){
   ctx.fillStyle=edge+'55';ctx.fillRect(p[0],p[1],span,band*.4);ctx.fillRect(p[0],p[1]-q*g.gap-band*.4,span,band*.4);
  }
 }
}
// Glowing edges identify the exact safe opening.
cuboid(x0,x1,low-.095,low,z-.055,z+thick+.05,edge,m.light,m.dark);cuboid(x0,x1,high,high+.095,z-.055,z+thick+.05,edge,m.light,m.dark);
if(g.type==='split'){for(let side of [-1,1]){let x=side*2.8;cuboid(x-.45,x+.45,low-.28,low-.08,z-.12,z+.07,m.dark,m.light,m.dark);cuboid(x-.45,x+.45,high+.08,high+.28,z-.12,z+.07,m.dark,m.light,m.dark)}}
if((g.type==='moving'||g.type==='pulse'||g.type==='double')&&z>-.5){let p=proj(0,high+.27,z-.12);if(p&&p[0]>0&&p[0]<W&&p[1]>0&&p[1]<H){let size=clamp(14*8/p[2],9,22);ctx.font='bold '+size+'px system-ui';ctx.fillStyle='#fff';ctx.strokeStyle='#172238';ctx.lineWidth=2.5;ctx.textAlign='center';let label=g.type==='pulse'?'◇ PULSO':g.type==='double'?'▰ DUPLO':'↕ MÓVEL';ctx.strokeText(label,p[0],p[1]);ctx.fillText(label,p[0],p[1])}}
if((g.chest||g.banana)&&!g.used&&z>3.3||g.vaultChest&&!g.used&&!g.passed&&z>-.25)drawItem(g);
if(g.star&&!g.got){let p=proj(g.sx,g.center+g.sy,z);if(p){let s=cam.f/p[2]*.37;let rot=fx.motion?.72+Math.abs(Math.sin(clock*2.5+g.idx))*.28:1;if(fx.lights){let gr=ctx.createRadialGradient(p[0],p[1],0,p[0],p[1],s*2.4);gr.addColorStop(0,'#ffed8380');gr.addColorStop(1,'#ffed8300');ellipse(p[0],p[1],s*2.4,s*2.4,gr);}ctx.save();ctx.translate(p[0],p[1]);ctx.scale(rot,1);ctx.beginPath();for(let i=0;i<10;i++){let a=-Math.PI/2+i*Math.PI/5,r=i%2?s*.43:s;let x=Math.cos(a)*r,yy=Math.sin(a)*r;i?ctx.lineTo(x,yy):ctx.moveTo(x,yy)}ctx.closePath();let gold=ctx.createLinearGradient(0,-s,0,s);gold.addColorStop(0,'#fffde1');gold.addColorStop(.46,'#ffef60');gold.addColorStop(1,'#ff8627');ctx.fillStyle=gold;ctx.strokeStyle='#863d31';ctx.lineWidth=Math.max(1,s*.08);ctx.fill();ctx.stroke();ctx.scale(.73,.73);ctx.strokeStyle='#fff6be';ctx.stroke();for(const a of [-1,1])ellipse(a*s*.19,0,s*.064,s*.13,'#672746');let j=s*(.8+(fx.motion?.15*Math.sin(clock*6):0));ctx.fillStyle='#fff';ctx.fillRect(j,-j,s*.06,s*.36);ctx.fillRect(j-s*.15,-j+s*.15,s*.36,s*.06);ctx.restore()}}
}
// The two lightest profiles reuse one small texture at or above projected size.
// Keep the original bounding box even for portraits and custom widths.
let spriteCache=null;
function drawFlightSkin(s,size){
 const im=atlasImages[s.atlas];
 if(fx.rank>1||!im?.naturalWidth)return drawSkin(ctx,s,-size/2,-size/2,size,size);
 const edge=Math.ceil(Math.max(96,canvas.width/W*cam.f/-cam.z*1.06*1.35)/16)*16;
 if(!spriteCache||spriteCache.id!==s.i||spriteCache.canvas.width!==edge){
  const tile=document.createElement('canvas');tile.width=tile.height=edge;
  const c=tile.getContext('2d');c.imageSmoothingQuality='high';drawSkin(c,s,0,0,edge,edge);
  spriteCache={id:s.i,canvas:tile};
 }
 ctx.drawImage(spriteCache.canvas,-size/2,-size/2,size,size);
}
function drawPlayer(){let anim=reducedMotion.matches?0:settings.animation/2,py=status==='menu'?y+Math.sin(clock*2)*.12*anim:y,p=proj(playerX,py,0);if(!p)return;let size=cam.f/p[2]*1.06*(activePower?.key==='mini'?.57:1);let shadow=proj(playerX,.025,0);if(shadow){ellipse(shadow[0],shadow[1],size*.44,size*.14,'#17304665')}for(const part of parts){let pp=proj(part.x,part.y,part.z);if(pp){ctx.globalAlpha=part.life/part.max;if(part.stamp)drawStamp(ctx,part.stamp,part.tint,pp[0],pp[1],.09*cam.f/pp[2]);
 else ellipse(pp[0],pp[1],2.5*cam.f/pp[2]/50,2.5*cam.f/pp[2]/50,part.color);ctx.globalAlpha=1}}
const pet=activeDiscordPet4();if(pet)paintDiscordPet4(ctx,pet,p[0]-size*.86,p[1]+size*(.3+.1*anim*Math.sin(clock*4)),size*.58);
if(grace>0){ellipse(p[0],p[1],size*.67,size*.67,'#82ffeb77')}ctx.save();ctx.translate(p[0],p[1]);// The tumble is purely visual: collision radius, drift, gravity and replay are unchanged.
const slipProgress=1-clamp(slipLeft/.7,0,1),slipSpin=slipLeft>0&&anim>0?slipDirection*Math.PI*2*slipProgress*slipProgress*(3-2*slipProgress):0;
ctx.rotate((status==='menu'?Math.sin(clock*2)*.04:bank)*anim+sideV*.035*anim+slipSpin);let squash=Math.max(0,1-(time-lastFlap)/.22)*.13*anim;ctx.scale(1-squash,1+squash);const rage=activePower?.key==='rage';ctx.shadowColor=rage?'#ff2525':'#051524b0';ctx.shadowBlur=fx.rank>=3&&fx.lights?(rage?12:6):0;ctx.shadowOffsetY=ctx.shadowBlur?3:0;if(rage){ellipse(0,0,size*.56,size*.56,'#ff25254f');if(fx.rank>=3&&fx.lights)ctx.filter='sepia(1) saturate(7) hue-rotate(318deg)';}if(fx.particles&&activePower?.key==='speed')for(let i=0;i<3;i++){ctx.globalAlpha=.3-i*.07;ellipse(-size*.6-i*13,(-1+i)*size*.17,17+i*6,3,'#c5f7ff');}ctx.globalAlpha=1;drawFlightSkin(skinNow(),size);ctx.restore();
}
function altitude(g){let X=W-43,Y=126,L=H-232,py=a=>Y+L*(1-clamp(a,0,7)/7);ctx.save();ctx.fillStyle='#0c1c2dbb';ctx.fillRect(X-25,Y-37,45,L+65);ctx.fillStyle='#ecf9ff';ctx.textAlign='center';ctx.font='bold 11px system-ui';ctx.fillText('ALTURA',X-3,Y-19);ctx.strokeStyle='#b0c7d766';ctx.lineWidth=2;ctx.strokeRect(X-7,Y,8,L);let lo=g.center-g.gap/2,hi=g.center+g.gap/2;ctx.fillStyle='#b7f36d92';ctx.fillRect(X-6,py(hi),6,py(lo)-py(hi));ctx.fillStyle='#ffe58b';ctx.beginPath();ctx.moveTo(X-13,py(y));ctx.lineTo(X-21,py(y)-6);ctx.lineTo(X-21,py(y)+6);ctx.closePath();ctx.fill();ctx.strokeStyle='#ffe58b';ctx.beginPath();ctx.moveTo(X-12,py(y));ctx.lineTo(X+7,py(y));ctx.stroke();ctx.fillStyle='#c6f7a1';ctx.font='bold 10px system-ui';ctx.fillText('VÃO',X-3,Y+L+18);ctx.restore()}
function scenePalette(m){
 if(!previousMap||mapFlash<=0)return m;
 const t=1-mapFlash/.75,e=t*t*(3-2*t),mix=(a,b)=>{a=parseInt(a.slice(1),16);b=parseInt(b.slice(1),16);return '#'+[16,8,0].map(n=>Math.round(((a>>n)&255)*(1-e)+((b>>n)&255)*e).toString(16).padStart(2,'0')).join('')};
 return {...m,sky:m.sky.map((c,i)=>mix(previousMap.sky[i],c)),fog:mix(previousMap.fog,m.fog),ground:mix(previousMap.ground,m.ground),light:mix(previousMap.light,m.light),glow:mix(previousMap.glow,m.glow)};
}
function render(){ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);let m=scenePalette(maps[curMap]);backdrop(m,clock);
 if(!mission&&fx.rank>=2&&(curMap===3||curMap===4)&&score%6>=3){
  const drift=settings.animation&&fx.motion?Math.sin(clock*1.8)*8:0;
  ctx.save();ctx.globalAlpha=.85;drawSkin(ctx,skinAt(curMap===3?29:27),W*.12,70+drift,49,49);ctx.restore();
 }
 world(m);
 // All game modes append gates in ascending depth, advancing them together.
 let i=gates.length-1;
 for(;i>=0&&gates[i].z>=0;i--)frameGate(gates[i]);
 drawPlayer();if(settings.showHitbox&&(status==='playing'||status==='recovering'||status==='over'))hitboxOverlay();for(;i>=0;i--)frameGate(gates[i]);if(status==='playing'||status==='recovering'){let target=gates.find(g=>!g.passed&&!g.broken);if(target){if(settings.guide)altitude(target);const p=proj(0,target.center,target.z);if(p){ctx.save();ctx.globalAlpha=.72;ctx.strokeStyle='#fff';ctx.lineWidth=1.3;ctx.setLineDash([4,6]);ctx.beginPath();ctx.moveTo(p[0]-12,p[1]);ctx.lineTo(p[0]-4,p[1]);ctx.moveTo(p[0]+4,p[1]);ctx.lineTo(p[0]+12,p[1]);ctx.stroke();ctx.restore();}}}}
function tick(now){
 if(!last)last=now;
 const elapsed=Math.max(0,now-last),dt=Math.min(.12,elapsed/1000);last=now;fade(dt);
 tickAwards(dt);
 if(scoldUntil&&now>=scoldUntil){scoldUntil=0;root.classList.remove('jazz-mad')}
 if(status==='playing'){
  accumulator+=dt;
  const fixed=1/120;
  while(accumulator>=fixed&&status==='playing'){step(fixed);accumulator-=fixed;}
  if(status!=='playing'){accumulator=0;render();}
  else {
   clock+=dt;drawBudget+=Math.min(elapsed,renderInterval*4);
   // Carry the fractional interval instead of rounding to whole display frames.
   // Never render twice after a long stall.
   if(drawBudget+0.25>=renderInterval){
    drawBudget=Math.max(0,drawBudget-renderInterval)%renderInterval;render();
    if(!fpsStart){fpsStart=now;fpsFrames=0;}else fpsFrames++;
    if(now-fpsStart>=600){$('oa-fps').textContent=Math.round(fpsFrames*1000/(now-fpsStart))+' FPS';fpsFrames=0;fpsStart=now;}
   }
  }
 }else if(status==='recovering'){advanceRecovery(dt);}
 if(mascotSleeping&&!nightMode&&!document.hidden&&root.dataset.screen==='menu'&&!$('oa-settings').open&&napTime<300){napTime+=dt;if(napTime>=300)reveal('dream')}
 if((dizzyUntil&&now>=dizzyUntil)||(patUntil&&now>=patUntil)||(mascotReactionUntil&&now>=mascotReactionUntil))clearMascotReaction();
 if(toastUntil&&now>toastUntil){$('oa-toast').classList.remove('show');toastUntil=0;}
 requestAnimationFrame(tick);
}
setup4();
// Finishing an atlas must not recreate the grid or steal focus.
atlasImages.forEach((im,index)=>{im.onload=()=>{
 if(root.dataset.screen==='collection'){
  const holder=$('oa-skins');
  skins.forEach((s,i)=>{if(s.atlas!==index)return;const tile=holder.children[i]?.querySelector('canvas');
   if(tile){const c=tile.getContext('2d');c.clearRect(0,0,110,100);drawSkin(c,s,0,0,110,100)}
  });
 }
 if(skinNow().atlas===index){updateAvatar();if(root.dataset.screen==='collection')renderTrailShop()}
}});
$('oa-skin-detail').textContent=skinNow().n+' · selecionado';preview();setScreen('menu');applySettings();showSaveNotice();checkAchievements();updateAvatar();renderVault();if(vaultLink)openVault();requestAnimationFrame(tick);
 // On HTTPS/localhost-capable browsers, reserve a single writer tab.
 if(writerPending){
  navigator.locks.request(saveKey+':writer',{mode:'exclusive',ifAvailable:true},lock=>{
   writerPending=false;
   if(!lock){blockSave('O jogo está aberto em outra aba. Feche a primeira aba e recarregue para salvar progresso.');refreshMeta();return;}
   showSaveNotice();checkAchievements();refreshMeta();
   return new Promise(()=>{}); // lock is released automatically when this document closes.
  }).catch(()=>{writerPending=false;blockSave('Não foi possível reservar o save nesta aba. Recarregue a página; treino disponível.');refreshMeta();});
 }
// ── Cursores (cosméticos) ──

(()=>{
const key=saveKey+':cursors';let o={eq:'cachecol',on:true,anim:true,size:32,egg:false,used:false};
try{
 const raw=JSON.parse(localStorage.getItem(key));
 if(isRecord(raw)){
  if(typeof raw.eq==='string'&&own(CUR,raw.eq))o.eq=raw.eq;
  for(const k of ['on','anim','egg','used'])if(typeof raw[k]==='boolean')o[k]=raw[k];
  if([32,48].includes(raw.size))o.size=raw.size;
 }
}catch{}
let buying=false;
const orders=new Map();
const BASE=()=>Object.keys(CUR).filter(i=>i!=='dourado');
const has=id=>id==='dourado'?BASE().every(has):id==='cachecol'||(id==='batman'?o.egg:account?!!cursorRemote4?.owned.includes(id):!!profile.cursors?.includes(id));
const eq=()=>CUR[o.eq]&&has(o.eq)?o.eq:'cachecol';if(![32,48].includes(o.size))o.size=32;
let sheet=null,lastCursorCSS=null;try{sheet=new CSSStyleSheet();document.adoptedStyleSheets=[...document.adoptedStyleSheets,sheet]}catch{}
const url=(id,s,fb)=>{const [x,y]=CUR[id][2][s],k=o.size/64;return `url("assets/cursores/${id}/${s}-${o.size}.png") ${Math.floor(x*k)} ${Math.floor(y*k)},${fb}`};
function apply(){
 if(!sheet)return;
 const signature=o.on?eq()+':'+o.size:'off';if(signature===lastCursorCSS)return;lastCursorCSS=signature;
 if(!o.on){sheet.replaceSync('');return}
 const r=(sel,s,fb)=>`${sel}{cursor:${url(eq(),s,fb)}!important}`;
 sheet.replaceSync('@media (any-pointer:fine){'+r('html,html *','normal','auto')+r('button,button *,a,a *,label,select,summary,[role=button],[role=tab]','selecao','pointer')+r('input:not([type=range]):not([type=checkbox]),textarea','texto','text')+r('input[type=range]','horizontal','ew-resize')+r('button:disabled,button:disabled *,input:disabled','indisponivel','not-allowed')+r('[aria-busy=true],[aria-busy=true] *','carregando','wait')+r('abbr[title]','ajuda','help')+r('.oa-mascot-track,#oa-jazz-sax','aberta','grab')+r('.oa-mascot-track.sleeping','selecao','pointer')+r('.oa-mascot-track.dragging,.oa-mascot-track.dragging *','fechada','grabbing')+'}');
}

const moving=()=>o.anim&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
function puff(ch,x,y){if(!moving()||document.querySelectorAll('.cur-puff').length>5)return;const p=document.createElement('span');p.className='cur-puff';p.textContent=ch;p.setAttribute('aria-hidden','true');p.style.cssText=`position:fixed;left:${x}px;top:${y}px;pointer-events:none;z-index:9999;font-size:20px`;document.body.append(p);p.animate([{opacity:1},{opacity:0,transform:'translateY(-36px)'}],700).onfinish=()=>p.remove()}
let last=0;document.querySelector('.oa-mascot-track')?.addEventListener('pointermove',e=>{if(o.on&&e.buttons&&performance.now()-last>350){last=performance.now();puff('💛',e.clientX,e.clientY-20)}},{passive:true});
const store=()=>{try{localStorage.setItem(key,JSON.stringify(o))}catch{}apply()};
const count=()=>BASE().filter(has).length;
if(newEconomy)achievements.push(
 {id:'cur_first',icon:'🖱️',n:'Meu Primeiro Ponteiro',desc:'Equipe um cursor personalizado',goal:1,progress:()=>o.used?1:0,ok:()=>!!o.used},
 {id:'cur_five',icon:'🧺',n:'Colecionador de Ponteiros',desc:'Tenha cinco temas',goal:5,progress:count,ok:()=>count()>=5},
 {id:'cur_all',icon:'👑',n:'Senhor dos Ponteiros',desc:'Tenha os doze temas',goal:12,progress:count,ok:()=>count()>=12},
 {id:'cur_aura',icon:'🦇',n:'Aura Incalculável',desc:'Descubra o cursor da Galinha Batman',secret:true,ok:()=>o.egg});
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const tab=el('button',{className:'oa-tab',type:'button',textContent:'Cursores'});tab.dataset.tab='cursors';tab.setAttribute('role','tab');
document.querySelector('.oa-tab[data-tab=shop]').after(tab);
const panel=el('div',{className:'oa-panel',id:'oa-cursors-panel',hidden:true});document.getElementById('oa-shop-panel').after(panel);
const msg=el('p');msg.setAttribute('role','status');
async function buy(id){
 if(account){
  if(buying||petBusy4||!cursorRemote4||!petReady4||Date.now()>petLease4||
     cursorRemote4.maintenance||has(id)||!own(cursorPrices,id))return;
  const price=cursorRemote4.prices[id];
  if(cursorRemote4.balance<price)return;
  if(!window.confirm('Comprar '+CUR[id][0]+' por '+price+' Ovinhos? A compra é apenas cosmética.'))return;
  if(!orders.has(id)){
   const bytes=new Uint8Array(16);crypto.getRandomValues(bytes);
   orders.set(id,[...bytes].map(b=>b.toString(16).padStart(2,'0')).join(''));
  }
  buying=true;petBusy4=true;++petEpoch4;draw();
  try{
   const data=await api4('cursor-buy',{cursor:id,order:orders.get(id)});
   profile4(data);
   if(!has(id))throw Error('Compra não confirmada. Consulte sua carteira.');
   orders.delete(id);msg.textContent=CUR[id][0]+' é seu! ✨';const rc=tab.getBoundingClientRect();puff('✨',rc.x+20,rc.y);
  }catch(e){
   msg.textContent=e.message+' · Confira o saldo antes de tentar novamente.';
   cursorRemote4=null;apply();
  }finally{buying=false;petBusy4=false;draw();me4()}
  return;
 }
 const price=cursorPrices[id],before=profile;
 if(!newEconomy||!canWrite()||has(id)||!price||before.tokens<price)return msg.textContent='Não foi possível comprar.';
 if(!window.confirm('Comprar '+CUR[id][0]+' por '+price+' tokens locais?'))return;
 try{const b=preCursorKey;if(!localStorage.getItem(b)){const raw=expectedRaw.find(r=>decodeSave(r)?.rev===revision);if(raw)localStorage.setItem(b,raw)}}catch{return msg.textContent='Sem espaço para a cópia de segurança. Compra cancelada.'}
 profile={...before,tokens:before.tokens-price,spent:before.spent+price,cursors:[...(before.cursors||[]),id]};
 if(!save()){profile=before;return msg.textContent='Falha ao salvar. Recarregue a página.'}
 msg.textContent=CUR[id][0]+' é seu! ✨';const rc=tab.getBoundingClientRect();puff('✨',rc.x+20,rc.y);checkAchievements();draw();
}
function equip(id){if(!has(id))return;o.eq=id;o.on=true;o.used=true;store();if(canWrite())checkAchievements();draw()}
const check=(label,k)=>{const i=el('input',{type:'checkbox',checked:o[k]});i.onchange=()=>{o[k]=i.checked;store()};return el('label',{},i,' '+label+' ')};
function draw(){
 const localWritable=account?false:canWrite();
 const size=el('select',{},...[32,48].map(n=>el('option',{value:n,textContent:n+' px',selected:n===o.size})));size.setAttribute('aria-label','Tamanho do cursor');size.onchange=()=>{o.size=+size.value;store()};
 const reset=el('button',{type:'button',textContent:'Cursor do sistema'});reset.onclick=()=>{o.on=false;store();draw()};
 const cards=Object.entries(CUR).map(([id,[name,rar,spots,price]])=>{
  const img=el('img',{src:`assets/cursores/${id}/normal-64.png`,alt:name,width:64,height:64,loading:'lazy'});
  const states=el('div',{},...Object.keys(spots).map(s=>{const b=el('span',{textContent:s,tabIndex:0});b.style.cssText='display:inline-block;border:1px solid;border-radius:6px;padding:4px;margin:2px;font-size:11px';const previewState=()=>{b.style.setProperty('cursor',url(id,s,'auto'),'important');img.src=`assets/cursores/${id}/${s}-64.png`};b.onpointerenter=b.onfocus=previewState;b.onblur=b.onpointerleave=()=>{img.src=`assets/cursores/${id}/normal-64.png`};return b}));
  const b=el('button',{type:'button'});
  if(has(id)){b.textContent=o.on&&eq()===id?'Equipado ✓':'Equipar';b.onclick=()=>equip(id)}
  else if(id==='dourado'){b.textContent='🔒 Tenha os 12 temas';b.disabled=true}
  else if(id==='batman'){b.textContent='🔒 Segredo: chame o herói pelo nome';b.disabled=true}
  else{
   const remotePrice=cursorRemote4?.prices[id];
   b.textContent=account?(cursorRemote4?`Comprar 🥚 ${remotePrice}`:'Aguardando conta…'):`Comprar ✦ ${price}`;
   b.disabled=account?(!cursorRemote4||!petReady4||Date.now()>petLease4||cursorRemote4.maintenance||buying||petBusy4||cursorRemote4.balance<remotePrice):(!localWritable||profile.tokens<price);
   b.onclick=()=>buy(id)
  }
  panel.classList.toggle('anim',o.anim);const card=el('div',{className:'oa-shop-card'+(o.on&&eq()===id?' on':'')},img,el('h3',{textContent:name}),el('p',{textContent:rar+' · Passe o mouse para testar.'}),el('details',{},el('summary',{textContent:'Prévia dos estados'}),states),b);card.dataset.cursor=id;return card});
 const balance=el('p',{className:'cur-balance',textContent:account?
   cursorRemote4?`Carteira: ${cursorRemote4.balance} Ovinhos${cursorRemote4.maintenance?' · compras pausadas':''}`:(petReady4?'Loja de cursores indisponível no servidor.':'Conta indisponível.')+' Temas gratuitos continuam acessíveis.':
   `Carteira local: ${profile.tokens} tokens · ${count()}/12 temas`});
 const backupControls=el('div',{className:'cur-recovery'});
 for(const [undo,label] of [[false,'Restaurar backup pré-cursores'],[true,'Desfazer restauração']]){
   if(!canRestore(undo))continue;const b=el('button',{type:'button',textContent:label});b.onclick=()=>restoreCursorBackup(undo);backupControls.append(b);
 }
 panel.replaceChildren(el('p',{},check('Cursores','on'),check('Animações','anim'),size,' ',reset),balance,msg,el('div',{className:'oa-shop-items'},...cards),backupControls);
}
tab.addEventListener('click',()=>{for(const p of document.querySelectorAll('.oa-panel'))p.hidden=p!==panel;for(const t of document.querySelectorAll('.oa-tab')){t.classList.toggle('active',t===tab);t.setAttribute('aria-selected',t===tab)}draw()});
for(const t of document.querySelectorAll('.oa-tab'))if(t!==tab)t.addEventListener('click',()=>{panel.hidden=true;tab.classList.remove('active');tab.setAttribute('aria-selected',false)});
let typed='';addEventListener('keydown',e=>{if(e.repeat||e.ctrlKey||e.altKey||e.metaKey||e.target?.closest?.('input,textarea,select,[contenteditable]'))return;typed=(typed+(e.key||'').toLowerCase()).slice(-6);if(typed==='batman'&&!o.egg){o.egg=true;store();if(canWrite())checkAchievements();msg.textContent='Aura desbloqueada 🦇';draw()}});
let lastRemoteSnapshot='';
refreshCursors4=()=>{apply();const snapshot=JSON.stringify(cursorRemote4);if(snapshot!==lastRemoteSnapshot){lastRemoteSnapshot=snapshot;if(!panel.hidden)draw()}};
if(account&&cursorRemote4)refreshCursors4();
apply();const wait=setInterval(()=>{if(!writerPending){clearInterval(wait);apply();if(!panel.hidden)draw()}},300);addEventListener('focus',()=>{apply();if(account)me4()});
})();

})();

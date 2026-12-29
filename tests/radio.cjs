'use strict';
// Tests the real radio and preference functions in isolation, with a deterministic audio/DOM double.
// Run from any directory: node tests/radio.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const code = fs.readFileSync(path.join(root, 'game.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const line = name => {
  const found = code.match(new RegExp('^const ' + name + '=.*;$', 'm'));
  assert.ok(found, name);
  return found[0];
};
const slice = (start, end) => {
  const a = code.indexOf(start), b = code.indexOf(end, a);
  assert.ok(a >= 0 && b > a, start);
  return code.slice(a, b);
};
let count = 0;
const check = (condition, label) => { assert.ok(condition, label); count++; };
const elems = new Map(), timers = new Map(), listeners = new Map();
let timerId = 0;
const $ = id => {
  if (!elems.has(id)) elems.set(id, {value:'', textContent:'', setAttribute(k,v){this[k]=v;}});
  return elems.get(id);
};
class AudioDouble {
  constructor(){this.paused=true;this.ended=false;this.src='';this.volume=1;}
  addEventListener(e,f){listeners.set(e,f);}
  getAttribute(k){return this[k];}
  removeAttribute(k){this[k]='';}
  load(){this.ended=false;}
  pause(){this.paused=true;}
  play(){this.paused=false;this.ended=false;return Promise.resolve();}
}
const window = {
  Audio: AudioDouble,
  setTimeout(fn){const n=++timerId;timers.set(n,fn);return n;},
  clearTimeout(n){timers.delete(n);}
};
const document = {hidden:false};
const ctx = vm.createContext({check,$,window,document,URL,Math, flush(){
  const current=[...timers];timers.clear();current.forEach(([,f])=>f());
}});
const sources = [
  line('musicTracks'), line('defaults'), line('settingsDefaults'),
  slice('const allowed=', 'const keyLabel='),
  "let settings={...settingsDefaults,keys:{...defaults}},localFiles=[],localIndex=-1,localURL='',localResume='auto';",
  "const standardThemes=['orbital','oceano','floresta','sorvete','noturno','solar']; const christmasOpen=()=>true,trailAllowed=()=>true;",
  slice('function normalizeSettings(){','normalizeSettings();\nconst modes='),
  slice('const musicGroups={','// A separate, temporary player'),
  "let concert=null,nightMode='',status='menu',runMode='classic',curMap=0;let saves=0;function saveSettings(){saves++}function jazzLabel(){}function playConcert(){}",
  slice('if(music){\n music.loop=false;','function unlock(e)')
].join('\n');
vm.runInContext(sources,ctx);
const run = source => vm.runInContext(source,ctx);
const catalog = JSON.parse(run('JSON.stringify(musicTracks)'));
const existing = ["nouvelle vague.","(esperanza) linda aflição.","Sax and Piano","2 (jazz)","Find Yours Dreams","in the morning","Classic","Night Driving","Dream Pop","Make Funk"];
check(catalog.length===16,'catalog size');
check(existing.every((n,i)=>catalog[i][0]===n),'stable old IDs');
const options = [...html.matchAll(/<option id="oa-track-(\d+)" value="(\d+)">([^<]+)<\/option>/g)];
check(options.length===16,'16 individual UI options');
for(const [,id,value,label] of options){
  check(id===value && label===catalog[Number(id)].join(' · '),'catalog/option match '+id);
}
for(let id=10;id<16;id++){
  const f=path.join(root,'assets','music','oa'+id+'.mp3');
  check(fs.statSync(f).size>10000,'asset available '+id);
}
run(`
  for(let i=0;i<16;i++){
    const t=String(i);settings={...settingsDefaults,track:t,musicResume:t,musicEdition:1};
    normalizeSettings();check(settings.track===t&&settings.musicResume===t,'saved ID '+i);
    check(fixedTrack(t)&&chooseMusic(t)===i,'fixed selection '+i);
  }
  for(const t of ['16','01','-1','1e1','10.0','999','',null]){
    settings={...settingsDefaults,track:t,musicResume:t,musicEdition:1};normalizeSettings();
    check(settings.track==='auto'&&settings.musicResume==='auto','invalid track '+t);
    check(!fixedTrack(t),'reject invalid fixed '+t);
  }
  settings={...settingsDefaults,track:'2',musicEdition:0};normalizeSettings();
  check(settings.track==='auto'&&settings.musicEdition===1,'legacy synthesized migration');
  settings={...settingsDefaults,track:'off',musicResume:'15',musicEdition:1};normalizeSettings();
  check(settings.track==='off'&&settings.musicResume==='15','muted resume retained');
  settings={...settingsDefaults,track:'originals',musicResume:'originals',musicEdition:1};normalizeSettings();
  check(settings.track==='originals'&&settings.musicResume==='originals','new playlist stored');
  check(musicGroups.vocal.join(',')==='0,1,5','vocal unchanged');
  for(const [group,ids] of Object.entries(musicGroups)){
    check(ids.length>0&&ids.every(i=>Number.isInteger(i)&&i>=0&&i<musicTracks.length),'valid group '+group);
    check(new Set(ids).size===ids.length,'unique group '+group);
  }
  for(const t of ['originals','random','auto']){
    selected=-1;playedMusic.clear();const a=[];
    for(let i=0;i<(t==='originals'?6:16);i++){
      const n=chooseMusic(t);a.push(n);selected=n;playedMusic.add(n);
    }
    check(new Set(a).size===a.length,'shuffle no repeats '+t);
    if(t==='originals')check(a.every(i=>i>=10&&i<16),'only originals');
    check(chooseMusic(t)!==selected,'no immediate repeat after cycle '+t);
  }
  selected=-1;musicMode='';playedMusic.clear();unlocked=false;settings.track='10';
  soundtrack();check(music.preload==='none'&&music.src==='','no early audio load');
  check(music.loop&&pendingSrc==='assets/music/oa10.mp3?v=4.9.1','new fixed track queued');
  unlocked=true;playMusic();flush();
  check(!music.paused&&music.src.includes('oa10.mp3'),'first interaction starts new track');
  settings.track='15';soundtrack();flush();check(music.src.includes('oa15.mp3')&&music.loop,'track 15 playback');
  advanceMusic();flush();check(settings.track==='0'&&music.src.includes('oa0.mp3'),'wrap 15 to 0');
  check(music.src.endsWith('v=4.4.1'),'old cache keys preserved');
  document.hidden=true;playMusic();check(music.paused,'pause in background');
  document.hidden=false;playMusic();check(!music.paused,'resume after visibility restored');
  settings.track='off';soundtrack();check(music.paused,'off pauses');
  settings.track='originals';soundtrack();flush();check(!music.loop&&selected>=10,'playlist plays without track loop');
  selectMusic(10);flush();music.ended=true;music.paused=true;
`);
listeners.get('ended')();
run(`flush();check(selected!==10&&selected>=10&&selected<=15,'natural track advance stays in originals');`);
console.log('PASS: '+count+' checks');

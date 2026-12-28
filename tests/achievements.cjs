// Executar: node tests/achievements.cjs
// Teste isolado das definições reais; não altera o armazenamento nem o motor.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../game.js'), 'utf8');
function cut(start,end) {
 const i=source.indexOf(start), j=source.indexOf(end,i+start.length);
 assert(i>=0 && j>i, 'Trecho não encontrado: '+start);
 return source.slice(i,j);
}
const definitions = cut('const secretList=', 'const originalSecrets=')
 + cut('const achievements=', 'const paths4=')
 + cut('for(const [id,n,label,key,goal] of', 'let lineCount=');
const expected = {
 oa40:['best',40],oa60:['best',60],oa150:['best',150],
 classic75:['classicBest',75],turbo35:['turboBest',35],turbo60:['turboBest',60],
 total1000:['total',1000],total5000:['total',5000],stars500:['stars',500],stars1500:['stars',1500]
};
function catalog(account) {
 const context=vm.createContext({account});
 return vm.runInContext(definitions+'\nachievements',context);
}
const publicList=catalog(''), privateList=catalog('test');
assert.equal(publicList.length,54);
assert.equal(privateList.length,41);
assert.equal(publicList.filter(a=>a.secret).length,12);
assert.equal(new Set(publicList.map(a=>a.id)).size,54);
assert(publicList.length<=64,'Limite de IDs aceitos no save');
for(const [id,[key,goal]] of Object.entries(expected)){
 const a=publicList.find(a=>a.id===id);
 assert(a && a.key===key && a.goal===goal);
 assert(!a.ok({[key]:goal-1}));
 assert(a.ok({[key]:goal}));
 assert(a.ok({[key]:goal+1}));
 assert(!a.ok({[key]:0,assistedBest:9999}));
 assert(!privateList.some(a=>a.id===id));
}
const goals = cut('const goals4=', 'let filter4=');
const next = cut('function nextGoals(){','function fillSummary(){');
const context=vm.createContext({skins:[],profile:{ach:publicList.filter(a=>a.id!=='oa40').map(a=>a.id),best:39},achievements:publicList,progress4:(p,k)=>p[k]});
vm.runInContext(goals+'\n'+next,context);
const result=vm.runInContext('nextGoals().na',context);
assert.equal(result.a.id,'oa40');
assert.equal(result.val,39);
assert.equal(result.goal,40);
console.log('OK: catálogo público/privado, IDs, limite de save, limiares, recorde assistido e próxima meta.');

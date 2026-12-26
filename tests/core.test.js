const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const core=require('../app.js');

test('all eight missions have complete data',()=>{
  assert.equal(core.validateCases(),true);
  assert.equal(core.cases.length,8);
  for(const c of core.cases){
    assert.ok(c.title);
    assert.ok(c.story);
    assert.equal(c.questions.length,3);
    assert.equal(c.documents.length,3);
    assert.equal(c.opts.length,3);
    assert.ok(c.crosschecks.length>=3);
  }
});

test('fresh state and save migration are safe',()=>{
  const fresh=core.fresh();
  assert.equal(fresh.version,core.SAVE_VERSION);
  assert.deepEqual(fresh.results,{});
  assert.equal(core.migrateState('not-json').version,core.SAVE_VERSION);
  const migrated=core.migrateState(JSON.stringify({cash:-20,xp:'bad',rep:500,owned:[0,99,'2'],selected:99,results:{}}));
  assert.equal(migrated.cash,0);
  assert.equal(migrated.xp,0);
  assert.equal(migrated.rep,100);
  assert.deepEqual(migrated.owned,[0]);
  assert.equal(migrated.selected,0);
});

test('legal and deficient outcomes are scored differently',()=>{
  const c=core.cases[0];
  const strong=core.scoreMission(c,{asked:[0,1,2],opened:[0,1,2],findings:[0,1,2],followUps:1,riskDecisions:1,note:'Jeg har fundet en tredjepartsbetaling og manglende ejeroplysninger. Næste skridt er at indhente aftale og ejerkæde.',choice:1});
  const weak=core.scoreMission(c,{asked:[0],opened:[0],findings:[0],followUps:0,riskDecisions:0,note:'Gennemfør.',choice:0});
  assert.ok(strong.score>weak.score);
  assert.ok(strong.legality>weak.legality);
  assert.ok(strong.documentation>weak.documentation);
});

test('repository entry points exist',()=>{
  const root=path.resolve(__dirname,'..');
  assert.ok(fs.existsSync(path.join(root,'index.html')));
  assert.ok(fs.existsSync(path.join(root,'styles.css')));
  assert.ok(fs.existsSync(path.join(root,'app.js')));
  assert.ok(fs.existsSync(path.join(root,'photos.js')));
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.match(html,/styles\.css/);
  assert.match(html,/app\.js/);
  assert.match(html,/lawSearch/);
  assert.match(html,/crosscheck/);
});

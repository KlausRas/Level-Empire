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

test('correct and incorrect full investigations receive exact scores',()=>{
  for(const c of core.cases){
    const actions={asked:[0,1,2],opened:[0,1,2],findings:[0,1,2],followUps:2,riskDecisions:1,note:'x'.repeat(40),choice:c.correct};
    assert.deepEqual(core.scoreMission(c,actions),{
      score:100,documentation:100,conversation:100,risk:100,legality:100,
      xp:250,reward:c.reward,repDelta:2
    });

    const incorrect=core.scoreMission(c,{...actions,choice:(c.correct+1)%3});
    assert.equal(incorrect.score,81);
    assert.equal(incorrect.legality,35);
    assert.equal(incorrect.xp,217);
    assert.equal(incorrect.reward,Math.round(c.reward*.25));
    assert.equal(incorrect.repDelta,-8);
  }
});

test('save migration discards malformed mission results',()=>{
  const valid={score:80,documentation:90,conversation:70,risk:60,legality:100,xp:215,reward:1600,repDelta:2,choice:1,note:'Vurdering',correct:true};
  const migrated=core.migrateState(JSON.stringify({
    results:{0:valid,1:{score:'80'},8:valid,invalid:valid},
    cash:100,xp:215,rep:100,owned:[],selected:0
  }));
  assert.deepEqual(migrated.results,{0:valid});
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

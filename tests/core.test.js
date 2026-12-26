const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const core=require('../app.js');
const {PHOTOS}=require('../photos.js');
const {QUESTIONS}=require('../questions.js');

test('40 active quiz questions have exactly one valid correct answer',()=>{
  assert.equal(core.validateQuestions(QUESTIONS),true);
  assert.equal(QUESTIONS.length,40);
  const topics=[...new Set(QUESTIONS.map(q=>q.topic))];
  assert.equal(topics.length,8);
  for(const q of QUESTIONS){
    assert.equal(q.options.length>=3&&q.options.length<=5,true);
    assert.equal(Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length,true);
  }
});

test('correct answers give exactly 100 XP and improve office',()=>{
  let state=core.freshState();
  state=core.answerQuestion(state,0,true);
  assert.equal(state.xp,100);
  assert.equal(state.correctCount,1);
  assert.equal(state.improvements,1);
  assert.equal(state.improvedOnce,true);
  assert.deepEqual(state.completed,[0]);
});

test('answer choices can place the correct answer in different positions',()=>{
  const options=['First distractor','Correct answer','Second distractor'];
  const correctPositions=[0,0.5,0.99].map(random=>
    core.shuffleAnswers(options,1,()=>random)
  );

  assert.deepEqual(new Set(correctPositions.map(answer=>answer.correctIndex)),new Set([0,1,2]));
  for(const answer of correctPositions){
    assert.deepEqual([...answer.options].sort(),[...options].sort());
    assert.equal(answer.options[answer.correctIndex],'Correct answer');
  }
});

test('wrong answers preserve XP and office',()=>{
  let state={...core.freshState(),xp:1700,level:3,improvements:4};
  const updated=core.answerQuestion(state,7,false);
  assert.equal(updated.xp,1700);
  assert.equal(updated.level,3);
  assert.equal(updated.improvements,4);
});

test('office levels follow XP thresholds',()=>{
  assert.equal(core.levelForXp(0).name,'Junioradvokat');
  assert.equal(core.levelForXp(499).name,'Junioradvokat');
  assert.equal(core.levelForXp(500).name,'Advokat');
  assert.equal(core.levelForXp(1499).name,'Advokat');
  assert.equal(core.levelForXp(1500).name,'Senioradvokat');
  assert.equal(core.levelForXp(2999).name,'Senioradvokat');
  assert.equal(core.levelForXp(3000).name,'Partner');
  assert.equal(core.levelForXp(4999).name,'Partner');
  assert.equal(core.levelForXp(5000).name,'Managing Partner');
  assert.deepEqual(core.LEVELS.map(level=>level.photo),[0,1,2,3,4]);
  assert.deepEqual([0,500,1500,3000,5000].map(xp=>core.levelForXp(xp).photo),[0,1,2,3,4]);
});

test('a correct answer crossing an XP threshold selects the next office photo',()=>{
  const state={...core.freshState(),xp:400};
  const updated=core.answerQuestion(state,3,true);
  const level=core.levelForXp(updated.xp);
  assert.equal(updated.xp,500);
  assert.equal(level.photo,1);
  assert.equal(PHOTOS.officeLevels[level.photo],'assets/offices/office-level-2.jpg');
});

test('progress saves and restores safely and migrates old XP',()=>{
  const saved={...core.freshState(),xp:1450,completed:[0,1,2],correctCount:3,improvements:3};
  const restored=core.migrateState(JSON.stringify(saved),null);
  assert.equal(restored.xp,1450);
  assert.deepEqual(restored.completed,[0,1,2]);
  assert.equal(restored.correctCount,3);
  assert.equal(restored.improvements,3);
  assert.equal(restored.level,2);

  const old=core.migrateState(null,JSON.stringify({xp:725}));
  assert.equal(old.xp,725);
  assert.equal(old.level,2);
  assert.equal(core.migrateState('bad json',null).xp,0);
});

test('question navigation advances to an unanswered active question',()=>{
  let index=core.nextQuestionIndex(QUESTIONS,[0,1,2,3,4],0,()=>0);
  assert.equal(index>=0&&index<QUESTIONS.length,true);
  assert.notEqual(index,0);
  assert.equal(QUESTIONS[index].qualityStatus,'aktive');
  assert.equal([0,1,2,3,4].includes(index),false);
});

test('repository entry points and mobile UI exist',()=>{
  const root=path.resolve(__dirname,'..');
  assert.ok(fs.existsSync(path.join(root,'index.html')));
  assert.ok(fs.existsSync(path.join(root,'styles.css')));
  assert.ok(fs.existsSync(path.join(root,'app.js')));
  assert.ok(fs.existsSync(path.join(root,'photos.js')));
  assert.ok(fs.existsSync(path.join(root,'questions.js')));
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.match(html,/styles\.css/);
  assert.match(html,/app\.js/);
  assert.match(html,/lawSearch/);
  assert.match(html,/quizPanel/);
  assert.match(html,/id="continueButton"/);
  assert.match(html,/id="resetProgress"[^>]*aria-label="Nulstil spillet og start forfra"/);
  assert.match(html,/Start forfra/);
  assert.match(html,/aria-hidden="true">↻<\/span>/);
  assert.match(html,/id="promotionOverlay"[^>]*role="dialog"[^>]*aria-modal="true"/);
  assert.match(html,/Mod nye højder ->/);
  const css=fs.readFileSync(path.join(root,'styles.css'),'utf8');
  assert.match(css,/@media \(max-width:600px\)/);
  assert.match(css,/overflow-x:hidden/);
});

test('photographic assets are local JPEGs and available to GitHub Pages',()=>{
  const root=path.resolve(__dirname,'..');
  assert.equal(PHOTOS.officeLevels.length,5);
  const photos=[...PHOTOS.officeLevels,PHOTOS.legalDocuments,PHOTOS.lawBook];
  for(const photo of photos){
    assert.equal(photo.startsWith('/'),false);
    const bytes=fs.readFileSync(path.join(root,photo));
    assert.deepEqual([...bytes.subarray(0,3)],[0xff,0xd8,0xff]);
  }
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.match(html,/id="bookImage"/);
});

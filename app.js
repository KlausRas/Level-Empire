const SAVE_KEY='legal_empire_6_progress';
const OLD_SAVE_KEY='legal_empire_49_progress';
const SAVE_VERSION=6;

const LEVELS=[
  {name:'Junioradvokat',min:0,max:499,photo:0},
  {name:'Advokat',min:500,max:1499,photo:1},
  {name:'Senioradvokat',min:1500,max:2999,photo:2},
  {name:'Partner',min:3000,max:4999,photo:3},
  {name:'Managing Partner',min:5000,max:Infinity,photo:4}
];

function levelForXp(xp){
  const safe=Math.max(0,Number(xp)||0);
  for(let i=LEVELS.length-1;i>=0;i--)if(safe>=LEVELS[i].min)return {...LEVELS[i],index:i+1};
  return {...LEVELS[0],index:1};
}

function xpProgressInLevel(xp){
  const level=levelForXp(xp);
  if(level.index===5)return 100;
  return Math.round(((Math.max(0,xp)-level.min)/(level.max-level.min+1))*100);
}

function freshState(){
  return {version:SAVE_VERSION,xp:0,level:1,completed:[],correctCount:0,improvements:0,improvedOnce:false};
}

function migrateState(raw,oldRaw){
  let s=null;
  try{s=raw?JSON.parse(raw):null;}catch(e){s=null;}
  if(!s){
    try{s=oldRaw?JSON.parse(oldRaw):null}catch(e){s=null;}
  }
  if(!s||typeof s!=='object')return freshState();
  const base=freshState();
  base.xp=Number.isFinite(s.xp)?Math.max(0,Math.floor(s.xp)):0;
  base.completed=Array.isArray(s.completed)?s.completed.filter(id=>typeof id==='string'||Number.isInteger(id)):[];
  base.correctCount=Number.isFinite(s.correctCount)?Math.max(0,Math.floor(s.correctCount)):0;
  base.improvements=Number.isFinite(s.improvements)?Math.max(0,Math.floor(s.improvements)):0;
  base.improvedOnce=s.improvedOnce===true;
  base.level=levelForXp(base.xp).index;
  return base;
}

function answerQuestion(state,questionIndex,isCorrect){
  if(!isCorrect)return {...state,level:levelForXp(state.xp).index};
  const xp=state.xp+100;
  const level=levelForXp(xp);
  return {
    ...state,
    xp,
    level:level.index,
    correctCount:state.correctCount+1,
    improvements:state.improvements+1,
    improvedOnce:true,
    completed:state.completed.includes(questionIndex)?state.completed:[...state.completed,questionIndex]
  };
}

function shuffleAnswers(options,correctIndex,random=Math.random){
  const shuffled=options.map((text,index)=>({text,index}));
  for(let i=shuffled.length-1;i>0;i--){
    const j=Math.floor(random()*(i+1));
    [shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];
  }
  return {
    options:shuffled.map(answer=>answer.text),
    correctIndex:shuffled.findIndex(answer=>answer.index===correctIndex)
  };
}

function validateQuestions(questions){
  if(!Array.isArray(questions)||questions.length<40)return false;
  const ids=new Set();
  return questions.every(q=>{
    if(!q.id||ids.has(q.id)||!q.topic||!q.situation||q.qualityStatus==='needs_review')return false;
    ids.add(q.id);
    if(!Array.isArray(q.options)||q.options.length<3||q.options.length>5)return false;
    if(!Number.isInteger(q.correct)||q.correct<0||q.correct>=q.options.length)return false;
    if(!q.explanation||!q.source)return false;
    return questions.filter(candidate=>candidate.id===q.id).length===1;
  });
}

function nextQuestionIndex(questions,completed,currentIndex,random=Math.random){
  const active=questions.map((q,i)=>({q,i})).filter(({q,i})=>q.qualityStatus==='aktive'&&!completed.includes(i)&&i!==currentIndex);
  const pool=active.length?active:questions.map((q,i)=>({q,i})).filter(({q,i})=>q.qualityStatus==='aktive'&&i!==currentIndex);
  if(!pool.length)return -1;
  return pool[Math.floor(random()*pool.length)].i;
}

if(typeof module!=='undefined'){
  module.exports={LEVELS,levelForXp,xpProgressInLevel,freshState,migrateState,answerQuestion,shuffleAnswers,validateQuestions,nextQuestionIndex,SAVE_KEY,OLD_SAVE_KEY,SAVE_VERSION};
}

if(typeof window!=='undefined'){
  const $=id=>document.getElementById(id);
  const questions=typeof QUESTIONS!=='undefined'?QUESTIONS:[];
  let loadFailed=false;
  let raw=null,oldRaw=null;
  try{raw=localStorage.getItem(SAVE_KEY);oldRaw=localStorage.getItem(OLD_SAVE_KEY);}catch(e){loadFailed=true;}
  let state=migrateState(raw,oldRaw);
  let currentIndex=-1;
  let currentCorrectIndex=-1;
  let answered=false;
  let lastTrigger=null;

  function save(){
    state.level=levelForXp(state.xp).index;
    try{localStorage.setItem(SAVE_KEY,JSON.stringify(state));return true;}catch(e){return false;}
  }

  function renderOffice(animate=false){
    const level=levelForXp(state.xp);
    const office=$('office');
    office.className='office level-'+level.index+(animate?' levelChange':'');
    office.style.setProperty('--office-brightness-boost',(Math.min(state.improvements,5)*0.045).toFixed(3));
    $('levelName').textContent=level.name;
    $('xpValue').textContent=state.xp+' XP';
    $('xpProgress').style.width=xpProgressInLevel(state.xp)+'%';
    if(typeof PHOTOS==='undefined'||!PHOTOS.officeLevels[level.photo]||!PHOTOS.lawBook){
      throw new Error('Office or law-book photo asset is missing.');
    }
    $('officeImage').src=PHOTOS.officeLevels[level.photo];
    $('bookImage').src=PHOTOS.lawBook;
    if(animate){
      setTimeout(()=>{
        office.classList.remove('levelChange');
        $('officeImage').style.opacity='';
      },180);
    }
  }

  function showQuestion(index){
    if(index<0||!questions[index])return;
    currentIndex=index;
    answered=false;
    const q=questions[index];
    const shuffled=shuffleAnswers(q.options,q.correct);
    currentCorrectIndex=shuffled.correctIndex;
    $('questionTopic').textContent=q.topic;
    $('questionCount').textContent=(state.completed.length+1)+' / '+questions.filter(x=>x.qualityStatus==='aktive').length;
    const situation=q.situation.trim();
    $('questionText').textContent=situation.endsWith('?')?situation:situation.replace(/\.$/,'')+' Hvad bør du gøre?';
    $('feedback').classList.add('hide');
    $('feedback').replaceChildren();
    $('continueButton').classList.add('hide');
    $('continueButton').disabled=false;
    $('answers').replaceChildren();
    shuffled.options.forEach((text,i)=>{
      const button=document.createElement('button');
      button.type='button';
      button.className='answer';
      button.textContent=String.fromCharCode(65+i)+'. '+text;
      button.onclick=()=>choose(i);
      $('answers').append(button);
    });
  }

  function choose(optionIndex){
    if(answered)return;
    answered=true;
    const q=questions[currentIndex];
    const correct=optionIndex===currentCorrectIndex;
    const oldLevel=levelForXp(state.xp).index;
    state=answerQuestion(state,currentIndex,correct);
    state.completed=state.completed.includes(currentIndex)?state.completed:[...state.completed,currentIndex];
    save();

    [...$('answers').children].forEach((button,i)=>{
      button.disabled=true;
      if(i===currentCorrectIndex)button.classList.add(correct?'correct':'revealCorrect');
      if(i===optionIndex&&!correct)button.classList.add('incorrect');
    });

    const newLevel=levelForXp(state.xp).index;
    const feedback=$('feedback');
    feedback.classList.toggle('promotionFeedback',newLevel>oldLevel);
    if(newLevel>oldLevel){
      $('promotionMessage').textContent='Du er nu '+levelForXp(state.xp).name+'. Dit kontor har fået et nyt udtryk.';
    }
    const result=document.createElement('span');
    result.textContent=correct?'Godt svar — +100 XP. Kontoret forbedres.':'Ikke korrekt — XP er uændret.';
    feedback.append(result,document.createElement('br'));
    const explanation=document.createElement('span');
    explanation.textContent=q.explanation;
    feedback.append(explanation);
    feedback.classList.remove('hide');
    renderOffice(oldLevel!==newLevel||correct);
    $('continueButton').classList.remove('hide');
    $('continueButton').disabled=newLevel>oldLevel;
    if(newLevel>oldLevel){
      $('promotionOverlay').classList.remove('hide');
      $('office').inert=true;
      $('dismissPromotion').focus();
    }else{
      $('continueButton').focus();
    }
  }

  function continueToNextQuestion(){
    if(!answered||$('continueButton').disabled)return;
    const next=nextQuestionIndex(questions,state.completed,currentIndex);
    if(next>=0)showQuestion(next);
    else showQuestion(questions.findIndex(q=>q.qualityStatus==='aktive'));
  }

  function dismissPromotion(){
    $('promotionOverlay').classList.add('hide');
    $('office').inert=false;
    $('continueButton').disabled=false;
    $('continueButton').focus();
  }

  function resetProgress(){
    if(!window.confirm('Vil du nulstille XP, niveau, kontor og gennemførte spørgsmål?'))return;
    try{
      localStorage.removeItem(SAVE_KEY);
      localStorage.removeItem(OLD_SAVE_KEY);
    }catch(e){
      loadFailed=true;
    }
    state=freshState();
    save();
    currentIndex=-1;
    currentCorrectIndex=-1;
    answered=false;
    $('promotionOverlay').classList.add('hide');
    $('office').inert=false;
    $('continueButton').disabled=false;
    renderOffice();
    showQuestion(0);
  }

  function openBook(){
    lastTrigger=document.activeElement;
    $('pageFlip').classList.remove('hide');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(()=>{
      $('pageFlip').classList.add('hide');
      $('bookOverlay').classList.remove('hide');
      renderTopics('');
      $('closeBook').focus();
    },reduced?0:650);
  }

  function closeBook(){
    $('bookOverlay').classList.add('hide');
    if(lastTrigger)lastTrigger.focus();
  }

  function topicList(){
    return [...new Set(questions.filter(q=>q.qualityStatus==='aktive').map(q=>q.topic))];
  }

  function renderTopics(term){
    const box=$('lawTopics');
    box.replaceChildren();
    const topics=topicList().filter(topic=>topic.toLowerCase().includes(term.toLowerCase()));
    topics.forEach((topic,i)=>{
      const button=document.createElement('button');
      button.type='button';
      button.textContent=topic;
      button.onclick=()=>showTopic(topic,button);
      if(i===0&&!topicList().includes($('bookTitle').textContent))showTopic(topic,button);
      box.append(button);
    });
  }

  function showTopic(topic,button){
    [...$('lawTopics').children].forEach(b=>b.classList.remove('active'));
    if(button)button.classList.add('active');
    $('bookTitle').textContent=topic;
    const matches=questions.filter(q=>q.topic===topic&&q.qualityStatus==='aktive');
    $('bookSummary').textContent=matches[0]?.explanation||'Ingen godkendt vejledning er registreret for dette emne.';
    $('bookSource').textContent='Kilde: '+[...new Set(matches.map(q=>q.source))].join(' · ');
  }

  $('bookButton').onclick=openBook;
  $('closeBook').onclick=closeBook;
  $('continueButton').onclick=continueToNextQuestion;
  $('dismissPromotion').onclick=dismissPromotion;
  $('resetProgress').onclick=resetProgress;
  $('promotionOverlay').onkeydown=e=>{
    if(e.key==='Tab'){
      e.preventDefault();
      $('dismissPromotion').focus();
    }
  };
  $('bookOverlay').onkeydown=e=>{if(e.key==='Escape')closeBook();};
  $('lawSearch').oninput=()=>renderTopics($('lawSearch').value.trim());
  renderOffice();
  save();

  let start=0;
  if(state.completed.length>0){
    const available=questions.map((q,i)=>i).filter(i=>questions[i].qualityStatus==='aktive'&&!state.completed.includes(i));
    start=available[0]??questions.findIndex(q=>q.qualityStatus==='aktive');
  }
  showQuestion(start);
}

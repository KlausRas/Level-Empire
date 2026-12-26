const LAW='https://www.retsinformation.dk/eli/lta/2026/433';
const AER='https://www.advokatsamfundet.dk/media/qymm30zs/aer-2025-endelig-version.pdf';
const GUIDE='https://www.advokatsamfundet.dk/for-advokater/vejledninger/hvidvask/';
const KEY='legal_empire_49_progress';
const SAVE_VERSION=2;

const cases=[
  {title:'Den mystiske ejendomshandel',topic:0,story:'Havnegade Ejendomme ApS køber en ejendom for 4,8 mio. kr. Nordic Capital Services Ltd. skal betale, mens de reelle ejere endnu ikke er oplyst.',category:'Ejendomshandel',
   questions:[
    ['Faktauopklaring','Hvor kommer pengene fra?','En investor har arrangeret betaling via et andet selskab.'],
    ['Dokumentindhentelse','Hvem ejer køber, og hvilken aftale forklarer betalingen?','HV Holding ApS, men jeg har ikke hele ejerkæden eller aftalen.'],
    ['Risikohåndtering','Hvor skal transaktionsrisikoen håndteres?','Jeg vil høre kontorets godkendelse, før midler modtages.']],
   documents:[
    {name:'Købsaftale',date:'14.03.2026',from:'Sælgerens advokat',to:'Køber',text:'Køber: Havnegade Ejendomme ApS. Pris: 4.800.000 kr. Afregningsdato: 30.03.2026.',finding:'Køberens navn er dokumenteret.'},
    {name:'Betalingsinstruks',date:'18.03.2026',from:'Nordic Capital Services Ltd.',to:'Køberens advokat',text:'Betalingen skal ske af tredje virksomhed. Forbindelsen til køber er udokumenteret.',finding:'Betaleren er ikke køber.'},
    {name:'Investorens ejeraftale',date:'Ikke modtaget',from:'Investor',to:'Køber',text:'Ingen aftale foreligger. Investorens ejerne og relationen til køber er uafklaret.',finding:'Betalingsrelationen mangler.'}],
   crosschecks:[
    ['Betaler','Købsaftalen viser Havnegade Ejendomme ApS som køber.','Betalingsinstruksen viser Nordic Capital Services Ltd.','contradiction'],
    ['Ejerforhold','Ingen fysisk ejer er identitetskontrolleret.','Reel ejerkæde mangler.','missing'],
    ['Relation','Ingen dokumenteret aftale mellem investor og køber.','Mere oplysninger kræves.','missing']],
   opts:['Gennemfør, fordi betalingen sker via bank.','Undersøg ejerkæde, betalingsrelation og midlernes oprindelse, og vurder eventuelle pligter.','Afvis automatisk enhver tredjepartsbetaling.'],correct:1,
   why:'En uforklaret tredjepartsbetaling og manglende ejeroplysninger kræver konkret undersøgelse og risikovurdering. Underretning vurderes særskilt.',reward:1600},
  {title:'Den travle selskabsstiftelse',topic:1,story:'En iværksætter vil stifte et ApS i morgen, men legitimation og oplysninger om ejere kommer først næste uge.',category:'Selskabsstiftelse',
   questions:[
    ['Faktauopklaring','Hvorfor haster det?','Vi skal underskrive en kontrakt.'],
    ['Dokumentindhentelse','Kan ID og ejeroplysninger fremsendes?','Ikke før næste uge.'],
    ['Risikohåndtering','Hvilken aftalt ventestatus er passende?','Håndteringen bør afvente identificering og godkendelse.']],
   documents:[
    {name:'Opdragsbrev',date:'12.03.2026',from:'Iværksætter',to:'Advokat',text:'Advokatbistand til stiftelse af ApS.',finding:'Aktiviteten er en relevant stiftelsesopgave.'},
    {name:'Klientmail',date:'12.03.2026',from:'Iværksætter',to:'Advokat',text:'Identitetsoplysninger og ejeroversigt er ikke fremsendt.',finding:'Kundekendskab er ufuldstændigt.'},
    {name:'Stiftelseskladde',date:'12.03.2026',from:'Stifter',to:'Advokat',text:'Tegningsregel og ejerfordeling er markeret som uafklaret.',finding:'Ejernes endelige rolle mangler.'}],
   crosschecks:[
    ['Timing','Klienten ønsker stiftelse i morgen.','ID og ejere kommer først næste uge.','contradiction'],
    ['Identitet','Ingen ID foreligger.','En realiserbar stiftelse kræver relevant kundekendskab.','missing'],
    ['Dokumentation','Opdraget er kendt.','Mangler de nødvendige grundoplysninger.','missing']],
   opts:['Afklar lovens anvendelse og gennemfør krævede kundekendskabsprocedurer inden relevant videre håndtering.','Stift straks og indhent altid oplysninger senere.','Underret automatisk om alle hasteopgaver.'],correct:0,
   why:'Selskabsstiftelse er en relevant aktivitet. Kundekendskab og timing skal håndteres efter reglerne.',reward:1000},
  {title:'Den skjulte ejer',topic:2,story:'En investor ønsker bistand til overdragelse af selskabsandele gennem flere holdingselskaber.',category:'Reelle ejere',
   questions:[
    ['Faktauopklaring','Hvem kontrollerer selskabet?','Jeg kender kun det øverste holdingselskab.'],
    ['Dokumentindhentelse','Findes et komplet ejerdiagram?','Ja, men de fysiske ejere er udeladt.'],
    ['Risikohåndtering','Hvordan skal ejerkæden kontrolleres?','Jeg kan indhente organisk personlig kontrol og ejerskab.']],
   documents:[
    {name:'Ejerdiagram',date:'10.03.2026',from:'Investor',to:'Advokat',text:'Tre selskabsled. Ingen bagvedliggende fysiske ejere angivet.',finding:'Ejerdiagrammet er ufuldstændigt.'},
    {name:'Transaktionsudkast',date:'11.03.2026',from:'Klient',to:'Advokat',text:'Overdragelse af anparter i et dansk ApS.',finding:'Overdragelsens genstand er kendt.'},
    {name:'Selskabsdokumenter',date:'Ikke modtaget',from:'Holding 2',to:'Advokat',text:'Navn og identitet på den eller de sidste kontrollerende personer mangler.',finding:'Reelle ejere kan ikke verificeres.'}],
   crosschecks:[
    ['Ejere','Holdingselskaberne er angivet.','Fysiske ejere mangler.','missing'],
    ['Kontrol','Der er et diagram.','Kontrolrettigheder er ikke dokumenteret.','missing'],
    ['Transaktion','Overdragelse af anparter er beskrevet.','Reel ejerkæde skal afklares.','missing']],
   opts:['Nøjes med kontaktpersonens navn.','Nøjes med første holdingselskab.','Undersøg den fulde ejer- og kontrolkæde og identificer relevante reelle ejere.'],correct:2,
   why:'Ved omfattede opgaver skal ejer- og kontrolstrukturen forstås, og relevante reelle ejere identificeres og kontrolleres.',reward:1300},
  {title:'Forsvareropgaven',topic:0,story:'En person ønsker bistand som forsvarer i en verserende straffesag. Der er ikke beskrevet nogen transaktionsbistand.',category:'Strafret og advokatundtagelse',
   questions:[
    ['Faktauopklaring','Hvilken bistand ønskes?','Forsvar under straffesagens behandling.'],
    ['Dokumentindhentelse','Skal der håndteres en handel?','Nej, kun straffesagen.'],
    ['Risikohåndtering','Hvor lægges opdragets grænser?','Kun advokatbistand i straffesagen.']],
   documents:[
    {name:'Opdragsbeskrivelse',date:'08.03.2026',from:'Klient',to:'Advokat',text:'Almindelig forsvarerbistand.',finding:'Opdraget er begrænset til forsvar.'},
    {name:'Intern note',date:'08.03.2026',from:'Sagsholder',to:'Intern kontrol',text:'Ingen ejendomshandel, stiftelse eller finansiel transaktion beskrevet.',finding:'Ingen omfattet transaktionsbistand er påvist.'},
    {name:'Opdragsnotat',date:'Ikke underskrevet',from:'Klient',to:'Advokat',text:'Der er ikke aftalt bistand ved en finansiel transaktion.',finding:'Grænsen skal registreres.'}],
   crosschecks:[
    ['Opdrag','Kunden ønsker forsvar.','Ingen transaktion er beskrevet.','confirmed'],
    ['Omfang','Opdraget er begrænset.','Hvidvaskforanstaltninger vurderes efter den konkrete aktivitet.','confirmed'],
    ['Undtagelse','Straffesagsbistand er beskrevet.','Konkrete relevante pligter bør ikke antages automatisk.','missing']],
   opts:['Alle advokatopgaver er automatisk omfattet.','Afgræns den konkrete aktivitet; forsvarerbistand er ikke i sig selv en omfattet transaktionsopgave.','Enhver straffesag skal afvises.'],correct:1,
   why:'Advokaters omfattelse afhænger af aktiviteten. Andre professionelle pligter kan fortsat gælde.',reward:1200},
  {title:'Den politisk eksponerede klient',topic:1,story:'En ny klient har en fremtrædende offentlig funktion i udlandet og ønsker bistand til en erhvervelse af selskabsandele.',category:'PEP',
   questions:[
    ['Faktauopklaring','Hvilken offentlig funktion?','En fremtrædende offentlig funktion i udlandet.'],
    ['Dokumentindhentelse','Hvad er formålet med transaktionen?','Investering gennem et dansk selskab.'],
    ['Risikohåndtering','Hvilke kontroltrin er nødvendige?','Identitet, kilder, PEP-status og godkendelsesniveau bør afklares.']],
   documents:[
    {name:'Klientoplysninger',date:'20.03.2026',from:'Klient',to:'Advokat',text:'Fremtrædende offentlig funktion oplyst.',finding:'PEP-status er oplyst.'},
    {name:'Opdragsbrev',date:'20.03.2026',from:'Klient',to:'Advokat',text:'Bistand til erhvervelse af selskabsandele.',finding:'Den konkrete aktivitet er beskrevet.'},
    {name:'Risikoskema',date:'Ikke godkendt',from:'Klientsagsholder',to:'Intern godkender',text:'PEP-oplysning er noteret, men godkendelses- og kontroltrin mangler.',finding:'Skærpet kontrol er ikke dokumenteret.'}],
   crosschecks:[
    ['PEP','Offentlig funktion er oplyst.','Kilder og godkendelse mangler.','missing'],
    ['Transaktion','Erhvervelse af anparter er beskrevet.','Investeringsmidler skal kontrolleres.','missing'],
    ['Status','PEP-status er ikke bevis på kriminalitet.','Risikovurderingen skal være konkret.','confirmed']],
   opts:['Anvend en konkret risikovurdering og relevante skærpede foranstaltninger efter reglerne.','Antag automatisk, at klienten har begået kriminalitet.','Ignorer oplysningen, fordi klienten er kendt.'],correct:0,
   why:'PEP-forhold kræver særskilt opmærksomhed og relevante foranstaltninger. PEP-status er ikke i sig selv bevis på kriminalitet.',reward:1800},
  {title:'Den usædvanlige betaling',topic:3,story:'Under en omfattet ejendomstransaktion ændrer klienten forklaring om midlernes oprindelse flere gange.',category:'Mistanke',
   questions:[
    ['Faktauopklaring','Hvor stammer pengene fra?','Først et lån, men måske var det en gave.'],
    ['Dokumentindhentelse','Findes dokumentation for lån eller gave?','Ikke endnu.'],
    ['Risikohåndtering','Hvordan håndteres mistanken?','Undersøg, dokumentér og vurder eskalering og underretning særskilt.']],
   documents:[
    {name:'Kontoudtog, fiktivt',date:'01.-20.03.2026',from:'Klientens bank',to:'Klient',text:'Flere større indbetalinger fra forskellige afsendere.',finding:'Indbetalingernes oprindelse er uafklaret.'},
    {name:'Klientforklaring',date:'21.03.2026',from:'Klient',to:'Advokat',text:'Oplysningerne om lån og gave er modstridende.',finding:'Forklaringerne stemmer ikke overens.'},
    {name:'Afstemningsnotat',date:'Ikke færdigt',from:'Sagsholder',to:'Intern kontrol',text:'Datoer og lånevilkår stemmer ikke med kontoudtoget.',finding:'Krydskontrollen viser modstrid.'}],
   crosschecks:[
    ['Indbetalinger','Kontoudtoget viser flere afsendere.','Lån eller gave er ikke dokumenteret.','missing'],
    ['Forklaring','Klienten nævner lån.','Senere nævnes gave.','contradiction'],
    ['Datoer','Kontoudtog daterer indbetalingerne.','Lånedokumenterne mangler eller afviger.','contradiction']],
   opts:['Fortæl altid klienten om en mulig underretning.','Ignorer forklaringerne, fordi pengene er i banken.','Undersøg og dokumentér forholdene, og vurder konkret mistanke, pligter og advokatundtagelser.'],correct:2,
   why:'Usædvanlige forhold skal undersøges. Mulig underretning, fortrolighed og advokatundtagelser kræver konkret vurdering.',reward:1900},
  {title:'Interessekonflikten',topic:4,story:'To parter i en selskabshandel ønsker bistand fra samme advokat, men deres interesser kan være modstående.',category:'AER',
   questions:[
    ['Faktauopklaring','Hvem skal du repræsentere?','Helst begge parter.'],
    ['Dokumentindhentelse','Er der uenighed om vilkår?','Ja, om garantier og prisregulering.'],
    ['Risikohåndtering','Hvor skal fortrolighed og indsigelse behandles?','Interne godkendere og en særskilt konfliktanalyse bør involveres.']],
   documents:[
    {name:'Henvendelse',date:'17.03.2026',from:'Begge parter',to:'Advokat',text:'Begge parter ønsker rådgivning fra samme advokat.',finding:'Dobbeltrepræsentation er udtrykkeligt ønsket.'},
    {name:'Aftaleudkast',date:'18.03.2026',from:'Sælger',to:'Begge parter',text:'Modstridende interesser ved garantier og pris.',finding:'Interesserne er ikke ens.'},
    {name:'Korrespondance',date:'19.03.2026',from:'Begge parter',to:'Advokat',text:'Parterne har udtrykt forskellige ønsker til fortrolighed og garantier.',finding:'Fortrolighedskrav kan være uforenelige.'}],
   crosschecks:[
    ['Parternes ønsker','Begge accepterer samme advokat.','Der er modstridende garantier og pris.','contradiction'],
    ['Fortrolighed','Begge ønsker rådgivning.','Fortrolige oplysninger kan ikke deles automatisk.','missing'],
    ['Godkendelse','Ingen særskilt konfliktgodkendelse er dokumenteret.','AER-vurdering skal dokumenteres.','missing']],
   opts:['Repræsenter begge uden vurdering.','Vurder interessekonflikten og advokatetiske pligter, før opgaven accepteres.','Videregiv den ene parts fortrolige oplysninger til den anden.'],correct:1,
   why:'Interessekonflikter og fortrolighed skal vurderes efter advokatetiske regler. Denne sag tester AER, ikke automatisk en hvidvaskpligt.',reward:1400},
  {title:'Den mangelfulde sagsmappe',topic:5,story:'Ved intern kvalitetskontrol viser en omfattet sag manglende dokumentation for risikovurdering og kundekendskab.',category:'Intern kvalitetskontrol',
   questions:[
    ['Faktauopklaring','Hvor er dokumentationen?','Noget ligger i gamle mails.'],
    ['Dokumentindhentelse','Er den interne instruks fulgt?','Det er uklart.'],
    ['Risikohåndtering','Hvem skal godkende afhjælpningen?','Intern sagsholder og godkendelsesansvarlig skal dokumentere næste skridt.']],
   documents:[
    {name:'Sagsoversigt',date:'05.03.2026',from:'Sagsholder',to:'Intern kontrol',text:'Risikovurdering er ikke registreret i sagsmappen.',finding:'Risikovurderingen mangler i systemet.'},
    {name:'Intern kontrolnote',date:'22.03.2026',from:'Kvalitetsansvarlig',to:'Sagsholder',text:'Kundekendskabsbilag er ufuldstændige.',finding:'Grundmaterialet er ufuldstændigt.'},
    {name:'Kontroloversigt',date:'Ikke godkendt',from:'Kvalitetsansvarlig',to:'Ledelsen',text:'Dato for risikovurdering og henvisning til underliggende bilag mangler.',finding:'Godkendelse og afhjælpning mangler.'}],
   crosschecks:[
    ['Risikovurdering','Sagsoversigten nævner en vurdering.','Den er ikke registreret.','missing'],
    ['Bilag','Nogle mails nævnes.','Ingen komplet dokumentliste er vedlagt.','missing'],
    ['Godkendelse','Intern kontrol er igangsat.','Godkendelsesansvarlig og handling mangler.','missing']],
   opts:['Slet alle spor af manglerne.','Antag, at en mundtlig vurdering altid er nok.','Undersøg og dokumentér manglerne, følg godkendte interne procedurer og vurder afhjælpning.'],correct:2,
   why:'Manglende dokumentation skal håndteres sagligt. Kontorets faktiske godkendte procedurer skal følges.',reward:1500}
];

const topics=[
  {title:'Anvendelsesområde',text:'For advokater afhænger hvidvasklovens anvendelse af den konkrete aktivitet.',example:'En forsvarersag og en selskabsstiftelse behandles ikke automatisk ens.',ref:'Hvidvaskloven § 1',url:LAW,version:'Retsinformation 2026',quiz:'Hvornår kan en advokatopgave være omfattet?',answer:'Når den konkrete aktivitet er omfattet af lovens anvendelsesområde.'},
  {title:'Kundekendskab og PEP',text:'Ved omfattede aktiviteter kræves relevante kundekendskabsprocedurer. PEP-forhold kan medføre skærpede foranstaltninger.',example:'En klient ønsker selskabsstiftelse uden identitetspapirer.',ref:'Hvidvaskloven §§ 10-11',url:LAW,version:'Retsinformation 2026',quiz:'Er PEP-status i sig selv bevis på kriminalitet?',answer:'Nej. PEP-status skal indgå i en konkret risikovurdering.'},
  {title:'Reelle ejere',text:'Undersøg relevante fysiske personer, der i sidste ende ejer eller kontrollerer selskabet.',example:'Et holdingselskab er ikke nødvendigvis den reelle ejer.',ref:'Hvidvaskloven § 11',url:LAW,version:'Retsinformation 2026',quiz:'Hvad gør et holdingselskab?',answer:'Det holder kun en mellemposition og afslører ikke nødvendigvis den reelle ejer.'},
  {title:'Mistanke og underretning',text:'Usædvanlige forhold undersøges; underretning, advokatundtagelser og fortrolighed vurderes særskilt.',example:'En uforklaret tredjepartsbetaling er et forhold, der skal undersøges.',ref:'Hvidvaskloven §§ 25-27 og 38',url:LAW,version:'Retsinformation 2026',quiz:'Kan en mistanke altid betyde underretning til myndighederne?',answer:'Nej. Konkrete pligter, undtagelser og fortrolighed skal vurderes.'},
  {title:'Advokatetik (AER)',text:'Uafhængighed, fortrolighed og interessekonflikter er centrale hensyn.',example:'To parter kan have modstående interesser.',ref:'Advokatetiske regler',url:AER,version:'AER 2025',quiz:'Hvad kræver en interessekonflikt?',answer:'At konflikten vurderes konkret, dokumenteres og håndteres før eller under opgaven.'},
  {title:'Interne procedurer og vejledninger',text:'Brug opdaterede vejledninger og kontorets faktisk godkendte procedurer.',example:'Manglende sagsdokumentation kræver konkret opfølgning.',ref:'Advokatsamfundets hvidvaskvejledninger',url:GUIDE,version:'Kontrolleres ved brug',quiz:'Hvem afgør kontorets godkendte procedure?',answer:'Kontorets godkendte ansvarlige; teksten i spillet er ikke generel autorisation.'}
];

const goods=[
  ['Rengøring og reparation',500],
  ['Ny computer',1800],
  ['Nye vinduer',3000],
  ['Planter og møbler',2200]
];

function fresh(){
  return {version:SAVE_VERSION,results:{},cash:0,xp:0,rep:100,owned:[],policy:'',selected:0};
}

function migrateState(raw){
  let s;
  try{s=raw?JSON.parse(raw):null;}catch(e){return fresh();}
  if(!s||typeof s!=='object')return fresh();
  const base=fresh();
  base.results={};
  base.cash=Number.isFinite(s.cash)?Math.max(0,s.cash):0;
  base.xp=Number.isFinite(s.xp)?Math.max(0,s.xp):0;
  base.rep=Number.isFinite(s.rep)?Math.max(0,Math.min(100,s.rep)):100;
  base.owned=Array.isArray(s.owned)?s.owned.filter(v=>Number.isInteger(v)&&goods.some((_,i)=>i===v)):[];
  base.policy=typeof s.policy==='string'?s.policy:'';
  base.selected=Number.isInteger(s.selected)&&s.selected>=0&&s.selected<cases.length?s.selected:0;
  if(s.results&&typeof s.results==='object'&&!Array.isArray(s.results)){
    Object.entries(s.results).forEach(([k,r])=>{
      const validKey=/^\d+$/.test(k)&&Number(k)<cases.length;
      const validResult=r&&typeof r==='object'&&!Array.isArray(r)&&
        ['score','documentation','conversation','risk','legality'].every(key=>Number.isFinite(r[key])&&r[key]>=0&&r[key]<=100)&&
        Number.isFinite(r.xp)&&r.xp>=0&&Number.isFinite(r.reward)&&r.reward>=0&&
        (r.repDelta===2||r.repDelta===-8)&&Number.isInteger(r.choice)&&r.choice>=0&&r.choice<3&&
        typeof r.note==='string'&&typeof r.correct==='boolean';
      if(validKey&&validResult)base.results[k]=r;
    });
  }
  return base;
}

function scoreMission(c, actions){
  const askedCount=actions.asked.length;
  const findings=actions.findings.length;
  const openedCount=actions.opened.length;
  const note=(actions.note||'').trim();
  const legal=actions.choice===c.correct;
  const documentation=Math.round(Math.min(100,openedCount*20+findings*25+Math.min(20,note.length/2)));
  const conversation=Math.round(Math.min(100,askedCount*20+Math.min(40,actions.followUps*20)));
  const risk=Math.round(Math.min(100,findings*30+actions.riskDecisions*20));
  const legality=legal?100:35;
  const score=Math.round(documentation*.28+conversation*.22+risk*.20+legality*.30);
  const xp=Math.round(75+score*1.75);
  return {score,documentation,conversation,risk,legality,xp,reward:legal?c.reward:Math.round(c.reward*.25),repDelta:legal?2:-8};
}

function validateCases(){
  if(cases.length!==8)return false;
  return cases.every(c=>c.questions.length>=3&&c.documents.length>=3&&c.opts.length===3&&c.correct>=0&&c.correct<3&&c.crosschecks.length>=3);
}

if(typeof module!=='undefined')module.exports={cases,topics,goods,fresh,migrateState,scoreMission,validateCases,KEY,SAVE_VERSION};

if(typeof window!=='undefined'){
  const $=id=>document.getElementById(id);
  let savedProgress=null;
  let loadFailed=false;
  try{savedProgress=localStorage.getItem(KEY);}catch(e){loadFailed=true;}
  let state=migrateState(savedProgress);
  let active=state.selected||0;
  let session;
  let finished=false;
  let answerOrder=[];
  let bookTopic=0;
  let lastTrigger=null;

  function save(){
    state.selected=active;
    try{
      localStorage.setItem(KEY,JSON.stringify(state));
      $('saveStatus').textContent='Fremskridt gemt lokalt.';
      return true;
    }catch(e){
      $('saveStatus').textContent='Fremskridt kunne ikke gemmes lokalt i denne browser.';
      return false;
    }
  }

  function stats(){
    const n=Object.keys(state.results).length;
    $('xp').textContent=state.xp+' XP';
    $('cash').textContent=state.cash.toLocaleString('da-DK')+' kr.';
    $('rep').textContent='Omdømme '+state.rep;
    $('done').textContent=n+'/8 gennemført';
    $('rank').textContent=state.xp>=1500?'Advokatfuldmægtig':'Stud.jur.';
  }

  function tab(t){
    ['missions','case','results','shop'].forEach(k=>$(k).classList.toggle('hide',k!==t));
    document.querySelectorAll('[data-tab]').forEach(b=>{
      const selected=b.dataset.tab===t;
      b.classList.toggle('selected',selected);
      b.setAttribute('aria-pressed',String(selected));
    });
    $('scene').src=PHOTOS[t==='case'?0:1];
    if(t==='missions')renderList();
    if(t==='results')renderResults();
    if(t==='shop')renderShop();
  }

  function button(text,fn,parent){
    const b=document.createElement('button');
    b.type='button';
    b.textContent=text;
    b.onclick=fn;
    parent.append(b);
    return b;
  }

  function renderList(){
    const box=$('missionList');
    box.replaceChildren();
    cases.forEach((c,i)=>{
      const r=state.results[i];
      button((r?'✓ ':'📁 ')+(i+1)+'. '+c.title+(r?' · '+r.score+'/100':' · Ny sag'),()=>start(i),box);
    });
  }

  function start(i){
    active=i;
    session={asked:new Set(),opened:new Set(),findings:new Set(),followUps:0,riskDecisions:0,trust:50,risk:10,timeline:[]};
    finished=false;
    const c=cases[i];
    answerOrder=[0,1,2];
    for(let j=2;j>0;j--){
      const k=Math.floor(Math.random()*(j+1));
      [answerOrder[j],answerOrder[k]]=[answerOrder[k],answerOrder[j]];
    }
    save();
    $('caseTitle').textContent='Mission '+(i+1)+': '+c.title;
    $('caseStory').textContent=c.story;
    $('note').value=state.results[i]?.note||'';
    $('decisionFeedback').classList.add('hide');
    $('finish').classList.add('hide');
    $('docText').replaceChildren();
    $('crosscheck').replaceChildren();
    renderConversation();
    updateMetrics();

    const qs=$('questions');
    qs.replaceChildren();
    c.questions.forEach((q,j)=>{
      const b=button(q[0]+' · '+q[1],()=>ask(j),qs);
      if(session.asked.has(j))b.classList.add('selected');
    });

    const ds=$('documents');
    ds.replaceChildren();
    c.documents.forEach((d,j)=>{
      button('📄 '+d.name+' · '+d.date,()=>openDocument(j),ds);
    });
    renderCrosscheck();
    renderChoices();
    tab('case');
  }

  function ask(j){
    const c=cases[active];
    const q=c.questions[j];
    if(!session.asked.has(j)){
      session.asked.add(j);
      session.timeline.push({title:q[0],text:'Q: '+q[1]+'\\nSvar: '+q[2]});
      session.trust=Math.min(100,session.trust+(j===0?5:10));
      if(j>0)session.followUps++;
      if(j===2)session.riskDecisions++;
    }
    updateMetrics();
    renderConversation();
    renderChoices();
  }

  function renderConversation(){
    const box=$('conversation');
    box.replaceChildren();
    if(!session?.timeline.length){
      const p=document.createElement('p');
      p.className='tiny';
      p.textContent='Samtaletidslinjen er tom. Vælg en samtalekategori.';
      box.append(p);
      return;
    }
    session.timeline.forEach(entry=>{
      const d=document.createElement('div');
      d.className='timeline-entry';
      d.innerHTML='<strong>'+entry.title+'</strong><br>'+entry.text.replace(/\\n/g,'<br>');
      box.append(d);
    });
  }

  function openDocument(j){
    const c=cases[active];
    const d=c.documents[j];
    if(!session.opened.has(j))session.opened.add(j);
    const box=$('docText');
    const paper=document.createElement('article');
    paper.className='paper';
    paper.innerHTML='<h3>'+d.name+'</h3><dl><dt>Dato</dt><dd>'+d.date+'</dd><dt>Afsender</dt><dd>'+d.from+'</dd><dt>Modtager</dt><dd>'+d.to+'</dd></dl><p>'+d.text+'</p><p class="finding-status">Status: '+(session.findings.has(j)?'Dokumenteret':'Ikke undersøgt')+'</p>';
    const options=document.createElement('div');
    options.className='finding-options';
    const finding=button('Registrér oplysning som '+(['identitet','betaling','ejerskab','modstrid'][j%4]),()=>{
      session.findings.add(j);
      session.risk=Math.min(100,session.risk+(j===2?20:10));
      paper.classList.add('finding');
      renderCrosscheck();
      updateMetrics();
      renderChoices();
      paper.querySelector('.finding-status').textContent='Status: Dokumenteret';
    },options);
    finding.classList.add('finding');
    paper.append(options);
    const old=box.querySelector('[data-document="'+j+'"]');
    if(old)old.remove();
    paper.dataset.document=j;
    box.prepend(paper);
    renderChoices();
  }

  function renderCrosscheck(){
    const box=$('crosscheck');
    box.replaceChildren();
    if(!cases[active])return;
    cases[active].crosschecks.forEach(([title,a,b,status])=>{
      const d=document.createElement('div');
      d.className='crosscheck-item '+status;
      d.innerHTML='<strong>'+title+'</strong><br>Bekræfter: '+a+'<br>Kontroller: '+b+'<br>Status: '+({confirmed:'Bekræftet',contradiction:'Modstridende',missing:'Manglende oplysning'}[status]||status);
      box.append(d);
    });
  }

  function updateMetrics(){
    $('trust').textContent=session.trust;
    $('risk').textContent=session.risk;
    $('findingCount').textContent=session.findings.size;
  }

  function renderChoices(){
    if(!cases[active])return;
    const c=cases[active];
    const box=$('choices');
    box.replaceChildren();
    const note=$('note').value.trim();
    const required=session.asked.size>=1&&session.opened.size>=1&&session.findings.size>=1&&note.length>=15;
    $('ready').textContent=required?'Du kan nu træffe den begrundede beslutning.':'Kræv: mindst ét spørgsmål, ét dokument, ét dokumentfund og 15 tegn i sagsnoten.';
    answerOrder.forEach((idx,pos)=>{
      const b=button(String.fromCharCode(65+pos)+'. '+c.opts[idx],()=>decide(idx),box);
      b.disabled=!required||finished;
    });
  }

  function decide(idx){
    if(finished||!cases[active])return;
    finished=true;
    const c=cases[active];
    const result=scoreMission(c,{
      asked:[...session.asked],
      opened:[...session.opened],
      findings:[...session.findings],
      followUps:session.followUps,
      riskDecisions:session.riskDecisions,
      note:$('note').value,
      choice:idx
    });
    const old=state.results[active];
    if(old){
      state.cash=Math.max(0,state.cash-old.reward);
      state.xp=Math.max(0,state.xp-old.xp);
      state.rep=Math.max(0,Math.min(100,state.rep-old.repDelta));
    }
    state.cash+=result.reward;
    state.xp+=result.xp;
    state.rep=Math.max(0,Math.min(100,state.rep+result.repDelta));
    state.results[active]={...result,choice:idx,note:$('note').value,correct:idx===c.correct};
    save();
    stats();
    renderChoices();
    const ending=idx===c.correct?'Godkendelse med dokumenterede betingelser':result.risk<50?'Afventende behandling kræver supplerende oplysninger':'Afvent/eskaler efter intern godkendelse';
    $('decisionFeedback').textContent=(idx===c.correct?'✓ Faglig handling: ':'⚠ Handling og begrundelse kan forbedres: ')+c.why+'\n'+
      'Foreslået afslutning: '+ending+'. Dokumentation '+result.documentation+'/100 · samtale '+result.conversation+'/100 · risiko '+result.risk+'/100 · juridisk handling '+result.legality+'/100.\n'+
      'Samlet resultat: '+result.score+'/100 · +'+result.xp+' XP · +'+result.reward.toLocaleString('da-DK')+' kr.';
    $('decisionFeedback').classList.remove('hide');
    $('finish').classList.remove('hide');
  }

  function renderResults(){
    const box=$('resultsList');
    box.replaceChildren();
    cases.forEach((c,i)=>{
      const r=state.results[i];
      const d=document.createElement('div');
      d.className='panel';
      d.innerHTML=r?
        '<strong>'+ (i+1)+'. '+c.title+' · '+r.score+'/100</strong><p>Dokumentation '+r.documentation+'/100 · samtale '+r.conversation+'/100 · risiko '+r.risk+'/100 · juridisk handling '+r.legality+'/100</p><p>'+r.xp+' XP · '+r.reward+' kr.</p>':
        '<strong>'+ (i+1)+'. '+c.title+'</strong><p>Ikke gennemført</p>';
      box.append(d);
    });
  }

  function renderShop(){
    const box=$('shopList');
    box.replaceChildren();
    goods.forEach(([name,cost],i)=>{
      const owned=state.owned.includes(i);
      const b=button(name+' · '+cost.toLocaleString('da-DK')+' kr.'+(owned?' ✓ Købt':''),()=>{
        if(state.cash>=cost&&!owned){state.cash-=cost;state.owned.push(i);save();stats();renderShop();}
      },box);
      b.disabled=owned||state.cash<cost;
    });
  }

  function topic(i){
    bookTopic=i;
    const t=topics[i];
    $('bookTitle').textContent=t.title;
    $('bookText').textContent=t.text;
    $('bookExample').textContent='Eksempel: '+t.example;
    $('bookRef').textContent=t.ref+' · '+t.version;
    $('bookLink').href=t.url;
    $('lawQuiz').replaceChildren();
    const h=document.createElement('strong');
    h.textContent='Træningsquiz';
    const p=document.createElement('p');
    p.textContent=t.quiz;
    const reveal=button('Vis elevsvar',()=>{
      p.textContent=t.quiz+'\\n\\nForventet refleksion: '+t.answer;
    },$('lawQuiz'));
    reveal.className='gold';
    $('lawQuiz').append(h,p,reveal);
  }

  function openBook(){
    lastTrigger=document.activeElement;
    topic(cases[active]?.topic||0);
    $('flipOverlay').classList.remove('hide');
    $('flipOverlay').setAttribute('aria-hidden','false');
    setTimeout(()=>{
      $('flipOverlay').classList.add('hide');
      $('flipOverlay').setAttribute('aria-hidden','true');
      $('bookOverlay').classList.remove('hide');
      $('closeBook').focus();
    },window.matchMedia('(prefers-reduced-motion: reduce)').matches?0:900);
  }

  function closeBook(){
    $('bookOverlay').classList.add('hide');
    if(lastTrigger)lastTrigger.focus();
  }

  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>tab(b.dataset.tab));
  $('book').onclick=openBook;
  $('booknav').onclick=openBook;
  $('closeBook').onclick=closeBook;
  $('bookOverlay').onkeydown=e=>{if(e.key==='Escape')closeBook();};
  topics.forEach((t,i)=>{
    button(t.title,()=>topic(i),$('bookTopics'));
  });
  $('lawSearch').oninput=()=>{
    const term=$('lawSearch').value.toLowerCase().trim();
    const matches=topics.map((t,i)=>({t,i})).filter(({t})=>Object.values(t).join(' ').toLowerCase().includes(term));
    $('bookTopics').replaceChildren();
    if(!term){topics.forEach((t,i)=>button(t.title,()=>topic(i),$('bookTopics')));}
    else matches.forEach(({t,i})=>button(t.title,()=>topic(i),$('bookTopics')));
  };
  $('policy').value=state.policy||'';
  $('savePolicy').onclick=()=>{
    state.policy=$('policy').value;
    alert(save()?'Gemt lokalt. Ikke godkendt eller delt.':'Kunne ikke gemme lokalt i denne browser.');
  };
  $('book').style.backgroundImage='url('+PHOTOS[2]+')';
  $('note').oninput=renderChoices;
  $('finish').onclick=()=>tab('results');
  $('reset').onclick=()=>{
    if(confirm('Slet alle resultater og kontorkøb?')){state=fresh();save();stats();renderResults();renderList();}
  };
  $('saveStatus').textContent=loadFailed?
    'Browserens lokale lager er utilgængeligt; fremskridt kan ikke gemmes.':
    savedProgress?'Fremskridt indlæst fra denne browser.':'Fremskridt gemmes lokalt i denne browser.';
  stats();
  tab('missions');
}

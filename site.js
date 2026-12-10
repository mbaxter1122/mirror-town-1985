const stops=[
{title:'Grocery store',question:'Both shoppers need food for dinner. How can prices and the food on the shelf shape what each one takes home?',objects:[
["Price signs","Look at the sale tag on the cereal. This store’s manager can lower the price to bring in shoppers. A parent who buys two boxes on sale might have enough money left for milk.","Look at the price card beside the food. In this state store, the government sets the price. A shopper can bring the right number of rubles for butter. If the last pack sells before her turn, she must try another day or another shop.",[18,42,93,30]],
["Food shelves","Several companies make the cereal boxes on this shelf. The grocer buys boxes from suppliers and sells them to shoppers. If one brand stays on the shelf for weeks, the grocer can use that space for a brand customers ask for.","Look behind the clerk at the rows of jars and tins. This shop gets food through a state supply system. If the truck brings canned peas but no fresh carrots, a shopper planning soup may have to change the recipe.",[10,31,64,32]],
["Shopping counter","Look at the cart by the checkout. A shopper chooses food from the shelves and pays the cashier in dollars. If the total is too high, the shopper can put a box back or trade it for a cheaper brand.","Look for the scale on the counter. A shopper asks for a piece of cheese. The clerk weighs it to work out the cost in rubles. On a busy day, the shopper also has to decide how long to wait in line.",[35,79,70,61]]]},
{title:'Apartment office',question:'Two families need a larger home. What might help each family move, and what might make it wait?',objects:[
["Notice board","The newspaper ads list homes that owners want to rent. A family can compare the rent, the number of rooms, and the distance to work. An empty apartment close to work is only a choice if the family can afford it.","This board shows a waiting list for state housing. A family that needs more room can apply through a housing office or a workplace. Getting on the list is one step. A suitable apartment still has to open up.",[24,32,73,32]],
["Paperwork","The paper on the desk is a lease, an agreement between the renter and the owner. It says how much rent is due each month. The family may also need a deposit, money paid ahead of time to cover possible damage.","The open record helps the clerk check a family’s housing needs. How many people live together? How much space do they share? These facts can affect who qualifies for a larger home. The clerk records the request while the family waits.",[31,85,70,83]],
["Keys","Imagine the keys on this desk fit a two-bedroom apartment. The owner agrees to rent it to the family. Once they sign the lease and make the first payments, they can take the keys and plan their move.","Here the keys go to a family after an apartment has been assigned to them. Rent in state housing is usually low, which helps the family budget. Until a suitable home is assigned, the family may keep sharing a crowded room.",[10,90,90,90]]]},
{title:'Bicycle works',question:'Riders want a different kind of bike. What evidence shows who could change what each factory builds?',objects:[
["Work orders","The order sheet tells the factory what a bike shop wants to buy. Suppose the shop asks for twenty bikes with baskets. The company can switch some workers to that model if it expects the sale to cover its costs.","The wall chart shows the work plan. A target is the number of bikes the state expects this factory to build. Managers use that number to plan shifts and request parts. A request for a new model may mean changing the plan.",[12,84,75,36]],
["Bicycle frames","The frame is the metal body that holds a bike together. Making it uses steel and paid work time. If stores order fewer bikes, managers may build fewer frames because a bike sitting in storage brings in no money.","These frames are being made for bikes in the factory plan. A worker can have a target and all the right tools, yet still need steel from another plant. If that shipment is late, the whole line can fall behind.",[11,37,58,57]],
["Tool bench","Find the wrench on the bench. A mechanic uses it to tighten a wheel, then spins the wheel to check the fit. If a shop gets bikes with loose wheels, it may ask for repairs or buy its next bikes from another company.","Find the tools beside the bike parts. A worker here also checks that each wheel is safe and turns freely. A bike that needs repairs takes time away from the next one. Both factories depend on the skill of the people at the bench.",[37,90,80,90]]]},
{title:'Lunch counter',question:'It is lunchtime in 1985. How does the way each place is run affect what a worker can order?',objects:[
["Menus","The menu shows what the diner sells and what each meal costs in dollars. The owner can test a new lunch special. If customers keep ordering it and its price covers the cost of making it, the owner has a reason to keep it.","This canteen is a dining hall where workers can buy a prepared meal. Its menu board lists today’s dishes and prices in rubles. Cooks use the food delivered to the kitchen. When one pot is empty, a customer may have to pick another dish.",[41,27,87,32]],
["Serving counter","At the diner, a server takes an order and passes it to the cook. A customer can ask how they want their eggs cooked. The owner uses money from meals to pay for food, workers, and the space. Empty seats mean fewer sales.","At the canteen counter, cooks have already prepared large batches of food. A worker takes a tray and picks from the dishes ready to serve. Many people can get lunch during a short break, though there is less room for a special order.",[35,56,64,57]],
["Lunch tables","Look at the workers eating together. One might buy a full meal while a friend orders only coffee to save money. Their choices depend on the menu, the money in their pockets, and how soon they need to get back to work.","Workers here also use lunch to rest and talk. A low-priced canteen meal can leave more of a paycheck for other needs. A worker with a short break still has to think about the line and which dishes are left.",[16,65,87,88]]]}];
const objectQuestions = [
  [
    "Who can lower the price of cereal in the U.S. store? Who sets prices in the Soviet state store?",
    "The Soviet shopper wants carrots, but only peas arrive. Why might the U.S. grocer and the Soviet clerk stock different foods?",
    "Imagine you have just enough money for dinner. What could slow you down at the Soviet counter? What might you change at the U.S. checkout?"
  ],
  [
    "A family needs a bigger home. What would it look for in a U.S. newspaper ad? What would it look for on the Soviet notice board?",
    "Why would a U.S. renter check the deposit on a lease, while a Soviet housing clerk asks how many people share a room?",
    "What has to happen before a family gets the keys in each office?"
  ],
  [
    "A shop asks for twenty bikes with baskets. Which paper would help each factory manager decide what to build?",
    "One factory has unsold bikes. The other is waiting for steel. How could each problem slow the building of frames?",
    "Why would a worker in either factory check a wheel before sending out the bike?"
  ],
  [
    "A sandwich sells out at the diner and a soup runs out at the canteen. Who or what helps decide tomorrow’s menu in each place?",
    "You have a short lunch break. Which counter would you choose for speed? What detail supports your choice?",
    "Look at the people eating together. Name one thing workers in both countries have in common and one way their lunch choices can differ."
  ]
];
let answers = objectQuestions.map(row => row.map(() => ''));
const app=document.querySelector('#app'),key='mirror-town-1985-v1',country=['United States','Soviet Union'];let seen=[0,0,0,0],notes=['','','',''],available=true;
try{const s=JSON.parse(localStorage.getItem(key));if(s?.seen?.length===4&&s.seen.every(Number.isInteger)&&s?.notes?.length===4&&s.notes.every(n=>typeof n==='string'))({seen,notes}=s);if(Array.isArray(s?.answers)&&s.answers.length===4&&s.answers.every(row=>Array.isArray(row)&&row.length===3&&row.every(x=>typeof x==='string')))answers=s.answers}catch{}
function persist(){try{localStorage.setItem(key,JSON.stringify({seen,notes,answers}));available=true}catch{available=false}counter()}
function complete(i){return seen[i]===7&&answers[i].every(x=>x.trim())&&notes[i].trim().length>0}function counter(){document.querySelector('#counter').textContent=stops.filter((_,i)=>complete(i)).length+'/4'}
function bg(i){return 'background-position:'+(i%2*100)+'% '+(Math.floor(i/2)*100)+'%'}const legends='<div class="legends"><span>USA · Capitalism</span><span>USSR · Communism</span></div>';
function town(){app.innerHTML='<div class="eyebrow">USA / USSR &nbsp; · &nbsp; 1985</div><h1>Mirror Town</h1><p>Enter a building. Click each object, compare the two clues, and answer its question in your notebook or on your worksheet.</p><div class="town">'+stops.map((s,i)=>'<a class="building" href="#stop-'+i+'"><div class="art" style="'+bg(i)+'"></div>'+legends+'<div class="place">'+s.title+'<span>'+(complete(i)?'✓ Complete':'Enter building')+'</span></div></a>').join('')+'</div><details><summary>About this street and its sources</summary><p>This imaginary street brings two urban settings from 1985 together. Each left half shows a U.S. private business or rental. Each right half shows a Soviet state workplace, store, or housing office. Both countries also had other arrangements. Soviet signs appear in English for this tour. The pictures and paperwork are illustrations.</p><a href="https://kommunalka.colgate.edu/cfm/bilingual_view.cfm?ClipID=375&Format=Essay&Language=English&TourID=900">Colgate University · Housing waiting lists</a> · <a href="https://documents1.worldbank.org/curated/en/379991468134386346/pdf/777730v30Box370f0the0soviet0economy.pdf">A Study of the Soviet Economy · Retail trade</a></details>'}
function room(i){const s=stops[i];app.innerHTML='<a class="back" href="#town">Town street</a><div class="eyebrow">Inside Mirror Town · 1985</div><h1>'+s.title+'</h1><p>Pick each of the three objects, compare both clues, and answer its question. Finish with the building comparison.</p><div class="layout"><div class="scene">'+legends+'<div class="art inside" style="'+bg(i)+'">'+s.objects.map((o,j)=>[0,1].map(t=>'<button class="num" data-j="'+j+'" aria-pressed="false" aria-label="'+country[t]+', '+o[0]+'" style="left:'+o[3][2*t]+'%;top:'+o[3][2*t+1]+'%">'+(j+1)+'</button>').join('')).join('')+'</div></div><section class="clues"><h2>Examine the room</h2><div class="actions">'+s.objects.map((o,j)=>'<button class="choice" aria-pressed="false" data-j="'+j+'">'+(j+1)+'. '+o[0]+'</button>').join('')+'</div><div id="clue" aria-live="polite"><p>Pick an object to find out what it tells you about life here.</p></div></section></div><section class="paper"><h2>Building comparison</h2><label for="writing">'+s.question+'</label><small>Use a detail from each side. You can start with “In the U.S.…” and “In the USSR…”</small><textarea id="writing"></textarea><small id="status"></small></section><div class="actions"><a href="#town" class="button">Return to the street</a><a href="#book" class="button">Read my notebook</a></div>';
const a=document.querySelector('textarea');a.value=notes[i];function status(){document.querySelector('#status').textContent=s.objects.filter((_,j)=>seen[i]&(1<<j)).length+'/3 objects examined. '+answers[i].filter(x=>x.trim()).length+'/3 questions answered. '+(available?'Writing saves in this browser.':'Storage is unavailable. Print your notebook before leaving.')}
a.oninput=()=>{notes[i]=a.value;persist();status()};app.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{stopReading();const j=Number(b.dataset.j),o=s.objects[j];seen[i]|=1<<j;persist();app.querySelectorAll('[data-j]').forEach(k=>k.setAttribute('aria-pressed',String(+k.dataset.j===j)));document.querySelector('#clue').innerHTML='<h2>'+o[0]+'</h2>'+country.map((n,t)=>'<div class="evidence '+(t?'sov':'')+'"><b>'+n+'</b><p>'+o[t+1]+'</p></div>').join('');addClueAudio();showObjectQuestion(i,j,status);markTerms(document.querySelector('#clue'));if(autoRead)readAloud([[country[0]+'. '+o[1],'us'],[country[1]+'. '+o[2],'sov']]);status()});status()}
function showObjectQuestion(i, j, refresh) {
  const area = document.createElement('div');
  area.className = 'paper';
  area.innerHTML = '<label for="object-answer"></label><textarea id="object-answer" rows="2" placeholder="Write one sentence using a clue."></textarea>';
  document.querySelector('#clue').append(area);
  const label = area.querySelector('label');
  label.textContent = objectQuestions[i][j];
  const input = area.querySelector('textarea');
  input.value = answers[i][j];
  input.oninput = () => { answers[i][j] = input.value; persist(); refresh(); };
  beside(label, 'the object question');
  beside(input, 'my object answer', () => input.value.trim() || 'Your answer space is empty.');
}
function book() {
  app.innerHTML = '<a href="#town" class="back">Town street</a><h1>My field notebook</h1><p>' +
    stops.filter((_, i) => complete(i)).length + ' of 4 buildings complete. Review your answers and check that each comparison uses evidence from both sides.</p>';
  stops.forEach((stop, i) => {
    const entry = document.createElement('section');
    entry.className = 'paper entry';
    entry.innerHTML = '<h2>' + stop.title + '</h2>';
    const rows = stop.objects.map((obj, j) => [obj[0], objectQuestions[i][j], answers[i][j]]);
    rows.push(['Building comparison', stop.question, notes[i]]);
    for (const [title, question, answer] of rows) {
      const part = document.createElement('div');
      part.innerHTML = '<h3></h3><b></b><p></p>';
      part.querySelector('h3').textContent = title;
      part.querySelector('b').textContent = question;
      part.querySelector('p').textContent = answer || 'No response yet.';
      entry.append(part);
      beside(part.querySelector('b'), title + ' question');
      beside(part.querySelector('p'), title + ' response');
    }
    const edit = document.createElement('a');
    edit.className = 'button'; edit.href = '#stop-' + i; edit.textContent = 'Edit answers at this stop';
    entry.append(edit); app.append(entry);
  });
  app.insertAdjacentHTML('beforeend','<div class="actions"><button class="action" onclick="print()">Print or save as PDF</button></div>');
}
// Keep speech local to the student's device and stop it when the scene changes.
const synth = window.speechSynthesis;
let readingSession = 0;
let currentSpeech;
let currentRecording;
const GUIDE_CATALOG = ["Who can lower the price of cereal in the U.S. store? Who sets prices in the Soviet state store?","The Soviet shopper wants carrots, but only peas arrive. Why might the U.S. grocer and the Soviet clerk stock different foods?","Imagine you have just enough money for dinner. What could slow you down at the Soviet counter? What might you change at the U.S. checkout?","A family needs a bigger home. What would it look for in a U.S. newspaper ad? What would it look for on the Soviet notice board?","Why would a U.S. renter check the deposit on a lease, while a Soviet housing clerk asks how many people share a room?","What has to happen before a family gets the keys in each office?","A shop asks for twenty bikes with baskets. Which paper would help each factory manager decide what to build?","One factory has unsold bikes. The other is waiting for steel. How could each problem slow the building of frames?","Why would a worker in either factory check a wheel before sending out the bike?","A sandwich sells out at the diner and a soup runs out at the canteen. Who or what helps decide tomorrow’s menu in each place?","You have a short lunch break. Which counter would you choose for speed? What detail supports your choice?","Look at the people eating together. Name one thing workers in both countries have in common and one way their lunch choices can differ.","Both shoppers need food for dinner. How can prices and the food on the shelf shape what each one takes home?","Grocery store","Price signs","Food shelves","Shopping counter","Two families need a larger home. What might help each family move, and what might make it wait?","Apartment office","Notice board","Paperwork","Keys","Riders want a different kind of bike. What evidence shows who could change what each factory builds?","Bicycle works","Work orders","Bicycle frames","Tool bench","It is lunchtime in 1985. How does the way each place is run affect what a worker can order?","Lunch counter","Menus","Serving counter","Lunch tables","Mirror Town","USA / USSR · 1985","Inside Mirror Town · 1985","Examine the room","Building comparison","My field notebook","USA · Capitalism","USSR · Communism","United States","Soviet Union","No response yet.","Your answer space is empty.","Your writing space is empty.","Read both clues when I pick an object","About this street and its sources","Colgate University · Housing waiting lists","A Study of the Soviet Economy · Retail trade","Enter building","Complete","Writing saves in this browser.","Storage is unavailable. Print your notebook before leaving.","0 of 3 objects examined.","1 of 3 objects examined.","2 of 3 objects examined.","3 of 3 objects examined.","0 of 3 questions answered.","1 of 3 questions answered.","2 of 3 questions answered.","3 of 3 questions answered.","0 of 4 buildings complete.","1 of 4 buildings complete.","2 of 4 buildings complete.","3 of 4 buildings complete.","4 of 4 buildings complete.","Review your answers and check that each comparison uses evidence from both sides.","Enter a building. Click each object, compare the two clues, and answer its question in your notebook or on your worksheet.","This imaginary street brings two urban settings from 1985 together. Each left half shows a U.S. private business or rental. Each right half shows a Soviet state workplace, store, or housing office. Both countries also had other arrangements. Soviet signs appear in English for this tour. The pictures and paperwork are illustrations.","Pick each of the three objects, compare both clues, and answer its question. Finish with the building comparison.","Pick an object to find out what it tells you about life here.","Use a detail from each side. You can start with “In the U.S.…” and “In the USSR…”"];
const recordings = new Map();
const guideRecordings = new Map(GUIDE_CATALOG.map((line, i) => [line, "audio/guide/g" + i + ".wav"]));
stops.forEach((stop, i) => stop.objects.forEach((item, j) => {
  ['us','sov'].forEach((side, t) => {
    const path = 'audio/' + i + '-' + j + '-' + side + '.wav';
    recordings.set(item[t+1], path);
    recordings.set(country[t] + '. ' + item[t+1], path);
  });
}));
let autoRead = false;
let activeControl;
function clearAudioControl() {
  if (activeControl) activeControl.setAttribute('aria-pressed','false');
  activeControl = null;
}
if (synth) synth.getVoices();

function stopReading() {
  clearAudioControl();
  readingSession++;
  if (currentRecording) {
    currentRecording.onended = null;
    currentRecording.onerror = null;
    currentRecording.pause();
    currentRecording = null;
  }
  if (synth) synth.cancel();
  currentSpeech = null;
  const status = document.querySelector('#reader-status');
  if (status) status.textContent = '';
}

function narrator(side) {
  const voices = synth.getVoices().filter(v => /^en/i.test(v.lang));
  if (side !== 'sov') {
    const american = voices.filter(v => /^en[-_]US/i.test(v.lang));
    return american.find(v => /guy|andrew|david|aaron|alex|tom\\b|reed|nathan/i.test(v.name)) || american.find(v => /natural|enhanced|premium|google/i.test(v.name)) || american[0] || voices.find(v => v.default);
  }
  const natural = voices.filter(v => /natural|neural|enhanced|premium|google/i.test(v.name));
  const preferred = natural.length ? natural : voices;
  if (side === 'sov') {
    const accented = voices.find(v => /russian/i.test(v.name));
    if (accented) return accented;
  }
  const locale = side === 'sov' ? /^en[-_]GB/i : /^en[-_]US/i;
  return preferred.find(v => locale.test(v.lang)) || preferred.find(v => v.default) || preferred[0];
}

function readAloud(parts) {
  stopReading();
  const status = document.querySelector('#reader-status');
  const chunks = parts.map(([text, side]) => [text.trim(), side]).filter(([text]) => text);
  const session = readingSession;
  function speakNext() {
    if (session !== readingSession) return;
    if (!chunks.length) { clearAudioControl(); status.textContent = 'Finished reading.'; return; }
    const [line, side] = chunks.shift();
    const path = side === 'guide' ? guideRecordings.get(line) : recordings.get(line);
    if (path) {
      const audio = new Audio(path);
      currentRecording = audio;
      audio.onended = () => {
        if (session !== readingSession) return;
        currentRecording = null;
        speakNext();
      };
      audio.onerror = () => {
        if (session !== readingSession || currentRecording !== audio) return;
        currentRecording = null;
        speakGuide(line, side);
      };
      audio.play().catch(() => { if (audio.onerror) audio.onerror(); });
      return;
    }
    speakGuide(line, side);
  }
  function speakGuide(line, side) {
    if (!synth || !window.SpeechSynthesisUtterance) {
      clearAudioControl();
      status.textContent = 'Speech is unavailable in this browser.';
      return;
    }
    const u = new SpeechSynthesisUtterance(line.replace(/U\\.S\\./g, 'United States'));
    const voice = narrator(side);
    if (voice) u.voice = voice;
    u.lang = voice?.lang || 'en-US';
    u.rate = 0.96;
    u.pitch = 1;
    u.onend = speakNext;
    u.onerror = () => { if (session === readingSession) { clearAudioControl(); status.textContent = 'Audio could not play. Check your device’s speech settings and try again.'; } };
    currentSpeech = u;
    synth.speak(u);
  }
  status.textContent = 'Reading aloud…';
  speakNext();
}

function audioButton(label, action) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'choice audio-control';
  const stop = label === 'Stop audio';
  b.title = label;
  b.setAttribute('aria-label', label);
  if (!stop) b.setAttribute('aria-pressed', 'false');
  b.className += ' record-control';
  b.innerHTML = '<svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g class="vinyl"><circle cx="24" cy="24" r="22" fill="#171e29" stroke="#071019"/><g fill="none" stroke="#505969" stroke-width=".8"><circle cx="24" cy="24" r="19"/><circle cx="24" cy="24" r="16"/><circle cx="24" cy="24" r="13"/></g><path d="M7 15a19 19 0 0 1 9-8m18 34a19 19 0 0 0 7-8" fill="none" stroke="#a7b1bd" stroke-width="2"/><circle cx="24" cy="24" r="9" fill="#efad50"/><path d="M16 22h16" stroke="#cf603c" stroke-width="3"/></g><path class="play-glyph" d="M22 20v8l6-4z" fill="#26333c"/><path class="stop-glyph" d="M21 21h6v6h-6z" fill="#26333c"/></svg>';
  if (stop) b.classList.add('stop-control');
  b.onclick = () => {
    if (stop || activeControl === b) { stopReading(); return; }
    action();
    if (document.querySelector('#reader-status')?.textContent === 'Reading aloud…') {
      activeControl = b;
      b.setAttribute('aria-pressed','true');
    }
  };
  return b;
}

function beside(section, description, getText = () => section.textContent, side = 'guide') {
  const row = document.createElement('div');
  row.className = 'section-reading';
  const button = audioButton('▶ Listen', () => readAloud(getText().trim().split(/(?<=buildings complete\\.) /).map(text => [text, side])));
  button.title = 'Listen to ' + description;
  button.setAttribute('aria-label', button.title);
  section.before(row);
  row.append(section, button);
}

function addClueAudio() {
  app.querySelectorAll('.evidence').forEach((el, i) => {
    const line = el.querySelector('p').textContent;
    beside(el.querySelector('b'), 'the ' + country[i] + ' clue', () => line, i ? 'sov' : 'us');
  });
}

function screenText() {
  const parts = [];
  for (const el of app.querySelectorAll('h1,h2,h3,.eyebrow,.place,.legends span,.choice:not(.audio-control),p,label,small,textarea,summary,details a,.entry b,.evidence b')) {
    if (el.id === 'reader-status' || !el.getClientRects().length) continue;
    const line = (el.matches('textarea') ? el.value : el.textContent).trim().replace(/\\s+/g,' ');
    if (!line) continue;
    const add = text => parts.push([text, 'guide']);
    if (el.matches('.place')) {
      add(el.firstChild.textContent);
      add(el.querySelector('span').textContent.replace('✓ ', ''));
    } else if (el.id === 'status') {
      line.split(/(?<=\\.) /).forEach(text => add(text.replace('/3', ' of 3')));
    } else if (/^\\d of 4 buildings complete\\./.test(line)) {
      line.split(/(?<=\\.) /).forEach(add);
    } else if (el.matches('.choice')) {
      add(line.replace(/^\\d+\\. /, ''));
    } else {
      parts.push([line, el.closest('.sov') && el.matches('p') ? 'sov' : el.closest('.evidence') && el.matches('p') ? 'us' : 'guide']);
    }
  }
  return parts;
}

function addReadingTools() {
  const bar = document.createElement('div');
  bar.className = 'actions';
  const status = document.createElement('small');
  status.id = 'reader-status';
  status.setAttribute('role','status');
  bar.append(audioButton('Listen to this page', () => readAloud(screenText())), audioButton('Stop audio', stopReading), status);
  app.querySelector('h1').after(bar);
  app.querySelectorAll(':scope > p, #clue > p, details > p').forEach(p => beside(p, 'this section'));
  const field = app.querySelector('textarea');
  if (field) {
    const toggle = document.createElement('label');
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = autoRead;
    checkbox.onchange = () => { autoRead = checkbox.checked; if (!autoRead) stopReading(); };
    toggle.append(checkbox, ' Read both clues when I pick an object');
    bar.append(toggle);
    const label = app.querySelector('label[for="writing"]');
    beside(label, 'the question');
    beside(app.querySelector('.paper small'), 'the writing directions');
    beside(field, 'my writing', () => field.value.trim() || 'Your writing space is empty.');
  }
}
const termCards = [
 [
  "compare|comparison",
  2,
  0,
  "Look at two things to see how they are alike and different.",
  "look for similarities and differences",
  "A shopper studies two cereal boxes side by side."
 ],
 [
  "evidence",
  2,
  1,
  "A fact or clue that helps show why an idea makes sense.",
  "proof",
  "A mechanic points out a crack that shows why the wheel needs fixing."
 ],
 [
  "affect",
  2,
  2,
  "To change what happens to someone or something.",
  "influence",
  "Water from a leak changes what happens to the cereal below."
 ],
 [
  "request",
  2,
  3,
  "To ask for something. A request is the thing someone asks for.",
  "ask for; an appeal",
  "A worker asks the clerk for a bike part."
 ],
 [
  "suitable",
  2,
  6,
  "Right for a person’s needs or for a certain job.",
  "a good fit",
  "A child tests a bike that fits."
 ],
 [
  "assigned",
  2,
  7,
  "Chosen for a certain person or purpose.",
  "set aside for",
  "A clerk gives a family the key to the home chosen for them."
 ],
 [
  "target",
  2,
  8,
  "A result that someone plans to reach.",
  "goal",
  "A planner shows how many bikes a factory aims to finish."
 ],
 [
  "depend",
  2,
  9,
  "To need someone or something in order to do something else.",
  "rely",
  "A bike builder needs another worker to bring wheels."
 ],
 [
  "detail",
  2,
  10,
  "One small, specific piece of information about something.",
  "particular fact",
  "A magnifying glass shows one small part of a wheel."
 ],
 [
  "differ",
  2,
  11,
  "To be unlike something else in one or more ways.",
  "vary",
  "Two lunch trays hold different meals."
 ],
 [
  "agreement",
  2,
  12,
  "A plan or promise that people accept together.",
  "deal",
  "Two people shake hands after agreeing on rental terms."
 ],
 [
  "supports",
  2,
  14,
  "Gives a reason to believe an idea or choice makes sense.",
  "backs up",
  "A student uses a price tag to back up a shopping choice."
 ],
 [
  "capitalism",
  3,
  0,
  "An economic system where people or companies can own businesses and sell goods to earn a profit.",
  "private enterprise",
  "A private shop owner chooses what fruit to buy and what price to charge."
 ],
 [
  "communism",
  3,
  1,
  "An economic system based on shared ownership of the places and tools used to make goods. In the Soviet example, the state ran most factories and planned what they made.",
  "common ownership of production",
  "Workers and planners study a production plan for a state-owned bike factory."
 ],
 [
  "rubles",
  3,
  2,
  "The money used in the Soviet Union. Shoppers used rubles to pay for things.",
  "Soviet currency",
  "A shopper pays for bread with Soviet money."
 ],
 [
  "state store",
  3,
  3,
  "A shop that the government owns and runs.",
  "government-run shop",
  "A clerk places official price cards beside food in a Soviet store."
 ],
 [
  "lease",
  3,
  4,
  "An agreement that lets someone use a home for a set time in return for rent.",
  "rental agreement",
  "A tenant and an owner sign papers beside apartment keys."
 ],
 [
  "deposit",
  3,
  5,
  "Money a renter gives the owner before moving in. The owner can use it to pay for damage or return it later.",
  "security payment",
  "A renter pays money up front and receives a receipt."
 ],
 [
  "state housing",
  3,
  6,
  "Homes owned by the government. In this lesson, a housing office helps decide which family gets an apartment.",
  "government-owned homes",
  "A clerk shows a family the apartment assigned to them."
 ],
 [
  "work orders|order sheet",
  3,
  7,
  "Factory paperwork that tells workers what a customer wants made, and how many to make.",
  "production instructions",
  "Builders read a paper order for bicycles."
 ]
];
termCards.push(['examine|examined',2,1,'Look at something closely to learn more about it.','inspect','A mechanic looks closely at a bicycle wheel.']);
const termIndex = new Map();
termCards.forEach((card, i) => card[0].split('|').forEach(word => termIndex.set(word,i)));
const termPattern = new RegExp('\\b(' + [...termIndex.keys()].sort((a,b)=>b.length-a.length).join('|') + ')\\b','gi');
const termDialog = document.createElement('dialog');
termDialog.className='term-dialog';
termDialog.setAttribute('aria-labelledby','term-name');
termDialog.innerHTML='<div class="term-bar"><strong id="term-tier"></strong><button type="button" aria-label="Close word card">Close</button></div><h2 id="term-name"></h2><img alt=""><p id="term-meaning"></p><p><b>Synonym or phrase</b> <span id="term-synonym"></span></p>';
document.body.append(termDialog);
let termSource;
termDialog.querySelector('button').onclick=()=>termDialog.close();
termDialog.addEventListener('close',()=>{stopReading();if(termSource?.isConnected)termSource.focus({preventScroll:true});});
termDialog.addEventListener('click',e=>{if(e.target===termDialog){const b=termDialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)termDialog.close();}});
function openTerm(trigger) {
  const word=trigger.textContent.toLowerCase();
  const [forms,tier,art,meaning,synonym,alt]=termCards[termIndex.get(word)];
  stopReading();
  termSource=trigger;
  termDialog.querySelector('#term-name').textContent=word;
  termDialog.querySelector('#term-tier').textContent=tier===2?'Tier 2 · Academic word':'Tier 3 · History and economics';
  termDialog.querySelector('#term-meaning').textContent=word==='comparison'?'A look at how two things are alike and different.':meaning;
  termDialog.querySelector('#term-synonym').textContent=word==='comparison'?'side-by-side look':synonym;
  const img=termDialog.querySelector('img');img.src='word-art/t'+tier+'-'+art+'.jpg';img.alt=alt;
  const listen = audioButton('Listen to the word card', () => readAloud([[word + '. '+termDialog.querySelector('#term-meaning').textContent + ' A similar word or phrase is ' + termDialog.querySelector('#term-synonym').textContent, 'guide']]));
  termDialog.querySelector('.term-audio')?.remove();listen.classList.add('term-audio');termDialog.append(listen);
  termDialog.showModal();
}
function markTerms(root) {
  for (const el of root.querySelectorAll('p,small,label[for],.entry b,h2,h3,.scene .legends span,.term-intro')) {
    if(el.closest('a,button,.entry .section-reading:has(p),#status,#reader-status'))continue;
    for(const node of [...el.childNodes]){
      if(node.nodeType!==Node.TEXT_NODE)continue;
      let from=0;const fragment=document.createDocumentFragment();
      for(const match of node.data.matchAll(termPattern)){
        fragment.append(node.data.slice(from,match.index));
        const button=document.createElement('button');
        button.type='button';button.className='term-word';button.setAttribute('aria-haspopup','dialog');
        button.textContent=match[0];button.onclick=e=>{e.preventDefault();openTerm(button);};
        fragment.append(button);from=match.index+match[0].length;
      }
      if(from){fragment.append(node.data.slice(from));node.replaceWith(fragment);}
    }
  }
}

function route(){if(termDialog.open)termDialog.close();stopReading();let m=location.hash.match(/^#stop-([0-3])$/);if(m)room(+m[1]);else if(location.hash==='#book')book();else town();addReadingTools();if(!m && location.hash!=='#book'){const hint=document.createElement('p');hint.className='term-intro';hint.textContent='Select an underlined word to explore its meaning, including capitalism and communism.';app.querySelector('.town').before(hint);}markTerms(app);counter();window.scrollTo(0,0);const h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}window.addEventListener('hashchange',route);route();

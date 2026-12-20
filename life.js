// Each round follows the same household need in both fictional towns.
const lifeRounds = [
  {time:'7 AM', title:'Find a home', room:1, question:'What helped you find a home in each town? What did you have to give up?',
   scenes:[
     ['Your family needs more room. You find two newspaper ads. The apartment near work costs more each month. A cheaper one is a long bus ride away.',
       ['Rent near work','You sign a lease. You can walk to work, but rent takes a bigger part of each paycheck.','Higher rent · short walk'],
       ['Rent near the bus','You sign the cheaper lease. You keep more of your pay, but you must leave early to catch the bus.','Lower rent · long ride']],
     ['Your family shares a small apartment. The state housing office offers you a bigger place far from work. You can take it or stay on the list for a closer one.',
       ['Take the bigger home','You accept the apartment. Your family has room to spread out. Tomorrow you will need two buses to get to work.','More space · two buses'],
       ['Wait for a closer home','You keep your short walk to work. Your family still shares one small room. The clerk cannot say when another home will open.','Short walk · shared room']]
   ]},
  {time:'9 AM',title:'Build a bicycle',room:2,question:'Who shaped your work at each factory? Use one detail from each shift.',
   scenes:[
     ['You build bikes. A shop offers to buy ten bikes with baskets. Your team can add baskets today or finish bikes for a shop that already ordered them.',
       ['Take the basket order','Your team fits the baskets and wins the sale. You call the first shop to explain why its bikes will arrive late.','New customer · late order'],
       ['Finish the first order','The first shop gets its bikes on time. The shop that wanted baskets buys from another factory.','On-time order · lost sale']],
     ['Your team needs to build twenty bikes for the state plan. Steel for new frames is late. You can work on wheels now or help find the missing steel.',
       ['Get the wheels ready','You line up finished wheels. When the frames arrive, the team can attach them fast. For now, no whole bike can leave.','Wheels ready · frames missing'],
       ['Track down the steel','You find the shipment at the depot. Frames can be built this afternoon, but fewer wheels are ready.','Steel found · wheels needed']]
   ]},
  {time:'NOON',title:'Take a lunch break',room:3,question:'How did money, time, or the food on hand shape your two lunches?',
   scenes:[
     ['At the diner, soup is ready now. A hot sandwich costs more and takes most of your break to cook. You want a good meal and time with a friend.',
       ['Order soup','You spend less and have time to talk. You tuck the extra money away for groceries after work.','Cash for groceries · quick meal'],
       ['Order the sandwich','You enjoy the hot sandwich you wanted. The bill leaves less for dinner, and your break is nearly over.','Favorite lunch · less cash']],
     ['At the workplace canteen, stew is ready now. Your friend likes the fish, but the cook is still making it. You have a short break.',
       ['Take the stew','You get a low-cost meal and sit with your friend. You finish in time to ask the grocery clerk about tonight’s food delivery.','Quick meal · delivery news'],
       ['Wait for the fish','The cook brings out the fish. You enjoy it, but you hurry back to work before you can check on the food delivery.','Favorite lunch · tight break']]
   ]},
  {time:'5 PM',title:'Bring dinner home',room:0,question:'Compare your two dinners. Which earlier choice changed what happened at the store?',
   scenes:[
     ['At the grocery store, two companies sell pasta. One brand is on sale. Your family likes the other brand best.',
       ['Buy the sale brand','You spend less on pasta and use the savings for tomatoes. You try a new recipe together.','Pasta and tomatoes'],
       ['Buy the family favorite','You bring home the pasta everyone asked for. You use what is in the cupboard to finish dinner.','Favorite pasta']],
     ['At the state store, the price of carrots is set, but the bin is empty. Peas are on the shelf. A clerk expects a truck, but cannot promise carrots.',
       ['Make soup with peas','You take the peas at the posted price. Dinner starts on time, with a different vegetable than you planned.','Pea soup · home early'],
       ['Wait for the delivery','Today the truck brings carrots. You get the food you wanted, but supper starts late.','Carrot soup · home late']]
   ]}
];
const lifeKey='mirror-town-life-v1';
let life={picks:[],notes:[]};
try {
  const saved=JSON.parse(localStorage.getItem(lifeKey));
  if(saved && Array.isArray(saved.picks) && saved.picks.length<=8 && saved.picks.every(n=>n===0||n===1)
    && Array.isArray(saved.notes) && saved.notes.length<=Math.floor(saved.picks.length/2) && saved.notes.every(n=>typeof n==='string')) life=saved;
} catch {}
let lifeStep=life.picks.length;
let lifeFeedback=false;
function saveLife(){
  try {localStorage.setItem(lifeKey,JSON.stringify(life));}
  catch {const msg=document.querySelector('#life-save');if(msg)msg.textContent='Saving is unavailable. Keep this tab open.';}
}
function lifeButton(parent,label,action){
  const b=document.createElement('button');b.className='choice';b.textContent=label;b.onclick=action;parent.append(b);return b;
}
function lifeView(){
  stopReading();
  const round=Math.floor(lifeStep/2),side=lifeStep%2;
  const compare=!lifeFeedback && lifeStep>0 && side===0 && life.notes.length<round;
  const done=lifeStep===8 && !compare;
  const i=compare?round-1:round,r=lifeRounds[i];
  app.innerHTML='<div class="eyebrow">Mirror Town · 1985</div><h1></h1><div class="actions" id="life-audio"></div><div id="life-play"></div><small role="status" id="life-save"></small>';
  const h=app.querySelector('h1'),play=document.querySelector('#life-play');
  h.textContent=done?'Your day in two towns':compare?'Compare your lives':r.title;
  function block(parent,tag,txt){const el=document.createElement(tag);el.textContent=txt;parent.append(el);return el;}
  function summary(parent,j,t){
    const scene=lifeRounds[j].scenes[t],choice=scene[1+life.picks[j*2+t]];
    block(parent,'h3',t?'Communist town':'Capitalist town');
    const outcome=block(parent,'p',choice[0]+'. '+choice[1]);
    if(t)outcome.className='sov';
  }
  if(done){
    block(play,'p','Your day is complete. Here is the story your choices made.');
    lifeRounds.forEach((rr,j)=>{
      const panel=document.createElement('section');panel.className='paper';play.append(panel);
      block(panel,'h2',rr.title);summary(panel,j,0);summary(panel,j,1);
      block(panel,'b','Your comparison');block(panel,'p',life.notes[j]||'Written on the worksheet.');
    });
    lifeButton(play,'Print my day',()=>window.print());
    lifeButton(play,'Play a new day',()=>{if(confirm('Start a new day and clear this game journal?')){life={picks:[],notes:[]};lifeStep=0;saveLife();lifeView();}});
  }else if(compare){
    const panel=document.createElement('section');panel.className='paper';play.append(panel);
    summary(panel,i,0);summary(panel,i,1);
    const label=block(panel,'label',r.question);label.htmlFor='life-note';
    const field=document.createElement('textarea');field.id='life-note';panel.append(field);
    const buttons=document.createElement('div');buttons.className='actions';panel.append(buttons);
    function advance(note){life.notes.push(note);saveLife();lifeView();}
    const save=lifeButton(buttons,'Save my comparison',()=>advance(field.value.trim()));save.disabled=true;
    field.oninput=()=>save.disabled=!field.value.trim();
    lifeButton(buttons,'I wrote on my worksheet',()=>advance(''));
  }else{
    const scene=r.scenes[side];
    const layout=document.createElement('div');layout.className='layout';play.append(layout);
    const image=document.createElement('div');image.className='art inside scene';image.style.backgroundSize='400% 200%';
    image.style.backgroundPosition=((r.room%2*2+side)*100/3)+'% '+Math.floor(r.room/2)*100+'%';
    image.style.aspectRatio='0.95';image.style.maxHeight='52vh';image.setAttribute('role','img');image.setAttribute('aria-label',(side?'Soviet':'American')+' '+stops[r.room].title);layout.append(image);
    const panel=document.createElement('section');panel.className='clues'+(side?' sov':'');layout.append(panel);
    block(panel,'div','Stop '+(i+1)+' of 4 · '+r.time).className='eyebrow';
    block(panel,'h2',side?'Communist town':'Capitalist town');
    if(i===1)block(panel,'p',['Your new home is near work.','You rode the bus from your new home.','You took two buses from your bigger apartment.','You walked from the home your family still shares.'][side*2+life.picks[side]]);
    if(i===3)block(panel,'p',['Your quick lunch left extra money for dinner.','Part of today’s food money went toward your sandwich.','At lunch you heard that the store expects a truck.','After your fish lunch, you had no time to check on the delivery.'][side*2+life.picks[4+side]]);
    if(lifeFeedback){
      const pick=scene[1+life.picks[lifeStep]];
      block(panel,'h3',pick[0]);block(panel,'p',pick[1]);
      lifeButton(panel,side?'Compare both towns':'Live this moment in the other town',()=>{lifeStep++;lifeFeedback=false;lifeView();});
    }else{
      block(panel,'p',scene[0]);const options=document.createElement('div');options.className='actions';panel.append(options);
      scene.slice(1).forEach((pick,n)=>lifeButton(options,pick[0],()=>{life.picks.push(n);lifeFeedback=true;saveLife();lifeView();}));
    }
  }
  const audio=document.querySelector('#life-audio');
  audio.append(audioButton('Listen to this scene',()=>readAloud([...app.querySelectorAll('h1,#life-play h2,#life-play h3,#life-play p,#life-play label,#life-play button.choice')].map(el=>[el.textContent,el.closest('.sov')?'sov':'guide']))),audioButton('Stop audio',stopReading));
  const status=document.createElement('small');status.id='reader-status';audio.append(status);
  markTerms(play);h.tabIndex=-1;h.focus({preventScroll:true});window.scrollTo(0,0);
}

function addLifeMode(){
  if(location.hash==='#life'){lifeView();return;}
  const town=app.querySelector('.town');
  if(!town)return;
  const panel=document.createElement('section');panel.className='paper';
  const title=document.createElement('h2');title.textContent='A day in two towns';
  const intro=document.createElement('p');intro.textContent='Find a home, work a shift, eat lunch, and bring dinner home. Live each moment twice and see where your choices take you.';
  const start=document.createElement('a');start.className='button';start.href='#life';start.textContent=life.picks.length?'Return to my day':'Play a day in 1985';
  panel.append(title,intro,start);town.before(panel);beside(intro,'the game introduction');markTerms(panel);
}
window.addEventListener('hashchange',addLifeMode);
addLifeMode();

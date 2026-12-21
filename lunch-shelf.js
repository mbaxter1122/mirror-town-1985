// Both the lunch errand and the order-rail job use the same serving shelf.
const lunchFoods=['Soup','Toast','Tea','Pie'];
const lunchPrices=[[3,2,1,4],[2,1,1,3]];
function lunchIcon(i){
  const c=document.createElement('canvas');c.width=48;c.height=36;c.setAttribute('aria-hidden','true');
  const ctx=c.getContext('2d');
  const poly=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fill()};
  const r=(x,y,w,h,col)=>{ctx.fillStyle=col;ctx.fillRect(x,y,w,h)};
  const dark='#3e343c',white='#fff0c9';
  r(6,31,36,2,'#634634');r(10,33,28,1,'#77573f');
  if(i===0){
    poly([[3,15],[44,15],[41,24],[34,30],[14,30],[7,25]],dark);
    poly([[6,18],[41,18],[37,24],[32,28],[15,28],[9,24]],'#5fa49d');
    r(4,14,39,5,white);r(7,14,33,3,'#db6437');r(13,14,4,2,'#ffbd48');r(30,14,3,2,'#51804b');r(9,19,25,2,'#b9e7c5');
    for(const x of [13,25,32]){r(x,7,2,4,white);r(x+2,3,2,4,white)}
  }else if(i===1){
    poly([[6,9],[10,6],[30,6],[35,10],[34,16],[32,17],[32,29],[8,29],[8,17],[5,15]],dark);
    poly([[8,10],[12,8],[29,8],[33,11],[32,15],[29,17],[29,27],[11,27],[11,15],[8,14]],'#d6954d');
    poly([[14,12],[18,9],[36,9],[41,13],[40,18],[37,20],[37,31],[15,31],[15,20],[12,17]],'#92512f');
    poly([[16,13],[19,11],[35,11],[39,14],[38,17],[35,19],[35,28],[18,28],[18,19],[15,17]],'#efbf74');
    r(22,17,8,5,'#ffd45a');r(22,16,7,2,'#fff1a2');r(20,24,2,1,'#bd8044');
  }else if(i===2){
    r(31,12,10,12,dark);r(33,15,5,6,'#d5b18c');r(6,28,32,3,'#b0c3bc');
    poly([[8,11],[34,11],[32,24],[27,28],[16,28],[11,24]],dark);
    poly([[10,13],[32,13],[30,23],[26,26],[17,26],[13,23]],'#fff0cb');r(10,11,22,3,'#a65334');r(13,16,3,6,'#ecbf8f');
    r(23,14,1,7,'#706d61');r(21,20,5,5,'#4d9d86');r(18,5,2,4,white);r(20,2,2,3,white);
  }else{
    poly([[4,22],[30,10],[43,15],[42,28],[17,32],[4,29]],dark);
    poly([[6,22],[30,12],[40,15],[17,24]],'#f5bc69');poly([[6,24],[17,26],[40,18],[40,24],[17,29],[6,27]],'#ac3f4c');
    poly([[6,27],[17,29],[41,24],[41,27],[17,31],[6,29]],'#df9a4d');
    [[14,21],[20,18],[26,15],[29,18],[23,20]].forEach(([x,y])=>r(x,y,4,2,'#bb7141'));
    r(25,9,7,4,white);r(27,7,4,2,white);r(29,6,3,3,'#bd4251');
  }
  return c;
}
function openLunchShelf(work){
  const d=day(),prices=lunchPrices[game.side];
  if(!work&&d.picks[2]){talk(2);return}
  if(work&&d.badges?.[2]){panel('Lunch counter','Order served',d.badges[2]);button('Back to the counter',closeBox);audio();return}
  const ticket=work?(d.lunchTicket??=Array.from({length:3},()=>Math.floor(Math.random()*4))):null;
  const items=work?(d.ticketBasket??=[]):(d.lunchBasket??=[]);
  panel(work?'Order rail':'Lunch counter',work?'Fill the lunch order':'Pick your lunch');
  box.classList.add('lunch-market');
  box.addEventListener('close',()=>box.classList.remove('lunch-market'),{once:true});
  const hint=element('p','Tap or drag food into the basket. Tap food in the basket to put it back.');
  box.append(hint);
  if(work){const rail=element('div',undefined,'meal-ticket');rail.append(element('b','Order ticket'));
    ticket.forEach(i=>{const tag=element('span',lunchFoods[i]);tag.prepend(lunchIcon(i));rail.append(tag)});box.append(rail)}
  const scene=element('div',undefined,'meal-scene'),shelf=element('div',undefined,'food-shelf'),bin=element('section',undefined,'meal-bin');
  scene.append(shelf,bin);box.append(scene);
  const total=element('strong'),tray=element('div',undefined,'tray'),inside=element('div',undefined,'tray-items');
  tray.append(inside);bin.append(element('b',work?'Serving basket':'Your basket'),tray,total);
  const status=element('p','', 'meal-status');status.setAttribute('role','status');box.append(status);
  const cost=()=>items.reduce((sum,i)=>sum+prices[i],0),limit=work?3:4;
  function render(){
    inside.replaceChildren();items.forEach((i,k)=>{const b=element('button');b.type='button';b.title='Return '+lunchFoods[i];b.setAttribute('aria-label',b.title);b.append(lunchIcon(i));b.onclick=()=>{items.splice(k,1);save();render();status.textContent=lunchFoods[i]+' returned.'};inside.append(b)});
    total.textContent=work?items.length+' of 3 packed':items.length+' of 4 items · $'+cost()+' total';
    submit.disabled=work?items.length!==3:!items.length||cost()>d.cash||d.time<5;
  }
  function pick(i,source){
    if(items.length>=limit){status.textContent='Basket full. Tap an item in the basket to return it.';return}
    items.push(i);save();render();chime(i);
    status.textContent=!work&&cost()>d.cash?'Over budget. Return an item before paying.':lunchFoods[i]+' added.';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const dest=inside.lastElementChild.getBoundingClientRect(),from=source.getBoundingClientRect(),icon=lunchIcon(i);
      icon.className='flying-meal';Object.assign(icon.style,{left:from.left+'px',top:from.top+'px',width:from.width+'px',height:from.height+'px'});box.append(icon);
      const anim=icon.animate([{transform:'translate(0,0)'},{transform:'translate('+(dest.left-from.left)+'px,'+(dest.top-from.top)+'px) scale(.55)'}],{duration:340,easing:'ease-in'});anim.onfinish=()=>icon.remove();
    }
  }
  lunchFoods.forEach((name,i)=>{
    const b=element('button',undefined,'shelf-food'),art=lunchIcon(i);b.type='button';b.draggable=true;b.append(art,element('span',work?name:name+' · $'+prices[i]));shelf.append(b);
    b.onclick=()=>pick(i,art);b.ondragstart=e=>{e.dataTransfer.setData('text/plain',String(i));e.dataTransfer.effectAllowed='copy'};
  });
  bin.ondragover=e=>e.preventDefault();bin.ondrop=e=>{e.preventDefault();const raw=e.dataTransfer.getData('text/plain');if(/^[0-3]$/.test(raw))pick(+raw,shelf.children[+raw].firstChild)};
  const submit=button(work?'Serve order':'Pay for lunch',()=>{
    if(work){
      if([...ticket].sort().join()!==[...items].sort().join()){status.textContent='Check the ticket. Return the extra food and pick the missing item.';return}
      box.classList.remove('lunch-market');
      panel('Order served','Lunch is ready!','Choose your reward for filling the basket.');
      function claim(money){d.badges??={};if(!d.badges[2]){d.badges[2]=money?'Earned a $2 tip':'Earned a 10-minute pass';if(money)d.cash+=2;else d.time+=10;delete d.ticketBasket;delete d.lunchTicket;save()}hud();closeBox()}
      button('Take the $2 tip',()=>claim(true));button('Take the time pass',()=>claim(false));audio();return;
    }
    if(d.picks[2]||!items.length||cost()>d.cash||d.time<5)return;
    const bill=cost();d.cash-=bill;d.time-=5;d.picks[2]={label:items.map(i=>lunchFoods[i]).join(', '),cost:bill,mins:5,result:'You picked your lunch from the serving shelf.'};delete d.lunchBasket;save();hud();box.classList.remove('lunch-market');talk(2);
  });
  if(!work){
    box.append(element('small','Wallet $'+d.cash+' · Checkout takes 5 minutes.'));
    if(d.time<5)status.textContent='You need 5 minutes to check out.';
    button('Skip lunch',()=>{d.picks[2]={label:'Passed',cost:0,mins:0,result:'You skipped lunch.'};delete d.lunchBasket;save();box.classList.remove('lunch-market');talk(2)});
  }
  if(work&&!d.picks[2])button('Shop for my lunch',()=>openLunchShelf(false));
  button('Back to the counter',closeBox);audio();render();
}

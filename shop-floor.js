// Two walkable aisles share an entrance, a stockroom and a register.
const foodNames=['Apples','Bread','Milk','Carrots','Potatoes','Cheese'];
const foodPrices=[[3,2,3,2,2,5],[2,1,2,1,1,4]];
const foodStock=[[3,4,3,3,4,2],[2,4,2,1,5,2]];
const frames=['Road','Cargo','BMX'], paints=['Gold','Cherry','Teal'], finishes=['#e5a24c','#fb766f','#70d6c2'];
const models=[{speed:164,bag:4,jump:109},{speed:124,bag:8,jump:99},{speed:143,bag:4,jump:136}];
const shelfX=[83,151,219,287];
let aisle=1, floorMsg='',floorUntil=0;
function inShop(){return room===0||room===1}
function shiftAisle(n){if(!inShop()||box.open)return;aisle=n;floorUntil=0;canvas.focus()}
function shelfIndex(){const col=shelfX.findIndex(a=>Math.abs(a-x)<25);return col<0?-1:aisle*4+col}
function prepFloor(){
 const d=day();d.cart??=Array(6).fill(0);d.sold??=Array(6).fill(0);d.design??={frame:0,paint:0,rack:false};
 aisle=1;floorUntil=0;
}
function bagSize(){const b=day().cycle;return b?models[b.frame].bag+(b.rack?2:0):4}
function basket(){return day().cart.reduce((sum,q,i)=>sum+q*foodPrices[game.side][i],0)}
function qty(){return day().cart.reduce((a,b)=>a+b,0)}
function sayFloor(msg){floorMsg=msg;floorUntil=tick+3;$('hint').textContent=msg}
function shopLabels(){
 return room===0?[...foodNames,'Stockroom','Register']:['Road bike','Cargo bike','BMX bike','Paint booth','Rear rack','Test stand','Work order','Register'];
}
function shiftInfo(){return game.side?'$3 and a loaf of bread':'$5'}
function jobTarget(){return room===0?[1,4]:[0,2]}
function shopHint(){
 if(floorUntil>tick)return floorMsg;
 if(x<41)return (room===0?'Walk to food. E adds it. Pay at the register.':'Rebuild a used bike. Walk to a frame and press E.')+' ↑ / ↓ changes aisles. E here exits.';
 const k=shelfIndex(),d=day(),job=d.shift;
 if(k===-1)return 'Walk to a display. Switch aisles with ↑ / ↓ or tap a display.';
 if(job?.room===room&&jobTarget()[job.step]===k)return 'Shift task • E to '+(room===0?'stock this shelf.':'fit a wheel on this bike.');
 if(k===6)return job?'Shift in progress • '+jobInstruction():'Work a shift • 8 minutes • Earn '+shiftInfo()+'. Press E.';
 if(k===7)return 'Register • E to check out or finish this stop.';
 if(room===0)return foodNames[k]+' • $'+foodPrices[game.side][k]+' each • E adds one. R puts one back.';
 if(k<3)return frames[k]+' • '+['fast on the street','carries eight items','jumps highest'][k]+' • E to select.';
 return ['E to try another paint color.','E to add or remove a rack (+2 items).','E to test your build.'][k-3];
}
function jobInstruction(){
 const job=day().shift;if(!job)return '';
 return (job.room===0?'Stock ':'Fit a wheel on ')+(job.room===0?foodNames:frames)[(job.room===0?[1,4]:[0,2])[job.step]]+(job.room===0?'':' bike')+'.';
}
function jobAction(k){
 const d=day(),j=d.shift;
 if(j?.room===room&&k===jobTarget()[j.step]){
   if(++j.step===2){
     d.cash+=game.side?3:5;if(game.side)d.loaves=(d.loaves||0)+1;
     (d.shifts??=[]).push(shops[room]);delete d.shift;sayFloor('Shift complete! Earned '+shiftInfo()+'.');
   }else sayFloor(jobInstruction());
   save();return true;
 }
 if(k!==6)return false;
 if(j)sayFloor(jobInstruction());
 else if(d.time<8)sayFloor('You need 8 minutes for a shift.');
 else{d.time-=8;d.shift={room,step:0};sayFloor('Shift started. '+jobInstruction());save()}
 return true;
}
function priceBike(){const b=day().design;return (game.side?[7,8,9]:[10,9,11])[b.frame]+(b.rack?2:0)}
function describeBike(b){return paints[b.paint]+' '+frames[b.frame]+' bike'+(b.rack?' with a rear rack':'')}
function shopRegister(){
 const d=day(),isFood=room===0,goods=isFood?d.cart.map((q,i)=>q?q+' × '+foodNames[i]:null).filter(Boolean).join(', '):describeBike(d.design);
 const hasFood=qty()>0||(d.loaves||0)>0,cost=isFood?basket():priceBike(),mins=isFood?3:5;
 if(d.picks[room]){talk(room);return}
 const bread=isFood&&d.loaves?' Plus '+d.loaves+' earned work loaf/loaves.':'';
 panel('Register • Wallet $'+d.cash,isFood?'Your grocery basket':'Rebuild your used bike',(goods||'No items in your basket.')+'.'+bread+' Total $'+cost+' • '+mins+' minutes.');
 if((!isFood||hasFood)&&d.cash>=cost&&d.time>=mins){
 button('Pay $'+cost,()=>{
 if(d.picks[room])return;
 d.cash-=cost;d.time-=mins;
 if(!isFood)d.cycle={...d.design};
 if(isFood)d.cart.forEach((q,i)=>d.sold[i]+=q);
 d.picks[room]={label:goods||(isFood?'Work bread':'Bike'),cost,mins,result:isFood?'You brought home your groceries.'+bread:'You built '+goods+'.'};
 if(isFood)d.cart.fill(0);
 save();talk(room);
 });
 }else box.append(element('p',isFood&&!hasFood?'Walk to a shelf to fill your basket.':d.cash<cost?'You need more cash. Put something back or work a shift.':'There is too little time left for checkout.'));
 button('Keep browsing',closeBox);button('Skip this errand',()=>{d.picks[room]={label:'Passed',cost:0,mins:0,result:'You left without buying.'};if(isFood)d.cart.fill(0);save();talk(room)});audio();
}
function putBack(){
 const k=shelfIndex(),d=day();
 if(room===0&&k>=0&&k<6&&d.cart[k]>0){d.cart[k]--;save();sayFloor('Returned one '+foodNames[k]+'.')}
}
function useFloor(){
 if(x<41){leave();return}
 const k=shelfIndex(),d=day();if(k<0)return;
 if(jobAction(k))return;
 if(k===7){shopRegister();return}
 if(d.picks[room]){sayFloor('Your purchase decision is in your journal. You can still work a shift.');return}
 if(room===0){
 if(qty()>=bagSize()){sayFloor('Basket full. Return an item or head to the register.');return}
 if(d.cart[k]+d.sold[k]>=foodStock[game.side][k]){sayFloor('This shelf is empty. Try another food.');return}
 d.cart[k]++;sayFloor('Added '+foodNames[k]+'. Basket $'+basket()+'.');
 }else{
 const b=d.design;
 if(k<3)b.frame=k;
 if(k===3)b.paint=(b.paint+1)%3;
 if(k===4)b.rack=!b.rack;
 if(k===5){panel('Bike test stand',describeBike(b),'Spin the wheel to test the gears.');let spins=0;const stats=element('p','');box.append(stats);button('Turn the pedals',()=>{spins++;chime(spins%4);stats.textContent='Wheel turns: '+spins+'. '+['Fast road gears','Heavy-duty cargo gears','Quick BMX gears'][b.frame]+'. Carries '+(models[b.frame].bag+(b.rack?2:0))+' items.'});button('Back to shop',closeBox);audio();return}
 sayFloor(describeBike(b)+' • $'+priceBike()+'.');
 }
 save();
}
function foodIcon(a,y,i){
 if(i===0||i===3||i===4){produce(a,y,i===0?0:i===3?1:2);return}
 if(i===1){oval(a,y,8,4,'#bf834e');rect(a-5,y-2,2,2,cream);rect(a,y-3,2,2,cream)}
 if(i===2){rect(a-3,y-8,7,12,'#d8ede6');rect(a-3,y-3,7,3,blue);rect(a-2,y-10,5,2,cream)}
 if(i===5){rect(a-6,y-3,12,7,'#f5c65a');rect(a-3,y-2,2,2,'#c78d46');rect(a+2,y,2,2,'#c78d46')}
}
function drawFloor(){
 const d=day(),isFood=room===0,labels=shopLabels();
 rect(0,0,384,176,'#d9c4a2');for(let y=32;y<176;y+=12)for(let a=0;a<384;a+=24)rect(a+((y-32)%24),y,12,12,'#d1b996');
 rect(0,0,384,26,game.side?'#71494c':'#314f60');
 sign(isFood?(game.side?'STATE FOOD STORE':'FRESH MART'):(game.side?'CYCLE WORKS':'SPOKE & SON'),82,11,cream,9);
 sign(isFood?'BASKET '+qty()+'/'+bagSize()+'   $'+basket():describeBike(d.design).toUpperCase()+'   $'+priceBike(),264,11,'#ffdf8a',8);
 sign(d.shift?jobInstruction():'BACK AISLE  ↑     ↓  FRONT AISLE',189,22,'#c2ece3',7);
 rect(6,106,29,40,ink);rect(9,109,23,35,'#577987');sign('EXIT',20,121,cream,7);
 for(let row=0;row<2;row++){
 const y=51+row*59;
 for(let c=0;c<4;c++){const k=row*4+c,a=shelfX[c],active=aisle===row&&shelfIndex()===k;
 rect(a-29,y-14,58,30,ink);rect(a-27,y-12,54,26,isFood?'#99836e':'#68848d');
 if(k===7){rect(a-9,y-10,16,12,ink);rect(a-7,y-8,12,5,'#93dab1');rect(a-12,y+2,23,3,'#c7c4af')}
 else if(k===6){for(let n=-1;n<=1;n++){rect(a+n*12-5,y-5,10,10,'#ad713f');rect(a+n*12-1,y-5,2,10,cream)}}
 else if(isFood){for(let n=0;n<foodStock[game.side][k]-d.cart[k]-d.sold[k];n++)foodIcon(a-17+n*8,y,k)}
 else if(k<3)bike(a-11,y+3,k===d.design.frame?finishes[d.design.paint]:['#93bbcd','#f4ab69','#c29ac5'][k],k===1);
 else if(k===3)finishes.forEach((color,n)=>{rect(a-16+n*12,y-6,8,11,color);rect(a-16+n*12,y-8,8,2,cream)});
 else if(k===4){for(let n=0;n<3;n++)line(a-12,y+n*3,a+12,y+n*3,cream)}
 else wheel(a,y,8);
 rect(a-28,y+7,56,10,active?'#ffe195':'#304952');sign(labels[k].toUpperCase(),a,y+15,active?ink:cream,7);
 if(d.shift?.room===room&&jobTarget()[d.shift.step]===k)sign('▼',a,y-15,'#254350',9);
 if(isFood&&k<6)sign('$'+foodPrices[game.side][k],a+19,y-3,'#fff2c6',7);
 }
 if(aisle===row)sprite(x,y+39,'#397da0',moving,dir);
 }
}

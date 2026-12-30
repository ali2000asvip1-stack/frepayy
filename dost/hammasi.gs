// UZBEK PAY serveri (Google Apps Script).
// Script Properties: BOT_TOKEN va ADMIN_ID. Tokenni shu kod ichiga yozmang.
var PRICES={"stars":["Telegram Stars",[["50 Stars",11000],["100 Stars",21900],["250 Stars",54800],["500 Stars",109500],["1000 Stars",218900],["2500 Stars",547400]]],"ff":["Free Fire",[["110 olmos",10500],["341 olmos",32000],["572 olmos",52100],["1166 olmos",103400],["2398 olmos",206900],["6160 olmos",523800],["Level Up 6",4000],["Level Up 10",7000],["Level Up 15",7000],["Level Up 20",7000],["Level Up 25",7000],["Level Up 30",10100],["Weekly Lite",5000],["Weekly Membership",20600],["Monthly Membership",74400]]],"pubg":["PUBG Mobile",[["60 UC",12100],["325 UC",60200],["660 UC",120200],["1800 UC",299900],["3850 UC",597000],["8100 UC",1205300],["First Purchase Pack",12000],["Prime (1 Month)",12000],["Weekly Deal Pack 1",11900],["Upgradable Firearm Materials Pack",36100],["Weekly Mythic Emblem Value Pack",35500],["Prime (3 Months)",36600],["Weekly Deal Pack 2",35500],["Mythic Emblem Pack",60300],["Prime (6 Months)",71600],["Elite Pass LV1-50",71900],["Prime Plus (1 Month)",119400],["Prime (12 Months)",143200],["Elite Pass LV1-100",145000],["Elite Pass Plus LV1-100",348800],["Prime Plus (3 Months)",362100],["Prime Plus (6 Months)",705200],["Prime Plus (12 Months)",1423900],["60 WOW Coins",12200],["325 WOW Coins",63000],["660 WOW Coins",125800],["1800 WOW Coins",314600],["3850 WOW Coins",629200],["8100 WOW Coins",1258200]]],"mlbb":["Mobile Legends",[["50 + 5 1-to‘ldirish bonusi",10800],["150 + 15 1-to‘ldirish bonusi",32200],["250 + 25 1-to‘ldirish bonusi",52000],["500 + 65 1-to‘ldirish bonusi",106400],["78 + 8 Diamonds",16600],["156 + 16 Diamonds",33200],["234 + 23 Diamonds",49400],["625 + 81 Diamonds",132200],["1860 + 335 Diamonds",396800],["3099 + 589 Diamonds",661300],["4649 + 883 Diamonds",991900],["7740 + 1548 Diamonds",1653100],["Weekly Pass Mavsumiy pass",21100],["Weekly Elite Pack Mavsumiy pass",10800],["Monthly Elite Pack Mavsumiy pass",54200],["Twilight Pass Mavsumiy pass",111100]]],"roblox":["Roblox",[["80 Robux",14700],["400 Robux",68300],["800 Robux",134400],["1700 Robux",273000],["4500 Robux",682500],["10000 Robux",1365000]]],"coc":["Clash of Clans",[["80 gem",13700],["500 gem",67200],["1200 gem",133400],["2500 gem",267800],["6500 gem",672000],["14000 gem",1333500],["Gold Pass",94500]]],"bs":["Brawl Stars",[["30 gem",27300],["80 gem",67200],["170 gem",133400],["360 gem",267800],["950 gem",672000],["2000 gem",1333500],["Brawl Pass",120800]]],"gi":["Genshin Impact",[["60 kristall",13700],["330 kristall",67200],["1090 kristall",199500],["2240 kristall",409500],["3880 kristall",672000],["8080 kristall",1333500],["Welkin Moon",67200]]],"codm":["CoD Mobile",[["80 CP",13700],["420 CP",65100],["880 CP",131300],["2400 CP",330800],["5000 CP",661500],["10800 CP",1323000]]],"so2":["Standoff 2",[["100 gold",20000],["500 gold",89300],["1000 gold",173300],["3000 gold",504000]]],"cr":["Clash Royale",[["80 gem",13700],["500 gem",67200],["1200 gem",133400],["2500 gem",267800],["6500 gem",672000],["14000 gem",1333500],["Pass Royale",157500]]],"hok":["Honor of Kings",[["80 Tokens",12900],["240 Tokens",38900],["400 Tokens",64900],["800 + 30 Tokens",129900],["1200 + 45 Tokens",194900],["2400 + 108 Tokens",376900],["4000 + 180 Tokens",649900],["8000 + 360 Tokens",1299900]]],"bloodstrike":["Blood Strike",[["100 + 5 Gold",12900],["300 + 20 Gold",38900],["500 + 40 Gold",64900],["1000 + 100 Gold",129900],["2000 + 260 Gold",259900],["5000 + 800 Gold",649900]]],"delta":["Delta Force",[["60 Delta Coins",12900],["300 + 20 Delta Coins",64900],["680 + 70 Delta Coins",129900],["1280 + 200 Delta Coins",259900],["3280 + 670 Delta Coins",649900],["6480 + 1620 Delta Coins",1299900]]],"arena":["Arena Breakout",[["60 + 6 Bonds",12900],["310 + 25 Bonds",64900],["630 + 45 Bonds",129900],["1580 + 110 Bonds",324900],["3200 + 200 Bonds",649900],["6500 + 320 Bonds",1299900]]],"valorant":["Valorant",[["475 VP",64900],["1000 VP",129900],["2050 VP",259900],["3650 VP",454900],["5350 VP",649900],["11000 VP",1299900]]],"fcm":["FC Mobile",[["100 FC Points",12900],["500 FC Points",64900],["1050 FC Points",129900],["1600 FC Points",194900],["2800 FC Points",324900],["5900 FC Points",649900],["12000 FC Points",1299900]]],"hsr":["Honkai: Star Rail",[["60 Shards",12900],["330 Shards",64900],["1090 Shards",194900],["2240 Shards",389900],["3880 Shards",649900],["8080 Shards",1299900]]],"zzz":["Zenless Zone Zero",[["60 Monochrome",12900],["330 Monochrome",64900],["1090 Monochrome",194900],["2240 Monochrome",389900],["3880 Monochrome",649900],["8080 Monochrome",1299900]]],"wuwa":["Wuthering Waves",[["60 Lunite",12900],["330 Lunite",64900],["1090 Lunite",194900],["2240 Lunite",389900],["3880 Lunite",649900],["8080 Lunite",1299900]]],"mff":["MARVEL Future Fight",[["550 Crystals",64900],["1100 Crystals",129900],["3300 Crystals",389900],["5500 Crystals",649900],["11000 Crystals",1299900]]]};
var PR=PropertiesService.getScriptProperties();

// Bir marta "Run" qilinadi: jadval ochadi va adminga sinov xabari yuboradi.
function setup(){
  if(!PR.getProperty('BOT_TOKEN')||!PR.getProperty('ADMIN_ID'))throw new Error('BOT_TOKEN va ADMIN_ID ni kiriting');
  book();
  send(PR.getProperty('ADMIN_ID'),'✅ UZBEK PAY serveri ulandi');
}
function book(){
  var id=PR.getProperty('SHEET_ID');
  if(id)return SpreadsheetApp.openById(id);
  var b=SpreadsheetApp.create('UZBEK PAY baza');
  b.getSheets()[0].setName('users').appendRow(['id','ism','balans']);
  b.insertSheet('orders').appendRow(['id','user','malumot']);
  PR.setProperty('SHEET_ID',b.getId());
  return b;
}
function doPost(e){
  if(e.parameter&&e.parameter.tg)return tg(e);
  var out,lock=LockService.getScriptLock(),notes=[];
  try{
    var q=JSON.parse(e.postData.contents),u=check(q.initData);
    if(!obuna(u.id))return ContentService.createTextOutput(JSON.stringify({error:"Avval guruhga qo'shiling",sub:GURUH_LINK})).setMimeType(ContentService.MimeType.JSON);
    lock.waitLock(20000);
    out=route(q.path,q.body||{},u,notes);
    SpreadsheetApp.flush();
  }catch(x){out={error:String(x.message||x)};notes=[]}
  finally{lock.releaseLock()}
  notes.forEach(function(n){send(n[0],n[1])});
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
// Telegram imzosini tekshirish: foydalanuvchi ID sini soxtalashtirib bo'lmaydi.
function check(data){
  var p={},hash='';
  String(data||'').split('&').forEach(function(kv){
    var i=kv.indexOf('='),k=kv.slice(0,i),v=decodeURIComponent(kv.slice(i+1));
    if(k==='hash')hash=v;else if(k)p[k]=v;
  });
  var str=Object.keys(p).sort().map(function(k){return k+'='+p[k]}).join('\n');
  var bytes=function(s){return Utilities.newBlob(s).getBytes()};
  var key=Utilities.computeHmacSha256Signature(bytes(PR.getProperty('BOT_TOKEN')),bytes('WebAppData'));
  var hex=Utilities.computeHmacSha256Signature(bytes(str),key).map(function(b){return ('0'+(b&255).toString(16)).slice(-2)}).join('');
  if(!hash||hex!==hash)throw new Error('Botdan qayta oching');
  if(Date.now()/1000-Number(p.auth_date)>86400)throw new Error('Sessiya eskirdi, qayta oching');
  return JSON.parse(p.user);
}
function send(chat,text){
  try{UrlFetchApp.fetch('https://api.telegram.org/bot'+PR.getProperty('BOT_TOKEN')+'/sendMessage',
    {method:'post',contentType:'application/json',payload:JSON.stringify({chat_id:chat,text:text}),muteHttpExceptions:true});}catch(x){}
}
function clean(s){return String(s||'').replace(/^[=+\-\s]+/,'').slice(0,60)}
function user(sh,u){
  var v=sh.getDataRange().getValues();
  for(var i=1;i<v.length;i++)if(String(v[i][0])===String(u.id))return {row:i+1,bal:Number(v[i][2])||0};
  sh.appendRow([String(u.id),clean([u.first_name,u.username?'@'+u.username:''].join(' ')),0]);
  return {row:sh.getLastRow(),bal:0};
}
function money(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+" so'm"}
function what(o){
  if(o.game==='topup')return "Balans to'ldirish";
  var g=PRICES[o.game];return g[0]+', '+g[1][o.pack][0];
}
function route(path,body,u,notes){
  var b=book(),us=b.getSheetByName('users'),os=b.getSheetByName('orders');
  var admin=String(u.id)===String(PR.getProperty('ADMIN_ID'));
  var me=user(us,u);
  var all=os.getDataRange().getValues().slice(1).map(function(r,i){var o=JSON.parse(r[2]);o.row=i+2;return o});
  var mine=all.filter(function(o){return o.uid===String(u.id)});
  var save=function(o){var c={};for(var k in o)if(k!=='row')c[k]=o[k];os.getRange(o.row,3).setValue(JSON.stringify(c))};
  var find=function(list,id){var o=list.filter(function(x){return String(x.id)===String(id)})[0];if(!o)throw new Error("So'rov topilmadi");return o};
  var setBal=function(row,n){us.getRange(row,3).setValue(n)};
  if(path==='/api/catalog')return {balance:me.bal,id:u.id,admin:admin,
    pending:admin?all.filter(function(o){return o.status==='wait'||o.status==='check'}).length:0};
  if(path==='/api/history')return mine.reverse().slice(0,30);
  if(path==='/api/order'){
    if(mine.filter(function(o){return o.status==='wait'}).length>=5)throw new Error("Kutilayotgan so'rovlar ko'p");
    var o={id:all.length+1001,uid:String(u.id),name:clean(u.first_name),username:u.username||'',game:body.game,status:'wait',
      card:'4067 0700 0794 0393',owner:'A/D'};
    if(body.game==='topup'){
      var sum=Math.round(Number(body.sum));
      if(!(sum>=3000&&sum<=5000000))throw new Error("Summa noto'g'ri");
      o.price=0;o.amount=sum;
    }else{
      var g=PRICES[body.game],pk=g&&g[1][body.pack];
      if(!pk)throw new Error('Paket topilmadi');
      o.pack=body.pack;o.player=clean(body.player);o.price=pk[1];
      if(o.player.length<3)throw new Error('ID kiriting');
      if(me.bal>=o.price){setBal(me.row,me.bal-o.price);o.amount=0;o.status='check'}
      else o.amount=o.price-me.bal;
    }
    os.appendRow([o.id,o.uid,JSON.stringify(o)]);
    notes.push([PR.getProperty('ADMIN_ID'),"🔔 Yangi so'rov #"+o.id+'\n'+what(o)+'\nMijoz: '+o.name+(o.username?' @'+o.username:'')+
      '\nTelegram ID: '+o.uid+(o.player?"\nO'yin ID: "+o.player:'')+'\n'+(o.amount?"O'tkazishi kerak: "+money(o.amount):'Balansdan: '+money(o.price))]);
    return o;
  }
  if(path==='/api/cancel'){
    var c=find(mine,body.id);
    if(c.status==='wait'){c.status='expired';save(c)}
    return c;
  }
  var one=path.match(/^\/api\/order\/(\d+)$/);
  if(one)return find(mine,one[1]);
  if(!admin)throw new Error("Ruxsat yo'q");
  if(path==='/api/admin/list'){
    var open=all.filter(function(o){return o.status==='wait'||o.status==='check'});
    var rest=all.filter(function(o){return o.status!=='wait'&&o.status!=='check'}).slice(-15);
    return open.reverse().concat(rest.reverse());
  }
  if(path==='/api/admin/act'){
    var x=find(all,body.id),cu=user(us,{id:x.uid,first_name:x.name,username:x.username}),a=body.a;
    var need=a==='ok'||a==='no'?'wait':'check';
    if(x.status!==need)throw new Error("So'rov allaqachon ko'rilgan");
    if(a==='ok'){
      var bal=cu.bal+x.amount;
      if(x.game==='topup'){x.status='done';notes.push([x.uid,'✅ Balansingizga '+money(x.amount)+" qo'shildi"])}
      else if(bal>=x.price){bal-=x.price;x.status='check';notes.push([x.uid,"✅ To'lov tasdiqlandi. "+what(x)+' tayyorlanmoqda'])}
      else{x.status='rejected';notes.push([x.uid,"To'lov balansingizga qo'shildi, lekin paketga yetmadi"])}
      setBal(cu.row,bal);
    }else if(a==='no'){x.status='rejected';notes.push([x.uid,"❌ So'rov #"+x.id+' rad etildi'])}
    else if(a==='sent'){x.status='done';notes.push([x.uid,'✅ Tushdi!\n'+what(x)+'\nID: '+x.player+'\nSumma: '+money(x.price)+'\nRahmat!'])}
    else if(a==='back'){x.status='failed';setBal(cu.row,cu.bal+x.price);notes.push([x.uid,'↩️ '+money(x.price)+' balansingizga qaytarildi'])}
    else throw new Error("Noma'lum amal");
    save(x);return x;
  }
  throw new Error("Noma'lum so'rov");
}
// /start bosilganda ilovani ochadigan tugma yuboradi
var SERVER='https://script.google.com/macros/s/AKfycbyCFThcqnjFIv9e_Er9bpDeHwo4OtBJ5zSpvbigYPiFSLfBSx4UHG7g6UT6UqfolVyl/exec';
var ILOVA='https://ali2000asvip1-stack.github.io/frepayy/dost/?v=4';
var GURUH='@uzbekpayy',GURUH_LINK='https://t.me/uzbekpayy';
// Guruh a'zosimi? Admin tekshirilmaydi; "ha" javobi 5 daqiqa eslab qolinadi
function obuna(id){
  if(String(id)===String(PR.getProperty('ADMIN_ID')))return true;
  var c=CacheService.getScriptCache();
  if(c.get('sub'+id))return true;
  var m=JSON.parse(api('getChatMember',{chat_id:GURUH,user_id:Number(id)}).getContentText()).result;
  var ha=!!m&&(['creator','administrator','member'].indexOf(m.status)>=0||(m.status==='restricted'&&m.is_member===true));
  if(ha)c.put('sub'+id,'1',300);
  return ha;
}
function kalit(){
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,PR.getProperty('BOT_TOKEN'))
    .map(function(b){return ('0'+(b&255).toString(16)).slice(-2)}).join('').slice(0,32);
}
function api(method,data){
  return UrlFetchApp.fetch('https://api.telegram.org/bot'+PR.getProperty('BOT_TOKEN')+'/'+method,
    {method:'post',contentType:'application/json',payload:JSON.stringify(data),muteHttpExceptions:true});
}
// Bir marta "Run" qilinadi
function startTugma(){
  var bot=Number(PR.getProperty('BOT_TOKEN').split(':')[0]);
  var g=JSON.parse(api('getChatMember',{chat_id:GURUH,user_id:bot}).getContentText());
  if(!g.ok||g.result.status!=='administrator')throw new Error("Avval botni "+GURUH+" guruhiga ADMIN qiling");
  var r=api('setWebhook',{url:SERVER+'?tg='+kalit(),allowed_updates:['message','callback_query'],drop_pending_updates:true}).getContentText();
  Logger.log(r);
  if(!JSON.parse(r).ok)throw new Error(r);
}
function salom(chat){
  api('sendMessage',{chat_id:chat,
    text:"💎 UZBEK PAY'ga xush kelibsiz!\n\nBalansingizni to'ldiring va o'yinlar uchun almaz, UC, Stars oling 👇",
    reply_markup:{inline_keyboard:[[{text:"💎 UZBEK PAY'ni ochish",web_app:{url:ILOVA}}]]}});
}
function tg(e){
  // HtmlService 200 qaytaradi; ContentService 302 beradi va Telegram xabarni qayta yuboraveradi
  var ok=HtmlService.createHtmlOutput('ok');
  if(e.parameter.tg!==kalit())return ok;
  var u=JSON.parse(e.postData.contents),m=u.message,q=u.callback_query;
  var start=m&&m.chat.type==='private'&&String(m.text||'').indexOf('/start')===0;
  if(!start&&!(q&&q.data==='tek'))return ok;
  var c=CacheService.getScriptCache();
  if(c.get('u'+u.update_id))return ok;
  c.put('u'+u.update_id,'1',21600);
  if(q){
    var bor=obuna(q.from.id);
    api('answerCallbackQuery',{callback_query_id:q.id,text:bor?'✅ Tasdiqlandi':"Siz hali guruhga qo'shilmadingiz",show_alert:!bor});
    if(bor)salom(q.from.id);
  }else if(obuna(m.from.id))salom(m.chat.id);
  else api('sendMessage',{chat_id:m.chat.id,text:"Botdan foydalanish uchun avval guruhimizga qo'shiling 👇\nKeyin «Tekshirish» ni bosing.",
    reply_markup:{inline_keyboard:[[{text:"📢 Guruhga qo'shilish",url:GURUH_LINK}],[{text:'✅ Tekshirish',callback_data:'tek'}]]}});
  return ok;
}

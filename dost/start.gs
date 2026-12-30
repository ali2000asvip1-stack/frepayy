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

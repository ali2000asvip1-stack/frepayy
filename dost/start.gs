// /start bosilganda ilovani ochadigan tugma yuboradi
var SERVER='https://script.google.com/macros/s/AKfycbyCFThcqnjFIv9e_Er9bpDeHwo4OtBJ5zSpvbigYPiFSLfBSx4UHG7g6UT6UqfolVyl/exec';
var ILOVA='https://ali2000asvip1-stack.github.io/frepayy/dost/?v=3';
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
  var r=api('setWebhook',{url:SERVER+'?tg='+kalit(),allowed_updates:['message'],drop_pending_updates:true}).getContentText();
  Logger.log(r);
  if(!JSON.parse(r).ok)throw new Error(r);
}
function tg(e){
  // HtmlService 200 qaytaradi; ContentService 302 beradi va Telegram xabarni qayta yuboraveradi
  var ok=HtmlService.createHtmlOutput('ok');
  if(e.parameter.tg!==kalit())return ok;
  var u=JSON.parse(e.postData.contents),m=u.message;
  if(!m||m.chat.type!=='private'||String(m.text||'').indexOf('/start')!==0)return ok;
  var c=CacheService.getScriptCache();
  if(c.get('u'+u.update_id))return ok;
  c.put('u'+u.update_id,'1',21600);
  api('sendMessage',{chat_id:m.chat.id,
    text:"💎 UZBEK PAY'ga xush kelibsiz!\n\nBalansingizni to'ldiring va o'yinlar uchun almaz, UC, Stars oling 👇",
    reply_markup:{inline_keyboard:[[{text:"💎 UZBEK PAY'ni ochish",web_app:{url:ILOVA}}]]}});
  return ok;
}

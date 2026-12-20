/* FGA guide language contract: explicit URL, saved choice, Italian fallback. */
const MONT_LANGS = ['it','en','fr','de','es'];
let montLang = 'it';
function montText(id,lang=montLang){
  const row=MONT_TRANSLATIONS[String(id)];
  return row ? row[MONT_LANGS.indexOf(lang)] : '';
}
function showCopyStatus(status,id){
  status.dataset.copyStatus=String(id);
  status.textContent=montText(id);
}
function setMontLanguage(lang){
  lang=MONT_LANGS.includes(lang) ? lang : 'it';montLang=lang;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(e=>{
    e.textContent=(e.dataset.i18nBefore||'')+montText(e.dataset.i18n)+(e.dataset.i18nAfter||'');
  });
  for (const attr of ['alt','aria-label','title']){
    document.querySelectorAll('[data-i18n-'+attr+']').forEach(e=>e.setAttribute(attr,montText(e.getAttribute('data-i18n-'+attr))));
  }
  const menu=document.getElementById('languageMenu');if(menu)menu.value=lang;
  document.title='Montese Relax · '+montText(document.body.dataset.page==='local-guide'?126:5);
  document.querySelectorAll('[data-page-link]').forEach(a=>a.setAttribute('href',a.dataset.pageLink+'?lang='+lang));
  const status=document.getElementById('copy-status');
  if(status&&status.dataset.copyStatus)status.textContent=montText(status.dataset.copyStatus);
  try{localStorage.setItem('guestGuideLang',lang);}catch(e){}
  try{const u=new URL(location.href);u.searchParams.set('lang',lang);if(location.protocol!=='file:')history.replaceState(null,'',u);}catch(e){}
}
let montInitial=new URLSearchParams(location.search).get('lang');
if(!MONT_LANGS.includes(montInitial)){try{montInitial=localStorage.getItem('guestGuideLang');}catch(e){montInitial='it';}}
document.getElementById('languageMenu').addEventListener('change',e=>setMontLanguage(e.target.value));
setMontLanguage(montInitial);

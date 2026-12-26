const places = [
  {id:'lexuan-songbanting',name:'樂軒松阪亭',region:'taipei',type:'sukiyaki',branch:true},
  {id:'qiaoshan-sukiyaki',name:'橋山．壽喜燒',region:'taipei',type:'sukiyaki'},
  {id:'gion-zensan',name:'祇園・禪院壽喜燒專門店',region:'taipei',type:'sukiyaki'},
  {id:'hiyama-taipei',name:'壽喜燒割烹 日山 TAIPEI',region:'taipei',type:'sukiyaki'},
  {id:'kurogeya-unspecified',name:'黑毛屋',region:'taipei',type:'hotpot',branch:true},
  {id:'mihan-honke',name:'三燔本家',region:'taipei',type:'sukiyaki'},
  {id:'kingetsu',name:'金月 日本鍋料理擔當',region:'taipei',type:'hotpot'},
  {id:'brick-room-toronto',name:'The Brick Room',region:'toronto',type:'cafe',branch:true},
  {id:'three-dots-coffee-lab',name:'Three Dots Coffee Lab',region:'toronto',type:'cafe',address:'865 College St, Toronto, ON'},
  {id:'dopapen-greektown',name:'Dopapen Coffee Greektown',region:'toronto',type:'cafe',address:'850 Carlaw Ave, Toronto, ON'},
  {id:'archi-element-college',name:'Archi Element',region:'toronto',type:'cafe',address:'1150 College St, Toronto, ON'},
  {id:'ratelier-toronto',name:'Ratelier',region:'toronto',type:'cafe',address:'9 Trinity Park Lane, Toronto, ON'},
  {id:'pilot-coffee-toronto-unspecified',name:'Pilot Coffee',region:'toronto',type:'cafe',branch:true},
  {id:'chon-bayview-former-pii-nong',name:'CHON Modern Thai',region:'toronto',type:'thai',address:'1677 Bayview Ave, Toronto, ON',notice:'formerPiiNong'},
  {id:'pii-nong-yonge',name:'Pii Nong Thai',region:'toronto',type:'thai',address:'3321 Yonge St, Toronto, ON'},
  {id:'subtext-coffee-toronto',name:'Subtext Coffee Roasters',region:'toronto',type:'cafe',address:'130 Cawthra Ave, Unit 104, Toronto, ON'},
  {id:'boxcar-social-toronto-unspecified',name:'Boxcar Social',region:'toronto',type:'cafe',branch:true},
  {id:'fika-cafe-kensington',name:'FIKA Café',region:'toronto',type:'cafe',address:'28 Kensington Ave, Toronto, ON'},
  {id:'seven-mystery-scarborough',name:'Seven Mystery',region:'toronto',type:'cafe',address:'50 Weybright Ct, Unit 13, Scarborough, ON'},
  {id:'library-coffee-gta-unspecified',name:'Library Coffee',region:'toronto',type:'cafe',branch:true,searchArea:'Greater Toronto Area'}
];

const dict = {
  'zh-Hant':{title:'截圖地點',total:'個地點',regions:'個地區',types:'種類型',progress:'已完成 {x}／總數 {y}',search:'搜尋店名或地點',allRegions:'所有地區',allTypes:'所有類型',taipei:'台北',toronto:'大多倫多',sukiyaki:'壽喜燒',hotpot:'鍋物',cafe:'咖啡廳',thai:'泰式餐廳',todo:'待儲存',done:'已完成',maps:'開啟 Google Maps',mark:'標記已儲存',undo:'取消完成',branch:'分店未指定，地圖將搜尋店名與地區',formerPiiNong:'原 Pii Nong Thai Bayview 店址；現以 CHON Modern Thai 營業。',empty:'沒有符合條件的地點',review:'待核對',reviewText:'「寶屋」沒有出現在可讀截圖畫面內，尚待補圖核對。MoMoParadise 僅作比較，未列入。',next:'下一家',none:'沒有下一家',storage:'無法儲存偏好或進度；本頁切換仍有效。'},
  'zh-Hans':{title:'截图地点',total:'个地点',regions:'个地区',types:'种类型',progress:'已完成 {x}／总数 {y}',search:'搜索店名或地点',allRegions:'所有地区',allTypes:'所有类型',taipei:'台北',toronto:'大多伦多',sukiyaki:'寿喜烧',hotpot:'锅物',cafe:'咖啡馆',thai:'泰国餐厅',todo:'待保存',done:'已完成',maps:'打开 Google Maps',mark:'标记为已保存',undo:'取消完成',branch:'分店未指定，地图将搜索店名与地区',formerPiiNong:'原 Pii Nong Thai Bayview 店址；现以 CHON Modern Thai 营业。',empty:'没有符合条件的地点',review:'待核对',reviewText:'“宝屋”未出现在可读截图画面内，仍需补图核对。MoMoParadise 仅作比较，未列入。',next:'下一家',none:'没有下一家',storage:'无法保存偏好或进度；本页切换仍有效。'},
  en:{title:'Screenshot Places',total:'places',regions:'regions',types:'types',progress:'Completed {x} of {y}',search:'Search names or places',allRegions:'All regions',allTypes:'All types',taipei:'Taipei',toronto:'Greater Toronto Area',sukiyaki:'Sukiyaki',hotpot:'Hot pot',cafe:'Café',thai:'Thai restaurant',todo:'To save',done:'Completed',maps:'Open Google Maps',mark:'Mark as saved',undo:'Undo completed',branch:'Branch unspecified; Maps searches the name and region',formerPiiNong:'Former Pii Nong Thai Bayview location; now operating as CHON Modern Thai.',empty:'No matching places',review:'To verify',reviewText:'“寶屋” is not visible in the readable screenshot area and still needs a source image. MoMoParadise was only a comparison.',next:'Next place',none:'No next place',storage:'Preference or progress could not be saved; switching still works on this page.'}
};

const prefKey='screenshot-places-github-language';
const doneKey='screenshot-places-github-done';
const ids=new Set(places.map(p=>p.id));
let memoryDone=[];
let storageFailed=false;
try{memoryDone=JSON.parse(localStorage.getItem(doneKey)||'[]')}catch{storageFailed=true}
let completed=new Set(Array.isArray(memoryDone)?memoryDone.filter(id=>ids.has(id)):[]);
function matchLang(value){
  if(!value)return null;
  const v=value.toLowerCase();
  if(v.startsWith('zh')){
    if(v.includes('hans'))return 'zh-Hans';
    if(v.includes('hant'))return 'zh-Hant';
    if(/-(cn|sg)(-|$)/.test(v))return 'zh-Hans';
    if(/-(tw|hk|mo)(-|$)/.test(v))return 'zh-Hant';
    return null;
  }
  if(/^en(-|$)/.test(v))return 'en';
  return null;
}
let saved=null;
try{saved=localStorage.getItem(prefKey)}catch{storageFailed=true}
// Public demo: the visitor's browser chooses the initial language unless they selected one before.
const explicitInterfaceLanguage=null,naturalConversationLanguage=null;
let lang=dict[saved]?saved:(explicitInterfaceLanguage||naturalConversationLanguage||[...(navigator.languages||[]),navigator.language].map(matchLang).find(Boolean)||'en');
let tab='todo';
const $=id=>document.getElementById(id);
const regionSearch={taipei:'Taipei',toronto:'Toronto'};
const maps=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+' '+(p.address||p.searchArea||regionSearch[p.region]));
const searchText=(p,d)=>[p.name,p.address||'',p.searchArea||'',regionSearch[p.region],d[p.region],d[p.type],p.notice?d[p.notice]:''].join(' ').toLocaleLowerCase();

function render(){
  const d=dict[lang];
  document.documentElement.lang=lang;
  document.title=d.title;
  if(window.renderLanding)window.renderLanding(lang);
  $('lang').value=lang;
  $('lang').setAttribute('aria-label',d.title+' — Language');
  $('title').textContent=d.title;
  $('summary').textContent=`${places.length} ${d.total} · ${new Set(places.map(p=>p.region)).size} ${d.regions} · ${new Set(places.map(p=>p.type)).size} ${d.types}`;
  $('progressText').textContent=d.progress.replace('{x}',completed.size).replace('{y}',places.length);
  $('progress').setAttribute('aria-valuemax',places.length);
  $('progress').setAttribute('aria-valuenow',completed.size);
  $('progress').setAttribute('aria-label',$('progressText').textContent);
  $('bar').style.width=(places.length?completed.size/places.length*100:0)+'%';
  $('search').placeholder=d.search;
  $('search').setAttribute('aria-label',d.search);
  const region=$('region').value,type=$('type').value;
  $('region').replaceChildren(new Option(d.allRegions,''),...['taipei','toronto'].map(code=>new Option(d[code],code)));
  $('type').replaceChildren(new Option(d.allTypes,''),...['sukiyaki','hotpot','cafe','thai'].map(code=>new Option(d[code],code)));
  $('region').value=region;
  $('type').value=type;
  $('region').setAttribute('aria-label',d.allRegions);
  $('type').setAttribute('aria-label',d.allTypes);
  $('todo').textContent=d.todo;
  $('done').textContent=d.done;
  $('todo').classList.toggle('active',tab==='todo');
  $('done').classList.toggle('active',tab==='done');
  const q=$('search').value.toLocaleLowerCase().trim();
  const match=p=>(!region||p.region===region)&&(!type||p.type===type)&&(!q||searchText(p,d).includes(q));
  const filtered=places.filter(p=>(tab==='done')===completed.has(p.id)&&match(p));
  const box=$('cards');box.replaceChildren();
  for(const p of filtered){
    const c=document.createElement('article');c.className='card';
    const h=document.createElement('h2');h.textContent=p.name;
    const meta=document.createElement('p');meta.className='meta';meta.textContent=d[p.region]+' · '+d[p.type];
    c.append(h,meta);
    if(p.address){const address=document.createElement('p');address.className='address';address.textContent=p.address;c.append(address)}
    if(p.branch||p.notice){const note=document.createElement('p');note.className='note';note.textContent=p.notice?d[p.notice]:d.branch;c.append(note)}
    const a=document.createElement('a');a.className='primary';a.href=maps(p);a.textContent=d.maps;
    const b=document.createElement('button');b.className='secondary';b.textContent=completed.has(p.id)?d.undo:d.mark;
    b.onclick=()=>{completed.has(p.id)?completed.delete(p.id):completed.add(p.id);try{localStorage.setItem(doneKey,JSON.stringify([...completed]))}catch{storageFailed=true}render()};
    const acts=document.createElement('div');acts.className='actions';acts.append(a,b);c.append(acts);box.append(c);
  }
  if(!filtered.length){const e=document.createElement('p');e.className='empty';e.textContent=d.empty;box.append(e)}
  $('reviewTitle').textContent=d.review;
  $('reviewText').textContent=d.reviewText;
  $('storageNotice').textContent=storageFailed?d.storage:'';
  const next=places.find(p=>!completed.has(p.id)&&match(p));
  $('nextLabel').textContent=next?d.next+' · '+next.name:d.none;
  $('next').hidden=!next;
  if(next){$('next').href=maps(next);$('next').textContent=d.maps}else $('next').removeAttribute('href');
}
$('lang').onchange=e=>{lang=e.target.value;try{localStorage.setItem(prefKey,lang)}catch{storageFailed=true}render()};
$('search').oninput=render;
$('region').onchange=render;
$('type').onchange=render;
$('todo').onclick=()=>{tab='todo';render()};
$('done').onclick=()=>{tab='done';render()};
render();

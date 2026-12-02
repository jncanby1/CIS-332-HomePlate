const $ = s => document.querySelector(s);
const esc = x => String(x ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let favorites = {};
try { favorites=JSON.parse(localStorage.getItem('homeplate-favorites-v2')||'{}') || {}; } catch {}
let online=[], current=[];
const grid=$('#recipe-grid'), saved=$('#favorites-grid'), random=$('#random-result');
// Use recipe-specific Commons results and preserve photo credit links.
const recipeById = new Map(RECIPES.map(r=>[r.id,r]));
const photoCache = new Map();
const placeholder = new URL(location.pathname.includes('/pages/')?'../images/recipes/placeholder.svg':'images/recipes/placeholder.svg',location.href).href;
function photo(r){if(r.photo){try{const u=new URL(r.photo);if(u.protocol==='https:')return u.href;}catch{}}return placeholder;}
// Select an illustrative food photograph from title-based search results.
const broadPhotoTerms = ['pasta cream sauce','chicken rice','yogurt berries','tacos','chocolate cake','vegetable wrap','oatmeal','avocado toast','scrambled eggs','oatmeal','smoothie','quesadilla','caprese sandwich','chickpea salad','tuna sandwich','rice beans','tomato soup','quesadilla','roast chicken','pasta tomato','fried rice','salmon cooked','chili beans','burger','couscous','apple crumble','chocolate strawberries','ice cream','toast','yogurt parfait','fettuccine alfredo','burrito bowl','chicken bacon cheese','chicken sandwich','tortilla wrap','orange chicken','pancakes','bread rolls'];
async function searchPhotos(q){
 const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:q+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'24',prop:'imageinfo',iiprop:'url|size|extmetadata',iiurlwidth:'960',format:'json',origin:'*'});
 const res=await fetch('https://commons.wikimedia.org/w/api.php?'+params);if(!res.ok)return [];
 const data=await res.json();const pages=Object.values(data.query?.pages||{}).sort((a,b)=>(a.index||99)-(b.index||99));
 const plain=v=>{const d=document.createElement('div');d.innerHTML=v||'';return d.textContent.trim();};
 return pages.flatMap(page=>{const info=page.imageinfo?.[0],m=info?.extmetadata||{},license=m.LicenseShortName?.value||'';if(!info?.thumburl||!info.descriptionurl||!/^(CC BY(?:-SA)?|CC0|Public domain)/i.test(license))return [];return [{title:page.title||'',width:info.width||0,height:info.height||0,rank:page.index||99,url:info.thumburl,credit:plain(m.Artist?.value)||'Wikimedia contributor',license,link:info.descriptionurl,licenseLink:m.LicenseUrl?.value||''}];});
}
// Prefer high-resolution, dish-specific, professionally composed food photos.
const photoWords = q => q.toLowerCase().match(/[a-z0-9]+/g)||[];
function photoScore(p,q){
 const title=p.title.toLowerCase(), words=photoWords(q).filter(w=>w.length>2), ratio=p.width/Math.max(1,p.height);
 const coverage=words.filter(w=>title.includes(w)).length/Math.max(1,words.length);
 if(/\b(logo|menu|diagram|drawing|illustration|packaging|uncooked|raw|map|icon|screenshot)\b/i.test(title))return -1000;
 return coverage*45 + Math.max(0,24-p.rank)*0.5 + (p.width>=1200&&p.height>=700?12:0) + (ratio>=1.1&&ratio<=2?8:0) + (/\b(plated|plate|restaurant|close.up|served|food photography|dish)\b/i.test(title)?8:0) - (/\b(buffet|festival|market|factory)\b/i.test(title)?12:0);
}
function lookupPhoto(r){
 const q=r.title, key='homeplate-premium-photo-v1:'+r.id;
 if(!photoCache.has(q))photoCache.set(q,(async()=>{
  try{const saved=JSON.parse(localStorage.getItem(key)||'null');if(saved?.url?.startsWith('https://upload.wikimedia.org/')&&saved?.link?.startsWith('https://commons.wikimedia.org/'))return saved;}catch{}
  const fallback=broadPhotoTerms[RECIPES.findIndex(x=>x.id===r.id)];
  for(const term of [...new Set([r.photoQuery,q,fallback].filter(Boolean))]){
   const matches=await searchPhotos(term).catch(()=>[]);
   const ranked=matches.map(p=>({...p,score:photoScore(p,term)})).filter(p=>p.score>0).sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title));
   if(ranked.length){const best=ranked[0];try{localStorage.setItem(key,JSON.stringify(best));}catch{}return best;}
  }return null;
 })().catch(()=>null));return photoCache.get(q);
}
const photoQueue=[];let photoActive=0;
function pumpPhotos(){while(photoActive<4&&photoQueue.length){const img=photoQueue.shift();if(!img.isConnected)continue;photoActive++;(async()=>{const r=recipeById.get(img.dataset.recipePhoto);if(!r)return;const p=await lookupPhoto(r);if(!p||!img.isConnected)return;img.src=p.url;img.alt='Illustrative photo of '+r.title;const credit=img.nextElementSibling;if(credit){const a=document.createElement('a');a.href=p.link;a.target='_blank';a.rel='noopener noreferrer';a.textContent='Photo: '+p.credit+' · '+p.license;credit.replaceChildren(a);if(p.licenseLink.startsWith('https://')){const l=document.createElement('a');l.href=p.licenseLink;l.textContent=' (license)';credit.append(l);}credit.hidden=false;}})().finally(()=>{photoActive--;pumpPhotos();});}}
const photoObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){photoObserver.unobserve(entry.target);photoQueue.push(entry.target);}pumpPhotos();},{rootMargin:'250px'}):null;
function setupPhotos(){document.querySelectorAll('img[data-recipe-photo]:not([data-photo-ready])').forEach(img=>{img.dataset.photoReady='1';img.addEventListener('error',()=>{if(img.src!==placeholder)img.src=placeholder;if(img.nextElementSibling)img.nextElementSibling.hidden=true;});if(recipeById.has(img.dataset.recipePhoto)){if(photoObserver)photoObserver.observe(img);else{photoQueue.push(img);pumpPhotos();}}});}
new MutationObserver(setupPhotos).observe(document.body,{childList:true,subtree:true});
const photoStyle=document.createElement('style');photoStyle.textContent='.recipe-card img[data-recipe-photo]{display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover;object-position:center;border-radius:14px 14px 0 0}.recipe-photo-credit{font-size:11px;padding:4px 12px;overflow-wrap:anywhere}.recipe-photo-credit[hidden]{display:none}';document.head.append(photoStyle);
function card(r){const src=photo(r);return `<article class="recipe-card"><img data-recipe-photo="${esc(r.id)}" src="${esc(src)}" alt="${esc(r.title)}" loading="lazy" decoding="async"><small class="recipe-photo-credit" hidden></small><div class="recipe-body"><span class="eyebrow">${esc(r.category)} · ${esc(r.time)}</span><h3>${esc(r.title)}</h3>${r.restaurant?`<p class="pill">Inspired by ${esc(r.restaurant)}</p>`:''}<p>${esc(r.restaurant ? r.description.replace(/^An unofficial homemade take on a (.+) menu favorite\.$/, 'Enjoy a $1 menu favorite at home.') : r.description)}</p><span class="pill">${esc(r.level)}</span><p>${r.servings?'Servings: '+esc(r.servings):''}</p><button type="button" class="button" data-save="${esc(r.id)}" aria-pressed="${!!favorites[r.id]}">${favorites[r.id]?'♥ Saved':'♡ Save recipe'}</button><details style="margin-top:1rem"><summary>Ingredients and instructions</summary><ul>${r.ingredients.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p style="white-space:pre-line">${esc(r.instructions)}</p>${r.source?'<p>Recipe source: TheMealDB</p>':''}</details></div></article>`;}
function render(){if(!grid)return;const brand=$('#restaurant-filter')?.value||'All';const term=($('#search')?.value||'').trim().toLowerCase(), cat=$('#category')?.value||'All', level=$('#difficulty')?.value||'All', max=Number($('#max-time')?.value||0);current=[...RECIPES,...online].filter(r=>(brand==='All'||r.restaurant===brand)&&(cat==='All'||r.category===cat)&&(level==='All'||r.level===level)&&(!max||(Number.isFinite(parseInt(r.time))&&parseInt(r.time)<=max))&&[r.title,r.description,r.restaurant||'',...r.ingredients].join(' ').toLowerCase().includes(term));grid.innerHTML=current.map(card).join('')||'<p>No matching recipes.</p>';}
function renderSaved(){if(saved)saved.innerHTML=Object.values(favorites).map(card).join('')||'<p>No saved recipes yet. Browse recipes to add some!</p>';}
const nav=$('.nav-links');if(nav&&!nav.querySelector('[data-favorites]')){const a=document.createElement('a');a.href=new URL(location.href).pathname.includes('/pages/')?'favorites.html':'pages/favorites.html';a.textContent='Favorites';a.dataset.favorites='true';nav.append(a);}
if(grid){const filters=$('.filters');filters?.insertAdjacentHTML('beforeend','<select id="difficulty" aria-label="Difficulty"><option>All</option><option>Easy</option><option>Medium</option></select><select id="max-time" aria-label="Maximum cooking time"><option value="0">Any time</option><option value="15">15 minutes</option><option value="30">30 minutes</option><option value="45">45 minutes</option></select><button class="button" id="online-search" type="button">Search online recipes</button><p id="api-status" role="status"></p>');if(filters){const select=document.createElement('select');select.id='restaurant-filter';select.setAttribute('aria-label','Restaurant');select.add(new Option('All restaurants','All'));[...new Set(RECIPES.map(r=>r.restaurant).filter(Boolean))].sort().forEach(name=>select.add(new Option(name,name)));filters.append(select);}const intro=$('.intro');if(intro)intro.textContent='Search by recipe name or ingredient, filter by meal type, or explore online recipes.';['search','category','difficulty','max-time','restaurant-filter'].forEach(id=>$('#'+id)?.addEventListener(id==='search'?'input':'change',render));$('#online-search')?.addEventListener('click',async()=>{const status=$('#api-status'),term=$('#search').value.trim();if(!term){status.textContent='Enter a meal name first.';return;}status.textContent='Searching TheMealDB…';try{const res=await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s='+encodeURIComponent(term));if(!res.ok)throw Error();const data=await res.json();online=(data.meals||[]).map(m=>({id:'api-'+m.idMeal,title:m.strMeal,category:m.strCategory==='Dessert'?'Dessert':m.strCategory==='Breakfast'?'Breakfast':'Dinner',time:'Not provided',level:'Not provided',description:m.strCategory||'Online recipe',photo:m.strMealThumb,ingredients:Array.from({length:20},(_,i)=>i+1).filter(i=>m['strIngredient'+i]?.trim()).map(i=>`${m['strMeasure'+i]||''} ${m['strIngredient'+i]}`.trim()),instructions:m.strInstructions||'Instructions unavailable',source:true}));status.textContent=`${online.length} online results. Local filters still apply.`;render();}catch{online=[];render();status.textContent='Online search unavailable. Local recipes are still available.';}});render();}
let picked=null;function choose(){picked=RECIPES[Math.floor(Math.random()*RECIPES.length)];random.innerHTML=card(picked);}if(random){$('#random-button')?.addEventListener('click',choose);choose();const intro=$('.intro');if(intro)intro.textContent='Discover a complete random recipe from our collection.';}
renderSaved();document.addEventListener('click',e=>{const b=e.target.closest('[data-save]');if(!b)return;const id=b.dataset.save,r=[...RECIPES,...online,...Object.values(favorites)].find(x=>x.id===id);if(!r)return;if(favorites[id])delete favorites[id];else favorites[id]=r;try{localStorage.setItem('homeplate-favorites-v2',JSON.stringify(favorites));}catch{alert('Browser storage is unavailable. Favorites will last only for this visit.');}if(saved)renderSaved();else document.querySelectorAll('[data-save]').forEach(btn=>{if(btn.dataset.save===id){btn.textContent=favorites[id]?'♥ Saved':'♡ Save recipe';btn.setAttribute('aria-pressed',String(!!favorites[id]));}});});
const restaurant=$('#restaurant-dish');
if(restaurant){
 const collection=RECIPES.filter(r=>r.restaurant);
 restaurant.replaceChildren(new Option('All restaurants','All'));
 [...new Set(collection.map(r=>r.restaurant))].sort().forEach(name=>restaurant.add(new Option(name,name)));
 const update=()=>{const result=$('#restaurant-result');if(result)result.innerHTML=collection.filter(r=>restaurant.value==='All'||r.restaurant===restaurant.value).map(card).join('');};
 restaurant.addEventListener('change',update);update();
}

// One disclaimer per page, in the existing footer.
const footer=document.querySelector(".footer-inner") || document.querySelector("footer");
if(footer && !footer.querySelector("[data-restaurant-disclaimer]")){const note=document.createElement("small");note.dataset.restaurantDisclaimer="true";note.textContent="Restaurant-inspired recipes are independently created and are not affiliated with or endorsed by the restaurants.";footer.append(note);}

setupPhotos();

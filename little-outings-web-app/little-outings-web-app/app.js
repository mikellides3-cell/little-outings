/* Pame app logic. Places and ideas live in data.js. */
(function(){
var INK='#16302B';
var st='stroke="'+INK+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"';
function eye(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+(r||2.4)+'" fill="'+INK+'"/>';}
function p(d,extra){return '<path d="'+d+'" '+(extra||st)+'/>';}
var FACES={
 bouncy:eye(17,20)+eye(31,20)+p('M14 27h20a10 10 0 0 1-20 0z','fill="'+INK+'"'),
 calm:p('M13 21q4 3 8 0')+p('M27 21q4 3 8 0')+p('M18 30q6 4 12 0'),
 curious:eye(17,21)+eye(31,20,3.6)+p('M27 12q4-3 8 0')+'<circle cx="24" cy="33" r="3" '+st+'/>',
 creative:eye(17,20)+p('M27 21q4-4 8 0')+p('M15 28q9 9 18 0'),
 adventurous:eye(17,21)+eye(31,21)+p('M12 14l8 3')+p('M36 14l-8 3')+p('M15 28h18q-9 9-18 0z','fill="'+INK+'"'),
 silly:p('M13 18l7 3-7 3')+eye(31,21)+p('M15 28h18')+p('M21 28v5a4 4 0 0 0 8 0v-5z','fill="#E8503A" stroke="'+INK+'" stroke-width="2"'),
 tired:p('M13 21h8')+p('M27 21h8')+p('M17 34q7-5 14 0'),
 sociable:eye(17,20)+eye(31,20)+p('M14 27q10 10 20 0')+'<circle cx="11" cy="28" r="3" fill="#E8503A" fill-opacity=".55"/><circle cx="37" cy="28" r="3" fill="#E8503A" fill-opacity=".55"/>'
};
function face(id){return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#fff" fill-opacity=".5" stroke="'+INK+'" stroke-width="2.5"/>'+FACES[id]+'</svg>';}

var ICON={
 out:'<circle cx="12" cy="9" r="6"/><path d="M12 15v6M9 21h6"/>',
 animals:'<circle cx="7" cy="10" r="1.8"/><circle cx="12" cy="7" r="1.8"/><circle cx="17" cy="10" r="1.8"/><path d="M12 12c-3 0-5 2.5-5 5 0 1.500 1.200 2 2.500 2 1 0 1.500-.5 2.500-.5s1.500.5 2.500.5c1.300 0 2.500-.5 2.500-2 0-2.500-2-5-5-5z"/>',
 play:'<path d="M12 3l2.600 5.600 6 .8-4.400 4.200 1.100 6-5.300-3-5.300 3 1.100-6L3.400 9.400l6-.8z"/>',
 sport:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.600 5.600c3 3.500 3 9.300 0 12.800M18.400 5.600c-3 3.500-3 9.300 0 12.800"/>',
 water:'<path d="M3 9c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/>',
 science:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.800 3h10.400a2 2 0 0 0 1.800-3l-5-9V3M7.500 15h9"/>',
 history:'<path d="M5 21V8L4 7V3h3v2h3V3h4v2h3V3h3v4l-1 1v13zM10 21v-5a2 2 0 0 1 4 0v5"/>',
 arts:'<path d="M4 20c0-3 1.500-4 3.500-4S10 17.500 10 19s-2 2-6 1zM9.500 15.500L19 4l1.500 1.500L11 16.500"/>',
 music:'<path d="M9 18V5l10-2v13"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="16" r="2.500"/>',
 stories:'<path d="M12 6c-2-1.500-5-2-8-1.500v13c3-.5 6 0 8 1.500 2-1.500 5-2 8-1.500v-13c-3-.5-6 0-8 1.500zM12 6v13"/>',
 food:'<path d="M7 11a5 5 0 0 1 10 0zM7.500 11L12 21l4.500-10"/>',
 pin:'<path d="M12 21c-5-6-7-9-7-12a7 7 0 0 1 14 0c0 3-2 6-7 12z"/><circle cx="12" cy="9" r="2.500"/>',
 route:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
 people:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.500 2.500-6 6-6s6 2.500 6 6"/><circle cx="17.500" cy="9.500" r="2.200"/><path d="M16 14.200c3 .1 5 2.300 5 5.800"/>',
 child:'<circle cx="12" cy="7" r="3.500"/><path d="M6 21c0-4 2.500-7 6-7s6 3 6 7M9.500 3.500C10 2.500 11 2 12 2"/>',
 cake:'<path d="M4 21v-8h16v8zM4 17c2 1.500 4 1.500 6 0s4-1.500 6 0 2.700 1.200 4 0M12 13V9M12 6.500c-1-1-1-2 0-3.500 1 1.500 1 2.500 0 3.500z"/>',
 smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c2.300 2.700 5.700 2.700 8 0M9 9.500v.5M15 9.500v.5"/>',
 tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.500" cy="8.500" r="1.500"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="M15 9.500c-.5-1-1.600-1.500-3-1.500-1.700 0-3 .8-3 2s1 1.700 3 2 3 .8 3 2-1.300 2-3 2c-1.400 0-2.500-.5-3-1.500M12 6v2M12 16v2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>',
 calendar:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',
 heart:'<path d="M12 20S4 15 4 9.500A4.200 4.200 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.500C20 15 12 20 12 20z"/>'
};
function ico(n){return ICON[n]?'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+ICON[n]+'</svg>':'';}
var MOODS=[
 ['bouncy','Lots of energy','#FFC93C'],['calm','Calm and cosy','#A9D3F2'],['curious','Curious','#8FDDBE'],['creative','Crafty','#F7A8D0'],
 ['adventurous','Up for adventure','#FFA25C'],['silly','Silly','#CDE86B'],['tired','Tired or grumpy','#CFC6EE'],['sociable','Wants friends','#FFB3A3']];
var GENRES=[['out','Outdoors'],['animals','Animals'],['play','Play parks and rides'],['sport','Sport and movement'],['water','Water play'],['science','Science'],['history','History and culture'],['arts','Arts and crafts'],['music','Music and dance'],['stories','Stories and theatre'],['food','Food']];
var BASES=[['nic','Nicosia',35.1856,33.3823],['lim','Limassol',34.7071,33.0226],['lar','Larnaca',34.9003,33.6232],['paf','Paphos',34.7754,32.4245],['fam','Ayia Napa and Protaras',34.9887,34.0010],['tro','Troodos',34.9226,32.8800]];
var BANDS={a:[2,3],b:[4,6],c:[7,10]};
/* Kinds of place fetched live from OpenStreetMap, anywhere in the world.
   key: label, genre, moods, minAge, maxAge, setting, minutes, typical cost per adult, per child, flat, blurb */
var TYPES={
 playground:['Playground','out','bouncy silly sociable',2,10,'o',60,0,0,0,'Slides, swings and room to burn it all off.'],
 park:['Park','out','calm bouncy sociable tired',2,10,'o',90,0,0,0,'Open space for a run, a ball or a picnic.'],
 library:['Library','stories','calm tired curious',2,8,'i',60,0,0,0,'Look for the children\'s corner and read one book before you leave.'],
 ice_cream:['Ice cream','food','tired silly',2,10,'i',30,3,3,0,'A short trip with one clear prize at the end.'],
 cinema:['Cinema','stories','tired calm',4,10,'i',120,8,7,0,'Morning screenings are usually cheaper and quieter.'],
 pool:['Swimming pool','water','bouncy calm',2,10,'i',120,6,4,0,'Splash time that also guarantees a good nap.'],
 zoo:['Zoo','animals','curious adventurous calm',2,10,'o',180,15,10,0,'Pick five animals to find so the day has a mission.'],
 aquarium:['Aquarium','animals','calm curious tired',2,10,'i',90,14,8,0,'Dim, quiet and hypnotic. Good for frayed tempers.'],
 theme_park:['Theme park','play','silly bouncy adventurous',3,10,'o',240,30,25,0,'Rides and a full day out. Check height limits first.'],
 museum:['Museum','history','curious calm',5,10,'i',90,6,3,0,'Choose one room and do it properly rather than all of it.'],
 water_park:['Water park','water','bouncy silly adventurous',3,10,'o',240,30,22,0,'Slides and pools. Go early and claim shade.'],
 miniature_golf:['Mini golf','play','silly sociable',4,10,'o',60,8,6,0,'Low stakes, lots of giggles, everyone can play.'],
 bowling_alley:['Bowling','play','silly sociable',5,10,'i',90,7,7,0,'Ask for bumpers and a ramp for the little ones.'],
 trampoline_park:['Trampoline park','sport','bouncy adventurous',4,10,'i',90,0,14,0,'An hour of jumping does the work of a whole afternoon.'],
 indoor_play:['Indoor play centre','play','bouncy silly sociable tired',2,8,'i',120,2,9,0,'Padded climbing and ball pits, with a seat for you.'],
 ice_rink:['Ice rink','sport','bouncy adventurous sociable',5,10,'i',90,10,9,0,'Ask for a skating aid for first-timers.'],
 nature_reserve:['Nature reserve','out','adventurous curious calm',4,10,'o',120,0,0,0,'Paths, wildlife and things to spot along the way.'],
 theatre:['Theatre','stories','silly curious calm',4,10,'i',90,10,8,0,'Look for a children\'s show before you go.'],
 planetarium:['Planetarium','science','curious calm',5,10,'i',75,9,6,0,'Stars and planets on a dome overhead.'],
 castle:['Castle','history','adventurous curious',5,10,'o',90,6,3,0,'Walls to walk and stories of who lived there.'],
 archaeological_site:['Ancient site','history','adventurous curious',6,10,'o',75,4,2,0,'Ruins to explore. Often little shade.'],
 beach:['Beach','water','calm bouncy adventurous',2,10,'o',180,0,0,5,'Sand, water and nothing on the clock.'],
 garden:['Botanical garden','out','calm curious',2,10,'o',90,4,2,0,'Slow paths and big leaves.']
};
function classify(t){
 var l=t.leisure,to=t.tourism,am=t.amenity,h=t.historic;
 if(l==='playground')return'playground';
 if(to==='zoo'||to==='aquarium'||to==='theme_park'||to==='museum')return to;
 if(l==='water_park'||l==='miniature_golf'||l==='bowling_alley'||l==='trampoline_park'||l==='indoor_play'||l==='ice_rink'||l==='nature_reserve')return l;
 if(am==='planetarium'||am==='theatre'||am==='library'||am==='ice_cream'||am==='cinema')return am;
 if(h==='castle'||h==='fort')return'castle';
 if(h==='archaeological_site')return'archaeological_site';
 if(t.natural==='beach')return'beach';
 if(l==='garden')return'garden';
 if(l==='swimming_pool'||(l==='sports_centre'&&/swimming/.test(t.sport||'')))return'pool';
 if(l==='park')return'park';
 return null;
}
function liveVenue(id,name,town,lat,lng,key,free,web){
 var T=TYPES[key];if(!T)return null;
 return{kind:'v',live:true,key:key,id:id,name:name||T[0],town:town||'',lat:lat,lng:lng,g:T[1],moods:T[2].split(' '),min:T[3],max:T[4],set:T[5],mins:T[6],
  a:free?0:T[7],k:free?0:T[8],f:free?0:T[9],free:!!free,ok:false,blurb:T[10],note:'Found on the live map. Check it suits your children and is open.',web:web||'',jit:Math.random()};
}
function overpassQuery(o,r){
 var p=','+o.lat.toFixed(3)+','+o.lng.toFixed(3)+')',a='(around:'+Math.min(r,6)*1000+p,b='(around:'+Math.min(r,40)*1000+p;
 return '[out:json][timeout:25];('+
  'nwr'+a+'[leisure=playground][access!=private];'+
  'nwr'+a+'[leisure=park][name];'+
  'nwr'+a+'[amenity~"^(library|ice_cream|cinema)$"][name];'+
  'nwr'+a+'[leisure=swimming_pool][name][access!~"^(private|no)$"];'+
  'nwr'+a+'[leisure=sports_centre][sport~"swimming"][name];'+
  'nwr'+b+'[tourism~"^(zoo|aquarium|theme_park|museum)$"][name];'+
  'nwr'+b+'[leisure~"^(water_park|miniature_golf|bowling_alley|trampoline_park|indoor_play|ice_rink|nature_reserve)$"][name];'+
  'nwr'+b+'[amenity~"^(theatre|planetarium)$"][name];'+
  'nwr'+b+'[historic~"^(castle|fort|archaeological_site)$"][name];'+
  'nwr'+b+'[natural=beach][name];'+
  'nwr'+b+'[leisure=garden]["garden:type"=botanical][name];'+
  ');out tags center 600;';
}
function norm(s){return String(s||'').toLowerCase().replace(/[^a-z0-9\u0370-\u03ff]+/g,' ').trim();}
function parseLive(json,curated){
 var out=[],seen={};
 ((json&&json.elements)||[]).forEach(function(e){
  var t=e.tags||{},key=classify(t);if(!key)return;
  var lat=e.lat!=null?e.lat:(e.center&&e.center.lat),lng=e.lon!=null?e.lon:(e.center&&e.center.lon);if(lat==null||lng==null)return;
  var name=t['name:en']||t.name||'',n=norm(name);
  if(n&&curated.some(function(c){return c.indexOf(n)>=0||n.indexOf(c)>=0;}))return;
  var dk=key+'|'+(n||(lat.toFixed(3)+','+lng.toFixed(3)));if(seen[dk])return;seen[dk]=1;
  var web=t.website||t['contact:website']||'';
  var v=liveVenue('osm-'+e.type+'-'+e.id,name,t['addr:city']||t['addr:suburb']||'',lat,lng,key,t.fee==='no',/^https:\/\//.test(web)?web:'');
  if(v)out.push(v);
 });
 return out;
}

var VENUES=(window.PAME_VENUES||[]).map(function(r){return{kind:'v',id:r[0],name:r[1],town:r[2],lat:r[4],lng:r[5],g:r[6],moods:r[7].split(' '),min:r[8],max:r[9],set:r[10],mins:r[11],a:r[12],k:r[13],f:r[14],ok:!!r[15],blurb:r[16],note:r[17],jit:Math.random()};});
var IDEAS=(window.PAME_IDEAS||[]).map(function(r){return{kind:'i',id:r[0],name:r[1],g:r[2],moods:r[3].split(' '),min:r[4],max:r[5],set:r[6],mins:r[7],a:r[8],k:r[9],f:r[10],q:r[11],blurb:r[12],bring:r[13],ok:false,jit:Math.random()};});
var BYID={};VENUES.concat(IDEAS).forEach(function(a){BYID[a.id]=a;});
var GNAME={};GENRES.forEach(function(g){GNAME[g[0]]=g[1];});
var MCOL={};MOODS.forEach(function(m){MCOL[m[0]]=m[2];});

var S={base:'nic',useGps:false,place:{},cur:'€',live:{},radius:15,adults:2,kids:1,ages:['a'],mood:'bouncy',genres:[],budget:25,time:0,setting:'any',saved:[],done:[],month:100};
var here=null,offset=0,sample=null,busy=false,installEvt=null,LIVE=[],liveKey='',liveCache={},liveState='';
var $=function(id){return document.getElementById(id);};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function save(){try{localStorage.setItem('pame.v2',JSON.stringify(S));}catch(e){}}
function load(){try{var d=JSON.parse(localStorage.getItem('pame.v2')||'null');return d&&typeof d==='object'?d:{};}catch(e){return{};}}
function ym(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1);}
function money(n){return S.cur+(n%1?n.toFixed(2):n);}
function cost(a){return a.a*S.adults+a.k*S.kids+a.f;}
function dur(m){if(m<60)return m+' minutes';var h={60:'1 hour',75:'1¼ hours',90:'1½ hours',120:'2 hours',180:'3 hours',240:'half a day'};return h[m]||Math.round(m/60)+' hours';}
function group(){return S.adults+(S.adults===1?' adult':' adults')+' and '+S.kids+(S.kids===1?' child':' children');}
function base(){return BASES.filter(function(b){return b[0]===S.base;})[0]||BASES[0];}
function typed(){return S.place&&typeof S.place.lat==='number'?S.place:null;}
function origin(){return here||typed()||{lat:base()[2],lng:base()[3]};}
function placeName(){return here?'you':typed()?typed().name:base()[1];}
function areaName(){return here?'':typed()?typed().name:base()[1]+', Cyprus';}
function inCyprus(o){return o.lat>34.5&&o.lat<35.75&&o.lng>32.2&&o.lng<34.7;}
function km(a){var o=origin(),R=6371,r=Math.PI/180,dl=(a.lat-o.lat)*r,dg=(a.lng-o.lng)*r,x=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(o.lat*r)*Math.cos(a.lat*r)*Math.sin(dg/2)*Math.sin(dg/2);return 2*R*Math.asin(Math.sqrt(x));}
function dirUrl(a){return 'https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(a.live?a.lat.toFixed(5)+','+a.lng.toFixed(5):a.name+', '+a.town+', Cyprus');}
function searchUrl(a){return 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(a.q+(here?' near me':' near '+areaName()));}
function ageOk(a){var bs=S.ages.length?S.ages:['a','b','c'];return bs.some(function(b){return a.min<=BANDS[b][1]&&a.max>=BANDS[b][0];});}
function isDone(id){return S.done.some(function(d){return d.id===id;});}

function fits(a,useGenre){
 if(S.mood&&a.moods.indexOf(S.mood)<0)return false;
 if(!ageOk(a))return false;
 if(cost(a)>S.budget)return false;
 if(S.time&&a.mins>S.time)return false;
 if(S.setting==='in'&&a.set==='o')return false;
 if(S.setting==='out'&&a.set!=='o')return false;
 if(useGenre&&S.genres.length&&S.genres.indexOf(a.g)<0)return false;
 return true;
}
/* Returns {list, note}. Real places come first, nearest first, with one general idea after every two places. */
function pick(){
 var note='',useGenre=true;
 var cy=inCyprus(origin()),pool=(cy?VENUES:[]).concat(LIVE);
 var v=pool.filter(function(a){return fits(a,true);}),ideas=IDEAS.filter(function(a){return fits(a,true);});
 if(!v.length&&!ideas.length&&S.genres.length){useGenre=false;v=pool.filter(function(a){return fits(a,false);});ideas=IDEAS.filter(function(a){return fits(a,false);});if(v.length||ideas.length)note='Nothing matches that genre with these settings. Here are the closest ideas for this mood.';}
 v.forEach(function(a){a.d=km(a);});
 var near=v.filter(function(a){return a.d<=S.radius;});
 if(!near.length&&v.length&&cy){near=v.slice().sort(function(x,y){return x.d-y.d;}).slice(0,4);if(!note)note='No listed place within '+S.radius+' km fits. These are the nearest that do.';}
 near.sort(function(x,y){return (isDone(x.id)-isDone(y.id))||(x.d-y.d);});
 /* Nearest first, but one of each kind before a second of any kind, so the first page is not three playgrounds. */
 var groups={},order=[],mixed=[],gi=0,more=true;
 near.forEach(function(a){var k=a.live?a.key:a.id;if(!groups[k]){groups[k]=[];order.push(k);}groups[k].push(a);});
 while(more){more=false;order.forEach(function(k){if(groups[k][gi]){mixed.push(groups[k][gi]);more=true;}});gi++;}
 near=mixed;
 ideas.sort(function(x,y){return (isDone(x.id)-isDone(y.id))||(x.jit-y.jit);});
 var out=[],i=0,j=0;
 while(i<near.length||j<ideas.length){if(i<near.length)out.push(near[i++]);if(i<near.length)out.push(near[i++]);if(j<ideas.length)out.push(ideas[j++]);}
 return{list:out,note:note};
}
function priceLabel(a){var c=cost(a);if(a.ok)return c?money(c):'Free';if(a.live)return c?'typically '+money(c):(a.free?'Free':'Usually free');return c?'about '+money(c):(a.kind==='v'?'Usually free':'Free');}
function card(a){
 var c=cost(a),saved=S.saved.indexOf(a.id)>=0,done=S.done.some(function(d){return d.id===a.id&&d.ym===ym();});
 var where=a.set==='h'?'At home':a.set==='i'?'Indoors':'Outdoors';
 var dist=a.d!=null?a.d:km(a),dtxt=dist<1?'under 1 km':Math.round(dist)+' km';
 var sub=a.kind==='v'?'<p class="where">'+(a.live?esc(TYPES[a.key][0])+(a.town?' · '+esc(a.town):''):esc(a.town))+' · '+dtxt+' from '+esc(placeName())+'</p>':'<p class="where">Idea for anywhere</p>';
 var extra=a.kind==='v'?(a.note?'<br><b>Good to know:</b> '+esc(a.note):''):'<br><b>Bring:</b> '+esc(a.bring);
 var go=a.kind==='v'?'<a class="btn go" target="_blank" rel="noopener" href="'+esc(dirUrl(a))+'">Directions</a>'+(a.web?'<a class="btn" target="_blank" rel="noopener" href="'+esc(a.web)+'">Website</a>':''):(a.q?'<a class="btn go" target="_blank" rel="noopener" href="'+esc(searchUrl(a))+'">Find one near '+esc(placeName()==='you'?'me':placeName())+'</a>':'');
 return '<article class="idea" style="--mc:'+(MCOL[S.mood]||'var(--sun)')+'">'+
  '<div class="meta"><span class="tag">'+ico(a.g)+esc(GNAME[a.g]||'')+'</span><span class="tag">'+where+'</span>'+(a.ok&&c?'<span class="tag ok">Price checked</span>':'')+(a.live?'<span class="tag">Live map</span>':'')+
  '<span class="price'+(c?'':' free')+'">'+priceLabel(a)+'</span></div>'+
  '<h3>'+esc(a.name)+'</h3>'+sub+'<p>'+esc(a.blurb)+'</p>'+
  '<p class="facts"><b>Ages '+a.min+' to '+a.max+'</b> · '+dur(a.mins)+(c?' · for '+group():'')+extra+'</p>'+
  '<div class="acts">'+go+
  '<button type="button" class="btn" data-act="save" data-id="'+a.id+'" aria-pressed="'+saved+'">'+(saved?'Saved':'Save')+'</button>'+
  '<button type="button" class="btn" data-act="done" data-id="'+a.id+'" aria-pressed="'+done+'">'+(done?'Done this month':'We did this')+'</button></div></article>';
}
function press(box,attr,test){[].forEach.call(box.querySelectorAll('['+attr+']'),function(b){b.setAttribute('aria-pressed',String(test(b.getAttribute(attr))));});}
function render(){
 $('adultsOut').textContent=S.adults;$('kidsOut').textContent=S.kids;
 press($('bases'),'data-base',function(v){return !here&&!typed()&&S.base===v;});
 [].forEach.call($('budget').querySelectorAll('[data-b]'),function(b){var v=+b.getAttribute('data-b');if(v>0&&v<999)b.textContent='Up to '+S.cur+v;});
 $('cur').value=S.cur;$('monthLab').textContent='Monthly limit in '+S.cur;
 $('liveMsg').textContent=liveState;
 press($('radius'),'data-r',function(v){return S.radius===+v;});
 press($('ages'),'data-age',function(v){return S.ages.indexOf(v)>=0;});
 press($('moods'),'data-mood',function(v){return S.mood===v;});
 press($('genres'),'data-g',function(v){return S.genres.indexOf(v)>=0;});
 press($('budget'),'data-b',function(v){return S.budget===+v;});
 press($('time'),'data-t',function(v){return S.time===+v;});
 press($('setting'),'data-s',function(v){return S.setting===v;});
 $('gpsBtn').setAttribute('aria-pressed',String(!!here));
 $('gpsBtn').textContent=here?'Using my location':'Use my location';
 var r=pick(),list=r.list;
 var mood=MOODS.filter(function(m){return m[0]===S.mood;})[0];
 $('ideasH').textContent=mood?'Ideas for '+mood[1].toLowerCase():'Ideas for today';
 if(!list.length){$('ideas').innerHTML='<p class="empty">Nothing fits all of that. Try a higher budget, more time, or the Either weather option.</p>';$('shuffle').hidden=true;}
 else{if(offset>=list.length)offset=0;$('ideas').innerHTML=(r.note?'<p class="empty">'+esc(r.note)+'</p>':'')+list.slice(offset,offset+3).map(card).join('');$('shuffle').hidden=list.length<=3;}
 $('saved').innerHTML=S.saved.filter(function(id){return BYID[id];}).length?S.saved.filter(function(id){return BYID[id];}).map(function(id){var a=BYID[id];
  var link=a.kind==='v'?dirUrl(a):(a.q?searchUrl(a):'');
  return '<div class="srow"><span>'+esc(a.name)+' <small>'+(a.kind==='v'?esc(a.town)+' · ':'')+priceLabel(a)+'</small></span><span class="acts">'+(link?'<a class="btn" target="_blank" rel="noopener" href="'+esc(link)+'">Map</a>':'')+'<button type="button" class="btn" data-act="save" data-id="'+id+'">Remove</button></span></div>';}).join(''):'<p class="empty">Tap Save on any idea to keep it here for the weekend.</p>';
 var month=S.done.filter(function(d){return d.ym===ym();}),spent=month.reduce(function(t,d){return t+d.cost;},0),n=month.length;
 var fill=$('barFill');fill.style.width=(S.month>0?Math.min(100,spent/S.month*100):(spent?100:0))+'%';fill.className=spent>S.month?'over':'';
 $('purseText').textContent=n?(money(spent)+' spent on '+n+(n===1?' outing':' outings')+' this month. '+(spent>S.month?money(spent-S.month)+' over the limit.':money(S.month-spent)+' left.')):'Tap We did this on an idea and its cost is counted here.';
 $('liveLink').href='https://www.google.com/search?q='+encodeURIComponent('family events for kids this week '+(areaName()||'near me'));
 save();
}
function change(fn){fn();offset=0;render();ensureLive();}

/* Live places from OpenStreetMap. Results are kept per area for this visit so moving between filters does not refetch. */
var OVERPASS=['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter'];
function fetchJson(url,opts,ms){var c=new AbortController(),t=setTimeout(function(){c.abort();},ms);opts=opts||{};opts.signal=c.signal;
 return fetch(url,opts).then(function(r){clearTimeout(t);if(!r.ok)throw new Error('status '+r.status);return r.json();},function(e){clearTimeout(t);throw e;});}
function ensureLive(){
 var o=origin(),r=Math.min(S.radius,40),key=o.lat.toFixed(2)+','+o.lng.toFixed(2)+','+r;
 if(key===liveKey)return;liveKey=key;
 if(liveCache[key]){LIVE=liveCache[key];liveState=LIVE.length+' places found on the live map near '+placeName()+'.';rehydrate();render();return;}
 LIVE=[];
 if(window.claude||typeof fetch!=='function'){liveState='Live map places load on the public site. This preview shows the hand-picked Cyprus list and general ideas.';render();return;}
 liveState='Looking for places near '+placeName()+'…';render();
 var body='data='+encodeURIComponent(overpassQuery(o,r)),opts=function(){return{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:body};};
 fetchJson(OVERPASS[0],opts(),30000).catch(function(){return fetchJson(OVERPASS[1],opts(),30000);}).then(function(json){
  if(key!==liveKey)return;
  var cur=inCyprus(o)?VENUES.map(function(v){return norm(v.name);}):[];
  LIVE=liveCache[key]=parseLive(json,cur);rehydrate();
  liveState=LIVE.length?LIVE.length+' places found on the live map near '+placeName()+'.':'The live map has no family places listed near '+placeName()+'. Try a wider distance.';render();
 }).catch(function(){
  if(key!==liveKey)return;liveKey='';
  liveState='The live map did not answer. Showing general ideas for now. Change the distance to try again.';render();
 });
}
/* Saved and done items that came from the live map are kept as small records so they still show after a reload. */
function rehydrate(){
 LIVE.forEach(function(a){BYID[a.id]=a;});
 Object.keys(S.live||{}).forEach(function(id){if(BYID[id])return;var r=S.live[id],v=liveVenue(id,r.n,r.t,r.la,r.lo,r.k,r.f,r.w);if(v)BYID[id]=v;});
}
function remember(a){if(a&&a.live)S.live[a.id]={n:a.name,t:a.town,la:a.lat,lo:a.lng,k:a.key,f:a.free,w:a.web};}
function toggle(arr,v){var i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else arr.push(v);}

$('moods').innerHTML=MOODS.map(function(m){return '<button type="button" class="mood" data-mood="'+m[0]+'" style="background:'+m[2]+'">'+face(m[0])+'<span>'+m[1]+'</span></button>';}).join('');
$('genres').innerHTML=GENRES.map(function(g){return '<button type="button" class="chip" data-g="'+g[0]+'">'+ico(g[0])+g[1]+'</button>';}).join('');
$('bases').innerHTML=BASES.map(function(b){return '<button type="button" class="chip" data-base="'+b[0]+'">'+b[1]+'</button>';}).join('');
$('checked').textContent=window.DATA_CHECKED||'';
[].forEach.call(document.querySelectorAll('[data-ico]'),function(n){n.insertAdjacentHTML('afterbegin',ico(n.getAttribute('data-ico')));});
$('count').textContent=VENUES.length;

function on(id,attr,fn){$(id).addEventListener('click',function(e){var b=e.target.closest('['+attr+']');if(b)change(function(){fn(b.getAttribute(attr));});});}
on('moods','data-mood',function(v){S.mood=S.mood===v?'':v;});
on('genres','data-g',function(v){toggle(S.genres,v);});
on('ages','data-age',function(v){toggle(S.ages,v);});
on('budget','data-b',function(v){S.budget=+v;});
on('time','data-t',function(v){S.time=+v;});
on('setting','data-s',function(v){S.setting=v;});
on('radius','data-r',function(v){S.radius=+v;});
on('bases','data-base',function(v){S.base=v;S.useGps=false;S.place={};here=null;$('gpsMsg').textContent='';$('town').value='';});
$('cur').addEventListener('change',function(e){S.cur=e.target.value;render();});
function findTown(){
 var q=$('town').value.trim(),msg=$('gpsMsg');if(!q)return;
 if(window.claude||typeof fetch!=='function'){msg.textContent='Town search works on the public site. In this preview, pick a town below.';return;}
 msg.textContent='Looking up '+q+'…';
 fetchJson('https://nominatim.openstreetmap.org/search?format=json&limit=1&q='+encodeURIComponent(q),{headers:{'Accept':'application/json'}},15000).then(function(res){
  if(!res||!res.length){msg.textContent='Could not find that place. Try adding the country.';return;}
  var name=String(res[0].display_name||q).split(',').slice(0,2).join(',').trim();
  S.place={lat:+res[0].lat,lng:+res[0].lon,name:name};here=null;S.useGps=false;msg.textContent='';offset=0;render();ensureLive();
 }).catch(function(){msg.textContent='The town lookup did not answer. Try again in a moment, or use your location.';});
}
$('townGo').addEventListener('click',findTown);
$('town').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();findTown();}});
[['adultsMinus','adults',-1,1,4],['adultsPlus','adults',1,1,4],['kidsMinus','kids',-1,1,6],['kidsPlus','kids',1,1,6]].forEach(function(c){
 $(c[0]).addEventListener('click',function(){change(function(){S[c[1]]=Math.max(c[3],Math.min(c[4],S[c[1]]+c[2]));});});});
$('month').addEventListener('input',function(e){S.month=Math.max(0,+e.target.value||0);render();});
$('surprise').addEventListener('click',function(){change(function(){var o=MOODS.filter(function(m){return m[0]!==S.mood;});S.mood=o[Math.floor(Math.random()*o.length)][0];IDEAS.forEach(function(a){a.jit=Math.random();});});});
$('shuffle').addEventListener('click',function(){offset+=3;render();});
function act(e){var b=e.target.closest('[data-act]');if(!b)return;var id=b.getAttribute('data-id'),a=BYID[id];if(!a)return;
 remember(a);
 if(b.getAttribute('data-act')==='save')toggle(S.saved,id);
 else{var i=-1;S.done.forEach(function(d,k){if(d.id===id&&d.ym===ym())i=k;});if(i>=0)S.done.splice(i,1);else S.done.push({id:id,cost:cost(a),ym:ym()});}
 render();}
$('ideas').addEventListener('click',act);$('saved').addEventListener('click',act);

// Location
function nearestBase(o){var best=BASES[0],bd=1e9;BASES.forEach(function(b){var d=Math.abs(b[2]-o.lat)+Math.abs(b[3]-o.lng);if(d<bd){bd=d;best=b;}});return best[0];}
function locate(quiet){
 var msg=$('gpsMsg');
 if(!navigator.geolocation){if(!quiet)msg.textContent='This browser cannot share a location. Pick your nearest town instead.';return;}
 if(!quiet)msg.textContent='Finding you…';
 try{navigator.geolocation.getCurrentPosition(function(pos){
  here={lat:pos.coords.latitude,lng:pos.coords.longitude};S.useGps=true;if(inCyprus(here))S.base=nearestBase(here);msg.textContent='';offset=0;render();ensureLive();
 },function(){here=null;S.useGps=false;if(!quiet)msg.textContent='Location is switched off or blocked. Type your town instead.';render();},{maximumAge:600000,timeout:10000});}
 catch(e){if(!quiet)msg.textContent='Location is not available here. Type your town instead.';}
}
$('gpsBtn').addEventListener('click',function(){if(here){here=null;S.useGps=false;render();ensureLive();}else locate(false);});

// Add to home screen
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();installEvt=e;$('installBtn').hidden=false;});
$('installBtn').addEventListener('click',function(){if(!installEvt)return;installEvt.prompt();installEvt=null;$('installBtn').hidden=true;});

// Event search with Claude, only where the page runs inside Claude and web search is offered
function el(tag,text,cls){var n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n;}
function safeUrl(u){return typeof u==='string'&&/^https:\/\//.test(u)?u:null;}
function showEvents(items,sources){
 var out=$('liveOut');out.textContent='';
 if(!items.length){out.appendChild(el('p','No dated family events turned up for this week. Try the web search button, or a bigger town nearby.','hint'));}
 items.slice(0,6).forEach(function(it){
  var d=el('div',null,'ev');d.appendChild(el('h3',String(it.title||'Event')));
  var bits=[it.when,it.where,it.cost,it.ages].filter(Boolean).map(String).join(' · ');if(bits)d.appendChild(el('p',bits,'facts'));
  if(it.why)d.appendChild(el('p',String(it.why)));
  var u=safeUrl(it.url);if(u){var a=el('a','Details and booking');a.href=u;a.target='_blank';a.rel='noopener';d.appendChild(a);}
  out.appendChild(d);});
 var src=(sources||[]).filter(function(s){return safeUrl(s.url);}).slice(0,5);
 if(src.length){var box=el('div',null,'src ev');box.appendChild(el('span','Found on:'));src.forEach(function(s){var a=el('a',String(s.title||s.url));a.href=s.url;a.target='_blank';a.rel='noopener';box.appendChild(a);});out.appendChild(box);}
 if(items.length)out.appendChild(el('p','Dates and prices come from the web. Check the organiser\'s page before you go.','hint'));
}
$('liveBtn').addEventListener('click',function(){
 if(!sample||busy)return;busy=true;var out=$('liveOut'),town=areaName()||base()[1]+', Cyprus';out.textContent='';out.appendChild(el('p','Searching for events near '+town+'. This takes up to a minute.','hint'));
 var mood=MOODS.filter(function(m){return m[0]===S.mood;})[0],bs=(S.ages.length?S.ages:['a','b','c']).map(function(b){return BANDS[b].join(' to ');}).join(', ');
 var prompt='Today is '+new Date().toDateString()+'. Search the web for real family events and activities for children aged '+bs+' taking place in or near '+town+' during the next 7 days.'+
  (mood?' The children are in this mood: '+mood[1]+'.':'')+(S.genres.length?' Preferred genres: '+S.genres.map(function(g){return GNAME[g];}).join(', ')+'.':'')+
  (S.budget<999?' Total budget for '+group()+' is about '+S.budget+' euros'+(S.budget===0?', so free events only':'')+'.':'')+(S.setting==='in'?' Indoor only.':S.setting==='out'?' Outdoor preferred.':'')+
  ' Only include events you actually found on a web page, with real dates. Do not invent any. Reply with ONLY a JSON array (no prose, no code fence) of up to 6 objects with string fields: title, when, where, cost, ages, why (one short sentence on why it suits), url (https link to the source page). If you find nothing, reply with [].';
 sample(prompt,{webSearch:true,cache:false}).then(function(r){
  var t=(r&&r.text)||'',i=t.indexOf('['),j=t.lastIndexOf(']'),items=[];
  try{if(i>=0&&j>i)items=JSON.parse(t.slice(i,j+1));}catch(e){items=[];}
  if(!Array.isArray(items))items=[];showEvents(items,r&&r.sources);
 }).catch(function(err){
  out.textContent='';var code=err&&err.code;
  out.appendChild(el('p',code==='rate_limited'?'Too many searches for now. Wait a few minutes and try again.':code==='not_granted'?'Event search was not allowed for this page. Use the web search button instead.':'The event search did not finish. Try again, or use the web search button.','hint'));
  if(code==='not_granted')$('liveBtn').hidden=true;
 }).then(function(){busy=false;});
});
function initLive(){try{if(!window.claude||!window.claude.use)return;window.claude.use('sample').then(function(s){if(!s)return;return Promise.resolve(s.limits?s.limits():null).then(function(l){if(l&&l.webSearch){sample=s;$('liveBtn').hidden=false;}});}).catch(function(){});}catch(e){}}

function start(d){
 var from=load();[from,d&&d.base!==undefined?d:{}].forEach(function(o){Object.keys(S).forEach(function(k){if(o[k]!==undefined&&typeof o[k]===typeof S[k])S[k]=o[k];});});
 if([5,15,40,100].indexOf(S.radius)<0)S.radius=15;
 if(['€','£','$'].indexOf(S.cur)<0)S.cur='€';
 if(!S.live||typeof S.live!=='object')S.live={};
 $('month').value=S.month;if(typed())$('town').value=typed().name;
 rehydrate();render();initLive();
 if(S.useGps)locate(true);else ensureLive();
 if('serviceWorker' in navigator&&location.protocol==='https:'&&!window.claude){try{navigator.serviceWorker.register('sw.js').catch(function(){});}catch(e){}}
}
var hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)try{hot.snapshot(function(){return S;});}catch(e){}
if(hot&&hot.ready)hot.ready(start);else start((hot&&hot.data)||{});
})();

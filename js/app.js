// App logic (filters, sorting, modals, post ad, installment calculator)
var type="car",savedOnly=false,saved=[];
try{saved=JSON.parse(localStorage.getItem("gh_saved")||"[]")}catch(e){}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function pkr(p){if(p>=1e7)return"PKR "+(p/1e7).toFixed(2)+" crore";if(p>=1e5)return"PKR "+(p/1e5).toFixed(p%1e5?2:0)+" lakh";return"PKR "+p.toLocaleString()}
function fill(){var mk=[];D.forEach(function(d){if(d.type===type&&mk.indexOf(d.make)<0)mk.push(d.make)});
document.getElementById("fMake").innerHTML='<option value="">All makes</option>'+mk.map(function(m){return"<option>"+esc(m)+"</option>"}).join("");
var c=CITIES.map(function(x){return"<option>"+x+"</option>"}).join("");
document.getElementById("fCity").innerHTML='<option value="">All cities</option>'+c;
if(!document.getElementById("pCity").innerHTML)document.getElementById("pCity").innerHTML=c}
function setType(t){type=t;document.querySelectorAll(".tabs button").forEach(function(b){b.classList.toggle("on",b.dataset.t===t)});fill();render()}
function render(){var mk=fMake.value,ct=fCity.value,mp=+fPrice.value,my=+fYear.value,q=fQ.value.toLowerCase().trim();
var r=D.filter(function(d){return d.type===type&&(!mk||d.make===mk)&&(!ct||d.city===ct)&&(!mp||d.price<=mp)&&(!my||d.year>=my)&&(!q||(d.make+" "+d.model).toLowerCase().indexOf(q)>-1)&&(!savedOnly||saved.indexOf(d.id)>-1)});
var s=sort.value;r.sort(function(a,b){return s==="lo"?a.price-b.price:s==="hi"?b.price-a.price:s==="yr"?b.year-a.year:b.id-a.id});
count.textContent=r.length+" "+(type==="car"?"cars":"bikes")+" found"+(savedOnly?" (saved)":"");
grid.innerHTML=r.length?r.map(function(d,i){return'<div class="card" onclick="openD('+d.id+')"><span class="tag">'+(d.id>12?"NEW AD":d.year>=2022?"Like new":"Featured")+'</span><button class="heart'+(saved.indexOf(d.id)>-1?" on":"")+'" onclick="event.stopPropagation();fav('+d.id+')">♥</button><div class="img" style="background:'+d.col+'">'+(d.type==="car"?"🚘":"🏍️")+'</div><div class="b"><h3>'+esc(d.make+" "+d.model)+'</h3><div class="pr">'+pkr(d.price)+'</div><div class="mut">'+d.year+" • "+d.km.toLocaleString()+" km • "+esc(d.city)+'</div></div></div>'}).join(""):'<div class="empty">No listings match your search. Try changing the filters.</div>';
savedBtn.textContent="♥ Saved ("+saved.length+")"}
function fav(id){var i=saved.indexOf(id);i>-1?saved.splice(i,1):saved.push(id);try{localStorage.setItem("gh_saved",JSON.stringify(saved))}catch(e){}render()}
function toggleSaved(){savedOnly=!savedOnly;savedBtn.style.background=savedOnly?"#ffffff33":"";render()}
function emi(p,dp,yrs,rate){var l=p*(1-dp/100),n=yrs*12,r=rate/1200;return r?l*r/(1-Math.pow(1+r,-n)):l/n}
function openD(id){var d=D.filter(function(x){return x.id===id})[0];
detail.innerHTML='<div class="img" style="background:'+d.col+';border-radius:10px">'+(d.type==="car"?"🚘":"🏍️")+'</div><h3 style="margin:10px 0 2px">'+esc(d.make+" "+d.model)+" "+d.year+'</h3><div class="pr">'+pkr(d.price)+'</div><div class="spec"><div>📍 '+esc(d.city)+'</div><div>🛣️ '+Number(d.km).toLocaleString()+' km</div><div>⛽ '+esc(d.fuel)+'</div><div>⚙️ '+esc(d.trans)+'</div></div>'+
'<b>Installment calculator</b><div class="row"><div><label>Down payment %</label><input id="eD" type="number" value="30" oninput="calc('+d.price+')"></div><div><label>Years</label><input id="eY" type="number" value="3" oninput="calc('+d.price+')"></div></div><div class="row"><div><label>Markup % / year</label><input id="eR" type="number" value="14" oninput="calc('+d.price+')"></div><div class="pr" id="eOut" style="align-self:end"></div></div>'+
'<p class="mut">'+esc(d.seller)+' • Always inspect the car and verify documents before paying.</p><a href="tel:'+esc(d.phone)+'"><button class="p">📞 Call '+esc(d.phone)+'</button></a> <button onclick="closeM()">Close</button>';
m1.classList.add("show");calc(d.price)}
function calc(p){eOut.textContent="≈ PKR "+Math.round(emi(p,+eD.value||0,+eY.value||1,+eR.value||0)).toLocaleString()+" / month"}
function openPost(){pErr.textContent="";m2.classList.add("show")}
function closeM(){m1.classList.remove("show");m2.classList.remove("show")}
function submitAd(){var mk=pMake.value.trim(),mo=pModel.value.trim(),y=+pYear.value,pr=+pPrice.value;
if(!mk||!mo||y<1980||y>2027||pr<10000||!pPhone.value.trim()){pErr.textContent="Please fill make, model, year (1980–2027), price and phone.";return}
D.push({id:D.length+1,type:pType.value,make:mk,model:mo,year:y,city:pCity.value,price:pr,km:+pKm.value||0,fuel:"Petrol",trans:"Manual",phone:pPhone.value.trim(),col:COLS[D.length%6],seller:"Individual seller"});
closeM();setType(pType.value);sort.value="new";render();scrollTo({top:300,behavior:"smooth"})}
function toggleTheme(){var r=document.documentElement,dark=getComputedStyle(r).colorScheme==="dark";r.setAttribute("data-theme",dark?"light":"dark")}
fill();render();

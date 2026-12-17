const $=(s,r=document)=>r.querySelector(s);
const E={
  lin:p=>p,
  out:p=>1-Math.pow(1-p,3),
  in:p=>p*p*p,
  io:p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2,
  io4:p=>p<.5?8*p*p*p*p:1-Math.pow(-2*p+2,4)/2,
  expo:p=>p>=1?1:1-Math.pow(2,-10*p),
  back:p=>{const c1=1.3,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)},
  soft:p=>{const c1=.7,c3=c1+1;return 1+c3*Math.pow(p-1,3)+c1*Math.pow(p-1,2)}
};
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const P=(t,a,b,e=E.io)=>e(cl((t-a)/(b-a)));
const L=(a,b,p)=>a+(b-a)*p;
function K(t,ks){if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++){if(t<=ks[i][0]){const[t0,v0]=ks[i-1],[t1,v1,e=E.io]=ks[i];return L(v0,v1,e((t-t0)/(t1-t0)))}}return ks[ks.length-1][1]}
function KV(t,ks){if(t<=ks[0][0])return ks[0].slice(1,4);for(let i=1;i<ks.length;i++){if(t<=ks[i][0]){const a=ks[i-1],b=ks[i],e=b[4]||E.io,p=e((t-a[0])/(b[0]-a[0]));return[L(a[1],b[1],p),L(a[2],b[2],p),L(a[3],b[3],p)]}}const z=ks[ks.length-1];return[z[1],z[2],z[3]]}
const r2=v=>Math.round(v*100)/100;
function st(el,o){for(const k in o){const v=o[k];if(el._s===undefined)el._s={};if(el._s[k]!==v){el.style[k]=v;el._s[k]=v}}}
function tx(el,v){if(el._t!==v){el.textContent=v;el._t=v}}

const FL={
 bs:'<svg viewBox="0 0 20 14" class="flag"><rect width="20" height="14" fill="#002395"/><path d="M5.5 0h9.5v14z" fill="#FECB00"/><g fill="#fff">'+[0,1,2,3,4,5,6].map(i=>`<circle cx="${4.2+i*1.45}" cy="${0.9+i*2.05}" r=".55"/>`).join('')+'</g></svg>',
 de:'<svg viewBox="0 0 20 14" class="flag"><rect width="20" height="4.67" fill="#000"/><rect y="4.67" width="20" height="4.67" fill="#DD0000"/><rect y="9.33" width="20" height="4.67" fill="#FFCE00"/></svg>',
 en:'<svg viewBox="0 0 20 14" class="flag"><rect width="20" height="14" fill="#012169"/><path d="M0 0L20 14M20 0L0 14" stroke="#fff" stroke-width="2.6"/><path d="M0 0L20 14M20 0L0 14" stroke="#C8102E" stroke-width="1"/><path d="M10 0v14M0 7h20" stroke="#fff" stroke-width="4"/><path d="M10 0v14M0 7h20" stroke="#C8102E" stroke-width="2.2"/></svg>'
};
const ARROW='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CHECK=c=>`<svg viewBox="0 0 24 24" width="46" height="46" fill="none" stroke="${c}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const WAI='<svg viewBox="0 0 24 24" width="15" height="15"><path fill="#fff" d="M12 2.2A9.7 9.7 0 0 0 3.6 16.9L2.3 21.7l4.9-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.8 3 .6.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1l-.5-.3z"/></svg>';

/* ---------- GUEST PHONE ---------- */
const I18={
 rate:{bs:'128 recenzija na Googleu',en:'128 reviews on Google',de:'128 Google-Bewertungen'},
 loc:{bs:'Rent a car aerodrom Sarajevo',en:'Car rental Sarajevo Airport',de:'Autovermietung Flughafen Sarajevo'},
 h1a:{bs:'Vaš auto čeka',en:'Your car is waiting',de:'Ihr Auto wartet'},h1b:{bs:'na aerodromu.',en:'at the airport.',de:'am Flughafen.'},
 f1:{bs:'Mjesto preuzimanja',en:'Pickup location',de:'Abholort'},f1v:{bs:'Aerodrom Sarajevo',en:'Sarajevo Airport',de:'Flughafen Sarajevo'},
 f2:{bs:'Datum preuzimanja',en:'Pickup date',de:'Abholdatum'},f3:{bs:'Datum vraćanja',en:'Return date',de:'Rückgabedatum'},ft:{bs:'Vrijeme',en:'Time',de:'Uhrzeit'},
 ph:{bs:'Izaberite datum',en:'Choose a date',de:'Datum wählen'},d1:{bs:'18. dec 2026.',en:'18 Dec 2026',de:'18. Dez. 2026'},d2:{bs:'21. dec 2026.',en:'21 Dec 2026',de:'21. Dez. 2026'},
 btn:{bs:'Pretraži vozila',en:'Search cars',de:'Fahrzeuge suchen'},
 b1:{bs:'Bez depozita',en:'No deposit',de:'Ohne Kaution'},b1s:{bs:'Ne blokiramo novac na vašoj kartici.',en:'Nothing is held on your card.',de:'Wir blockieren kein Geld auf Ihrer Karte.'},
 b2:{bs:'Full kasko',en:'Full cover',de:'Vollkasko'},b2s:{bs:'Svako vozilo je osigurano, uključeno u cijenu.',en:'Every car is insured, included in the price.',de:'Jedes Fahrzeug ist versichert, im Preis inklusive.'}
};
const gui=`
<div class="gs"><span>23:50</span><span style="display:flex;gap:6px;align-items:center"><svg width="17" height="11" viewBox="0 0 17 11"><rect x="0" y="7" width="3" height="4" rx="1" fill="#fff"/><rect x="4.5" y="5" width="3" height="6" rx="1" fill="#fff"/><rect x="9" y="2.5" width="3" height="8.5" rx="1" fill="#fff"/><rect x="13.5" y="0" width="3" height="11" rx="1" fill="#fff"/></svg><i></i></span></div>
<div class="grate"><em>★★★★★</em><b>4,9</b><span data-k="rate"></span></div>
<div class="ghead"><span class="lgw"><img class="lg" src="rac/vr-znak.svg"><span class="ylg" id="ylG"><i>VR</i></span></span><div class="sp"></div><div class="gpill" id="gpill"><span id="gflag">${FL.bs}</span><span id="glang">BS</span><span class="cv"></span><span class="sep"></span><span id="gcur">KM</span><span class="cv"></span></div><div class="gmenu"><b></b><b></b><b></b></div></div>
<div class="gpages">
 <div class="gp" id="gp1">
  <div class="ghero" style="background-image:url(rac/aerodrom-susret.webp)"></div>
  <div class="gloc"><b></b><span data-k="loc"></span></div>
  <div class="gh1 arch"><span data-k="h1a"></span><br><u data-k="h1b"></u></div>
  <div class="gcard">
   <div class="gf"><small data-k="f1"></small><b data-k="f1v"></b></div>
   <div class="grow"><div class="gf" id="gfd1"><small data-k="f2"></small><b id="gd1" class="ph"></b></div><div class="gf"><small data-k="ft"></small><b>10:00</b></div></div>
   <div class="grow"><div class="gf" id="gfd2"><small data-k="f3"></small><b id="gd2" class="ph"></b></div><div class="gf"><small data-k="ft"></small><b>10:00</b></div></div>
   <div class="gbtn" id="gsearch"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><span data-k="btn"></span>${ARROW}</div>
  </div>
  <div class="gbelow"><div><b data-k="b1"></b><span data-k="b1s"></span></div><div><b data-k="b2"></b><span data-k="b2s"></span></div></div>
 </div>
 <div class="gp" id="gp2"><div id="gp2in">
  <div class="gchips"><div class="gchip">Mali auto <i>11</i></div><div class="gchip">Limuzina <i>3</i></div><div class="gchip">SUV <i>1</i></div></div>
  <div class="gcount"><b>2</b> slobodna vozila od 18. do 21. dec</div>
  <div class="vcard"><div class="vtag"><span>Automatik</span><span>Slobodno</span></div><div class="vimg" style="background-image:url(rac/peugeot.webp)"></div>
   <div class="vname"><b>Peugeot 308</b><span>2022</span></div>
   <div class="vspec"><div>5<small>Sjedišta</small></div><div>Automatik<small>Mjenjač</small></div><div>Dizel<small>Gorivo</small></div></div>
   <div class="vfoot"><span>od<b>90 KM</b>/ dan</span><div class="vbtn" id="gbook">Rezervišite ${ARROW}</div></div></div>
  <div class="vcard"><div class="vtag"><span>Mali auto</span><span>Slobodno</span></div><div class="vimg" style="background-image:url(rac/clio.webp)"></div>
   <div class="vname"><b>Renault Clio</b><span>2021</span></div>
   <div class="vspec"><div>5<small>Sjedišta</small></div><div>Manuelni<small>Mjenjač</small></div><div>Benzin<small>Gorivo</small></div></div>
   <div class="vfoot"><span>od<b>60 KM</b>/ dan</span><div class="vbtn">Rezervišite ${ARROW}</div></div></div>
 </div></div>
 <div class="gp" id="gp3" style="background:#FAFAF9">
  <div class="gsteps"><div class="on"><i><b style="width:100%"></b></i>Auto i termin</div><div class="on"><i><b style="width:100%"></b></i>Vaši podaci</div><div><i><b id="gstep3" style="width:0"></b></i>Potvrda</div></div>
  <div class="gsum"><h5>Pregled rezervacije</h5>
   <div class="gsv"><i style="background-image:url(rac/peugeot.webp)"></i><div><b>Peugeot 308</b><span>Automatik · Dizel · 3 dana</span></div></div>
   <div class="gtl"><div><small>Preuzimanje</small><b>Pet, 18. dec 2026. · 10:00</b><span>Aerodrom Sarajevo</span></div><div><small>Vraćanje</small><b>Pon, 21. dec 2026. · 10:00</b><span>Aerodrom Sarajevo</span></div></div>
   <div class="gline" id="gl1"><span>Najam vozila · 3 dana × 90 KM</span><span>270 KM</span></div>
   <div class="gline tot"><span>Ukupno</span><b>270 KM</b></div>
  </div>
  <div class="gme"><span>Gost</span><b>Marko Ilić</b><span>Email</span><b>marko.ilic@example.com</b></div>
  <div class="gbar"><div><small>Ukupno · 3 dana</small><b>270 KM</b></div><div class="gbtn" id="gsend">Pošalji upit ${ARROW}</div></div>
 </div>
 <div class="gp" id="gp4"><div class="gok"><div class="ck" id="gck">${CHECK('#16A34A')}</div><h3>Rezervacija je poslana</h3><p>Potvrdu smo poslali na <b>marko.ilic@example.com</b>, provjerite i mapu neželjene pošte.</p><div class="ref">Broj rezervacije <b>VR-7C2A9K</b> · Peugeot 308 · 18. do 21. dec</div></div></div>
 <div class="gp gp5" id="gp5"><div class="g5bk">‹ Sva vozila</div><div class="g5car"><img src="rac/peugeot.webp"><div><b>Peugeot 308</b><span>Automatik · Dizel · 5 sjedišta</span><em>od 90 KM / dan</em></div></div><div class="g5c"><h5>Dostupnost</h5><p>Kliknite dan preuzimanja, zatim dan vraćanja.</p><div class="g5m"><i>‹</i><b>Decembar 2026</b><i>›</i></div><div class="g5w"><span>Pon</span><span>Uto</span><span>Sri</span><span>Čet</span><span>Pet</span><span>Sub</span><span>Ned</span></div><div class="g5d"><span></span><span class="ps">1</span><span class="ps">2</span><span class="ps">3</span><span class="ps">4</span><span class="ps">5</span><span class="ps">6</span><span class="ps">7</span><span class="ps">8</span><span class="ps">9</span><span class="ps">10</span><span class="ps">11</span><span class="ps">12</span><span class="ps">13</span><span class="ps">14</span><span class="ps">15</span><span class="ps">16</span><span class="ps">17</span><span class="pa">18<small>10:00</small></span><span class="bk" id="g5d19">19<i></i></span><span class="bk" id="g5d20">20<i></i></span><span class="pa">21<small>10:00</small></span><span class="fr">22</span><span class="fr">23</span><span class="fr">24</span><span class="fr">25</span><span class="fr">26</span><span class="fr">27</span><span class="fr">28</span><span class="fr">29</span><span class="fr">30</span><span class="fr">31</span></div><div class="g5lg"><span><i class="f"></i>Slobodno</span><span><i class="p"></i>Djelimično slobodno</span><span><i class="b"></i>Zauzeto</span></div></div></div>
</div>
<div class="gshade" id="gshade"></div><div class="gsheet" id="gsheet"><div class="gsh-h"></div><div class="gsh-t">Izaberite datume</div><div class="gsh-m"><span>‹</span><b>Decembar 2026</b><span>›</span></div><div class="gsh-w"><span>Pon</span><span>Uto</span><span>Sri</span><span>Čet</span><span>Pet</span><span>Sub</span><span>Ned</span></div><div class="gsh-g"><div></div><div id="dd1" class="pa">1</div><div id="dd2" class="pa">2</div><div id="dd3" class="pa">3</div><div id="dd4" class="pa">4</div><div id="dd5" class="pa">5</div><div id="dd6" class="pa">6</div><div id="dd7" class="pa">7</div><div id="dd8" class="pa">8</div><div id="dd9" class="pa">9</div><div id="dd10" class="pa">10</div><div id="dd11" class="pa">11</div><div id="dd12" class="pa">12</div><div id="dd13" class="pa">13</div><div id="dd14" class="pa">14</div><div id="dd15" class="pa">15</div><div id="dd16" class="pa">16</div><div id="dd17" class="td">17</div><div id="dd18" class="">18</div><div id="dd19" class="">19</div><div id="dd20" class="">20</div><div id="dd21" class="">21</div><div id="dd22" class="">22</div><div id="dd23" class="">23</div><div id="dd24" class="">24</div><div id="dd25" class="">25</div><div id="dd26" class="">26</div><div id="dd27" class="">27</div><div id="dd28" class="">28</div><div id="dd29" class="">29</div><div id="dd30" class="">30</div><div id="dd31" class="">31</div></div><div class="gsh-f"><span id="gshsum">Izaberite dan preuzimanja</span><div class="gbtn" id="gshok">Primijeni</div></div></div><div class="gdrop" id="gdrop"><div class="on">${FL.bs} Bosanski</div><div>${FL.en} English</div><div id="gde">${FL.de} Deutsch</div></div>
<div class="lock glk" id="glock"><div class="lt">četvrtak, 17. decembar</div><div class="lh">23:52</div><div class="lnot gmn" id="gmn"><div class="r1"><div class="mic"><svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="#fff" stroke-width="2"><rect x="1" y="1" width="20" height="14" rx="2.5"/><path d="M2 2.5l9 6.5 9-6.5"/></svg></div><div class="ap">MAIL</div><div class="tm">sada</div></div><h4>Vaš Rent a Car</h4><p><b>Rezervacija je potvrđena (VR-7C2A9K)</b></p><p class="s">Vozilo je rezervisano. Vidimo se 18.12. u 10:00.</p></div><div class="lbtn" style="left:42px"></div><div class="lbtn" style="right:42px"></div></div><div class="gwa" id="gwa"><div class="wtop"><span class="wst">09:40</span><span class="wb">‹</span><i>${WAI}</i><div><b>Vaš Rent a Car</b><small>na mreži</small></div></div><div class="wbody"><div class="wday">Danas</div><div class="wdots" id="wdots"><i></i><i></i><i></i></div><div class="wmsg" id="wmsg">Pozdrav Marko, očekujemo vas 18.12. u 10:00, Aerodrom Sarajevo. Kad sletite ili stignete, javite nam se ovdje i dolazimo do vas.<em>09:40</em></div></div><div class="wbar"><span>Poruka</span></div></div><div class="gmail" id="gmail"><div class="ic"><svg width="22" height="16" viewBox="0 0 22 16" fill="none" stroke="#fff" stroke-width="2"><rect x="1" y="1" width="20" height="14" rx="2.5"/><path d="M2 2.5l9 6.5 9-6.5"/></svg></div><div><b>Vaš Rent a Car</b><span class="sj">Primili smo vaš upit (VR-7C2A9K)</span>Provjeravamo dostupnost vozila i uskoro vam šaljemo potvrdu.</div><em>sada</em></div>
<div class="tapr" id="gtap"></div><div class="finger" id="gfin"></div>
<div class="homebar"></div>`;

const ownerui=`<div class="home" id="ohome"><div class="hstat"><span>23:52</span><span>●●●</span></div><div class="hgrid"><div class="happ"><i style="background:#fff"><span style="color:#EF4444;font-size:11px;line-height:1">ČET<br><span style="color:#111;font-size:26px">17</span></span></i>Kalendar</div><div class="happ"><i style="background:linear-gradient(135deg,#FDE68A,#F472B6,#60A5FA)"></i>Fotografije</div><div class="happ"><i style="background:#52525B"></i>Kamera</div><div class="happ"><i style="background:#71717A"></i>Postavke</div><div class="happ"><i style="background:linear-gradient(#86EFAC,#22C55E)"></i>Mape</div><div class="happ"><i style="background:#111"></i>Sat</div><div class="happ"><i style="background:#FACC15"></i>Bilješke</div><div class="happ" id=ffapp><i style="background:#2563EB"><img src="rac/vr-znak-bijeli.svg" style="width:40px"></i>Admin</div><div class="happ"><i style="background:linear-gradient(#93C5FD,#3B82F6)"></i>Vrijeme</div><div class="happ"><i style="background:#E11D48"></i>Muzika</div><div class="happ"><i style="background:#0EA5E9"></i>Pošta</div><div class="happ"><i style="background:#4B5563"></i>Kalkulator</div></div><div class="hdock"><i style="background:#22C55E"></i><i style="background:#3B82F6"></i><i style="background:#10B981"></i><i style="background:#F59E0B"></i></div></div>
<div class="appz" id="appz"></div>
<div class="am" id="am"><div class="ams"><span>23:52</span><span>●●●</span></div><div class="amh"><span class="lgw"><img src="rac/vr-znak.svg"><span class="ylg" id="ylO"><i>VR</i></span></span><span class="ad">Admin</span><div class="sp"></div><div class="bl"><em id="ambadge">1</em></div></div>
 <div class="amt"><span>Danas</span><span class="on">Rezervacije</span><span>Kalendar</span><span>Kazne</span></div>
 <div class="amh1">Rezervacije</div><div class="amsub" id="amsub">1 rezervacija čeka potvrdu</div>
 <div class="rc" id="rc"><div class="r1"><span class="lg">BS</span><b>Marko Ilić</b><span class="stt w" id="rcst">Čeka potvrdu</span></div>
  <div class="ln2"><i></i>Peugeot 308 · J39-K-391</div><div class="ln2"><i></i>Pet 18.12. 10:00 do Pon 21.12. 10:00</div><div class="ln2"><i></i>Aerodrom Sarajevo · sa sajta, prije 1 min</div>
  <div class="tot"><span>Ukupno · 3 dana</span><b>270 KM</b></div>
  <div class="bt" id="rcbt"><div class="no">Odbij</div><div class="yes" id="rcyes">Potvrdi</div></div></div>
 <div class="rc old"><div class="r1"><span class="lg">BS</span><b>Lejla H.</b><span class="stt z">Završeno</span></div><div class="ln2"><i></i>Peugeot 308 · 14.12. do 16.12.</div></div>
 <div class="amtoast" id="amtoast"><i><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span>Rezervacija je potvrđena. Klijent je dobio email, a vozilo je zauzeto za taj period.</span></div>
</div>
<div class="lock" id="olock"><div class="lt">četvrtak, 17. decembar</div><div class="lh">23:5<span class="dgw"><span id="dgi">0<br>1</span></span></div>
<div class="lnot" id="onot"><div class="r1"><div class="tgic"><svg width="20" height="20" viewBox="0 0 24 24"><path d="M3 11.5L20.5 4.5c.8-.3 1.5.2 1.2 1.4l-3 14c-.2 1-.8 1.2-1.6.8l-4.5-3.3-2.2 2.1c-.2.2-.5.4-.9.4l.3-4.6 8.4-7.6c.4-.3-.1-.5-.6-.2L7.2 14 2.7 12.6c-1-.3-1-1 .3-1.1z" fill="#fff"/></svg></div><div class="ap">TELEGRAM</div><div class="tm">sada</div></div><h4>Vaš Rent a Car</h4><p class="tgm">🚗 Novi upit (VR-7C2A9K)<br>Poslano: 17.12.2026. 23:51<br>Klijent: Marko Ilić · +49 151 0004471<br>Vozilo: Peugeot 308<br>Period: 18.12.2026. 10:00 → 21.12.2026. 10:00</p></div>
<div class="lbtn" style="left:42px"></div><div class="lbtn" style="right:42px"></div><div class="ldim" id="ldim"></div></div>
<div class="tapr" id="otap"></div><div class="finger" id="ofin"></div><div class="homebar" style="background:#fff"></div>`;

/* ---------- ADMIN ---------- */
const CW=764/14, X0=488, Y0=154;
const DAYS=['NED','PON','UTO','SRI','ČET','PET','SUB'];
const ROWS={lane:[56,60],g1:[116,32],P1:[148,48],g2:[196,32],C1:[228,48],C2:[276,48],C3:[324,48],C4:[372,48],C5:[420,48],g3:[468,32],O1:[500,48],O2:[548,48]};
const VEH=[['P1','peugeot','J39-K-391','',''],['C1','clio','K21-A-104','1',''],['C2','clio','K21-A-217','2',''],['C3','clio','K21-A-358','3',''],['C4','clio','K21-A-462','4',''],['C5','clio','K21-A-593','5',''],['O1','octavia','T14-E-118','',''],['O2','octavia','T14-E-371','','']];
const BARS=[
 ['bLe','P1',0.42,2.42,'z','BS','Lejla H.',''],
 ['bJo','P1',4.42,7.42,'u','BS','Marko I.','270 KM'],
 ['bTa','C1',2.42,5.42,'g','BS','Tarik S.','300 KM'],
 ['bMi','C1',8.42,11.42,'','BS','Mirela K.','180 KM'],
 ['bAn','C2',4.42,6.42,'','EN','Ana P.','120 KM'],
 ['bEm','C3',3.9,7.42,'','BS','Emir H.','210 KM'],
 ['bSa','C4',9.42,12.42,'','EN','Sara T.','180 KM'],
 ['bMa','C5',1.42,4.42,'g','BS','Dino V.','180 KM'],
 ['bNi','C5',9.92,13.42,'','DE','Nina O.','240 KM'],
 ['bMj','O1',6.42,10.42,'','BS','Maja J.','320 KM'],
 ['bDa','O2',0.2,3.42,'g','BS','Damir K.','240 KM'],
 ['bJz','O2',11.42,13.95,'u','EN','Jasmin Z.','']
];
const HAR=['bHa','lane',5.42,8.42,'w','BS','Haris B.','Clio'];
function barHTML(b){const[id,row,a,z,cls,lg,nm,pr]=b;const y=ROWS[row][0]+(ROWS[row][1]-34)/2;return `<div class="bar ${cls}" id="${id}" style="left:${(a*CW).toFixed(2)}px;top:${y}px;width:${((z-a)*CW-3).toFixed(2)}px"><span class="lg">${lg}</span><span>${nm}</span><span class="pr">${(z-a)*CW>150?pr:''}</span></div>`}
const days=Array.from({length:14},(_,i)=>{const d=14+i,w=DAYS[(i+1)%7];return `<div class="dcol${d===17?' td':''}" style="left:${(i*CW).toFixed(2)}px">${w}<b>${d}</b></div>`}).join('')+
 Array.from({length:14},(_,i)=>`<div class="vl" style="left:${(i*CW).toFixed(2)}px"></div>`).join('')+
 [5,6,12,13].map(i=>`<div class="wk" style="left:${(i*CW).toFixed(2)}px;width:${CW.toFixed(2)}px"></div>`).join('');
const lcRows=`<div class="lh0">VOZILO · ZAUZETOST</div>
<div class="lane" style="top:56px"><div class="hg"></div><div><b>Čeka vozilo</b><small id="lanecnt">1 rezervacija bez auta</small></div></div>
<div class="grp" style="top:116px">Peugeot 308 · Automatik</div>
<div class="grp" style="top:196px">Renault Clio · Manuelni</div>
<div class="grp" style="top:468px">Škoda Octavia · Automatik</div>`+
 VEH.map(v=>`<div class="vrow" id="lr${v[0]}" style="top:${ROWS[v[0]][0]}px"><div class="th" style="background-image:url(rac/${v[1]}.webp)"></div><div><div class="pl">${v[3]?`<i>${v[3]}</i>`:''}${v[2]}</div><div class="st">Slobodan</div></div></div>`).join('');
const dzRows=`<div class="lane" style="top:56px"></div><div class="grp" style="top:116px"><i>1 vozilo</i></div><div class="grp" style="top:196px"><i>5 vozila</i><i class="g">2 slobodno sada</i></div><div class="grp" style="top:468px"><i>2 vozila</i></div>`+
 VEH.map(v=>`<div class="vrow" id="dr${v[0]}" style="top:${ROWS[v[0]][0]}px"></div>`).join('');
const IC={"dash":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\"/><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\"/><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\"/>","rez":"<path d=\"M8 2v4\"/><path d=\"M16 2v4\"/><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M3 10h18\"/><path d=\"m9 16 2 2 4-4\"/>","kal":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"/><path d=\"M16 2v4\"/><path d=\"M3 10h18\"/><path d=\"M8 2v4\"/><path d=\"M17 14h-6\"/><path d=\"M13 18H7\"/><path d=\"M7 14h.01\"/><path d=\"M17 18h.01\"/>","kz":"<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"/><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"/><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"/><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"m16 16-1.9-1.9\"/>","car":"<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"/><circle cx=\"7\" cy=\"17\" r=\"2\"/><path d=\"M9 17h6\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/>","tag":"<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"/><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","ugo":"<path d=\"m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2\"/><path d=\"M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"/><path d=\"M8 18h1\"/>","an":"<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"/><path d=\"M18 17V9\"/><path d=\"M13 17V5\"/><path d=\"M8 17v-3\"/>","msg":"<path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/>","set":"<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>","up":"<polyline points=\"22 7 13.5 15.5 8.5 10.5 2 17\"/><polyline points=\"16 7 22 7 22 13\"/>","users":"<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M22 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>","inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\"/><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/>","key":"<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"/><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"/>","undo":"<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11\"/>","carf":"<path d=\"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8\"/><path d=\"M7 14h.01\"/><path d=\"M17 14h.01\"/><rect width=\"18\" height=\"8\" x=\"3\" y=\"10\" rx=\"2\"/><path d=\"M5 18v2\"/><path d=\"M19 18v2\"/>","pct":"<path d=\"M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z\"/><path d=\"m15 9-6 6\"/><path d=\"M9 9h.01\"/><path d=\"M15 15h.01\"/>","xls":"<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"/><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"/><path d=\"M8 13h2\"/><path d=\"M14 13h2\"/><path d=\"M8 17h2\"/><path d=\"M14 17h2\"/>"};
const ic=(k,s=17,w=2)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${IC[k]}</svg>`;
const NAV=[['Danas','dash'],['Rezervacije','rez','4'],['Kalendar','kal'],['Kazne','kz'],['Vozila','car'],['Cijene','tag'],['Ugovori','ugo'],['Analitika','an'],['Poruke','msg','2'],['Podešavanja','set']];
const KPI=[['Ukupan prihod',13640,' KM','+12 %'],['Iskoristivost flote',78,' %','+6 %'],['Aktivni najmovi',6,'','+20 %']];
const TB=[3,2,4,3,5,6,4,3,4,5,7,6,5,4,6,7,8,6,5,7,8,9,7,6,8,9,8,7,9,10,8];
const TR=TB.map((b,i)=>b*62+Math.round(70*Math.sin(i*.9)+40*Math.cos(i*.37)));
const TW=600,TH=196,TX0=34,TY0=10,TBW=(TW-TX0-6)/31;
const tY=v=>TY0+TH-14-(v/720)*(TH-30);
const tPts=TR.map((v,i)=>[TX0+TBW*i+TBW/2,tY(v)]);
function smooth(p){let d=`M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`}return d}
const trendSVG=`<svg id="trend" width="${TW}" height="${TH+16}" viewBox="0 0 ${TW} ${TH+16}">
${[0,240,480,720].map(v=>`<line x1="${TX0}" x2="${TW}" y1="${tY(v)}" y2="${tY(v)}" stroke="#EEEDEC"/><text x="${TX0-8}" y="${tY(v)+4}" text-anchor="end" font-size="10.5" fill="#A1A1AA">${v}</text>`).join('')}
${TB.map((b,i)=>`<rect class="tb" id="tb${i}" x="${(TX0+TBW*i+2).toFixed(1)}" width="${(TBW-4).toFixed(1)}" y="${tY(0)}" height="0" rx="2.5" fill="#F05E22" fill-opacity=".26"/>`).join('')}
<path id="tline" d="${smooth(tPts)}" fill="none" stroke="#F05E22" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<circle id="tdot" r="4.5" fill="#fff" stroke="#F05E22" stroke-width="2.4" cx="0" cy="0" opacity="0"/>
${[0,7,14,21,28].map(i=>`<text x="${(TX0+TBW*i+TBW/2).toFixed(1)}" y="${TH+12}" text-anchor="middle" font-size="10.5" fill="#A1A1AA">${i+1}. jan</text>`).join('')}
</svg>`;
const DN=[['U najmu',6,'#F05E22'],['Dostupno',1,'#12793F'],['Nedostupno',1,'#B45309']];
const donutSVG=`<svg width="168" height="168" viewBox="0 0 168 168"><circle cx="84" cy="84" r="62" fill="none" stroke="#F4F4F5" stroke-width="22"/>${DN.map((d,i)=>`<circle id="dn${i}" cx="84" cy="84" r="62" fill="none" stroke="${d[2]}" stroke-width="22" stroke-dasharray="0 999" transform="rotate(-90 84 84)"/>`).join('')}</svg>`;
const TOP=[['Peugeot 308','J39-K-391',2430],['Škoda Octavia','T14-E-118',2210],['Renault Clio','K21-A-217',1680],['Škoda Octavia','T14-E-371',1540]];
const AN=`<div class="apg" id="pgAn">
 <div class="anh"><div><div class="ah1 arch">Analitika i statistika</div><div class="ash">Pregled poslovanja za ovaj mjesec.</div></div><div class="sgx"><span>Danas</span><span>7 dana</span><span class="on">Ovaj mjesec</span><span>Ova godina</span></div></div>
 <div class="kpis">${KPI.map((k,i)=>`<div class="kpi"><small>${k[0]}</small><b id="kv${i}">0</b><p>${ic('up',14,2.4)}<em>${k[3]}</em><span>u odnosu na prošli mjesec</span></p></div>`).join('')}</div>
 <div class="arow" style="height:286px">
  <div class="asec" style="flex:3"><h6>Trend rezervacija i prihoda</h6><div class="sub">Kretanje kroz ovaj mjesec</div><div class="lgd"><span><i class="b"></i>Rezervacije</span><span><i class="l"></i>Prihod</span></div>${trendSVG}</div>
  <div class="asec" style="flex:2"><h6>Status flote</h6><div class="sub">Trenutno stanje</div><div class="dwrap"><div class="dn">${donutSVG}<div class="dc"><b>8</b><span>vozila</span></div></div><div class="dl">${DN.map((d,i)=>`<div><i style="background:${d[2]}"></i>${d[0]}<b id="dv${i}">${d[1]}</b></div>`).join('')}</div></div></div>
 </div>
 <div class="arow" style="height:196px">
  <div class="asec" style="flex:3"><h6>Najprofitabilnija vozila</h6><div class="tops">${TOP.map((c,i)=>`<div class="tr"><span class="n">${i+1}</span><b>${c[0]}</b><small>${c[1]}</small><div class="tbar"><i id="tp${i}" style="width:0"></i></div><em>${c[2].toLocaleString('de-DE')} KM</em></div>`).join('')}</div></div>
  <div class="asec xl" style="flex:2"><h6>${ic('xls',18)}Izvoz u Excel</h6><div class="sub">Rezervacije, vozila ili poruke kao Excel tabela, s pravim datumima i cijenama.</div><div class="xbtn">${ic('xls',16)}Preuzmi Excel</div></div>
 </div>
</div>`;
const pill=(t,c)=>`<span class="pll ${c}">${t}</span>`;
const MP=[
`<div class="ash" style="margin:0 0 2px">petak, 29. januar</div><div class="ah1 arch">Danas</div>
<div class="dst">${[['inbox','2','Novi upiti','amb'],['key','3','Izdavanja danas',''],['undo','2','Povrati danas',''],['carf','6','Vozila kod klijenata','']].map(s=>`<div>${ic(s[0],16)}<b class="${s[3]}">${s[1]}</b><span>${s[2]}</span></div>`).join('')}</div>
<div class="dcols">${[['Izdavanja','key',[['10:00','Haris B.','Renault Clio · K21-A-462','Aerodrom Sarajevo'],['12:30','Ana P.','Renault Clio · K21-A-217','Sarajevo'],['17:00','Sara T.','Peugeot 308 · J39-K-391','Sarajevo centar']]],['Povrati','undo',[['09:00','Damir K.','Škoda Octavia · T14-E-371','Aerodrom Sarajevo'],['15:00','Tarik S.','Renault Clio · K21-A-104','Sarajevo']]]].map(c=>`<div class="dcl"><h6>${ic(c[1],16)}${c[0]}<span>${c[2].length}</span></h6>${c[2].map(r=>`<div class="drw"><div class="tm"><b>${r[0]}</b>${pill('Danas','gr')}</div><div><b>${r[1]}</b><span>${r[2]}</span><span>${r[3]}</span></div></div>`).join('')}</div>`).join('')}</div>`,
`<div class="ah1 arch">Vozila</div><div class="ash">Flota, slike, cijene i dodatna oprema.</div>
<div class="tabs"><span class="on">Vozila <i>8</i></span><span>Oprema <i>5</i></span><div class="abtn" style="margin-left:auto;height:34px">+ Novo vozilo</div></div>
<div class="vg">${[['peugeot','Peugeot 308','J39-K-391','90','U najmu','or'],['clio','Renault Clio','K21-A-104','60','Slobodno','gr'],['clio','Renault Clio','K21-A-217','60','U najmu','or'],['clio','Renault Clio','K21-A-358','60','U najmu','or'],['clio','Renault Clio','K21-A-462','60','U najmu','or'],['clio','Renault Clio','K21-A-593','60','Servis','zz'],['octavia','Škoda Octavia','T14-E-118','110','U najmu','or'],['octavia','Škoda Octavia','T14-E-371','110','U najmu','or']].map(v=>`<div class="vc"${v[2]==='T14-E-118'?' id="vcreg"':''}><div class="im" style="background-image:url(rac/${v[0]}.webp)"></div><div class="vb"><b>${v[1]}</b><span>${v[2]}</span>${v[2]==='T14-E-118'?'<div class="rgt" id="regtag">Registracija ističe za 12 dana · 10.02.2027.</div>':''}<div class="vf"><em>od ${v[3]} KM / dan</em>${pill(v[4],v[5])}</div></div></div>`).join('')}</div>`,
`<div class="ah1 arch">Cjenovnik</div><div class="ash">Cijena po danu pada što je najam duži. Svaka sezona ima svoje cijene.</div>
<div class="tabs"><span class="on">Zima 2026/27</span><span>Ljeto 2027</span><span>Akcije <i>1</i></span></div>
<div class="ctb"><div class="ch"><span>Vozilo</span><span>1 do 3 dana</span><span>4 do 7 dana</span><span>8 i više dana</span></div>${[['peugeot','Peugeot 308','Automatik',90,80,70],['clio','Renault Clio','Manuelni',60,55,48],['octavia','Škoda Octavia','Automatik',110,100,90]].map(r=>`<div class="cr"><span><i style="background-image:url(rac/${r[0]}.webp)"></i><b>${r[1]}</b><small>${r[2]}</small></span><span><b>${r[3]} KM</b></span><span><b>${r[4]} KM</b></span><span><b>${r[5]} KM</b></span></div>`).join('')}</div>
<div class="akc">${ic('pct',20)}<div><b>Zimska akcija</b><span>10 % popusta za najam od 7 dana i više</span></div>${pill('Aktivna','gr')}</div>`,
`<div class="tabs" style="margin:0 0 14px"><span>Firma</span><span>Pravila</span><span class="on">Radnici</span></div><div class="ah1 arch">Radnici</div><div class="ash">Svaki radnik ima svoj nalog za prijavu.</div>
<div class="abtn" style="position:absolute;right:28px;top:66px;height:34px">+ Dodaj radnika</div>
<div class="stf">${[['VR','Vaš Rent a Car','vlasnik@example.com','Vlasnik','or'],['NP','Nikola P.','nikola@example.com','Radnik','zz'],['IM','Ivana M.','ivana@example.com','Radnik','zz'],['SD','Stefan D.','stefan@example.com','Radnik','zz']].map(s=>`<div class="sr"><i>${s[0]}</i><div><b>${s[1]}</b><span>${s[2]}</span></div>${pill(s[3],s[4])}<em>Aktivan</em></div>`).join('')}</div>`
];
const MO=MP.map((h,i)=>`<div class="apg mpg" id="mp${i}">${h}</div>`).join('');
const WAT=[['Pozdrav'],['Relacija'],['Potvrda'],['Dokumenti'],['Preuzimanje'],['Povrat'],['Nije slobodno'],['Zahvala']];
const wam=`<div class="wam" id="wam"><div class="wh">${WAI}<b>Poruka gostu</b><span class="wl"><i class="on">BS</i><i>EN</i><i>DE</i></span></div>${WAT.map((w,i)=>`<div class="wi" id="wi${i}">${w[0]}</div>`).join('')}</div>`;
const blk=`<div class="blk" id="blk"><div class="bh">Blokiraj vozilo</div><div class="bk2">${[['Servis / Održavanje',1],['Oštećenje / Sudar',0],['Privatna upotreba',0]].map((k,i)=>`<span class="${k[1]?'on':''}">${k[0]}</span>`).join('')}</div><div class="bf"><div><small>Vozilo</small><b>T14-E-371 · Škoda Octavia</b></div><div><small>Od</small><b>20.12. 08:00</b></div><div><small>Do</small><b>22.12. 18:00</b></div></div><p>Vozilo se vodi kao nedostupno i ne nudi se gostima u tom periodu.</p><div class="bbt" id="blkok">Blokiraj</div></div>`;
const PG2=`<div class="apg pg2" id="pgRet"><div class="ash">‹ Rezervacije</div><div class="ah1 arch rh">Marko Ilić <span class="pll bl" id="rst">U toku</span></div><div class="ash">VR-7C2A9K · Peugeot 308 · J39-K-391 · 18.12. 10:00 do 21.12. 10:00 · Aerodrom Sarajevo</div>
<div class="rgrid"><div class="rcard done"><h6>Preuzimanje <span class="pll gr">Preuzeto</span></h6><div class="rrow"><span>Kada je klijent stvarno preuzeo vozilo</span><b>18.12.2026. 10:05</b></div><div class="rrow"><span>Gorivo</span><b>Pun</b></div><div class="rrow"><span>Ugovor</span><b>Odštampan</b></div></div>
<div class="rcard"><h6>Povrat</h6><label>Kada je vozilo vraćeno</label><div class="rin" id="rtime"><span id="rtimet"></span><i class="rcar" id="rcar"></i></div><div class="rnote" id="rnote">35 min poslije dogovorenog vremena, u okviru tolerancije od 2 sata</div>
<label>Gorivo</label><div class="rseg" id="rfuel">${['Prazan','1/4','1/2','3/4','Pun'].map((f,i)=>`<span id="rf${i}">${f}</span>`).join('')}</div>
<label>Doplata KM <em>nije obavezno</em></label><div class="rin"><span class="ph">0</span></div><div class="rbtn" id="rsave">Sačuvaj povrat</div><div class="rok" id="rok">${CHECK('#16A34A').replace('width="46" height="46"','width="18" height="18"')}Povrat je sačuvan</div></div></div>
<div class="rhint">Ako je vraćeno poslije dogovorenog vremena, kašnjenje se označi samo. Gorivo i doplata nisu obavezni.</div></div>
<div class="apg pg2" id="pgSez"><div class="ah1 arch">Cijene</div><div class="ash">Sezone se ponavljaju svake godine. Cijenu za svaku sezonu upisujete na svakom vozilu.</div>
<div class="sz"><div class="szh"><h6>Sezone</h6><div class="abtn" id="szadd">+ Dodaj sezonu</div></div>
<div class="szr"><i class="w"></i><b>Zimski praznici</b><span>20.12. do 6.1.</span><em>Najkraći najam 3 dana</em></div>
<div class="szr nw" id="sznew"><i class="s"></i><b id="szn"></b><span id="szd"></span><em id="szm"></em></div></div>
<div class="pt3"><div class="pth"><span>Vozilo</span><span>Redovna</span><span>Zimski praznici</span><span class="nc" id="szch">Ljetna sezona</span></div>
${[['peugeot','Peugeot 308',90,100,120],['clio','Renault Clio',60,70,85],['octavia','Škoda Octavia',110,125,140]].map((r,i)=>`<div class="ptr"><span><i style="background-image:url(rac/${r[0]}.webp)"></i>${r[1]}</span><span>${r[2]} KM</span><span>${r[3]} KM</span><span class="nc" id="szc${i}"><b>${r[4]} KM</b></span></div>`).join('')}</div>
<div class="tiers"><h6>Cijene po trajanju najma</h6><div><span>1 do 3 dana<b>puna cijena</b></span><span>4 do 7 dana<b>10 % manje</b></span><span>8 i više dana<b>20 % manje</b></span></div></div></div>
<div class="apg pg2" id="pgGap"><div class="ah1 arch">Cijene</div><div class="ash">Kratki termini u sezoni</div>
<div class="qpc"><p>Važi kad je najam kraći od najkraćeg najma sezone. Takav termin se pušta samo ako se uklapa između dvije postojeće rezervacije.</p><div class="qf"><span>1 dan<b>× 2</b></span><span class="on" id="gf2">2 dana<b>× 1,5</b></span><span>3 i više dana<b>× 1,2</b></span><span>Limit za 1 dan<b>200 km</b></span></div></div>
<div class="qtl"><div class="qth"><span class="ql">Ljetna sezona · najkraći najam 5 dana</span>${Array.from({length:14},(_,i)=>`<span>${i+1}.7.</span>`).join('')}</div>
<div class="qtr"><div class="qv"><b>Peugeot 308</b><small>J39-K-391</small></div><div class="qz"><div class="qb" style="left:0;width:${(6/14*100).toFixed(3)}%">Amar K. · 6 dana</div><div class="qh" id="ghole" style="left:${(6/14*100).toFixed(3)}%;width:${(2/14*100).toFixed(3)}%"><span>2 dana slobodno</span></div><div class="qb" style="left:${(8/14*100).toFixed(3)}%;width:${(6/14*100).toFixed(3)}%">Elma S. · 6 dana</div><div class="qb nw" id="gnew" style="left:${(6/14*100).toFixed(3)}%;width:${(2/14*100).toFixed(3)}%">Lana M.</div></div></div></div>
<div class="qsite"><div class="qsi" style="background-image:url(rac/peugeot.webp)"></div><div><small>Na sajtu, za 7. do 9. jul</small><b>Peugeot 308</b><span class="qtag">Kratki termin u sezoni, +50 %</span></div><div class="qpr"><b>180 KM</b><small>/ dan</small></div></div></div>
<div class="apg pg2" id="pgPra"><div class="tabs" style="margin:0 0 14px"><span>Firma</span><span class="on">Pravila</span><span>Radnici</span></div><div class="ah1 arch">Pravila</div><div class="ash">Sistem ih poštuje kod svake rezervacije, i na sajtu i u panelu.</div>
<div class="prg"><div class="prc"><h6>Pauza između najmova</h6><p>Koliko auto ostaje nedostupno poslije povrata i prije sljedećeg izdavanja, da stignete pregledati i pripremiti vozilo.</p><div class="rseg" id="pp">${['Bez pauze','1 sat','2 sata','3 sata'].map((f,i)=>`<span id="pp${i}">${f}</span>`).join('')}</div></div>
<div class="prc"><h6>Tolerancija za povrat</h6><p>Ako gost kasni s povratom manje od tolerancije, ne plaća novi dan.</p><div class="stp"><i class="mn"></i><b id="tol">1 sat</b><i class="pl"></i></div><p class="ex">Npr. uzme 12. u 10:00 i vrati 15. do 12:00. Kasnije od toga plaća 4. dan.</p></div>
<div class="prc"><h6>Duži najam ima prednost</h6><p>Kad su sva auta zauzeta, a neko traži duži najam, sajt mu ipak ponudi auto koje ima samo jednu kratku rezervaciju. Vi kratku prebacite na drugo auto.</p><div class="tg" id="tgl"><i></i></div></div></div></div>
<div class="apg pg2" id="pgStf"><div class="tabs" style="margin:0 0 14px"><span>Firma</span><span>Pravila</span><span class="on">Radnici</span></div><div class="ah1 arch">Radnici</div><div class="ash">Svaki radnik ima svoj nalog za prijavu.</div>
<div class="sadd"><div class="rin" id="sname"><span id="snamet"></span><span class="ph" id="snph">npr. Marko Petrović</span><i class="rcar" id="scar"></i></div><div class="rbtn" id="sbtn">+ Dodaj radnika</div></div>
<div class="ssub">Šifru pravi sistem. Ako korisničko ime ostavite prazno, uzima se ime radnika.</div>
<div class="scr3" id="screds"><p><b>Pošaljite ove podatke radniku.</b> Šifra se vidi samo sada, a radnik je mijenja kod prve prijave.</p><div class="cg"><div><small>Korisničko ime</small><b>stefan.d</b></div><div><small>Šifra</small><b>••••••••••</b></div></div><div class="cbt"><span>Kopiraj</span><span class="wa" id="swa"><i>${WAI}</i>Pošalji na WhatsApp</span></div></div>
<div class="stf s2">${[['VR','Vaš Rent a Car','Vlasnik','or','Aktivan'],['NP','Nikola P.','Radnik','zz','Aktivan'],['IM','Ivana M.','Radnik','zz','Aktivan']].map(s=>`<div class="sr"><i>${s[0]}</i><div><b>${s[1]}</b></div>${pill(s[2],s[3])}<em>${s[4]}</em></div>`).join('')}<div class="sr nw" id="snew"><i>SD</i><div><b>Stefan D.</b></div>${pill('Radnik','zz')}<em class="w">Čeka prvu prijavu</em></div></div></div>`;
const adm=`<div class="adm">
<div class="atop"><span class="lgw"><span class="vrw"><img src="rac/vr-znak.svg"><b>Vaš Rent a Car</b></span><span class="ylg wide" id="ylL"><i>VR</i><b>VAŠ RENT A CAR</b></span></span><span class="ad">Admin</span><div class="asrch">Pretraži rezervacije, klijente ili vozila</div><div class="sp"></div><div class="aic"></div><div class="aic bell" id="bell"><em id="bellb">1</em></div><div class="av" id="avt">VR</div></div>
<div class="aside">${NAV.map((n,i)=>`<div class="anav" id="nav${i}">${ic(n[1])}${n[0]}${n[2]?`<em>${n[2]}</em>`:''}</div>`).join('')}</div>
<div class="amain">
 <div class="apg" id="pgCal">
  <div class="ah1 arch">Kalendar flote</div><div class="ash">Sva vozila i rezervacije na jednoj vremenskoj liniji.</div>
  <div class="aseg"><div class="sg"><span>7 dana</span><span class="on">2 sedmice</span><span>Mjesec</span></div><div class="abtn">+ Nova rezervacija</div></div>
  <div class="cal"><div class="lc">${lcRows}</div><div class="dz" id="dz"><div class="chd"><div class="mo">DECEMBAR 2026</div></div>${days}${dzRows}<div class="today" style="left:${(4.34*CW).toFixed(2)}px"></div>${BARS.map(barHTML).join('')}${barHTML(HAR)}<div class="ring" id="ring"></div></div></div>
  ${wam}${blk}<div class="pop2" id="pop2"><div class="pt"><span>Potvrđeno</span>VR-7C2A9K</div><h6>Marko Ilić</h6><div class="pr2"><span>Peugeot 308 · J39-K-391</span><span>BS</span></div><div class="pr2"><span>Danas 10:00 do Pon 21.12.</span><span>270 KM</span></div><div class="p2wa" id="p2w"><i>${WAI}</i>WhatsApp gostu</div><div class="bb"><div class="u" id="p2u">Ugovor</div><div class="i">Izdaj vozilo</div></div></div><div class="toast" id="toast"><i></i>Vozilo je zauzeto u tom periodu</div>
  <div class="pop" id="pop"><div class="pt"><span>Čeka vozilo</span>VR-3E9KB4</div><h6>Haris B.</h6><div class="pr2"><span>Renault Clio · Manuelni</span><span>19.12. do 22.12.</span></div><div class="pr2"><span>Ukupno</span><span>180 KM · 3 dana</span></div><div class="pl2">Dodijeli vozilo</div><div class="ps"><div class="sel"><i></i>K21-A-462 · slobodan</div><div class="ok" id="popok">Dodijeli</div></div></div>
 </div>
 <div class="apg" id="pgKz"><div class="kz">
  <div class="ah1 arch">Ko je vozio</div><div class="ash">Kad stigne kazna, upišite tablice, datum i vrijeme prekršaja. Sistem iz evidencije najmova pronalazi ko je tada imao vozilo.</div>
  <div class="kform"><div class="kf" style="flex:1.25"><small>Registarske oznake</small><div class="kin" id="kpl"><span id="kplt"></span><span class="car" id="kcar"></span></div></div><div class="kf"><small>Datum</small><div class="kin" id="kdt"><span id="kdtt"></span></div></div><div class="kf" style="flex:.7"><small>Vrijeme</small><div class="kin" id="ktm"><span id="ktmt"></span></div></div><div class="kbtn" id="kbtn">Pronađi</div></div>
  <div id="kres"><div class="klbl">19.12.2026. U 14:35 VOZILO JE IMAO</div>
  <div class="kcard" id="kcard"><h4><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F05E22" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>Marko Ilić</h4><span class="stt">Završeno</span>
   <div class="kgrid"><span>Peugeot 308 · J39-K-391</span><span>18.12.2026. 10:00 do 21.12.2026. 10:00</span><u>+49 151 000 4471</u><u>marko.ilic@example.com</u><u>Rezervacija VR-7C2A9K</u></div>
   <div class="kugo" id="kugo">Ugovor ${ARROW}</div></div></div>
 </div></div>
${AN}${MO}${PG2}</div>
<svg class="cur" id="cur" viewBox="0 0 24 34"><path d="M2 2v25.5l6.6-6.2 4.3 10.1 4.4-1.9-4.3-9.9H22z" fill="#111" stroke="#fff" stroke-width="2" stroke-linejoin="round"/></svg>
<div class="bdd" id="bdd"><div class="bdh">Obavijesti</div><div class="bdi" id="bdi"><i></i><div><b>Škoda Octavia (T14-E-118): registracija ističe za 12 dana</b><p>Važi do 10.02.2027. Auto je i dalje u ponudi na sajtu. Kad produžite registraciju, upišite novi datum i obavijest nestaje.</p></div></div></div><div class="clk" id="clk"></div>
</div>`;

const paper=`<div class="ph1"><span class="vrw big"><img src="rac/vr-znak.svg"><b>Vaš Rent a Car</b></span><div><b>UGOVOR O NAJMU VOZILA</b>br. VR-7C2A9K</div></div>
<div class="psec">PODACI O KORISNIKU</div>
<div class="pfl"><div class="pf"><small>Ime i prezime</small><b><i></i><span>Marko Ilić</span></b></div><div class="pf"><small>Broj pasoša</small><b><i></i><span>C01X00T47</span></b></div><div class="pf"><small>Telefon</small><b><i></i><span>+49 151 000 4471</span></b></div><div class="pf"><small>Email</small><b><i></i><span>marko.ilic@example.com</span></b></div></div>
<div class="psec">PODACI O VOZILU</div>
<div class="pfl"><div class="pf"><small>Vozilo</small><b><i></i><span>Peugeot 308 · Automatik</span></b></div><div class="pf"><small>Registarske oznake</small><b><i></i><span>J39-K-391</span></b></div></div>
<div class="psec">NAJAM</div>
<div class="pfl"><div class="pf"><small>Preuzimanje</small><b><i></i><span>18.12.2026. u 10:00</span></b></div><div class="pf"><small>Povrat</small><b><i></i><span>21.12.2026. u 10:00</span></b></div><div class="pf"><small>Mjesto</small><b><i></i><span>Aerodrom Sarajevo</span></b></div><div class="pf"><small>Cijena</small><b><i></i><span>3 dana × 90 KM = 270 KM</span></b></div></div>
<div class="psig"><div>Najmodavac</div><div>Korisnik</div></div>`;

$('#cam').innerHTML=`<div class="obj lap" id="LP"><div class="lid"><div class="lscr">${adm}</div></div><div class="lbase"></div></div>
<div class="obj phone" id="O"><div class="scr"><div class="ui">${ownerui}</div></div><div class="isl"></div></div>
<div id="dimv"></div>
<div class="obj phone" id="G"><div class="scr"><div class="ui" id="gui">${gui}</div></div><div class="isl"></div></div>
<div class="obj paper" id="PA">${paper}</div>`;

$('#outro').innerHTML=`<div class="ocr" id="ocr"><i></i>Vaš Rent a Car</div><div class="ot"><span class="ln"><span id="ot1"></span></span><span class="ln"><span id="ot2"></span></span></div><div class="os" id="os"></div>`+
 [['Sajt',212],['Admin panel',540],['Aplikacija',868]].map((l,i)=>`<div class="odl" id="odl${i}" style="left:${l[1]}px">${l[0]}</div>`).join('')+
 `<img class="ol" id="ol" src="rac/mehiccdev-lockup-bijeli.svg"><div class="ou" id="ou">Spremno za povezivanje s booking platformama</div><div class="ou2" id="ou2">Paketi i cijene su odmah ispod</div>`;

const TOUR=[[39.95,7,-1,'Prihod, iskoristivost flote i izvoz u Excel'],[45.0,0,0,'Izdavanja i povrati za danas'],[45.95,4,1,'Vozila i dodatna oprema']];
const CAPS=[
 [-1,2.95,'',['Nova rezervacija od 270 KM.','Niko nije morao odgovoriti.'],'',0,[-1,.95]],
 [3.75,9.65,'',['Gost rezerviše sam','na vašem sajtu'],'Na tri jezika, s cijenama u KM ili eurima',0],
 [10.2,15.85,'',['Vidi tačnu cijenu','i šalje rezervaciju'],'Odmah dobija email da je upit primljen',0],
 [16.6,21.9,'',['Vlasnik potvrdi','iz aplikacije'],[[16.6,0,0,'Instalira se sa sajta, bez App Storea'],[0,0,0,'Gost odmah dobija email da je potvrđeno']],0,null,1],
 [22.8,26.3,'',['Ujutro je sve','već u kalendaru'],'Cijela flota na jednoj liniji, po tablicama',1],
 [26.65,30.55,'',['Dupla rezervacija','nije moguća'],[[26.65,0,0,'Sistem je odbije prije nego što se desi'],[0,0,0,'Na sajtu su zauzeti datumi blokirani']],1,null,1],
 [30.95,34.9,'',['Ugovor jednim klikom'],'Podaci gosta i vozila su već upisani',1],
 [35.95,39.55,'',['Stigla kazna? Za sekundu','znate ko je vozio'],'Dovoljne su tablice, datum i vrijeme',1],
 [39.95,48.35,'',['Vidite koliko zarađujete','i sve ostalo na jednom mjestu'],TOUR,1]
];
const SCAP=[['assign',.2,4.3,['Gost bira model,','vi dodijelite auto'],'Isti modeli se vode po tablicama, a sajt ih nudi kao jedan'],
['wa',.2,5.7,['WhatsApp poruke','su već napisane'],'Na jeziku gosta, s njegovim podacima, jednim klikom'],
['ret',.2,5.5,['Povrat vozila','za par klikova'],'Gorivo, doplata i kašnjenje, uz toleranciju koju sami postavite'],
['sez',.2,6.9,['Sezone i cijene','po vozilu'],'Od kada do kada traje sezona, koliko košta i najkraći najam'],
['gap',.2,6.5,['Prazni dani između','najmova se popune'],'Kraći najam u sezoni samo kad uklopi prazninu, po višoj cijeni'],
['reg',.2,5.6,['Registracija ističe?','Sistem vas podsjeti'],'Mjesec dana ranije, na zvončiću i na samom vozilu'],
['pra',.2,5.5,['Vaša pravila','rade sama'],'Pauza za pripremu auta, tolerancija za povrat i prednost dužem najmu'],
['stf',.2,7.5,['Radnici sa','svojim nalozima'],[[0,0,0,'Svaki radnik dobija svoj nalog za prijavu'],[0,0,0,'Radnik vidi samo Danas, Kalendar i Kazne']]],
['blk',.2,4.7,['Auto na servisu?','Sajt ga ne nudi'],'Servis, kvar ili privatna upotreba, jednim formularom']];
SCAP.forEach(x=>CAPS.push([x[1],x[2],'',x[3],x[4],1,null,Array.isArray(x[4])?1:0,x[0]]));
$('#cap').innerHTML=CAPS.map((c,i)=>`<div class="cp" id="cp${i}" style="position:absolute;left:0;right:0;top:0"><div class="row"><div class="t">${c[3].map((l,j)=>`<span class="ln"><span id="cl${i}_${j}">${l}</span></span>`).join('')}</div></div><div class="s" id="cs${i}">${Array.isArray(c[4])?`<span class="sr2"><span id="csr${i}">${c[4][0][3]}</span></span>`:c[4]}</div></div>`).join('');

const SCN=[{id:'assign',w:26.0,d:4.4},{id:'wa',w:30.65,d:5.8},{id:'ret',w:35.85,d:5.6},{id:'reg',w:44.3,d:5.8},{id:'sez',w:44.3,d:7.0},{id:'gap',w:44.3,d:6.6},{id:'pra',w:44.3,d:5.6},{id:'stf',w:44.3,d:7.6},{id:'blk',w:44.3,d:4.8}];

const G=$('#G'),O=$('#O'),LP=$('#LP'),PA=$('#PA'),CAM=$('#cam');
const gfin=$('#gfin'),gtap=$('#gtap'),ofin=$('#ofin'),otap=$('#otap'),cur=$('#cur'),clk=$('#clk');
let LANG=null;
function setLang(l){if(LANG===l)return;LANG=l;document.querySelectorAll('#gui [data-k]').forEach(e=>{e.textContent=I18[e.dataset.k][l]});$('#gflag').innerHTML=FL[l];tx($('#glang'),l.toUpperCase())}
const PH={w:440,h:940,z:1.0615};
function phW(o,ux,uy){return[o.x+(13+ux*PH.z-PH.w/2)*o.s,o.y+(13+uy*PH.z-PH.h/2)*o.s]}
function lpW(o,sx,sy){return[o.x+(sx+20-660)*o.s,o.y+(sy+22-423)*o.s]}
function place(el,o){st(el,{transform:`translate3d(${r2(o.x-el.offsetWidth/2)}px,${r2(o.y-el.offsetHeight/2)}px,${r2(o.z||0)}px) rotateX(${r2(o.rx||0)}deg) rotateY(${r2(o.ry||0)}deg) rotateZ(${r2(o.rz||0)}deg) scale(${o.s})`,opacity:String(r2(o.op))})}
function cen(root,sel){let e=root.querySelector(sel),x=e.offsetWidth/2,y=e.offsetHeight/2;while(e&&e!==root){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}return[x,y]}
function sa(el,k,v){if(!el._a)el._a={};if(el._a[k]!==v){el.setAttribute(k,v);el._a[k]=v}}
const KH=.93,CX=1360,CY=540;
function camV(t){const[x,y,s]=KV(t,CAMK);return[x,y,t<22.1?1+(s-1)*.72:s]}
const GA={x:540,y:790,s:1.12},OA={x:540,y:790,s:1.12},LA={x:540,y:780,s:.74};
const ry=r=>Y0+ROWS[r][0]+ROWS[r][1]/2;
const g=(ux,uy)=>phW(GA,ux,uy),o_=(ux,uy)=>phW(OA,ux,uy),l=(a,b)=>lpW(LA,a,b);
const GUI=$('#gui'),OUI=O.querySelector('.ui'),ADM=$('.adm');
const M={};
function measure(){
 M.h1=cen(GUI,'.gh1');M.f1=cen(GUI,'#gfd1');M.d18=cen(GUI,'#dd18');M.d21=cen(GUI,'#dd21');M.ok=cen(GUI,'#gshok');
 M.search=cen(GUI,'#gsearch');M.book=cen(GUI,'#gbook');M.send=cen(GUI,'#gsend');
 M.notif=cen(OUI,'#onot');M.app=cen(OUI,'#ffapp i');M.yes=cen(OUI,'#rcyes');M.rc=cen(OUI,'#rc');
 const ai=OUI.querySelector('#ffapp i');let e=ai,x=0,y=0;while(e&&e!==OUI){x+=e.offsetLeft;y+=e.offsetTop;e=e.offsetParent}M.appR=[x,y,ai.offsetWidth,ai.offsetHeight];
 M.ana=cen(ADM,'#bAn');M.jo=cen(ADM,'#bJo');M.p2u=cen(ADM,'#p2u');M.kbtn=cen(ADM,'#kbtn');
 M.nav=NAV.map((_,i)=>{const c=cen(ADM,'#nav'+i);return[c[0]-38,c[1]+2]});
}
let CAMK=null;
function buildCam(){CAMK=[
 [0,540,790,1],[0.45,540,790,1],
 [1.25,...o_(195,385),1.45],[2.45,...o_(195,388),1.47,E.lin],
 [3.05,540,790,1],[4.4,540,790,1],
 [5.0,...g(195,M.h1[1]+4),1.55],[6.4,...g(195,M.h1[1]+8),1.55,E.lin],
 [7.2,...g(195,640),1.42],[8.8,...g(195,645),1.42,E.lin],
 [9.3,...g(195,505),1.6],[9.85,...g(195,505),1.6,E.lin],
 [10.45,540,790,1],[10.7,540,790,1],
 [11.3,...g(195,420),1.32],[12.0,...g(195,420),1.32,E.lin],
 [12.55,540,790,1.08],[12.75,540,790,1.08],
 [13.35,...g(195,520),1.62],[14.05,...g(195,522),1.62,E.lin],
 [14.5,...g(195,700),1.25],[15.2,...g(195,700),1.25,E.lin],
 [15.85,540,790,1],[19.4,540,790,1],
 [20.05,...o_(195,M.rc[1]-6),1.45],[21.45,...o_(195,M.rc[1]-2),1.48,E.lin],
 [22.1,...o_(195,M.rc[1]),3.4,E.in],
 [22.101,540,780,1],[23.8,540,780,1],
 [24.55,...l(640,ry('P1')+40),1.85],[26.0,...l(660,ry('P1')+40),1.85,E.lin],
 [26.75,...l(650,ry('C2')+24),1.9],[28.9,...l(655,ry('C2')+24),1.9,E.lin],
 [29.55,...l(640,ry('C3')+56),2.05],[30.55,...l(645,ry('C3')+56),2.05,E.lin],
 [31.25,...l(770,ry('P1')+80),1.9],[32.35,...l(775,ry('P1')+80),1.9,E.lin],
 [33.2,540,790,1],[33.65,540,790,1],
 [34.3,540,640,1.42],[35.0,540,645,1.42,E.lin],
 [35.8,...l(745,305),2.25],[39.45,...l(745,330),2.25,E.lin],
 [40.05,...l(600,400),1.16],[40.5,...l(604,400),1.16,E.lin],
 [41.2,...l(745,360),1.42],[44.25,...l(745,440),1.45,E.lin],
 [44.8,...l(600,480),1.2],[48.4,...l(612,486),1.22,E.lin],
 [49.25,540,880,1.04],[60,540,880,1.04]
];}
function cam(t){const[x,y,s]=camV(t);st(CAM,{transform:`translate(${r2(CX-x*s*KH)}px,${r2(CY-y*s*KH)}px) scale(${r2(s*KH*10000)/10000})`})}

function caps(t,T){let day=false;CAPS.forEach((c,i)=>{const[a,b]=c,el=$('#cp'+i);const vis=t>a-.05&&t<b+.05;st(el,{display:vis?'block':'none'});if(!vis)return;day=!!c[5];
 const out=P(t,b-.4,b,E.io);st(el,{opacity:String(r2(1-out)),transform:`translateY(${r2(-16*out)}px)`});
 c[3].forEach((_,j)=>{const s0=c[6]?c[6][j]:a+j*.1,p=P(t,s0,s0+.75,E.expo);st($(`#cl${i}_${j}`),{transform:`translateY(${r2((1-p)*110)}%)`})});
 const ps=P(t,a+.3,a+.9,E.out);st($('#cs'+i),{opacity:String(r2(ps)),transform:`translateY(${r2((1-ps)*12)}px)`});
 if(Array.isArray(c[4])){const R=c[4],u=c[7]?T:t;let k=0;R.forEach((r,j)=>{if(u>=r[0])k=j});let y=0,op=1;
  R.forEach((r,j)=>{if(!j)return;const s=r[0];if(u>s-.2&&u<s){const p=E.in((u-(s-.2))/.2);y=-70*p;op=1-p}else if(u>=s&&u<s+.34){const p=E.out((u-s)/.34);y=70*(1-p);op=p}});
  const el2=$('#csr'+i);tx(el2,R[k][3]);st(el2,{top:r2(y)+'%',opacity:String(r2(op))})}
});
 const c=$('#cap');const cn=day?'day':'';if(c.className!==cn)c.className=cn}

const MODS=[[2.45,2.45,.9],[4.9,6.9,3.2],[11.5,11.5,.7],[13.7,13.7,1.0],[15.8,15.8,1.3],[17.3,17.3,.5],[19.5,19.5,.5],[21.25,21.25,3.0],[24.9,24.9,1.0],[28.7,28.7,.6],[29.75,29.75,3.2],[34.6,34.6,1.6],[38.9,38.9,1.6],[40.5,44.25,5.2],[44.35,48.45,4.2],[50.4,50.4,1.0],[53.4,53.4,1.0],[57.0,57.0,2.0],...SCN.map(x=>[x.w,x.w,x.d])].sort((p,q)=>p[0]-q[0]);
const KN=(()=>{const K=[[0,0]];let T=0,W=0;const push=(a,b)=>{const l=K[K.length-1];if(Math.abs(l[0]-a)>1e-9||Math.abs(l[1]-b)>1e-9)K.push([a,b])};for(const[a,b,r]of MODS){T+=a-W;W=a;push(T,W);T+=r===null?58.9-T:r;W=b;push(T,W)}T+=60-W;push(T,60);return K})();
function warp(T){for(let i=1;i<KN.length;i++){if(T<=KN[i][0]){const[a,wa]=KN[i-1],[b,wb]=KN[i];return wa+(wb-wa)*(T-a)/(b-a)}}return T}
function winv(W){for(let i=1;i<KN.length;i++){const[a,wa]=KN[i-1],[b,wb]=KN[i];if(wb>wa&&W<=wb)return a+(b-a)*(W-wa)/(wb-wa)}return W}
const F1=winv(21.25),F2=winv(29.75),D1=3.0,D2=3.2;
function s2w(sx,sy,S,W){const[cx,cy,cs]=camV(W);return{x:cx+(sx-CX)/(cs*KH),y:cy+(sy-CY)/(cs*KH),s:S/(cs*KH)}}
const CH=[[-1,3.05,'Sarajevo · 23:51','n'],[3.35,16.1,'Minut ranije · Minhen, 23:50','n'],[16.1,22.05,'Sarajevo · 23:51','n'],[22.4,30.7,'Sarajevo · sljedeće jutro, 08:10','d'],[30.7,35.05,'Aerodrom Sarajevo · 10:00','d'],[35.9,39.8,'Mjesec dana kasnije','d'],[39.8,48.4,'Kraj mjeseca','d']];
CAPS[3][4][1][0]=F1+.1;CAPS[5][4][1][0]=F2-.1;
const CHR=[...CH.map((c,i)=>{const r=[winv(c[0]),winv(c[1]),c[2],c[3]];if(i===2)r[1]=F1;if(i===3)r[1]=F2;return r}),[F1+.15,F1+D1-.05,'Minhen · 23:52','n'],[F2+.15,F2+D2,'Drugi gost gleda isti auto','d']];
function chips(T){const els=[$('#chA'),$('#chB')];const used=[false,false];
 CHR.forEach((c,i)=>{const[a,b,txt,m]=c;if(T<a||T>b)return;const el=els[i%2];used[i%2]=true;
  const pin=P(T,a,a+.45,E.expo),po=P(T,b-.3,b,E.io);
  if(el._txt!==txt){el._txt=txt;el.querySelector('span').textContent=txt}const cls='chp '+m;if(el.className!==cls)el.className=cls;
  st(el,{opacity:String(r2(pin*(1-po))),transform:`translateY(${r2((1-pin)*14-po*10)}px)`,display:'flex'})});
 els.forEach((e,i)=>{if(!used[i])st(e,{display:'none'})})}

function bg(t){st($('#bgD'),{opacity:String(r2(K(t,[[0,0],[21.95,0],[23.0,1,E.io],[48.4,1],[49.25,0,E.io]])))})}

function tap(fin,ring,t,keys,taps){
 const vis=keys.find(k=>t>=k[0]&&t<=k[1]);
 if(!vis){st(fin,{opacity:'0'});st(ring,{opacity:'0'});return}
 const[ta,tb,pts]=vis;const x=K(t,pts.map(p=>[p[0],p[1]])),y=K(t,pts.map(p=>[p[0],p[2]]));
 const fi=P(t,ta,ta+.2,E.out)*(1-P(t,tb-.2,tb,E.out));let pr=0,rp=-1;
 taps.forEach(c=>{if(t>=c-.12&&t<=c+.12)pr=1-Math.abs(t-c)/.12;if(t>=c&&t<=c+.45)rp=(t-c)/.45});
 st(fin,{opacity:String(r2(fi)),left:r2(x)+'px',top:r2(y)+'px',transform:`scale(${r2(1-.18*pr)})`});
 if(rp>=0)st(ring,{opacity:String(r2(1-rp)),left:r2(x)+'px',top:r2(y)+'px',transform:`scale(${r2(1+1.2*E.out(rp))})`});else st(ring,{opacity:'0'});
}

const SW=[5.2,5.8,6.4];
const langAt=t=>t<SW[0]?'bs':t<SW[1]?'en':t<SW[2]?'de':'bs';
let FLIP=null;
function flip(t){
 if(!FLIP)FLIP=[['.grate span',0,0],['.gloc span',0,0],['.gh1',1,.03],['.gcard small,.gcard [data-k="f1v"],#gd1,#gd2,#gsearch span',0,.07],['.gbelow',1,.1],['#gflag,#glang',0,0]].map(f=>[[...GUI.querySelectorAll(f[0])],f[1],f[2]]);
 FLIP.forEach(([els,mv,d])=>{let op=1,y=0;
  SW.forEach(s=>{if(t>s-.16&&t<s){const p=E.in((t-(s-.16))/.16);op=1-p;y=-9*p}else if(t>=s&&t<s+.3+d){const p=E.out(cl((t-s-d)/.3));op=p;y=12*(1-p)}});
  els.forEach(el=>{st(el,{opacity:String(r2(op))});if(mv)st(el,{marginTop:r2(y)+'px'})})});
}

function guest(t){
 const vis=(t>3.1&&t<17.0)||t>48.7;st(G,{display:vis?'block':'none'});if(!vis)return;
 const ret=t>40;let o;
 if(!ret){const pe=P(t,3.2,4.35,E.expo),flat=P(t,4.35,4.85,E.io),back=P(t,14.35,15.05,E.io),ex=P(t,16.05,16.95,E.in);
  o={x:540-ex*620,y:L(1520,790,pe),z:-ex*200,s:1.12,rx:L(30,6,pe)*(1-flat)+3*back,ry:L(-18,-9,pe)*(1-flat)-6*back+ex*38,op:P(t,3.15,3.6,E.out)*(1-P(t,16.55,16.95))};}
 else{const pe=P(t,48.8,50.05,E.expo);o={x:L(-260,212,pe),y:1000,z:90,s:.5,rx:4,ry:L(34,16,pe),op:P(t,48.8,49.2)};}
 place(G,o);tx(GUI.querySelector('.gs span'),'23:50');['#gp1','#gp2','#gp3'].forEach(q=>st($(q),{display:'block'}));
 setLang(ret?'bs':langAt(t));flip(ret?99:t);
 st($('#gdrop'),{display:'none'});
 const so=P(t,6.95,7.4,E.expo),sc=P(t,8.9,9.25,E.io),sh=ret?0:so*(1-sc);
 st($('#gsheet'),{transform:`translateY(${r2((1-sh)*520)}px)`,display:sh>0?'block':'none'});st($('#gshade'),{opacity:String(r2(sh)),display:sh>0?'block':'none'});
 const s1=t>7.8,s2=t>8.35;
 for(let d=17;d<=22;d++){const e=$('#dd'+d);let cls=d===17?'td':'';if(s1&&d===18)cls+=(s2?' s0':'');if(s2&&d===21)cls+=' s1';if(s2&&(d===19||d===20))cls+=' in';if(e.className!==cls)e.className=cls;
  const sel=(s1&&d===18)||(s2&&d===21);const has=!!e.querySelector('b');if(sel&&!has){e.insertAdjacentHTML('afterbegin','<b></b>');e.style.color='#fff';e.style.fontWeight='700'}if(!sel&&has){e.querySelector('b').remove();e.style.color='';e.style.fontWeight=''}
  const b=e.querySelector('b');if(b){const tt=d===18?7.8:8.35;st(b,{transform:`scale(${r2(E.back(P(t,tt,tt+.3,E.lin)))})`})}}
 const sum=!s1?'Izaberite dan preuzimanja':!s2?'Izaberite dan vraćanja':'<b>18. do 21. dec</b> · 3 dana';const se=$('#gshsum');if(se._h!==sum){se._h=sum;se.innerHTML=sum}
 st($('#gshok'),{opacity:s2?'1':'.45',filter:t>8.78&&t<8.92?'brightness(.88)':'none'});
 const d1=t>9.0||ret;const k1=d1?'d1':'ph',k2=d1?'d2':'ph';
 if($('#gd1')._k!==k1+LANG){$('#gd1')._k=k1+LANG;$('#gd1').textContent=I18[k1][LANG];$('#gd1').className=d1?'':'ph'}
 if($('#gd2')._k!==k2+LANG){$('#gd2')._k=k2+LANG;$('#gd2').textContent=I18[k2][LANG];$('#gd2').className=d1?'':'ph'}
 st($('#gfd1'),{background:t>6.8&&t<7.2?'var(--brt)':'#fff'});st($('#gfd2'),{background:'#fff'});
 st($('#gsearch'),{filter:t>9.68&&t<9.82?'brightness(.88)':'none'});
 const s12=P(t,10.15,10.65,E.io4),s23=P(t,12.25,12.8,E.io4),s34=P(t,15.05,15.45,E.io);
 st($('#gp1'),{transform:`translateX(${ret?0:r2(-s12*390)}px)`});
 st($('#gp2'),{transform:`translateX(${ret?390:r2((1-s12)*390-s23*390)}px)`});
 st($('#gp2in'),{transform:`translateY(${r2(-P(t,10.8,11.45,E.io)*36)}px)`});
 st($('#gp3'),{transform:`translateX(${ret?390:r2((1-s23)*390)}px)`});
 st($('#gp4'),{opacity:String(ret?0:r2(s34)),display:!ret&&s34>0?'block':'none'});
 st($('#gck'),{transform:`scale(${r2(E.back(P(t,15.2,15.55,E.lin)))})`});
 st($('#gstep3'),{width:r2(P(t,14.9,15.15)*100)+'%'});
 const gm=P(t,15.5,15.9,E.soft);st($('#gmail'),{opacity:String(ret?0:r2(gm)),transform:`translateY(${r2((1-gm)*-110)}px)`});
 st($('#gsend'),{filter:t>14.73&&t<14.87?'brightness(.88)':'none'});
 st($('#gbook'),{filter:t>11.83&&t<11.97?'brightness(.88)':'none'});
 tap(gfin,gtap,t,[
  [6.45,10.15,[[6.45,250,600],[6.75,...M.f1],[7.0,...M.f1],[7.55,...M.d18],[7.95,...M.d18],[8.2,...M.d21],[8.5,...M.d21],[8.75,...M.ok],[9.05,...M.ok],[9.6,...M.search],[10.15,...M.search]]],
  [11.35,12.25,[[11.35,240,660],[11.75,M.book[0],M.book[1]-36],[12.25,M.book[0],M.book[1]-36]]],
  [14.4,15.15,[[14.4,240,700],[14.67,...M.send],[15.15,...M.send]]]
 ],[6.9,7.8,8.35,8.85,9.75,11.9,14.8]);
}

function owner(t){
 const vis=t<3.4||(t>16.1&&t<22.15)||t>48.8;st(O,{display:vis?'block':'none'});if(!vis)return;
 const ret=t>40;let o;
 if(t<4){const w=P(t,0,1.1,E.out),ex=P(t,2.9,3.45,E.in);o={x:540-ex*80,y:790-ex*90,z:-ex*700,s:1.12,rx:5*(1-w)+6*ex,ry:-8*(1-w)+22*ex,op:1-P(t,2.95,3.35)};}
 else if(!ret){const pe=P(t,16.15,17.2,E.expo),fl=P(t,17.25,17.9,E.io);
  o={x:L(1180,540,pe),y:790,z:L(-180,0,pe),s:1.12,rx:4*(1-fl),ry:L(-38,-8,pe)*(1-fl),op:P(t,16.15,16.5)*(1-P(t,21.6,22.1,E.io))};}
 else{const pe=P(t,48.9,50.15,E.expo);o={x:L(1340,868,pe),y:1000,z:120,s:.5,rx:4,ry:L(-34,-16,pe),op:P(t,48.9,49.3)};}
 place(O,o);
 st($('#ldim'),{opacity:String(r2(t<4?.72*(1-P(t,.2,.42,E.out)):0))});
 st($('#dgi'),{top:r2(t<4?-1.2*(1-P(t,2.5,2.85,E.io4)):-1.2)+'em'});
 const n=t<4?P(t,.32,.87,E.soft):1;st($('#onot'),{opacity:String(r2(t<4?P(t,.32,.5):1)),transform:`translateY(${r2((1-n)*-150)}px) scale(${r2(.96+.04*n)})`});
 const un=ret?1:t<4?0:P(t,18.05,18.45,E.io4);st($('#olock'),{transform:`translateY(${r2(-un*100)}%)`,display:un<1?'block':'none'});
 const ap=ret?1:t<4?0:P(t,18.95,19.35,E.io4);const[ax,ay,aw,ah]=M.appR;
 st($('#appz'),{left:r2(L(ax,0,ap))+'px',top:r2(L(ay,0,ap))+'px',width:r2(L(aw,390,ap))+'px',height:r2(L(ah,861,ap))+'px',borderRadius:r2(L(15,0,ap))+'px',display:ap>0&&ap<1?'block':'none'});
 const am=ret?1:t<4?0:P(t,19.2,19.45);st($('#am'),{opacity:String(r2(am)),display:am>0?'block':'none'});
 const ok=ret||t>20.7;
 tx($('#rcst'),ok?'Potvrđeno':'Upit');$('#rcst').className='stt '+(ok?'ok':'w');
 tx($('#amsub'),ok?'Sve rezervacije su potvrđene':'1 novi upit čeka potvrdu');st($('#ambadge'),{display:ok?'none':'flex'});
 tx($('#rcyes'),ok?'Potvrđeno':'Potvrdi');st($('#rcyes'),{background:ok?'#16A34A':'var(--br)',filter:t>20.48&&t<20.62?'brightness(.88)':'none'});
 const ts=ret?0:P(t,20.8,21.15,E.soft);st($('#amtoast'),{opacity:String(r2(ts)),transform:`translateY(${r2((1-ts)*30)}px)`});
 tap(ofin,otap,t,[
  [17.45,18.1,[[17.45,260,620],[17.75,...M.notif],[18.1,...M.notif]]],
  [18.45,19.15,[[18.45,250,620],[18.73,...M.app],[19.15,...M.app]]],
  [20.05,20.9,[[20.05,250,720],[20.4,...M.yes],[20.9,...M.yes]]]
 ],[17.9,18.85,20.55]);
}

const PG=[[0,'pgCal',2],[34.65,'pgKz',3],[40.35,'pgAn',7],...TOUR.filter(r=>r[2]>=0).map(r=>[r[0]+.03,'mp'+r[2],r[1]]),[48.7,'pgCal',2]];
const PGIDS=['pgCal','pgKz','pgAn','mp0','mp1','mp2','mp3'];
function pages(t){let k=0;PG.forEach((p,i)=>{if(t>=p[0])k=i});const cu=PG[k],pv=k>0?PG[k-1]:null;
 const d=cu[1]==='pgKz'?.4:.34,p=k>0?P(t,cu[0],cu[0]+d,E.io):1,dx=cu[1]==='pgKz'?120:44;
 PGIDS.forEach(id=>{const el=$('#'+id);let op=0,x=0;
  if(id===cu[1]){op=p;x=(1-p)*dx}else if(pv&&id===pv[1]&&p<1){op=1-p;x=-p*dx}
  st(el,{display:op>0?'block':'none',opacity:String(r2(op)),left:r2(x)+'px',right:r2(-x)+'px'})});
 NAV.forEach((_,i)=>{const on=i===cu[2]||(pv&&p<.5&&i===pv[2]&&false);const cn='anav'+(on?' on':'');const el=$('#nav'+i);if(el.className!==cn)el.className=cn});
}

const C_=2*Math.PI*62;let TLEN=0;
const fmtN=v=>Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g,'.');
function analytics(t){
 if(t<40.25||t>45.5)return;
 const kp=P(t,40.6,41.75,E.out);
 tx($('#kv0'),fmtN(13640*kp)+' KM');tx($('#kv1'),Math.round(78*kp)+' %');tx($('#kv2'),String(Math.round(6*kp)));
 const base=tY(0);
 TB.forEach((b,i)=>{const p=P(t,40.8+i*.022,41.22+i*.022,E.out);const h=(base-tY(b*60))*p;const el=$('#tb'+i);sa(el,'y',r2(base-h));sa(el,'height',r2(h))});
 const lp=P(t,41.15,42.55,E.io);const tl=$('#tline');sa(tl,'stroke-dasharray',`${r2(TLEN)} ${r2(TLEN)}`);sa(tl,'stroke-dashoffset',r2(TLEN*(1-lp)));
 const dp=P(t,42.45,42.8,E.out),pt=tPts[21];const dot=$('#tdot');sa(dot,'cx',pt[0].toFixed(1));sa(dot,'cy',pt[1].toFixed(1));sa(dot,'opacity',r2(dp));sa(dot,'r',r2(2+2.5*E.back(dp)));
 const a=P(t,41.45,42.55,E.io)*8;let s0=0;
 DN.forEach((d,i)=>{const len=cl(a-s0,0,d[1])/8*C_;const el=$('#dn'+i);sa(el,'stroke-dasharray',`${r2(Math.max(0,len-2))} ${r2(C_)}`);sa(el,'stroke-dashoffset',r2(-s0/8*C_));s0+=d[1]});
 TOP.forEach((c,i)=>{const p=P(t,42.15+i*.09,42.8+i*.09,E.out);st($('#tp'+i),{width:r2(c[2]/2430*100*p)+'%'})});
}

function laptop(t){
 const vis=t>22.05;st(LP,{display:vis?'block':'none'});if(!vis)return;
 let o;
 if(t<32.5){const pe=P(t,22.1,23.35,E.expo),tilt=P(t,23.65,24.35,E.io);o={x:540,y:780,s:L(1.05,.74,pe),rx:L(0,10,pe)*(1-tilt),op:P(t,22.1,22.5)};}
 else if(t<34.95){const p=P(t,32.5,33.4,E.io);o={x:540,y:L(780,700,p),z:-260*p,s:.74,rx:8*p,op:L(1,.35,p)};}
 else if(t<48.5){const p=P(t,34.95,35.75,E.io);o={x:540,y:L(700,780,p),z:L(-260,0,p),s:.74,rx:L(8,0,p),ry:-5*P(t,44.35,45.2,E.io)+9*P(t,45.2,48.4,E.lin),op:L(.35,1,p)};}
 else{const p=P(t,48.5,49.8,E.expo);o={x:540,y:L(780,880,p),z:L(0,-60,p),s:L(.74,.56,p),rx:L(0,6,p),ry:L(4,0,p),op:1};}
 place(LP,o);
 pages(t);analytics(t);
 $('#bJo').className='bar';
 const rg=P(t,24.8,25.9,E.out),gw=(3*CW-3)+12+14*rg,gh=46+10*rg;
 st($('#ring'),{left:r2(4.42*CW+(3*CW-3)/2-gw/2)+'px',top:r2(155+17-gh/2)+'px',width:r2(gw)+'px',height:r2(gh)+'px',opacity:String(r2(t>24.8&&t<25.9?(1-rg)*.9:0))});
 const dg=P(t,27.4,28.2,E.io),rb=P(t,28.4,28.9,E.back),lift=t>27.3&&t<28.45;
 const dy=t<28.4?48*dg:48*(1-rb);
 st($('#bAn'),{top:`${r2(283+dy)}px`,boxShadow:lift?'0 14px 26px -8px rgba(0,0,0,.4)':'none',zIndex:'5'});
 const conflict=t>27.8&&t<28.55;$('#bEm').className='bar'+(conflict?' err':'');$('#drC3').className='vrow'+(conflict?' red':'');$('#lrC3').className='vrow'+(conflict?' red':'');
 const ts=P(t,28.55,28.9,E.soft)*(1-P(t,30.4,30.75));st($('#toast'),{left:'330px',top:`${r2(94+ROWS.C3[0]+82+(1-ts)*14)}px`,opacity:String(r2(ts))});
 st($('#pop'),{display:'none'});
 const p2=P(t,31.55,31.8,E.out)*(1-P(t,32.45,32.6));
 st($('#pop2'),{left:`${r2(28+250+4.42*CW-20)}px`,top:`${r2(94+155+34+10-(1-p2)*8)}px`,opacity:String(r2(p2)),display:p2>0?'block':'none'});
 st($('#p2u'),{filter:t>32.18&&t<32.32?'brightness(.85)':'none'});
 const pl='J39-K-391',n=Math.floor(cl((t-36.05)/.09,0,9));tx($('#kplt'),t>36.0?pl.slice(0,n):'');
 $('#kpl').className='kin'+(t>35.9&&t<37.0?' f':'');st($('#kcar'),{opacity:t>35.9&&t<37.0&&(Math.floor(t*3)%2===0)?'1':'0'});
 tx($('#kdtt'),t>37.1?'19.12.2026.':'');$('#kdt').className='kin'+(t>37.0&&t<37.3?' f':'');
 tx($('#ktmt'),t>37.35?'14:35':'');$('#ktm').className='kin'+(t>37.25&&t<37.55?' f':'');
 st($('#kbtn'),{filter:t>37.73&&t<37.87?'brightness(.85)':'none'});
 const kr=P(t,38.0,38.45,E.out);st($('#kres'),{opacity:String(r2(kr)),position:'relative',top:`${r2((1-kr)*16)}px`});
 const kl=P(t,38.3,38.85,E.out);st($('#kcard'),{boxShadow:`0 ${r2(22*kl)}px ${r2(44*kl)}px -${r2(18*kl)}px rgba(194,65,12,${r2(.35*kl)})`,top:`${r2(-4*kl)}px`});
 st($('#kugo'),{display:'none'});
 const N=M.nav,TT=TOUR.filter(r=>r[2]>=0),TC=TT.map(r=>r[0]);
 const CK=[
  [26.5,29.65,[[26.5,1000,720],[27.1,M.ana[0]-2,M.ana[1]-2],[27.4,M.ana[0]-2,M.ana[1]-2],[28.2,M.ana[0]-2,M.ana[1]+46],[28.45,M.ana[0]-2,M.ana[1]+46],[29.25,M.ana[0]+110,M.ana[1]+150]]],
  [30.7,32.5,[[30.7,1010,540],[31.3,M.jo[0]+10,M.jo[1]-2],[31.55,M.jo[0]+10,M.jo[1]-2],[32.05,M.p2u[0]-2,M.p2u[1]-2],[32.5,M.p2u[0]-2,M.p2u[1]-2]]],
  [36.45,40.9,[[36.45,1150,340],[37.5,M.kbtn[0]-4,M.kbtn[1]-4],[39.5,M.kbtn[0]-4,M.kbtn[1]-4],[40.15,...N[7]],[40.4,...N[7]],[40.9,N[7][0]+300,N[7][1]+60]]],
  [44.45,48.45,[[44.45,700,480],...TT.flatMap(r=>[[r[0]-.1,...N[r[1]]],[r[0]+.1,...N[r[1]]]]),[48.45,...N[9]]]]
 ];
 const CLK=[31.45,32.2,37.8,40.3,...TC];
 const C=CK.find(k=>t>=k[0]&&t<=k[1]);
 if(C){const x=K(t,C[2].map(p=>[p[0],p[1]])),y=K(t,C[2].map(p=>[p[0],p[2]]));const f=P(t,C[0],C[0]+.25)*(1-P(t,C[1]-.25,C[1]));
  const down=(t>27.3&&t<28.4)||CLK.some(c=>t>c-.03&&t<c+.07);
  st(cur,{opacity:String(r2(f)),left:`${r2(x)}px`,top:`${r2(y)}px`,width:down?'22px':'24px',height:down?'31px':'34px'});
  const cks=[27.3,...CLK].find(c=>t>=c&&t<=c+.4);
  if(cks!==undefined){const p=(t-cks)/.4,d=36*(.6+.9*E.out(p));st(clk,{opacity:String(r2(1-p)),left:r2(x+3-d/2+18)+'px',top:r2(y+3-d/2+18)+'px',width:r2(d)+'px',height:r2(d)+'px'})}else st(clk,{opacity:'0'});
 }else{st(cur,{opacity:'0'});st(clk,{opacity:'0'})}
}

function paperF(t){
 const vis=t>32.4&&t<35.9;st(PA,{display:vis?'block':'none'});if(!vis)return;
 const pe=P(t,32.45,33.45,E.expo),ex=P(t,35.1,35.8,E.in);
 place(PA,{x:540,y:L(1700,790,pe)+ex*1100,z:L(-200,0,pe),s:1,rx:L(28,3,pe),ry:0,rz:L(4,0,pe),op:P(t,32.45,32.75)});
 PA.querySelectorAll('.pf').forEach((f,i)=>{const a=32.95+i*.11,p=P(t,a,a+.28,E.out),h=P(t,a,a+.2)*(1-P(t,a+.5,a+1.1));
  st(f.querySelector('span'),{opacity:String(r2(p)),transform:`translateY(${r2((1-p)*6)}px)`});st(f.querySelector('i'),{opacity:String(r2(h))})});
}

function insertWeb(T){
 const u=T-F2,on=u>-.25&&u<D2+.4;
 st($('#gp5'),{display:on?'block':'none'});
 if(!on)return 0;
 st(G,{display:'block'});
 const pe=P(u,-.15,.5,E.expo),ex=P(u,D2-.4,D2+.15,E.in);
 const w=s2w(L(2350,CX,pe)+ex*1000,L(600,560,pe),1.0,29.75);
 place(G,{x:w.x,y:w.y,z:0,s:w.s,rx:L(6,2,pe),ry:L(-30,-5,pe)-ex*30,op:P(u,-.15,.1)*(1-P(u,D2-.1,D2+.15))});
 tx(GUI.querySelector('.gs span'),'08:12');['#gp1','#gp2','#gp3','#gp4','#gdrop'].forEach(q=>st($(q),{display:'none'}));
 st($('#gmail'),{opacity:'0'});st($('#gsheet'),{display:'none'});st($('#gshade'),{display:'none'});st(gfin,{opacity:'0'});st(gtap,{opacity:'0'});
 [19,20].forEach((d,i)=>{const p=P(u,.65+i*.16,.95+i*.16,E.out),k=Math.sin(Math.PI*P(u,.6+i*.16,1.0+i*.16));st($('#g5d'+d+' i'),{width:r2(36*p)+'%'});st($('#g5d'+d),{transform:`scale(${r2(1+.07*k)})`})});
 return P(u,-.2,.2,E.io)*(1-P(u,D2-.25,D2+.15,E.io));
}
function insertMail(T){
 const u=T-F1,on=u>-.1&&u<D1+.15;
 st($('#glock'),{display:on?'block':'none'});
 if(!on)return 0;
 st(G,{display:'block'});
 const pe=P(u,0,.5,E.expo),ex=P(u,D1-.35,D1+.1,E.in);
 const w=s2w(L(2350,CX,pe)+ex*1000,L(610,580,pe),1.25,21.25);
 place(G,{x:w.x,y:w.y,z:0,s:w.s,rx:L(6,2,pe),ry:L(-30,-5,pe)-ex*30,op:P(u,0,.25)*(1-P(u,D1-.15,D1+.1))});
 st($('#gmail'),{opacity:'0'});st(gfin,{opacity:'0'});st(gtap,{opacity:'0'});
 const n=P(u,.55,1.05,E.soft);st($('#gmn'),{opacity:String(r2(P(u,.55,.72))),transform:`translateY(${r2((1-n)*-150)}px) scale(${r2(.96+.04*n)})`});
 return P(u,0,.35,E.io)*(1-P(u,D1-.3,D1+.05,E.io));
}
function inserts(T){const a=insertWeb(T),b=insertMail(T),o=Math.max(a,b);st($('#dimv'),{display:o>0?'block':'none',opacity:String(r2(o))})}

const OUT=[['Sajt za goste.','Aplikacija za vas.','Isti sistem na telefonu i na računaru'],['Vaše boje, vaš logo,','vaš domen.','Gotovo za 2 do 6 sedmica'],['Ovaj sistem može raditi','i u vašem rent a caru.','Plaćate jednom, bez provizije · paketi od 1.290 KM']];
const PH0=[49.1,52.05,55.25];
const BR0={br:[37,99,235],brd:[29,78,216],brl:[219,234,254],brt:[239,246,255],brb:[147,197,253],brf:[191,219,254]};
const BR1={br:[15,118,110],brd:[17,94,89],brl:[204,251,241],brt:[240,253,250],brb:[94,234,212],brf:[153,246,228]};
function sv(el,k,v){if(!el._v)el._v={};if(el._v[k]!==v){el.style.setProperty(k,v);el._v[k]=v}}
const hx=c=>'#'+c.map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
function brand(t){[[LP,52.35,'#ylL'],[G,52.55,'#ylG'],[O,52.75,'#ylO']].forEach(([el,t0,yl])=>{const p=P(t,t0,t0+.6,E.io);
 for(const k in BR0){const c=BR0[k].map((v,i)=>L(v,BR1[k][i],p));sv(el,'--'+k,hx(c));if(k==='br')sv(el,'--brrgb',c.map(Math.round).join(','))}
 const lg=$(yl),im=lg.previousElementSibling;st(lg,{opacity:String(r2(p))});st(im,{opacity:String(r2(1-p))})})}
function outro(t){
 const vis=t>48.8;st($('#outro'),{display:vis?'block':'none'});brand(t);if(!vis)return;
 const ph=t<PH0[1]-.1?0:t<PH0[2]-.1?1:2,T0=PH0[ph],o=OUT[ph];
 if($('#ot1')._t!==o[0]){tx($('#ot1'),o[0]);tx($('#ot2'),o[1]);tx($('#os'),o[2])}
 const a=P(t,T0,T0+.8,E.expo),b=P(t,T0+.12,T0+.92,E.expo),s=P(t,T0+.5,T0+1.1,E.out);
 const XE=ph<2?PH0[ph+1]-.5:99,xa=P(t,XE,XE+.4,E.in),xb=P(t,XE+.05,XE+.45,E.in);
 st($('#ot1'),{transform:`translateY(${r2((1-a)*110-xa*110)}%)`});st($('#ot2'),{transform:`translateY(${r2((1-b)*110-xb*110)}%)`});
 st($('#os'),{opacity:String(r2(s*(1-xa))),transform:`translateY(${r2((1-s)*12)}px)`});
 const cr=0;st($('#ocr'),{opacity:String(r2(cr)),transform:`translateY(${r2((1-cr)*10)}px)`});
 [0,1,2].forEach(i=>{const p=P(t,49.9+i*.09,50.4+i*.09,E.out);const[qx,qy,qs]=camV(t);st($('#odl'+i),{left:r2(CX+([212,540,868][i]-qx)*qs*KH)+'px',top:r2(CY+(1268-qy)*qs*KH)+'px',opacity:String(r2(p)),transform:`translateX(-50%) translateY(${r2((1-p)*10)}px)`})});
 const lg=P(t,55.9,56.5,E.out),u=P(t,56.1,56.7,E.out),u2=P(t,56.3,56.9,E.out);
 st($('#ol'),{opacity:String(r2(lg)),transform:`translateY(${r2((1-lg)*12)}px)`});
 st($('#ou'),{opacity:String(r2(u)),transform:`translateY(${r2((1-u)*10)}px)`});
 st($('#ou2'),{opacity:String(r2(u2)),transform:`translateY(${r2((1-u2)*10)}px)`});
}

window.render=function(T){const t=warp(T);bg(t);cam(t);guest(t);owner(t);laptop(t);paperF(t);inserts(T);caps(t,T);chips(T);outro(t)};
window.DUR=winv(58.9);
document.fonts.ready.then(()=>{setLang('bs');st($('#gsheet'),{display:'block'});st($('#am'),{display:'block'});st($('#pop2'),{left:`${r2(28+250+4.42*CW-20)}px`,top:`${r2(94+155+34+10)}px`,display:'block'});measure();buildCam();TLEN=$('#tline').getTotalLength();window.READY=true;render(0)});

const SC={};(()=>{const acc={};SCN.forEach(x=>{const base=winv(x.w);const off=acc[x.w]||0;SC[x.id]={...x,t0:base+off};acc[x.w]=off+x.d})})();
CAPS.forEach(c=>{if(c[8]==='stf'){c[4][0][0]=SC.stf.t0;c[4][1][0]=SC.stf.t0+3.6}});
const SCHIP={wa:['Sarajevo · 09:40','d'],ret:['Aerodrom Sarajevo · 21.12., 10:35','d'],sez:['Prije sezone','d'],gap:['Prije sezone','d'],pra:['Prije sezone','d'],stf:['Prije sezone','d'],blk:['Kad zatreba','d']};
const SPAGE={reg:['pgAn',7],stf:['pgStf',9],ret:['pgRet',1],sez:['pgSez',5],gap:['pgGap',5],pra:['pgPra',9],blk:['pgCal',2],assign:['pgCal',2],wa:['pgCal',2]};
const ALLPG=['pgCal','pgKz','pgAn','mp0','mp1','mp2','mp3','pgRet','pgSez','pgGap','pgPra','pgStf'];
const pageOf=(id,u)=>id==='stf'&&u>=3.6?['mp0',0]:id==='reg'&&u>=2.8?['mp1',4]:SPAGE[id];
const M2={};let CAMNOW=[540,790,1];
function activeScene(T){for(const id in SC){const S=SC[id];if(T>=S.t0&&T<S.t0+S.d)return S}return null}
function bl(u,d,r=.6){return P(u,0,r,E.io)*(1-P(u,d-r,d,E.io))}

function setLang(l){if(LANG===l)return;LANG=l;document.querySelectorAll('#gui [data-k]').forEach(e=>{e.textContent=I18[e.dataset.k][l]});$('#gflag').innerHTML=FL[l];tx($('#glang'),l.toUpperCase());const c=$('#gcur');if(c)tx(c,l==='bs'?'KM':'EUR')}

const SWIN=SCN.map(x=>[SC[x.id].t0,SC[x.id].t0+x.d]);
function segs(aR,bR){let Lx=[[aR,bR]];SWIN.forEach(([p0,p1])=>{Lx=Lx.flatMap(([p,q])=>p1<=p||p0>=q?[[p,q]]:[...(p0>p?[[p,p0]]:[]),...(p1<q?[[p1,q]]:[])])});return Lx.filter(([p,q])=>q-p>.8||p<0)}
const CAPR=CAPS.map(c=>{if(c[8]){const S=SC[c[8]];return[[S.t0+c[0],S.t0+c[1]]]}return segs(winv(c[0]),winv(c[1]))});
function caps(t,T){let day=false;
 CAPS.forEach((c,i)=>{const el=$('#cp'+i);const sg=CAPR[i].find(([p,q])=>T>p-.05&&T<q+.05);st(el,{display:sg?'block':'none'});if(!sg)return;
  const[a,b]=sg,first=sg===CAPR[i][0];day=day||!!c[5];
  const out=P(T,b-.4,b,E.io);st(el,{opacity:String(r2(1-out)),transform:`translateY(${r2(-16*out)}px)`});
  c[3].forEach((_,j)=>{const s0=c[6]&&first&&!c[8]?winv(c[6][j]):a+j*.1,p=P(T,s0,s0+.75,E.expo);st($(`#cl${i}_${j}`),{transform:`translateY(${r2((1-p)*110)}%)`})});
  const ps=P(T,a+.3,a+.9,E.out);st($('#cs'+i),{opacity:String(r2(ps)),transform:`translateY(${r2((1-ps)*12)}px)`});
  if(Array.isArray(c[4])){const R=c[4].map(r=>[c[7]?r[0]:winv(r[0]),r[3]]);let k=0;R.forEach((r,j)=>{if(T>=r[0])k=j});let y=0,op=1;
   R.forEach((r,j)=>{if(!j)return;const s=r[0];if(T>s-.2&&T<s){const p=E.in((T-(s-.2))/.2);y=-70*p;op=1-p}else if(T>=s&&T<s+.34){const p=E.out((T-s)/.34);y=70*(1-p);op=p}});
   const el2=$('#csr'+i);tx(el2,R[k][1]);st(el2,{top:r2(y)+'%',opacity:String(r2(op))})}});
 const c=$('#cap');const cn=day?'day':'';if(c.className!==cn)c.className=cn}

const CSPAN=(()=>{const L=[];SCN.forEach(x=>{const S=SC[x.id],ch=SCHIP[x.id];if(!ch)return;const last=L[L.length-1];if(last&&last.txt===ch[0]&&Math.abs(last.b-S.t0)<1e-6)last.b=S.t0+S.d;else L.push({a:S.t0,b:S.t0+S.d,txt:ch[0],m:ch[1]})});return L})();
let BGTXT='';
function chips(T){const els=[$('#chA'),$('#chB')],cs=$('#chS');const used=[false,false];
 const sp=CSPAN.find(s=>T>=s.a-.01&&T<s.b);let k=1,best=null,bo=0;
 if(sp){const adj=CSPAN.some(o=>o!==sp&&Math.abs(o.b-sp.a)<1e-6);k=adj?0:1-P(T,sp.a,sp.a+.3);const pin=P(T,sp.a+.15,sp.a+.6,E.expo),po=P(T,sp.b-.3,sp.b,E.io);
  const sp2=cs.querySelector('span');if(sp2._t!==sp.txt){sp2.textContent=sp.txt;sp2._t=sp.txt}const cls='chp '+sp.m;if(cs.className!==cls)cs.className=cls;
  st(cs,{display:'flex',opacity:String(r2(pin*(1-po))),transform:`translateY(${r2((1-pin)*14-po*10)}px)`});best=sp.txt;bo=pin*(1-po)}else st(cs,{display:'none'});
 CHR.forEach((c,i)=>{const[a,b,txt,m]=c;if(T<a||T>b)return;const el=els[i%2];
  const pin=P(T,a,a+.45,E.expo),po=P(T,b-.3,b,E.io),o=pin*(1-po)*k;if(o<=0.001&&sp)return;used[i%2]=true;
  if(el._txt!==txt){el._txt=txt;el.querySelector('span').textContent=txt}const cls='chp '+m;if(el.className!==cls)el.className=cls;
  st(el,{opacity:String(r2(o)),transform:`translateY(${r2((1-pin)*14-po*10)}px)`,display:'flex'});if(o>bo){bo=o;best=txt}});
 els.forEach((e,i)=>{if(!used[i])st(e,{display:'none'})});BGTXT=best||''}

function bigOf(txt){if(!txt)return'';const m=txt.match(/(\d{2}:\d{2})(?!.*\d{2}:\d{2})/);if(m)return m[1];
 if(/Mjesec dana|A month/.test(txt))return'+30';if(/Kraj mjeseca|End of/.test(txt))return'31.';if(/Prije sezone|Before the season/.test(txt))return'15.6.';if(/Drugi gost|Another guest/.test(txt))return'08:12';return''}
let BGS={cur:'',prev:'',t:0};
function bgText(T,t){const w=bigOf(BGTXT);if(w!==BGS.cur){BGS.prev=BGS.cur;BGS.cur=w;BGS.t=T}
 const p=P(T,BGS.t,BGS.t+.9,E.io),drift=-18*Math.sin(T*.07)-T*1.2%1;
 const day=parseFloat($('#bgD').style.opacity||'0')>.5;const g=$('#bgt');const cn=day?'day':'';if(g.className!==cn)g.className=cn;
 const A=$('#bgA'),B=$('#bgB');tx(A,BGS.cur);tx(B,BGS.prev);
 st(A,{opacity:String(r2(p)),transform:`translate(${r2(drift+(1-p)*60)}px,0)`});st(B,{opacity:String(r2(1-p)),transform:`translate(${r2(drift-p*60)}px,0)`});
 const[x,y,s]=CAMNOW;const gx=((-x*s*.06)%72+72)%72-72,gy=((-y*s*.06)%72+72)%72-72;st($('#grid'),{transform:`translate3d(${r2(gx)}px,${r2(gy)}px,0)`})}

function camSet(x,y,s){CAMNOW=[x,y,s];st(CAM,{transform:`translate(${r2(CX-x*s*KH)}px,${r2(CY-y*s*KH)}px) scale(${r2(s*KH*10000)/10000})`})}
function s2wNow(sx,sy,S){const[cx,cy,cs]=CAMNOW;return{x:cx+(sx-CX)/(cs*KH),y:cy+(sy-CY)/(cs*KH),s:S/(cs*KH)}}
function curSet(x,y,f,down,clickT,u){st(cur,{opacity:String(r2(f)),left:`${r2(x)}px`,top:`${r2(y)}px`,width:down?'22px':'24px',height:down?'31px':'34px'});
 const ck=clickT.find(c=>u>=c&&u<=c+.4);if(ck!==undefined){const p=(u-ck)/.4,dd=36*(.6+.9*E.out(p));st(clk,{opacity:String(r2(1-p)),left:r2(x+3-dd/2+18)+'px',top:r2(y+3-dd/2+18)+'px',width:r2(dd)+'px',height:r2(dd)+'px'})}else st(clk,{opacity:'0'})}
function curPath(u,keys,clicks){const a=keys[0][0],b=keys[keys.length-1][0];if(u<a||u>b){st(cur,{opacity:'0'});st(clk,{opacity:'0'});return}
 const x=K(u,keys.map(k=>[k[0],k[1]])),y=K(u,keys.map(k=>[k[0],k[2]])),f=P(u,a,a+.25)*(1-P(u,b-.25,b));curSet(x,y,f,clicks.some(c=>u>c-.03&&u<c+.07),clicks,u)}
function pageMix(id,alpha,nav){ALLPG.forEach(p=>{const el=$('#'+p);if(p===id){st(el,{display:alpha>0?'block':'none',opacity:String(r2(alpha)),left:'0px',right:'0px'});return}
 if(alpha>=1){st(el,{display:'none'});return}const o=parseFloat(el.style.opacity||'0')*(1-alpha);if(el.style.display!=='none')st(el,{opacity:String(r2(o))})});
 if(alpha>.5)NAV.forEach((_,i)=>{const cn='anav'+(i===nav?' on':'');const el=$('#nav'+i);if(el.className!==cn)el.className=cn})}
const L2=(sx,sy)=>lpW(LA,sx,sy);

function sceneInit(){
 const lpd=LP.style.display;LP.style.display='block';
 const show=(sel,o)=>{const e=$(sel);st(e,Object.assign({display:'block'},o||{}));return e};
 const P2L=28+250+4.42*CW-20,P2T=94+155+34+10;
 show('#pop2',{left:P2L+'px',top:P2T+'px'});show('#wam',{left:(P2L+312)+'px',top:(P2T+40)+'px'});
 show('#pop',{left:(28+250+5.42*CW-20)+'px',top:(94+56+13+34+10)+'px'});show('#blk',{left:'420px',top:'300px'});
 ['#pgRet','#pgSez','#pgGap','#pgPra','#pgStf'].forEach(q=>show(q,{opacity:'1'}));$('#sznew').style.height='48px';show('#screds');show('#bdd');
 Object.assign(M2,{har:cen(ADM,'#bHa'),popok:cen(ADM,'#popok'),p2w:cen(ADM,'#p2w'),wi4:cen(ADM,'#wi4'),jo:cen(ADM,'#bJo'),rtime:cen(ADM,'#rtime'),rf4:cen(ADM,'#rf4'),rsave:cen(ADM,'#rsave'),szadd:cen(ADM,'#szadd'),pp2:cen(ADM,'#pp2'),tplus:cen(ADM,'.stp .pl'),tgl:cen(ADM,'#tgl'),blkok:cen(ADM,'#blkok'),nav2:M.nav[2],bell:cen(ADM,'#bell'),bdi:cen(ADM,'#bdi'),sname:cen(ADM,'#sname'),sbtn:cen(ADM,'#sbtn'),swa:cen(ADM,'#swa')});
 $('#sznew').style.height='';['#pop2','#wam','#pop','#blk','#pgRet','#pgSez','#pgGap','#pgPra','#pgStf','#screds','#bdd'].forEach(q=>{const e=$(q);e.style.display='none';e._s&&(delete e._s.display)});
 LP.style.display=lpd;
 $('#dz').insertAdjacentHTML('beforeend',barHTML(['bSv','O2',6.42,8.42,'sv','','Servis','']));
 const sv=$('#bSv');sv.querySelector('.lg').remove();st(sv,{opacity:'0'});
}

const HARY0=ROWS.lane[0]+(ROWS.lane[1]-34)/2,HARY1=ROWS.C4[0]+(ROWS.C4[1]-34)/2;
function persist(T){const A=SC.assign,e=A.t0+2.0;const p=P(T,e,e+.6,E.io);const h=$('#bHa');
 st(h,{top:r2(L(HARY0,HARY1,p))+'px',zIndex:'6',boxShadow:p>0&&p<1?'0 14px 26px -8px rgba(0,0,0,.35)':'none'});const cls='bar'+(p<.5?' w':'');if(h.className!==cls)h.className=cls;
 tx($('#lanecnt'),T>e+.3?'Nema rezervacija bez auta':'1 rezervacija bez auta');
 const B=SC.blk,bp=P(T,B.t0+1.7,B.t0+2.2,E.out);st($('#bSv'),{opacity:String(r2(bp))});
 const st2=$('#lrO2 .st');if(st2)tx(st2,T>B.t0+1.9?'Servis 20.12. do 22.12.':'Slobodan')}

const SR={
 assign(u,S){const b=bl(u,S.d);return{cam:[...L2(880,400),1.9],b,page:'pgCal',
  run(){const pp=P(u,1.05,1.3,E.out)*(1-P(u,1.95,2.15));st($('#pop'),{display:pp>0?'block':'none',opacity:String(r2(pp)),transform:'none'});
   st($('#popok'),{filter:u>1.83&&u<1.97?'brightness(.85)':'none'});
   curPath(u,[[.4,1100,700],[.95,M2.har[0]-30,M2.har[1]-2],[1.15,M2.har[0]-30,M2.har[1]-2],[1.75,M2.popok[0]-2,M2.popok[1]-2],[1.95,M2.popok[0]-2,M2.popok[1]-2],[2.6,M2.popok[0]+120,M2.popok[1]+160]],[1.05,1.9])}}},
 wa(u,S){const b=bl(u,S.d);return{cam:[...L2(1080,470),1.75],b,page:'pgCal',
  run(){st($('#toast'),{opacity:'0'});
   const p2=P(u,.95,1.15,E.out)*(1-P(u,2.45,2.65));st($('#pop2'),{display:p2>0?'block':'none',opacity:String(r2(p2)),left:`${r2(28+250+4.42*CW-20)}px`,top:`${r2(94+155+34+10)}px`});
   const wm=P(u,1.65,1.85,E.out)*(1-P(u,2.45,2.65));st($('#wam'),{display:wm>0?'block':'none',opacity:String(r2(wm))});
   WAT.forEach((_,i)=>{const on=i===4&&u>2.1;const e=$('#wi'+i);const cn='wi'+(on?' on':'');if(e.className!==cn)e.className=cn});
   st($('#p2w'),{filter:u>1.53&&u<1.67?'brightness(1.25)':'none'});
   curPath(u,[[.3,1150,720],[.8,M2.jo[0]+10,M2.jo[1]-2],[1.0,M2.jo[0]+10,M2.jo[1]-2],[1.5,M2.p2w[0]-40,M2.p2w[1]-2],[1.7,M2.p2w[0]-40,M2.p2w[1]-2],[2.2,M2.wi4[0]-40,M2.wi4[1]-2],[2.45,M2.wi4[0]-40,M2.wi4[1]-2],[2.8,M2.wi4[0]+60,M2.wi4[1]+120]],[.9,1.6,2.35]);
   const pe=P(u,2.45,3.0,E.expo),ex=P(u,5.15,5.7,E.in);const on=u>2.4&&u<5.75;
   st($('#gwa'),{display:on?'block':'none'});
   if(on){st(G,{display:'block'});const w=s2wNow(L(2350,1650,pe)+ex*700,560,.92);place(G,{x:w.x,y:w.y,z:0,s:w.s,rx:L(6,2,pe),ry:L(-30,-8,pe)-ex*30,op:P(u,2.45,2.7)*(1-P(u,5.45,5.7))});
    st($('#gmail'),{opacity:'0'});st(gfin,{opacity:'0'});st(gtap,{opacity:'0'});
    const dots=P(u,3.0,3.15)*(1-P(u,3.5,3.6));st($('#wdots'),{display:u<3.6?'flex':'none',opacity:String(r2(dots))});
    const m=P(u,3.55,3.9,E.back);st($('#wmsg'),{display:u>=3.55?'block':'none',opacity:String(r2(P(u,3.55,3.7))),transform:`scale(${r2(.9+.1*m)})`,transformOrigin:'0 0'})}}}},
 ret(u,S){const b=bl(u,S.d,.5);return{cam:[...L2(840,370),1.5],b,page:'pgRet',
  run(){const full='21.12.2026. 10:35',n=Math.floor(cl((u-1.1)/.045,0,full.length));tx($('#rtimet'),u>1.05?full.slice(0,n):'');
   $('#rtime').className='rin'+(u>1.0&&u<2.0?' f':'');st($('#rcar'),{opacity:u>1.0&&u<2.0&&Math.floor(u*3)%2===0?'1':'0'});
   st($('#rnote'),{opacity:String(r2(P(u,1.95,2.25)))});
   ['rf0','rf1','rf2','rf3','rf4'].forEach((id,i)=>{const on=i===4&&u>2.45;const e=$('#'+id);if(e.className!==(on?'on':''))e.className=on?'on':''});
   st($('#rsave'),{filter:u>2.93&&u<3.07?'brightness(.85)':'none'});st($('#rok'),{opacity:String(r2(P(u,3.1,3.35)))});
   const done=u>3.1;tx($('#rst'),done?'Završeno':'U toku');$('#rst').className='pll '+(done?'zz':'bl');
   curPath(u,[[.4,1200,700],[.9,M2.rtime[0]-60,M2.rtime[1]],[1.1,M2.rtime[0]-60,M2.rtime[1]],[2.3,M2.rf4[0]-6,M2.rf4[1]-2],[2.5,M2.rf4[0]-6,M2.rf4[1]-2],[2.9,M2.rsave[0]-20,M2.rsave[1]-2],[3.1,M2.rsave[0]-20,M2.rsave[1]-2],[3.6,M2.rsave[0]+90,M2.rsave[1]+110]],[1.0,2.4,3.0])}}},
 sez(u,S){const b=P(u,0,.5,E.io);const k=P(u,2.6,4.0,E.io);return{cam:[...L2(L(760,760,k),L(330,470,k)),L(1.38,1.48,k)],b,page:'pgSez',
  run(){const r=P(u,1.05,1.4,E.out);st($('#sznew'),{height:r2(48*r)+'px',opacity:String(r2(r)),marginTop:r2(8*r)+'px'});
   const ty=(el,s,a,cps=.04)=>tx($(el),u>a?s.slice(0,Math.floor(cl((u-a)/cps,0,s.length))):'');
   ty('#szn','Ljetna sezona',1.4);ty('#szd','15.6. do 15.9.',1.95);ty('#szm','Najkraći najam 5 dana',2.35,.03);
   st($('#szch'),{opacity:String(r2(P(u,2.9,3.2)))});[0,1,2].forEach(i=>{const p=P(u,3.2+i*.22,3.55+i*.22,E.out);st($('#szc'+i),{opacity:String(r2(p)),position:'relative',top:r2((1-p)*8)+'px'})});
   st($('#szadd'),{filter:u>.93&&u<1.07?'brightness(.85)':'none'});
   curPath(u,[[.35,1200,700],[.85,M2.szadd[0]-20,M2.szadd[1]-2],[1.05,M2.szadd[0]-20,M2.szadd[1]-2],[1.6,M2.szadd[0]-140,M2.szadd[1]+130]],[1.0])}}},
 gap(u,S){return{cam:[...L2(L(745,700,P(u,1,4,E.io)),L(380,430,P(u,1,4,E.io))),L(1.45,1.62,P(u,1,4,E.io))],b:1,page:'pgGap',
  run(){const pulse=.55+.45*Math.sin(u*6);const fill=P(u,3.0,3.5,E.out);
   st($('#ghole'),{opacity:String(r2(u<3.0?L(1,pulse,P(u,.4,.8)):1-fill))});
   const g2=$('#gf2');const on=u>1.2;if(g2.className!==(on?'on':''))g2.className=on?'on':'';
   st($('#pgGap .qsite'),{opacity:String(r2(P(u,1.9,2.3))),transform:`translateY(${r2((1-P(u,1.9,2.3,E.out))*10)}px)`});
   st($('#gnew'),{opacity:String(r2(fill)),left:`calc(${(6/14*100).toFixed(3)}% + ${r2((1-fill)*-20)}px)`});
   st(cur,{opacity:'0'});st(clk,{opacity:'0'})}}},
 pra(u,S){return{cam:[...L2(745,400),1.38],b:1,page:'pgPra',
  run(){['pp0','pp1','pp2','pp3'].forEach((id,i)=>{const on=u>1.0?i===2:i===0;const e=$('#'+id);if(e.className!==(on?'on':''))e.className=on?'on':''});
   tx($('#tol'),u>2.0?'2 sata':'1 sat');const tg=P(u,3.0,3.25,E.io);st($('#tgl'),{background:tg>.5?'var(--br)':'#D4D4D8'});st($('#tgl i'),{left:r2(3+22*tg)+'px'});
   curPath(u,[[.35,1200,700],[.85,M2.pp2[0]-6,M2.pp2[1]-2],[1.05,M2.pp2[0]-6,M2.pp2[1]-2],[1.85,M2.tplus[0]-6,M2.tplus[1]-2],[2.05,M2.tplus[0]-6,M2.tplus[1]-2],[2.85,M2.tgl[0]-6,M2.tgl[1]-2],[3.1,M2.tgl[0]-6,M2.tgl[1]-2],[3.7,M2.tgl[0]+80,M2.tgl[1]+120]],[1.0,2.0,3.0])}}},
 reg(u,S){const k=P(u,2.6,3.3,E.io);return{cam:[...L2(L(1020,900,k),L(200,450,k)),L(1.8,1.75,k)],b:1,page:'pgAn',
  run(){st($('#bellb'),{opacity:String(r2(P(u,.2,.45)*(1-P(u,2.4,2.6)))),transform:`scale(${r2(E.back(P(u,.2,.5,E.lin)))})`});
   const dd=P(u,1.1,1.3,E.out)*(1-P(u,2.45,2.6));st($('#bdd'),{display:dd>0?'block':'none',opacity:String(r2(dd)),top:r2(56+(1-dd)*-6)+'px'});
   st($('#bdi'),{filter:u>2.33&&u<2.47?'brightness(.95)':'none'});
   const x=P(u,2.6,3.0);if(x>0){st($('#pgAn'),{display:x<1?'block':'none',opacity:String(r2(1-x))});st($('#mp1'),{display:'block',opacity:String(r2(x)),left:'0px',right:'0px'});NAV.forEach((_,i)=>{const cn='anav'+(i===(x>.5?4:7)?' on':'');const el=$('#nav'+i);if(el.className!==cn)el.className=cn})}
   const pl=Math.sin(Math.PI*P(u,3.3,3.9));st($('#vcreg'),{boxShadow:u>3.2?`0 0 0 ${r2(2+3*pl)}px rgba(245,158,11,${r2(.5+.3*pl)})`:'none'});
   curPath(u,[[.4,1150,600],[.9,M2.bell[0]-6,M2.bell[1]-2],[1.1,M2.bell[0]-6,M2.bell[1]-2],[2.2,M2.bdi[0]-60,M2.bdi[1]],[2.45,M2.bdi[0]-60,M2.bdi[1]],[2.9,M2.bdi[0]-140,M2.bdi[1]+160]],[1.0,2.4])}}},
 stf(u,S){const k=P(u,3.4,4.3,E.io);return{cam:[...L2(L(760,620,k),L(390,420,k)),L(1.42,1.22,k)],b:1,page:'pgStf',
  run(){const n=Math.floor(cl((u-1.0)/.045,0,9));tx($('#snamet'),u>1.0?'Stefan D.'.slice(0,n):'');st($('#snph'),{display:u>1.0?'none':'inline'});
   $('#sname').className='rin'+(u>.95&&u<1.85?' f':'');st($('#scar'),{opacity:u>.95&&u<1.85&&Math.floor(u*3)%2===0?'1':'0'});
   st($('#sbtn'),{filter:u>1.78&&u<1.92?'brightness(.85)':'none'});const c=P(u,1.95,2.3,E.out);st($('#screds'),{display:c>0?'block':'none',opacity:String(r2(c)),transform:`translateY(${r2((1-c)*8)}px)`});
   const r=P(u,2.05,2.4,E.out);st($('#snew'),{height:r2(56*r)+'px',opacity:String(r2(r)),borderBottom:r>.5?'1px solid #F4F4F5':'0'});
   st($('#swa'),{filter:u>2.83&&u<2.97?'brightness(.88)':'none'});
   const x=P(u,3.4,3.8);if(x>0){st($('#pgStf'),{display:x<1?'block':'none',opacity:String(r2(1-x))});st($('#mp0'),{display:'block',opacity:String(r2(x)),left:'0px',right:'0px'})}
   workerView(P(u,3.7,4.3,E.io));
   curPath(u,[[.4,1200,700],[.85,M2.sname[0]-120,M2.sname[1]],[1.0,M2.sname[0]-120,M2.sname[1]],[1.7,M2.sbtn[0]-30,M2.sbtn[1]-2],[1.9,M2.sbtn[0]-30,M2.sbtn[1]-2],[2.75,M2.swa[0]-40,M2.swa[1]-2],[2.95,M2.swa[0]-40,M2.swa[1]-2],[3.4,M2.swa[0]+80,M2.swa[1]+120]],[.95,1.85,2.9])}}},
 blk(u,S){const b=1-P(u,S.d-.5,S.d,E.io);return{cam:[...L2(840,600),1.45],b,page:'pgCal',
  run(){const bp=P(u,.3,.55,E.out)*(1-P(u,1.5,1.7));st($('#blk'),{display:bp>0?'block':'none',opacity:String(r2(bp)),transform:`translateY(${r2((1-bp)*10)}px)`,left:'420px',top:'300px'});
   st($('#blkok'),{filter:u>1.33&&u<1.47?'brightness(1.3)':'none'});
   curPath(u,[[.5,1150,760],[1.25,M2.blkok[0]-20,M2.blkok[1]-2],[1.45,M2.blkok[0]-20,M2.blkok[1]-2],[2.1,M2.blkok[0]+150,M2.blkok[1]+190]],[1.4])}}}
};

const WKEEP=[0,2,3];
function workerView(k){NAV.forEach((_,i)=>{const e=$('#nav'+i);if(WKEEP.includes(i)){st(e,{height:'40px',opacity:'1',marginBottom:'4px'});return}
 st(e,{height:r2(40*(1-k))+'px',opacity:String(r2(1-k)),marginBottom:r2(4*(1-k))+'px',overflow:'hidden'})});
 tx($('#avt'),k>.5?'SD':'VR');tx(document.querySelector('.atop .ad'),k>.5?'Radnik':'Admin');
 if(k>.5)NAV.forEach((_,i)=>{const cn='anav'+(i===0?' on':'');const el=$('#nav'+i);if(el.className!==cn)el.className=cn})}
function scenes(T,t){const f=camV(t);if(!M2.har){camSet(...f);return}persist(T);
 const A=activeScene(T);['pgRet','pgSez','pgGap','pgPra','pgStf'].forEach(p=>{if(!A||(SPAGE[A.id][0]!==p&&!(A&&SCN[SCN.findIndex(x=>x.id===A.id)-1]&&SPAGE[SCN[SCN.findIndex(x=>x.id===A.id)-1].id][0]===p&&T-A.t0<.4)))st($('#'+p),{display:'none',opacity:'0'})});
 if(!A||A.id!=='stf')workerView(0);if(!A||A.id!=='wa'){st($('#gwa'),{display:'none'});st($('#wam'),{display:'none'})}if(!A||A.id!=='blk')st($('#blk'),{display:'none'});if(!A||A.id!=='reg'){st($('#bdd'),{display:'none'});st($('#bellb'),{opacity:'0'});st($('#vcreg'),{boxShadow:'none'})}
 if(!A){camSet(...f);return}
 const u=T-A.t0,R=SR[A.id](u,A),ix=SCN.findIndex(x=>x.id===A.id),prev=SCN[ix-1],next=SCN[ix+1];
 const pAdj=prev&&Math.abs(SC[prev.id].t0+SC[prev.id].d-A.t0)<1e-6,nAdj=next&&Math.abs(SC[next.id].t0-(A.t0+A.d))<1e-6;
 const c0=pAdj?SR[prev.id](SC[prev.id].d,SC[prev.id]).cam:f,ci=P(u,0,.7,E.io),tg=R.cam;
 let cc=[0,1,2].map(i=>L(c0[i],tg[i],ci));if(!nAdj){const co=P(u,A.d-.7,A.d,E.io);cc=cc.map((v,i)=>L(v,f[i],co))}camSet(...cc);
 const pg=SPAGE[A.id];
 if(pAdj&&pageOf(prev.id,SC[prev.id].d)[0]!==pg[0]){const pf=P(u,0,.35),pp=pageOf(prev.id,SC[prev.id].d);ALLPG.forEach(p=>{const el=$('#'+p),o=p===pg[0]?pf:p===pp[0]?1-pf:0;st(el,{display:o>0?'block':'none',opacity:String(r2(o)),left:'0px',right:'0px'})});
  const nv=pf>.5?pg[1]:pp[1];NAV.forEach((_,i)=>{const cn='anav'+(i===nv?' on':'');const el=$('#nav'+i);if(el.className!==cn)el.className=cn})}
 else{let al=pAdj?1:P(u,0,.35);if(!nAdj)al*=1-P(u,A.d-.35,A.d);pageMix(pg[0],al,pg[1])}
 st(cur,{opacity:'0'});st(clk,{opacity:'0'});R.run()}

document.fonts.ready.then(()=>{sceneInit()});
const _render=window.render;
window.render=function(T){const t=warp(T);bg(t);guest(t);owner(t);laptop(t);paperF(t);inserts(T);scenes(T,t);caps(t,T);chips(T);bgText(T,t);outro(t)};
window.DUR=winv(58.9);

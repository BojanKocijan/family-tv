// Local metadata-only snapshot and exact EPG/country contract from approved TV #6. No AV URLs from the M3U.
const noEpg=["EPG nije učitan","Nema podataka","Nema podataka"];
const catalogueSnapshot=[{"name":"GOOI&meer (Hilversum)","epgId":"NHGooi.nl","sourceGroup":"Holandija"},{"name":"NH Nieuws","epgId":"NH.nl","sourceGroup":"Holandija"},{"name":"AT5 Amsterdam","epgId":"AT5.nl","sourceGroup":"Holandija"},{"name":"RTV Utrecht","epgId":"RTV.Utrecht.nl","sourceGroup":"Holandija"},{"name":"Omroep Flevoland","epgId":"Omroep.Flevoland.nl","sourceGroup":"Holandija"},{"name":"1Almere TV","epgId":"1AlmereTV.nl","sourceGroup":"Holandija"},{"name":"SALTO 1 Amsterdam","epgId":"Salto1.nl","sourceGroup":"Holandija"},{"name":"SALTO 2 Amsterdam","epgId":"Salto2.nl","sourceGroup":"Holandija"},{"name":"Rijnmond","epgId":"RTV.Rijnmond.nl","sourceGroup":"Holandija"},{"name":"Omroep West","epgId":"RTV.West.nl","sourceGroup":"Holandija"},{"name":"Omroep Brabant","epgId":"Omroep.Brabant.nl","sourceGroup":"Holandija"},{"name":"Omroep Gelderland","epgId":"Omroep.Gelderland.nl","sourceGroup":"Holandija"},{"name":"Oost","epgId":"Oost.nl","sourceGroup":"Holandija"},{"name":"RTV Noord","epgId":"RTV.Noord.nl","sourceGroup":"Holandija"},{"name":"RTV Drenthe","epgId":"RTV.Drenthe.nl","sourceGroup":"Holandija"},{"name":"Omrop Fryslân","epgId":"Omrop.Fryslân.nl","sourceGroup":"Holandija"},{"name":"Omroep Zeeland","epgId":"Omroep.Zeeland.nl","sourceGroup":"Holandija"},{"name":"L1 TV Limburg","epgId":"L1.TV.nl","sourceGroup":"Holandija"},{"name":"SBS6 Classics","epgId":"SBS6Classics.nl","sourceGroup":"Holandija"},{"name":"BNR Nieuwsradio - studio","epgId":"BNRNieuwsradio.nl","sourceGroup":"Holandija"},{"name":"UStad Utrecht","epgId":"UStad.nl","sourceGroup":"Holandija"},{"name":"Haarlem105","epgId":"Haarlem105TV.nl","sourceGroup":"Holandija"},{"name":"OPEN Rotterdam","epgId":"OPENRotterdamTV.nl","sourceGroup":"Holandija"},{"name":"Studio040 Eindhoven","epgId":"Studio040TV.nl","sourceGroup":"Holandija"},{"name":"RTV 1 Vojvodina","epgId":"RTV.1.rs","sourceGroup":"Srbija"},{"name":"RTV 2 Vojvodina","epgId":"RTV.2.rs","sourceGroup":"Srbija"},{"name":"Novosadska TV","epgId":"Novosadska.TV.rs","sourceGroup":"Srbija"},{"name":"TV Kragujevac","epgId":"TV.Kragujevac.rs","sourceGroup":"Srbija"},{"name":"RTV Novi Pazar","epgId":"RTV.Novi.Pazar.rs","sourceGroup":"Srbija"},{"name":"TV AS Šabac","epgId":"TV.AS.rs","sourceGroup":"Srbija"},{"name":"KTV Zrenjanin","epgId":"KTV.Zrenjanin.rs","sourceGroup":"Srbija"},{"name":"TV Hram","epgId":"TV.Hram.rs","sourceGroup":"Srbija"},{"name":"Pi kanal Pirot","epgId":"TV.PI.kanal.rs","sourceGroup":"Srbija"},{"name":"TV Pirot","epgId":"TV.Pirot.rs","sourceGroup":"Srbija"},{"name":"TV Jefimija","epgId":"TV.Jefimija.rs","sourceGroup":"Srbija"},{"name":"Super TV Smederevo","epgId":"SuperTVSmederevo.rs","sourceGroup":"Srbija"},{"name":"Pannon TV - Subotica (HU)","epgId":"Pannon.RTV.rs","sourceGroup":"Srbija"},{"name":"SOS Kanal Plus (SR)","epgId":"SOS.Kanal.Plus.rs","sourceGroup":"Sport"},{"name":"Bike Channel (IT)","epgId":"BikeChannel.it","sourceGroup":"Sport"},{"name":"RTRS","epgId":"RTRS.rs","sourceGroup":"Bosna i Hercegovina"},{"name":"RTV Zenica","epgId":"RTV.Zenica.HD.ba","sourceGroup":"Bosna i Hercegovina"},{"name":"TVCG MNE","epgId":"TVMNE.(RTCG.Sat.(BIH)).ba","sourceGroup":"Crna Gora"},{"name":"TV Nikšić","epgId":"TVNiksic.me","sourceGroup":"Crna Gora"},{"name":"TV Jadran - Split","epgId":"TV.Jadran.hr","sourceGroup":"Hrvatska"},{"name":"Libertas TV - Dubrovnik","epgId":"Libertas.TV.hr","sourceGroup":"Hrvatska"},{"name":"Diadora TV - Zadar","epgId":"Diadora.TV.hr","sourceGroup":"Hrvatska"},{"name":"TV Nova - Pula","epgId":"TV.Nova.hr","sourceGroup":"Hrvatska"},{"name":"SBTV - Slavonski Brod","epgId":"SBTV.hr","sourceGroup":"Hrvatska"},{"name":"RTV Banovina","epgId":"RTV.Banovina.hr","sourceGroup":"Hrvatska"},{"name":"TV Veseljak Golica","epgId":"TVVeseljakGolicaHD.si","sourceGroup":"Slovenija"},{"name":"Kanal 8","epgId":"Kanal8.mk","sourceGroup":"Severna Makedonija"},{"name":"Naša TV","epgId":"Naša.TV.rs","sourceGroup":"Severna Makedonija"},{"name":"RTK 3","epgId":"RTK3.xk","sourceGroup":"Priština"},{"name":"RTV 21 Sat","epgId":"RTV21Sat.rs","sourceGroup":"Priština"},{"name":"KiKA (DE)","epgId":"KIKA.de","sourceGroup":"Dečji program"},{"name":"TRT Çocuk (TR)","epgId":"TRT.Çocuk.nl","sourceGroup":"Dečji program"},{"name":"Bloomberg Originals (EN)","epgId":"BloombergOriginals.us","sourceGroup":"Biznis i dokumentarci"},{"name":"NHK World Japan (EN)","epgId":"NHK.World.TV.de","sourceGroup":"Biznis i dokumentarci"},{"name":"CGTN Documentary (EN)","epgId":"CGTN.9.DOCUMENTARY.tr","sourceGroup":"Biznis i dokumentarci"},{"name":"Euronews (EN)","epgId":"Euronews.nl","sourceGroup":"Svet i geopolitika"},{"name":"DW (EN)","epgId":"DEUTSCHE.WELLE.(EN).tr","sourceGroup":"Svet i geopolitika"},{"name":"France 24 (EN)","epgId":"France.24.HD.(eng).hr","sourceGroup":"Svet i geopolitika"},{"name":"Al Jazeera (EN)","epgId":"Aljazeera.English.nl","sourceGroup":"Svet i geopolitika"},{"name":"TRT World (EN)","epgId":"TRT.WORLD.HD.tr","sourceGroup":"Svet i geopolitika"},{"name":"Africanews (EN)","epgId":"AfricanewsEnglish.fr","sourceGroup":"Svet i geopolitika"},{"name":"TV5MONDE Info (FR)","epgId":"TV5MondeInfo.fr","sourceGroup":"Svet i geopolitika"},{"name":"tagesschau24 (DE)","epgId":"tagesschau24.de","sourceGroup":"Svet i geopolitika"},{"name":"UN Web TV","epgId":"UNWebTV.us","sourceGroup":"Svet i geopolitika"},{"name":"EU - Europe by Satellite (po rasporedu)","epgId":"EbS.be","sourceGroup":"Svet i geopolitika"},{"name":"Rumunija - TVR Internațional","epgId":"TVR.International.ro","sourceGroup":"Širi region"},{"name":"Rumunija - TVR Info","epgId":"TVR.Info.ro","sourceGroup":"Širi region"},{"name":"Bugarska - TV1","epgId":"TV1.bg","sourceGroup":"Širi region"},{"name":"Mađarska - Euronews","epgId":"Euronews.hu","sourceGroup":"Širi region"},{"name":"Albanija - News 24","epgId":"News24.al","sourceGroup":"Širi region"},{"name":"Grčka - ERT Cosmos","epgId":"ERT.COSMOS.gr","sourceGroup":"Širi region"},{"name":"Grčka - ERT News","epgId":"ERTNews.gr","sourceGroup":"Širi region"},{"name":"CMC TV (HR)","epgId":"CMC.hr","sourceGroup":"Muzika iz regiona"},{"name":"TDI Radio TV (SR)","epgId":"TDIRadioTV.rs","sourceGroup":"Muzika iz regiona"},{"name":"Hit FM TV (SR)","epgId":"RadioHitFMTV.rs","sourceGroup":"Muzika iz regiona"},{"name":"Radio Karolina TV (SR)","epgId":"RadioKarolinaTV.rs","sourceGroup":"Muzika iz regiona"},{"name":"Radio Lola TV (SR)","epgId":"RadioLolaTV.rs","sourceGroup":"Muzika iz regiona"}];
const countryGroups=new Set(['Holandija','Srbija','Bosna i Hercegovina','Crna Gora','Hrvatska','Slovenija','Severna Makedonija','Priština']);
const namedCountryPrefixes=['Rumunija','Bugarska','Mađarska','Albanija','Grčka'];
// ISO 3166-1 alpha-2 list; labels do not imply any channels or licensing.
const worldCodes='AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW'.split(' ');
const regionNames=new Intl.DisplayNames(['sr-Latn'],{type:'region'});
const countryLabelOverrides={NL:'Holandija',RS:'Srbija',BA:'Bosna i Hercegovina',ME:'Crna Gora',HR:'Hrvatska',SI:'Slovenija',MK:'Severna Makedonija',RO:'Rumunija',BG:'Bugarska',HU:'Mađarska',AL:'Albanija',GR:'Grčka'};
const labelsByCode=Object.fromEntries(worldCodes.map(code=>[code,countryLabelOverrides[code]||regionNames.of(code)]));
const worldLabels=new Set(Object.values(labelsByCode));
const discoveryCounts={"AE":6,"AG":1,"AL":3,"AM":1,"AR":6,"AT":7,"AU":1,"AZ":2,"BA":3,"BE":3,"BG":2,"BI":2,"BJ":5,"BO":2,"BQ":1,"BR":10,"CA":22,"CH":2,"CI":1,"CL":8,"CM":1,"CN":18,"CO":7,"CW":2,"CY":1,"CZ":3,"DE":28,"DK":2,"DO":6,"EC":1,"EE":7,"ES":38,"FI":6,"FO":1,"FR":25,"GE":2,"GM":1,"GP":1,"GQ":1,"GR":4,"GY":1,"HK":2,"HN":5,"HR":1,"HU":2,"ID":5,"IE":1,"IL":2,"IN":22,"IQ":5,"IR":7,"IS":2,"IT":20,"JP":1,"KE":2,"KG":3,"KH":4,"KR":18,"KZ":3,"LB":1,"LC":1,"LK":1,"LT":4,"LU":7,"LV":1,"MC":1,"MD":10,"ME":4,"MK":3,"MM":1,"MN":4,"MQ":1,"MX":1,"MY":1,"MZ":2,"NG":3,"NL":22,"NO":1,"NZ":1,"PE":7,"PK":1,"PL":7,"PS":1,"PY":4,"QA":6,"RO":24,"RS":5,"RU":51,"RW":1,"SA":2,"SD":1,"SE":3,"SK":1,"SV":1,"TH":20,"TN":2,"TR":32,"TT":3,"UA":5,"UG":3,"UK":7,"US":74,"VE":3,"VN":4,"ZA":1};
const discoveryByLabel=Object.fromEntries(Object.entries(discoveryCounts).map(([code,n])=>[labelsByCode[code==='UK'?'GB':code]||code,n]));

const epgSources=Object.freeze([]); // no approved automated metadata feeds yet
const epgFreshnessMs=24*60*60*1000;
function epgChannelKey(c){return JSON.stringify([c.playlistId||'family-tv-public',c.countryCode||c.group||'',c.epgId||''])}
function resolveEpg(c,sources=epgSources,at=Date.now(),from=at,to=at+1){
 const result=(status,programmes=[],source=null)=>({status,programmes,source});
 if(c.personal)return result('personal');
 if(c.official||c.authorized!==true||!c.epgId)return result('no-source');
 const key=epgChannelKey(c), matches=sources.filter(s=>s.approved===true&&s.metadataRights==='verified'&&s.channelKeys?.includes(key));
 if(!matches.length)return result('no-source');
 // Ambiguity is a manual review issue, not permission to mix competing schedules.
 if(matches.length!==1)return result('review');
 const source=matches[0];
 if(source.available!==true||!Number.isFinite(source.checkedAt)||source.checkedAt>at)return result('unavailable',[],source.label);
 if(at-source.checkedAt>epgFreshnessMs)return result('stale',[],source.label);
 const programmes=(source.programmes||[]).filter(p=>p.channelKey===key&&typeof p.title==='string'&&p.title.trim()&&p.title.length<=300&&Number.isFinite(p.start)&&Number.isFinite(p.end)&&p.start<p.end&&p.start<to&&p.end>from).sort((a,b)=>a.start-b.start);
 if(programmes.some((p,i)=>i>0&&p.start<programmes[i-1].end))return result('review',[],source.label);
 return result(programmes.length?'ready':'no-data',programmes,source.label);
}
const epgStatusLabel=Object.freeze({'no-source':'EPG · nema potvrđenog izvora','no-data':'EPG · nema podataka','unavailable':'EPG · izvor nedostupan','stale':'EPG · zastareli podaci','review':'EPG · potrebna provera','ready':'EPG · potvrđen raspored','personal':'Moj kanal · demo'});
function countryGroup(c){
 if(labelsByCode[c.countryCode==='UK'?'GB':c.countryCode])return labelsByCode[c.countryCode==='UK'?'GB':c.countryCode];
 if(countryGroups.has(c.sourceGroup)||worldLabels.has(c.sourceGroup))return c.sourceGroup;
 if(c.sourceGroup==='Širi region'){
   const country=namedCountryPrefixes.find(x=>c.name.startsWith(x+' - '));
   if(country)return country;
 }
 // EPG IDs and parenthesized language codes are not country-of-origin claims.
 return c.sourceGroup||'Nerazvrstano';
}
function markFor(name){return name.replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/\s+/).slice(0,3).map((w,i)=>w.length<=3?w:w.slice(0,1)).join('').slice(0,5).toUpperCase()}
const personalChannel={id:0,personal:true,name:'Moj kanal',mark:'MY',group:'Moj kanal',type:'Personalizovani AI kanal · DEMO',url:'',shows:['Moj briefing','Putovanja i vreme','Moja interesovanja']};
const officialFixtures=[
['N1 Srbija','N1','Srbija i region','Zvanični web plejer','https://n1nova.live/n1-uzivo.html',['Vesti iz regiona','Razgovor','Pregled dana']],
['Nova S','NOVA','Srbija i region','Zvanični web plejer','https://n1nova.live/novas-uzivo.html',['Jutarnji program','Razgovor','Kultura']],
['RTS Svet','RTS','Srbija i region','Zvanična usluga','https://rtsplaneta.rs/sr_lat/live/tv/16889/rts-svet',['Mozaik','Kultura','Vesti']],
['RTV 1 Vojvodina','RTV','Srbija i region','IPTV katalog','',['Vesti','Regionalne priče','Dokumentarni program']],
['NPO 1','NPO1','Holandija','Zvanična usluga','https://npo.nl/start',['Nieuws','Actualiteiten','Documentaire']],
['NPO 2','NPO2','Holandija','Zvanična usluga','https://npo.nl/start',['Cultuur','Jeugd','Nieuws']],
['NPO 3','NPO3','Holandija','Zvanična usluga','https://npo.nl/start',['Sport','Evenementen','Documentaire']],
['NPO 1 Extra','NPO+','Holandija','Zvanična usluga','https://npo.nl/start',['Drama','Nieuws','Serie']],
['NPO Politiek & Nieuws','NPO P','Holandija','Zvanična usluga','https://npo.nl/start',['Debat','Nieuws','Politiek']],
['Bright TV','B','Nauka i tehnologija','Zvanični web plejer','https://www.rakuten.tv/nl/live_channels/bright-tv-nl',['Tech reviews','Innovatie','Bright Classics']],
['HRT International','HRT','Srbija i region','Zvanična usluga','https://hrti.hrt.hr/',['Kultura','Vijesti','Dokumentarni program']],
['NASA Live','NASA','Nauka i tehnologija','Zvanična web stranica','https://www.nasa.gov/live/',['Raspored događaja','Nauka','Svemir']],
['ESA Web TV','ESA','Nauka i tehnologija','Zvanična web stranica','https://watch.esa.int/',['Raspored događaja','Istraživanja','Svemir']],
['Sky News','SKY','Svet i vesti','Zvanični web plejer','https://news.sky.com/watch-live',['World news','Analysis','News']],
['DW English','DW','Svet i vesti','IPTV katalog','',['News','Analysis','Magazine']],
['ABC NEWS','ABC',labelsByCode.AU,'Zvanična stranica · dostupnost zavisi od zemlje','https://iview.abc.net.au/collection/2435',noEpg],
['CNA','CNA',labelsByCode.SG,'Zvanična stranica · dostupnost zavisi od zemlje','https://www.channelnewsasia.com/watch',noEpg],
['TaiwanPlus','TWP',labelsByCode.TW,'Zvanična stranica · dostupnost zavisi od zemlje','https://www.taiwanplus.com/taiwanplustv',noEpg],
['Arirang','AR',labelsByCode.KR,'Zvanična stranica · dostupnost zavisi od zemlje','https://www.arirang.com/live',noEpg],
['TV Brasil Web TV','TVB',labelsByCode.BR,'Zvanična stranica · programska ograničenja','https://tvbrasil.ebc.com.br/webtv/',noEpg],
['Canal Once','11',labelsByCode.MX,'Zvanična stranica · dostupnost zavisi od zemlje','https://www.canalonce.mx/en-vivo',noEpg],
['24 Horas','24H',labelsByCode.CL,'Zvanična stranica · dostupnost zavisi od zemlje','https://www.24horas.cl/envivo',noEpg]
].filter(([, , , ,url])=>url).map(([name,mark,group,type,url,shows])=>({name,mark,group,type,url,shows,official:true}));


const programmeFixtures=[
 {title:'Gradovi sutrašnjice',genre:'Dokumentarci',art:'retro-city.webp',description:'Izmišljena emisija o arhitekturi i gradovima budućnosti.'},
 {title:'Jutarnji pregled',genre:'Vesti',art:'news-fullbleed.webp',description:'Ilustrativni dnevni pregled, bez stvarnih vesti.'},
 {title:'Put kroz Evropu',genre:'Putovanja',art:'travel-fullbleed.webp',description:'Izmišljeni putopis i lokalna ilustracija.'},
 {title:'Svet nauke',genre:'Nauka i tehnologija',art:'science-fullbleed.webp',description:'Izmišljena naučna emisija; primer programskog prikaza.'},
 {title:'Vreme danas',genre:'Vesti',art:'weather-fullbleed.webp',description:'Ilustrativna prognoza, bez stvarnih podataka.'},
 {title:'Košarka uživo',genre:'Sport',art:'sport-demo.svg',description:'Primer sportske emisije; bez stvarnog prenosa.'},
 {title:'Veče kulture',genre:'Kultura',art:'retro-city.webp',description:'Ilustrativna kulturna emisija, ne stvarni raspored.'},
 {title:'Tehnološki horizonti',genre:'Nauka i tehnologija',art:'research.webp',description:'Izmišljeni razgovor o tehnologiji.'},
 {title:'Putevi i ljudi',genre:'Putovanja',art:'transport.webp',description:'Izmišljeni dokumentarni putopis.'},
 {title:'Sportski magazin',genre:'Sport',art:'track-demo.svg',description:'Primer sportskog programa, bez prenosa.'},
 {title:'Arhitektura i svetlost',genre:'Kultura',art:'chrome-deco.webp',description:'Izmišljeni kulturni magazin.'},
 {title:'Grad u pokretu',genre:'Dokumentarci',art:'drive.webp',description:'Izmišljena dokumentarna emisija o mobilnosti.'},
 {title:'Svet večeras',genre:'Vesti',art:'news-fullbleed.webp',description:'Izmišljena večernja emisija, bez stvarnih vesti.'},
 {title:'Od ideje do otkrića',genre:'Nauka i tehnologija',art:'science-fullbleed.webp',description:'Ilustrativna naučna rubrika.'},
 {title:'Život uz reku',genre:'Dokumentarci',art:'retro-city.webp',description:'Izmišljeni dokumentarni program.'},
 {title:'Dvorane i timovi',genre:'Sport',art:'sport-demo.svg',description:'Izmišljeni sportski magazin.'},
 {title:'Kultura grada',genre:'Kultura',art:'retro-city.webp',description:'Izmišljeni vodič kroz kulturne događaje.'},
 {title:'Vikend putopis',genre:'Putovanja',art:'flight-fullbleed.webp',description:'Izmišljeni putopis.'},
 {title:'Na dnevnom redu',genre:'Vesti',art:'studio-news.webp',description:'Izmišljeni razgovor o dnevnim temama.'},
 {title:'Stadioni i utakmice',genre:'Sport',art:'football-demo.svg',description:'Primer sportskog programa, bez prenosa.'},
 {title:'Ideje i umetnost',genre:'Kultura',art:'research.webp',description:'Izmišljeni kulturni magazin.'},
 {title:'Novi izumi',genre:'Nauka i tehnologija',art:'studio-science.webp',description:'Izmišljeni naučni program.'},
 {title:'Arhitektura 2035',genre:'Dokumentarci',art:'chrome-deco.webp',description:'Izmišljeni dokumentarni program.'},
 {title:'Putovanje vozom',genre:'Putovanja',art:'travel.webp',description:'Izmišljeni putopis.'},
 {title:'Poslednji autobus',genre:'Filmovi',art:'poster-bus.svg',description:'Izmišljena filmska drama o povratku kući u zimskom krajoliku.'},
 {title:'Prozor u noći',genre:'Filmovi',art:'poster-night.svg',description:'Izmišljeni film o odluci koja menja život jedne ulice.'},
 {title:'Put bez mape',genre:'Filmovi',art:'poster-drive.svg',description:'Izmišljena drama o dvoje ljudi na neplaniranom putovanju.'},
 {title:'Pisma iz sutra',genre:'Filmovi',art:'poster-house.svg',description:'Izmišljena drama o sećanju i novim počecima.'},
 {title:'Novi početak · S01 E01',genre:'Serije',art:'poster-dawn.svg',description:'Izmišljena serija o promenama na poslu i u svakodnevnom životu.'},
 {title:'Kafena pauza · S02 E03',genre:'Serije',art:'poster-coffee.svg',description:'Izmišljena serija o odlukama koje zaposleni donose u svakodnevici.'},
 {title:'Dosije 29 · S01 E04',genre:'Serije',art:'poster-case.svg',description:'Izmišljena serija o potrazi za odgovorima u malom gradu.'},
 {title:'Korak napred · S01 E02',genre:'Serije',art:'poster-desk.svg',description:'Izmišljena serija o idejama koje menjaju budućnost.'}
];

export {programmeFixtures,catalogueSnapshot, officialFixtures, labelsByCode, worldLabels, discoveryByLabel, countryGroup, markFor, resolveEpg, epgStatusLabel, personalChannel};

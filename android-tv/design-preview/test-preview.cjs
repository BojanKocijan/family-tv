const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const os=require('node:os');
(async()=>{
 const browser=await chromium.launch({headless:true});
 let screens=0;
 for(const viewport of [{width:1920,height:1080},{width:1280,height:720}]){
  const p=await browser.newPage({viewport,deviceScaleFactor:1});
  const requested=[];await p.route('http://**/*',r=>{requested.push(r.request().url());r.abort()});await p.route('https://**/*',r=>{requested.push(r.request().url());r.abort()});const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(({hasVoice})=>{
    window.__spoken=[];window.__cancelled=0;window.__paused=0;window.__resumed=0;
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>hasVoice?[{lang:'sr-RS',localService:true}]:[],speak:u=>{window.__spoken.push(u.text);window.__utterance=u},cancel:()=>window.__cancelled++,pause:()=>window.__paused++,resume:()=>window.__resumed++}});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:function(text){this.text=text}});
  },{hasVoice:viewport.width===1920});
  await p.goto('file://'+path.resolve('index.html')+'?demo-editorial=linked');
  await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.evaluate(()=>document.fonts.check('900 80px Archivo')),true);
  assert.match(await p.locator('#hero-title').evaluate(el=>getComputedStyle(el).fontFamily),/Archivo/);
  assert.ok(await p.locator('#hero-title .deco-letter').count()>4);
  assert.match(await p.locator('#hero-title .deco-letter').nth(1).evaluate(el=>getComputedStyle(el).filter),/drop-shadow/);
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-guide-'+viewport.width+'.png')});
  assert.equal(await p.locator('.row').count(),82);
  assert.equal(await p.locator('.row[data-channel="0"] .number').textContent(),'00');
  assert.equal(await p.locator('.row[data-channel="81"] .number').textContent(),'81');
  assert.equal(await p.evaluate(()=>new Set(data.filter(c=>!c.personal&&!c.official).map(c=>c.epgId)).size),81);
  assert.equal(await p.locator('[data-group="Rumunija"] .count').textContent(),'2');
  assert.equal(await p.locator('[data-group="Grčka"] .count').textContent(),'2');
  assert.equal(await p.locator('#hero-channel').textContent(),'GOOI&meer (Hilversum)');
  await p.keyboard.press('ArrowDown');
  assert.equal(await p.locator('#hero-channel').textContent(),'NH Nieuws');
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('#hero-title').textContent(),'Nema podataka');
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('#modal').evaluate(x=>x.open),true);
  assert.equal(await p.locator('#official').isVisible(),false);
  await p.keyboard.press('Escape');
  await p.locator('#favorite').click();
  await p.locator('[data-tab=fav]').click();
  assert.equal(await p.locator('.row').count(),1);
  await p.locator('[data-tab=tv]').click();
  await p.locator('[data-group="Holandija"]').click();
  assert.equal(await p.locator('.row').count(),24);
  await p.locator('#next').click();
  assert.match(await p.locator('#timeline').textContent(),/12:30/);
  await p.locator('#now').click();
  assert.match(await p.locator('#timeline').textContent(),/10:30/);
  await p.locator('[data-tab=browse]').click();
  assert.equal(await p.locator('.rail').count(),20);
  assert.equal(await p.locator('.tile').count(),102);
  assert.equal(await p.locator('.tile').filter({hasText:'ABC NEWS'}).count(),1);
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-browse-'+viewport.width+'.png')});
  await p.locator('#browse-watch').click();
  assert.equal(await p.locator('#modal-title').textContent(),'N1 Srbija');
  assert.equal(await p.locator('#official').getAttribute('href'),'https://n1nova.live/n1-uzivo.html');
  await p.keyboard.press('Escape');
  await p.locator('.tile[data-tile="1"]').first().focus();
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator(':focus').getAttribute('data-tile'),'2');
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('#modal-title').textContent(),'NH Nieuws');
  assert.equal(await p.locator('#official').isVisible(),false);
  await p.keyboard.press('Escape');
  await p.locator('[data-tab=for-you]').click();
  await p.waitForTimeout(400);
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-for-you-'+viewport.width+'.png')});
  await p.locator('[data-topic="AI i tehnologija"]').click();
  assert.equal(await p.locator('#modal-title').textContent(),'AI i tehnologija');
  assert.equal(await p.locator('#official').isVisible(),false);
  await p.locator('#close').click();
  assert.equal(await p.locator('#modal').evaluate(x=>x.open),false);
  await p.locator('#read-brief').click();
  if(viewport.width===1920){
    assert.match(await p.evaluate(()=>window.__spoken[0]),/Primer: putovanje je uskoro/);
    assert.equal(await p.locator('#read-brief').textContent(),'Zaustavi briefing');
    await p.locator('#read-brief').click();
    assert.equal(await p.evaluate(()=>window.__cancelled),1);
  }else{
    assert.match(await p.locator('#brief-status').textContent(),/nije dostupan/);
    assert.equal(await p.evaluate(()=>window.__spoken.length),0);
  }
  await p.locator('#brief-sources').click();
  assert.equal(await p.locator('#modal-title').textContent(),'Odakle dolazi briefing?');
  assert.equal(await p.locator('#official').isVisible(),false);
  await p.keyboard.press('Escape');
  await p.locator('[data-tab=tv]').click();
  await p.clock.install();
  await p.locator('.row[data-channel="0"] .channel').focus();
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('#agent-player').evaluate(x=>x.open),true);
  assert.equal(await p.locator('#agent-title').textContent(),'Hilversum → Pariz');
  assert.equal(await p.locator('#itinerary').isVisible(),true);
  assert.match(await p.locator('.agent-copy').evaluate(el=>getComputedStyle(el,'::before').backdropFilter),/blur\(22px\).*saturate\(1.2\)/);
  assert.match(await p.locator('#itinerary').evaluate(el=>getComputedStyle(el,'::before').backdropFilter),/blur\(22px\)/);
  assert.match(await p.locator('#itinerary').textContent(),/485.*NOĆENJE.*Lil/);
  await p.locator('#agent-art').evaluate(im=>im.decode());
  await p.evaluate(async()=>{for(const n of ['studio-travel','studio-science','studio-news','travel-fullbleed','weather-fullbleed','flight-fullbleed','science-fullbleed','news-fullbleed']){let image=new Image;image.src='art/'+n+'.webp';await image.decode()}});
  assert.equal(await p.locator('#agent-presenter').getAttribute('data-presenter'),'travel');
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-agent-'+viewport.width+'.png')});
  assert.equal(await p.locator('#agent-play,#agent-more,#agent-prev,#agent-next,#agent-evidence').count(),0);
  assert.equal(await p.locator('#agent-end').isVisible(),false);
  if(viewport.width===1920){
    assert.match(await p.evaluate(()=>window.__spoken.at(-1)),/485 kilometara/);
    await p.evaluate(()=>{window.__firstUtterance=window.__utterance;window.__utterance.onend()});
    assert.equal(await p.locator('#agent-title').textContent(),'12°');
    assert.match(await p.evaluate(()=>window.__spoken.at(-1)),/Sutra deset/);
    assert.match(await p.locator('#agent-kicker').textContent(),/HILVERSUM, HOLANDIJA/);
    assert.equal(await p.locator('#agent-weather').isVisible(),true);
    await p.locator('#agent-art').evaluate(im=>im.decode());
    await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-weather-'+viewport.width+'.png')});
    await p.evaluate(()=>window.__firstUtterance.onend());
    assert.equal(await p.locator('#agent-title').textContent(),'12°');
    await p.evaluate(()=>window.__utterance.onend());
    assert.equal(await p.locator('#agent-presenter').getAttribute('data-presenter'),'research');
    await p.locator('#agent-art').evaluate(im=>im.decode());
    await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-science-'+viewport.width+'.png')});
    await p.evaluate(()=>window.__utterance.onend());
    assert.equal(await p.locator('#agent-title').textContent(),'AI svet');
    assert.equal(await p.locator('#agent-end').isVisible(),false);
    const expectedLanes=['AI svet','Geopolitički svet','Evropa','Srbija','Hrvatska','Bosna i Hercegovina','Slovenija','Crna Gora','Severna Makedonija'];
    for(const lane of expectedLanes){
      assert.equal(await p.locator('#agent-title').textContent(),lane);
      assert.equal(await p.locator('#agent-script').textContent(),'Nema novih vesti u poslednja 24 sata.');
      await p.evaluate(()=>window.__utterance.onend());
    }
    assert.equal(await p.locator('#agent-end').isVisible(),true);
    assert.equal(await p.locator('#edition-replay').isVisible(),true);
    await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-replay-'+viewport.width+'.png')});
    await p.locator('#edition-next').click();
    assert.equal(await p.locator('#agent-title').textContent(),'Istraživanja koja pratiš');
    for(let i=0;i<10;i++)await p.evaluate(()=>window.__utterance.onend());
    assert.equal(await p.locator('#agent-end').isVisible(),true);
    await p.locator('#edition-prev').click();
    assert.equal(await p.locator('#agent-title').textContent(),'Hilversum → Pariz');
    for(let i=0;i<12;i++)await p.evaluate(()=>window.__utterance.onend());
    await p.locator('#edition-replay').click();
    assert.equal(await p.locator('#agent-title').textContent(),'Hilversum → Pariz');
  }else{
    assert.match(await p.locator('#agent-status').textContent(),/nije dostupan/);
    await p.clock.fastForward(25000);
    assert.equal(await p.locator('#agent-title').textContent(),'12°');
    assert.equal(await p.locator('#agent-weather').isVisible(),true);
    await p.locator('#agent-art').evaluate(im=>im.decode());
    await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-weather-'+viewport.width+'.png')});
    await p.clock.fastForward(15000);
    assert.equal(await p.locator('#agent-presenter').getAttribute('data-presenter'),'research');
    await p.clock.fastForward(15000);
    assert.equal(await p.locator('#agent-player').getAttribute('data-editorial-lane'),'ai-world');
    for(let i=0;i<9;i++)await p.clock.fastForward(20000);
    assert.equal(await p.locator('#agent-end').isVisible(),true);
    await p.clock.fastForward(21000);
    assert.equal(await p.locator('#agent-title').textContent(),'Hilversum → Pariz');
  }
  await p.keyboard.press('Escape');
  assert.equal(await p.locator('#agent-player').evaluate(x=>x.open),false);
  const spokenAfterClose=await p.evaluate(()=>window.__spoken.length);
  await p.clock.fastForward(60000);
  assert.equal(await p.evaluate(()=>window.__spoken.length),spokenAfterClose);
  if(await p.locator('#ambient').evaluate(x=>x.open))await p.keyboard.press('Escape');
  await p.locator('[data-tab=for-you]').click();
  await p.locator('#news-ambient').click();
  assert.equal(await p.locator('#ambient-kind').textContent(),'VESTI / DOKAZI');
  await p.locator('#ambient-art').evaluate(im=>im.decode());
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-news-ambient-'+viewport.width+'.png')});
  await p.keyboard.press('Escape');
  await p.locator('[data-tab=my-day]').click();
  assert.equal(await p.locator('.day-card').count(),4);
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-my-day-'+viewport.width+'.png')});
  await p.locator('[data-personal="Porodični termini"]').click();
  assert.equal(await p.locator('#official').isVisible(),false);
  await p.keyboard.press('Escape');
  await p.locator('#personal-ambient').click();
  assert.equal(await p.locator('#ambient-title').textContent(),'Predstojeći dan');
  assert.match(await p.locator('#ambient-status').textContent(),/privatni termini skriveni/);
  assert.equal(await p.locator('#ambient-kind').textContent(),'MOJ RASPORED');
  await p.locator('#ambient-art').evaluate(im=>im.decode());

  for(const [title,art] of [['Putovanja','travel'],['Istraživanja','research'],['Obaveze','obligations'],['Porodični termini','health']]){
    await p.clock.fastForward(18100);
    assert.equal(await p.locator('#ambient-title').textContent(),title);
    assert.match(await p.locator('#ambient-art').getAttribute('src'),new RegExp(art));
    await p.locator('#ambient-art').evaluate(im=>im.decode());

  }

  await p.keyboard.press('Escape');
  await p.locator('[data-tab=tv]').click();
  await p.locator('.row[data-channel="1"] .channel').click();
  await p.locator('#ambient-open').click();
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),true);
  assert.equal(await p.locator('#ambient-title').textContent(),'Nema podataka');
  assert.equal(await p.locator('#ambient-time').textContent(),'11:30');
  assert.equal(await p.locator('#ambient-kind').textContent(),'TV PROGRAM');
  await p.locator('#ambient-art').evaluate(im=>im.decode());

  await p.keyboard.press('ArrowDown');
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),false);
  assert.equal(await p.locator('#hero-channel').textContent(),'GOOI&meer (Hilversum)');
  await p.mouse.move(10,10);
  await p.locator('#now').click();
  await p.clock.fastForward(61000);
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),true);
  await p.keyboard.press('Escape');
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),false);

  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  await p.goto('file://'+path.resolve('index.html')+'?demo-trip=flight');
  await p.locator('.row[data-channel="0"] .channel').focus();
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('#agent-player').getAttribute('data-segment'),'flight');
  assert.equal(await p.locator('#travel-mode').textContent(),'AMS → CDG');
  assert.equal(await p.locator('#agent-transport').isVisible(),true);
  await p.locator('#agent-art').evaluate(im=>im.decode());
  assert.deepEqual(errors,[]);assert.deepEqual(requested,[]);
  await p.locator('#agent-exit').click();
  await p.locator('#country-settings').click();
  assert.ok(await p.locator('#country-options input').count()>=249);
  assert.match(await p.locator('#country-options').textContent(),/nema potvrđenih kanala/);
  assert.match(await p.locator('#country-options').textContent(),/kandidata/);
  await p.getByRole('checkbox',{name:'Holandija',exact:true}).uncheck();
  await p.locator('#country-done').click();
  assert.equal(await p.locator('[data-group="Holandija"]').count(),0);
  assert.equal(await p.locator('.row[data-channel="0"]').count(),1);
  assert.equal(await p.locator('.row').count(),58);
  await p.reload();
  assert.equal(await p.locator('[data-group="Holandija"]').count(),0);
  await p.locator('#country-settings').click();
  await p.getByRole('checkbox',{name:'Holandija',exact:true}).check();
  await p.locator('#country-done').click();
  assert.equal(await p.locator('.row').count(),82);
  screens++;await p.close();
  // Actual entry-point regression for disconnected editor, paired demo, and unavailable feed.
  const q=await browser.newPage({viewport,deviceScaleFactor:1});
  const qrRequests=[];const qrErrors=[];q.on('pageerror',e=>qrErrors.push(e.message));await q.route('https://**/*',r=>{qrRequests.push(r.request().url());r.abort()});
  await q.addInitScript(()=>{window.__spoken=[];Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>[{lang:'sr-RS',localService:true}],speak:u=>{window.__spoken.push(u.text);window.__utterance=u},cancel:()=>{}}});Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:function(text){this.text=text}})});
  await q.goto('file://'+path.resolve('index.html'));
  await q.locator('.row[data-channel="0"] .channel').click();
  for(let i=0;i<3;i++)await q.evaluate(()=>window.__utterance.onend());
  assert.equal(await q.locator('#agent-player').getAttribute('data-editorial'),'pairing');
  assert.equal(await q.locator('#pairing-panel').isVisible(),true);
  assert.equal(await q.locator('.agent-copy').isVisible(),false);
  assert.equal(await q.evaluate(()=>window.__spoken.length),3);
  assert.match(await q.locator('#pairing-panel').textContent(),/Demo QR · povezivanje još nije aktivno/);
  assert.match(await q.locator('#pairing-qr').getAttribute('src'),/^data:image\/svg\+xml;base64,/);
  await q.locator('#pairing-qr').evaluate(img=>img.decode());
  const rect=await q.locator('#pairing-panel').boundingBox();
  assert.ok(rect.x>=0&&rect.y>=0&&rect.y+rect.height<viewport.height&&rect.x+rect.width<viewport.width);
  await q.screenshot({path:path.join(os.tmpdir(),'family-tv-editorial-qr-'+viewport.width+'.png')});
  await q.keyboard.press('Enter');
  assert.equal(await q.locator('#agent-player').getAttribute('data-editorial'),'linked');
  assert.equal(await q.locator('#pairing-panel').isVisible(),false);
  assert.equal(await q.evaluate(()=>window.__spoken.length),4);
  for(let i=0;i<9;i++)await q.evaluate(()=>window.__utterance.onend());
  assert.equal(await q.locator('#agent-end').isVisible(),true);
  await q.locator('#edition-replay').click();
  assert.equal(await q.locator('#agent-title').textContent(),'Hilversum → Pariz');
  await q.locator('#agent-exit').click();
  // A fresh device loads unlinked; skip and timeout preserve continuous loop.
  await q.reload();
  await q.clock.install();
  await q.locator('.row[data-channel="0"] .channel').click();
  for(let i=0;i<3;i++)await q.evaluate(()=>window.__utterance.onend());
  await q.locator('#pairing-skip').click();
  assert.equal(await q.locator('#agent-end').isVisible(),true);
  assert.equal(await q.evaluate(()=>window.__spoken.length),3);
  await q.locator('#edition-replay').click();
  for(let i=0;i<3;i++)await q.evaluate(()=>window.__utterance.onend());
  assert.equal(await q.locator('#pairing-panel').isVisible(),true);
  await q.clock.fastForward(31000);
  assert.equal(await q.locator('#agent-end').isVisible(),true);
  await q.goto('file://'+path.resolve('index.html')+'?demo-editorial=unavailable');
  await q.locator('.row[data-channel="0"] .channel').click();
  for(let i=0;i<3;i++)await q.evaluate(()=>window.__utterance.onend());
  assert.equal(await q.locator('#agent-player').getAttribute('data-editorial'),'unavailable');
  assert.equal(await q.locator('#pairing-panel').isVisible(),false);
  assert.match(await q.locator('#agent-title').textContent(),/Izvor trenutno nije dostupan/);
  assert.match(await q.evaluate(()=>window.__spoken.at(-1)),/nema potvrđenog sažetka/);
  await q.evaluate(()=>window.__utterance.onend());
  assert.equal(await q.locator('#agent-end').isVisible(),true);
  await q.goto('file://'+path.resolve('index.html')+'?demo-editorial=linked&demo-countries=NL,RS,NL,bad,UK&demo-stale=RS');
  assert.deepEqual(await q.evaluate(()=>editorialLanes().map(l=>l.id)),['ai-world','geopolitical-world','europe','country-NL','country-RS','country-GB']);
  assert.ok(await q.evaluate(()=>agentEditions.every(e=>e.items.filter(i=>i.editorial).length===6)));
  await q.locator('.row[data-channel="0"] .channel').click();
  for(let i=0;i<3;i++)await q.evaluate(()=>window.__utterance.onend());
  const customLanes=['ai-world','geopolitical-world','europe','country-NL','country-RS','country-GB'];
  for(const id of customLanes){
    assert.equal(await q.locator('#agent-player').getAttribute('data-editorial-lane'),id);
    assert.equal(await q.locator('#agent-script').textContent(),id==='country-RS'?'Poslednji potvrđeni podaci nisu dovoljno sveži.':'Nema novih vesti u poslednja 24 sata.');
    await q.evaluate(()=>window.__utterance.onend());
  }
  assert.equal(await q.locator('#agent-end').isVisible(),true);
  await q.goto('file://'+path.resolve('index.html')+'?demo-countries=');
  assert.deepEqual(await q.evaluate(()=>editorialLanes().map(l=>l.id)),['ai-world','geopolitical-world','europe']);
  // Source-selected culture/sport interests are independent optional editorial lanes, not TV settings.
  await q.goto('file://'+path.resolve('index.html')+'?demo-editorial=linked&demo-countries=RS&demo-interests=culture:RS:art,sports:NL:basketball,sports:NL:basketball,sports:ZZ,garbage:RS,culture:WORLD:music&demo-stale=NL');
  const interestLanes=['ai-world','geopolitical-world','europe','country-RS','interest-culture-RS-art','interest-sport-NL-basketball','interest-culture-WORLD-music'];
  assert.deepEqual(await q.evaluate(()=>editorialLanes().map(l=>l.id)),interestLanes);
  assert.ok(await q.evaluate(()=>agentEditions.every(e=>e.items.filter(i=>i.editorial).length===7)));
  await q.locator('.row[data-channel="0"] .channel').click();
  for(let i=0;i<3;i++)await q.evaluate(()=>window.__utterance.onend());
  for(const id of interestLanes){
    assert.equal(await q.locator('#agent-player').getAttribute('data-editorial-lane'),id);
    assert.equal(await q.locator('#agent-script').textContent(),id==='interest-sport-NL-basketball'?'Poslednji potvrđeni podaci nisu dovoljno sveži.':'Nema novih vesti u poslednja 24 sata.');
    if(id==='interest-culture-RS-art'){
      assert.equal(await q.locator('#agent-title').textContent(),'Kultura · Srbija');
      assert.match(await q.locator('#agent-kicker').textContent(),/UMETNOST/);
      assert.equal(await q.locator('#agent-player').getAttribute('data-editorial-kind'),'culture');
      await q.screenshot({path:path.join(os.tmpdir(),'family-tv-culture-'+viewport.width+'.png')});
    }
    if(id==='interest-sport-NL-basketball'){
      assert.equal(await q.locator('#agent-title').textContent(),'Sport · Holandija');
      assert.match(await q.locator('#agent-kicker').textContent(),/KOŠARKA/);
      assert.equal(await q.locator('#agent-player').getAttribute('data-editorial-kind'),'sport');
      await q.screenshot({path:path.join(os.tmpdir(),'family-tv-sport-'+viewport.width+'.png')});
    }
    await q.evaluate(()=>window.__utterance.onend());
  }
  assert.equal(await q.locator('#agent-end').isVisible(),true);
  // No interest selected means no optional culture/sport lanes.
  await q.goto('file://'+path.resolve('index.html')+'?demo-countries=RS');
  assert.deepEqual(await q.evaluate(()=>editorialLanes().map(l=>l.id)),['ai-world','geopolitical-world','europe','country-RS']);
  assert.deepEqual(qrErrors,[]);assert.deepEqual(qrRequests,[]);await q.close();

 }
 // Live refresh is exercised through a deterministic metadata-only mock.
 const p=await browser.newPage();const calls=[];
 const fs=require('node:fs');const manifest=JSON.parse(fs.readFileSync('worldwide-discovery.json','utf8'));
 assert.equal(manifest.candidates.length,688);
 assert.equal(new Set(manifest.candidates.map(c=>c.country)).size,105);
 assert.equal(manifest.candidates.filter(c=>c.source_verified_playlist).length,613);
 assert.equal(manifest.candidates.filter(c=>c.source_evidence_checked).length,9);
 assert.ok(manifest.candidates.every(c=>c.candidate_status==='review_required' && !('stream_url' in c)));
 assert.ok(manifest.candidates.every(c=>c.evidence_url===null || /^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(?::443)?(?:\/[^\s?#<>"'\\]*)?$/i.test(c.evidence_url)));
 assert.ok(manifest.candidates.every(c=>!c.evidence_url||!/\.(m3u8?|mpd|mp4|ts|aac|mp3|webm|m4a|m4v|mov|flv|ism)(?:$|[/;])/i.test(decodeURIComponent(c.evidence_url))));
 assert.equal(manifest.candidates.filter(c=>c.evidence_url===null).length,76);
 const validFixture='#EXTM3U\r\n#EXTINF:-1 tvg-id="New.uk" tvg-country="GB" group-title="News",New TV\r\nhttps://media.invalid/example.m3u8\r\n#EXTINF:-1 tvg-id="X.unknown" group-title="Unclassified",Other, with comma\r\nhttps://media.invalid/other.m3u8';
 await p.route('**/*',async r=>{const url=r.request().url();if(url==='https://preview.invalid/'){await r.fulfill({contentType:'text/html',body:fs.readFileSync('index.html','utf8')});return}if(url==='https://raw.githubusercontent.com/BojanKocijan/family-tv/main/tv.m3u'){calls.push(url);await r.fulfill({contentType:'text/plain',body:validFixture,headers:{'access-control-allow-origin':'*'}});return}if(url.startsWith('https://media.invalid'))calls.push(url);await r.abort()});
 await p.goto('https://preview.invalid/');
 await p.locator('.row[data-channel="1"] .channel').filter({hasText:'New TV'}).waitFor();
 assert.equal(await p.locator('.row').count(),3);
 assert.equal(await p.locator('.row[data-channel="0"] .number').textContent(),'00');
 assert.equal(await p.locator('.row[data-channel="2"] strong').textContent(),'Other, with comma');
 assert.equal(await p.locator('.row[data-channel="1"] .channel').textContent().then(x=>x.includes('New TV')),true);
 assert.equal(calls.length,1);
 await p.close();await browser.close();console.log('PASS: 2 TV resolutions; D-pad, source dialog, favorites, group navigation, time navigation, topic demo, browse rails, remote focus, manual/idle ambient and return, private My Day demo, mocked local-only briefing read/stop and unavailable fallback, direct virtual channel auto-start, continuous AI channel loop, edition-only replay and navigation, timed text fallback, stop on leaving, distinct TV/news/day ambient and four themed image transitions, no page errors, no horizontal overflow');
})().catch(err=>{console.error(err);process.exit(1)});


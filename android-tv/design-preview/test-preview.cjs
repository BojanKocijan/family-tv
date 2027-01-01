const { chromium }=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
const os=require('node:os');
(async()=>{
 const browser=await chromium.launch({headless:true});
 let screens=0;
 for(const viewport of [{width:1920,height:1080},{width:1280,height:720}]){
  const p=await browser.newPage({viewport,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.addInitScript(({hasVoice})=>{
    window.__spoken=[];window.__cancelled=0;window.__paused=0;window.__resumed=0;
    Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{getVoices:()=>hasVoice?[{lang:'sr-RS',localService:true}]:[],speak:u=>{window.__spoken.push(u.text);window.__utterance=u},cancel:()=>window.__cancelled++,pause:()=>window.__paused++,resume:()=>window.__resumed++}});
    Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:function(text){this.text=text}});
  },{hasVoice:viewport.width===1920});
  await p.goto('file://'+path.resolve('index.html'));
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-guide-'+viewport.width+'.png')});
  assert.equal(await p.locator('.row').count(),15);
  assert.equal(await p.locator('#hero-channel').textContent(),'N1 Srbija');
  await p.keyboard.press('ArrowDown');
  assert.equal(await p.locator('#hero-channel').textContent(),'Nova S');
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('#hero-title').textContent(),'Razgovor');
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('#modal').evaluate(x=>x.open),true);
  assert.equal(await p.locator('#official').getAttribute('href'),'https://n1nova.live/novas-uzivo.html');
  await p.keyboard.press('Escape');
  await p.locator('#favorite').click();
  await p.locator('[data-tab=fav]').click();
  assert.equal(await p.locator('.row').count(),1);
  await p.locator('[data-tab=tv]').click();
  await p.locator('[data-group="Holandija"]').click();
  assert.equal(await p.locator('.row').count(),5);
  await p.locator('#next').click();
  assert.match(await p.locator('#timeline').textContent(),/12:30/);
  await p.locator('#now').click();
  assert.match(await p.locator('#timeline').textContent(),/10:30/);
  await p.locator('[data-tab=browse]').click();
  assert.equal(await p.locator('.rail').count(),4);
  assert.equal(await p.locator('.tile').count(),22);
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-browse-'+viewport.width+'.png')});
  await p.locator('.tile').first().focus();
  await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator(':focus').getAttribute('data-tile'),'1');
  await p.keyboard.press('Enter');
  assert.equal(await p.locator('#modal-title').textContent(),'Nova S');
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
  await p.locator('#agent-open').click();
  assert.equal(await p.locator('#agent-player').evaluate(x=>x.open),true);
  assert.equal(await p.locator('#agent-title').textContent(),'Predstojeće putovanje.');
  await p.locator('#agent-art').evaluate(im=>im.decode());
  await p.evaluate(async()=>{let image=new Image;image.src='art/presenters.webp';await image.decode()});
  assert.equal(await p.locator('#agent-presenter').getAttribute('data-presenter'),'travel');
  await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-agent-'+viewport.width+'.png')});
  await p.locator('#agent-evidence').click();
  assert.match(await p.locator('#agent-source').textContent(),/Demo nema/);
  assert.equal(await p.locator('#agent-source').isVisible(),true);
  await p.locator('#agent-play').click();
  if(viewport.width===1920){
    assert.equal(await p.locator('#agent-play').textContent(),'Pauza');
    await p.locator('#agent-play').click();
    assert.equal(await p.locator('#agent-play').textContent(),'Nastavi');
    assert.equal(await p.evaluate(()=>window.__paused),1);
    await p.locator('#agent-play').click();
    assert.equal(await p.evaluate(()=>window.__resumed),1);
    await p.evaluate(()=>window.__utterance.onend());
    assert.match(await p.locator('#agent-title').textContent(),/Vremenska prognoza/);
    assert.equal(await p.locator('#agent-weather').isVisible(),true);
    await p.locator('#agent-art').evaluate(im=>im.decode());
    await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-weather-'+viewport.width+'.png')});
    assert.equal(await p.locator('#agent-play').textContent(),'Pauza');
    await p.locator('#agent-next').click();
    assert.equal(await p.locator('#agent-presenter').getAttribute('data-presenter'),'research');
    await p.locator('#agent-next').click();
    assert.match(await p.locator('#agent-title').textContent(),/važno danas/);
    assert.equal(await p.locator('#agent-presenter').getAttribute('data-presenter'),'news');
  }else{
    assert.match(await p.locator('#agent-status').textContent(),/nije dostupan/);
    await p.locator('#agent-next').click();
    assert.match(await p.locator('#agent-title').textContent(),/Vremenska prognoza/);
    assert.equal(await p.locator('#agent-weather').isVisible(),true);
    await p.locator('#agent-art').evaluate(im=>im.decode());
    await p.screenshot({path:path.join(os.tmpdir(),'family-tv-ai-weather-'+viewport.width+'.png')});
  }
  await p.keyboard.press('Escape');
  assert.equal(await p.locator('#agent-player').evaluate(x=>x.open),false);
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
  await p.clock.install();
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
  await p.locator('#ambient-open').click();
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),true);
  assert.equal(await p.locator('#ambient-title').textContent(),'Razgovor');
  assert.equal(await p.locator('#ambient-time').textContent(),'11:30');
  assert.equal(await p.locator('#ambient-kind').textContent(),'TV PROGRAM');
  await p.locator('#ambient-art').evaluate(im=>im.decode());

  await p.keyboard.press('ArrowDown');
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),false);
  assert.equal(await p.locator('#hero-channel').textContent(),'N1 Srbija');
  await p.mouse.move(10,10);
  await p.locator('#now').click();
  await p.clock.fastForward(61000);
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),true);
  await p.keyboard.press('Escape');
  assert.equal(await p.locator('#ambient').evaluate(x=>x.open),false);

  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
  assert.deepEqual(errors,[]);
  screens++;await p.close();
 }
 await browser.close();console.log('PASS: 2 TV resolutions; D-pad, source dialog, favorites, group navigation, time navigation, topic demo, browse rails, remote focus, manual/idle ambient and return, private My Day demo, mocked local-only briefing read/stop and unavailable fallback, dedicated AI agent play/pause/resume/auto-next and source display, distinct TV/news/day ambient and four themed image transitions, no page errors, no horizontal overflow');
})().catch(err=>{console.error(err);process.exit(1)});

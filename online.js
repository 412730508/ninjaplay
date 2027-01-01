(()=>{
  'use strict';
  const $=id=>document.getElementById('duel'+id);
  const modal=$(''),keys=modal.querySelector('.duelKeys');
  const roster=Object.keys(characters);
  let maps;
  function initMaps(){
    if(maps)return;
    maps=Object.keys(mapSystem.maps).filter(id=>id!=='tournamentDojo');
    for(const id of maps)$('Map').add(new Option(mapSystem.maps[id].name,id));
  }
  $('Map').onchange=()=>{
    const r=session;
    if(!r?.host||r.deadline||r.match||r.ready[0])return;
    r.map=$('Map').value;r.ready[1]=false;sync(r);
  };
  const lightweight=['fujin','katon','suijin','raijin'];
  const prefix='ninjaplay-f58-room2-';
  const codes={KeyA:1,KeyD:2,KeyS:4,KeyW:8,KeyJ:16,KeyE:16,KeyK:32,KeyR:32};
  let session,loading,oldMap;
  function message(text,error=false){
    $('Message').textContent=text;
    $('Message').classList.toggle('error',error);
  }
  function screen(page){
    for(const id of ['Home','Lobby','Arena'])$(id).hidden=id!==page;
    modal.classList.toggle('playing',page==='Arena');
    modal.classList.toggle('lobby',page==='Lobby');
    keys.hidden=page==='Home';
    $('Ping').hidden=page==='Home';
    $('Leave').textContent=page==='Home'?'關閉':'離開房間';
  }
  function library(){
    if(window.Peer)return Promise.resolve();
    if(!loading)loading=new Promise((ok,fail)=>{
      const tag=document.createElement('script');
      tag.src='assets/peerjs/peerjs.min.js';
      tag.onload=ok;tag.onerror=()=>{loading=null;fail()};
      document.head.appendChild(tag);
    });
    return loading;
  }
  function send(r,msg){
    if(r===session&&r.link?.open)r.link.send(msg);
  }
  function closeRoom(reason,reload=false){
    const r=session;session=null;held.clear();
    if(r){
      clearInterval(r.timer);cancelAnimationFrame(r.frame);
      if(!reload&&r.link?.open)r.link.send({t:'leave'});
      if(!reload&&!r.host)remember(r,null);
      stopVideo(r);
      if(r.link?.open&&!reload)setTimeout(()=>r.peer?.destroy(),180);else r.peer?.destroy();
      if(r.match)particleSystem.reset();
    }
    $('Create').disabled=$('Join').querySelector('button').disabled=false;
    screen('Home');message(reason||'',!!reason);
  }
  function exit(){
    closeRoom();
    modal.close();
    if(oldMap)mapSystem.setCurrentMap(oldMap);
    if(game?.rafId){game.clearBattleInput();game.startGameLoop()}
  }
  document.getElementById('onlineBtn').onclick=()=>{
    initMaps();oldMap=mapSystem.currentMap;
    if(game?.rafId)cancelAnimationFrame(game.rafId);
    screen('Home');message('');modal.showModal();
  };
  modal.oncancel=e=>{e.preventDefault();exit()};
  $('Leave').onclick=exit;
  window.addEventListener('pagehide',()=>{if(session)closeRoom(null,!session.host)});
  $('Copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('Room').textContent);$('Copy').textContent='已複製'}
    catch{message('請手動複製上方房號。')}
  };
  function lobby(r){
    const i=r.host?0:1;
    screen('Lobby');
    connectionStats(r);
    $('Map').value=r.map;
    $('Map').disabled=!r.host||r.ready[0];
    $('Room').textContent=r.code;
    $('Seats').replaceChildren(...r.picks.map((id,j)=>{
      const seat=document.createElement('div'),name=document.createElement('span'),state=document.createElement('small');
      seat.append((j?'P2 訪客':'P1 房主')+(i===j?' · 你':''),name,state);
      const joined=!j||r.joined;
      name.textContent=joined?characters[id].name:'尚未加入';
      state.textContent=!joined?'等待連線':r.ready[j]?'已準備':'選角中';
      state.classList.toggle('ready',r.ready[j]);return seat;
    }));
    for(const btn of $('Choices').children){
      btn.setAttribute('aria-pressed',String(btn.dataset.id===r.picks[i]));
      btn.disabled=r.ready[i];
    }
    const p=characters[r.picks[i]];
    $('Moves').textContent='HP '+p.maxHp+'　小招・'+p.skills.normal.name+'　大招・'+p.skills.ultimate.name;
    $('Ready').disabled=!r.joined;
    $('Ready').textContent=r.ready[i]?'取消準備':'準備';
    $('Start').hidden=!(r.host&&r.ready.every(Boolean));
    $('Ready').hidden=!$('Start').hidden;
    message(!r.joined?'把房號傳給朋友，等待對方加入。':r.ready.every(Boolean)?
      (r.host?'雙方已準備，現在可以開始。':'等待房主開始對戰。'):r.ready[i]?'等待對手準備。':'選擇角色後按準備，可選相同角色。');
  }
  function sync(r){
    if(r.host)send(r,{t:'room',p:r.picks,b:r.ready,map:r.map});
    else send(r,{t:'pick',map:r.map,id:r.picks[1],ready:r.ready[1]});
    lobby(r);
  }
  for(const id of roster){
    const btn=document.createElement('button'),img=document.createElement('img');
    if(characterPortraits[id])img.src=characterPortraits[id];
    else img.src='assets/portraits/arena-helm.svg';
    img.alt='';
    btn.title=characters[id].name;
    btn.dataset.id=id;btn.append(img,characters[id].name.split('・')[0]);
    btn.onclick=()=>{
      const r=session,i=r.host?0:1;
      if(r.deadline||r.ready[i]||r.match)return;
      r.picks[i]=id;sync(r);
    };
    $('Choices').appendChild(btn);
  }
  $('Ready').onclick=()=>{
    const r=session,i=r.host?0:1;
    if(r.match||!r.joined)return;
    r.ready[i]=!r.ready[i];sync(r);
  };
  $('Start').onclick=()=>{
    const r=session;
    if(!r.host||!r.joined||r.match||!r.ready.every(Boolean))return;
    begin(r);
  };

  function status(g){
    const now=Date.now();
    return ['player1','player2'].map(s=>{
      const p=g.players[s],cd=g.cooldowns[s];
      const label=k=>{
        const skill=p.skills[k],ms=cd[k]+skill.cooldown-now;
        if(k==='normal'&&p.fanNormalRecast?.expiresAt>=now)return '二段';
        if(k==='ultimate'){
          if(p.windSlashRecastUntil>now)return '旋風斬・二段';
          if(p.predator?.end>now&&!p.predator.spent)return '掠食突襲';
          if(p.maskForm?.end>now&&!p.maskForm.spent)return '借招';
          if(p.fanForm?.phase==='selecting')return '鎖定變身';
          if(p.fanForm?.phase==='transformed')return p.fanForm.ultimateUsed?'已使用':skill.name+' '+Math.floor(p.fanForm.energy)+'/'+p.fanForm.requiredEnergy;
        }
        return skill.name+(ms>0?' '+(ms/1000).toFixed(1)+'s':' ✓');
      };
      return [p.name,p.hp,p.maxHp,label('normal')+'　'+label('ultimate')];
    });
  }
  function hud(r,rows){
    rows.forEach(([name,hp,max,detail],i)=>{
      const slot=$('Hud').children[i];
      const text='P'+(i+1)+(r.host===(i===0)?' 你 ':' ')+name+'　'+hp+'/'+max;
      if(slot.firstChild.textContent!==text)slot.firstChild.textContent=text;
      if(slot.lastChild.textContent!==detail)slot.lastChild.textContent=detail;
    });
  }
  function stopVideo(r){
    const call=r.call;r.call=null;
    call?.close();
    r.stream?.getTracks().forEach(track=>track.stop());
    r.stream=null;$('Video').srcObject=null;
  }
  // Prefer adapting resolution over dropping frames on a slow uplink.
  async function tuneSender(call){
    const sender=call.peerConnection?.getSenders().find(s=>s.track?.kind==='video');
    if(!sender)return;
    try{
      const params=sender.getParameters();
      params.degradationPreference='maintain-framerate';
      if(params.encodings?.length){
        params.encodings[0].maxBitrate=2400000;
        params.encodings[0].maxFramerate=60;
      }
      await sender.setParameters(params);
    }catch{/* Some browsers only support their default adaptation policy. */}
  }
  function connectionStats(r){
    let text='Ping '+r.ping+' ms';
    if(r.match&&r.fps!=null)text+=' · '+r.fps+' FPS';
    if(r.host&&r.match&&r.remoteFps!=null)text+=' · 訪客 '+r.remoteFps+' FPS';
    $('Ping').textContent=text;
  }
  function watchCall(r,call){
    r.call=call;
    if(r.host)tuneSender(call);
    const lost=()=>{if(session===r&&r.call===call)recover(r)};
    call.on('error',lost);call.on('close',lost);
  }
  function incoming(r,call){
    if(session!==r||r.host||call.peer!==r.link?.peer||call.metadata?.seat!==r.seat||!r.match?.video||r.call)return call.close();
    watchCall(r,call);
    call.on('stream',stream=>{
      if(r.call!==call)return;
      const video=$('Video');
      video.srcObject=stream;
      video.play().then(()=>{
        if(r.call!==call)return;
        r.lastState=performance.now();r.waiting=0;message('');send(r,{t:'playing'});
      }).catch(()=>{if(r.call===call)closeRoom('無法播放戰況，請允許影片播放。')});
    });
    call.answer();
  }
  function begin(r){
    send(r,{t:'start',p:r.picks,map:r.map});
    start(r);
  }
  function start(r){
    cancelAnimationFrame(r.frame);
    mapSystem.setCurrentMap(r.map);
    if(!r.match){
      particleSystem.reset();
      const canvas=$('Canvas'),video=!r.picks.every(id=>lightweight.includes(id));
      canvas.width=video?1024:1400;canvas.height=canvas.width/2;
      r.match=new OnlineBattle(canvas,r.picks,r.host);
      r.match.ctx.scale(canvas.width/1400,canvas.height/700);
      r.match.video=video;
    }
    const g=r.match;
    held.clear();r.mask=0;r.lastInput=performance.now();r.done=false;r.lastState=performance.now();
    $('Result').hidden=true;
    for(const slot of $('Hud').children)slot.replaceChildren(document.createElement('span'),document.createElement('br'),document.createElement('small'));
    $('Video').hidden=r.host||!g.video;$('Canvas').hidden=!$('Video').hidden;
    screen('Arena');message('');modal.scrollTop=0;
    r.waiting=0;
    let manualTrack;
    if(g.video){
      r.locked=true;r.waiting=performance.now();message('同步戰場畫面中…');
      if(r.host){
        try{
          // A separate capture timer can miss frames on high refresh screens.
          const manual=typeof window.CanvasCaptureMediaStreamTrack?.prototype.requestFrame==='function';
          r.stream=$('Canvas').captureStream(manual?0:60);
          if(manual)manualTrack=r.stream.getVideoTracks()[0];
          r.stream.getVideoTracks()[0].contentHint='motion';
        }catch{return closeRoom('無法分享遊戲畫布，請使用新版 Chrome 開啟網頁。')}
      }else send(r,{t:'view'});
    }
    let last=performance.now(),acc=0,lastSend=-100,lastHud=-100;
    let nextDraw=last,sampleStart=last,draws=0,previousFrames=0;
    r.fps=r.remoteFps=null;connectionStats(r);
    const streamed=g.video&&!r.host;
    function measure(now){
      draws++;
      const elapsed=now-sampleStart;
      if(elapsed<1000)return;
      let count=draws;
      if(streamed){
        const q=$('Video').getVideoPlaybackQuality?.();
        if(!q)return;
        const displayed=q.totalVideoFrames-q.droppedVideoFrames;
        count=Math.max(0,displayed-previousFrames);
        previousFrames=displayed;
      }
      r.fps=Math.round(1000*count/elapsed);
      draws=0;sampleStart=now;
      connectionStats(r);
      if(!r.host)send(r,{t:'fps',value:r.fps});
    }
    const frame=now=>{
      if(r!==session||!r.match||r.done||r.deadline)return;
      // Pace high refresh screens without skipping simulation ticks.
      if(now+0.7<nextDraw&&!g.gameState.winner){
        r.frame=requestAnimationFrame(frame);return;
      }
      nextDraw=Math.max(nextDraw+1000/60,now+1);
      const dt=Math.min(100,Math.max(0,now-last));
      last=now;
      if(r.waiting){
        if(now-r.waiting>16000)return closeRoom('戰場畫面連線逾時，請換個網路再試。');
        if(r.host&&now-lastHud>=100){g.simulate(0,()=>g.render());manualTrack?.requestFrame();lastHud=now}
        r.frame=requestAnimationFrame(frame);return;
      }
      measure(now);
      if(r.host){
        if(now-r.lastInput>800)g.input(1,0);
        let packet;
        g.simulate(dt,()=>{
          acc+=dt;
          while(acc>=1000/60&&!g.gameState.winner){g.tick();acc-=1000/60}
          g.render();
          if(now-lastHud>=75||g.gameState.winner){
            const rows=status(g);
            hud(r,rows);lastHud=now;
            if(g.video)packet={t:'hud',rows,locked:g.isCountdownBeforeGo(),winner:g.gameState.winner};
          }
          if(!g.video&&(now-lastSend>=15||g.gameState.winner)){
            packet=g.pack();lastSend=now;
          }
        });
        manualTrack?.requestFrame();
        if(packet&&(r.link?.dataChannel?.bufferedAmount<4096||g.gameState.winner))send(r,packet);
      }else{
        if(now-r.lastState>6000)return recover(r);
        if(now-r.lastInput>200){
          send(r,{t:'keys',bits:r.mask});r.lastInput=now;
        }
        if(!g.video){
          g.interpolate(dt,r.mask,r.ping);g.render();
          if(now-lastHud>80||g.gameState.winner){hud(r,status(g));lastHud=now}
        }
      }
      if(g.gameState.winner){
        r.done=true;
        $('Result').hidden=false;
        $('Result').firstElementChild.textContent=g.players[g.gameState.winner].name+' 勝利！';
        $('Result').lastElementChild.hidden=!r.host;
        if(!r.host)message('等待房主回到房間。');
        return;
      }
      r.frame=requestAnimationFrame(frame);
    };
    r.frame=requestAnimationFrame(frame);
  }
  function reset(r){
    cancelAnimationFrame(r.frame);stopVideo(r);r.match=null;r.done=false;r.ready=[false,false];
    particleSystem.reset();lobby(r);
  }
  $('Result').lastElementChild.onclick=()=>{
    const r=session;if(!r?.host||!r.done||r.deadline)return;
    send(r,{t:'reset'});reset(r);sync(r);
  };
  const picks=p=>Array.isArray(p)&&p.length===2&&p.every(id=>roster.includes(id));
  function data(r,m){
    if(r!==session||!m||typeof m.t!=='string')return;
    if(m.t==='leave')return closeRoom('對手已離開，房間已關閉。');
    if(m.t==='ping'&&Number.isSafeInteger(m.n)){send(r,{t:'pong',n:m.n});return}
    if(m.t==='pong'&&m.n===r.seq){
      const ms=performance.now()-r.sent;
      r.ping=Math.round(ms);r.lastPong=performance.now();
      connectionStats(r);return;
    }
    if(r.host){
      if(m.t==='fps'&&Number.isInteger(m.value)&&m.value>=0&&m.value<=240)r.remoteFps=m.value;
      if(m.t==='view'&&r.stream&&!r.call)watchCall(r,r.peer.call(r.link.peer,r.stream,{metadata:{seat:r.seat}}));
      if(m.t==='playing'&&r.call){r.waiting=0;message('');tuneSender(r.call)}
      if(m.t==='pick'&&!r.match&&roster.includes(m.id)&&typeof m.ready==='boolean'){
        if(!r.ready[1])r.picks[1]=m.id;
        r.ready[1]=m.map===r.map&&m.ready;sync(r);
      }
      if(m.t==='keys'&&r.match&&!r.done&&Number.isInteger(m.bits)&&m.bits>=0&&m.bits<64){
        r.lastInput=performance.now();r.match.input(1,m.bits);
      }
    }else{
      if(m.t==='room'&&maps.includes(m.map)&&picks(m.p)&&Array.isArray(m.b)&&m.b.length===2&&m.b.every(x=>typeof x==='boolean')){
        if(r.match)reset(r);
        r.map=m.map;r.picks=m.p;r.ready=m.b;lobby(r);
      }
      if(m.t==='start'&&maps.includes(m.map)&&picks(m.p)&&!r.match){
        r.map=m.map;r.picks=m.p;start(r);
      }
      if(m.t==='hud'&&r.match?.video&&!r.done&&Array.isArray(m.rows)&&m.rows.length===2&&
        m.rows.every(row=>Array.isArray(row)&&row.length===4&&typeof row[0]==='string'&&Number.isFinite(row[1])&&Number.isFinite(row[2])&&typeof row[3]==='string')){
        r.lastState=performance.now();r.locked=m.locked;
        hud(r,m.rows);
        m.rows.forEach(([name,hp],i)=>Object.assign(r.match.players[i?'player2':'player1'],{name,hp}));
        if(['player1','player2'].includes(m.winner))r.match.gameState.winner=m.winner;
      }
      if(m.t==='state'&&r.match&&!r.match.video&&!r.done){
        r.match.receive(m,r.ping);r.lastState=performance.now();
      }
      if(m.t==='reset'&&r.match)reset(r);
    }
  }
  function remember(r,value){
    try{
      const key=prefix+r.code;
      if(value===null)sessionStorage.removeItem(key);
      else if(value)sessionStorage.setItem(key,value);
      else return sessionStorage.getItem(key);
    }catch{}
  }
  function dial(r){
    link(r,r.peer.connect(prefix+r.code,{serialization:'json',reliable:true,metadata:{seat:r.seat}}));
  }
  function recover(r){
    if(session!==r)return;
    if(!r.accepted)return closeRoom('無法連線，請確認房號或換個網路。');
    r.deadline ||= performance.now()+30000;
    const c=r.link;r.link=null;r.joined=false;
    cancelAnimationFrame(r.frame);held.clear();r.mask=0;
    stopVideo(r);c?.close();
    if(!r.host)r.match=null;
    if(r.match){
      r.match.masks.fill(0);r.match.edges.fill(0);
    }else r.ready=[false,false];
    $('Ready').disabled=true;$('Start').hidden=true;
    $('Ping').textContent='重新連線中';
    message('連線中斷，房間保留 30 秒，正在重連…',true);
  }
  function link(r,c){
    const seat=c.metadata?.seat;
    if(r.host&&session===r&&r.link&&r.seat&&seat===r.seat)recover(r);
    if(session!==r||r.link||c.serialization!=='json'||(r.host&&
      (typeof seat!=='string'||seat.length!==36||(r.seat&&seat!==r.seat)))){
      c.on('open',()=>{c.send({t:'busy'});setTimeout(()=>c.close(),300)});return;
    }
    r.link=c;r.connecting=performance.now();
    c.on('open',()=>{
      if(session!==r||r.link!==c)return;
      if(r.host){r.seat=seat;r.accepted=true;r.deadline=0}
      r.joined=true;r.lastPong=performance.now();
      if(r.host){if(r.match)begin(r);else sync(r)}else message('正在同步房間…');
      ping(r);
    });
    c.on('data',m=>{
      if(session!==r||r.link!==c)return;
      if(!r.host&&(m?.t==='room'||m?.t==='start')){
        r.accepted=true;r.deadline=0;remember(r,r.seat);
      }
      if(m?.t==='busy')return closeRoom('房間已滿，請向朋友確認房號。');
      data(r,m);
    });
    const lost=()=>{if(session===r&&r.link===c)recover(r)};
    c.on('close',lost);c.on('error',lost);
  }
  function ping(r){
    r.sent=performance.now();send(r,{t:'ping',n:++r.seq});
  }
  async function connect(host){
    if(session)return;
    const code=host?String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000):$('Code').value.trim();
    if(!/^\d{6}$/.test(code))return message('請輸入六位數房號。',true);
    const r=session={host,code,map:'grassland',picks:['fujin','katon'],ready:[false,false],ping:0,seq:0,connecting:performance.now()};
    if(!host)r.seat=remember(r)||crypto.randomUUID();
    $('Create').disabled=$('Join').querySelector('button').disabled=true;
    $('Copy').textContent='複製';$('Ping').textContent='Ping —';
    message(host?'正在建立房間…':'正在尋找房間…');
    r.timer=setInterval(()=>{
      if(session!==r)return;
      const now=performance.now();
      if(r.peer?.disconnected&&!r.peer.destroyed)r.peer.reconnect();
      if(r.deadline){
        if(now>=r.deadline)return closeRoom('重連逾時，房間已關閉。');
        if(r.link&&now-r.connecting>6000)recover(r);
        if(!host&&!r.link&&r.peer.open)dial(r);
        return;
      }
      if(r.joined){
        if(now-r.lastPong>5000)return recover(r);
        ping(r);
      }else if(r.connecting!==null&&now-r.connecting>22000)closeRoom('無法建立直連，請確認房號或換個網路再試。');
    },1500);
    try{
      await library();
      if(session!==r)return;
      const opts={secure:true,debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}};
      const peer=r.peer=host?new Peer(prefix+code,opts):new Peer(opts);
      peer.on('error',e=>{
        if(session!==r||(r.joined||r.deadline)&&!peer.destroyed)return;
        closeRoom(({'peer-unavailable':'找不到這個房間，請確認房號及房主是否在線。','unavailable-id':'房號碰撞，請再建立一次。'})[e.type]||'配對服務連線失敗，請稍後重試。');
      });
      peer.on('call',call=>incoming(r,call));
      peer.on('connection',c=>{if(host)link(r,c);else c.close()});
      peer.on('open',()=>{
        if(session!==r)return;
        if(r.link||r.deadline)return;
        if(host){r.connecting=null;lobby(r)}else dial(r);
      });
    }catch{if(session===r)closeRoom('無法啟動配對服務。請用支援 WebRTC 的瀏覽器重試。')}
  }
  $('Create').onclick=()=>connect(true);
  $('Join').onsubmit=e=>{e.preventDefault();connect(false)};
  function input(r,mask){
    if(!r?.match||r.done||r.deadline||mask===r.mask)return;
    r.mask=mask;
    if(r.host)r.match.input(0,mask);else send(r,{t:'keys',bits:mask});
  }
  const held=new Set();
  for(const type of ['keydown','keyup'])window.addEventListener(type,e=>{
    if(!modal.open)return;
    e.stopImmediatePropagation();
    const r=session,bit=codes[e.code];
    if(!r?.match||r.done||!bit||(type==='keydown'&&(e.metaKey||e.ctrlKey||e.altKey)))return;
    e.preventDefault();
    if(e.repeat||r.deadline||r.waiting||(!r.host&&r.match.video?r.locked:r.match.isCountdownBeforeGo()))return;
    if(type==='keydown')held.add(e.code);else held.delete(e.code);
    let mask=0;for(const code of held)mask|=codes[code];
    input(r,mask);
  },true);
  window.addEventListener('blur',()=>{held.clear();input(session,0)});
})();

(()=>{
  'use strict';
  const $=id=>document.getElementById('duel'+id);
  const modal=$(''),keys=modal.querySelector('.duelKeys');
  const roster=['fujin','katon','suijin','raijin'];
  const prefix='ninjaplay-f58-room1-';
  const codes={KeyA:1,KeyD:2,KeyS:4,KeyW:8,KeyJ:16,KeyE:16,KeyK:32,KeyR:32};
  let session,loading,oldMap;
  function message(text,error=false){
    $('Message').textContent=text;
    $('Message').classList.toggle('error',error);
  }
  function screen(page){
    for(const id of ['Home','Lobby','Arena'])$(id).hidden=id!==page;
    modal.classList.toggle('playing',page==='Arena');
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
  function closeRoom(reason){
    const r=session;session=null;held.clear();
    if(r){
      clearInterval(r.timer);cancelAnimationFrame(r.frame);
      if(r.link?.open)r.link.send({t:'leave'});
      r.peer?.destroy();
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
    oldMap=mapSystem.currentMap;
    if(game?.rafId)cancelAnimationFrame(game.rafId);
    screen('Home');message('');modal.showModal();
  };
  modal.oncancel=e=>{e.preventDefault();exit()};
  $('Leave').onclick=exit;
  window.addEventListener('pagehide',()=>{if(session)closeRoom()});
  $('Copy').onclick=async()=>{
    try{await navigator.clipboard.writeText($('Room').textContent);$('Copy').textContent='已複製'}
    catch{message('請手動複製上方房號。')}
  };
  function lobby(r){
    const i=r.host?0:1;
    screen('Lobby');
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
    if(r.host)send(r,{t:'room',p:r.picks,b:r.ready});
    else send(r,{t:'pick',id:r.picks[1],ready:r.ready[1]});
    lobby(r);
  }
  for(const id of roster){
    const btn=document.createElement('button'),img=document.createElement('img');
    img.src=characterPortraits[id];img.alt='';
    btn.dataset.id=id;btn.append(img,characters[id].name);
    btn.onclick=()=>{
      const r=session,i=r.host?0:1;
      if(r.ready[i]||r.match)return;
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
    if(!r.host||r.match||!r.ready.every(Boolean))return;
    send(r,{t:'start',p:r.picks});start(r);
  };
  function hud(r){
    const g=r.match,now=Date.now();
    ['player1','player2'].forEach((s,i)=>{
      const p=g.players[s],cd=g.cooldowns[s],slot=$('Hud').children[i];
      const label=k=>{
        const skill=p.skills[k],ms=cd[k]+skill.cooldown-now;
        if(k==='ultimate'&&p.windSlashRecastUntil>now)return '旋風斬・二段';
        return skill.name+(ms>0?' '+(ms/1000).toFixed(1)+'s':' ✓');
      };
      const text='P'+(i+1)+(r.host===(i===0)?' 你 ':' ')+p.name+'　'+p.hp+'/'+p.maxHp;
      const detail=label('normal')+'　'+label('ultimate');
      if(slot.firstChild.textContent!==text)slot.firstChild.textContent=text;
      if(slot.lastChild.textContent!==detail)slot.lastChild.textContent=detail;
    });
  }
  function start(r){
    mapSystem.setCurrentMap('grassland');particleSystem.reset();
    r.match=new OnlineBattle($('Canvas'),r.picks,r.host);
    held.clear();r.mask=0;r.lastInput=performance.now();r.done=false;r.lastState=performance.now();
    $('Result').hidden=true;
    for(const slot of $('Hud').children)slot.replaceChildren(document.createElement('span'),document.createElement('br'),document.createElement('small'));
    screen('Arena');message('');modal.scrollTop=0;
    let last=performance.now(),acc=0,lastSend=-100,lastHud=-100;
    const frame=now=>{
      if(r!==session||!r.match||r.done)return;
      const g=r.match,dt=Math.min(100,Math.max(0,now-last));
      last=now;
      if(r.host){
        // Do not let a dropped guest keep moving or guarding.
        if(now-r.lastInput>800)g.input(1,0);
        acc+=dt;
        while(acc>=1000/60&&!g.gameState.winner){g.tick();acc-=1000/60}
        if((now-lastSend>=31&&r.link.dataChannel.bufferedAmount<32768)||g.gameState.winner){
          send(r,g.pack());lastSend=now;
        }
      }else{
        if(now-r.lastState>6000)return closeRoom('房主停止傳送戰況，對戰已結束。');
        if(now-r.lastInput>200){
          send(r,{t:'keys',bits:r.mask});r.lastInput=now;
        }
        g.interpolate(dt,r.mask,r.ping);
      }
      g.render();
      if(now-lastHud>80||g.gameState.winner){hud(r);lastHud=now}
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
    cancelAnimationFrame(r.frame);r.match=null;r.done=false;r.ready=[false,false];
    particleSystem.reset();lobby(r);
  }
  $('Result').lastElementChild.onclick=()=>{
    const r=session;if(!r?.host||!r.done)return;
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
      $('Ping').textContent='Ping '+r.ping+' ms';return;
    }
    if(r.host){
      if(m.t==='pick'&&!r.match&&roster.includes(m.id)&&typeof m.ready==='boolean'){
        if(!r.ready[1])r.picks[1]=m.id;
        r.ready[1]=m.ready;sync(r);
      }
      if(m.t==='keys'&&r.match&&!r.done&&Number.isInteger(m.bits)&&m.bits>=0&&m.bits<64){
        r.lastInput=performance.now();r.match.input(1,m.bits);
      }
    }else{
      if(m.t==='room'&&!r.match&&picks(m.p)&&Array.isArray(m.b)&&m.b.length===2&&m.b.every(x=>typeof x==='boolean')){
        r.picks=m.p;r.ready=m.b;lobby(r);
      }
      if(m.t==='start'&&!r.match&&picks(m.p)){r.picks=m.p;start(r)}
      if(m.t==='state'&&r.match&&!r.done){
        r.match.receive(m,r.ping);r.lastState=performance.now();
      }
      if(m.t==='reset'&&r.match)reset(r);
    }
  }
  function link(r,c){
    if(session!==r||r.link||c.serialization!=='json'){
      c.on('open',()=>{c.send({t:'busy'});setTimeout(()=>c.close(),300)});return;
    }
    r.link=c;r.connecting=performance.now();
    c.on('open',()=>{
      if(session!==r)return;
      r.joined=true;r.lastPong=performance.now();
      if(r.host)sync(r);else message('正在同步房間…');
      ping(r);
    });
    c.on('data',m=>{
      if(session!==r)return;
      if(m?.t==='busy')return closeRoom('房間已滿，請向朋友確認房號。');
      data(r,m);
    });
    const lost=()=>{if(session===r)closeRoom('連線中斷，請重新建立或加入房間。')};
    c.on('close',lost);c.on('error',lost);
  }
  function ping(r){
    r.sent=performance.now();send(r,{t:'ping',n:++r.seq});
  }
  async function connect(host){
    if(session)return;
    const code=host?String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000):$('Code').value.trim();
    if(!/^\d{6}$/.test(code))return message('請輸入六位數房號。',true);
    const r=session={host,code,picks:['fujin','katon'],ready:[false,false],ping:0,seq:0,connecting:performance.now()};
    $('Create').disabled=$('Join').querySelector('button').disabled=true;
    $('Copy').textContent='複製';$('Ping').textContent='Ping —';
    message(host?'正在建立房間…':'正在尋找房間…');
    r.timer=setInterval(()=>{
      if(session!==r)return;
      const now=performance.now();
      if(r.joined){
        if(now-r.lastPong>9500)return closeRoom('對手連線逾時，房間已關閉。');
        ping(r);
      }else if(r.connecting!==null&&now-r.connecting>22000)closeRoom('無法建立直連，請確認房號或換個網路再試。');
    },1500);
    try{
      await library();
      if(session!==r)return;
      const opts={secure:true,debug:0,config:{iceServers:[{urls:'stun:stun.l.google.com:19302'}]}};
      const peer=r.peer=host?new Peer(prefix+code,opts):new Peer(opts);
      peer.on('error',e=>{
        if(session!==r||r.joined&&!peer.destroyed)return;
        closeRoom(({'peer-unavailable':'找不到這個房間，請確認房號及房主是否在線。','unavailable-id':'房號碰撞，請再建立一次。'})[e.type]||'配對服務連線失敗，請稍後重試。');
      });
      peer.on('disconnected',()=>{if(session===r&&!r.joined)closeRoom('配對服務已離線，請重新連線。')});
      peer.on('connection',c=>{if(host)link(r,c);else c.close()});
      peer.on('open',()=>{
        if(session!==r)return;
        if(host){r.connecting=null;lobby(r)}
        else link(r,peer.connect(prefix+code,{serialization:'json',reliable:true}));
      });
    }catch{if(session===r)closeRoom('無法啟動配對服務。請用支援 WebRTC 的瀏覽器重試。')}
  }
  $('Create').onclick=()=>connect(true);
  $('Join').onsubmit=e=>{e.preventDefault();connect(false)};
  function input(r,mask){
    if(!r?.match||r.done||mask===r.mask)return;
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
    if(e.repeat||r.match.isCountdownBeforeGo())return;
    if(type==='keydown')held.add(e.code);else held.delete(e.code);
    let mask=0;for(const code of held)mask|=codes[code];
    input(r,mask);
  },true);
  window.addEventListener('blur',()=>{held.clear();input(session,0)});
})();

/* 英文發音 🔊：內文所有英文單字／詞組旁加上喇叭，點一下念英文（預錄音檔，沒有音檔時改用手機內建英文語音） */

/* 聽讀用：中文語音容易念錯或念不順的寫法（只影響念出來的聲音，畫面文字不變） */
window.ZH_FIX=window.ZH_FIX||[
  [/重吸收/g,'再吸收'],[/給予/g,'提供'],[/供給/g,'供應'],[/補給/g,'補充'],[/自給/g,'自己供應'],
  [/第\s*[（(](\d+)[）)]\s*節/g,'第 $1 節'],[/(\d+)\s*[-–]\s*(\d+)\s*節/g,'$1 之 $2 節'],[/([圖表])\s*(\d+)\s*[-–]\s*(\d+)/g,'$1 $2 之 $3'],
  [/\bZn\s*2\+/g,'鋅離子'],[/\bCa\s*2\+/g,'鈣離子'],[/\bCu\s*2\+/g,'銅離子'],[/\bCu\s*\+/g,'亞銅離子'],[/\bFe\s*2\+/g,'亞鐵離子'],[/\bFe\s*3\+/g,'三價鐵離子'],[/\bMg\s*2\+/g,'鎂離子'],[/\bMn\s*2\+/g,'錳離子'],[/\bNa\s*\+/g,'鈉離子'],[/\bK\s*\+/g,'鉀離子'],[/\bCl\s*-(?!\w)/g,'氯離子'],
  [/\bpol\s*III\b/g,'聚合酶三'],[/\bpol\s*II\b/g,'聚合酶二'],[/\bpol\s*I\b/g,'聚合酶一'],[/(^|[^\dA-Za-z）)])[−－‒–]\s*(\d)/g,'$1負$2'],[/(^|[\s，。：；（(])\+\s*(\d)/g,'$1正$2'],[/\^/g,' '],
  [/([一二三四五六七八九十])\s*[～~]\s*([一二三四五六七八九十])/g,'$1到$2'],
  [/(\d)\s*[～~]\s*(\d)/g,'$1到$2'],[/\s*[～~]\s*/g,'到'],
  [/(\d)\s*：\s*(\d)/g,'$1比$2'],
  [/(\d+):(\d+)(?=\s*[nNω歐])/g,'$1比$2'],[/\bn-(\d)/g,'n $1'],[/[△Δ]/g,'德爾塔'],
  [/\s*≦\s*/g,'小於等於'],[/\s*≧\s*/g,'大於等於'],[/\s*<\s*/g,'小於'],[/\s*>\s*/g,'大於'],[/[\[\]【】]/g,''],
  [/mmol\/L/g,'毫莫耳每公升'],[/mg\/dL/g,'毫克每公合'],[/g\/dL/g,'公克每公合'],[/mg\/kg/g,'毫克每公斤'],[/kcal\/kg/g,'大卡每公斤'],[/g\/kg/g,'公克每公斤'],[/kcal\/mL/g,'大卡每毫升'],[/mL\/kg/g,'毫升每公斤'],[/μg|µg|\bmcg\b/g,'微克'],
  [/\bkcal\b/g,'大卡'],[/\bmg\b/g,'毫克'],[/\bmL\b/g,'毫升'],[/\bdL\b/g,'公合'],[/\bkg\b/g,'公斤'],[/(\d)\s*g\b/g,'$1公克'],[/\bIU\b/g,'國際單位'],[/\bmEq\b/g,'毫當量'],[/\bmOsm\b/g,'毫滲透莫耳'],
  [/(毫克|公克|大卡|毫升|微克|毫莫耳|公斤|毫當量|國際單位)\s*[\/／或]\s*(天|日|公斤|小時|分鐘|週|餐|公升|公合|毫升)/g,'$1每$2'],
  [/([\u4e00-\u9fff])\s*\/\s*([\u4e00-\u9fff])/g,'$1或$2'],
  [/(每(?:公斤|天|日|公升|小時))\s*[\/／或]\s*(天|日|公斤|小時|分鐘)/g,'$1每$2'],
  [/\s*[—―]+\s*/g,'，'],[/…+/g,'，'],
  [/\s*，\s*/g,'，'],[/，{2,}/g,'，'],[/，([。！？；：])/g,'$1'],[/([。！？；：])，/g,'$1'],
  [/(^|[，。：；「])\s*\d+\.\s+(?=[\u4e00-\u9fff])/g,'$1'],[/[「」『』]/g,''],[/\s+([：；。！？、，])/g,'$1'],[/([一-鿿])\s+([一-鿿])/g,'$1$2']
];
(function(){
  if(window.__sayAll)return;window.__sayAll=1;
  var C=window.SAY_CFG||{};
  var ch=C.ch||((location.pathname.match(/(\d\d)\.html$/)||[])[1])||window.CH_NO||'';
  var RUN=/[A-Za-z][A-Za-z0-9'’\-]*(?: [A-Za-z0-9][A-Za-z0-9'’\-]*)*/g;
  var STOP=/^(kcal|kj|mmhg|mmol|meq|mosm|mg|ml|dl|kg|cm|mm|mcg|iu|ppm|vs|etc|via|cf|big picture|self-check|chapter summary|summary|quiz|ok|et al|com|org|gov|edu|net|tw|pdf|html|www|http|https|exam|max|min|sec|mol|log|lab\d*|and|the|of|or|to|in|for|with|from)$/i;
  var SKIP='script,style,svg,button,code,pre,nav,header,footer,a,textarea,input,select,.src,.sp,.sp2,.say,.saybar,#lisbar,.tbar,.modebar,.chnav,.chnav2,#glsheet,.glsheet,#srsheet,.toc,.exam,.cnt,.lv,.lvkey,.no,[data-nosay]';
  function key(t){return t.toLowerCase().replace(/’/g,"'").replace(/\s+/g,' ').trim();}
  function ok(w){if(!/[a-z]{3,}/.test(w))return false;if(w.split(' ').length>8||w.length>60)return false;if(STOP.test(w))return false;if(/\bet al\b|edition|ISBN/i.test(w))return false;return true;}
  function trimW(m){return m.replace(/^[\s'’\-]+|[\s'’\-]+$/g,'');}
  window.sayTerms=function(root){var out=[];walk(root||document.querySelector('main')||document.body,function(w){out.push(key(w));},true);return out;};
  function walk(root,cb,dry){
    var tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p||p.closest(SKIP)||(C.skip&&p.closest(C.skip)))return NodeFilter.FILTER_REJECT;if(p.closest('i.en-term[data-done]'))return NodeFilter.FILTER_REJECT;return /[A-Za-z]{3}/.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}});
    var nodes=[],n;while((n=tw.nextNode()))nodes.push(n);
    nodes.forEach(function(node){
      var s=node.nodeValue,hits=[];RUN.lastIndex=0;var m;
      var pv=node.previousSibling,pvT=pv?pv.textContent:'',nv=node.nextSibling,nvT=nv?nv.textContent:'';
      while((m=RUN.exec(s))){var w=trimW(m[0]);w=w.replace(/^((?:and|or|of|the|to|in|for|with|an?|by|on|at|is|are)\s+)+/i,'').replace(/(\s+(?:and|or|of|the|to|in|for|with|an?|by|on|at))+$/i,'');if(!ok(w))continue;var j=s.indexOf(w,m.index);
        if(j===0&&/[A-Za-z0-9\-]$/.test(pvT))continue;var bf=s.charAt(j-1),af=s.charAt(j+w.length);if(/[.\/@_=?&:]/.test(bf)||/[.\/@_=?&]/.test(af)&&/[A-Za-z]/.test(s.charAt(j+w.length+1)))continue;if(j+w.length===s.length&&/^[A-Za-z0-9\-]/.test(nvT))continue;hits.push([j,w]);}
      if(!hits.length)return;
      var nx=node.nextSibling;
      var blk=node.parentElement.closest('p,li,td,th,dd,dt,h2,h3,h4,figcaption,div')||node.parentElement;
      var seen=dry?(blk.__saidD||(blk.__saidD={})):(blk.__said||(blk.__said={}));
      hits=hits.filter(function(h){var k=key(h[1]);if(seen[k])return false;seen[k]=1;return true;});
      if(!hits.length)return;
      if(dry){hits.forEach(function(h){cb(h[1]);});return;}
      var frag=document.createDocumentFragment(),last=0;
      hits.forEach(function(h){var end=h[0]+h[1].length;
        // 已經有喇叭（原本的 .sp）就不再加
        if(end===s.length&&nx&&nx.nodeType===1&&nx.matches&&nx.matches('.sp,.say'))return;
        frag.appendChild(document.createTextNode(s.slice(last,end)));
        var b=document.createElement('button');b.className='sp2';b.type='button';b.dataset.t=h[1];b.setAttribute('aria-label','念 '+h[1]);b.textContent='🔊';frag.appendChild(b);last=end;});
      if(!last)return;
      frag.appendChild(document.createTextNode(s.slice(last)));node.parentNode.replaceChild(frag,node);
    });
  }
  window.EN_AUD=window.EN_AUD||{};
  var loading=0,waits=[];
  function load(cb){if(window.EN_AUD_CH===ch||!C.aud){cb&&cb();return;}if(cb)waits.push(cb);if(loading)return;loading=1;
    var sc=document.createElement('script');sc.src=C.aud.replace('NN',ch);
    sc.onload=sc.onerror=function(){window.EN_AUD_CH=ch;var w=waits;waits=[];w.forEach(function(f){f();});};document.head.appendChild(sc);}
  window.enAudLoad=load;
  var A=null;function getA(){if(!A){try{A=new Audio();A.preload='auto';}catch(e){}}return A;}
  var enV=null;function pickEn(){var v=(window.speechSynthesis&&speechSynthesis.getVoices())||[];enV=v.filter(function(x){return /^en[-_]US/i.test(x.lang)&&/Google|Samantha|Aria|Jenny/i.test(x.name);})[0]||v.filter(function(x){return /^en[-_]US/i.test(x.lang);})[0]||v.filter(function(x){return /^en/i.test(x.lang);})[0]||null;}
  window.enClip=function(t){var b=window.EN_AUD[key(t)];return b?'data:audio/mpeg;base64,'+b:null;};
  var SIL='data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//NwwAAAAAAAAAAAAEluZm8AAAAPAAAABAAAAlgAenp6enp6enp6enp6enp6enp6enp6enp6pqampqampqampqampqampqampqampqamptPT09PT09PT09PT09PT09PT09PT09PT09P/////////////////////////////////AAAAAExhdmM2MC4zMQAAAAAAAAAAAAAAACQCcQAAAAAAAAJY+/rsqgAAAAAAAAAAAAAAAAD/80DEAAAAA0gAAAAATEFNRTMuMTAwVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsRbAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMSkAAADSAAAAABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxKMAAANIAAAAAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV';
  window.enSay=function(t,btn,done){
    var a=getA();
    // iPhone：在點擊當下先播一段無聲音檔，之後載入完成才能自動播放
    if(a&&!(window.EN_AUD_CH===ch)){try{a.src=SIL;var q=a.play();if(q&&q.catch)q.catch(function(){});}catch(e){}}
    load(function(){
      var src=window.enClip(t);
      document.querySelectorAll('.sp2.play').forEach(function(x){x.classList.remove('play');});
      var fin=function(){if(btn)btn.classList.remove('play');if(done){var d=done;done=null;d();}};
      if(btn)btn.classList.add('play');
      if(src&&a){try{a.pause();}catch(e){}a.onended=a.onerror=fin;a.src=src;try{a.currentTime=0;}catch(e){}var p=a.play();if(p&&p.catch)p.catch(fin);return;}
      if(window.speechSynthesis){try{if(!enV)pickEn();var u=new SpeechSynthesisUtterance(t);u.lang='en-US';if(enV)u.voice=enV;u.rate=.9;u.onend=u.onerror=fin;speechSynthesis.speak(u);return;}catch(e){}}
      fin();});
  };
  // 按 🎧 聽讀時順便解鎖音訊，讓聽讀中的英文錄音可以播放（iPhone 需要）
  window.enUnlock=function(){var A=window.__lisA||(window.__lisA=new Audio());try{A.src=SIL;var q=A.play();if(q&&q.catch)q.catch(function(){});}catch(e){}load();};
  document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#lisBtn,.lisfab,#lisbar button,.tb.lis,[data-lis]'))enUnlock();},true);
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.sp2');if(!b)return;e.preventDefault();e.stopPropagation();enSay(b.dataset.t,b);},true);
  var css=document.createElement('style');css.textContent='.sp2{display:inline-block;border:0;background:none;padding:0 2px;margin:0 1px;font:inherit;font-size:.8em;line-height:1;vertical-align:1px;cursor:pointer;opacity:.7;color:inherit}.sp2.play{opacity:1;filter:drop-shadow(0 0 2px #2563eb)}';document.head.appendChild(css);
  function run(){var m=document.querySelector('main')||document.body;walk(m);}
  window.sayAllRun=run;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(run,60);});else setTimeout(run,60);
  // 第一次碰到喇叭時就開始載入本章音檔（點下去時通常已經載好）
  var pre=function(e){if(e.target.closest&&e.target.closest('.sp2'))load();};
  document.addEventListener('touchstart',pre,{passive:true,capture:true});document.addEventListener('mouseover',pre,{passive:true,capture:true});
})();

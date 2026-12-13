(function(){
  const key='hardWorkersArcadeProgressV1';
  const defaults={xp:100,totalXp:100,owned:['candy'],equippedTheme:'candy',highScores:{snake:0,tetris:0,pong:0},welcomeBonusClaimed:true};
  function read(){try{const raw=localStorage.getItem(key),saved=JSON.parse(raw||'{}');if(raw&&!saved.welcomeBonusClaimed){saved.xp=Number(saved.xp||0)+100;saved.totalXp=Number(saved.totalXp||0)+100;saved.welcomeBonusClaimed=true;localStorage.setItem(key,JSON.stringify(saved))}return { ...defaults,...saved,owned:Array.isArray(saved.owned)?saved.owned:defaults.owned,highScores:{...defaults.highScores,...(saved.highScores||{})}}}catch(e){return {...defaults,highScores:{...defaults.highScores}}}}
  function write(data){try{localStorage.setItem(key,JSON.stringify(data))}catch(e){};window.dispatchEvent(new CustomEvent('pixel-party-progress',{detail:data}));return data}
  function get(){return read()}
  function earn(amount){const d=read(),mult=d.owned.includes('xp-boost')?2:1,gained=Math.max(0,Math.round(amount*mult));d.xp+=gained;d.totalXp+=gained;write(d);return gained}
  function spend(amount){const d=read();if(d.xp<amount)return false;d.xp-=amount;write(d);return true}
  function buy(id,cost){const d=read();if(d.owned.includes(id))return true;if(d.xp<cost)return false;d.xp-=cost;d.owned.push(id);write(d);return true}
  function equipTheme(id){const d=read();if(!d.owned.includes(id))return false;d.equippedTheme=id;write(d);return true}
  function saveHighScore(game,score){const d=read();if(Number(score)>Number(d.highScores[game]||0)){d.highScores[game]=Number(score);write(d);return true}return false}
  function finish(game,score){const value=Number(score)||0;return {gained:0,best:saveHighScore(game,value)}}
  function setupThemeSelect(select){if(!select)return;const d=read();[...select.options].forEach(o=>{if(o.value!=='candy'&&!d.owned.includes(o.value)){o.disabled=true;o.textContent=o.textContent.replace(/ \(locked\)$/,'')+' (locked)'}});select.value=d.owned.includes(d.equippedTheme)?d.equippedTheme:'candy';select.addEventListener('change',()=>equipTheme(select.value))}
  window.PixelPartyProgress={get,earn,spend,buy,equipTheme,saveHighScore,finish,setupThemeSelect};
  const style=document.createElement('style');style.textContent=':root{--ink:#14241f;--muted:#60736a;--cream:#f4fbf5;--pink:#ef8f4f;--yellow:#f4cf63;--mint:#9de0b6;--blue:#73b8ad;--line:#d9e7dc}.hero h1 span,.eyebrow,.prompt-label{color:#d66a35}.hero-cabinet,.card-snake .card-art{background:#ef8f4f}.card-tetris .card-art{background:#9de0b6}.card-pong .card-art{background:#73b8ad}.brand-mark,.xp-wallet{background:#14241f}.prompt-card{background:#f4cf63}.screen-star,.play-link b,.site-footer b{color:#d66a35}';document.head.appendChild(style);
  const labels=new Map([['Pixel Party',"Hard Worker's Arcade"],['PIXEL PARTY',"HARD WORKER'S ARCADE"]]);function brand(node){if(node.nodeType===Node.TEXT_NODE){let v=node.nodeValue;labels.forEach((to,from)=>{v=v.replaceAll(from,to)});node.nodeValue=v}else if(node.nodeType===Node.ELEMENT_NODE&&node.tagName!=='SCRIPT'&&node.tagName!=='STYLE')node.childNodes.forEach(brand)}brand(document.body);document.title=document.title.replace('Pixel Party',"Hard Worker's Arcade");
})();

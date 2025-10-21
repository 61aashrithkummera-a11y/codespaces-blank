// Simple local Support AI (rule-based) — stores messages in localStorage
const S_KEY = 'arcade_support_msgs_v1';
const toggleBtn = document.getElementById('support-toggle');
const panel = document.getElementById('support-panel');
const closeBtn = document.getElementById('support-close');
const form = document.getElementById('support-form');
const input = document.getElementById('support-input');
const msgsEl = document.getElementById('support-messages');

function loadMessages(){
  try{
    const raw = localStorage.getItem(S_KEY);
    return raw ? JSON.parse(raw) : [{role:'ai', text:'Hi — I am Support AI. Ask about play links, report issues, or site help.'}];
  }catch(e){ return [{role:'ai', text:'Hi — I am Support AI. Ask about play links, report issues, or site help.'}]; }
}
function saveMessages(list){ localStorage.setItem(S_KEY, JSON.stringify(list)); }

let messages = loadMessages();

function renderMessages(){
  msgsEl.innerHTML = '';
  messages.forEach(m=>{
    const d = document.createElement('div');
    d.className = 'support-bubble ' + (m.role==='user' ? 'user' : 'ai');
    d.textContent = m.text;
    msgsEl.appendChild(d);
  });
  msgsEl.scrollTop = msgsEl.scrollHeight;
}

function aiResponse(query){
  const q = query.toLowerCase();
  if(q.includes('fortnite')) return 'Fortnite: visit the official site — https://www.epicgames.com/fortnite/en-US/home';
  if(q.includes('minecraft')) return 'Minecraft: downloads and editions — https://www.minecraft.net/';
  if(q.includes('roblox')) return 'Roblox: play or install via https://www.roblox.com/';
  if(q.includes('report')) return 'To report an issue, describe it here and include steps to reproduce. I will store it locally.';
  if(q.includes('how') && q.includes('play')) return 'Click "Official Site / Play" on a game card. Web games like Krunker open in-browser; others require installers.';
  if(q.includes('favorite') || q.includes('save')) return 'You can save favorites — ask me to "save <game name>" and I will store it.';
  // save favorite command
  if(q.startsWith('save ')){
    const name = query.slice(5).trim();
    if(!name) return 'Tell me which game to save (e.g., "save Minecraft").';
    const favs = JSON.parse(localStorage.getItem('arcade_favs_v1') || '[]');
    if(favs.includes(name)) return `${name} is already in your favorites.`;
    favs.push(name);
    localStorage.setItem('arcade_favs_v1', JSON.stringify(favs));
    return `${name} saved to favorites.`;
  }
  if(q.includes('favorites') || q.includes('favs')){
    const favs = JSON.parse(localStorage.getItem('arcade_favs_v1') || '[]');
    return favs.length ? 'Favorites: ' + favs.join(', ') : 'No favorites yet. Use "save <game name>".';
  }
  // fallback with helpful tips
  return "Sorry, I don't know that yet. Try: 'Fortnite', 'Minecraft', 'Roblox', 'report issue', or 'save <game>'.";
}

// UI handlers
toggleBtn.addEventListener('click', ()=>{ panel.style.display = panel.style.display === 'none' ? 'flex' : 'none'; });
closeBtn.addEventListener('click', ()=>{ panel.style.display = 'none'; });

form.addEventListener('submit', e=>{
  e.preventDefault();
  const text = input.value.trim();
  if(!text) return;
  messages.push({role:'user', text});
  renderMessages();
  input.value = '';
  // generate AI reply (simulate thinking delay)
  setTimeout(()=>{
    const reply = aiResponse(text);
    messages.push({role:'ai', text:reply});
    saveMessages(messages);
    renderMessages();
  }, 400);
});

// init
renderMessages();

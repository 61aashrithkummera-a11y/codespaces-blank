const GAMES = [
  {id:'fortnite', title:'Fortnite', desc:'Battle royale by Epic Games. Requires launcher (not embeddable).', platforms:['pc','console'], link:'https://www.epicgames.com/fortnite/en-US/home', embed:null},
  {id:'minecraft', title:'Minecraft', desc:'Sandbox building and survival. Official site has downloads.', platforms:['pc','console','mobile'], link:'https://www.minecraft.net/', embed:null},
  {id:'roblox', title:'Roblox', desc:'User-created games platform. Plays in Roblox app or web client (cannot embed).', platforms:['web','pc','mobile'], link:'https://www.roblox.com/', embed:null},
  {id:'krunker', title:'Krunker.io', desc:'Fast web FPS you can play in-browser.', platforms:['web'], link:'https://krunker.io/', embed:'https://krunker.io/?game=quick'},
  {id:'slither', title:'Slither.io', desc:'Classic web multiplayer snake game.', platforms:['web'], link:'https://slither.io/', embed:'https://slither.io/'}
];

const listEl = document.getElementById('games');
const searchEl = document.getElementById('search');
const filterEl = document.getElementById('filter');

function platformLabel(arr){ return arr.join(' • '); }

function render(list){
  listEl.innerHTML = '';
  if(list.length === 0){ listEl.textContent = 'No games found'; return; }
  list.forEach(g=>{
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div class="title">${g.title}</div>
      <div class="meta">${g.desc}</div>
      <div class="meta"><strong>Platforms:</strong> ${platformLabel(g.platforms)}</div>
      <div class="links">
        <a href="${g.link}" target="_blank" rel="noopener">Official Site / Play</a>
        ${g.embed ? `<button data-id="${g.id}" class="embedBtn">Open Embed</button>` : ''}
      </div>
      ${g.embed ? `<div class="embedArea" id="embed-${g.id}" style="display:none">
        <iframe src="${g.embed}" loading="lazy" title="${g.title} embed"></iframe>
        <div class="note">If the game does not load, the site may block embedding. Use the Official Site link instead.</div>
      </div>` : ''}
    `;
    listEl.appendChild(card);
  });
}

// toggle embed area
listEl.addEventListener('click', e=>{
  const btn = e.target.closest('button.embedBtn');
  if(!btn) return;
  const id = btn.dataset.id;
  const area = document.getElementById('embed-'+id);
  if(!area) return;
  const visible = area.style.display === 'block';
  area.style.display = visible ? 'none' : 'block';
  btn.textContent = visible ? 'Open Embed' : 'Hide Embed';
});

function applyFilters(){
  const q = searchEl.value.trim().toLowerCase();
  const f = filterEl.value;
  const out = GAMES.filter(g=>{
    const matchesQ = g.title.toLowerCase().includes(q) || g.desc.toLowerCase().includes(q);
    const matchesF = f === 'all' ? true : g.platforms.includes(f);
    return matchesQ && matchesF;
  });
  render(out);
}

searchEl.addEventListener('input', applyFilters);
filterEl.addEventListener('change', applyFilters);

// initial
render(GAMES);

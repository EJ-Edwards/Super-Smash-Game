// Meme Battle Arena Frontend MVP
// Modular, API-ready, vanilla JS (can be adapted to React)

// --- API placeholders (replace with real endpoints) ---
const API = {
  uploadMeme: '/api/memes/upload',
  getBattle: '/api/battles/current',
  vote: '/api/battles/vote',
  getLeaderboard: '/api/leaderboard',
  getUserStats: '/api/user/stats',
  wsUrl: 'wss://your-backend/ws',
};

// --- WebSocket for live updates ---
let ws;
function connectWebSocket(onUpdate) {
  ws = new WebSocket(API.wsUrl);
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    onUpdate(data);
  };
  ws.onclose = () => setTimeout(() => connectWebSocket(onUpdate), 2000);
}

// --- Meme Upload ---
function setupMemeUpload() {
  const form = document.getElementById('meme-upload-form');
  form.onsubmit = async (e) => {
    e.preventDefault();
    const file = form.meme_file.files[0];
    const text = form.meme_text.value;
    if (!file) return alert('Please select an image.');
    const formData = new FormData();
    formData.append('image', file);
    formData.append('text', text);
    await fetch(API.uploadMeme, { method: 'POST', body: formData });
    form.reset();
    alert('Meme uploaded!');
  };
}

// --- Meme Battle Display & Voting ---
async function loadBattle() {
  const res = await fetch(API.getBattle);
  const battle = await res.json();
  renderBattle(battle);
}

function renderBattle(battle) {
  const left = document.getElementById('battle-meme-left');
  const right = document.getElementById('battle-meme-right');
  left.innerHTML = `<img src="${battle.meme1.url}" alt="Meme 1"><div class="meme-text">${battle.meme1.text || ''}</div>`;
  right.innerHTML = `<img src="${battle.meme2.url}" alt="Meme 2"><div class="meme-text">${battle.meme2.text || ''}</div>`;
  document.getElementById('vote1').onclick = () => vote(battle.meme1.id);
  document.getElementById('vote2').onclick = () => vote(battle.meme2.id);
}

async function vote(memeId) {
  await fetch(API.vote, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ memeId }) });
  alert('Vote submitted!');
}

// --- Leaderboard & User Stats ---
async function loadLeaderboard() {
  const res = await fetch(API.getLeaderboard);
  const data = await res.json();
  const lb = document.getElementById('leaderboard');
  lb.innerHTML = data.map((u, i) => `<div class="lb-row"><span>${i+1}.</span> <span>${u.username}</span> <span>${u.wins} wins</span></div>`).join('');
}

async function loadUserStats() {
  const res = await fetch(API.getUserStats);
  const stats = await res.json();
  const el = document.getElementById('user-stats');
  el.innerHTML = `<div><b>Username:</b> ${stats.username}</div><div><b>Wins:</b> ${stats.wins}</div><div><b>Battles:</b> ${stats.battles}</div>`;
}

// --- Responsive & Initialization ---
document.addEventListener('DOMContentLoaded', () => {
  setupMemeUpload();
  loadBattle();
  loadLeaderboard();
  loadUserStats();
  connectWebSocket((data) => {
    if (data.type === 'battle_update') loadBattle();
    if (data.type === 'leaderboard_update') loadLeaderboard();
  });
});

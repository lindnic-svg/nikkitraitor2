let players = [];
let gameStarted = false;
let phase = 'lobby';
let traitors = [];
let immunityWinner = null;

function joinGame() {
    const name = document.getElementById('playerName').value.trim();
    if (name && !players.includes(name)) {
        players.push(name);
        updatePlayersList();
    }
}

function updatePlayersList() {
    const listDiv = document.getElementById('playersList');
    listDiv.innerHTML = '<h3>Players:</h3>' + players.map(p => `<div>${p}</div>`).join('');
    if (players.length >= 6) {
        document.getElementById('startGameBtn').style.display = 'inline-block';
    }
}

function startGame() {
    gameStarted = true;
    phase = 'night';
    document.getElementById('lobby').style.display = 'none';
    document.getElementById('gameArea').style.display = 'block';
    assignRoles();
    updateScoreboard();
    showPhase();
}

function assignRoles() {
    const numTraitors = Math.floor(Math.random() * 3) + 1; // 1 to 3 traitors
    traitors = [];
    while (traitors.length < numTraitors) {
        const randomPlayer = players[Math.floor(Math.random() * players.length)];
        if (!traitors.includes(randomPlayer)) traitors.push(randomPlayer);
    }
}

function updateScoreboard() {
    const sbDiv = document.getElementById('scoreboard');
    sbDiv.innerHTML = '<h3>Scoreboard</h3>' + players.map(p => `<div class='player'>${p} ${immunityWinner === p ? '<span class="immunity">(Immune)</span>' : ''}</div>`).join('');
}

function showPhase() {
    const phaseTitle = document.getElementById('phaseTitle');
    if (phase === 'night') {
        phaseTitle.innerText = 'Night Phase: Traitors choose someone to eliminate';
    } else if (phase === 'day') {
        phaseTitle.innerText = 'Day Phase: Play mini-game and vote';
        startMiniGame();
    }
}

function startMiniGame() {
    const miniGameDiv = document.getElementById('miniGame');
    const games = ['Trivia', 'Tap Race', 'Memory Match'];
    const selectedGame = games[Math.floor(Math.random() * games.length)];
    miniGameDiv.innerHTML = `<h4>Mini-Game: ${selectedGame}</h4><p>Fastest score wins immunity!</p>`;
}

function resetGame() {
    players = [];
    traitors = [];
    immunityWinner = null;
    gameStarted = false;
    phase = 'lobby';
    document.getElementById('lobby').style.display = 'block';
    document.getElementById('gameArea').style.display = 'none';
    document.getElementById('playersList').innerHTML = '';
}

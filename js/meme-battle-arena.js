// Simple Meme Battle Arena MVP logic
let p1Health = 100;
let p2Health = 100;

function attack(player) {
    if (p1Health <= 0 || p2Health <= 0) return;
    let log = document.getElementById('mba-log');
    let dmg = Math.floor(Math.random() * 21) + 5; // 5-25 damage
    if (player === 'p1') {
        p2Health = Math.max(0, p2Health - dmg);
        document.getElementById('p2-health').textContent = p2Health;
        log.textContent = `Player 1 attacks for ${dmg} damage!`;
    } else {
        p1Health = Math.max(0, p1Health - dmg);
        document.getElementById('p1-health').textContent = p1Health;
        log.textContent = `Player 2 attacks for ${dmg} damage!`;
    }
    if (p1Health <= 0) {
        log.textContent = 'Player 2 wins!';
    } else if (p2Health <= 0) {
        log.textContent = 'Player 1 wins!';
    }
}

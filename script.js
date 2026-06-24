const scoreDisplay = document.getElementById("score");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

let score = 0;
let enemies = [];
let bullets = [];

const player = {
    x: 250,
    y: 450,
    size: 30,
    emoji: "🐶"
};

document.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left;
});

document.addEventListener("click", () => {
    bullets.push({ x: player.x, y: player.y});
});

function spawnEnemy() {
    enemies.push({
        x: Math.random() + 480 + 10,
        y: 0,
        emoji: enemies
    })
}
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

//player movemment
document.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left;
//Keep the player in the canvas
    if (player.x < 250) {
        player.x = 250;
    }
    if (player.x > canvas.width-30) {
        player.x = canvas.width-30;
    }
});

//shooting
document.addEventListener("click", () => {
    if (!gameOver) {
        bullets.push({ x: player.x, y: player.y});
    }
});

//making enemy
function spawnEnemy() {
    if (!gameOver){
        enemies.push({
            x: Math.random() + 480 + 10,
            y: 0,
            speed: Math.random()*(canvas.width-enemies.y)+20,
            emoji: ["🐺","🐷","🐻"]
        })
    }
}

setInterval(spawnEnemy,1000);

//draw player
ctx.font = "25px Arial";
ctx.fillText(player.emoji, player.x, player.y);

 //draw enemies
 for (let i=enemies.length-1; i>=0;i--) {
    enemies[i].y -= enemies[i].speed;
    ctx.fillText(enemies[i].emoji, enemies[i].x, enemies[i].y)
 }
const scoreDisplay = document.getElementById("score");
const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

let score = 0;
let enemies = [];
let bullets = [];
let gameOver = false;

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
    if (player.x < 15) {
        player.x = 15;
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
        const randomEmojiIndex = Math.floor(Math.random() * enemies.length);
        enemies.push({
            x: Math.random() + 480 + 10,
            y: 20,
            speed: Math.random()*(canvas.width-enemies.y)+20,
            emoji: ["🐺","🐷","🐻"]
        })
    }
}

setInterval(spawnEnemy,1000);



function update() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (gameOver) {
        ctx.font = "50px Courier New";
        ctx.fillStyle = "red";
        ctx.fillText("GameOver", 250, 250);
    }

    ctx.font = "25px Arial";
    ctx.fillText(player.emoji, player.x, player.y);

     //draw enemies
    for (let i=enemies.length-1; i>=0;i--) {
        enemies[i].y -= enemies[i].speed;
        ctx.fillText(enemies[i].emoji, enemies[i].x, enemies[i].y)
        //when enemy reaches player
        if (Math.abs(enemies[i].x-player.x)< 20 && Math.abs(enemies[i].y-player.y)<20) {
            enemies.splice(i, 1);
            bullets.splice(i, 1);
            gamerOver = true;
            score++;
            scoreDisplay.textContent = score;
        }
        if (enemies[i].y > canvas.height) {
            gameOver = true;
        }
     }

     for (let i = bullets.length-1; i>=0; i--) {
        bullets[i].y -= 8;
        ctx.fillText("🦊", bullets[i].x, bullets[i].y);
        if (bullets[i].y < 0) {
            bullets.splice(i, 1);
            continue;
        }
    }

    for (let j = enemies.length-1; j>=0; j--) {
        if (Math.abs(bullet[j].x - enemies[j].x) < 20 && Math.abs(bullet[j].y - enemies[j].y <20)) {
            bullets.splice(j, 1);
            enemies.splice(j, 1);
            score++;
            scoreDisplay.textContent = score;
            break;
        };
    
    }
}   

update();
// Duck Guns Game Logic Script

// Game Variables
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
let score = 0;
let ducks = [];
let guns = [];
let gameInterval;

// Gun Definitions
const gunTypes = [
    'Pistol',
    'Shotgun',
    'Rifle',
    'Sniper',
    //... 21 more types of guns
];

// Duck Class
class Duck {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 50;
        this.alive = true;
    }

    draw() {
        ctx.fillStyle = this.alive ? 'yellow' : 'gray';
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }

    move() {
        this.y += 2; // Move down
        if (this.y > canvas.height) {
            this.alive = false; // Mark as not alive if it moves out of bounds
        }
    }
}

// Spawn Ducks
function spawnDucks() {
    if (Math.random() < 0.1) { // 10% chance to spawn a duck every interval
        const duck = new Duck(Math.random() * canvas.width, 0);
        ducks.push(duck);
    }
}

// Detect Collision
function detectCollision(mouseX, mouseY) {
    ducks.forEach((duck, index) => {
        if (duck.alive && mouseX > duck.x && mouseX < duck.x + duck.width &&
            mouseY > duck.y && mouseY < duck.y + duck.height) {
            duck.alive = false;
            score += 10; // Increase score
        }
    });
}

// Game Loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    spawnDucks();
    ducks.forEach(duck => {
        duck.move();
        duck.draw();
    });
    requestAnimationFrame(gameLoop);
}

// Start Game
function startGame() {
    canvas.addEventListener('click', function(event) {
        const mouseX = event.clientX - canvas.getBoundingClientRect().left;
        const mouseY = event.clientY - canvas.getBoundingClientRect().top;
        detectCollision(mouseX, mouseY);
    });
    gameLoop();
}

startGame();
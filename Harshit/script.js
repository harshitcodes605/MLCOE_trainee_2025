const canvas = document.getElementById('pongCanvas'),
      ctx = canvas.getContext('2d');

const diffScreen = document.getElementById('difficultyScreen');
const gameOver = document.getElementById('gameOverScreen');
var gameOverMsg = document.getElementById('gameOverMessage');
const restartBtn = document.getElementById('restartBtn');

let player, computer, ball;
let aiSpeed;
let gameIsActive = false;
let gameInterval;
const WIN_SCORE = 10;

canvas.width = 800; canvas.height = 400;

function runGame(difficulty){
    aiSpeed = difficulty;
    
    player = { x: 0, y: canvas.height/2 - 50, w: 10, h: 100, color: 'white', score: 0 };
    computer = { x: canvas.width - 10, y: canvas.height/2 - 50, w: 10, h: 100, color: 'white', score: 0 };
    ball = { x: canvas.width/2, y: canvas.height/2, r: 7, speed: 7, velX: 5, velY: 5, color: 'white' };

    gameIsActive = true;

    diffScreen.style.display = 'none';
    gameOver.style.display = 'none';
    canvas.style.display = 'block';

    gameInterval = setInterval(gameLoop, 1000/60);
}

document.getElementById('easyBtn').addEventListener('click', () => runGame(0.04));
document.getElementById('mediumBtn').addEventListener('click', () => runGame(0.07));
document.getElementById('hardBtn').addEventListener('click', () => runGame(0.12));
restartBtn.addEventListener('click', function() {
    gameOver.style.display = 'none';
    canvas.style.display = 'none';
    diffScreen.style.display = 'flex';
});

function isColliding(b, p) {
    b.top = b.y - b.r;
    b.bottom = b.y + b.r;
    b.left = b.x - b.r;
    b.right = b.x + b.r;
    
    p.top = p.y;
    p.bottom = p.y + p.h;
    p.left = p.x;
    p.right = p.x + p.w;

    return b.right > p.left && b.bottom > p.top && b.left < p.right && b.top < p.bottom;
}

canvas.addEventListener('mousemove', (evt) => {
    let rect = canvas.getBoundingClientRect();
    player.y = evt.clientY - rect.top - player.h / 2;
});

function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.speed = 7;
    ball.velX *= -1;
}

function stopGame(message) {
    gameIsActive = false;
    clearInterval(gameInterval);
    gameOverMsg.textContent = message;
    gameOver.style.display = 'flex';
}

function update() {
    if (!gameIsActive) return;

    ball.x += ball.velX;
    ball.y += ball.velY;
    
    computer.y += (ball.y - (computer.y + computer.h/2)) * aiSpeed;

    if (ball.y + ball.r > canvas.height || ball.y - ball.r < 0){
        ball.velY = -ball.velY;
    }

    let currentPaddle = (ball.x < canvas.width/2) ? player : computer;
    if( isColliding(ball, currentPaddle) ){
        ball.velX = -ball.velX;
        
        ball.speed += 0.2;
        ball.velX = (ball.velX > 0) ? ball.speed : -ball.speed;
    }

    if (ball.x - ball.r < 0) {
        computer.score++;
        resetBall();
    } else if (ball.x + ball.r > canvas.width) {
        player.score++;
        resetBall();
    }

    if (player.score >= WIN_SCORE) stopGame("You Win!");
    if (computer.score >= WIN_SCORE) stopGame("Bot Wins!");
}

function gameLoop() {

    drawRect(0, 0, canvas.width, canvas.height, 'black');
    drawText(player.score, canvas.width/4, canvas.height/5, 'white');
    drawText(computer.score, 3 * canvas.width/4, canvas.height/5, 'white');
    drawRect(player.x, player.y, player.w, player.h, player.color);
    drawRect(computer.x, computer.y, computer.w, computer.h, computer.color);
    drawCircle(ball.x, ball.y, ball.r, ball.color);
    
    update();
}


function drawRect(x,y,w,h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);
}
function drawCircle(x,y,r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2, false);
    ctx.fill();
}
function drawText(txt, x, y, color){
    ctx.fillStyle = color;
    ctx.font = '45px "Courier New"';
    ctx.fillText(txt,x,y);
}


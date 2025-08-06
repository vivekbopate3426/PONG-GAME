const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    dx: 2,
    dy: -2
};

const paddle = {
    width: 10,
    height: 80,
    x: 10,
    y: canvas.height / 2 - 40,
    speed: 50
};

const opponentPaddle = {
    width: 10,
    height: 80,
    x: canvas.width - 20,
    y: canvas.height / 2 - 40,
    speed: 5
};

let playerScore = 0;
let opponentScore = 0;

function drawBall() {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.closePath();
}

function drawPaddle(x, y) {
    ctx.fillStyle = "#000";
    ctx.fillRect(x, y, paddle.width, paddle.height);
}

function drawScores() {
    ctx.font = "20px Arial";
    ctx.fillText(`Player: ${playerScore}`, 20, 30);
    ctx.fillText(`Opponent: ${opponentScore}`, canvas.width - 160, 30);
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawBall();
    drawPaddle(paddle.x, paddle.y);
    drawPaddle(opponentPaddle.x, opponentPaddle.y);
    drawScores();

    // Ball movement
    ball.x += ball.dx;
    ball.y += ball.dy;

    // Ball collision with top and bottom walls
    if (ball.y + ball.dy > canvas.height - ball.radius || ball.y + ball.dy < ball.radius) {
        ball.dy = -ball.dy;
    }

    // Ball collision with paddles
    if (ball.x - ball.radius < paddle.x + paddle.width &&
        ball.y > paddle.y &&
        ball.y < paddle.y + paddle.height) {
        ball.dx = -ball.dx;
    } else if (ball.x + ball.radius > opponentPaddle.x &&
        ball.y > opponentPaddle.y &&
        ball.y < opponentPaddle.y + opponentPaddle.height) {
        ball.dx = -ball.dx;
    }

    // Opponent AI
    const opponentPaddleCenter = opponentPaddle.y + opponentPaddle.height / 2;
    if (opponentPaddleCenter < ball.y - 35) {
        opponentPaddle.y += opponentPaddle.speed;
    } else if (opponentPaddleCenter > ball.y + 35) {
        opponentPaddle.y -= opponentPaddle.speed;
    }

    // Ball out of bounds
    if (ball.x - ball.radius < 0) {
        opponentScore++;
        resetBall();
    } else if (ball.x + ball.radius > canvas.width) {
        playerScore++;
        resetBall();
    }

    requestAnimationFrame(draw);
}

function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = -ball.dx;
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowUp" && paddle.y > 0) {
        paddle.y -= paddle.speed;
    } else if (event.key === "ArrowDown" && paddle.y < canvas.height - paddle.height) {
        paddle.y += paddle.speed;
    }
});

draw();

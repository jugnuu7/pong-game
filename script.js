// Canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Game configuration
const PADDLE_WIDTH = 10;
const PADDLE_HEIGHT = 80;
const BALL_SIZE = 8;
const PADDLE_SPEED = 6;
const BASE_BALL_SPEED = 5;
const MAX_BALL_SPEED = BASE_BALL_SPEED * 1.8;
const AI_DEADZONE = 35;
const AI_SPEED_FACTOR = 0.8;

// Player paddle (left side)
const player = {
    x: 15,
    y: canvas.height / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    dy: 0,
    score: 0
};

// Computer paddle (right side)
const computer = {
    x: canvas.width - PADDLE_WIDTH - 15,
    y: canvas.height / 2 - PADDLE_HEIGHT / 2,
    width: PADDLE_WIDTH,
    height: PADDLE_HEIGHT,
    dy: 0,
    score: 0
};

// Ball object
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    dx: BASE_BALL_SPEED,
    dy: BASE_BALL_SPEED,
    radius: BALL_SIZE
};

// Keyboard input tracking
const keys = {
    ArrowUp: false,
    ArrowDown: false
};

// Mouse tracking
let mouseY = canvas.height / 2;

// ============ EVENT LISTENERS ============

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp') keys.ArrowUp = true;
    if (e.key === 'ArrowDown') keys.ArrowDown = true;
});

document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowUp') keys.ArrowUp = false;
    if (e.key === 'ArrowDown') keys.ArrowDown = false;
});

// Mouse control
document.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouseY = e.clientY - rect.top;
});

// ============ GAME LOGIC ============

/**
 * Update all game state
 */
function update() {
    // ---- Player paddle movement ----
    
    // Keyboard controls (Arrow keys)
    if (keys.ArrowUp && player.y > 0) {
        player.y -= PADDLE_SPEED;
    }
    if (keys.ArrowDown && player.y < canvas.height - PADDLE_HEIGHT) {
        player.y += PADDLE_SPEED;
    }

    // Mouse control (smoother movement)
    const targetY = mouseY - PADDLE_HEIGHT / 2;
    if (targetY > 0 && targetY < canvas.height - PADDLE_HEIGHT) {
        player.y = targetY;
    }

    // ---- Computer AI ----
    const computerCenter = computer.y + computer.height / 2;
    const ballCenter = ball.y;
    const distanceFromCenter = Math.abs(computerCenter - ballCenter);

    // Only move if ball is beyond deadzone
    if (distanceFromCenter > AI_DEADZONE) {
        if (computerCenter < ballCenter) {
            // Move down
            if (computer.y < canvas.height - computer.height) {
                computer.y += PADDLE_SPEED * AI_SPEED_FACTOR;
            }
        } else {
            // Move up
            if (computer.y > 0) {
                computer.y -= PADDLE_SPEED * AI_SPEED_FACTOR;
            }
        }
    }

    // ---- Ball movement ----
    ball.x += ball.dx;
    ball.y += ball.dy;

    // ---- Wall collision (top/bottom) ----
    if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvas.height) {
        ball.dy = -ball.dy;
        // Clamp ball position to prevent getting stuck in wall
        ball.y = Math.max(ball.radius, Math.min(canvas.height - ball.radius, ball.y));
    }

    // ---- Paddle collision (Player) ----
    if (
        ball.x - ball.radius < player.x + player.width &&
        ball.x - ball.radius > player.x &&
        ball.y > player.y &&
        ball.y < player.y + player.height
    ) {
        ball.dx = Math.abs(ball.dx);
        ball.x = player.x + player.width + ball.radius;
        
        // Add spin based on where ball hits paddle
        const hitPos = (ball.y - (player.y + player.height / 2)) / (player.height / 2);
        ball.dy += hitPos * 4;
    }

    // ---- Paddle collision (Computer) ----
    if (
        ball.x + ball.radius > computer.x &&
        ball.x + ball.radius < computer.x + computer.width &&
        ball.y > computer.y &&
        ball.y < computer.y + computer.height
    ) {
        ball.dx = -Math.abs(ball.dx);
        ball.x = computer.x - ball.radius;
        
        // Add spin based on where ball hits paddle
        const hitPos = (ball.y - (computer.y + computer.height / 2)) / (computer.height / 2);
        ball.dy += hitPos * 4;
    }

    // ---- Scoring ----
    if (ball.x - ball.radius < 0) {
        computer.score++;
        resetBall();
    }

    if (ball.x + ball.radius > canvas.width) {
        player.score++;
        resetBall();
    }

    // ---- Speed limiting ----
    if (Math.abs(ball.dy) > MAX_BALL_SPEED) {
        ball.dy = Math.sign(ball.dy) * MAX_BALL_SPEED;
    }

    // ---- Update scoreboard ----
    document.getElementById('playerScore').textContent = player.score;
    document.getElementById('computerScore').textContent = computer.score;
}

/**
 * Reset ball to center with random direction
 */
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.dx = BASE_BALL_SPEED * (Math.random() > 0.5 ? 1 : -1);
    ball.dy = BASE_BALL_SPEED * (Math.random() * 0.5 - 0.25); // Slight vertical angle
}

// ============ RENDERING ============

/**
 * Draw everything on canvas
 */
function draw() {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw center line (dashed)
    ctx.strokeStyle = 'rgba(102, 126, 234, 0.3)';
    ctx.setLineDash([5, 5]);
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw top and bottom borders
    ctx.strokeStyle = 'rgba(102, 126, 234, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(canvas.width, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, canvas.height);
    ctx.lineTo(canvas.width, canvas.height);
    ctx.stroke();

    // Draw paddles
    drawPaddle(player, '#667eea');
    drawPaddle(computer, '#667eea');

    // Draw ball
    drawBall();
}

/**
 * Draw a paddle with glow effect
 */
function drawPaddle(paddle, color) {
    // Main paddle
    ctx.fillStyle = color;
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    
    // Glow effect
    ctx.shadowColor = color;
    ctx.shadowBlur = 15;
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
    ctx.shadowBlur = 0;
}

/**
 * Draw ball with glow effect
 */
function drawBall() {
    // Main ball
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fill();

    // Glow effect around ball
    ctx.strokeStyle = 'rgba(102, 126, 234, 0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius + 6, 0, Math.PI * 2);
    ctx.stroke();

    // Inner highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.beginPath();
    ctx.arc(ball.x - 2, ball.y - 2, ball.radius / 2, 0, Math.PI * 2);
    ctx.fill();
}

// ============ GAME LOOP ============

/**
 * Main game loop - runs at 60 FPS
 */
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Initialize and start the game
console.log('🎮 Pong Game Started!');
gameLoop();
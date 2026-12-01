let confettiFrame = null;

function Confetti() {
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");
    const colors = ["#ee60a9", "#44d5d9", "#f5bb98", "#9094bc", "#ebea4d"];
    const particleCount = 140;
    const duration = 3000;
    const startTime = performance.now();

    // Stop any previous burst before starting another.
    if (confettiFrame !== null) cancelAnimationFrame(confettiFrame);

    function resizeCanvas() {
        const pixelRatio = window.devicePixelRatio || 1;
        canvas.width = Math.round(window.innerWidth * pixelRatio);
        canvas.height = Math.round(window.innerHeight * pixelRatio);
        ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    }

    resizeCanvas();

    const particles = Array.from({ length: particleCount }, () => ({
        x: window.innerWidth / 2,
        y: window.innerHeight * 0.35,
        size: Math.random() * 7 + 4,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -9 - 3,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.25,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function draw(now) {
        const elapsed = now - startTime;
        const width = window.innerWidth;
        const height = window.innerHeight;
        ctx.clearRect(0, 0, width, height);

        for (const particle of particles) {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.18;
            particle.rotation += particle.spin;

            ctx.save();
            ctx.translate(particle.x, particle.y);
            ctx.rotate(particle.rotation);
            ctx.fillStyle = particle.color;
            ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size * 0.65);
            ctx.restore();
        }

        if (elapsed < duration) {
            confettiFrame = requestAnimationFrame(draw);
        } else {
            ctx.clearRect(0, 0, width, height);
            confettiFrame = null;
        }
    }

    confettiFrame = requestAnimationFrame(draw);
}


let boxes = document.querySelectorAll(".block");
let message = document.querySelector("#text");
let resetButton = document.querySelector("#reset");

let currentPlayer = "X";
let gameOver = false;

let winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", function () {
        if (boxes[i].textContent === "" && gameOver === false) {
            boxes[i].textContent = currentPlayer;
            checkWinner();

            if (gameOver === false) {
                if (currentPlayer === "X") {
                    currentPlayer = "O";
                } else {
                    currentPlayer = "X";
                }
                message.textContent = "Player " + currentPlayer + "'s turn";
            }
        }
    });
}

function checkWinner() {
    for (let i = 0; i < winningCombinations.length; i++) {
        let a = winningCombinations[i][0];
        let b = winningCombinations[i][1];
        let c = winningCombinations[i][2];

        if (boxes[a].textContent !== "" &&
            boxes[a].textContent === boxes[b].textContent &&
            boxes[b].textContent === boxes[c].textContent) {
            message.textContent = "Player " + currentPlayer + " wins!";
            Confetti();
            gameOver = true;
            return;
        }
    }

    let boardIsFull = true;
    for (let i = 0; i < boxes.length; i++) {
        if (boxes[i].textContent === "") {
            boardIsFull = false;
        }
    }

    if (boardIsFull === true) {
        message.textContent = "It's a draw!";
        gameOver = true;
    }
}

resetButton.addEventListener("click", function () {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].textContent = "";
    }

    currentPlayer = "X";
    gameOver = false;
    message.textContent = "Player X's turn";
});




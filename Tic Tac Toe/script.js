let board = Array(9).fill("");
let currentPlayer = "X";

let xScore = localStorage.getItem("xScore") ? parseInt(localStorage.getItem("xScore")) : 0;
let oScore = localStorage.getItem("oScore") ? parseInt(localStorage.getItem("oScore")) : 0;

let targetScore = 10;
let tieBreaker = false;

const boardDiv = document.getElementById("board");

// INIT BOARD
function createBoard() {
    boardDiv.innerHTML = "";
    board.forEach((_, i) => {
        let cell = document.createElement("div");
        cell.classList.add("cell");
        cell.onclick = () => makeMove(i);
        boardDiv.appendChild(cell);
    });
}

// SET TARGET
function setTarget(score) {
    targetScore = score;
    alert("Target set to " + score + " points!");
}

// MOVE
function makeMove(index) {
    if (board[index] !== "") return;

    board[index] = currentPlayer;
    updateBoard();

    if (checkWinner()) {
        handleWin();
        return;
    }

    if (!board.includes("")) {
        handleDraw();
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").innerText = `Player ${currentPlayer} Turn`;
}

// UPDATE UI
function updateBoard() {
    document.querySelectorAll(".cell").forEach((cell, i) => {
        cell.innerText = board[i];
    });
}

// WIN CHECK
function checkWinner() {
    const wins = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    return wins.some(combo => {
        let [a,b,c] = combo;
        return board[a] && board[a] === board[b] && board[a] === board[c];
    });
}

// WIN HANDLER
function handleWin() {
    let winner = currentPlayer;

    if (winner === "X") {
        xScore += 2;   // winner gets points
    } else {
        oScore += 2;
    }

    saveScores();
    updateScores();

    checkFinalWinner();
    resetGame();
}

// DRAW HANDLER
function handleDraw() {
    xScore += 1;
    oScore += 1;

    saveScores();
    updateScores();

    resetGame();
}

// CHECK FINAL
function checkFinalWinner() {
    if (xScore >= targetScore || oScore >= targetScore) {

        if (xScore === oScore) {
            tieBreaker = true;
            alert("Tie! Tie-breaker match!");
        } else {
            let winner = xScore > oScore ? "X" : "O";
            alert(`🏆 Player ${winner} Wins Tournament!`);
            resetAll();
        }
    }
}

// RESET GAME
function resetGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    createBoard();
    document.getElementById("status").innerText = "Player X Turn";
}

// RESET ALL
function resetAll() {
    xScore = 0;
    oScore = 0;
    tieBreaker = false;
    saveScores();
    updateScores();
    resetGame();
}

// SAVE
function saveScores() {
    localStorage.setItem("xScore", xScore);
    localStorage.setItem("oScore", oScore);
}

// UPDATE SCORE UI
function updateScores() {
    document.getElementById("xScore").innerText = xScore;
    document.getElementById("oScore").innerText = oScore;
}

// INIT
updateScores();
createBoard();
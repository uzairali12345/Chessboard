const board = document.getElementById("chessboard");

let pieces = {
    r: "♜", n: "♞", b: "♝", q: "♛", k: "♚", p: "♟",
    R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔", P: "♙"
};

let game = [
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"]
];

let selected = null;

// Draw board
function draw() {
    board.innerHTML = "";
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const square = document.createElement("div");
            square.className = "square " + ((r + c) % 2 ? "black" : "white");
            square.dataset.row = r;
            square.dataset.col = c;

            if (game[r][c] !== "")
                square.textContent = pieces[game[r][c]];

            square.onclick = () => handleClick(r, c);

            board.appendChild(square);
        }
    }
}

function clearHighlights() {
    document.querySelectorAll(".highlight").forEach(sq => sq.classList.remove("highlight"));
}

function handleClick(row, col) {
    clearHighlights();

    // Selecting a piece
    if (!selected && game[row][col] !== "") {
        selected = { row, col };
        document.querySelector(
            `[data-row="${row}"][data-col="${col}"]`
        ).classList.add("highlight");
        return;
    }

    // Moving to empty or capturing
    if (selected) {
        game[row][col] = game[selected.row][selected.col];
        game[selected.row][selected.col] = "";
        selected = null;
        draw();
    }
}

draw();

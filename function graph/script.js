const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const drawButton = document.getElementById("drawButton");
const funcInput = document.getElementById("func");

const WIDTH = canvas.width;
const HEIGHT = canvas.height;
const ORIGIN_X = WIDTH / 2;
const ORIGIN_Y = HEIGHT / 2;
const SCALE = 40;

function drawBackdrop() {
    const backdrop = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    backdrop.addColorStop(0, "#091222");
    backdrop.addColorStop(1, "#040913");
    ctx.fillStyle = backdrop;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);
}

function drawAxis() {
    const axisGradient = ctx.createLinearGradient(0, ORIGIN_Y, WIDTH, ORIGIN_Y);
    axisGradient.addColorStop(0, "#7c5cff");
    axisGradient.addColorStop(1, "#22d3ee");

    ctx.strokeStyle = axisGradient;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, ORIGIN_Y);
    ctx.lineTo(WIDTH, ORIGIN_Y);
    ctx.moveTo(ORIGIN_X, 0);
    ctx.lineTo(ORIGIN_X, HEIGHT);
    ctx.stroke();
}

function drawGrid() {
    ctx.save();
    ctx.strokeStyle = "rgba(155, 174, 218, 0.18)";
    ctx.lineWidth = 1;

    for (let x = ORIGIN_X; x < WIDTH; x += SCALE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();
    }

    for (let x = ORIGIN_X; x > 0; x -= SCALE) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, HEIGHT);
        ctx.stroke();
    }

    for (let y = ORIGIN_Y; y < HEIGHT; y += SCALE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WIDTH, y);
        ctx.stroke();
    }

    for (let y = ORIGIN_Y; y > 0; y -= SCALE) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(WIDTH, y);
        ctx.stroke();
    }
    ctx.restore();
}

function toCanvasX(x) {
    return ORIGIN_X + x * SCALE;
}

function toCanvasY(y) {
    return ORIGIN_Y - y * SCALE;
}

function draw() {
    drawBackdrop();
    drawGrid();
    drawAxis();

    let expression = funcInput.value.trim();

    expression = expression
    .replace(/\bsin\(/g, "Math.sin(")
    .replace(/\bcos\(/g, "Math.cos(")
    .replace(/\btan\(/g, "Math.tan(")
    .replace(/\bpi\b/gi, "Math.PI");

    if (!expression) {
        alert("Vui lòng nhập biểu thức!");
        return;
    }

    ctx.beginPath();

    const lineGradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
    lineGradient.addColorStop(0, "#22d3ee");
    lineGradient.addColorStop(0.5, "#8b5cf6");
    lineGradient.addColorStop(1, "#f472b6");

    ctx.strokeStyle = lineGradient;
    ctx.lineWidth = 2.4;
    ctx.shadowColor = "rgba(34, 211, 238, 0.55)";
    ctx.shadowBlur = 10;

    let firstPoint = true;

    for (let x = -10; x <= 10; x += 0.05) {
        let y;

        try {
            y = eval(expression);
        } catch {
            alert("Biểu thức không hợp lệ!");
            return;
        }

        const px = toCanvasX(x);
        const py = toCanvasY(y);

        if (firstPoint) {
            ctx.moveTo(px, py);
            firstPoint = false;
        } else {
            ctx.lineTo(px, py);
        }
    }

    ctx.stroke();
    ctx.shadowBlur = 0;
}

drawButton.addEventListener("click", draw);
funcInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        draw();
    }
});

draw();
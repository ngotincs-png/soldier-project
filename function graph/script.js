// Lấy canvas
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Kích thước canvas
const WIDTH = canvas.width;
const HEIGHT = canvas.height;

// Tọa độ gốc (0,0) trên canvas
const ORIGIN_X = WIDTH / 2;
const ORIGIN_Y = HEIGHT / 2;

// Tỉ lệ: 1 đơn vị toán học = 40 pixel
const SCALE = 40;

//========================
// Vẽ trục tọa độ
//========================
function drawAxis() {

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    ctx.strokeStyle = "black";
    ctx.lineWidth = 1;

    ctx.beginPath();

    // Trục Ox
    ctx.moveTo(0, ORIGIN_Y);
    ctx.lineTo(WIDTH, ORIGIN_Y);

    // Trục Oy
    ctx.moveTo(ORIGIN_X, 0);
    ctx.lineTo(ORIGIN_X, HEIGHT);

    ctx.stroke();
}

//========================
// Vẽ lưới
//========================
function drawGrid() {

    ctx.strokeStyle = "#dddddd";
    ctx.lineWidth = 1;

    // Đường dọc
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

    // Đường ngang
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
}

//========================
// Đổi tọa độ toán học
// sang Canvas
//========================
function toCanvasX(x) {
    return ORIGIN_X + x * SCALE;
}

function toCanvasY(y) {
    return ORIGIN_Y - y * SCALE;
}

//========================
// Vẽ đồ thị
//========================
function draw() {

    drawGrid();
    drawAxis();

    // Lấy biểu thức
    const expression = document.getElementById("func").value;

    ctx.beginPath();

    ctx.strokeStyle = "red";
    ctx.lineWidth = 2;

    let firstPoint = true;

    // Duyệt từ -10 -> 10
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
}

//========================
// Vẽ lần đầu
//========================
draw();
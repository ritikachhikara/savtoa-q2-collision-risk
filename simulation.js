const canvas = document.getElementById("radar");
const ctx = canvas.getContext("2d");

class Vessel {
    constructor(x, y, speed, heading, isOwn = false) {
        this.x = x;
        this.y = y;
        this.speed = speed;
        this.heading = heading;
        this.isOwn = isOwn;

        this.vx = speed * Math.cos(degToRad(heading));
        this.vy = speed * Math.sin(degToRad(heading));
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
    }
}

const ownVessel = new Vessel(300, 300, 0.5, 0, true);
const targets = [
    new Vessel(100, 100, 0.8, 45),
    new Vessel(500, 150, 0.6, 210),
    new Vessel(400, 500, 0.7, 300)
];

let running = false;

function drawVessel(vessel, color) {
    ctx.beginPath();
    ctx.arc(vessel.x, vessel.y, 6, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawVessel(ownVessel, "blue");

    const alerts = document.getElementById("alerts");
    alerts.innerHTML = "";

    targets.forEach((t, i) => {
        const result = RiskAnalyzer.analyze(ownVessel, t);

        let color = "green";
        let cls = "safe";

        if (result.risk === "Warning") {
            color = "orange";
            cls = "warning";
        }
        if (result.risk === "Danger") {
            color = "red";
            cls = "danger";
        }

        drawVessel(t, color);

        alerts.innerHTML += `
            <div class="${cls}">
                Target ${i + 1}: ${result.risk}<br>
                CPA: ${result.cpa} | TCPA: ${result.tcpa}
            </div><hr>
        `;
    });
}

function update() {
    if (!running) return;

    ownVessel.update();
    targets.forEach(t => t.update());
    draw();

    requestAnimationFrame(update);
}

document.getElementById("toggleBtn").onclick = () => {
    running = !running;
    if (running) update();
};

draw();

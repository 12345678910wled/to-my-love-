const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function heartFunction(t) {
    let x = 16 * Math.pow(Math.sin(t), 3);
    let y = 13 * Math.cos(t) - 5 * Math.cos(2*t) - 2 * Math.cos(3*t) - Math.cos(4*t);
    return { x: x * 15, y: -y * 15 }; // تكبير الحجم
}

class Particle {
    constructor() {
        this.t = Math.random() * Math.PI * 2;
        let pos = heartFunction(this.t);
        this.x = canvas.width / 2 + pos.x;
        this.y = canvas.height / 2 + pos.y;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;
        this.alpha = 1;
    }
    draw() {
        ctx.fillStyle = `rgba(255, 0, 85, ${this.alpha})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#ff0055";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= 0.005;
        if (this.alpha <= 0) {
            this.alpha = 1;
            let pos = heartFunction(Math.random() * Math.PI * 2);
            this.x = canvas.width / 2 + pos.x;
            this.y = canvas.height / 2 + pos.y;
        }
    }
}

function init() {
    for (let i = 0; i < 500; i++) { particles.push(new Particle()); }
}

function animate() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}

init();
animate();
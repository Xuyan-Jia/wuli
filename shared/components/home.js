// 首页科学视觉：星空、波纹与牛顿环。
// 不依赖第三方库，可离线运行。

function prepareCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.max(1, Math.round(rect.width * ratio));
    canvas.height = Math.max(1, Math.round(rect.height * ratio));

    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    return {
        ctx,
        width: rect.width,
        height: rect.height
    };
}

const universe = document.getElementById("universe");

const stars = Array.from({ length: 180 }, () => ({
    x: Math.random(),
    y: Math.random(),
    radius: 0.3 + Math.random() * 1.1,
    alpha: 0.15 + Math.random() * 0.65
}));

function drawUniverse(time = 0) {
    const { ctx, width: w, height: h } = prepareCanvas(universe);

    for (const star of stars) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(205, 228, 242, ${star.alpha})`;
        ctx.arc(star.x * w, star.y * h,
                star.radius, 0, 2 * Math.PI);
        ctx.fill();
    }

    const count = 35;

    for (let i = 0; i < count; i++) {
        ctx.beginPath();

        const gradient = ctx.createLinearGradient(0, 0, w, 0);
        gradient.addColorStop(0, "rgba(155,191,203,0.02)");
        gradient.addColorStop(0.65, "rgba(155,191,203,0.40)");
        gradient.addColorStop(1, "rgba(217,180,119,0.12)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 0.8;

        for (let j = 0; j <= 180; j++) {
            const u = j / 180;
            const envelope = Math.exp(-Math.pow((u - 0.72) / 0.32, 2));

            const y = h * (
                0.65 + i * 0.009
                + 0.10 * envelope
                * Math.sin(9 * u + i * 0.12 + time)
            );

            if (j === 0) ctx.moveTo(u * w, y);
            else ctx.lineTo(u * w, y);
        }

        ctx.stroke();
    }
}

// 牛顿环：等振幅双光束、近轴近似、一次相对半波损失。
// I / Imax = sin²(π r² / (λ R))
// 采用归一化空间坐标和艺术化色调作为课程封面。

function drawNewtonRings() {
    const canvas = document.getElementById("newton-rings");
    const { ctx, width: w, height: h } = prepareCanvas(canvas);

    if (w < 1 || h < 1) return;

    const W = canvas.width;
    const H = canvas.height;
    const image = ctx.createImageData(W, H);
    const scale = Math.min(W, H) * 0.5;

    for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
            const dx = (x - W / 2) / scale;
            const dy = (y - H / 2) / scale;
            const r2 = dx * dx + dy * dy;

            const intensity = Math.pow(
                Math.sin(Math.PI * 12 * r2), 2
            );

            const envelope = Math.exp(-0.55 * r2);
            const value = intensity * envelope;
            const k = (y * W + x) * 4;

            image.data[k]     = 9  + 142 * value;
            image.data[k + 1] = 20 + 171 * value;
            image.data[k + 2] = 30 + 179 * value;
            image.data[k + 3] = 255;
        }
    }

    ctx.putImageData(image, 0, 0);
}

function render() {
    drawUniverse();
    drawNewtonRings();
}

window.addEventListener("resize", render);
render();

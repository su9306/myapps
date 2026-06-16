// --- Canvas 粒子特效系統 ---
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

let particles = [];

// 自動調整畫布大小
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// 粒子類別定義
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 4 + 2;
        // 爆炸速度
        this.speedX = Math.random() * 8 - 4;
        this.speedY = Math.random() * -6 - 2; // 向上噴發
        this.color = color;
        this.alpha = 1;
        this.gravity = 0.15; // 重力效果
    }

    update() {
        this.x += this.speedX;
        this.speedY += this.gravity;
        this.y += this.speedY;
        this.alpha -= 0.015; // 逐漸淡出
    }

    draw() {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
}

// 建立粒子爆炸效果
function createExplosion(x, y) {
    const colors = ['#22d3ee', '#3b82f6', '#a855f7', '#ec4899', '#10b981'];
    for (let i = 0; i < 80; i++) {
        const color = colors[Math.floor(Math.random() * colors.length)];
        particles.push(new Particle(x, y, color));
    }
}

// 動態循環繪製
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].alpha <= 0) {
            particles.splice(i, 1);
        }
    }
    requestAnimationFrame(animate);
}
animate();


// --- 抽籤邏輯實作 ---
document.getElementById('drawBtn').addEventListener('click', function() {
    const input = document.getElementById('optionsInput').value.trim();
    
    // 將輸入內容依據 換行 或 逗號 切割成陣列，並過濾掉空欄位
    const options = input.split(/[\n,，]+/).map(opt => opt.trim()).filter(opt => opt !== "");

    if (options.length === 0) {
        alert('請先輸入至少一個抽籤選項喔！');
        return;
    }

    const drawBtn = document.getElementById('drawBtn');
    const resultModal = document.getElementById('resultModal');
    const resultValue = document.getElementById('resultValue');

    // 抽籤時鎖定按鈕避免重複點擊
    drawBtn.disabled = true;
    drawBtn.innerText = "⚡ 命運抉擇中...";

    // 隱藏舊的結果
    resultModal.classList.add('hidden', 'scale-95', 'opacity-0');

    // 模擬動態跑字效果（增加緊張感）
    let counter = 0;
    const interval = setInterval(() => {
        const randomTemp = options[Math.floor(Math.random() * options.length)];
        resultValue.textContent = randomTemp;
        
        // 在按鈕中心點噴發微量粒子
        const rect = drawBtn.getBoundingClientRect();
        particles.push(new Particle(rect.left + rect.width / 2, rect.top, '#22d3ee'));
    }, 80);

    // 1.5 秒後定案並引爆粒子
    setTimeout(() => {
        clearInterval(interval);
        
        // 抽出最終結果
        const finalResult = options[Math.floor(Math.random() * options.length)];
        resultValue.textContent = finalResult;

        // 觸發大爆炸特效（位置在結果框附近）
        const rect = resultModal.getBoundingClientRect();
        createExplosion(window.innerWidth / 2, rect.top + 50);

        // 顯示結果視窗並套用動畫
        resultModal.classList.remove('hidden');
        setTimeout(() => {
            resultModal.classList.remove('scale-95', 'opacity-0');
            resultModal.classList.add('scale-100', 'opacity-100');
        }, 50);

        // 解鎖按鈕
        drawBtn.disabled = false;
        drawBtn.innerText = "🔮 開始瘋狂抽籤！";
    }, 1500);
});
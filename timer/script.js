// 1. 定義題庫資料 (陣列物件結構，展現資料處理能力)
const quizData = [
    {
        question: "在 HTML5 中，哪一個標籤用來定義導覽連結的區塊？",
        options: ["<section>", "<header>", "<nav>", "<aside>"],
        correct: 2 // 對應 <nav>
    },
    {
        question: "下列哪一個 CSS 屬性最適合用來建立彈性流動的 RWD 網頁排版？",
        options: ["position: absolute", "display: flex", "float: left", "display: block"],
        correct: 1 // 對應 display: flex
    },
    {
        question: "在 JavaScript 中，若想點擊按鈕時觸發事件，應該使用哪一個方法？",
        options: ["addEventListener()", "clickMethod()", "onTrigger()", "appendEvent()"],
        correct: 0 // 對應 addEventListener()
    }
];

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval = null;

// 2. 啟動測驗
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById('quizScreen').classList.remove('hidden');
    document.getElementById('resultScreen').classList.add('hidden');
    showQuestion();
}

// 3. 渲染題目與選項
function showQuestion() {
    // 重設單題倒數時間
    timeLeft = 15;
    document.getElementById('timerText').innerText = `⏳ 剩餘時間：${timeLeft} 秒`;
    document.getElementById('timerText').className = "text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full";
    
    // 啟動倒數計時器
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timerText').innerText = `⏳ 剩餘時間：${timeLeft} 秒`;
        
        if (timeLeft <= 5) {
            // 時間快到了，把計時器變醒目的紅色閃爍感
            document.getElementById('timerText').className = "text-white font-bold bg-red-500 px-3 py-1 rounded-full animate-pulse";
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleAnswer(-1); // 時間到，視同答錯 (-1)
        }
    }, 1000);

    const currentQuiz = quizData[currentQuestionIndex];
    
    // 更新進度與題目文字
    document.getElementById('progressText').innerText = `題目：${currentQuestionIndex + 1} / ${quizData.length}`;
    const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
    document.getElementById('progressBar').style.width = `${progressPercent}%`;
    document.getElementById('questionText').innerText = currentQuiz.question;

    // 清空並重新渲染選項按鈕
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    currentQuiz.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.className = "w-full text-left px-5 py-3.5 border border-gray-200 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 font-medium transition cursor-pointer";
        
        // 綁定點擊答題事件
        button.addEventListener('click', () => {
            clearInterval(timerInterval);
            handleAnswer(index);
        });
        
        optionsContainer.appendChild(button);
    });
}

// 4. 處理答題對錯反饋
function handleAnswer(selectedIndex) {
    const currentQuiz = quizData[currentQuestionIndex];
    const buttons = document.getElementById('optionsContainer').children;

    // 鎖定所有按鈕，不讓使用者重複點
    for (let btn of buttons) {
        btn.disabled = true;
        btn.className = btn.className.replace('hover:bg-indigo-50 hover:border-indigo-300 cursor-pointer', 'cursor-not-allowed');
    }

    // 判斷對錯並著色
    if (selectedIndex === currentQuiz.correct) {
        // 答對了：按鈕變綠色
        buttons[selectedIndex].classList.add('bg-emerald-100', 'border-emerald-400', 'text-emerald-800');
        score += Math.round(100 / quizData.length); // 動態配分
    } else {
        // 答錯了或時間到：選的變紅色，並把正確答案亮起綠色
        if (selectedIndex !== -1) {
            buttons[selectedIndex].classList.add('bg-red-100', 'border-red-400', 'text-red-800');
        }
        buttons[currentQuiz.correct].classList.add('bg-emerald-100', 'border-emerald-400', 'text-emerald-800');
    }

    // 延遲 1.2 秒後進入下一題，讓使用者看清楚回饋
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1200);
}

// 5. 顯示最後結果
function showResult() {
    document.getElementById('quizScreen').classList.add('hidden');
    document.getElementById('resultScreen').classList.remove('hidden');

    // 如果全對，直接修正為 100 分防呆
    if (score > 100 || currentQuestionIndex === quizData.length && score >= 99) {
        score = 100;
    }

    document.getElementById('finalScore').innerText = score;

    // 根據分數給予動態評語
    let feedback = '';
    if (score === 100) {
        feedback = '太完美了！你完全掌握了 HTML5、CSS RWD 和 JavaScript 的核心觀念，這學期的期末專題絕對拿高分！💯';
    } else if (score >= 60) {
        feedback = '表現得很好！你已經具備前端網頁開發的基本實力，只要再把一些細節觀念補齊就更棒了。👍';
    } else {
        feedback = '別灰心！網頁開發需要多練習。可以試著重看課程範例，動手多寫幾次程式碼，你一定會進步的！💪';
    }
    document.getElementById('feedbackText').innerText = feedback;
}

// 綁定重試按鈕
document.getElementById('restartBtn').addEventListener('click', startQuiz);

// 初始化執行
startQuiz();
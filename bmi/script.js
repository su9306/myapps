document.getElementById('calculateBtn').addEventListener('click', function() {
    // 1. 取得身高體重數值
    const heightInput = document.getElementById('height').value;
    const weightInput = document.getElementById('weight').value;

    // 2. 驗證輸入（防呆機制）
    if (!heightInput || !weightInput || heightInput <= 0 || weightInput <= 0) {
        alert('請輸入正確的身高與體重數值！');
        return;
    }

    // 3. 計算 BMI (體重 / 身高公尺平方)
    const heightInMeters = heightInput / 100;
    const bmi = (weightInput / (heightInMeters * heightInMeters)).toFixed(1);

    // 4. 抓取 DOM 元素準備更新介面
    const resultCard = document.getElementById('resultCard');
    const bmiValueText = document.getElementById('bmiValue');
    const bmiStatusText = document.getElementById('bmiStatus');
    const bmiSuggestText = document.getElementById('bmiSuggest');

    // 5. 根據 BMI 級距判定狀態與動態視覺配置
    let status = '';
    let suggest = '';
    let statusClasses = []; // 用來放 Tailwind 的顏色樣式
    let cardBorderClass = '';

    if (bmi < 18.5) {
        status = '體重過輕 🦴';
        suggest = '您的體重偏輕，建議均衡攝取各類營養，並搭配適度運動來增肌唷！';
        statusClasses = ['bg-amber-100', 'text-amber-800'];
        cardBorderClass = 'border-amber-200';
    } else if (bmi >= 18.5 && bmi < 24) {
        status = '健康正常 🎉';
        suggest = '太棒了！您的體重非常標準，請繼續保持良好的飲食與作息習慣！';
        statusClasses = ['bg-emerald-100', 'text-emerald-800'];
        cardBorderClass = 'border-emerald-200';
    } else if (bmi >= 24 && bmi < 27) {
        status = '體重過重 ⚠️';
        suggest = '您的體重稍微偏重囉。建議少油少糖，並增加每週的運動量！';
        statusClasses = ['bg-orange-100', 'text-orange-800'];
        cardBorderClass = 'border-orange-200';
    } else {
        status = '肥胖警訊 🚨';
        suggest = '目前的數值已達肥胖範圍，為了您的健康著想，建議諮詢醫師或營養師調整飲食。';
        statusClasses = ['bg-red-100', 'text-red-800'];
        cardBorderClass = 'border-red-200';
    }

    // 6. 將計算結果更新到畫面上
    bmiValueText.textContent = bmi;
    bmiStatusText.textContent = status;
    bmiSuggestText.textContent = suggest;

    // 清除舊的狀態樣式，換上新的
    bmiStatusText.className = 'inline-block px-4 py-1.5 rounded-full text-sm font-bold shadow-sm ' + statusClasses.join(' ');
    resultCard.className = 'mt-8 p-6 rounded-2xl border transition-all duration-300 bg-white ' + cardBorderClass;

    // 顯示結果區卡片
    resultCard.classList.remove('hidden');
});
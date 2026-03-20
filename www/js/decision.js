// 决策功能模块
// 包含：掷骰子、石头剪刀布、掷硬币、转盘

// 当前状态
const decisionState = {
  diceResults: [],
  rpsScore: { player: 0, computer: 0 },
  coinResult: '',
  wheelOptions: ['吃饭', '看电影', '逛街', '运动', '休息'],
  wheelSpinning: false,
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
  initFeatureTabs();
  initWheel();
  initRPS();
});

// 功能标签切换
function initFeatureTabs() {
  const tabs = document.querySelectorAll('.feature-tab');
  tabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      // 移除所有激活状态
      tabs.forEach(function(t) { t.classList.remove('active'); });
      document.querySelectorAll('.feature-section').forEach(function(s) { s.classList.remove('active'); });
      
      // 激活当前标签
      tab.classList.add('active');
      const tabId = tab.dataset.tab + '-section';
      document.getElementById(tabId).classList.add('active');
    });
  });
}

// ===== 骰子功能 =====
function rollDice() {
  const diceCount = parseInt(document.getElementById('diceCount').value);
  const diceContainer = document.querySelector('.dice-container');
  const resultDiv = document.getElementById('diceResult');
  
  // 清空容器
  diceContainer.innerHTML = '';
  resultDiv.innerHTML = '<span class="animate-pulse">🎲 掷骰子中...</span>';
  
  // 创建骰子
  const diceElements = [];
  for (let i = 0; i < diceCount; i++) {
    const dice = document.createElement('div');
    dice.className = 'dice';
    dice.innerHTML = createDiceFace(1);
    diceContainer.appendChild(dice);
    diceElements.push(dice);
  }
  
  // 滚动动画
  let rolls = 0;
  const maxRolls = 10;
  const interval = setInterval(function() {
    diceElements.forEach(function(dice, index) {
      dice.classList.add('rolling');
      const randomNum = Math.floor(Math.random() * 6) + 1;
      dice.innerHTML = createDiceFace(randomNum);
      setTimeout(function() {
        dice.classList.remove('rolling');
      }, 500);
    });
    
    rolls++;
    if (rolls >= maxRolls) {
      clearInterval(interval);
      // 最终结果
      const finalResults = [];
      diceElements.forEach(function(dice) {
        const result = Math.floor(Math.random() * 6) + 1;
        dice.innerHTML = createDiceFace(result);
        finalResults.push(result);
      });
      
      const sum = finalResults.reduce(function(a, b) { return a + b; }, 0);
      resultDiv.innerHTML = `
        <div>
          <div style="font-size: 16px; margin-bottom: 8px;">🎲 点数：${finalResults.join(' + ')}</div>
          <div style="font-size: 28px; color: var(--primary);">总计：${sum}</div>
        </div>
      `;
      
      decisionState.diceResults = finalResults;
    }
  }, 200);
}

// 创建骰子面
function createDiceFace(number) {
  const dots = {
    1: ['dot-1'],
    2: ['dot-2a', 'dot-2b'],
    3: ['dot-3a', 'dot-3b', 'dot-3c'],
    4: ['dot-4a', 'dot-4b', 'dot-4c', 'dot-4d'],
    5: ['dot-5a', 'dot-5b', 'dot-5c', 'dot-5d', 'dot-5e'],
    6: ['dot-6a', 'dot-6b', 'dot-6c', 'dot-6d', 'dot-6e', 'dot-6f']
  };
  
  let html = '<div class="dice-face">';
  dots[number].forEach(function(dotClass) {
    html += `<div class="dot ${dotClass}"></div>`;
  });
  html += '</div>';
  return html;
}

// ===== 石头剪刀布 =====
// 双人模式状态
let rpsMode = 'single'; // 'single' 或 'double'
let rpsPlayer1Choice = '';
let rpsPlayer2Choice = '';
let rpsRound = 1;

function initRPS() {
  // 创建模式切换按钮
  const controlsDiv = document.querySelector('.rps-controls');
  if (!controlsDiv) return;
  
  // 添加模式切换
  const modeDiv = document.createElement('div');
  modeDiv.className = 'rps-mode';
  modeDiv.innerHTML = `
    <div class="rps-mode-toggle">
      <button class="mode-btn active" data-mode="single" onclick="setRPSMode('single')">🤖 单人</button>
      <button class="mode-btn" data-mode="double" onclick="setRPSMode('double')">👥 双人</button>
    </div>
  `;
  controlsDiv.parentNode.insertBefore(modeDiv, controlsDiv);
  
  // 添加结果区域
  const resultDiv = document.getElementById('rpsResult');
  if (resultDiv && !resultDiv.querySelector('.rps-score')) {
    resultDiv.innerHTML = `
      <div class="rps-score">
        <div style="font-size: 16px; margin-bottom: 12px;">
          <span>👤 玩家 1：<strong id="p1Score">0</strong></span>
          <span style="margin: 0 20px;">|</span>
          <span>👤 玩家 2：<strong id="p2Score">0</strong></span>
        </div>
        <div style="font-size: 14px; color: var(--text-secondary);">
          第 <strong id="rpsRound">1</strong> 局
        </div>
      </div>
      <div id="rpsMessage" style="margin-top: 16px; font-size: 20px; font-weight: 700;"></div>
    `;
  }
}

// 设置模式
function setRPSMode(mode) {
  rpsMode = mode;
  rpsRound = 1;
  decisionState.rpsScore = { player: 0, computer: 0, player1: 0, player2: 0 };
  
  // 更新按钮状态
  document.querySelectorAll('.mode-btn').forEach(function(btn) {
    btn.classList.remove('active');
    if (btn.dataset.mode === mode) {
      btn.classList.add('active');
    }
  });
  
  // 重置显示
  document.getElementById('playerHand').textContent = '✊';
  document.getElementById('computerHand').textContent = '✊';
  document.getElementById('rpsMessage').textContent = '';
  updateRPSScore();
  
  // 显示提示
  showMessage(rpsMode === 'single' ? '选择你的出拳！' : '玩家 1 准备！');
}

// 更新比分
function updateRPSScore() {
  const p1ScoreEl = document.getElementById('p1Score');
  const p2ScoreEl = document.getElementById('p2Score');
  const roundEl = document.getElementById('rpsRound');
  
  if (p1ScoreEl) p1ScoreEl.textContent = rpsMode === 'single' ? decisionState.rpsScore.player : decisionState.rpsScore.player1;
  if (p2ScoreEl) p2ScoreEl.textContent = rpsMode === 'single' ? decisionState.rpsScore.computer : decisionState.rpsScore.player2;
  if (roundEl) roundEl.textContent = rpsRound;
}

// 显示消息
function showMessage(msg) {
  const msgEl = document.getElementById('rpsMessage');
  if (msgEl) msgEl.textContent = msg;
}

// 玩家出拳
function playRPS(playerChoice) {
  if (rpsMode === 'single') {
    playRPSSingle(playerChoice);
  } else {
    playRPSDouble(playerChoice);
  }
}

// 单人模式
function playRPSSingle(playerChoice) {
  const choices = ['rock', 'scissors', 'paper'];
  const symbols = { rock: '✊', scissors: '✌️', paper: '🖐️' };
  const names = { rock: '石头', scissors: '剪刀', paper: '布' };
  
  const playerHand = document.getElementById('playerHand');
  const computerHand = document.getElementById('computerHand');
  
  // 动画
  playerHand.classList.add('animate');
  computerHand.classList.add('animate');
  
  setTimeout(function() {
    playerHand.classList.remove('animate');
    computerHand.classList.remove('animate');
    
    // 电脑随机选择
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    
    // 显示结果
    playerHand.textContent = symbols[playerChoice];
    computerHand.textContent = symbols[computerChoice];
    
    // 判断胜负
    let result = '';
    
    if (playerChoice === computerChoice) {
      result = '🤝 平局！';
    } else if (
      (playerChoice === 'rock' && computerChoice === 'scissors') ||
      (playerChoice === 'scissors' && computerChoice === 'paper') ||
      (playerChoice === 'paper' && computerChoice === 'rock')
    ) {
      result = '🎉 你赢了！';
      decisionState.rpsScore.player++;
    } else {
      result = '😅 电脑赢了！';
      decisionState.rpsScore.computer++;
    }
    
    rpsRound++;
    updateRPSScore();
    
    showMessage(`${result} 你：${names[playerChoice]} vs 电脑：${names[computerChoice]}`);
  }, 500);
}

// 双人模式
function playRPSDouble(playerChoice) {
  const symbols = { rock: '✊', scissors: '✌️', paper: '🖐️' };
  const names = { rock: '石头', scissors: '剪刀', paper: '布' };
  
  if (!rpsPlayer1Choice) {
    // 玩家 1 出拳
    rpsPlayer1Choice = playerChoice;
    showMessage('玩家 1 已出拳，玩家 2 准备！');
    
    // 隐藏玩家 1 的手
    document.getElementById('playerHand').textContent = '❓';
    
    // 3 秒后切换到玩家 2
    setTimeout(function() {
      showMessage('玩家 2 请出拳！');
    }, 1000);
    
  } else if (!rpsPlayer2Choice) {
    // 玩家 2 出拳
    rpsPlayer2Choice = playerChoice;
    
    // 显示结果
    const player1Hand = document.getElementById('playerHand');
    const player2Hand = document.getElementById('computerHand');
    
    player1Hand.classList.add('animate');
    player2Hand.classList.add('animate');
    
    setTimeout(function() {
      player1Hand.classList.remove('animate');
      player2Hand.classList.remove('animate');
      
      player1Hand.textContent = symbols[rpsPlayer1Choice];
      player2Hand.textContent = symbols[rpsPlayer2Choice];
      
      // 判断胜负
      let result = '';
      
      if (rpsPlayer1Choice === rpsPlayer2Choice) {
        result = '🤝 平局！';
      } else if (
        (rpsPlayer1Choice === 'rock' && rpsPlayer2Choice === 'scissors') ||
        (rpsPlayer1Choice === 'scissors' && rpsPlayer2Choice === 'paper') ||
        (rpsPlayer1Choice === 'paper' && rpsPlayer2Choice === 'rock')
      ) {
        result = '🎉 玩家 1 赢了！';
        decisionState.rpsScore.player1++;
      } else {
        result = '🎉 玩家 2 赢了！';
        decisionState.rpsScore.player2++;
      }
      
      rpsRound++;
      updateRPSScore();
      
      showMessage(`${result} 玩家 1：${names[rpsPlayer1Choice]} vs 玩家 2：${names[rpsPlayer2Choice]}`);
      
      // 重置
      setTimeout(function() {
        rpsPlayer1Choice = '';
        rpsPlayer2Choice = '';
        player1Hand.textContent = '✊';
        player2Hand.textContent = '✊';
        showMessage('玩家 1 准备！');
      }, 3000);
      
    }, 500);
  }
}

// ===== 掷硬币 =====
function flipCoin() {
  const coin = document.getElementById('coin');
  const resultDiv = document.getElementById('coinResult');
  
  resultDiv.innerHTML = '<span class="animate-pulse">🪙 掷硬币中...</span>';
  
  // 随机结果（0=正面，1=反面）
  const result = Math.random() < 0.5 ? 'front' : 'back';
  const resultText = result === 'front' ? '正' : '反';
  
  // 添加翻转动画
  coin.classList.add('flipping');
  
  setTimeout(function() {
    coin.classList.remove('flipping');
    // 设置最终面
    if (result === 'back') {
      coin.style.transform = 'rotateY(180deg)';
    } else {
      coin.style.transform = 'rotateY(0deg)';
    }
    
    resultDiv.innerHTML = `
      <div style="text-align: center;">
        <div style="font-size: 48px; margin-bottom: 8px;">${resultText === '正' ? '☀️' : '🌙'}</div>
        <div style="font-size: 28px; color: var(--primary);">${resultText}面</div>
      </div>
    `;
    
    decisionState.coinResult = resultText;
  }, 3000);
}

// ===== 转盘功能 =====
let wheelChart = null;

function initWheel() {
  updateWheel();
}

function updateWheel() {
  const textarea = document.getElementById('wheelOptions');
  const options = textarea.value.split('\n').filter(function(o) { return o.trim(); });
  
  if (options.length < 2) {
    alert('请至少输入 2 个选项！');
    return;
  }
  
  decisionState.wheelOptions = options;
  
  // 创建颜色数组
  const colors = [
    '#6366f1', '#ec4899', '#06b6d4', '#10b981', '#f59e0b',
    '#ef4444', '#8b5cf6', '#3b82f6', '#14b8a6', '#f97316'
  ];
  
  const canvas = document.getElementById('wheelCanvas');
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 10;
  
  // 清空画布
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // 绘制转盘
  const sliceAngle = (2 * Math.PI) / options.length;
  
  options.forEach(function(option, index) {
    const startAngle = index * sliceAngle;
    const endAngle = startAngle + sliceAngle;
    
    // 绘制扇形
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.arc(centerX, centerY, radius, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = colors[index % colors.length];
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // 绘制文字
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(startAngle + sliceAngle / 2);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px Arial';
    ctx.fillText(option, radius - 20, 5);
    ctx.restore();
  });
  
  // 绘制中心圆
  ctx.beginPath();
  ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
  ctx.fillStyle = '#fff';
  ctx.fill();
  ctx.strokeStyle = '#6366f1';
  ctx.lineWidth = 3;
  ctx.stroke();
}

function spinWheel() {
  if (decisionState.wheelSpinning) return;
  
  const resultDiv = document.getElementById('wheelResult');
  resultDiv.innerHTML = '<span class="animate-pulse">🎡 旋转中...</span>';
  
  decisionState.wheelSpinning = true;
  
  const canvas = document.getElementById('wheelCanvas');
  const ctx = canvas.getContext('2d');
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(centerX, centerY) - 10;
  
  let rotation = 0;
  const rotations = 5 + Math.random() * 5; // 5-10 圈
  const targetRotation = rotations * 2 * Math.PI;
  const duration = 3000;
  const startTime = Date.now();
  
  function animate() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // 缓动函数
    const easeOut = 1 - Math.pow(1 - progress, 3);
    rotation = targetRotation * easeOut;
    
    // 重绘转盘（旋转）
    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(rotation);
    ctx.translate(-centerX, -centerY);
    
    // 清空并重绘
    ctx.clearRect(-centerX, -centerY, canvas.width, canvas.height);
    
    const sliceAngle = (2 * Math.PI) / decisionState.wheelOptions.length;
    const colors = [
      '#6366f1', '#ec4899', '#06b6d4', '#10b981', '#f59e0b',
      '#ef4444', '#8b5cf6', '#3b82f6', '#14b8a6', '#f97316'
    ];
    
    decisionState.wheelOptions.forEach(function(option, index) {
      const startAngle = index * sliceAngle;
      const endAngle = startAngle + sliceAngle;
      
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();
      ctx.fillStyle = colors[index % colors.length];
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(startAngle + sliceAngle / 2);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Arial';
      ctx.fillText(option, radius - 20, 5);
      ctx.restore();
    });
    
    ctx.restore();
    
    // 绘制中心圆
    ctx.beginPath();
    ctx.arc(centerX, centerY, 20, 0, 2 * Math.PI);
    ctx.fillStyle = '#fff';
    ctx.fill();
    ctx.strokeStyle = '#6366f1';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      decisionState.wheelSpinning = false;
      
      // 计算结果
      const normalizedRotation = rotation % (2 * Math.PI);
      const pointerAngle = (3 * Math.PI / 2) - normalizedRotation;
      const adjustedAngle = pointerAngle < 0 ? pointerAngle + 2 * Math.PI : pointerAngle;
      const selectedIndex = Math.floor(adjustedAngle / sliceAngle) % decisionState.wheelOptions.length;
      
      const result = decisionState.wheelOptions[selectedIndex];
      
      resultDiv.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 48px; margin-bottom: 8px;">🎡</div>
          <div style="font-size: 28px; color: var(--primary); font-weight: 700;">${result}</div>
        </div>
      `;
    }
  }
  
  animate();
}

// 导出函数
window.rollDice = rollDice;
window.playRPS = playRPS;
window.flipCoin = flipCoin;
window.spinWheel = spinWheel;
window.updateWheel = updateWheel;

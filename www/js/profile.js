// 初始化
document.addEventListener('DOMContentLoaded', function() {
  loadStats();
  loadVisitedProvinces();
});

// 加载统计数据
function loadStats() {
  const records = getRecords();
  
  // 去过的城市数
  const uniqueCities = new Set(records.map(function(r) { return r.destination; }));
  document.getElementById('statCities').textContent = uniqueCities.length;
  
  // 旅行记录数
  document.getElementById('statRecords').textContent = records.length;
  
  // 总旅行天数
  const totalDays = records.reduce(function(sum, r) { return sum + (r.days || 1); }, 0);
  document.getElementById('statDays').textContent = totalDays;
}

// 加载访问过的省份
function loadVisitedProvinces() {
  const records = getRecords();
  const provinces = {};
  
  records.forEach(function(record) {
    const city = CITIES_DATABASE[record.destination];
    if (city) {
      if (!provinces[city.province]) {
        provinces[city.province] = 0;
      }
      provinces[city.province]++;
    }
  });
  
  const visitedGrid = document.getElementById('visitedProvinces');
  const provinceCount = document.getElementById('provinceCount');
  
  if (Object.keys(provinces).length === 0) {
    visitedGrid.innerHTML = '<p class="empty-hint">暂无访问记录</p>';
    provinceCount.textContent = '0';
    return;
  }
  
  provinceCount.textContent = Object.keys(provinces).length;
  
  visitedGrid.innerHTML = Object.entries(provinces)
    .sort(function(a, b) { return b[1] - a[1]; })
    .map(function(entry) {
      return `
        <div class="province-tag">
          <span class="province-name">${entry[0]}</span>
          <span class="province-count">${entry[1]}次</span>
        </div>
      `;
    }).join('');
}

// 获取记录
function getRecords() {
  try {
    const data = localStorage.getItem('travel_records');
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
}

// 导出数据
function exportData() {
  try {
    const records = getRecords();
    const exportData = {
      version: '2.0.0',
      exportDate: new Date().toISOString(),
      records: records,
      totalRecords: records.length,
    };
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `travel-records-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ 数据导出成功！');
  } catch (error) {
    alert('❌ 导出失败：' + error.message);
  }
}

// 导入数据
function importData() {
  document.getElementById('importFile').click();
}

// 处理导入
function handleImport(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      
      if (!data.records || !Array.isArray(data.records)) {
        throw new Error('文件格式不正确');
      }
      
      const records = getRecords();
      const existingIds = new Set(records.map(function(r) { return r.id; }));
      
      let importedCount = 0;
      data.records.forEach(function(record) {
        if (!existingIds.has(record.id)) {
          records.push(record);
          importedCount++;
        }
      });
      
      localStorage.setItem('travel_records', JSON.stringify(records));
      
      alert(`✅ 成功导入 ${importedCount} 条记录！`);
      loadStats();
      loadVisitedProvinces();
    } catch (error) {
      alert('❌ 导入失败：' + error.message);
    }
  };
  
  reader.readAsText(file);
  event.target.value = '';
}

// 清除缓存
function clearCache() {
  if (!confirm('确定要清除缓存吗？\n\n这将清除所有本地缓存数据，但不会影响旅行记录。')) {
    return;
  }
  
  // 清除其他缓存，保留 travel_records
  const travelRecords = localStorage.getItem('travel_records');
  localStorage.clear();
  if (travelRecords) {
    localStorage.setItem('travel_records', travelRecords);
  }
  
  alert('✅ 缓存已清除！');
}

// 显示二维码
function showQRCode() {
  const modal = document.getElementById('qrModal');
  if (modal) modal.classList.add('show');
  
  // 获取当前 URL
  const protocol = window.location.protocol;
  const host = window.location.hostname;
  const port = window.location.port || '80';
  
  let url = `${protocol}//${host}`;
  if (port && port !== '80' && port !== '443') {
    url += `:${port}`;
  }
  
  document.getElementById('qrUrl').textContent = url;
  
  // 生成二维码
  const canvas = document.getElementById('qrcode');
  if (canvas) {
    canvas.innerHTML = '';
    QRCode.toCanvas(canvas, url, {
      width: 200,
      margin: 2,
      color: {
        dark: '#6366f1',
        light: '#ffffff'
      }
    }, function(error) {
      if (error) {
        console.error('生成二维码失败:', error);
        canvas.innerHTML = '<p>二维码生成失败</p>';
      }
    });
  }
}

// 关闭二维码弹窗
function closeQRModal() {
  const modal = document.getElementById('qrModal');
  if (modal) modal.classList.remove('show');
}

// 分享应用
function shareApp() {
  const url = window.location.href;
  const title = '旅行抽抽乐 - 智能目的地抽取';
  const text = '发现一个超好用的旅行目的地抽取应用，帮你解决"去哪玩"的烦恼！';
  
  if (navigator.share) {
    navigator.share({
      title: title,
      text: text,
      url: url
    }).catch(function(error) {
      console.log('分享取消');
    });
  } else {
    // 复制到剪贴板
    navigator.clipboard.writeText(url).then(function() {
      alert('✅ 链接已复制到剪贴板！\n\n' + url);
    }, function() {
      alert('链接：' + url);
    });
  }
}

// 清除所有数据
function clearAllData() {
  if (!confirm('⚠️ 确定要清除所有数据吗？\n\n此操作不可恢复，所有旅行记录将被删除！')) {
    return;
  }
  
  if (!confirm('请再次确认：是否确定要删除所有旅行记录？')) {
    return;
  }
  
  localStorage.removeItem('travel_records');
  alert('✅ 所有数据已清除');
  loadStats();
  loadVisitedProvinces();
}

// 全局函数
window.exportData = exportData;
window.importData = importData;
window.handleImport = handleImport;
window.clearCache = clearCache;
window.showQRCode = showQRCode;
window.closeQRModal = closeQRModal;
window.shareApp = shareApp;
window.clearAllData = clearAllData;

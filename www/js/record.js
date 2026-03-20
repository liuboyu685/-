// 地图实例
let map = null;
let markers = [];
let currentMapMode = 'china';
let currentRating = 5;
let currentDetailRecord = null;

// 初始化 - 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', function() {
  console.log('页面加载完成，开始初始化...');
  
  // 延迟初始化确保地图容器已渲染
  setTimeout(function() {
    initMap();
    loadRecords();
    setupAutocomplete();
    loadProvinceFilter();
    console.log('初始化完成');
  }, 100);
});

// 初始化地图
function initMap() {
  console.log('开始初始化地图...');
  
  // 检查地图容器
  const mapContainer = document.getElementById('map');
  if (!mapContainer) {
    console.error('地图容器未找到');
    return;
  }
  
  console.log('地图容器:', mapContainer);
  
  // 如果地图已存在，先销毁
  if (map) {
    map.remove();
  }
  
  // 创建地图（中国中心）
  try {
    map = L.map('map', {
      center: [35.8617, 104.1954],
      zoom: 4,
      zoomControl: false,
      attributionControl: true,
    });
    
    console.log('地图创建成功');
    
    // 添加缩放控件到右下角
    L.control.zoom({
      position: 'bottomright'
    }).addTo(map);
    
    // 添加地图图层（使用 OpenStreetMap）
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      subdomains: ['a', 'b', 'c'],
      maxZoom: 19,
    }).addTo(map);
    
    // 地图加载完成后
    map.whenReady(function() {
      console.log('地图加载完成');
    });
    
    // 地图模式切换
    document.querySelectorAll('.mode-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        document.querySelectorAll('.mode-btn').forEach(function(b) {
          b.classList.remove('active');
        });
        e.target.classList.add('active');
        currentMapMode = e.target.dataset.mode;
        updateMapView();
      });
    });
    
  } catch (error) {
    console.error('地图初始化失败:', error);
  }
}

// 更新地图视图
function updateMapView() {
  if (!map) return;
  
  if (currentMapMode === 'china') {
    map.setView([35.8617, 104.1954], 4);
  } else {
    map.setView([20, 105], 3);
  }
}

// 添加标记到地图
function addMarker(record) {
  if (!map) return;
  
  const city = CITIES_DATABASE[record.destination];
  if (!city) {
    console.log('未找到城市数据:', record.destination);
    return;
  }
  
  console.log('添加标记:', record.destination, city.latitude, city.longitude);
  
  // 创建自定义图标
  const customIcon = L.divIcon({
    className: 'custom-marker-container',
    html: '<div style="background: linear-gradient(135deg, #4A90D9, #6BA3E8); border: 3px solid #fff; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); width: 30px; height: 30px; box-shadow: 0 4px 10px rgba(0,0,0,0.3);"></div>',
    iconSize: [30, 30],
    iconAnchor: [15, 30],
    popupAnchor: [0, -30],
  });
  
  // 添加标记
  const marker = L.marker([city.latitude, city.longitude], { icon: customIcon }).addTo(map);
  
  // 添加弹窗
  const popupContent = `
    <div style="padding: 8px;">
      <div style="font-size: 16px; font-weight: bold; margin-bottom: 8px;">📍 ${record.destination}</div>
      <div style="font-size: 13px; color: #666;">
        <strong>📅 时间：</strong>${formatDate(record.startDate)} - ${formatDate(record.endDate)}<br>
        <strong>⏱️ 天数：</strong>${record.days}天<br>
        ${record.rating ? `<strong>⭐ 评分：</strong>${'⭐'.repeat(record.rating)}` : ''}
      </div>
    </div>
  `;
  
  marker.bindPopup(popupContent);
  markers.push(marker);
}

// 清除所有标记
function clearMarkers() {
  if (!map) return;
  
  markers.forEach(function(marker) {
    map.removeLayer(marker);
  });
  markers = [];
}

// 加载记录
function loadRecords() {
  const records = getRecords();
  const recordsList = document.getElementById('recordsList');
  const emptyState = document.getElementById('emptyState');
  const cityCount = document.getElementById('cityCount');
  const recordCount = document.getElementById('recordCount');
  
  // 更新统计
  const uniqueCities = new Set(records.map(function(r) { return r.destination; }));
  cityCount.textContent = uniqueCities.length;
  recordCount.textContent = records.length;
  
  // 清除旧标记
  clearMarkers();
  
  // 在地图上添加新标记
  records.forEach(function(record) {
    addMarker(record);
  });
  
  // 适配地图视图
  if (records.length > 0 && markers.length > 0) {
    setTimeout(function() {
      fitMapToMarkers();
    }, 500);
  }
  
  if (records.length === 0) {
    if (recordsList) recordsList.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
  } else {
    if (recordsList) recordsList.style.display = 'flex';
    if (emptyState) emptyState.style.display = 'none';
    
    // 按时间倒序排列
    records.sort(function(a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
    
    recordsList.innerHTML = records.map(function(record) {
      const city = CITIES_DATABASE[record.destination];
      return `
        <div class="record-item" onclick="showDetail('${record.id}')">
          <div class="record-left">
            <div class="record-icon">📍</div>
            <div class="record-info">
              <div class="record-destination">${record.destination}</div>
              <div class="record-date">${formatDate(record.startDate)} - ${formatDate(record.endDate)}</div>
              <div class="record-tags">
                <span class="record-tag highlight">${record.days}天</span>
                ${record.rating ? `<span class="record-tag">${'⭐'.repeat(record.rating)}</span>` : ''}
                <span class="record-tag">${city ? city.province : ''}</span>
              </div>
            </div>
          </div>
          <button class="delete-btn" onclick="event.stopPropagation(); deleteRecord('${record.id}')">🗑️</button>
        </div>
      `;
    }).join('');
  }
}

// 适配地图视图到所有标记
function fitMapToMarkers() {
  if (!map || markers.length === 0) return;
  
  try {
    const group = L.featureGroup(markers);
    map.fitBounds(group.getBounds(), {
      padding: [50, 50],
      maxZoom: currentMapMode === 'china' ? 6 : 5,
    });
  } catch (error) {
    console.error('适配地图视图失败:', error);
  }
}

// 设置自动完成
function setupAutocomplete() {
  const input = document.getElementById('newDestination');
  const autocomplete = document.getElementById('destinationAutocomplete');
  if (!input || !autocomplete) return;
  
  const cities = Object.keys(CITIES_DATABASE);
  
  input.addEventListener('input', function() {
    const value = this.value.toLowerCase();
    if (!value) {
      autocomplete.style.display = 'none';
      return;
    }
    
    const matches = cities.filter(function(city) {
      return city.toLowerCase().includes(value) ||
        CITIES_DATABASE[city].province.toLowerCase().includes(value);
    }).slice(0, 5);
    
    if (matches.length > 0) {
      autocomplete.innerHTML = matches.map(function(city) {
        return `<div class="autocomplete-item" data-city="${city}">${city}（${CITIES_DATABASE[city].province}）</div>`;
      }).join('');
      autocomplete.style.display = 'block';
      
      autocomplete.querySelectorAll('.autocomplete-item').forEach(function(item) {
        item.addEventListener('click', function() {
          input.value = this.dataset.city;
          autocomplete.style.display = 'none';
        });
      });
    } else {
      autocomplete.style.display = 'none';
    }
  });
  
  input.addEventListener('blur', function() {
    setTimeout(function() {
      autocomplete.style.display = 'none';
    }, 200);
  });
}

// 加载省份筛选
function loadProvinceFilter() {
  const filter = document.getElementById('filterProvince');
  if (!filter) return;
  
  const provinces = [...new Set(Object.values(CITIES_DATABASE).map(function(c) { return c.province; }))].sort();
  
  provinces.forEach(function(province) {
    const option = document.createElement('option');
    option.value = province;
    option.textContent = province;
    filter.appendChild(option);
  });
}

// 筛选记录
function filterRecords() {
  const province = document.getElementById('filterProvince').value;
  const sortBy = document.getElementById('sortBy').value;
  const records = getRecords();
  
  let filtered = records;
  
  // 省份筛选
  if (province) {
    filtered = records.filter(function(r) {
      const city = CITIES_DATABASE[r.destination];
      return city && city.province === province;
    });
  }
  
  // 排序
  if (sortBy === 'newest') {
    filtered.sort(function(a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
  } else if (sortBy === 'oldest') {
    filtered.sort(function(a, b) { return new Date(a.createdAt) - new Date(b.createdAt); });
  } else if (sortBy === 'days') {
    filtered.sort(function(a, b) { return b.days - a.days; });
  }
  
  // 更新显示
  const recordsList = document.getElementById('recordsList');
  const emptyState = document.getElementById('emptyState');
  
  if (filtered.length === 0) {
    if (recordsList) recordsList.style.display = 'none';
    if (emptyState) emptyState.style.display = 'block';
  } else {
    if (recordsList) recordsList.style.display = 'flex';
    if (emptyState) emptyState.style.display = 'none';
    
    recordsList.innerHTML = filtered.map(function(record) {
      const city = CITIES_DATABASE[record.destination];
      return `
        <div class="record-item" onclick="showDetail('${record.id}')">
          <div class="record-left">
            <div class="record-icon">📍</div>
            <div class="record-info">
              <div class="record-destination">${record.destination}</div>
              <div class="record-date">${formatDate(record.startDate)} - ${formatDate(record.endDate)}</div>
              <div class="record-tags">
                <span class="record-tag highlight">${record.days}天</span>
                ${record.rating ? `<span class="record-tag">${'⭐'.repeat(record.rating)}</span>` : ''}
                <span class="record-tag">${city ? city.province : ''}</span>
              </div>
            </div>
          </div>
          <button class="delete-btn" onclick="event.stopPropagation(); deleteRecord('${record.id}')">🗑️</button>
        </div>
      `;
    }).join('');
  }
}

// 显示添加弹窗
function showAddModal() {
  const modal = document.getElementById('addModal');
  if (modal) modal.classList.add('show');
  currentRating = 5;
  updateRatingStars();
}

// 关闭添加弹窗
function closeAddModal() {
  const modal = document.getElementById('addModal');
  if (modal) modal.classList.remove('show');
  document.getElementById('newDestination').value = '';
  document.getElementById('newStartDate').value = '';
  document.getElementById('newEndDate').value = '';
  document.getElementById('newNotes').value = '';
}

// 设置评分
function setRating(rating) {
  currentRating = rating;
  updateRatingStars();
}

// 更新评分星星显示
function updateRatingStars() {
  const stars = document.querySelectorAll('#ratingStars span');
  stars.forEach(function(star, index) {
    if (index < currentRating) {
      star.classList.add('active');
      star.classList.remove('inactive');
    } else {
      star.classList.remove('active');
      star.classList.add('inactive');
    }
  });
}

// 保存记录
function saveRecord() {
  const destination = document.getElementById('newDestination').value.trim();
  const startDate = document.getElementById('newStartDate').value;
  const endDate = document.getElementById('newEndDate').value || startDate;
  const notes = document.getElementById('newNotes').value.trim();
  
  if (!destination || !startDate) {
    alert('请填写目的地和出发日期');
    return;
  }
  
  if (!CITIES_DATABASE[destination]) {
    alert('请输入正确的城市名');
    return;
  }
  
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) || 1;
  
  const record = {
    id: Date.now().toString(),
    destination: destination,
    startDate: start.toISOString(),
    endDate: end.toISOString(),
    days: days > 0 ? days : 1,
    holidayType: 'custom',
    attractions: [],
    notes: notes,
    rating: currentRating,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  const records = getRecords();
  records.push(record);
  localStorage.setItem('travel_records', JSON.stringify(records));
  
  closeAddModal();
  loadRecords();
  alert('旅行记录已添加！');
}

// 显示详情
function showDetail(recordId) {
  const records = getRecords();
  const record = records.find(function(r) { return r.id === recordId; });
  
  if (!record) return;
  
  currentDetailRecord = record;
  const city = CITIES_DATABASE[record.destination];
  
  document.getElementById('detailTitle').textContent = record.destination;
  document.getElementById('detailContent').innerHTML = `
    ${city ? `
      <div class="detail-section">
        <h3>📍 基本信息</h3>
        <p><strong>省份：</strong>${city.province}<br>
        <strong>坐标：</strong>${city.latitude.toFixed(2)}°N, ${city.longitude.toFixed(2)}°E</p>
      </div>
    ` : ''}
    
    <div class="detail-section">
      <h3>📅 旅行时间</h3>
      <p>${formatDate(record.startDate)} - ${formatDate(record.endDate)}<br>
      <strong>共 ${record.days} 天</strong></p>
    </div>
    
    ${record.notes ? `
      <div class="detail-section">
        <h3>📝 旅行笔记</h3>
        <p>${record.notes}</p>
      </div>
    ` : ''}
    
    ${record.rating ? `
      <div class="detail-section">
        <h3>⭐ 评分</h3>
        <p>${'⭐'.repeat(record.rating)}</p>
      </div>
    ` : ''}
    
    ${city ? `
      <div class="detail-section">
        <h3>🏛️ 推荐景点</h3>
        <p>${city.attractions.slice(0, 5).join('、')}</p>
      </div>
      
      <div class="detail-section">
        <h3>🍜 当地美食</h3>
        <p>${city.food}</p>
      </div>
    ` : ''}
  `;
  
  const modal = document.getElementById('detailModal');
  if (modal) modal.classList.add('show');
}

// 关闭详情弹窗
function closeDetailModal() {
  const modal = document.getElementById('detailModal');
  if (modal) modal.classList.remove('show');
  currentDetailRecord = null;
}

// 删除记录
function deleteRecord(recordId) {
  if (!confirm('确定要删除这条记录吗？')) return;
  
  const records = getRecords();
  const filtered = records.filter(function(r) { return r.id !== recordId; });
  localStorage.setItem('travel_records', JSON.stringify(filtered));
  
  loadRecords();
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

// 格式化日期
function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
}

// 全局函数
window.showAddModal = showAddModal;
window.closeAddModal = closeAddModal;
window.setRating = setRating;
window.saveRecord = saveRecord;
window.showDetail = showDetail;
window.closeDetailModal = closeDetailModal;
window.deleteRecord = deleteRecord;
window.filterRecords = filterRecords;

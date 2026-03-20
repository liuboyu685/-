// 应用状态
const state = {
  currentLocation: '',
  holidayType: 'weekend',
  travelDays: 2,
  isMultiPlayer: false,
  friendLocations: [],
  preferredRegions: [],
  isDrawing: false,
  result: null,
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
  initRegionSelector();
  bindEvents();
  setupAutocomplete();
});

// 初始化分级选择器
function initRegionSelector() {
  const regionSelect = document.getElementById('regionSelect');
  if (!regionSelect) return;
  
  // 填充大区选项
  const regions = getRegions();
  regions.forEach(function(region) {
    const option = document.createElement('option');
    option.value = region;
    option.textContent = region;
    regionSelect.appendChild(option);
  });
}

// 大区改变
function onRegionChange() {
  const regionSelect = document.getElementById('regionSelect');
  const provinceSelect = document.getElementById('provinceSelect');
  const citySelect = document.getElementById('citySelect');
  const districtSelect = document.getElementById('districtSelect');
  
  const region = regionSelect.value;
  
  // 重置下级选择
  provinceSelect.innerHTML = '<option value="">选择省份</option>';
  citySelect.innerHTML = '<option value="">选择城市</option>';
  districtSelect.innerHTML = '<option value="">选择区县</option>';
  provinceSelect.disabled = true;
  citySelect.disabled = true;
  districtSelect.disabled = true;
  
  if (!region) return;
  
  // 填充省份选项
  const provinces = getProvinces(region);
  provinces.forEach(function(province) {
    const option = document.createElement('option');
    option.value = province;
    option.textContent = province;
    provinceSelect.appendChild(option);
  });
  
  provinceSelect.disabled = false;
}

// 省份改变
function onProvinceChange() {
  const provinceSelect = document.getElementById('provinceSelect');
  const citySelect = document.getElementById('citySelect');
  const districtSelect = document.getElementById('districtSelect');
  
  const province = provinceSelect.value;
  
  // 重置下级选择
  citySelect.innerHTML = '<option value="">选择城市</option>';
  districtSelect.innerHTML = '<option value="">选择区县</option>';
  citySelect.disabled = true;
  districtSelect.disabled = true;
  
  if (!province) return;
  
  // 填充城市选项
  const cities = getCities(province);
  cities.forEach(function(city) {
    const option = document.createElement('option');
    option.value = city;
    option.textContent = city;
    citySelect.appendChild(option);
  });
  
  citySelect.disabled = false;
}

// 城市改变
function onCityChange() {
  const provinceSelect = document.getElementById('provinceSelect');
  const citySelect = document.getElementById('citySelect');
  const districtSelect = document.getElementById('districtSelect');
  
  const province = provinceSelect.value;
  const city = citySelect.value;
  
  // 重置区县选择
  districtSelect.innerHTML = '<option value="">选择区县</option>';
  districtSelect.disabled = true;
  
  if (!city) return;
  
  // 填充区县选项
  const districts = getDistricts(province, city);
  districts.forEach(function(district) {
    const option = document.createElement('option');
    option.value = district;
    option.textContent = district;
    districtSelect.appendChild(option);
  });
  
  districtSelect.disabled = false;
}

// 区县改变
function onDistrictChange() {
  // 可以在此处理区县选择后的逻辑
}

// 选择位置
function selectLocation(city) {
  document.getElementById('manualInput').value = city;
  state.currentLocation = city;
  
  // 高亮选中的标签
  document.querySelectorAll('.location-tag').forEach(function(tag) {
    tag.classList.remove('selected');
  });
  event.target.classList.add('selected');
}

// 绑定事件
function bindEvents() {
  // 假期类型选择
  const holidayOptions = document.querySelectorAll('.holiday-option');
  holidayOptions.forEach(function(option) {
    option.addEventListener('click', function() {
      selectHolidayType(option);
    });
  });

  // 多人模式开关
  const multiPlayerToggle = document.getElementById('multiPlayerToggle');
  if (multiPlayerToggle) {
    multiPlayerToggle.addEventListener('change', function(e) {
      state.isMultiPlayer = e.target.checked;
      const friendContainer = document.getElementById('friendLocationsContainer');
      if (friendContainer) {
        friendContainer.style.display = state.isMultiPlayer ? 'block' : 'none';
      }
    });
  }

  // 添加好友位置
  const friendLocationInput = document.getElementById('friendLocationInput');
  if (friendLocationInput) {
    friendLocationInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter' && e.target.value.trim()) {
        addFriendLocation(e.target.value.trim());
        e.target.value = '';
      }
    });
  }

  // 意向地区选择
  const regionGrid = document.getElementById('regionGrid');
  if (regionGrid) {
    regionGrid.addEventListener('click', function(e) {
      if (e.target.classList.contains('region-chip')) {
        toggleRegion(e.target.dataset.region);
      }
    });
  }

  // 抽取按钮
  const drawButton = document.getElementById('drawButton');
  if (drawButton) {
    drawButton.addEventListener('click', handleDraw);
  }

  // 重新抽取
  const redrawButton = document.getElementById('redrawButton');
  if (redrawButton) {
    redrawButton.addEventListener('click', handleRedraw);
  }

  // 确认按钮
  const confirmButton = document.getElementById('confirmButton');
  if (confirmButton) {
    confirmButton.addEventListener('click', handleConfirm);
  }
}

// 选择假期类型
function selectHolidayType(option) {
  document.querySelectorAll('.holiday-option').forEach(function(opt) {
    opt.classList.remove('selected');
  });
  option.classList.add('selected');
  
  state.holidayType = option.dataset.type;
  state.travelDays = parseInt(option.dataset.days);
  
  // 显示/隐藏意向地区选择
  const preferredRegionsCard = document.getElementById('preferredRegionsCard');
  if (preferredRegionsCard) {
    preferredRegionsCard.style.display = (state.holidayType === 'short' || state.holidayType === 'long') ? 'block' : 'none';
  }
}

// 添加好友位置
function addFriendLocation(location) {
  if (state.friendLocations.length >= 5) {
    alert('最多加 5 个好友位置');
    return;
  }
  
  state.friendLocations.push(location);
  renderFriendTags();
}

// 删除好友位置
function removeFriendLocation(index) {
  state.friendLocations.splice(index, 1);
  renderFriendTags();
}

// 渲染好友标签
function renderFriendTags() {
  const friendTags = document.getElementById('friendTags');
  if (!friendTags) return;
  
  friendTags.innerHTML = state.friendLocations.map(function(loc, index) {
    return '<span class="friend-tag">' + loc + '<span class="remove" onclick="removeFriendLocation(' + index + ')">×</span></span>';
  }).join('');
}

// 切换意向地区
function toggleRegion(region) {
  const index = state.preferredRegions.indexOf(region);
  
  if (index > -1) {
    state.preferredRegions.splice(index, 1);
  } else {
    if (state.preferredRegions.length >= 3) {
      alert('最多选择 3 个意向地区');
      return;
    }
    state.preferredRegions.push(region);
  }
  
  // 更新 UI
  document.querySelectorAll('.region-chip').forEach(function(chip) {
    chip.classList.toggle('selected', state.preferredRegions.includes(chip.dataset.region));
  });
}

// 设置自动完成
function setupAutocomplete() {
  const input = document.getElementById('manualInput');
  const autocomplete = document.getElementById('autocomplete');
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
        return '<div class="autocomplete-item" data-city="' + city + '">' + city + '（' + CITIES_DATABASE[city].province + '）</div>';
      }).join('');
      autocomplete.style.display = 'block';
      
      autocomplete.querySelectorAll('.autocomplete-item').forEach(function(item) {
        item.addEventListener('click', function() {
          input.value = this.dataset.city;
          state.currentLocation = this.dataset.city;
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

// 开始抽取
async function handleDraw() {
  // 从分级选择器获取位置
  const districtSelect = document.getElementById('districtSelect');
  const citySelect = document.getElementById('citySelect');
  const manualInput = document.getElementById('manualInput');
  
  // 优先使用手动输入，否则使用分级选择
  if (manualInput && manualInput.value.trim()) {
    state.currentLocation = manualInput.value.trim();
  } else if (districtSelect && districtSelect.value) {
    state.currentLocation = districtSelect.value;
  } else if (citySelect && citySelect.value) {
    state.currentLocation = citySelect.value;
  }
  
  if (!state.currentLocation) {
    alert('请先选择或输入您的所在地');
    return;
  }
  
  if (!CITIES_DATABASE[state.currentLocation]) {
    alert('未找到该城市，请输入正确的城市名');
    return;
  }

  const drawButton = document.getElementById('drawButton');
  const drawingLoader = document.getElementById('drawingLoader');
  const resultCard = document.getElementById('resultCard');
  
  if (drawButton) drawButton.style.display = 'none';
  if (drawingLoader) drawingLoader.style.display = 'block';
  if (resultCard) resultCard.style.display = 'none';

  try {
    await new Promise(function(resolve) { setTimeout(resolve, 2000); });
    
    let candidates = filterCitiesByDistance(
      state.currentLocation, 
      state.holidayType,
      state.preferredRegions
    );
    
    if (candidates.length === 0) {
      candidates = Object.keys(CITIES_DATABASE).filter(function(n) { return n !== state.currentLocation; });
    }

    let selectedCity;
    if (state.isMultiPlayer && state.friendLocations.length > 0) {
      selectedCity = findMultiPlayerDestination([state.currentLocation].concat(state.friendLocations));
    } else {
      selectedCity = candidates[Math.floor(Math.random() * candidates.length)];
    }

    const cityData = CITIES_DATABASE[selectedCity];

    state.result = {
      id: Date.now().toString(),
      destination: selectedCity,
      description: cityData.description,
      attractions: cityData.attractions.map(function(name) {
        return { name: name, description: name + '是' + selectedCity + '的著名景点，值得一游' };
      }),
      transport: cityData.transport,
      accommodation: cityData.accommodation,
      itinerary: state.holidayType === 'long' ? generateItinerary(selectedCity, state.travelDays) : undefined,
      food: cityData.food,
      budget: generateBudget(selectedCity, state.travelDays),
      bestSeason: cityData.bestSeason,
      playTime: cityData.playTime,
      tips: cityData.tips,
      travelDays: state.travelDays,
      createdAt: new Date(),
    };

    showResult();
    startConfetti();

  } catch (error) {
    alert('抽取失败，请重试');
    console.error(error);
  } finally {
    state.isDrawing = false;
    if (drawButton) drawButton.style.display = 'flex';
    if (drawingLoader) drawingLoader.style.display = 'none';
  }
}

// 显示结果
function showResult() {
  // 简化实现
  alert('抽取完成！结果：' + state.result.destination);
}

// 重新抽取
function handleRedraw() {
  state.result = null;
  const resultCard = document.getElementById('resultCard');
  if (resultCard) resultCard.style.display = 'none';
  handleDraw();
}

// 确认结果
function handleConfirm() {
  if (state.result) {
    saveToRecords(state.result);
    alert('已保存到旅行记录，祝您旅途愉快！🎉');
    const resultCard = document.getElementById('resultCard');
    if (resultCard) resultCard.style.display = 'none';
  }
}

// 保存到旅行记录
function saveToRecords(result) {
  const records = getRecords();
  
  const record = {
    id: result.id,
    destination: result.destination,
    startDate: new Date().toISOString(),
    endDate: new Date().toISOString(),
    days: result.travelDays,
    holidayType: state.holidayType,
    attractions: result.attractions.map(function(a) { return a.name; }),
    notes: '',
    rating: 0,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  records.push(record);
  localStorage.setItem('travel_records', JSON.stringify(records));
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

// 庆祝动画
function startConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  const colors = ['#6366f1', '#ec4899', '#06b6d4', '#ef4444', '#10b981'];
  
  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      size: Math.random() * 10 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1,
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(function(p) {
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x, p.y, p.size, p.size);
      
      p.y += p.speedY;
      p.x += p.speedX;
      
      if (p.y > canvas.height) {
        p.y = -p.size;
        p.x = Math.random() * canvas.width;
      }
    });
    
    requestAnimationFrame(animate);
  }
  
  animate();
  
  setTimeout(function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 3000);
}

// 全局函数
window.onRegionChange = onRegionChange;
window.onProvinceChange = onProvinceChange;
window.onCityChange = onCityChange;
window.onDistrictChange = onDistrictChange;
window.selectLocation = selectLocation;
window.removeFriendLocation = removeFriendLocation;

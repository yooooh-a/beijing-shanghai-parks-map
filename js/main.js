/**
 * 北京上海公园地图项目 - 主JavaScript文件
 * 负责应用初始化、地图管理、UI交互等核心功能
 */

// 全局应用对象
const ParkMapApp = {
  // 地图相关
  map: null,
  markersLayer: null,
  parkMarkers: {},
  routeLayer: null,
  
  // 状态管理
  mode: 'all',
  selectedCity: '全部',
  routeMode: 'driving',
  activeInput: null,
  
  // 数据
  allParks: [],
  areas: [],
  areaColors: {},
  
  // 配置常量
  CONFIG: {
    MAP: {
      DEFAULT_CENTER: [31.23, 121.48],
      DEFAULT_ZOOM: 10,
      MAX_ZOOM: 19
    },
    COLORS: {
      RED: '#e74c3c',
      BLUE: '#3498db'
    },
    SEARCH_DEBOUNCE: 300
  },

  /**
   * 应用初始化
   */
  async init() {
    try {
      // 加载公园数据
      await this.loadParkData();
      
      // 初始化地图
      this.initMap();
      
      // 初始化UI组件
      this.initUI();
      
      // 初始化搜索功能
      this.initSearch();
      
      // 初始化路线规划
      this.initRoutePlanning();
      
      // 渲染初始数据
      this.renderMarkers();
      this.renderLegend();
      this.renderList();
      
      console.log('公园地图应用初始化完成');
    } catch (error) {
      console.error('应用初始化失败:', error);
    }
  },

  /**
   * 加载公园数据
   */
  async loadParkData() {
    try {
      const shanghaiParksData = typeof shanghaiParks !== 'undefined' ? shanghaiParks : [];
      const beijingParksData = typeof beijingParks !== 'undefined' ? beijingParks : [];
      
      this.allParks = [...shanghaiParksData, ...beijingParksData];
      
      // 获取所有区域
      this.areas = Array.from(new Set(this.allParks.map(p => p.area)));
      
      // 为每个区域分配颜色
      this.areas.forEach((area, index) => {
        const hue = Math.round(360 * index / this.areas.length);
        this.areaColors[area] = `hsl(${hue}, 70%, 50%)`;
      });
      
      console.log(`加载了 ${this.allParks.length} 个公园数据`);
    } catch (error) {
      console.error('加载公园数据失败:', error);
      this.allParks = [];
    }
  },

  /**
   * 初始化地图
   */
  initMap() {
    try {
      // 创建地图实例
      this.map = L.map('map').setView(this.CONFIG.MAP.DEFAULT_CENTER, this.CONFIG.MAP.DEFAULT_ZOOM);
      
      // 添加地图图层
      L.tileLayer('https://wprd01.is.autonavi.com/appmaptile?style=7&x={x}&y={y}&z={z}', {
        maxZoom: this.CONFIG.MAP.MAX_ZOOM,
        attribution: '© 高德地图'
      }).addTo(this.map);
      
      // 添加比例尺
      L.control.scale({ imperial: false, metric: true }).addTo(this.map);
      
      // 创建标记图层组
      this.markersLayer = L.layerGroup().addTo(this.map);
      this.routeLayer = L.layerGroup().addTo(this.map);
      
      console.log('地图初始化完成');
    } catch (error) {
      console.error('地图初始化失败:', error);
    }
  },

  /**
   * 初始化UI组件
   */
  initUI() {
    // 模式切换按钮
    document.querySelectorAll('.seg button').forEach(btn => {
      btn.addEventListener('click', (e) => {
        this.mode = e.target.getAttribute('data-mode');
        this.updateModeButtons();
        this.renderMarkers();
        this.renderLegend();
        this.renderList();
      });
    });

    // 城市选择器
    const citySelect = document.getElementById('citySelect');
    if (citySelect) {
      citySelect.addEventListener('change', (e) => {
        this.selectedCity = e.target.value;
        this.renderMarkers();
        this.renderLegend();
        this.renderList();
      });
    }

    // 侧边栏拖拽调整大小
    this.initResizer();
    
    // 更新模式按钮状态
    this.updateModeButtons();
  },

  /**
   * 初始化搜索功能
   */
  initSearch() {
    const searchInput = document.getElementById('parkSearch');
    const searchBtn = document.getElementById('searchBtn');
    const searchResults = document.getElementById('searchResults');
    
    if (!searchInput || !searchBtn || !searchResults) return;
    
    let searchTimeout = null;
    
    // 输入事件（防抖）
    searchInput.addEventListener('input', () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        this.searchParks(searchInput.value);
      }, this.CONFIG.SEARCH_DEBOUNCE);
    });
    
    // 回车键搜索
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        clearTimeout(searchTimeout);
        this.searchParks(searchInput.value);
        
        if (searchResults.style.display === 'block') {
          const firstResult = searchResults.querySelector('.search-result-item');
          if (firstResult) {
            const parkName = firstResult.getAttribute('data-name');
            searchInput.value = parkName;
            searchResults.style.display = 'none';
            this.focusPark(parkName);
          }
        }
      }
    });
    
    // 搜索按钮点击
    searchBtn.addEventListener('click', () => {
      clearTimeout(searchTimeout);
      this.searchParks(searchInput.value);
      
      if (searchResults.style.display === 'block') {
        const firstResult = searchResults.querySelector('.search-result-item');
        if (firstResult) {
          const parkName = firstResult.getAttribute('data-name');
          searchInput.value = parkName;
          searchResults.style.display = 'none';
          this.focusPark(parkName);
        }
      }
    });
    
    // 点击外部隐藏结果
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-box')) {
        searchResults.style.display = 'none';
      }
    });
    
    // 聚焦时显示已有结果
    searchInput.addEventListener('focus', () => {
      if (searchResults.innerHTML) {
        searchResults.style.display = 'block';
      }
    });
  },

  /**
   * 初始化路线规划
   */
  initRoutePlanning() {
    // 这里将调用route-planning.js模块的功能
    if (typeof RoutePlanner !== 'undefined') {
      RoutePlanner.init(this.map, this.routeLayer);
    }
  },

  /**
   * 初始化侧边栏拖拽
   */
  initResizer() {
    const resizer = document.getElementById('resizer');
    const sidebar = document.querySelector('.sidebar');
    
    if (!resizer || !sidebar) return;
    
    let startX = 0;
    let startW = 0;
    
    function onMove(e) {
      const dx = e.clientX - startX;
      const w = Math.min(Math.max(startW + dx, 240), Math.round(window.innerWidth * 0.55));
      sidebar.style.width = w + 'px';
      if (this.map) this.map.invalidateSize();
    }
    
    function onUp() {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    }
    
    resizer.addEventListener('mousedown', (e) => {
      startX = e.clientX;
      startW = sidebar.offsetWidth;
      document.addEventListener('mousemove', onMove);
      document.addEventListener('mouseup', onUp);
    });
  },

  /**
   * 搜索公园
   */
  searchParks(query) {
    const searchResults = document.getElementById('searchResults');
    if (!searchResults) return;
    
    if (!query.trim()) {
      searchResults.style.display = 'none';
      return;
    }
    
    const results = this.allParks.filter(park => 
      park.name.toLowerCase().includes(query.toLowerCase())
    );
    
    if (results.length > 0) {
      let html = '';
      results.forEach(park => {
        html += `<div class="search-result-item" data-name="${park.name}">
          ${park.name} - ${park.area}
        </div>`;
      });
      searchResults.innerHTML = html;
      searchResults.style.display = 'block';
      
      // 绑定点击事件
      searchResults.querySelectorAll('.search-result-item').forEach(item => {
        item.addEventListener('click', () => {
          const parkName = item.getAttribute('data-name');
          document.getElementById('parkSearch').value = parkName;
          searchResults.style.display = 'none';
          this.focusPark(parkName);
        });
      });
    } else {
      searchResults.innerHTML = '<div class="search-result-item" style="color:#6b7280">未找到相关公园</div>';
      searchResults.style.display = 'block';
    }
  },

  /**
   * 渲染地图标记
   */
  renderMarkers() {
    if (!this.map || !this.markersLayer) return;
    
    this.markersLayer.clearLayers();
    this.parkMarkers = {};
    
    const filteredParks = this.getFilteredParks();
    
    filteredParks.forEach(park => {
      const marker = this.createMarker(park);
      this.markersLayer.addLayer(marker);
      this.parkMarkers[park.name] = marker;
    });
    
    // 调整地图视野
    const center = this.getCityCenter(this.selectedCity);
    this.map.setView([center[0], center[1]], center[2]);
  },

  /**
   * 创建标记
   */
  createMarker(park) {
    const isHot = park.type === '热门';
    let marker;
    
    if (this.mode === 'area') {
      const style = {
        radius: isHot ? 8 : 7,
        fillColor: this.areaColors[park.area] || this.CONFIG.COLORS.BLUE,
        color: isHot ? '#FFD700' : '#111827',
        weight: isHot ? 3 : 1,
        fillOpacity: 1
      };
      marker = L.circleMarker([park.lat, park.lng], style);
    } else {
      if (isHot) {
        const starIcon = L.icon({
          iconUrl: 'data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28"><path fill="%23FFD700" stroke="%23B8860B" stroke-width="1.5" d="M12 .5l3.09 6.26L22 7.77l-5 4.87 1.18 6.88L12 16.31l-6.18 3.21L7 12.64l-5-4.87 6.91-1.01L12 .5z"/></svg>',
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14]
        });
        marker = L.marker([park.lat, park.lng], { icon: starIcon });
      } else {
        const style = {
          radius: 7,
          color: '#111827',
          weight: 1,
          fillColor: this.CONFIG.COLORS.BLUE,
          fillOpacity: 0.9
        };
        marker = L.circleMarker([park.lat, park.lng], style);
      }
    }
    
    // 绑定弹出窗口
    marker.bindPopup(this.createPopupHtml(park));
    
    return marker;
  },

  /**
   * 创建弹出窗口HTML
   */
  createPopupHtml(park) {
    const rankInfo = park.rank ? `<div>排名：${park.rank}</div>` : '';
    return `<div style='min-width:220px'>
      <div style='font-weight:700;font-size:16px;margin-bottom:6px'>${park.name}</div>
      <div>所在区域：${park.area}</div>
      <div>类型：${park.type}</div>
      ${rankInfo}
      <div style='margin-top:6px;color:#6b7280'>${park.description}</div>
    </div>`;
  },

  /**
   * 渲染图例
   */
  renderLegend() {
    const legendSection = document.getElementById('legendSection');
    if (!legendSection) return;
    
    legendSection.style.display = this.mode === 'area' ? 'block' : 'none';
    
    if (this.mode !== 'area') return;
    
    const legend = document.getElementById('legend');
    if (!legend) return;
    
    const areasInFilter = Array.from(new Set(this.getFilteredParks().map(p => p.area)));
    let html = '';
    
    areasInFilter.forEach(area => {
      html += `<div class='legend-item'>
        <span class='legend-swatch' style='background:${this.areaColors[area] || this.CONFIG.COLORS.BLUE}'></span>
        <span>${area}</span>
      </div>`;
    });
    
    legend.innerHTML = html;
  },

  /**
   * 渲染排行榜
   */
  renderList() {
    const targetCity = this.selectedCity === '全部' ? '上海' : this.selectedCity;
    const cityParks = this.allParks.filter(park => this.getParkCity(park) === targetCity);
    
    const rankTitle = document.getElementById('rankTitle');
    const rankList = document.getElementById('rankList');
    
    if (!rankTitle || !rankList) return;
    
    let list = [];
    
    if (this.mode === 'hot') {
      list = cityParks
        .filter(park => park.type === '热门' && typeof park.rank !== 'undefined')
        .sort((a, b) => a.rank - b.rank)
        .slice(0, 20);
      rankTitle.textContent = `热门公园排行榜 TOP 20（${targetCity}）`;
    } else {
      list = cityParks.slice().sort((a, b) => {
        const typeA = a.type === '热门' ? 0 : 1;
        const typeB = b.type === '热门' ? 0 : 1;
        if (typeA !== typeB) return typeA - typeB;
        
        const rankA = typeof a.rank !== 'undefined' ? a.rank : 9999;
        const rankB = typeof b.rank !== 'undefined' ? b.rank : 9999;
        return rankA - rankB;
      });
      rankTitle.textContent = `全部公园列表（${targetCity}）`;
    }
    
    let html = '';
    list.forEach(park => {
      const num = typeof park.rank !== 'undefined' ? park.rank : '';
      html += `<li class='rank-item' data-name='${park.name}'>
        <span class='rank-num'>${num}</span>
        <span class='rank-name'>${park.name}</span>
        <span class='rank-area'>${park.area}</span>
      </li>`;
    });
    
    rankList.innerHTML = html;
    
    // 绑定点击事件
    rankList.querySelectorAll('.rank-item').forEach(item => {
      item.addEventListener('click', () => {
        const parkName = item.getAttribute('data-name');
        this.focusPark(parkName);
      });
    });
  },

  /**
   * 聚焦到指定公园
   */
  focusPark(name) {
    let marker = this.parkMarkers[name];
    
    if (!marker) {
      // 如果找不到标记，切换到全部模式并重新渲染
      this.mode = 'all';
      this.updateModeButtons();
      this.renderMarkers();
      marker = this.parkMarkers[name];
    }
    
    if (marker) {
      this.map.setView(marker.getLatLng(), 14);
      marker.openPopup();
    }
  },

  /**
   * 更新模式按钮状态
   */
  updateModeButtons() {
    document.querySelectorAll('.seg button').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-mode') === this.mode);
    });
  },

  /**
   * 获取过滤后的公园列表
   */
  getFilteredParks() {
    let list = this.allParks.filter(park => {
      if (this.selectedCity === '全部') return true;
      return this.getParkCity(park) === this.selectedCity;
    });
    
    if (this.mode === 'hot') {
      list = list.filter(park => park.type === '热门');
    }
    
    return list;
  },

  /**
   * 获取公园所在城市
   */
  getParkCity(park) {
    return park.lat >= 35 ? '北京' : '上海';
  },

  /**
   * 获取城市中心坐标
   */
  getCityCenter(city) {
    if (city === '北京') return [39.9, 116.4, 11];
    if (city === '上海') return [31.23, 121.48, 11];
    return [34.5, 112.9, 5]; // 全国视角
  }
};

if (typeof window !== 'undefined') {
  window.ParkMapApp = ParkMapApp;
}

// 页面加载完成后初始化应用
document.addEventListener('DOMContentLoaded', () => {
  ParkMapApp.init();
});
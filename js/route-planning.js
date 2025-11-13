/**
 * 路线规划模块
 * 提供路线规划、坐标处理、地图交互等功能
 */

const RoutePlanner = {
  // 地图和图层引用
  map: null,
  routeLayer: null,
  
  // DOM元素引用
  elements: {
    startPoint: null,
    endPoint: null,
    routeMode: null,
    routeDetails: null,
    myLocationBtn: null,
    planRouteBtn: null,
    clearRouteBtn: null
  },
  
  // 状态管理
  activeInput: null,
  routeMode: 'driving',
  selectedCity: '全部',
  
  /**
   * 初始化路线规划模块
   */
  init(map, routeLayer) {
    this.map = map;
    this.routeLayer = routeLayer;
    
    // 缓存DOM元素
    this.cacheElements();
    
    // 绑定事件
    this.bindEvents();
    
    // 初始化高德地图自动完成
    this.initAutoComplete();
    
    console.log('路线规划模块初始化完成');
  },
  
  /**
   * 缓存DOM元素
   */
  cacheElements() {
    this.elements.startPoint = document.getElementById('startPoint');
    this.elements.endPoint = document.getElementById('endPoint');
    this.elements.routeMode = document.getElementById('routeMode');
    this.elements.routeDetails = document.getElementById('route-details');
    this.elements.myLocationBtn = document.getElementById('myLocationBtn');
    this.elements.planRouteBtn = document.getElementById('planRouteBtn');
    this.elements.clearRouteBtn = document.getElementById('clearRouteBtn');
  },
  
  /**
   * 绑定事件
   */
  bindEvents() {
    // 输入框焦点事件
    if (this.elements.startPoint) {
      this.elements.startPoint.addEventListener('focus', () => {
        this.setActiveInput(this.elements.startPoint);
      });
    }
    
    if (this.elements.endPoint) {
      this.elements.endPoint.addEventListener('focus', () => {
        this.setActiveInput(this.elements.endPoint);
      });
    }
    
    // 地图点击事件
    if (this.map) {
      this.map.on('click', (e) => {
        if (this.activeInput) {
          const lng = e.latlng.lng.toFixed(6);
          const lat = e.latlng.lat.toFixed(6);
          this.activeInput.value = `${lng},${lat}`;
          if (this.activeInput && this.activeInput.dataset) {
            this.activeInput.dataset.gcj = '0';
          }
          this.setActiveInput(null);
        }
      });
    }
    
    // 路线模式选择
    if (this.elements.routeMode) {
      this.elements.routeMode.addEventListener('change', (e) => {
        this.routeMode = e.target.value;
      });
    }
    
    // 按钮事件
    if (this.elements.myLocationBtn) {
      this.elements.myLocationBtn.addEventListener('click', () => {
        this.getMyLocation();
      });
    }
    
    if (this.elements.planRouteBtn) {
      this.elements.planRouteBtn.addEventListener('click', () => {
        this.planRoute();
      });
    }
    
    if (this.elements.clearRouteBtn) {
      this.elements.clearRouteBtn.addEventListener('click', () => {
        this.clearRoute();
      });
    }
    
    // 点击外部取消激活状态
    document.addEventListener('click', (e) => {
      if (this.activeInput && !e.target.closest('.route-input-group') && !e.target.closest('#map')) {
        this.setActiveInput(null);
      }
    });
    
    // 折叠面板事件
    const routeHeader = document.querySelector('.route-header');
    if (routeHeader) {
      routeHeader.addEventListener('click', () => {
        this.toggleRoutePlanning();
      });
    }
  },
  
  /**
   * 初始化高德地图自动完成
   */
  initAutoComplete() {
    if (typeof AMap === 'undefined') return;
    
    AMap.plugin('AMap.AutoComplete', () => {
      // 起点自动完成
      if (this.elements.startPoint) {
        const autoOptions1 = { input: 'startPoint' };
        const autoComplete1 = new AMap.AutoComplete(autoOptions1);
        autoComplete1.on('select', (e) => {
          if (e.poi && e.poi.location) {
            this.elements.startPoint.value = `${e.poi.location.lng},${e.poi.location.lat}`;
            if (this.elements.startPoint && this.elements.startPoint.dataset) {
              this.elements.startPoint.dataset.gcj = '1';
            }
          }
        });
      }
      
      // 终点自动完成
      if (this.elements.endPoint) {
        const autoOptions2 = { input: 'endPoint' };
        const autoComplete2 = new AMap.AutoComplete(autoOptions2);
        autoComplete2.on('select', (e) => {
          if (e.poi && e.poi.location) {
            this.elements.endPoint.value = `${e.poi.location.lng},${e.poi.location.lat}`;
            if (this.elements.endPoint && this.elements.endPoint.dataset) {
              this.elements.endPoint.dataset.gcj = '1';
            }
          }
        });
      }
    });
  },
  
  /**
   * 设置激活的输入框
   */
  setActiveInput(input) {
    this.resetInputStyles();
    this.activeInput = input;
    
    if (this.activeInput) {
      this.activeInput.style.borderColor = '#3b82f6';
      this.activeInput.placeholder = `请在地图上选择${this.activeInput.id === 'startPoint' ? '起点' : '终点'}`;
      if (this.map) {
        this.map.getContainer().style.cursor = 'crosshair';
      }
    }
  },
  
  /**
   * 重置输入框样式
   */
  resetInputStyles() {
    if (this.elements.startPoint) {
      this.elements.startPoint.style.borderColor = '#d1d5db';
      this.elements.startPoint.placeholder = '输入起点或地图选点';
    }
    
    if (this.elements.endPoint) {
      this.elements.endPoint.style.borderColor = '#d1d5db';
      this.elements.endPoint.placeholder = '输入终点或地图选点';
    }
    
    if (this.map) {
      this.map.getContainer().style.cursor = '';
    }
    
    this.activeInput = null;
  },
  
  /**
   * 获取我的位置
   */
  getMyLocation() {
    this.setActiveInput(this.elements.startPoint);
    
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(6);
          const lng = position.coords.longitude.toFixed(6);
          if (this.elements.startPoint) {
            this.elements.startPoint.value = `${lng},${lat}`;
            if (this.elements.startPoint.dataset) {
              this.elements.startPoint.dataset.gcj = '0';
            }
          }
          this.setActiveInput(null);
        },
        (error) => {
          const errorMessages = {
            1: '用户拒绝了地理定位权限。',
            2: '无法获取位置信息。',
            3: '获取位置信息超时。'
          };
          console.log('获取位置失败：' + (errorMessages[error.code] || '未知错误。'));
          this.setActiveInput(null);
        }
      );
    } else {
      console.log('您的浏览器不支持地理定位功能。');
      this.setActiveInput(null);
    }
  },
  
  /**
   * 规划路线
   */
  planRoute() {
    try {
      // 验证输入
      if (!this.elements.startPoint?.value.trim() || !this.elements.endPoint?.value.trim()) {
        console.log('请输入起点和终点！');
        return;
      }

      const start = this.elements.startPoint.value.split(',');
      const end = this.elements.endPoint.value.split(',');

      // 验证坐标格式
      if (start.length !== 2 || end.length !== 2) {
        console.log('请输入有效的起点和终点坐标（格式：经度,纬度）！');
        return;
      }

      // 验证坐标数值
      const startLng = parseFloat(start[0]);
      const startLat = parseFloat(start[1]);
      const endLng = parseFloat(end[0]);
      const endLat = parseFloat(end[1]);

      if (isNaN(startLng) || isNaN(startLat) || isNaN(endLng) || isNaN(endLat)) {
        console.log('坐标格式错误，请检查输入的数值！');
        return;
      }

      // 验证坐标范围（中国大致范围）
      if (startLng < 70 || startLng > 140 || startLat < 15 || startLat > 55 ||
          endLng < 70 || endLng > 140 || endLat < 15 || endLat > 55) {
        console.log('坐标超出中国范围，请检查输入的坐标！');
        return;
      }

      // 清除之前的路线
      this.clearRoute();
      
      // 显示加载状态
      if (this.elements.routeDetails) {
        this.elements.routeDetails.innerHTML = '<div style="text-align:center;padding:20px;">路线规划中...</div>';
      }

      let amapStartLng = startLng;
      let amapStartLat = startLat;
      let amapEndLng = endLng;
      let amapEndLat = endLat;

      const startIsGcj = this.elements.startPoint && this.elements.startPoint.dataset && this.elements.startPoint.dataset.gcj === '1';
      const endIsGcj = this.elements.endPoint && this.elements.endPoint.dataset && this.elements.endPoint.dataset.gcj === '1';

      if (typeof MapUtils !== 'undefined' && MapUtils.CoordinateConverter) {
        if (!startIsGcj) {
          const s = MapUtils.CoordinateConverter.wgs84togcj02(startLng, startLat);
          amapStartLng = s[0];
          amapStartLat = s[1];
        }
        if (!endIsGcj) {
          const e2 = MapUtils.CoordinateConverter.wgs84togcj02(endLng, endLat);
          amapEndLng = e2[0];
          amapEndLat = e2[1];
        }
      }

      this.planRouteWithAMap(amapStartLng, amapStartLat, amapEndLng, amapEndLat, this.routeMode);
      
    } catch (error) {
      console.error('路线规划错误：', error);
      if (this.elements.routeDetails) {
        this.elements.routeDetails.innerHTML = '<div style="text-align:center;padding:20px;color:red;">路线规划失败，请重试！</div>';
      }
    }
  },
  
  /**
   * 使用高德地图API规划路线
   */
  planRouteWithAMap(startLng, startLat, endLng, endLat, mode) {
    if (typeof AMap === 'undefined') {
      this.fallbackToOSRM(startLng, startLat, endLng, endLat, mode);
      return;
    }
    
    try {
      // 创建高德地图坐标点
      const startLngLat = new AMap.LngLat(startLng, startLat);
      const endLngLat = new AMap.LngLat(endLng, endLat);

      // 选择路线规划服务
      let planningService;
      let transitCity;
      
      if (mode === 'transit') {
        transitCity = this.getTransitCity(startLat);
      }

      switch (mode) {
        case 'walking':
          planningService = new AMap.Walking({ map: null });
          break;
        case 'transit':
          planningService = new AMap.Transfer({ map: null, city: transitCity });
          break;
        default:
          planningService = new AMap.Driving({ map: null });
      }

      planningService.search(startLngLat, endLngLat, (status, result) => {
        try {
          if (status === 'complete') {
            this.handleRouteResult(result, mode, startLat, startLng, endLat, endLng);
          } else {
            this.handleRouteError(result, startLng, startLat, endLng, endLat, mode);
          }
        } catch (innerError) {
          console.error('路线规划结果处理错误：', innerError);
          this.showRouteError('路线规划结果处理失败，请重试！');
        }
      });
      
    } catch (error) {
      console.error('高德地图路线规划错误：', error);
      this.fallbackToOSRM(startLng, startLat, endLng, endLat, mode);
    }
  },
  
  /**
   * 处理路线规划结果
   */
  handleRouteResult(result, mode, startLat, startLng, endLat, endLng) {
    if (!this.elements.routeDetails || !this.map || !this.routeLayer) return;
    
    this.elements.routeDetails.innerHTML = '';
    
    if (result.routes && result.routes.length > 0) {
      const route = result.routes[0];
      const path = this.extractPathFromRoute(route, mode);
      
      if (path.length === 0) {
        this.showRouteError('无法获取路线数据，请重试！');
        return;
      }
      
      let wgsPath = path;
      if (typeof this.gcj02towgs84 === 'function') {
        wgsPath = path.map(p => {
          const t = this.gcj02towgs84(p[1], p[0]);
          return [t[1], t[0]];
        });
      }

      let startW = [startLng, startLat];
      let endW = [endLng, endLat];
      if (typeof this.gcj02towgs84 === 'function') {
        const s = this.gcj02towgs84(startLng, startLat);
        const e2 = this.gcj02towgs84(endLng, endLat);
        startW = [s[0], s[1]];
        endW = [e2[0], e2[1]];
      }

      this.drawRoute(wgsPath, startW[1], startW[0], endW[1], endW[0]);
      
      // 显示路线详情
      this.showRouteDetails(result, mode);
      
    } else if (result.plans && result.plans.length > 0) {
      // 公交模式
      const plan = result.plans[0];
      const path = this.extractPathFromTransitPlan(plan);
      
      if (path.length === 0) {
        this.showRouteError('无法获取公交路线数据，请重试！');
        return;
      }
      
      // 绘制路线
      this.drawRoute(path, startLat, startLng, endLat, endLng);
      
      // 显示路线详情
      this.showTransitRouteDetails(plan);
    } else {
      this.showRouteError('未找到符合条件的路线，请尝试其他起点或终点！');
    }
  },
  
  /**
   * 从路线结果中提取路径坐标
   */
  extractPathFromRoute(route, mode) {
    const path = [];
    
    if (route.steps && route.steps.length > 0) {
      route.steps.forEach(step => {
        if (step.path && step.path.length > 0) {
          step.path.forEach(p => {
            path.push([p.lat, p.lng]);
          });
        }
      });
    }
    
    return path;
  },
  
  /**
   * 从公交规划中提取路径坐标
   */
  extractPathFromTransitPlan(plan) {
    const path = [];
    
    if (plan.segments && plan.segments.length > 0) {
      plan.segments.forEach(seg => {
        if (seg.transit && seg.transit.path && seg.transit.path.length > 0) {
          seg.transit.path.forEach(p => {
            path.push([p.lat, p.lng]);
          });
        }
      });
    }
    
    return path;
  },
  
  /**
   * 绘制路线
   */
  drawRoute(path, startLat, startLng, endLat, endLng) {
    if (!this.routeLayer) return;
    
    this.routeLayer.clearLayers();
    
    // 绘制路线
    L.polyline(path, { color: '#3b82f6', weight: 6 }).addTo(this.routeLayer);
    
    // 添加起点和终点标记
    L.marker([startLat, startLng], {
      icon: L.divIcon({ className: 'route-marker start', html: '起' })
    }).addTo(this.routeLayer);
    
    L.marker([endLat, endLng], {
      icon: L.divIcon({ className: 'route-marker end', html: '终' })
    }).addTo(this.routeLayer);
    
    // 调整地图视野
    const bounds = L.latLngBounds(path);
    this.map.fitBounds(bounds, { padding: [20, 20] });
  },
  
  /**
   * 显示驾车/步行路线详情
   */
  showRouteDetails(result, mode) {
    if (!this.elements.routeDetails) return;
    
    const route = result.routes[0];
    const summary = `<div class='route-summary'>总时长：${Math.round(route.time / 60)}分钟 | 总距离：${(route.distance / 1000).toFixed(2)}公里</div>`;
    
    this.elements.routeDetails.innerHTML = summary;
    
    if (route.steps && route.steps.length > 0) {
      route.steps.forEach(step => {
        if (step.instruction) {
          this.elements.routeDetails.innerHTML += `<div class='step'>${step.instruction}</div>`;
        }
      });
    }
  },
  
  /**
   * 显示公交路线详情
   */
  showTransitRouteDetails(plan) {
    if (!this.elements.routeDetails) return;
    
    const summary = `<div class='route-summary'>总时长：${Math.round(plan.time / 60)}分钟 | 总距离：${(plan.distance / 1000).toFixed(2)}公里</div>`;
    
    this.elements.routeDetails.innerHTML = summary;
    
    if (plan.segments && plan.segments.length > 0) {
      plan.segments.forEach(seg => {
        if (seg.instruction) {
          this.elements.routeDetails.innerHTML += `<div class='step'>${seg.instruction}</div>`;
        }
      });
    }
  },
  
  /**
   * 处理路线规划错误
   */
  handleRouteError(result, startLng, startLat, endLng, endLat, mode) {
    const errorMsg = result && result.info ? result.info : '未知错误';
    
    // 显示错误信息
    this.showRouteError(`路线规划失败：${errorMsg}`);
    
    // 判断是否需要使用备用服务
    const needFallback = this.shouldFallbackToOSRM(errorMsg) || errorMsg === '未知错误';
    
    if (needFallback) {
      this.showRouteMessage('已切换备用服务进行规划');
      this.planRouteWithOSRM(startLng, startLat, endLng, endLat, mode);
    }
  },

  fallbackToOSRM(startLng, startLat, endLng, endLat, mode) {
    this.planRouteWithOSRM(startLng, startLat, endLng, endLat, mode);
  },
  
  /**
   * 判断是否应回退到OSRM服务
   */
  shouldFallbackToOSRM(errorMsg) {
    if (typeof errorMsg !== 'string') return false;
    
    const msg = errorMsg.toUpperCase();
    return [
      'USERKEY_PLAT_NOMATCH',
      'INVALID_USER_KEY',
      'INVALID_USER_SCODE',
      'INVALID_USER_SIGNATURE',
      'ACCOUNT_ABNORMAL',
      'SERVICE_NOT_EXIST',
      'SERVICE_UNAVAILABLE'
    ].some(keyword => msg.includes(keyword));
  },
  
  /**
   * 使用OSRM备用服务
   */
  async planRouteWithOSRM(startLng, startLat, endLng, endLat, mode) {
    try {
      // 坐标转换（GCJ-02 to WGS-84）
      const start = this.gcj02towgs84(startLng, startLat);
      const end = this.gcj02towgs84(endLng, endLat);
      
      const profile = mode === 'walking' ? 'foot' : 'driving';
      const url = `https://router.project-osrm.org/route/v1/${profile}/${start[0]},${start[1]};${end[0]},${end[1]}?overview=full&geometries=geojson&steps=true`;
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (!data || !data.routes || data.routes.length === 0) {
        this.showRouteError('备用服务无路线结果');
        return;
      }
      
      const route = data.routes[0];
      const coords = route.geometry && route.geometry.coordinates ? route.geometry.coordinates : [];
      const path = coords.map(c => [c[1], c[0]]);
      
      if (path.length === 0) {
        this.showRouteError('无法绘制路线');
        return;
      }
      
      // 绘制路线
      this.drawRoute(path, startLat, startLng, endLat, endLng);
      
      // 显示路线详情
      this.showOSRMRouteDetails(route);
      
    } catch (error) {
      console.error('OSRM备用服务错误：', error);
      this.showRouteError('备用服务请求失败');
    }
  },
  
  /**
   * 显示OSRM路线详情
   */
  showOSRMRouteDetails(route) {
    if (!this.elements.routeDetails) return;
    
    const summary = `<div class='route-summary'>总时长：${Math.round(route.duration / 60)}分钟 | 总距离：${(route.distance / 1000).toFixed(2)}公里</div>`;
    
    this.elements.routeDetails.innerHTML = summary;
    
    if (route.legs && route.legs.length > 0) {
      route.legs[0].steps.forEach(step => {
        const name = step.name || '';
        const maneuver = step.maneuver && step.maneuver.type ? step.maneuver.type : '';
        const mod = step.maneuver && step.maneuver.modifier ? step.maneuver.modifier : '';
        const text = [maneuver, mod, name].filter(Boolean).join(' ');
        
        if (text) {
          this.elements.routeDetails.innerHTML += `<div class='step'>${text}</div>`;
        }
      });
    }
  },
  
  /**
   * 获取公交城市
   */
  getTransitCity(startLat) {
    // 如果主应用有选择城市，使用选择的城市
    if (window.ParkMapApp && window.ParkMapApp.selectedCity && window.ParkMapApp.selectedCity !== '全部') {
      return window.ParkMapApp.selectedCity + '市';
    }
    // 否则根据纬度判断
    return startLat >= 35 ? '北京市' : '上海市';
  },
  
  /**
   * 清除路线
   */
  clearRoute() {
    if (this.routeLayer) {
      this.routeLayer.clearLayers();
    }
    
    if (this.elements.routeDetails) {
      this.elements.routeDetails.innerHTML = '';
    }
    
    if (this.elements.startPoint) {
      this.elements.startPoint.value = '';
      if (this.elements.startPoint.dataset) {
        delete this.elements.startPoint.dataset.gcj;
      }
    }
    
    if (this.elements.endPoint) {
      this.elements.endPoint.value = '';
      if (this.elements.endPoint.dataset) {
        delete this.elements.endPoint.dataset.gcj;
      }
    }
    
    this.resetInputStyles();
  },
  
  /**
   * 切换路线规划面板
   */
  toggleRoutePlanning() {
    const container = document.querySelector('.route-planning-container');
    const content = document.querySelector('.route-content');
    const toggleBtn = document.querySelector('.toggle-btn');
    
    if (!container || !content || !toggleBtn) return;
    
    const isCollapsed = container.classList.contains('collapsed');
    
    if (isCollapsed) {
      container.classList.remove('collapsed');
      content.classList.remove('collapsed');
      toggleBtn.innerHTML = '▼';
    } else {
      container.classList.add('collapsed');
      content.classList.add('collapsed');
      toggleBtn.innerHTML = '▲';
    }
    
    // 重新调整地图大小
    if (this.map) {
      setTimeout(() => this.map.invalidateSize(), 300);
    }
  },
  
  /**
   * 显示路线错误信息
   */
  showRouteError(message) {
    if (this.elements.routeDetails) {
      this.elements.routeDetails.innerHTML = `<div style="text-align:center;padding:12px;color:#b91c1c;font-weight:600;">${message}</div>`;
    }
  },
  
  /**
   * 显示路线状态信息
   */
  showRouteMessage(message) {
    if (this.elements.routeDetails) {
      this.elements.routeDetails.innerHTML += `<div style="text-align:center;padding:8px;color:#0ea5e9;">${message}</div>`;
    }
  },
  
  /**
   * GCJ-02坐标系转WGS-84坐标系
   */
  gcj02towgs84(lng, lat) {
    const a = 6378245.0;
    const ee = 0.00669342162296594323;
    
    function outOfChina(lon, la) {
      return (lon < 72.004 || lon > 137.8347 || la < 0.8293 || la > 55.8271);
    }
    
    function transformLat(x, y) {
      let ret = -100.0 + 2.0 * x + 3.0 * y + 0.2 * y * y + 0.1 * x * y + 0.2 * Math.sqrt(Math.abs(x));
      ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
      ret += (20.0 * Math.sin(y * Math.PI) + 40.0 * Math.sin(y / 3.0 * Math.PI)) * 2.0 / 3.0;
      ret += (160.0 * Math.sin(y / 12.0 * Math.PI) + 320.0 * Math.sin(y * Math.PI / 30.0)) * 2.0 / 3.0;
      return ret;
    }
    
    function transformLon(x, y) {
      let ret = 300.0 + x + 2.0 * y + 0.1 * x * x + 0.1 * x * y + 0.1 * Math.sqrt(Math.abs(x));
      ret += (20.0 * Math.sin(6.0 * x * Math.PI) + 20.0 * Math.sin(2.0 * x * Math.PI)) * 2.0 / 3.0;
      ret += (20.0 * Math.sin(x * Math.PI) + 40.0 * Math.sin(x / 3.0 * Math.PI)) * 2.0 / 3.0;
      ret += (150.0 * Math.sin(x / 12.0 * Math.PI) + 300.0 * Math.sin(x / 30.0 * Math.PI)) * 2.0 / 3.0;
      return ret;
    }
    
    if (outOfChina(lng, lat)) return [lng, lat];
    
    const dLat = transformLat(lng - 105.0, lat - 35.0);
    const dLon = transformLon(lng - 105.0, lat - 35.0);
    const radLat = lat / 180.0 * Math.PI;
    let magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    const dLatTransformed = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
    const dLonTransformed = (dLon * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
    const mgLat = lat + dLatTransformed;
    const mgLon = lng + dLonTransformed;
    
    return [lng * 2 - mgLon, lat * 2 - mgLat];
  }
};

// 导出模块供其他文件使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RoutePlanner;
}
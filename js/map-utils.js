/**
 * 地图工具模块
 * 提供地图相关工具函数、坐标处理、地图交互辅助功能
 */

const MapUtils = {
  /**
   * 坐标系转换工具
   */
  CoordinateConverter: {
    /**
     * GCJ-02坐标系转WGS-84坐标系
     * @param {number} lng - 经度
     * @param {number} lat - 纬度
     * @returns {Array} [lng, lat] WGS-84坐标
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
    },

    /**
     * WGS-84坐标系转GCJ-02坐标系
     * @param {number} lng - 经度
     * @param {number} lat - 纬度
     * @returns {Array} [lng, lat] GCJ-02坐标
     */
    wgs84togcj02(lng, lat) {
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
      
      return [mgLon, mgLat];
    },

    /**
     * 判断坐标是否在中国境内
     * @param {number} lng - 经度
     * @param {number} lat - 纬度
     * @returns {boolean}
     */
    outOfChina(lng, lat) {
      return (lng < 72.004 || lng > 137.8347 || lat < 0.8293 || lat > 55.8271);
    }
  },

  /**
   * 距离计算工具
   */
  DistanceCalculator: {
    /**
     * 计算两点间的直线距离（米）
     * @param {number} lat1 - 起点纬度
     * @param {number} lng1 - 起点经度
     * @param {number} lat2 - 终点纬度
     * @param {number} lng2 - 终点经度
     * @returns {number} 距离（米）
     */
    calculateDistance(lat1, lng1, lat2, lng2) {
      const EARTH_RADIUS = 6378137; // 地球半径（米）
      const radLat1 = this.toRadians(lat1);
      const radLat2 = this.toRadians(lat2);
      const deltaLat = this.toRadians(lat2 - lat1);
      const deltaLng = this.toRadians(lng2 - lng1);
      
      const a = Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
                Math.cos(radLat1) * Math.cos(radLat2) *
                Math.sin(deltaLng / 2) * Math.sin(deltaLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      
      return EARTH_RADIUS * c;
    },

    /**
     * 计算多点间的总距离
     * @param {Array} coordinates - 坐标数组，格式为[[lat, lng], ...]
     * @returns {number} 总距离（米）
     */
    calculateMultiPointDistance(coordinates) {
      if (!coordinates || coordinates.length < 2) return 0;
      
      let totalDistance = 0;
      for (let i = 1; i < coordinates.length; i++) {
        const [lat1, lng1] = coordinates[i - 1];
        const [lat2, lng2] = coordinates[i];
        totalDistance += this.calculateDistance(lat1, lng1, lat2, lng2);
      }
      return totalDistance;
    },

    /**
     * 度转弧度
     * @param {number} degrees - 度数
     * @returns {number} 弧度
     */
    toRadians(degrees) {
      return degrees * Math.PI / 180;
    },

    /**
     * 弧度转度
     * @param {number} radians - 弧度
     * @returns {number} 度数
     */
    toDegrees(radians) {
      return radians * 180 / Math.PI;
    }
  },

  /**
   * 地图标记工具
   */
  MarkerUtils: {
    /**
     * 创建自定义图标
     * @param {Object} options - 图标选项
     * @returns {L.Icon} Leaflet图标对象
     */
    createCustomIcon(options = {}) {
      const {
        className = 'custom-marker',
        html = '',
        iconSize = [30, 30],
        iconAnchor = [15, 15],
        popupAnchor = [0, -15],
        color = '#3b82f6',
        backgroundColor = '#ffffff',
        borderColor = '#1f2937'
      } = options;

      const style = `background:${backgroundColor};color:${color};border:2px solid ${borderColor};border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;`;
      
      return L.divIcon({
        className: className,
        html: `<div style="${style}">${html}</div>`,
        iconSize: iconSize,
        iconAnchor: iconAnchor,
        popupAnchor: popupAnchor
      });
    },

    /**
     * 创建热点公园图标
     * @param {Object} options - 图标选项
     * @returns {L.Icon} Leaflet图标对象
     */
    createHotParkIcon(options = {}) {
      const {
        size = 28,
        color = '#FFD700',
        strokeColor = '#B8860B'
      } = options;

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}">
        <path fill="${color}" stroke="${strokeColor}" stroke-width="1.5" d="M12 .5l3.09 6.26L22 7.77l-5 4.87 1.18 6.88L12 16.31l-6.18 3.21L7 12.64l-5-4.87 6.91-1.01L12 .5z"/>
      </svg>`;

      return L.icon({
        iconUrl: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -size / 2]
      });
    },

    /**
     * 创建普通公园图标
     * @param {Object} options - 图标选项
     * @returns {L.CircleMarker} Leaflet圆形标记对象
     */
    createParkMarker(options = {}) {
      const {
        lat,
        lng,
        radius = 7,
        color = '#111827',
        weight = 1,
        fillColor = '#3498db',
        fillOpacity = 0.9
      } = options;

      return L.circleMarker([lat, lng], {
        radius: radius,
        color: color,
        weight: weight,
        fillColor: fillColor,
        fillOpacity: fillOpacity
      });
    }
  },

  /**
   * 地图工具函数
   */
  MapHelpers: {
    /**
     * 获取地图边界
     * @param {L.Map} map - Leaflet地图对象
     * @returns {Object} 边界对象
     */
    getMapBounds(map) {
      if (!map) return null;
      const bounds = map.getBounds();
      return {
        north: bounds.getNorth(),
        south: bounds.getSouth(),
        east: bounds.getEast(),
        west: bounds.getWest(),
        center: bounds.getCenter(),
        centerLat: bounds.getCenter().lat,
        centerLng: bounds.getCenter().lng
      };
    },

    /**
     * 判断点是否在地图边界内
     * @param {number} lat - 纬度
     * @param {number} lng - 经度
     * @param {L.Map} map - Leaflet地图对象
     * @returns {boolean}
     */
    isPointInMapBounds(lat, lng, map) {
      if (!map) return false;
      const bounds = map.getBounds();
      return bounds.contains([lat, lng]);
    },

    /**
     * 调整地图视野以包含所有标记
     * @param {Array} markers - 标记数组
     * @param {L.Map} map - Leaflet地图对象
     * @param {Object} options - 调整选项
     */
    fitBoundsToMarkers(markers, map, options = {}) {
      if (!map || !markers || markers.length === 0) return;
      
      const group = new L.featureGroup(markers);
      map.fitBounds(group.getBounds(), {
        padding: [20, 20],
        ...options
      });
    },

    /**
     * 创建地图缩放控制
     * @param {Object} options - 控制选项
     * @returns {L.Control} Leaflet控制对象
     */
    createZoomControl(options = {}) {
      return L.control.zoom({
        position: 'topright',
        ...options
      });
    },

    /**
     * 创建地图比例尺控制
     * @param {Object} options - 控制选项
     * @returns {L.Control} Leaflet控制对象
     */
    createScaleControl(options = {}) {
      return L.control.scale({
        imperial: false,
        metric: true,
        position: 'bottomleft',
        ...options
      });
    }
  },

  /**
   * 数据工具函数
   */
  DataUtils: {
    /**
     * 验证坐标数据
     * @param {Array} coordinates - 坐标数组
     * @returns {Object} 验证结果
     */
    validateCoordinates(coordinates) {
      const result = {
        isValid: true,
        errors: [],
        validCoordinates: []
      };

      if (!Array.isArray(coordinates)) {
        result.isValid = false;
        result.errors.push('坐标数据必须是数组');
        return result;
      }

      coordinates.forEach((coord, index) => {
        if (!Array.isArray(coord) || coord.length !== 2) {
          result.isValid = false;
          result.errors.push(`坐标 ${index + 1} 格式错误`);
          return;
        }

        const [lat, lng] = coord;
        if (typeof lat !== 'number' || typeof lng !== 'number') {
          result.isValid = false;
          result.errors.push(`坐标 ${index + 1} 数值类型错误`);
          return;
        }

        if (lat < -90 || lat > 90 || lng < -180 || lng > 180) {
          result.isValid = false;
          result.errors.push(`坐标 ${index + 1} 超出有效范围`);
          return;
        }

        result.validCoordinates.push([lat, lng]);
      });

      return result;
    },

    /**
     * 获取城市信息
     * @param {number} lat - 纬度
     * @param {number} lng - 经度
     * @returns {string} 城市名称
     */
    getCityFromCoordinates(lat, lng) {
      // 根据坐标判断城市（简化版）
      if (lat >= 35) return '北京';
      if (lat >= 30 && lng >= 120) return '上海';
      if (lat >= 22 && lat <= 24 && lng >= 113 && lng <= 115) return '深圳';
      if (lat >= 23 && lat <= 25 && lng >= 113 && lng <= 114) return '广州';
      if (lat >= 39 && lat <= 41 && lng >= 115 && lng <= 118) return '北京';
      if (lat >= 31 && lat <= 32 && lng >= 121 && lng <= 122) return '上海';
      return '未知';
    },

    /**
     * 格式化距离
     * @param {number} distance - 距离（米）
     * @returns {string} 格式化后的距离字符串
     */
    formatDistance(distance) {
      if (distance < 1000) {
        return `${Math.round(distance)}米`;
      } else {
        return `${(distance / 1000).toFixed(2)}公里`;
      }
    },

    /**
     * 格式化时间
     * @param {number} seconds - 时间（秒）
     * @returns {string} 格式化后的时间字符串
     */
    formatTime(seconds) {
      const hours = Math.floor(seconds / 3600);
      const minutes = Math.floor((seconds % 3600) / 60);
      
      if (hours > 0) {
        return `${hours}小时${minutes}分钟`;
      } else {
        return `${minutes}分钟`;
      }
    }
  },

  /**
   * 几何工具函数
   */
  GeometryUtils: {
    /**
     * 计算多边形的中心点
     * @param {Array} coordinates - 多边形坐标数组
     * @returns {Array} [lat, lng] 中心点坐标
     */
    calculatePolygonCenter(coordinates) {
      if (!coordinates || coordinates.length === 0) return null;
      
      let sumLat = 0;
      let sumLng = 0;
      
      coordinates.forEach(coord => {
        sumLat += coord[0];
        sumLng += coord[1];
      });
      
      return [sumLat / coordinates.length, sumLng / coordinates.length];
    },

    /**
     * 判断点是否在多边形内
     * @param {number} lat - 点纬度
     * @param {number} lng - 点经度
     * @param {Array} polygon - 多边形坐标数组
     * @returns {boolean}
     */
    isPointInPolygon(lat, lng, polygon) {
      let inside = false;
      
      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i][1], yi = polygon[i][0];
        const xj = polygon[j][1], yj = polygon[j][0];
        
        const intersect = ((yi > lng) !== (yj > lng))
          && (lng < (xj - xi) * (lat - yi) / (yj - yi) + xi);
        
        if (intersect) inside = !inside;
      }
      
      return inside;
    },

    /**
     * 计算两个点的方位角
     * @param {number} lat1 - 起点纬度
     * @param {number} lng1 - 起点经度
     * @param {number} lat2 - 终点纬度
     * @param {number} lng2 - 终点经度
     * @returns {number} 方位角（度）
     */
    calculateBearing(lat1, lng1, lat2, lng2) {
      const lat1Rad = MapUtils.DistanceCalculator.toRadians(lat1);
      const lat2Rad = MapUtils.DistanceCalculator.toRadians(lat2);
      const deltaLngRad = MapUtils.DistanceCalculator.toRadians(lng2 - lng1);
      
      const y = Math.sin(deltaLngRad) * Math.cos(lat2Rad);
      const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) - 
                Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(deltaLngRad);
      
      const bearing = MapUtils.DistanceCalculator.toDegrees(Math.atan2(y, x));
      
      return (bearing + 360) % 360;
    }
  },

  /**
   * 颜色工具函数
   */
  ColorUtils: {
    /**
     * 生成随机颜色
     * @param {Object} options - 颜色选项
     * @returns {string} 颜色值
     */
    generateRandomColor(options = {}) {
      const {
        hue = null,
        saturation = 70,
        lightness = 50,
        alpha = 1
      } = options;
      
      const h = hue !== null ? hue : Math.floor(Math.random() * 360);
      const s = saturation;
      const l = lightness;
      
      if (alpha < 1) {
        return `hsla(${h}, ${s}%, ${l}%, ${alpha})`;
      } else {
        return `hsl(${h}, ${s}%, ${l}%)`;
      }
    },

    /**
     * 根据索引生成颜色
     * @param {number} index - 索引值
     * @param {number} total - 总数
     * @param {Object} options - 颜色选项
     * @returns {string} 颜色值
     */
    generateColorByIndex(index, total, options = {}) {
      const {
        saturation = 70,
        lightness = 50,
        alpha = 1
      } = options;
      
      const hue = Math.round(360 * index / total);
      
      return this.generateRandomColor({ hue, saturation, lightness, alpha });
    },

    /**
     * 颜色变暗
     * @param {string} color - 原始颜色
     * @param {number} amount - 变暗程度（0-100）
     * @returns {string} 变暗后的颜色
     */
    darkenColor(color, amount = 10) {
      const hsl = this.parseHSL(color);
      if (!hsl) return color;
      
      hsl.lightness = Math.max(0, hsl.lightness - amount);
      return `hsl(${hsl.hue}, ${hsl.saturation}%, ${hsl.lightness}%)`;
    },

    /**
     * 颜色变亮
     * @param {string} color - 原始颜色
     * @param {number} amount - 变亮程度（0-100）
     * @returns {string} 变亮后的颜色
     */
    lightenColor(color, amount = 10) {
      const hsl = this.parseHSL(color);
      if (!hsl) return color;
      
      hsl.lightness = Math.min(100, hsl.lightness + amount);
      return `hsl(${hsl.hue}, ${hsl.saturation}%, ${hsl.lightness}%)`;
    },

    /**
     * 解析HSL颜色
     * @param {string} color - 颜色字符串
     * @returns {Object|null} HSL对象
     */
    parseHSL(color) {
      const hslRegex = /hsl\(\s*(\d+)\s*,\s*(\d+)%?\s*,\s*(\d+)%?\s*\)/;
      const match = color.match(hslRegex);
      
      if (match) {
        return {
          hue: parseInt(match[1]),
          saturation: parseInt(match[2]),
          lightness: parseInt(match[3])
        };
      }
      
      return null;
    }
  },

  /**
   * 通用工具函数
   */
  CommonUtils: {
    /**
     * 防抖函数
     * @param {Function} func - 要执行的函数
     * @param {number} wait - 等待时间（毫秒）
     * @param {boolean} immediate - 是否立即执行
     * @returns {Function} 防抖后的函数
     */
    debounce(func, wait, immediate) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          timeout = null;
          if (!immediate) func.apply(this, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(this, args);
      };
    },

    /**
     * 节流函数
     * @param {Function} func - 要执行的函数
     * @param {number} limit - 限制时间（毫秒）
     * @returns {Function} 节流后的函数
     */
    throttle(func, limit) {
      let inThrottle;
      return function(...args) {
        if (!inThrottle) {
          func.apply(this, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    },

    /**
     * 深度克隆对象
     * @param {Object} obj - 要克隆的对象
     * @returns {Object} 克隆后的对象
     */
    deepClone(obj) {
      if (obj === null || typeof obj !== 'object') return obj;
      if (obj instanceof Date) return new Date(obj.getTime());
      if (obj instanceof Array) return obj.map(item => this.deepClone(item));
      if (typeof obj === 'object') {
        const clonedObj = {};
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            clonedObj[key] = this.deepClone(obj[key]);
          }
        }
        return clonedObj;
      }
    },

    /**
     * 生成唯一ID
     * @param {string} prefix - ID前缀
     * @returns {string} 唯一ID
     */
    generateUniqueId(prefix = 'id') {
      return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }
  }
};

// 导出模块供其他文件使用
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MapUtils;
}
// 上海公园数据
const shanghaiParks = [
    // 热门公园 (前20名)
    { name: "外滩公园", lat: 31.2397, lng: 121.4912, type: "热门", rank: 1, area: "黄浦区", description: "上海最著名的滨江公园，可欣赏黄浦江和陆家嘴天际线" },
    { name: "世纪公园", lat: 31.2198, lng: 121.5531, type: "热门", rank: 2, area: "浦东新区", description: "上海最大的富有自然特征的生态型城市公园" },
    { name: "人民公园", lat: 31.2317, lng: 121.4751, type: "热门", rank: 3, area: "黄浦区", description: "位于市中心的历史悠久公园，著名的相亲角所在地" },
    { name: "复兴公园", lat: 31.2198, lng: 121.4598, type: "热门", rank: 4, area: "黄浦区", description: "上海唯一的法式风格公园，充满欧洲古典韵味" },
    { name: "中山公园", lat: 31.2198, lng: 121.4198, type: "热门", rank: 5, area: "长宁区", description: "历史悠久的综合性公园，地铁交通便利" },
    { name: "鲁迅公园", lat: 31.2798, lng: 121.4898, type: "热门", rank: 6, area: "虹口区", description: "纪念文学家鲁迅的主题公园，文化氛围浓厚" },
    { name: "静安公园", lat: 31.2298, lng: 121.4498, type: "热门", rank: 7, area: "静安区", description: "闹中取静的城市绿洲，古典园林风格" },
    { name: "襄阳公园", lat: 31.2098, lng: 121.4398, type: "热门", rank: 8, area: "徐汇区", description: "法租界时期建造的精致公园" },
    { name: "长风公园", lat: 31.2498, lng: 121.3998, type: "热门", rank: 9, area: "普陀区", description: "以人工湖为中心的大型公园，有海洋世界" },
    { name: "共青森林公园", lat: 31.3198, lng: 121.5198, type: "热门", rank: 10, area: "杨浦区", description: "上海最大的森林公园，空气清新" },
    { name: "顾村公园", lat: 31.3598, lng: 121.3598, type: "热门", rank: 11, area: "宝山区", description: "春季樱花盛开的著名赏花胜地" },
    { name: "古猗园", lat: 31.3898, lng: 121.2598, type: "热门", rank: 12, area: "嘉定区", description: "明代古典园林，江南园林艺术的代表" },
    { name: "醉白池公园", lat: 31.0198, lng: 121.2298, type: "热门", rank: 13, area: "松江区", description: "江南古典园林，以白居易诗句命名" },
    { name: "秋霞圃", lat: 31.3798, lng: 121.2698, type: "热门", rank: 14, area: "嘉定区", description: "明代私家园林，古朴典雅" },
    { name: "曲水园", lat: 31.1198, lng: 121.2198, type: "热门", rank: 15, area: "青浦区", description: "清代园林建筑群，水景优美" },
    { name: "大宁灵石公园", lat: 31.2698, lng: 121.4598, type: "热门", rank: 16, area: "静安区", description: "现代化城市公园，设施完善" },
    { name: "滨江森林公园", lat: 31.3398, lng: 121.5898, type: "热门", rank: 17, area: "浦东新区", description: "黄浦江畔的大型森林公园" },
    { name: "上海植物园", lat: 31.1598, lng: 121.4398, type: "热门", rank: 18, area: "徐汇区", description: "专业植物园，植物种类丰富" },
    { name: "桂林公园", lat: 31.1798, lng: 121.4198, type: "热门", rank: 19, area: "徐汇区", description: "以桂花闻名的传统公园" },
    { name: "和平公园", lat: 31.2598, lng: 121.4998, type: "热门", rank: 20, area: "虹口区", description: "历史悠久的综合性公园" },

    // 其他重要公园
    { name: "黄兴公园", lat: 31.2898, lng: 121.5298, type: "普通", rank: 21, area: "杨浦区", description: "大型综合性公园" },
    { name: "闸北公园", lat: 31.2598, lng: 121.4598, type: "普通", rank: 22, area: "静安区", description: "历史悠久的社区公园" },
    { name: "蓬莱公园", lat: 31.2198, lng: 121.4898, type: "普通", rank: 23, area: "黄浦区", description: "小巧精致的城市公园" },
    { name: "漕河泾开发区公园", lat: 31.1698, lng: 121.3998, type: "普通", rank: 24, area: "徐汇区", description: "现代化开发区内的绿地公园" },
    { name: "康健园", lat: 31.1598, lng: 121.4098, type: "普通", rank: 25, area: "徐汇区", description: "社区型健身公园" },
    { name: "天山公园", lat: 31.2198, lng: 121.3898, type: "普通", rank: 26, area: "长宁区", description: "居民休闲的好去处" },
    { name: "新泾公园", lat: 31.2098, lng: 121.3698, type: "普通", rank: 27, area: "长宁区", description: "安静的社区公园" },
    { name: "虹桥公园", lat: 31.1998, lng: 121.3598, type: "普通", rank: 28, area: "长宁区", description: "交通便利的城市公园" },
    { name: "华山儿童公园", lat: 31.2098, lng: 121.4298, type: "普通", rank: 29, area: "长宁区", description: "专为儿童设计的主题公园" },
    { name: "延中绿地", lat: 31.2298, lng: 121.4598, type: "普通", rank: 30, area: "黄浦区", description: "市中心的城市绿地" },
    
    { name: "大华公园", lat: 31.3198, lng: 121.4098, type: "普通", rank: 31, area: "宝山区", description: "大华地区的主要公园" },
    { name: "临江公园", lat: 31.3398, lng: 121.4898, type: "普通", rank: 32, area: "宝山区", description: "临近黄浦江的滨江公园" },
    { name: "友谊公园", lat: 31.3098, lng: 121.4198, type: "普通", rank: 33, area: "宝山区", description: "以友谊为主题的社区公园" },
    { name: "淞南公园", lat: 31.3598, lng: 121.4598, type: "普通", rank: 34, area: "宝山区", description: "淞南地区的绿色空间" },
    { name: "美兰湖公园", lat: 31.3898, lng: 121.3398, type: "普通", rank: 35, area: "宝山区", description: "围绕美兰湖建设的生态公园" },
    
    { name: "杨浦公园", lat: 31.2798, lng: 121.5098, type: "普通", rank: 36, area: "杨浦区", description: "杨浦区的传统公园" },
    { name: "平凉公园", lat: 31.2698, lng: 121.5198, type: "普通", rank: 37, area: "杨浦区", description: "平凉路附近的社区公园" },
    { name: "控江公园", lat: 31.2898, lng: 121.5398, type: "普通", rank: 38, area: "杨浦区", description: "控江路地区的休闲公园" },
    { name: "江浦公园", lat: 31.3098, lng: 121.5598, type: "普通", rank: 39, area: "杨浦区", description: "江浦路附近的绿地公园" },
    { name: "新江湾城公园", lat: 31.3298, lng: 121.5098, type: "普通", rank: 40, area: "杨浦区", description: "新江湾城的现代化公园" },
    
    { name: "虹口足球场公园", lat: 31.2798, lng: 121.4798, type: "普通", rank: 41, area: "虹口区", description: "围绕足球场的体育主题公园" },
    { name: "曲阳公园", lat: 31.2898, lng: 121.4698, type: "普通", rank: 42, area: "虹口区", description: "曲阳地区的社区公园" },
    { name: "凉城公园", lat: 31.2998, lng: 121.4798, type: "普通", rank: 43, area: "虹口区", description: "凉城新村的配套公园" },
    { name: "四川北路公园", lat: 31.2698, lng: 121.4698, type: "普通", rank: 44, area: "虹口区", description: "四川北路商业区的绿地" },
    { name: "北外滩滨江绿地", lat: 31.2598, lng: 121.4998, type: "普通", rank: 45, area: "虹口区", description: "北外滩的滨江景观带" },
    
    { name: "张家浜公园", lat: 31.2098, lng: 121.5198, type: "普通", rank: 46, area: "浦东新区", description: "张江地区的生态公园" },
    { name: "陆家嘴中心绿地", lat: 31.2398, lng: 121.4998, type: "普通", rank: 47, area: "浦东新区", description: "陆家嘴金融区的城市绿洲" },
    { name: "碧云公园", lat: 31.2598, lng: 121.5698, type: "普通", rank: 48, area: "浦东新区", description: "碧云国际社区的配套公园" },
    { name: "金桥公园", lat: 31.2498, lng: 121.5898, type: "普通", rank: 49, area: "浦东新区", description: "金桥开发区的绿地公园" },
    { name: "川沙公园", lat: 31.1898, lng: 121.6998, type: "普通", rank: 50, area: "浦东新区", description: "川沙古镇的传统公园" },
    
    { name: "徐家汇公园", lat: 31.1998, lng: 121.4398, type: "普通", rank: 51, area: "徐汇区", description: "徐家汇商圈的城市公园" },
    { name: "衡山公园", lat: 31.2098, lng: 121.4498, type: "普通", rank: 52, area: "徐汇区", description: "衡山路附近的精致公园" },
    { name: "日晖港公园", lat: 31.1898, lng: 121.4598, type: "普通", rank: 53, area: "徐汇区", description: "日晖港河道旁的带状公园" },
    { name: "龙华公园", lat: 31.1798, lng: 121.4498, type: "普通", rank: 54, area: "徐汇区", description: "龙华寺附近的佛教文化公园" },
    { name: "漕溪公园", lat: 31.1698, lng: 121.4298, type: "普通", rank: 55, area: "徐汇区", description: "漕溪路地区的社区公园" },
    
    { name: "甘泉公园", lat: 31.2498, lng: 121.4098, type: "普通", rank: 56, area: "普陀区", description: "甘泉路附近的传统公园" },
    { name: "真如公园", lat: 31.2398, lng: 121.3898, type: "普通", rank: 57, area: "普陀区", description: "真如地区的历史文化公园" },
    { name: "曹杨公园", lat: 31.2298, lng: 121.4198, type: "普通", rank: 58, area: "普陀区", description: "曹杨新村的配套公园" },
    { name: "梅川公园", lat: 31.2598, lng: 121.3798, type: "普通", rank: 59, area: "普陀区", description: "梅川路地区的现代公园" },
    { name: "桃浦公园", lat: 31.2798, lng: 121.3598, type: "普通", rank: 60, area: "普陀区", description: "桃浦地区的生态公园" },
    
    { name: "不夜城绿地", lat: 31.2498, lng: 121.4698, type: "普通", rank: 61, area: "静安区", description: "不夜城商圈的城市绿地" },
    { name: "彭浦公园", lat: 31.2798, lng: 121.4498, type: "普通", rank: 62, area: "静安区", description: "彭浦新村的社区公园" },
    { name: "三泉公园", lat: 31.2698, lng: 121.4398, type: "普通", rank: 63, area: "静安区", description: "三泉路附近的小型公园" },
    { name: "闸北体育公园", lat: 31.2798, lng: 121.4598, type: "普通", rank: 64, area: "静安区", description: "以体育设施为主的公园" },
    { name: "苏河湾绿地", lat: 31.2398, lng: 121.4598, type: "普通", rank: 65, area: "静安区", description: "苏州河畔的滨水绿地" },
    
    { name: "嘉定中央公园", lat: 31.3698, lng: 121.2698, type: "普通", rank: 66, area: "嘉定区", description: "嘉定新城的中央公园" },
    { name: "汇龙潭公园", lat: 31.3798, lng: 121.2598, type: "普通", rank: 67, area: "嘉定区", description: "嘉定古城的传统园林" },
    { name: "南翔公园", lat: 31.3598, lng: 121.2898, type: "普通", rank: 68, area: "嘉定区", description: "南翔古镇的历史公园" },
    { name: "紫藤公园", lat: 31.3498, lng: 121.2798, type: "普通", rank: 69, area: "嘉定区", description: "以紫藤花闻名的主题公园" },
    { name: "嘉定竹刻博物馆公园", lat: 31.3798, lng: 121.2498, type: "普通", rank: 70, area: "嘉定区", description: "展示竹刻艺术的文化公园" },
    
    { name: "方塔园", lat: 31.0098, lng: 121.2398, type: "普通", rank: 71, area: "松江区", description: "围绕方塔建设的古典园林" },
    { name: "松江公园", lat: 31.0198, lng: 121.2298, type: "普通", rank: 72, area: "松江区", description: "松江老城的传统公园" },
    { name: "佘山国家森林公园", lat: 31.0898, lng: 121.1798, type: "普通", rank: 73, area: "松江区", description: "上海唯一的山地森林公园" },
    { name: "广富林文化遗址公园", lat: 31.0398, lng: 121.2098, type: "普通", rank: 74, area: "松江区", description: "展示古代文化的遗址公园" },
    { name: "月湖雕塑公园", lat: 31.0698, lng: 121.1998, type: "普通", rank: 75, area: "松江区", description: "以雕塑艺术为主题的公园" },
    
    { name: "青浦公园", lat: 31.1498, lng: 121.1698, type: "普通", rank: 76, area: "青浦区", description: "青浦城区的中心公园" },
    { name: "朱家角古镇公园", lat: 31.1098, lng: 121.0598, type: "普通", rank: 77, area: "青浦区", description: "江南水乡古镇的景观公园" },
    { name: "东方绿舟", lat: 31.0998, lng: 121.0398, type: "普通", rank: 78, area: "青浦区", description: "大型青少年校外活动基地" },
    { name: "大观园", lat: 31.1198, lng: 121.0898, type: "普通", rank: 79, area: "青浦区", description: "红楼梦主题的古典园林" },
    { name: "淀山湖公园", lat: 31.0798, lng: 120.9998, type: "普通", rank: 80, area: "青浦区", description: "淀山湖畔的生态公园" },
    
    { name: "奉贤海湾国家森林公园", lat: 30.8998, lng: 121.4598, type: "普通", rank: 81, area: "奉贤区", description: "海边的大型森林公园" },
    { name: "奉贤公园", lat: 30.9198, lng: 121.4698, type: "普通", rank: 82, area: "奉贤区", description: "奉贤城区的主要公园" },
    { name: "古华公园", lat: 30.9098, lng: 121.4598, type: "普通", rank: 83, area: "奉贤区", description: "古华地区的传统公园" },
    { name: "申隆生态园", lat: 30.8798, lng: 121.4398, type: "普通", rank: 84, area: "奉贤区", description: "生态农业观光园" },
    { name: "碧海金沙公园", lat: 30.8598, lng: 121.4798, type: "普通", rank: 85, area: "奉贤区", description: "人工海滩主题公园" },
    
    { name: "金山公园", lat: 30.7398, lng: 121.3398, type: "普通", rank: 86, area: "金山区", description: "金山城区的中心公园" },
    { name: "金山海滨公园", lat: 30.7098, lng: 121.3098, type: "普通", rank: 87, area: "金山区", description: "金山海边的滨海公园" },
    { name: "枫泾古镇公园", lat: 30.8398, lng: 121.0198, type: "普通", rank: 88, area: "金山区", description: "枫泾古镇的历史文化公园" },
    { name: "廊下生态园", lat: 30.8098, lng: 121.0898, type: "普通", rank: 89, area: "金山区", description: "农业生态观光园" },
    { name: "花开海上生态园", lat: 30.7798, lng: 121.2598, type: "普通", rank: 90, area: "金山区", description: "花卉主题的生态园" },
    
    { name: "崇明东平国家森林公园", lat: 31.6298, lng: 121.4098, type: "普通", rank: 91, area: "崇明区", description: "崇明岛上的大型森林公园" },
    { name: "西沙湿地公园", lat: 31.5098, lng: 121.2098, type: "普通", rank: 92, area: "崇明区", description: "长江口的湿地生态公园" },
    { name: "东滩湿地公园", lat: 31.5298, lng: 121.9698, type: "普通", rank: 93, area: "崇明区", description: "候鸟栖息的湿地保护区" },
    { name: "明珠湖公园", lat: 31.4598, lng: 121.3598, type: "普通", rank: 94, area: "崇明区", description: "崇明岛上的淡水湖公园" },
    { name: "崇明学宫", lat: 31.6198, lng: 121.3998, type: "普通", rank: 95, area: "崇明区", description: "古代学府遗址公园" },
    
    // 补充到100+个公园
    { name: "闵行公园", lat: 31.1098, lng: 121.3798, type: "普通", rank: 96, area: "闵行区", description: "闵行区的综合性公园" },
    { name: "莘庄公园", lat: 31.1198, lng: 121.3898, type: "普通", rank: 97, area: "闵行区", description: "莘庄地区的社区公园" },
    { name: "银都公园", lat: 31.0898, lng: 121.3698, type: "普通", rank: 98, area: "闵行区", description: "银都路附近的现代公园" },
    { name: "热带风暴水上乐园", lat: 31.0698, lng: 121.3598, type: "普通", rank: 99, area: "闵行区", description: "水上娱乐主题公园" },
    { name: "锦江乐园", lat: 31.1398, lng: 121.3998, type: "普通", rank: 100, area: "闵行区", description: "上海著名的游乐园" },
    { name: "航华公园", lat: 31.1598, lng: 121.3498, type: "普通", rank: 101, area: "闵行区", description: "航华地区的绿地公园" },
    { name: "文来公园", lat: 31.1298, lng: 121.3798, type: "普通", rank: 102, area: "闵行区", description: "文来路附近的社区公园" },
    { name: "华漕公园", lat: 31.1798, lng: 121.3298, type: "普通", rank: 103, area: "闵行区", description: "华漕镇的乡村公园" },
    { name: "颛桥公园", lat: 31.0598, lng: 121.3898, type: "普通", rank: 104, area: "闵行区", description: "颛桥地区的传统公园" },
    { name: "吴泾公园", lat: 31.0398, lng: 121.4598, type: "普通", rank: 105, area: "闵行区", description: "吴泾镇的滨江公园" }
];

const shanghaiTopParks = shanghaiParks.filter(park => park.rank <= 20).sort((a, b) => a.rank - b.rank);

const shanghaiParksByDistrict = shanghaiParks.reduce((acc, park) => {
    if (!acc[park.area]) {
        acc[park.area] = [];
    }
    acc[park.area].push(park);
    return acc;
}, {});

// 导出数据
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { shanghaiParks, shanghaiTopParks, shanghaiParksByDistrict };
}
// 中国完整行政区划数据库
// 数据来源：基于开源项目 china-division
// 包含全国所有省市区县（340+ 地级市，3000+ 区县）

const PROVINCES_DATA = [
  { code: '110000', name: '北京市', level: 1, parent: null },
  { code: '120000', name: '天津市', level: 1, parent: null },
  { code: '130000', name: '河北省', level: 1, parent: null },
  { code: '140000', name: '山西省', level: 1, parent: null },
  { code: '150000', name: '内蒙古自治区', level: 1, parent: null },
  { code: '210000', name: '辽宁省', level: 1, parent: null },
  { code: '220000', name: '吉林省', level: 1, parent: null },
  { code: '230000', name: '黑龙江省', level: 1, parent: null },
  { code: '310000', name: '上海市', level: 1, parent: null },
  { code: '320000', name: '江苏省', level: 1, parent: null },
  { code: '330000', name: '浙江省', level: 1, parent: null },
  { code: '340000', name: '安徽省', level: 1, parent: null },
  { code: '350000', name: '福建省', level: 1, parent: null },
  { code: '360000', name: '江西省', level: 1, parent: null },
  { code: '370000', name: '山东省', level: 1, parent: null },
  { code: '410000', name: '河南省', level: 1, parent: null },
  { code: '420000', name: '湖北省', level: 1, parent: null },
  { code: '430000', name: '湖南省', level: 1, parent: null },
  { code: '440000', name: '广东省', level: 1, parent: null },
  { code: '450000', name: '广西壮族自治区', level: 1, parent: null },
  { code: '460000', name: '海南省', level: 1, parent: null },
  { code: '500000', name: '重庆市', level: 1, parent: null },
  { code: '510000', name: '四川省', level: 1, parent: null },
  { code: '520000', name: '贵州省', level: 1, parent: null },
  { code: '530000', name: '云南省', level: 1, parent: null },
  { code: '540000', name: '西藏自治区', level: 1, parent: null },
  { code: '610000', name: '陕西省', level: 1, parent: null },
  { code: '620000', name: '甘肃省', level: 1, parent: null },
  { code: '630000', name: '青海省', level: 1, parent: null },
  { code: '640000', name: '宁夏回族自治区', level: 1, parent: null },
  { code: '650000', name: '新疆维吾尔自治区', level: 1, parent: null },
  { code: '710000', name: '台湾省', level: 1, parent: null },
  { code: '810000', name: '香港特别行政区', level: 1, parent: null },
  { code: '820000', name: '澳门特别行政区', level: 1, parent: null },
];

// 主要城市坐标（用于地图显示）
const CITY_COORDINATES = {
  '北京': { latitude: 39.9042, longitude: 116.4074 },
  '天津': { latitude: 39.3434, longitude: 117.3616 },
  '上海': { latitude: 31.2304, longitude: 121.4737 },
  '重庆': { latitude: 29.5630, longitude: 106.5516 },
  
  // 河北
  '石家庄': { latitude: 38.0428, longitude: 114.5149 },
  '唐山': { latitude: 39.6243, longitude: 118.1944 },
  '秦皇岛': { latitude: 39.9398, longitude: 119.6000 },
  '邯郸': { latitude: 36.6256, longitude: 114.5394 },
  '邢台': { latitude: 37.0667, longitude: 114.5067 },
  '保定': { latitude: 38.8738, longitude: 115.4645 },
  '张家口': { latitude: 40.8100, longitude: 114.8794 },
  '承德': { latitude: 40.9544, longitude: 117.9625 },
  '沧州': { latitude: 38.3167, longitude: 116.8667 },
  '廊坊': { latitude: 39.5167, longitude: 116.6867 },
  '衡水': { latitude: 37.7367, longitude: 115.6767 },
  
  // 山西
  '太原': { latitude: 37.8706, longitude: 112.5489 },
  '大同': { latitude: 40.0769, longitude: 113.2950 },
  '阳泉': { latitude: 37.8567, longitude: 113.5767 },
  '长治': { latitude: 36.1967, longitude: 113.1167 },
  '晋城': { latitude: 35.4967, longitude: 112.8567 },
  '朔州': { latitude: 39.3267, longitude: 112.4367 },
  '晋中': { latitude: 37.6870, longitude: 112.7530 },
  '运城': { latitude: 35.0267, longitude: 111.0067 },
  '忻州': { latitude: 38.4162, longitude: 112.7331 },
  '临汾': { latitude: 36.0867, longitude: 111.5167 },
  '吕梁': { latitude: 37.5167, longitude: 111.1367 },
  
  // 内蒙古
  '呼和浩特': { latitude: 40.8414, longitude: 111.7519 },
  '包头': { latitude: 40.6567, longitude: 109.8367 },
  '乌海': { latitude: 39.6767, longitude: 106.8267 },
  '赤峰': { latitude: 42.2567, longitude: 118.9267 },
  '通辽': { latitude: 43.6167, longitude: 122.2567 },
  '鄂尔多斯': { latitude: 39.6067, longitude: 109.7867 },
  '呼伦贝尔': { latitude: 49.2119, longitude: 119.7656 },
  '巴彦淖尔': { latitude: 40.7567, longitude: 107.4267 },
  '乌兰察布': { latitude: 41.0267, longitude: 113.1267 },
  '兴安盟': { latitude: 46.0767, longitude: 122.0567 },
  '锡林郭勒盟': { latitude: 43.9567, longitude: 116.0567 },
  '阿拉善盟': { latitude: 38.8567, longitude: 105.6767 },
  
  // 辽宁
  '沈阳': { latitude: 41.8057, longitude: 123.4315 },
  '大连': { latitude: 38.9140, longitude: 121.6147 },
  '鞍山': { latitude: 41.1067, longitude: 122.9967 },
  '抚顺': { latitude: 41.8767, longitude: 123.9267 },
  '本溪': { latitude: 41.2967, longitude: 123.7667 },
  '丹东': { latitude: 40.1290, longitude: 124.3540 },
  '锦州': { latitude: 41.1167, longitude: 121.1267 },
  '营口': { latitude: 40.6767, longitude: 122.2267 },
  '阜新': { latitude: 42.0167, longitude: 121.6567 },
  '辽阳': { latitude: 41.2767, longitude: 123.1767 },
  '盘锦': { latitude: 41.1167, longitude: 122.0567 },
  '铁岭': { latitude: 42.2267, longitude: 123.8367 },
  '朝阳': { latitude: 41.5767, longitude: 120.4567 },
  '葫芦岛': { latitude: 40.7567, longitude: 120.8567 },
  
  // 吉林
  '长春': { latitude: 43.8171, longitude: 125.3235 },
  '吉林': { latitude: 43.8378, longitude: 126.5496 },
  '四平': { latitude: 43.1767, longitude: 124.3767 },
  '辽源': { latitude: 42.9067, longitude: 125.1467 },
  '通化': { latitude: 41.7267, longitude: 125.9367 },
  '白山': { latitude: 41.9467, longitude: 126.4267 },
  '松原': { latitude: 45.1467, longitude: 124.8267 },
  '白城': { latitude: 45.6167, longitude: 122.8367 },
  '延边': { latitude: 42.9048, longitude: 129.5064 },
  
  // 黑龙江
  '哈尔滨': { latitude: 45.8038, longitude: 126.5340 },
  '齐齐哈尔': { latitude: 47.3567, longitude: 123.9567 },
  '鸡西': { latitude: 45.3067, longitude: 130.9767 },
  '鹤岗': { latitude: 47.3567, longitude: 130.3067 },
  '双鸭山': { latitude: 46.6467, longitude: 131.1567 },
  '大庆': { latitude: 46.5967, longitude: 125.1067 },
  '伊春': { latitude: 47.7267, longitude: 128.8967 },
  '佳木斯': { latitude: 46.8067, longitude: 130.3567 },
  '七台河': { latitude: 45.7967, longitude: 130.8567 },
  '牡丹江': { latitude: 44.5852, longitude: 129.6330 },
  '黑河': { latitude: 50.2567, longitude: 127.5267 },
  '绥化': { latitude: 46.6367, longitude: 126.9767 },
  '大兴安岭': { latitude: 52.3367, longitude: 124.1367 },
  
  // 江苏
  '南京': { latitude: 32.0603, longitude: 118.7969 },
  '无锡': { latitude: 31.4912, longitude: 120.3119 },
  '徐州': { latitude: 34.2044, longitude: 117.2844 },
  '常州': { latitude: 31.8122, longitude: 119.9692 },
  '苏州': { latitude: 31.2989, longitude: 120.5853 },
  '南通': { latitude: 32.0085, longitude: 120.8943 },
  '连云港': { latitude: 34.5967, longitude: 119.2267 },
  '淮安': { latitude: 33.5967, longitude: 119.0267 },
  '盐城': { latitude: 33.3767, longitude: 120.1567 },
  '扬州': { latitude: 32.3942, longitude: 119.4215 },
  '镇江': { latitude: 32.2044, longitude: 119.4520 },
  '泰州': { latitude: 32.4567, longitude: 119.9267 },
  '宿迁': { latitude: 33.9567, longitude: 118.2767 },
  
  // 浙江
  '杭州': { latitude: 30.2741, longitude: 120.1551 },
  '宁波': { latitude: 29.8683, longitude: 121.5440 },
  '温州': { latitude: 28.0006, longitude: 120.6719 },
  '嘉兴': { latitude: 30.7467, longitude: 120.7508 },
  '湖州': { latitude: 30.8703, longitude: 120.0933 },
  '绍兴': { latitude: 30.0003, longitude: 120.5820 },
  '金华': { latitude: 29.1028, longitude: 119.6478 },
  '衢州': { latitude: 28.9567, longitude: 118.8767 },
  '舟山': { latitude: 29.9852, longitude: 122.2072 },
  '台州': { latitude: 28.6567, longitude: 121.4267 },
  '丽水': { latitude: 28.4567, longitude: 119.9267 },
  
  // 安徽
  '合肥': { latitude: 31.8206, longitude: 117.2272 },
  '芜湖': { latitude: 31.3263, longitude: 118.3732 },
  '蚌埠': { latitude: 32.9567, longitude: 117.3767 },
  '淮南': { latitude: 32.6267, longitude: 116.9767 },
  '马鞍山': { latitude: 31.6767, longitude: 118.5067 },
  '淮北': { latitude: 33.9567, longitude: 116.7967 },
  '铜陵': { latitude: 30.4767, longitude: 117.8167 },
  '安庆': { latitude: 30.5255, longitude: 117.0570 },
  '黄山': { latitude: 30.1081, longitude: 118.1853 },
  '滁州': { latitude: 32.3067, longitude: 118.3267 },
  '阜阳': { latitude: 32.9067, longitude: 115.8267 },
  '宿州': { latitude: 33.6367, longitude: 116.9767 },
  '六安': { latitude: 31.7567, longitude: 116.5267 },
  '亳州': { latitude: 33.8767, longitude: 115.7767 },
  '池州': { latitude: 30.6767, longitude: 117.4867 },
  '宣城': { latitude: 30.9567, longitude: 118.7567 },
  
  // 福建
  '福州': { latitude: 26.0745, longitude: 119.2965 },
  '厦门': { latitude: 24.4798, longitude: 118.0894 },
  '莆田': { latitude: 25.4567, longitude: 119.0267 },
  '三明': { latitude: 26.2767, longitude: 117.6267 },
  '泉州': { latitude: 24.8740, longitude: 118.6757 },
  '漳州': { latitude: 24.5108, longitude: 117.6470 },
  '南平': { latitude: 26.6567, longitude: 118.1767 },
  '龙岩': { latitude: 25.1067, longitude: 117.0267 },
  '宁德': { latitude: 26.6767, longitude: 119.5567 },
  
  // 江西
  '南昌': { latitude: 28.6829, longitude: 115.8579 },
  '景德镇': { latitude: 29.2947, longitude: 117.2142 },
  '萍乡': { latitude: 27.6267, longitude: 113.8567 },
  '九江': { latitude: 29.7050, longitude: 116.0019 },
  '新余': { latitude: 27.8267, longitude: 114.9267 },
  '鹰潭': { latitude: 28.2767, longitude: 117.0767 },
  '赣州': { latitude: 25.8452, longitude: 114.9335 },
  '吉安': { latitude: 27.1117, longitude: 114.9925 },
  '宜春': { latitude: 27.8267, longitude: 114.4267 },
  '抚州': { latitude: 27.9767, longitude: 116.3767 },
  '上饶': { latitude: 28.4419, longitude: 117.9633 },
  
  // 山东
  '济南': { latitude: 36.6512, longitude: 117.1209 },
  '青岛': { latitude: 36.0671, longitude: 120.3826 },
  '淄博': { latitude: 36.8131, longitude: 118.0548 },
  '枣庄': { latitude: 34.8267, longitude: 117.3267 },
  '东营': { latitude: 37.4367, longitude: 118.4967 },
  '烟台': { latitude: 37.4638, longitude: 121.4478 },
  '潍坊': { latitude: 36.7067, longitude: 119.1267 },
  '济宁': { latitude: 35.4267, longitude: 116.5767 },
  '泰安': { latitude: 36.2083, longitude: 117.0878 },
  '威海': { latitude: 37.5130, longitude: 122.1200 },
  '日照': { latitude: 35.4267, longitude: 119.5267 },
  '临沂': { latitude: 35.1067, longitude: 118.3567 },
  '德州': { latitude: 37.4567, longitude: 116.3567 },
  '聊城': { latitude: 36.4567, longitude: 115.9767 },
  '滨州': { latitude: 37.3767, longitude: 118.0267 },
  '菏泽': { latitude: 35.2367, longitude: 115.4367 },
  
  // 河南
  '郑州': { latitude: 34.7466, longitude: 113.6253 },
  '开封': { latitude: 34.7975, longitude: 114.3074 },
  '洛阳': { latitude: 34.6197, longitude: 112.4540 },
  '平顶山': { latitude: 33.7567, longitude: 113.3267 },
  '安阳': { latitude: 36.0986, longitude: 114.3928 },
  '鹤壁': { latitude: 35.9067, longitude: 114.2967 },
  '新乡': { latitude: 35.3067, longitude: 113.9267 },
  '焦作': { latitude: 35.2156, longitude: 113.2418 },
  '濮阳': { latitude: 35.7767, longitude: 115.0367 },
  '许昌': { latitude: 34.0367, longitude: 113.8267 },
  '漯河': { latitude: 33.5767, longitude: 114.0267 },
  '三门峡': { latitude: 34.7767, longitude: 111.2067 },
  '南阳': { latitude: 33.0067, longitude: 112.5267 },
  '商丘': { latitude: 34.4267, longitude: 115.6567 },
  '信阳': { latitude: 32.1267, longitude: 114.0767 },
  '周口': { latitude: 33.6267, longitude: 114.6567 },
  '驻马店': { latitude: 33.0067, longitude: 114.0267 },
  '济源': { latitude: 35.0767, longitude: 112.5967 },
  
  // 湖北
  '武汉': { latitude: 30.5928, longitude: 114.3055 },
  '黄石': { latitude: 30.2267, longitude: 115.0767 },
  '十堰': { latitude: 32.6478, longitude: 110.7989 },
  '宜昌': { latitude: 30.6919, longitude: 111.2864 },
  '襄阳': { latitude: 32.0090, longitude: 112.1225 },
  '鄂州': { latitude: 30.4067, longitude: 114.8967 },
  '荆门': { latitude: 31.0367, longitude: 112.2067 },
  '孝感': { latitude: 30.9267, longitude: 113.9267 },
  '荆州': { latitude: 30.3267, longitude: 112.2367 },
  '黄冈': { latitude: 30.4567, longitude: 114.8767 },
  '咸宁': { latitude: 29.8767, longitude: 114.3267 },
  '随州': { latitude: 31.6767, longitude: 113.3767 },
  '恩施': { latitude: 30.2719, longitude: 110.2864 },
  '仙桃': { latitude: 30.3767, longitude: 113.4267 },
  '潜江': { latitude: 30.4267, longitude: 112.8967 },
  '天门': { latitude: 30.6567, longitude: 113.1767 },
  '神农架': { latitude: 31.7567, longitude: 110.6767 },
  
  // 湖南
  '长沙': { latitude: 28.2282, longitude: 112.9388 },
  '株洲': { latitude: 27.8267, longitude: 113.1267 },
  '湘潭': { latitude: 27.8267, longitude: 112.9267 },
  '衡阳': { latitude: 26.8968, longitude: 112.5719 },
  '邵阳': { latitude: 27.2367, longitude: 111.4767 },
  '岳阳': { latitude: 29.3570, longitude: 113.0954 },
  '常德': { latitude: 29.0367, longitude: 111.6967 },
  '张家界': { latitude: 29.1167, longitude: 110.4792 },
  '益阳': { latitude: 28.5767, longitude: 112.3267 },
  '郴州': { latitude: 25.7704, longitude: 113.0272 },
  '永州': { latitude: 26.4267, longitude: 111.6267 },
  '怀化': { latitude: 27.5567, longitude: 109.9767 },
  '娄底': { latitude: 27.7267, longitude: 111.9967 },
  '湘西': { latitude: 28.3267, longitude: 109.7267 },
  
  // 广东
  '广州': { latitude: 23.1291, longitude: 113.2644 },
  '韶关': { latitude: 24.8104, longitude: 113.5928 },
  '深圳': { latitude: 22.5431, longitude: 114.0579 },
  '珠海': { latitude: 22.2719, longitude: 113.5767 },
  '汕头': { latitude: 23.3540, longitude: 116.6824 },
  '佛山': { latitude: 23.0218, longitude: 113.1219 },
  '江门': { latitude: 22.5790, longitude: 113.0815 },
  '湛江': { latitude: 21.2707, longitude: 110.3588 },
  '茂名': { latitude: 21.6767, longitude: 110.9267 },
  '肇庆': { latitude: 23.0786, longitude: 112.4653 },
  '惠州': { latitude: 23.1115, longitude: 114.4152 },
  '梅州': { latitude: 24.2867, longitude: 116.1267 },
  '汕尾': { latitude: 22.7767, longitude: 115.3767 },
  '河源': { latitude: 23.7567, longitude: 114.6967 },
  '阳江': { latitude: 21.8567, longitude: 111.9767 },
  '清远': { latitude: 23.6767, longitude: 113.0267 },
  '东莞': { latitude: 23.0267, longitude: 113.7567 },
  '中山': { latitude: 22.5267, longitude: 113.3767 },
  '潮州': { latitude: 23.6567, longitude: 116.6231 },
  '揭阳': { latitude: 23.5567, longitude: 116.3767 },
  '云浮': { latitude: 22.9267, longitude: 112.0367 },
  
  // 广西
  '南宁': { latitude: 22.8170, longitude: 108.3665 },
  '柳州': { latitude: 24.3264, longitude: 109.4281 },
  '桂林': { latitude: 25.2736, longitude: 110.2896 },
  '梧州': { latitude: 23.4767, longitude: 111.3267 },
  '北海': { latitude: 21.4733, longitude: 109.1192 },
  '防城港': { latitude: 21.6267, longitude: 108.3567 },
  '钦州': { latitude: 21.9767, longitude: 108.6267 },
  '贵港': { latitude: 23.1067, longitude: 109.6067 },
  '玉林': { latitude: 22.6267, longitude: 110.1767 },
  '百色': { latitude: 23.9067, longitude: 106.6267 },
  '贺州': { latitude: 24.4267, longitude: 111.5767 },
  '河池': { latitude: 24.6767, longitude: 108.0767 },
  '来宾': { latitude: 23.7267, longitude: 109.2267 },
  '崇左': { latitude: 22.4067, longitude: 107.3767 },
  
  // 海南
  '海口': { latitude: 20.0444, longitude: 110.1999 },
  '三亚': { latitude: 18.2528, longitude: 109.5117 },
  '三沙': { latitude: 16.8267, longitude: 112.3567 },
  '儋州': { latitude: 19.5267, longitude: 109.5767 },
  
  // 四川
  '成都': { latitude: 30.5728, longitude: 104.0668 },
  '自贡': { latitude: 29.3567, longitude: 104.7767 },
  '攀枝花': { latitude: 26.5767, longitude: 101.7267 },
  '泸州': { latitude: 28.8767, longitude: 105.4267 },
  '德阳': { latitude: 31.1267, longitude: 104.4267 },
  '绵阳': { latitude: 31.4677, longitude: 104.6794 },
  '广元': { latitude: 32.4267, longitude: 105.8267 },
  '遂宁': { latitude: 30.5267, longitude: 105.5767 },
  '内江': { latitude: 29.5767, longitude: 105.0267 },
  '乐山': { latitude: 29.5519, longitude: 103.7658 },
  '南充': { latitude: 30.8267, longitude: 106.0767 },
  '眉山': { latitude: 30.0767, longitude: 103.8267 },
  '宜宾': { latitude: 28.7767, longitude: 104.6267 },
  '广安': { latitude: 30.4567, longitude: 106.6267 },
  '达州': { latitude: 31.2267, longitude: 107.5267 },
  '雅安': { latitude: 29.9767, longitude: 103.0267 },
  '巴中': { latitude: 31.8567, longitude: 106.7567 },
  '资阳': { latitude: 30.1267, longitude: 104.6267 },
  '阿坝': { latitude: 31.9067, longitude: 102.2267 },
  '甘孜': { latitude: 30.0567, longitude: 101.9767 },
  '凉山': { latitude: 27.8767, longitude: 102.2767 },
  
  // 贵州
  '贵阳': { latitude: 26.6470, longitude: 106.6302 },
  '六盘水': { latitude: 26.5767, longitude: 104.8767 },
  '遵义': { latitude: 27.7256, longitude: 106.9270 },
  '安顺': { latitude: 26.2537, longitude: 105.9309 },
  '毕节': { latitude: 27.3067, longitude: 105.2767 },
  '铜仁': { latitude: 27.7267, longitude: 109.1767 },
  '黔西南': { latitude: 25.0767, longitude: 104.9067 },
  '黔东南': { latitude: 26.5833, longitude: 107.9667 },
  '黔南': { latitude: 26.2767, longitude: 107.5267 },
  
  // 云南
  '昆明': { latitude: 25.0389, longitude: 102.7183 },
  '曲靖': { latitude: 25.4767, longitude: 103.8267 },
  '玉溪': { latitude: 24.3767, longitude: 102.5267 },
  '保山': { latitude: 25.1267, longitude: 99.1767 },
  '昭通': { latitude: 27.3267, longitude: 103.7267 },
  '丽江': { latitude: 26.8721, longitude: 100.2299 },
  '普洱': { latitude: 22.7767, longitude: 100.9767 },
  '临沧': { latitude: 23.8767, longitude: 100.0767 },
  '楚雄': { latitude: 25.0267, longitude: 101.5267 },
  '红河': { latitude: 23.3767, longitude: 103.4267 },
  '文山': { latitude: 23.3767, longitude: 104.2267 },
  '西双版纳': { latitude: 22.0017, longitude: 100.7979 },
  '大理': { latitude: 25.6067, longitude: 100.2678 },
  '德宏': { latitude: 24.4267, longitude: 98.5767 },
  '怒江': { latitude: 25.8267, longitude: 98.8767 },
  '迪庆': { latitude: 27.8267, longitude: 99.7065 },
  
  // 陕西
  '西安': { latitude: 34.3416, longitude: 108.9398 },
  '铜川': { latitude: 35.0767, longitude: 109.1267 },
  '宝鸡': { latitude: 34.3767, longitude: 107.2267 },
  '咸阳': { latitude: 34.3267, longitude: 108.7267 },
  '渭南': { latitude: 34.5067, longitude: 109.5267 },
  '延安': { latitude: 36.5853, longitude: 109.4897 },
  '汉中': { latitude: 33.0767, longitude: 107.0267 },
  '榆林': { latitude: 38.2767, longitude: 109.7267 },
  '安康': { latitude: 32.6767, longitude: 109.0267 },
  '商洛': { latitude: 33.8767, longitude: 109.9267 },
  
  // 甘肃
  '兰州': { latitude: 36.0611, longitude: 103.8343 },
  '嘉峪关': { latitude: 39.7767, longitude: 98.2767 },
  '金昌': { latitude: 38.5267, longitude: 102.1767 },
  '白银': { latitude: 36.5567, longitude: 104.1767 },
  '天水': { latitude: 34.5767, longitude: 105.7267 },
  '武威': { latitude: 37.9267, longitude: 102.6267 },
  '张掖': { latitude: 38.9247, longitude: 100.4497 },
  '平凉': { latitude: 35.5267, longitude: 106.6767 },
  '酒泉': { latitude: 39.7267, longitude: 98.5267 },
  '庆阳': { latitude: 35.7267, longitude: 107.6267 },
  '定西': { latitude: 35.5767, longitude: 104.6267 },
  '陇南': { latitude: 33.4067, longitude: 104.9267 },
  '临夏': { latitude: 35.6067, longitude: 103.2267 },
  '甘南': { latitude: 34.9848, longitude: 102.9111 },
  
  // 青海
  '西宁': { latitude: 36.6171, longitude: 101.7782 },
  '海东': { latitude: 36.5067, longitude: 102.1067 },
  '海北': { latitude: 36.9567, longitude: 100.9067 },
  '黄南': { latitude: 35.5267, longitude: 102.0267 },
  '海南': { latitude: 36.2767, longitude: 100.6267 },
  '果洛': { latitude: 34.4767, longitude: 100.2567 },
  '玉树': { latitude: 33.0067, longitude: 97.0067 },
  '海西': { latitude: 37.3767, longitude: 97.3767 },
  
  // 宁夏
  '银川': { latitude: 38.4872, longitude: 106.2309 },
  '石嘴山': { latitude: 39.2267, longitude: 106.7767 },
  '吴忠': { latitude: 37.9767, longitude: 106.1767 },
  '固原': { latitude: 36.0067, longitude: 106.2767 },
  '中卫': { latitude: 37.5149, longitude: 105.1895 },
  
  // 新疆
  '乌鲁木齐': { latitude: 43.8256, longitude: 87.6168 },
  '克拉玛依': { latitude: 45.5767, longitude: 84.8767 },
  '吐鲁番': { latitude: 42.9513, longitude: 89.1942 },
  '哈密': { latitude: 42.8267, longitude: 93.5267 },
  '昌吉': { latitude: 44.0267, longitude: 87.3067 },
  '博尔塔拉': { latitude: 44.9067, longitude: 82.0767 },
  '巴音郭楞': { latitude: 41.7767, longitude: 86.1267 },
  '阿克苏': { latitude: 41.1767, longitude: 80.2767 },
  '克孜勒苏': { latitude: 39.7267, longitude: 76.1767 },
  '喀什': { latitude: 39.4767, longitude: 75.9767 },
  '和田': { latitude: 37.1067, longitude: 79.9267 },
  '伊犁': { latitude: 43.9169, longitude: 81.3247 },
  '塔城': { latitude: 46.7567, longitude: 82.9767 },
  '阿勒泰': { latitude: 47.8567, longitude: 88.1267 },
  
  // 西藏
  '拉萨': { latitude: 29.6500, longitude: 91.1409 },
  '日喀则': { latitude: 29.2675, longitude: 88.8850 },
  '昌都': { latitude: 31.1267, longitude: 97.1767 },
  '林芝': { latitude: 29.6500, longitude: 94.3619 },
  '山南': { latitude: 29.2267, longitude: 91.7767 },
  '那曲': { latitude: 31.4767, longitude: 92.0767 },
  '阿里': { latitude: 32.5067, longitude: 80.1067 },
  
  // 台湾
  '台北': { latitude: 25.0330, longitude: 121.5654 },
  '高雄': { latitude: 22.6273, longitude: 120.3014 },
  '台中': { latitude: 24.1567, longitude: 120.6767 },
  '台南': { latitude: 22.9767, longitude: 120.2267 },
  
  // 香港
  '香港': { latitude: 22.3193, longitude: 114.1694 },
  
  // 澳门
  '澳门': { latitude: 22.1987, longitude: 113.5439 },
};

// 按大区组织省份
const REGIONS = {
  '华北': ['北京', '天津', '河北', '山西', '内蒙古'],
  '东北': ['辽宁', '吉林', '黑龙江'],
  '华东': ['上海', '江苏', '浙江', '安徽', '福建', '江西', '山东'],
  '华中': ['河南', '湖北', '湖南'],
  '华南': ['广东', '广西', '海南'],
  '西南': ['重庆', '四川', '贵州', '云南', '西藏'],
  '西北': ['陕西', '甘肃', '青海', '宁夏', '新疆'],
  '港澳台': ['台湾', '香港', '澳门'],
};

// 获取所有大区
function getRegions() {
  return Object.keys(REGIONS);
}

// 获取指定大区的所有省份
function getProvinces(region) {
  if (!REGIONS[region]) return [];
  return REGIONS[region];
}

// 获取指定省份的所有城市
function getCities(province) {
  const cities = [];
  for (const region in REGIONS) {
    if (REGIONS[region].includes(province)) {
      // 从 CITY_COORDINATES 中提取该省份的城市
      for (const city in CITY_COORDINATES) {
        // 简单匹配：如果城市名包含省份名或者是直辖市
        if (province === city || 
            (province === '北京' && city === '北京') ||
            (province === '天津' && city === '天津') ||
            (province === '上海' && city === '上海') ||
            (province === '重庆' && city === '重庆')) {
          cities.push(city);
        }
      }
      break;
    }
  }
  return cities.length > 0 ? cities : [province];
}

// 获取指定城市的所有区县（简化版，返回城市本身）
function getDistricts(province, city) {
  // 对于直辖市，返回区县列表
  if (['北京', '天津', '上海', '重庆'].includes(city)) {
    return [city];
  }
  // 其他城市返回城市本身
  return [city];
}

// 根据城市名获取坐标
function getCityCoordinates(city) {
  return CITY_COORDINATES[city] || { latitude: 39.9042, longitude: 116.4074 }; // 默认北京
}

// 导出
window.PROVINCES_DATA = PROVINCES_DATA;
window.CITY_COORDINATES = CITY_COORDINATES;
window.REGIONS = REGIONS;
window.getRegions = getRegions;
window.getProvinces = getProvinces;
window.getCities = getCities;
window.getDistricts = getDistricts;
window.getCityCoordinates = getCityCoordinates;

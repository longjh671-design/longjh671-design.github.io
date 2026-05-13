export interface Service {
  icon: string;
  title: string;
  description: string;
  price: string;
  features: string[];
}

export const services: Service[] = [
  {
    icon: 'heart',
    title: '婚礼跟拍',
    description: '全程记录婚礼的每一个动人瞬间，从晨妆到晚宴，捕捉最真实的情感流露。',
    price: '¥8,800起',
    features: ['12小时全程跟拍', '精修500+张照片', '精美电子相册', '婚礼预告片48h出片', '双机位拍摄'],
  },
  {
    icon: 'user',
    title: '个人写真',
    description: '量身定制的个人肖像拍摄，展现独特的个性与风格，适合纪念、自媒体等用途。',
    price: '¥2,800起',
    features: ['2小时拍摄', '3套造型', '精修30张', '室内/室外可选', '底片全送'],
  },
  {
    icon: 'camera',
    title: '商业摄影',
    description: '专业的产品、空间、活动拍摄，为品牌打造高品质的视觉内容。',
    price: '¥5,000起',
    features: ['产品/空间/活动', '精修按需', '商用授权', '快速交付', '可上门服务'],
  },
  {
    icon: 'building',
    title: '建筑空间',
    description: '建筑、室内、酒店空间的专业拍摄，呈现空间的设计美学与氛围。',
    price: '¥6,000起',
    features: ['专业广角设备', '自然光+布光', '精修30张', '航拍可选', '48h交付'],
  },
  {
    icon: 'video',
    title: '短片拍摄',
    description: '婚礼微电影、品牌短片、活动花絮等视频拍摄与剪辑服务。',
    price: '¥10,000起',
    features: ['4K画质', '专业收音', '调色+剪辑', '2-5分钟成片', '配乐授权'],
  },
  {
    icon: 'ring',
    title: '婚纱旅拍',
    description: '跟随你的脚步，在世界各地为你记录最美的婚纱照。',
    price: '¥15,000起',
    features: ['目的地拍摄', '全天跟拍', '精修80张', '2套婚纱造型', '旅行花絮视频'],
  },
];

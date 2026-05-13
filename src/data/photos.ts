export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  category: string;
}

export const categories = ['全部', '婚礼', '肖像', '风光', '生活', '商业'];

export const photos: Photo[] = [
  // Wedding
  { src: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800', width: 800, height: 1067, alt: '婚礼细节', category: '婚礼' },
  { src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800', width: 800, height: 534, alt: '婚礼仪式', category: '婚礼' },
  { src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800', width: 800, height: 533, alt: '婚礼花束', category: '婚礼' },
  { src: 'https://images.unsplash.com/photo-1529636798458-92182e662485?w=800', width: 800, height: 1000, alt: '新人特写', category: '婚礼' },
  { src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800', width: 800, height: 1067, alt: '婚礼场景', category: '婚礼' },

  // Portrait
  { src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800', width: 800, height: 1067, alt: '女性肖像', category: '肖像' },
  { src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800', width: 800, height: 1000, alt: '男性肖像', category: '肖像' },
  { src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800', width: 800, height: 1067, alt: '艺术肖像', category: '肖像' },
  { src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800', width: 800, height: 1000, alt: '街头肖像', category: '肖像' },
  { src: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=800', width: 800, height: 1067, alt: '自然光肖像', category: '肖像' },

  // Landscape
  { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', width: 800, height: 1000, alt: '山景', category: '风光' },
  { src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800', width: 800, height: 533, alt: '自然风光', category: '风光' },
  { src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800', width: 800, height: 534, alt: '湖泊', category: '风光' },
  { src: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800', width: 800, height: 450, alt: '秋色', category: '风光' },
  { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800', width: 800, height: 500, alt: '森林光影', category: '风光' },

  // Lifestyle
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800', width: 800, height: 1067, alt: '咖啡时光', category: '生活' },
  { src: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?w=800', width: 800, height: 533, alt: '聚会', category: '生活' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800', width: 800, height: 533, alt: '餐厅', category: '生活' },
  { src: 'https://images.unsplash.com/photo-1494390248081-4e521a5940db?w=800', width: 800, height: 1067, alt: '花艺生活', category: '生活' },

  // Commercial
  { src: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800', width: 800, height: 506, alt: '商业空间', category: '商业' },
  { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800', width: 800, height: 533, alt: '办公环境', category: '商业' },
  { src: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800', width: 800, height: 534, alt: '建筑室内', category: '商业' },
  { src: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800', width: 800, height: 533, alt: '商务会议', category: '商业' },
];

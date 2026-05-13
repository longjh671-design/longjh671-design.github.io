export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  cover: string;
  date: string;
  category: string;
  file: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'choose-wedding-photographer',
    title: '如何为你的婚礼选择合适的摄影师',
    excerpt: '婚礼是人生中最重要的时刻之一。选择一位与你审美契合的摄影师，是确保这些珍贵记忆被完美记录的关键。',
    cover: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
    date: '2024-12-15',
    category: '婚礼摄影',
    file: 'post-1.md',
  },
  {
    slug: 'light-is-soul-of-photography',
    title: '光线是摄影的灵魂',
    excerpt: '在摄影中，光线不仅仅是照亮被摄体的工具——它是氛围、情感和故事的载体。',
    cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    date: '2024-11-28',
    category: '摄影技巧',
    file: 'post-2.md',
  },
  {
    slug: 'iceland-travel-photography',
    title: '环球旅拍：冰岛的极致风光',
    excerpt: '冰岛，一个仿佛来自另一个星球的国度。冰川、火山、瀑布、黑沙滩——这里的每一处风景都值得被记录。',
    cover: 'https://images.unsplash.com/photo-1476610182048-b716b8515aae?w=800&q=80',
    date: '2024-10-20',
    category: '旅拍日记',
    file: 'post-3.md',
  },
];

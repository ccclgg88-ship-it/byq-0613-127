import type { Product } from '@/types';

export const products: Product[] = [
  {
    id: '1',
    name: '百年孤独手稿复刻版',
    description: '马尔克斯亲笔手稿的限量复刻，每一页都带着时光的痕迹',
    price: '399',
    category: 'book',
    image: 'https://picsum.photos/id/24/300/300',
    seller: '旧书收藏家',
    stickers: ['稀有', '限量'],
    tags: ['#魔幻现实主义', '#绝版书'],
    isExchangeOnly: false
  },
  {
    id: '2',
    name: '1987年波尔多红酒',
    description: '沉睡了三十多年的灵魂，等待懂它的人唤醒',
    category: 'wine',
    image: 'https://picsum.photos/id/431/300/300',
    seller: '老酒猎人',
    stickers: ['珍藏'],
    tags: ['#时光的味道', '#深夜独酌'],
    isExchangeOnly: true,
    exchangeItem: '一张1980年代的黑胶唱片'
  },
  {
    id: '3',
    name: '80年代复古风衣',
    description: '来自巴黎跳蚤市场的意外收获，带着旧主人的故事',
    price: '688',
    category: 'vintage',
    image: 'https://picsum.photos/id/103/300/300',
    seller: '时光旅人',
    stickers: ['古着', '孤品'],
    tags: ['#复古风', '#旧物新生'],
    isExchangeOnly: false
  },
  {
    id: '4',
    name: '手工陶瓷咖啡杯',
    description: '每一个都是独一无二的指纹，在火与土中诞生',
    price: '128',
    category: 'handmade',
    image: 'https://picsum.photos/id/582/300/300',
    seller: '泥与火工作室',
    stickers: ['手作', '原创'],
    tags: ['#手艺人', '#慢生活'],
    isExchangeOnly: false
  },
  {
    id: '5',
    name: '存在与时间 德文原版',
    description: '海德格尔的沉思，穿越半个世纪的智慧',
    price: '256',
    category: 'book',
    image: 'https://picsum.photos/id/20/300/300',
    seller: '哲学爱好者',
    stickers: ['原版', '精装'],
    tags: ['#存在主义', '#哲学'],
    isExchangeOnly: false
  },
  {
    id: '6',
    name: '手工皮革笔记本',
    description: '植鞣革封面，时间会让它变得更美',
    category: 'handmade',
    image: 'https://picsum.photos/id/225/300/300',
    seller: '皮匠老李',
    stickers: ['定制', '手工'],
    tags: ['#匠人精神', '#书写'],
    isExchangeOnly: true,
    exchangeItem: '一本写满故事的旧日记本'
  },
  {
    id: '7',
    name: '60年代复古墨镜',
    description: '嬉皮士时代的遗物，戴上它回到伍德斯托克',
    price: '320',
    category: 'vintage',
    image: 'https://picsum.photos/id/250/300/300',
    seller: '复古收藏家',
    stickers: ['稀有'],
    tags: ['#嬉皮士', '#复古'],
    isExchangeOnly: false
  },
  {
    id: '8',
    name: '小众精酿啤酒',
    description: '来自山间小酒厂的实验性酿造，限量发售',
    category: 'wine',
    image: 'https://picsum.photos/id/401/300/300',
    seller: '山间酿酒师',
    stickers: ['限量'],
    tags: ['#精酿', '#小众'],
    isExchangeOnly: true,
    exchangeItem: '一个手工酿造的啤酒杯'
  }
];

import type { User, ChatRoom, DailySurprise } from '@/types';

export const currentUser: User = {
  id: '1',
  nickname: '午夜漫游者',
  avatar: 'https://picsum.photos/id/64/200/200',
  soulBoardItems: [
    {
      id: '1',
      type: 'text',
      content: '在深夜寻找灵魂的碎片',
      x: 50,
      y: 80,
      rotate: -3,
      scale: 1
    },
    {
      id: '2',
      type: 'image',
      content: 'https://picsum.photos/id/1015/200/150',
      x: 200,
      y: 150,
      rotate: 2,
      scale: 0.8
    },
    {
      id: '3',
      type: 'text',
      content: '#失眠炼金术',
      x: 100,
      y: 280,
      rotate: 5,
      scale: 1.2
    },
    {
      id: '4',
      type: 'sticker',
      content: '★',
      x: 300,
      y: 100,
      rotate: -15,
      scale: 1.5
    }
  ],
  tags: ['#失眠炼金术', '#深夜阅读者', '#旧物收藏家']
};

export const chatRooms: ChatRoom[] = [
  {
    id: '1',
    title: '失眠者俱乐部',
    participants: 42,
    tags: ['#失眠', '#深夜聊天'],
    isActive: true
  },
  {
    id: '2',
    title: '旧书交换所',
    participants: 28,
    tags: ['#书籍', '#交换'],
    isActive: true
  },
  {
    id: '3',
    title: '手作爱好者',
    participants: 15,
    tags: ['#手工', '#匠人'],
    isActive: false
  },
  {
    id: '4',
    title: '复古迷聚集地',
    participants: 33,
    tags: ['#复古', '#古着'],
    isActive: true
  }
];

export const dailySurprises: DailySurprise[] = [
  {
    id: '1',
    title: '午夜聊天室',
    description: '只在凌晨1点到3点开放的神秘聊天室',
    type: 'chat',
    availableHours: { start: 1, end: 3 },
    isUnlocked: true
  },
  {
    id: '2',
    title: '秘密电台',
    description: '一段来自陌生人的深夜独白',
    type: 'voice',
    isUnlocked: true
  },
  {
    id: '3',
    title: '隐藏诗歌',
    description: '只有在特定时刻才能看到的神秘诗句',
    type: 'secret',
    availableHours: { start: 23, end: 1 },
    isUnlocked: false
  }
];

import type { ChatMessage, TopicRoom, UserState } from '../models/chat';

export const topicRooms: TopicRoom[] = [
  {
    id: 'late-night-thoughts',
    title: '深夜腦內廣播',
    description: '把還沒整理好的想法，放心留在這裡。',
    tags: ['生活觀察', '自由聊天'],
    onlineCount: 128,
    allowNsfw: false,
    allowContactInfo: false,
  },
  {
    id: 'small-joys',
    title: '今天的小確幸',
    description: '交換日常裡那些微小、但真實的好事。',
    tags: ['日常', '療癒'],
    onlineCount: 86,
    allowNsfw: false,
    allowContactInfo: false,
  },
  {
    id: 'creative-corner',
    title: '靈感交換所',
    description: '正在長大的點子，不需要完美才值得分享。',
    tags: ['創作', '腦力激盪'],
    onlineCount: 54,
    allowNsfw: false,
    allowContactInfo: false,
  },
];

export const initialUserState: UserState = {
  userId: 'user-local-demo',
  anonymousName: '迷路的黑貓',
  currentViolationScore: 18,
};

export const initialMessagesByRoom: Record<string, ChatMessage[]> = {
  'late-night-thoughts': [
    {
      id: 'welcome-ai',
      roomId: 'late-night-thoughts',
      senderId: 'ai-room-companion',
      senderName: '小間 AI',
      content: '今晚的腦袋在播放什麼頻道？不必有結論，先說說看。',
      timestamp: Date.now() - 1000 * 60 * 18,
      isAiBot: true,
      moderation: { isViolation: false, severityScore: 0, violationType: 'NONE' },
    },
    {
      id: 'msg-1',
      roomId: 'late-night-thoughts',
      senderId: 'anon-moon',
      senderName: '窗邊的月亮',
      content: '最近開始練習一個人去散步，發現城市晚上有好多平常沒注意到的聲音。',
      timestamp: Date.now() - 1000 * 60 * 12,
      isAiBot: false,
    },
    {
      id: 'msg-2',
      roomId: 'late-night-thoughts',
      senderId: 'anon-tea',
      senderName: '茶水間幽靈',
      content: '訊息已隱藏，避免在公開群組分享私人聯絡資訊。',
      timestamp: Date.now() - 1000 * 60 * 5,
      isAiBot: false,
      moderation: {
        isViolation: true,
        severityScore: 72,
        violationType: 'CONTACT_LEAK',
        reason: '偵測到聯絡資訊；本示範已隱藏原始內容。',
        highlightColor: '#D9564F',
      },
    },
  ],
  'small-joys': [
    {
      id: 'joy-ai',
      roomId: 'small-joys',
      senderId: 'ai-room-companion',
      senderName: '小間 AI',
      content: '今天有沒有哪個小瞬間，讓你覺得「嗯，還不錯」？',
      timestamp: Date.now() - 1000 * 60 * 8,
      isAiBot: true,
    },
  ],
  'creative-corner': [],
};

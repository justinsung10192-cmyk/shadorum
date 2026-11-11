export interface TopicRoom {
  id: string;
  title: string;
  description: string;
  tags: string[];
  onlineCount: number;
  allowNsfw: boolean;
  allowContactInfo: boolean;
}

export type ViolationType =
  | 'NONE'
  | 'OFF_TOPIC'
  | 'ILLEGAL'
  | 'NSFW_VIOLATION'
  | 'CONTACT_LEAK'
  | 'PROFANITY';

export interface ModerationMeta {
  isViolation: boolean;
  /** Severity score on a 0-100 scale. */
  severityScore: number;
  violationType: ViolationType;
  reason?: string;
  highlightColor?: string | null;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  avatarUrl?: string;
  content: string;
  timestamp: number;
  isAiBot: boolean;
  moderation?: ModerationMeta;
}

export interface UserState {
  userId: string;
  anonymousName: string;
  /** Current room violation score, clamped to 0-100. */
  currentViolationScore: number;
}

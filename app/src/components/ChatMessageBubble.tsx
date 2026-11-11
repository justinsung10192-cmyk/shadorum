import { StyleSheet, Text, View } from 'react-native';
import type { ChatMessage } from '../models/chat';

interface ChatMessageBubbleProps {
  message: ChatMessage;
  currentUserId: string;
}

export function ChatMessageBubble({ message, currentUserId }: ChatMessageBubbleProps) {
  const isMine = message.senderId === currentUserId;
  const moderation = message.moderation;
  const accentColor = moderation?.highlightColor ?? '#D9564F';

  return (
    <View style={[styles.row, isMine && styles.ownRow]}>
      <View style={styles.messageColumn}>
        <View style={styles.metaRow}>
          <Text style={[styles.sender, message.isAiBot && styles.aiSender]}>
            {message.isAiBot ? '✳  ' : ''}{message.senderName}
          </Text>
          <Text style={styles.time}>
            {new Date(message.timestamp).toLocaleTimeString('zh-TW', {
              hour: '2-digit',
              minute: '2-digit',
              hour12: false,
            })}
          </Text>
        </View>
        <View
          style={[
            styles.bubble,
            message.isAiBot && styles.aiBubble,
            isMine && styles.ownBubble,
            moderation?.isViolation && { borderLeftColor: accentColor },
          ]}
        >
          <Text style={[styles.content, isMine && styles.ownContent]}>{message.content}</Text>
        </View>
        {moderation?.isViolation && (
          <View style={[styles.notice, { borderColor: `${accentColor}40`, backgroundColor: `${accentColor}0D` }]}>
            <Text style={[styles.noticeTitle, { color: accentColor }]}>
              AI 審核標記 · {moderation.violationType.replaceAll('_', ' ')} · {moderation.severityScore}/100
            </Text>
            {moderation.reason ? <Text style={styles.noticeReason}>{moderation.reason}</Text> : null}
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: 15 },
  ownRow: { justifyContent: 'flex-end' },
  messageColumn: { maxWidth: '88%', minWidth: 120 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 5 },
  sender: { color: '#52635A', fontSize: 12, fontWeight: '700' },
  aiSender: { color: '#4C8060' },
  time: { color: '#A0AAA2', fontSize: 10 },
  bubble: { borderWidth: 1, borderColor: '#E8EDE7', borderLeftWidth: 3, borderLeftColor: 'transparent', borderRadius: 13, borderTopLeftRadius: 4, paddingHorizontal: 12, paddingVertical: 10, backgroundColor: '#FFFFFF' },
  aiBubble: { borderColor: '#DCEBDE', borderLeftColor: '#6A9E71', backgroundColor: '#F0F7F0' },
  ownBubble: { borderColor: '#DDEBE0', borderLeftColor: 'transparent', borderTopLeftRadius: 13, borderTopRightRadius: 4, backgroundColor: '#E9F3E9' },
  content: { color: '#34443A', fontSize: 13, lineHeight: 20 },
  ownContent: { color: '#2D5038' },
  notice: { marginTop: 6, padding: 8, borderWidth: 1, borderRadius: 8 },
  noticeTitle: { fontSize: 10, fontWeight: '700' },
  noticeReason: { marginTop: 3, color: '#7F8981', fontSize: 10, lineHeight: 15 },
});

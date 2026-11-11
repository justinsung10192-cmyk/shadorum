import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChatMessageBubble } from '../src/components/ChatMessageBubble';
import { MessageComposer } from '../src/components/MessageComposer';
import { RoomChip } from '../src/components/RoomChip';
import { SafetyScoreCard } from '../src/components/SafetyScoreCard';
import { initialMessagesByRoom, initialUserState, topicRooms } from '../src/data/mockChat';
import type { ChatMessage, ModerationMeta } from '../src/models/chat';

export default function ChatHomeScreen() {
  const [activeRoomId, setActiveRoomId] = useState(topicRooms[0].id);
  const [messagesByRoom, setMessagesByRoom] = useState<Record<string, ChatMessage[]>>(initialMessagesByRoom);
  const [scoresByRoom, setScoresByRoom] = useState<Record<string, number>>({
    'late-night-thoughts': initialUserState.currentViolationScore,
    'small-joys': 0,
    'creative-corner': 0,
  });
  const [draft, setDraft] = useState('');
  const activeRoom = topicRooms.find((room) => room.id === activeRoomId) ?? topicRooms[0];
  const messages = messagesByRoom[activeRoom.id] ?? [];
  const violationScore = scoresByRoom[activeRoom.id] ?? 0;

  function sendMessage() {
    const content = draft.trim();
    if (!content) return;

    const containsContactInfo = !activeRoom.allowContactInfo
      && /(?:\b09\d{2}[- ]?\d{3}[- ]?\d{3}\b|\b[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}\b)/i.test(content);
    const moderation: ModerationMeta = containsContactInfo
      ? {
          isViolation: true,
          severityScore: 72,
          violationType: 'CONTACT_LEAK',
          reason: '偵測到聯絡資訊；示範介面會隱藏原始內容。',
          highlightColor: '#D9564F',
        }
      : { isViolation: false, severityScore: 0, violationType: 'NONE', highlightColor: null };

    const message: ChatMessage = {
      id: `${activeRoom.id}-${Date.now()}`,
      roomId: activeRoom.id,
      senderId: initialUserState.userId,
      senderName: initialUserState.anonymousName,
      content: containsContactInfo ? '訊息已隱藏，避免在公開群組分享私人聯絡資訊。' : content,
      timestamp: Date.now(),
      isAiBot: false,
      moderation,
    };

    setMessagesByRoom((current) => ({
      ...current,
      [activeRoom.id]: [...(current[activeRoom.id] ?? []), message],
    }));
    if (containsContactInfo) {
      setScoresByRoom((current) => ({
        ...current,
        [activeRoom.id]: Math.min(100, (current[activeRoom.id] ?? 0) + 15),
      }));
    }
    setDraft('');
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}><Text style={styles.brandGlyph}>間</Text></View>
            <View>
              <Text style={styles.brandName}>共間</Text>
              <Text style={styles.brandCaption}>匿名主題聊天室</Text>
            </View>
          </View>
          <View style={styles.demoBadge}>
            <View style={styles.demoDot} />
            <Text style={styles.demoText}>AI 審核示範</Text>
          </View>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.roomRail}
          contentContainerStyle={styles.roomRailContent}
          accessibilityLabel="主題房間列表"
        >
          {topicRooms.map((room) => (
            <RoomChip
              key={room.id}
              room={room}
              selected={room.id === activeRoom.id}
              onPress={() => setActiveRoomId(room.id)}
            />
          ))}
        </ScrollView>

        <View style={styles.scoreWrap}>
          <SafetyScoreCard score={violationScore} anonymousName={initialUserState.anonymousName} />
        </View>

        <View style={styles.roomHeading}>
          <View style={styles.roomTitleRow}>
            <Text numberOfLines={1} style={styles.roomTitle}>{activeRoom.title}</Text>
            <View style={styles.onlinePill}><View style={styles.onlineDot} /><Text style={styles.onlineText}>{activeRoom.onlineCount}</Text></View>
          </View>
          <Text numberOfLines={2} style={styles.roomDescription}>{activeRoom.description}</Text>
          <View style={styles.tagRow}>
            {activeRoom.tags.map((tag) => <Text key={tag} style={styles.tag}>#{tag}</Text>)}
            <Text style={styles.ruleTag}>{activeRoom.allowNsfw ? '成人內容允許' : '不含成人內容'}</Text>
            <Text style={styles.ruleTag}>{activeRoom.allowContactInfo ? '可分享聯絡方式' : '隱藏聯絡資訊'}</Text>
          </View>
        </View>

        <View style={styles.reviewNotice}>
          <Text style={styles.reviewIcon}>✳</Text>
          <Text style={styles.reviewCopy}>前端審核示範<Text style={styles.reviewMuted}> · 真正判定需由安全服務提供</Text></Text>
        </View>

        <ScrollView
          style={styles.messageList}
          contentContainerStyle={styles.messageContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.dateDivider}><View style={styles.dividerLine} /><Text style={styles.dateText}>今天的對話</Text><View style={styles.dividerLine} /></View>
          {messages.map((message) => (
            <ChatMessageBubble key={message.id} message={message} currentUserId={initialUserState.userId} />
          ))}
          {messages.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyGlyph}>✳</Text>
              <Text style={styles.emptyTitle}>這裡還很安靜</Text>
              <Text style={styles.emptyText}>留下一句話，開始這個主題。</Text>
            </View>
          )}
        </ScrollView>

        <View style={styles.composerArea}>
          <MessageComposer value={draft} onChangeText={setDraft} onSend={sendMessage} />
          <Text style={styles.composerFootnote}>保持匿名 · 請勿分享可識別個人身分的資訊</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F3F6F1' },
  keyboardArea: { flex: 1 },
  header: { minHeight: 63, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 19 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandMark: { width: 37, height: 37, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: '#DDEBDD' },
  brandGlyph: { color: '#315B3B', fontSize: 17, fontWeight: '700' },
  brandName: { color: '#30463A', fontSize: 16, fontWeight: '700' },
  brandCaption: { marginTop: 1, color: '#929D94', fontSize: 9 },
  demoBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 9, paddingVertical: 6, borderWidth: 1, borderColor: '#E4EAE2', borderRadius: 20, backgroundColor: '#FBFCFA' },
  demoDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#8BAF74' },
  demoText: { color: '#78887B', fontSize: 9, fontWeight: '600' },
  roomRail: { maxHeight: 75, flexGrow: 0 },
  roomRailContent: { paddingHorizontal: 18, paddingVertical: 6 },
  scoreWrap: { paddingHorizontal: 18, paddingTop: 5, paddingBottom: 13 },
  roomHeading: { paddingHorizontal: 20, paddingBottom: 11 },
  roomTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  roomTitle: { flexShrink: 1, color: '#2F4436', fontSize: 19, fontWeight: '700' },
  onlinePill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 7, paddingVertical: 4, borderRadius: 10, backgroundColor: '#E8F1E7' },
  onlineDot: { width: 5, height: 5, borderRadius: 3, backgroundColor: '#68A373' },
  onlineText: { color: '#56805D', fontSize: 9, fontWeight: '700' },
  roomDescription: { marginTop: 4, color: '#859188', fontSize: 11, lineHeight: 16 },
  tagRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 5, marginTop: 8 },
  tag: { color: '#65856A', fontSize: 9, fontWeight: '600' },
  ruleTag: { overflow: 'hidden', paddingHorizontal: 6, paddingVertical: 3, borderRadius: 5, backgroundColor: '#EBEFE9', color: '#778279', fontSize: 8 },
  reviewNotice: { minHeight: 34, flexDirection: 'row', alignItems: 'center', gap: 7, marginHorizontal: 18, paddingHorizontal: 10, borderWidth: 1, borderColor: '#E5EBE2', borderRadius: 8, backgroundColor: '#F8FAF6' },
  reviewIcon: { color: '#77976A', fontSize: 13 },
  reviewCopy: { color: '#69816A', fontSize: 9, fontWeight: '700' },
  reviewMuted: { color: '#99A398', fontSize: 9, fontWeight: '400' },
  messageList: { flex: 1, marginTop: 10 },
  messageContent: { flexGrow: 1, paddingHorizontal: 19, paddingTop: 6, paddingBottom: 10 },
  dateDivider: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 16 },
  dividerLine: { height: 1, flex: 1, backgroundColor: '#E5EAE4' },
  dateText: { color: '#9BA49B', fontSize: 9 },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 40 },
  emptyGlyph: { color: '#85A77B', fontSize: 23 },
  emptyTitle: { marginTop: 8, color: '#536957', fontSize: 13, fontWeight: '700' },
  emptyText: { marginTop: 4, color: '#9BA59C', fontSize: 10 },
  composerArea: { paddingHorizontal: 17, paddingTop: 8, paddingBottom: 7, borderTopWidth: 1, borderTopColor: '#E8EDE6', backgroundColor: '#F8FAF7' },
  composerFootnote: { marginTop: 6, marginBottom: 2, color: '#A0AAA1', fontSize: 9, textAlign: 'center' },
});

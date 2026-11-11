import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

interface MessageComposerProps {
  value: string;
  onChangeText: (value: string) => void;
  onSend: () => void;
}

export function MessageComposer({ value, onChangeText, onSend }: MessageComposerProps) {
  return (
    <View style={styles.wrap}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSend}
        placeholder="匿名說點什麼..."
        placeholderTextColor="#A0AAA1"
        returnKeyType="send"
        blurOnSubmit={false}
        multiline
        maxLength={500}
        style={styles.input}
        accessibilityLabel="輸入匿名訊息"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="送出訊息"
        disabled={!value.trim()}
        onPress={onSend}
        style={({ pressed }) => [styles.sendButton, !value.trim() && styles.disabled, pressed && value.trim() && styles.pressed]}
      >
        <Text style={styles.sendText}>↑</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { minHeight: 54, flexDirection: 'row', alignItems: 'flex-end', gap: 9, padding: 7, borderWidth: 1, borderColor: '#E2E9E1', borderRadius: 16, backgroundColor: '#FFFFFF' },
  input: { maxHeight: 100, minHeight: 38, flex: 1, paddingHorizontal: 9, paddingTop: 9, paddingBottom: 7, color: '#33463A', fontSize: 13, lineHeight: 19 },
  sendButton: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 12, backgroundColor: '#356C48' },
  disabled: { backgroundColor: '#E8EEE7' },
  pressed: { opacity: 0.8, transform: [{ scale: 0.97 }] },
  sendText: { color: '#FFFFFF', fontSize: 20, fontWeight: '600' },
});

import { StyleSheet, Text, View } from 'react-native';

interface SafetyScoreCardProps {
  score: number;
  anonymousName: string;
}

export function SafetyScoreCard({ score, anonymousName }: SafetyScoreCardProps) {
  const safeScore = Math.max(0, Math.min(100, score));
  const scoreColor = safeScore >= 60 ? '#D9564F' : safeScore >= 30 ? '#C18A43' : '#5D9568';

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.identity}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{anonymousName.slice(-1)}</Text></View>
          <View>
            <Text style={styles.label}>你的匿名身份</Text>
            <Text style={styles.name}>{anonymousName}</Text>
          </View>
        </View>
        <View style={styles.scoreBlock}>
          <Text style={styles.label}>房間提醒分數</Text>
          <Text style={[styles.score, { color: scoreColor }]}>{safeScore}<Text style={styles.outOf}> / 100</Text></Text>
        </View>
      </View>
      <View style={styles.track}><View style={[styles.fill, { width: `${safeScore}%`, backgroundColor: scoreColor }]} /></View>
      <Text style={styles.caption}>僅用於本房間的示範狀態 · 不代表個人評價</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { padding: 13, borderWidth: 1, borderColor: '#E5EBE4', borderRadius: 14, backgroundColor: '#FFFFFF' },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  identity: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  avatar: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: '#E7F0E7' },
  avatarText: { color: '#477252', fontSize: 16, fontWeight: '700' },
  label: { color: '#95A096', fontSize: 9 },
  name: { marginTop: 2, color: '#33483A', fontSize: 12, fontWeight: '700' },
  scoreBlock: { alignItems: 'flex-end' },
  score: { marginTop: 1, fontSize: 16, fontWeight: '700' },
  outOf: { color: '#9BA59C', fontSize: 10, fontWeight: '500' },
  track: { height: 4, overflow: 'hidden', marginTop: 11, borderRadius: 2, backgroundColor: '#EDF1EC' },
  fill: { height: '100%', borderRadius: 2 },
  caption: { marginTop: 7, color: '#A0AAA1', fontSize: 9 },
});

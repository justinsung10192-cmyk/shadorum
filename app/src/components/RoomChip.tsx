import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { TopicRoom } from '../models/chat';

interface RoomChipProps {
  room: TopicRoom;
  selected: boolean;
  onPress: () => void;
}

export function RoomChip({ room, selected, onPress }: RoomChipProps) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, selected && styles.selectedChip]}>
      <View style={[styles.statusDot, selected && styles.selectedDot]} />
      <View style={styles.copy}>
        <Text numberOfLines={1} style={[styles.title, selected && styles.selectedTitle]}>{room.title}</Text>
        <Text style={styles.online}>{room.onlineCount} 人在線</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { width: 154, minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 9, marginRight: 8, paddingHorizontal: 11, paddingVertical: 9, borderWidth: 1, borderColor: '#E5EBE4', borderRadius: 12, backgroundColor: '#FFFFFF' },
  selectedChip: { borderColor: '#6A9C73', backgroundColor: '#EDF5EC' },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#B9C4BA' },
  selectedDot: { backgroundColor: '#5D9C6C' },
  copy: { minWidth: 0, flex: 1, gap: 3 },
  title: { color: '#68756B', fontSize: 11, fontWeight: '600' },
  selectedTitle: { color: '#315B3B' },
  online: { color: '#98A39A', fontSize: 9 },
});

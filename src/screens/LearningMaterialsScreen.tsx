import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { COLORS } from '../constants/Theme';
import { BurgerIcon } from '../components/CustomDrawer';

const FolderItem = ({ label, onPress }: { label: string, onPress: () => void }) => (
  <TouchableOpacity style={styles.folderContainer} onPress={onPress} activeOpacity={0.8}>
    <View style={styles.folderTab} />
    <View style={styles.folderBody}>
      <View style={styles.labelContainer}><Text style={styles.folderLabel}>{label}</Text></View>
      <Text style={styles.openText}>Tap to Open File</Text>
    </View>
  </TouchableOpacity>
);

export const LearningMaterialsScreen = () => {
  const navigation = useNavigation<any>();
  const openTopic = (topicId: string) => { navigation.navigate('LearningDetail', { topicId }); };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <BurgerIcon />
        <Text style={styles.headerTitle}>Learning Materials</Text>
        <View style={{ width: 44 }} />
      </View>
      <View style={styles.deskBackground}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.instructionText}>Select a file to study:</Text>
          <View style={styles.grid}>
            <FolderItem label="Intro to Accounting" onPress={() => openTopic('intro')} />
            <FolderItem label="Users of Accounting Info" onPress={() => openTopic('users')} />
            <FolderItem label="Concepts & Principles" onPress={() => openTopic('concepts')} />
            <FolderItem label="Accounting Equation" onPress={() => openTopic('equation')} />
            <FolderItem label="Major Accounts" onPress={() => openTopic('accounts')} />
            <FolderItem label="Books of Accounts" onPress={() => openTopic('books')} />
            
            {/* New Topics Added */}
            <FolderItem label="Trans. Analysis (P1)" onPress={() => openTopic('transactions1')} />
            <FolderItem label="Trans. & General Journal" onPress={() => openTopic('transactions2')} />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingVertical: 10, backgroundColor: COLORS.primary },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: 'white' },
  deskBackground: { flex: 1, backgroundColor: '#D1D5DB' },
  scrollContent: { padding: 20 },
  instructionText: { fontSize: 16, color: '#4B5563', marginBottom: 20, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  folderContainer: { width: '48%', marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 2, height: 4 }, shadowOpacity: 0.2, shadowRadius: 4, elevation: 5 },
  folderTab: { width: 60, height: 15, backgroundColor: '#D4B483', borderTopLeftRadius: 8, borderTopRightRadius: 8, marginBottom: -1 },
  folderBody: { backgroundColor: '#E8D5B5', padding: 15, height: 120, borderTopRightRadius: 8, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, borderTopLeftRadius: 0, justifyContent: 'space-between' },
  labelContainer: { backgroundColor: 'rgba(255,255,255,0.5)', padding: 8, borderRadius: 4 },
  folderLabel: { fontSize: 13, fontWeight: 'bold', color: '#5D4037', textTransform: 'uppercase' },
  openText: { fontSize: 10, color: '#8D6E63', alignSelf: 'flex-end', fontStyle: 'italic' },
});
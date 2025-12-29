import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NavigationProp, RouteProp } from '@react-navigation/native';
import { LEARNING_TOPICS } from '../data/LearningContent';
import { RootStackParamList } from '../Types';
import { COLORS } from '../constants/Theme';

type Props = { navigation: NavigationProp<RootStackParamList>; route: RouteProp<RootStackParamList, 'LearningDetail'>; };

const HighlightedText = ({ content }: { content: string }) => {
  const parts = content.split(/(\n)/g);
  return (
    <Text style={styles.docBody} selectable={true}>
      {parts.map((part, index) => {
        if (part === '\n') return <Text key={index}>{'\n'}</Text>;
        const isHeader = /^[0-9]\./.test(part.trim());
        return <Text key={index} style={isHeader ? styles.boldHeader : null}>{part}</Text>;
      })}
    </Text>
  );
};

export const LearningDetailScreen = ({ navigation, route }: Props) => {
  const { topicId } = route.params;
  const topic = LEARNING_TOPICS[topicId];
  if (!topic) return <SafeAreaView style={styles.container}><Text>Topic not found.</Text></SafeAreaView>;

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}><Text style={styles.backText}>← Back to Menu</Text></TouchableOpacity>
        <Text style={styles.headerTitle}>Learning Material</Text>
        <View style={{ width: 80 }} /> 
      </View>
      <View style={styles.deskBackground}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <View style={styles.folderTab}><Text style={styles.tabText}>TOPIC: {topicId.toUpperCase()}</Text></View>
          <View style={styles.folderBody}>
            <View style={styles.paperSheet}>
              <View style={styles.paperHeaderStrip} />
              <View style={styles.paperContent}>
                <Text style={styles.docTitle} selectable={true}>{topic.title.toUpperCase()}</Text>
                <View style={styles.divider} />
                <HighlightedText content={topic.content} />
                <View style={styles.docFooter}><Text style={styles.pageNumber}>Page 1 of 1</Text></View>
              </View>
            </View>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.primary }, 
  header: { height: 50, backgroundColor: COLORS.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 15 },
  backBtn: { padding: 5 },
  backText: { color: 'white', fontWeight: '600', fontSize: 14 },
  headerTitle: { color: 'white', fontSize: 16, fontWeight: 'bold', opacity: 0.9 },
  deskBackground: { flex: 1, backgroundColor: '#D1D5DB' },
  scrollContent: { padding: 20, paddingTop: 40, paddingBottom: 40 },
  folderTab: { backgroundColor: '#E8D5B5', width: 150, height: 35, marginBottom: -5, borderTopLeftRadius: 10, borderTopRightRadius: 10, paddingHorizontal: 15, justifyContent: 'center', shadowColor: '#000', shadowOpacity: 0.1, elevation: 3 },
  tabText: { color: '#5D4037', fontSize: 12, fontWeight: 'bold', letterSpacing: 0.5 },
  folderBody: { backgroundColor: '#E8D5B5', borderTopRightRadius: 10, borderBottomLeftRadius: 10, borderBottomRightRadius: 10, padding: 15, minHeight: 500, elevation: 6 },
  paperSheet: { backgroundColor: 'white', borderRadius: 2, flex: 1, elevation: 2, overflow: 'hidden' },
  paperHeaderStrip: { height: 6, backgroundColor: COLORS.primary, width: '100%' },
  paperContent: { padding: 25 },
  docTitle: { fontSize: 22, fontWeight: 'bold', color: COLORS.black, textAlign: 'center', marginBottom: 10, letterSpacing: 0.5, fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif' },
  divider: { height: 1, backgroundColor: '#ccc', width: '60%', alignSelf: 'center', marginBottom: 25 },
  docBody: { fontSize: 16, lineHeight: 26, color: '#333', textAlign: 'justify', fontFamily: Platform.OS === 'ios' ? 'Georgia' : 'serif' },
  boldHeader: { fontWeight: 'bold', color: COLORS.primary },
  docFooter: { marginTop: 40, borderTopWidth: 1, borderColor: '#eee', paddingTop: 10, alignItems: 'center' },
  pageNumber: { color: '#999', fontSize: 12, fontStyle: 'italic' },
});
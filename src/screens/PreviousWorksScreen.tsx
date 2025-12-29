import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWorksheet } from '../Store';
import { NavigationProp } from '@react-navigation/native';
import { COLORS } from '../constants/Theme';
import { RootStackParamList } from '../Types';

export const PreviousWorksScreen = ({ navigation }: { navigation: NavigationProp<RootStackParamList> }) => {
  const { savedWorksheets, loadWorksheet, deleteSavedWorksheet } = useWorksheet();
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');

  const sortedList = [...savedWorksheets].sort((a, b) => {
    if (sortBy === 'title') return (a.companyName || 'Untitled').localeCompare(b.companyName || 'Untitled');
    return b.dateCreated - a.dateCreated;
  });

  const handleOpen = (id: string) => { loadWorksheet(id); navigation.navigate('Journal'); };
  const handleDelete = (id: string) => {
    Alert.alert("Delete Worksheet", "Are you sure?", [{ text: "Cancel", style: "cancel" }, { text: "Delete", style: "destructive", onPress: () => deleteSavedWorksheet(id) }]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Previous Works</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}><Text style={styles.headerLink}>Back</Text></TouchableOpacity>
      </View>
      <View style={styles.sortContainer}>
        <Text style={styles.sortLabel}>SORT BY:</Text>
        <TouchableOpacity onPress={() => setSortBy('title')} style={styles.sortBtn}><Text style={[styles.sortBtnText, sortBy === 'title' && styles.activeSort]}>TITLE</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => setSortBy('date')} style={styles.sortBtn}><Text style={[styles.sortBtnText, sortBy === 'date' && styles.activeSort]}>DATE CREATED</Text></TouchableOpacity>
      </View>
      <FlatList data={sortedList} keyExtractor={item => item.id} contentContainerStyle={{ padding: 20 }} ListEmptyComponent={<Text style={styles.emptyText}>No saved worksheets found.</Text>} renderItem={({ item }) => (
        <TouchableOpacity style={styles.itemCard} onPress={() => handleOpen(item.id)} onLongPress={() => handleDelete(item.id)}>
          <View>
            <Text style={styles.itemTitle}>{item.companyName || "Untitled Worksheet"}</Text>
            <Text style={styles.itemDate}>{new Date(item.dateCreated).toLocaleDateString()}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      )} />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, padding: 15, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerTitle: { color: COLORS.link, fontSize: 18, fontWeight: 'bold' },
  headerLink: { color: COLORS.link, fontSize: 16 },
  sortContainer: { flexDirection: 'row', padding: 15, backgroundColor: COLORS.secondary, alignItems: 'center', borderBottomWidth: 1, borderColor: COLORS.border },
  sortLabel: { fontWeight: 'bold', marginRight: 10, color: COLORS.black },
  sortBtn: { marginRight: 15 },
  sortBtnText: { color: COLORS.grayDark, fontWeight: '600' },
  activeSort: { color: COLORS.primary, textDecorationLine: 'underline' },
  itemCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15, borderBottomWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.background },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: COLORS.black, marginBottom: 4 },
  itemDate: { fontSize: 12, color: COLORS.grayDark },
  arrow: { fontSize: 24, color: COLORS.grayMedium },
  emptyText: { textAlign: 'center', marginTop: 50, color: COLORS.grayMedium },
});
import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWorksheet } from '../Store';
import { postToLedger } from '../utils/LedgerHelpers';
import { LedgerAccountCard } from '../components/LedgerAccountCard';
import { NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../Types';
import { COLORS } from '../constants/Theme';

export const LedgerScreen = ({ navigation }: { navigation: NavigationProp<RootStackParamList> }) => {
  const { currentWorksheet } = useWorksheet();
  const ledgerAccounts = useMemo(() => postToLedger(currentWorksheet.rows), [currentWorksheet.rows]);

  const handleGoBack = () => {
    Alert.alert("Warning: Ledger Will Be Deleted", "Any Ledger already created from these entries will be deleted and must be generated again. Continue?",
      [{ text: "Cancel", style: "cancel" }, { text: "Yes, proceed", style: "destructive", onPress: () => navigation.goBack() }]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>General Ledger</Text>
        <Text style={styles.companyName}>{currentWorksheet.companyName || "Untitled Company"}</Text>
      </View>
      <View style={styles.content}>
        {ledgerAccounts.length === 0 ? (
          <View style={styles.emptyState}><Text style={styles.emptyText}>No posted entries found.</Text></View>
        ) : (
          <FlatList data={ledgerAccounts} keyExtractor={(item) => item.accountTitle} renderItem={({ item }) => <LedgerAccountCard account={item} />} contentContainerStyle={{ padding: 15, paddingBottom: 100 }} />
        )}
      </View>
      <View style={styles.footer}>
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}><Text style={styles.backButtonText}>GO BACK TO JOURNAL</Text></TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { backgroundColor: COLORS.primary, padding: 15, paddingBottom: 20, elevation: 4 },
  headerTitle: { color: COLORS.link, fontSize: 20, fontWeight: 'bold', marginBottom: 5 },
  companyName: { color: COLORS.secondary, fontSize: 14, opacity: 0.9 },
  content: { flex: 1, backgroundColor: COLORS.secondary },
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  emptyText: { fontSize: 18, fontWeight: 'bold', color: COLORS.grayDark },
  footer: { padding: 20, backgroundColor: COLORS.background, borderTopWidth: 1, borderColor: COLORS.border },
  backButton: { backgroundColor: COLORS.danger, padding: 15, borderRadius: 8, alignItems: 'center' },
  backButtonText: { color: COLORS.link, fontWeight: 'bold', fontSize: 16 },
});
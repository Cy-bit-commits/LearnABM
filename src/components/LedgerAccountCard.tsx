import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LedgerAccount } from '../Types';
import { COLORS } from '../constants/Theme';

interface Props { account: LedgerAccount; }

export const LedgerAccountCard = ({ account }: Props) => {
  const isDebitBalance = account.balance >= 0;
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{account.accountTitle}</Text>
        <Text style={styles.balance}>Bal: {Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })} {isDebitBalance ? '(Dr)' : '(Cr)'}</Text>
      </View>
      <View style={styles.tableHeader}>
        <Text style={[styles.colText, { flex: 1 }]}>Date</Text>
        <Text style={[styles.colText, { width: 40 }]}>Ref</Text>
        <Text style={[styles.colText, { width: 70 }]}>Debit</Text>
        <Text style={[styles.colText, { width: 70 }]}>Credit</Text>
      </View>
      {account.entries.map((entry) => (
        <View key={entry.id} style={styles.row}>
          <Text style={[styles.cell, { flex: 1 }]}>{entry.date}</Text>
          <Text style={[styles.cell, { width: 40 }]}>{entry.ref}</Text>
          <Text style={[styles.cell, { width: 70 }]}>{entry.debit ? parseFloat(entry.debit.replace(/,/g, '')).toLocaleString('en-US', {minimumFractionDigits: 2}) : '-'}</Text>
          <Text style={[styles.cell, { width: 70 }]}>{entry.credit ? parseFloat(entry.credit.replace(/,/g, '')).toLocaleString('en-US', {minimumFractionDigits: 2}) : '-'}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: COLORS.background, borderRadius: 8, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border, overflow: 'hidden', elevation: 2 },
  header: { backgroundColor: COLORS.primary, padding: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: COLORS.link, fontWeight: 'bold', fontSize: 16, textTransform: 'uppercase' },
  balance: { color: COLORS.link, fontWeight: '600', fontSize: 14, backgroundColor: 'rgba(0,0,0,0.1)', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4 },
  tableHeader: { flexDirection: 'row', backgroundColor: COLORS.tableHeader, paddingVertical: 10, borderBottomWidth: 1, borderColor: COLORS.border },
  colText: { textAlign: 'center', fontWeight: 'bold', fontSize: 12, color: COLORS.primary },
  row: { flexDirection: 'row', paddingVertical: 12, borderBottomWidth: 1, borderColor: COLORS.secondary },
  cell: { textAlign: 'center', fontSize: 12, color: COLORS.black },
});
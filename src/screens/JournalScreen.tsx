import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, Alert, Dimensions, Modal, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useWorksheet } from '../Store';
import { NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { COLORS } from '../constants/Theme';
import { JournalRow } from '../Types';
import { CHART_OF_ACCOUNTS } from '../data/ChartOfAccounts';

const { width } = Dimensions.get('window');
const DATE_WIDTH = width * 0.15;
const MONEY_WIDTH = width * 0.20;
const REF_WIDTH = width * 0.10;
const TITLE_WIDTH = width - (DATE_WIDTH + REF_WIDTH + (MONEY_WIDTH * 2)) - 30;

// 1. Helper: Format numbers with commas (e.g. 1,000.00)
const formatMoney = (value: string) => {
  if (!value) return "";
  // Remove existing commas to re-format
  const clean = value.replace(/,/g, '');
  const num = parseFloat(clean);
  if (isNaN(num)) return value;
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

// --- INTERNAL: ACCOUNT PICKER MODAL ---
const AccountPickerModal = ({ visible, onClose, onSelect }: { visible: boolean, onClose: () => void, onSelect: (account: string, code: string) => void }) => {
  const [searchText, setSearchText] = useState('');

  // Reset search when modal opens
  useEffect(() => {
    if (visible) setSearchText('');
  }, [visible]);

  // Filter accounts based on search
  const filteredAccounts = CHART_OF_ACCOUNTS.filter(acc => 
    acc.name.toLowerCase().includes(searchText.toLowerCase()) || 
    acc.code.includes(searchText)
  );

  return (
    <Modal visible={visible} animationType="fade" transparent>
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select or Type Account</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeBtnContainer}>
              <Text style={styles.closeBtn}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* Search / Custom Input Bar */}
          <View style={styles.searchContainer}>
            <TextInput 
              style={styles.searchInput}
              placeholder="Search or type explanation..."
              value={searchText}
              onChangeText={setSearchText}
              autoFocus={false} 
            />
          </View>

          <ScrollView style={styles.accountList} keyboardShouldPersistTaps="handled">
            {/* 4. Option to use custom text for explanations */}
            {searchText.length > 0 && (
              <TouchableOpacity 
                style={styles.customOption} 
                onPress={() => onSelect(searchText, "")}
              >
                <Text style={styles.customOptionText}>Use Explanation: "{searchText}"</Text>
                <Text style={styles.customPlus}>+</Text>
              </TouchableOpacity>
            )}

            {/* Standard List */}
            {filteredAccounts.map((acc, index) => (
              <TouchableOpacity key={index} style={styles.accountOption} onPress={() => onSelect(acc.name, acc.code)}>
                <View>
                  <Text style={styles.accountText}>{acc.name}</Text>
                  <Text style={styles.accountCode}>Code: {acc.code}</Text>
                </View>
              </TouchableOpacity>
            ))}
            
            {filteredAccounts.length === 0 && searchText.length === 0 && (
               <Text style={styles.emptyText}>No accounts found.</Text>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

// --- INTERNAL: ROW ITEM ---
const JournalRowItem = ({ 
  row, 
  prevRow,
  isLastRow, 
  index, 
  onOpenPicker 
}: { 
  row: JournalRow, 
  prevRow: JournalRow | null, 
  isLastRow: boolean, 
  index: number, 
  onOpenPicker: (rowId: string) => void 
}) => {
  const { updateRow, addRow, deleteRow } = useWorksheet();

  // 3. MUTUALLY EXCLUSIVE DEBIT/CREDIT
  const handleMoneyChange = (type: 'debit' | 'credit', val: string) => {
    // If typing in debit, clear credit (and vice versa)
    if (val !== "") {
      if (type === 'debit') updateRow(row.id, 'credit', "");
      else updateRow(row.id, 'debit', "");
    }
    updateRow(row.id, type, val);
    if (isLastRow) addRow();
  };

  const handleInputChange = (field: keyof JournalRow, value: string) => {
    updateRow(row.id, field, value);
    if (isLastRow && value.length > 0) addRow();
  };

  // 6. REF NUMBER VALIDATION (Red box if incorrect)
  // Find the correct code for the current account title
  const correctAccount = CHART_OF_ACCOUNTS.find(acc => acc.name === row.accountTitle);
  // It is invalid if Ref is not empty AND account exists AND ref doesn't match code
  const isRefInvalid = row.ref !== "" && correctAccount && row.ref !== correctAccount.code;

  // 5. SPACING RULE (One row space between transactions)
  // If THIS row has a date (starts a transaction), PREV row must be empty (unless index 0)
  // Or prev row must be complete to allow next transaction but user requested spacing
  // Interpreting "One row space in between each transaction":
  // This usually means after credits, leave a blank line before next date.
  // So if previous row has data, and current row has date, that's a spacing violation.
  const isSpacingError = 
    index > 0 && 
    row.date !== "" && 
    prevRow && (prevRow.date !== "" || prevRow.accountTitle !== "" || prevRow.debit !== "" || prevRow.credit !== "");

  // Format money on blur
  const onBlurMoney = (field: 'debit' | 'credit') => {
    const val = row[field];
    if (val) updateRow(row.id, field, formatMoney(val));
  };

  const handleDelete = () => {
    Alert.alert("Delete Row", "Remove this entry?", [
      { text: "Cancel", style: "cancel" },
      { text: "Delete", style: "destructive", onPress: () => deleteRow(row.id) }
    ]);
  };

  // Zebra Striping Logic
  const rowBackgroundColor = index % 2 === 0 ? COLORS.background : '#F9FAFB'; 

  return (
    <TouchableOpacity activeOpacity={1} onLongPress={handleDelete}>
      <View style={[styles.rowContainer, { backgroundColor: rowBackgroundColor }]}>
        
        {/* Date: Shows RED bg/text if spacing rule is violated */}
        <TextInput
          style={[
            styles.cell, 
            styles.cellLeft, 
            { width: DATE_WIDTH }, 
            isSpacingError && styles.errorCell
          ]}
          placeholder={isSpacingError ? "SKIP!" : "Date"}
          placeholderTextColor={isSpacingError ? COLORS.danger : "#A1A1AA"}
          value={row.date}
          onChangeText={(text) => handleInputChange('date', text)}
        />
        
        {/* Particulars (Tap to Open Picker) */}
        <TouchableOpacity 
          style={[styles.cell, { width: TITLE_WIDTH, justifyContent: 'center', alignItems: 'flex-start', paddingLeft: 8 }]} 
          onPress={() => onOpenPicker(row.id)}
        >
          <Text 
            numberOfLines={1} 
            style={{ 
              color: row.accountTitle ? COLORS.black : '#A1A1AA', 
              fontSize: 14,
              // Indentation logic: if no date (credit/explanation), indent
              paddingLeft: row.date ? 0 : 20, 
              fontStyle: row.accountTitle ? 'normal' : 'italic'
            }}
          >
            {row.accountTitle || "Account / Explanation..."}
          </Text>
        </TouchableOpacity>

        {/* Ref: Red border/bg if invalid code */}
        <TextInput
          style={[
            styles.cell, 
            styles.cellCenter, 
            { width: REF_WIDTH },
            isRefInvalid && { borderWidth: 1, borderColor: COLORS.danger, backgroundColor: '#FEF2F2' }
          ]}
          placeholder="Ref"
          value={row.ref}
          onChangeText={(text) => handleInputChange('ref', text)}
          keyboardType="numeric"
          placeholderTextColor="#E5E7EB" 
        />

        {/* Debit */}
        <TextInput
          style={[styles.cell, styles.cellMoney, { width: MONEY_WIDTH }]} 
          placeholder="0.00"
          value={row.debit}
          onChangeText={(text) => handleMoneyChange('debit', text)}
          onBlur={() => onBlurMoney('debit')}
          keyboardType="numeric"
          placeholderTextColor="#D1D5DB"
        />

        {/* Credit */}
        <TextInput
          style={[styles.cell, styles.cellMoney, { width: MONEY_WIDTH, borderRightWidth: 0 }]}
          placeholder="0.00"
          value={row.credit}
          onChangeText={(text) => handleMoneyChange('credit', text)}
          onBlur={() => onBlurMoney('credit')}
          keyboardType="numeric"
          placeholderTextColor="#D1D5DB"
        />
      </View>
    </TouchableOpacity>
  );
};

// --- MAIN SCREEN ---
type JournalScreenProps = {
  navigation: NavigationProp<RootStackParamList>;
};

export const JournalScreenFixed = ({ navigation }: JournalScreenProps) => {
  const { currentWorksheet, updateCompanyName, calculateTotals, saveWorksheet, updateRow } = useWorksheet();
  const { totalDebit, totalCredit } = calculateTotals();
  
  const [isPickerOpen, setPickerOpen] = useState(false);
  const [activeRowId, setActiveRowId] = useState<string | null>(null);
  
  // 2. Page Number Option State
  const [pageNumber, setPageNumber] = useState("1");

  const isBalanced = totalDebit === totalCredit && totalDebit > 0;

  const handleSave = async () => {
    if (!currentWorksheet.companyName) {
      Alert.alert("Missing Info", "Please enter a Company/Business Name before saving.");
      return;
    }
    await saveWorksheet();
  };

  const handleProceed = () => {
    if (!isBalanced) {
      Alert.alert("Unbalanced", "Debits must equal Credits.");
      return;
    }
    navigation.navigate('Ledger');
  };

  const openAccountPicker = (rowId: string) => {
    setActiveRowId(rowId);
    setPickerOpen(true);
  };

  const handleAccountSelect = (name: string, code: string) => {
    if (activeRowId) {
      updateRow(activeRowId, 'accountTitle', name);
      // Auto-fill Ref code if it exists (standard account)
      // If code is empty (custom explanation), Ref remains editable/empty
      if (code) updateRow(activeRowId, 'ref', code);
    }
    setPickerOpen(false);
    setActiveRowId(null);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.navBtn}>
          <Text style={styles.headerLink}>← Exit</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>GENERAL JOURNAL</Text>
        <TouchableOpacity onPress={handleSave} style={styles.navBtn}>
          <Text style={[styles.headerLink, { color: '#A5D6A7' }]}>SAVE</Text>
        </TouchableOpacity>
      </View>

      {/* Meta Info Panel */}
      <View style={styles.metaContainer}>
        <View style={{flex: 1}}>
          <Text style={styles.label}>Company Name</Text>
          <TextInput 
            style={styles.companyInput}
            placeholder="Enter Business Name"
            value={currentWorksheet.companyName}
            onChangeText={updateCompanyName}
            placeholderTextColor={COLORS.grayMedium}
          />
        </View>
        
        {/* 2. Page Number Input */}
        <View style={styles.pageBox}>
          <Text style={styles.label}>PAGE</Text>
          <TextInput 
            style={styles.pageInput}
            value={pageNumber}
            onChangeText={setPageNumber}
            keyboardType="numeric"
            maxLength={3}
          />
        </View>
      </View>

      {/* Table Header */}
      <View style={styles.tableContainer}>
        <View style={styles.columnHeaders}>
          <Text style={[styles.colText, { width: DATE_WIDTH }]}>Date</Text>
          <Text style={[styles.colText, { width: TITLE_WIDTH, textAlign: 'left', paddingLeft: 10 }]}>Particulars</Text>
          <Text style={[styles.colText, { width: REF_WIDTH }]}>Ref</Text>
          <Text style={[styles.colText, { width: MONEY_WIDTH, textAlign: 'right', paddingRight: 5 }]}>Debit</Text>
          <Text style={[styles.colText, { width: MONEY_WIDTH, textAlign: 'right', paddingRight: 5 }]}>Credit</Text>
        </View>

        {/* Rows List */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <FlatList
            data={currentWorksheet.rows}
            keyExtractor={(item) => item.id}
            extraData={currentWorksheet}
            renderItem={({ item, index }) => (
              <JournalRowItem 
                row={item} 
                // Pass previous row for spacing validation
                prevRow={index > 0 ? currentWorksheet.rows[index - 1] : null}
                index={index}
                isLastRow={index === currentWorksheet.rows.length - 1}
                onOpenPicker={openAccountPicker}
              />
            )}
            contentContainerStyle={{ paddingBottom: 100 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={true}
          />
        </KeyboardAvoidingView>
      </View>

      {/* Footer Totals */}
      <View style={styles.footer}>
        <View style={styles.totalsRow}>
          <Text style={styles.totalLabel}>TOTALS</Text>
          <View style={styles.totalBox}>
            {/* 1. Comma formatting applied to totals */}
            <Text style={[styles.totalValue, !isBalanced && styles.unbalanced]}>
              {formatMoney(totalDebit.toString())}
            </Text>
          </View>
          <View style={styles.totalBox}>
            <Text style={[styles.totalValue, !isBalanced && styles.unbalanced]}>
              {formatMoney(totalCredit.toString())}
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          style={[styles.proceedButton, !isBalanced && styles.disabledButton]}
          onPress={handleProceed}
          activeOpacity={0.8}
        >
          <Text style={styles.proceedText}>PROCEED TO LEDGER ›</Text>
        </TouchableOpacity>
      </View>

      {/* Account Picker Modal */}
      <AccountPickerModal 
        visible={isPickerOpen} 
        onClose={() => setPickerOpen(false)} 
        onSelect={handleAccountSelect} 
      />

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  
  // Header
  header: {
    backgroundColor: COLORS.primary,
    height: 56,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
    elevation: 4,
    zIndex: 10,
  },
  headerTitle: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  headerLink: { color: 'white', fontWeight: '600', fontSize: 14 },
  navBtn: { padding: 4 },

  // Meta Info
  metaContainer: { 
    flexDirection: 'row',
    padding: 16, 
    backgroundColor: COLORS.background, 
    borderBottomWidth: 1, 
    borderColor: '#E5E7EB',
    alignItems: 'flex-end'
  },
  label: { fontSize: 11, color: COLORS.primary, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 },
  companyInput: { 
    fontSize: 18, 
    fontWeight: '500', 
    color: '#1F2937', 
    borderBottomWidth: 1, 
    borderColor: '#D1D5DB', 
    paddingVertical: 4,
    width: '90%'
  },
  pageBox: {
    alignItems: 'center',
    marginLeft: 10,
  },
  pageInput: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    width: 50,
    textAlign: 'center',
    borderRadius: 4,
    fontSize: 16,
    padding: 2,
    color: '#1F2937'
  },

  // Table Structure
  tableContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  columnHeaders: { 
    flexDirection: 'row', 
    backgroundColor: '#E5E7EB', 
    paddingVertical: 10, 
    borderBottomWidth: 1, 
    borderColor: '#D1D5DB' 
  },
  colText: { 
    fontSize: 12, 
    fontWeight: '700', 
    color: '#374151', 
    textAlign: 'center' 
  },
  
  // Row Styles
  rowContainer: { 
    flexDirection: 'row', 
    borderBottomWidth: 1, 
    borderColor: '#F3F4F6', 
    height: 48, 
    alignItems: 'center' 
  },
  cell: { 
    height: '100%', 
    borderRightWidth: 1, 
    borderColor: '#F3F4F6', 
    fontSize: 14, 
    color: '#111827', 
    paddingHorizontal: 5 
  },
  cellLeft: { textAlign: 'center' },
  cellCenter: { textAlign: 'center' },
  cellMoney: { 
    textAlign: 'right', 
    paddingRight: 8, 
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace' 
  },
  
  // Validation Styles
  errorCell: { 
    backgroundColor: '#FEE2E2', 
    borderWidth: 1, 
    borderColor: COLORS.danger 
  },

  // Footer
  footer: { 
    padding: 16, 
    backgroundColor: COLORS.background, 
    borderTopWidth: 1, 
    borderColor: '#E5E7EB',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 10,
  },
  totalsRow: { 
    flexDirection: 'row', 
    justifyContent: 'flex-end', 
    marginBottom: 16, 
    alignItems: 'center' 
  },
  totalLabel: { 
    fontWeight: 'bold', 
    marginRight: 12, 
    color: '#6B7280', 
    fontSize: 13 
  },
  totalBox: {
    width: MONEY_WIDTH,
    borderTopWidth: 1,
    borderBottomWidth: 3, 
    borderColor: '#374151',
    marginLeft: 4,
    paddingVertical: 2,
  },
  totalValue: { 
    textAlign: 'right', 
    fontWeight: 'bold', 
    fontSize: 15,
    color: '#111827'
  },
  unbalanced: { color: COLORS.danger },
  
  proceedButton: { 
    backgroundColor: COLORS.primary, 
    paddingVertical: 14, 
    borderRadius: 8, 
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 4,
  },
  disabledButton: { backgroundColor: '#9CA3AF', shadowOpacity: 0 },
  proceedText: { color: 'white', fontWeight: 'bold', fontSize: 16 },

  // Modal Styles
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', padding: 20 },
  modalContent: { 
    backgroundColor: 'white', 
    height: '60%', 
    borderTopLeftRadius: 20, 
    borderTopRightRadius: 20, 
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937' },
  closeBtnContainer: { padding: 5, backgroundColor: '#F3F4F6', borderRadius: 15 },
  closeBtn: { fontSize: 18, color: '#6B7280' },
  
  searchContainer: {
    marginBottom: 10,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  searchInput: {
    height: 40,
    fontSize: 16,
    color: '#1F2937',
  },

  accountList: { marginTop: 5 },
  accountOption: { paddingVertical: 12, borderBottomWidth: 1, borderColor: '#eee' },
  accountText: { fontSize: 16, fontWeight: '500', color: '#374151' },
  accountCode: { fontSize: 12, color: '#6B7280' },
  emptyText: { textAlign: 'center', marginTop: 20, color: '#9CA3AF' },

  customOption: { 
    paddingVertical: 12, 
    borderBottomWidth: 1, 
    borderColor: '#E5E7EB', 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: '#F0FDF4' 
  },
  customOptionText: { fontSize: 16, color: COLORS.primary, fontWeight: '600' },
  customPlus: { fontSize: 18, color: COLORS.primary, fontWeight: 'bold' },
});
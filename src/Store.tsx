import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { Alert } from 'react-native'; // Fix: Import Alert for mobile support
import { JournalRow, Worksheet } from './Types';

// Storage Fallback for Web/Preview
// This prevents crashes if AsyncStorage isn't linked properly
let Storage = {
  getItem: async (key: string): Promise<string | null> => null,
  setItem: async (key: string, value: string): Promise<void> => {},
  removeItem: async (key: string): Promise<void> => {},
};

try {
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  if (AsyncStorage) Storage = AsyncStorage;
} catch (e) {
  const memoryStore: Record<string, string> = {};
  Storage = {
    getItem: async (key: string) => memoryStore[key] || null,
    setItem: async (key: string, value: string) => { memoryStore[key] = value; },
    removeItem: async (key: string) => { delete memoryStore[key]; },
  };
}

interface WorksheetContextType {
  currentWorksheet: Worksheet;
  savedWorksheets: Worksheet[];
  updateCompanyName: (name: string) => void;
  updateRow: (rowId: string, field: keyof JournalRow, value: string) => void;
  addRow: () => void;
  deleteRow: (rowId: string) => void;
  resetWorksheet: () => void;
  calculateTotals: () => { totalDebit: number; totalCredit: number };
  saveWorksheet: () => Promise<void>;
  loadWorksheet: (id: string) => void;
  deleteSavedWorksheet: (id: string) => Promise<void>;
}

const INITIAL_ROWS: JournalRow[] = Array.from({ length: 15 }).map((_, i) => ({
  id: `row-init-${i}`, // Unique initial IDs
  date: '', accountTitle: '', ref: '', debit: '', credit: '',
}));

const INITIAL_WORKSHEET: Worksheet = {
  id: 'new-draft',
  companyName: '',
  dateCreated: Date.now(),
  rows: INITIAL_ROWS,
};

const WorksheetContext = createContext<WorksheetContextType | undefined>(undefined);

export const WorksheetProvider = ({ children }: { children: ReactNode }) => {
  const [currentWorksheet, setCurrentWorksheet] = useState<Worksheet>(INITIAL_WORKSHEET);
  const [savedWorksheets, setSavedWorksheets] = useState<Worksheet[]>([]);

  useEffect(() => {
    const loadFromStorage = async () => {
      try {
        const jsonValue = await Storage.getItem('@learn_abm_worksheets');
        if (jsonValue != null) setSavedWorksheets(JSON.parse(jsonValue));
      } catch (e) { console.error(e); }
    };
    loadFromStorage();
  }, []);

  const updateCompanyName = (name: string) => setCurrentWorksheet(prev => ({ ...prev, companyName: name }));

  const updateRow = (rowId: string, field: keyof JournalRow, value: string) => {
    setCurrentWorksheet(prev => ({
      ...prev,
      rows: prev.rows.map(row => row.id === rowId ? { ...row, [field]: value } : row),
    }));
  };

  const addRow = () => {
    const newRow: JournalRow = {
      id: `row-${Date.now()}-${Math.random()}`, // Ensure strictly unique ID on add
      date: '', accountTitle: '', ref: '', debit: '', credit: '',
    };
    setCurrentWorksheet(prev => ({ ...prev, rows: [...prev.rows, newRow] }));
  };

  const deleteRow = (rowId: string) => {
    setCurrentWorksheet(prev => ({
      ...prev,
      rows: prev.rows.filter(row => row.id !== rowId),
    }));
  };

  const calculateTotals = () => {
    let totalDebit = 0;
    let totalCredit = 0;
    currentWorksheet.rows.forEach(row => {
      totalDebit += parseFloat(row.debit?.replace(/,/g, '') || '0');
      totalCredit += parseFloat(row.credit?.replace(/,/g, '') || '0');
    });
    return { totalDebit, totalCredit };
  };

  const resetWorksheet = () => {
    setCurrentWorksheet({
      ...INITIAL_WORKSHEET,
      id: `draft-${Date.now()}`,
      dateCreated: Date.now(),
      rows: Array.from({ length: 15 }).map((_, i) => ({
        id: `row-${Date.now()}-${i}`, date: '', accountTitle: '', ref: '', debit: '', credit: '',
      })),
    });
  };

  const saveWorksheet = async () => {
    try {
      const updatedWorksheets = [...savedWorksheets];
      const index = updatedWorksheets.findIndex(w => w.id === currentWorksheet.id);
      
      if (index >= 0) {
        updatedWorksheets[index] = currentWorksheet;
      } else {
        updatedWorksheets.push(currentWorksheet);
      }
      
      setSavedWorksheets(updatedWorksheets);
      await Storage.setItem('@learn_abm_worksheets', JSON.stringify(updatedWorksheets));
      
      // Fix: Use native Alert instead of web alert()
      Alert.alert('Success', 'Worksheet saved successfully!');
    } catch (e) { 
      Alert.alert('Error', 'Failed to save worksheet.'); 
    }
  };

  const loadWorksheet = (id: string) => {
    const found = savedWorksheets.find(w => w.id === id);
    if (found) setCurrentWorksheet(found);
  };

  const deleteSavedWorksheet = async (id: string) => {
    const filtered = savedWorksheets.filter(w => w.id !== id);
    setSavedWorksheets(filtered);
    await Storage.setItem('@learn_abm_worksheets', JSON.stringify(filtered));
  };

  return (
    <WorksheetContext.Provider value={{ currentWorksheet, savedWorksheets, updateCompanyName, updateRow, addRow, deleteRow, resetWorksheet, calculateTotals, saveWorksheet, loadWorksheet, deleteSavedWorksheet }}>
      {children}
    </WorksheetContext.Provider>
  );
};

export const useWorksheet = () => {
  const context = useContext(WorksheetContext);
  if (!context) throw new Error('useWorksheet must be used within a WorksheetProvider');
  return context;
};
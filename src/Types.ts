export interface JournalRow {
  id: string;
  date: string;
  accountTitle: string;
  ref: string;
  debit: string;
  credit: string;
}

export interface Worksheet {
  id: string;
  companyName: string;
  dateCreated: number;
  rows: JournalRow[];
}

export interface LedgerAccount {
  accountTitle: string;
  entries: JournalRow[];
  balance: number;
}

// Navigation Types moved here to prevent circular dependencies
export type RootStackParamList = {
  Welcome: undefined;
  Menu: undefined;
  Journal: undefined;
  Ledger: undefined;
  PreviousWorks: undefined;
  LearningDetail: { topicId: string };
  LearningMaterials: undefined;
};
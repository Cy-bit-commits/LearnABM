import { IntroductionToAccounting } from './topics/IntroductionToAccounting';
import { UserOfAccountingInformation } from './topics/UserOfAccountingInformation';
import { AccountingConceptsAndPrinciples } from './topics/AccountingConceptsAndPrinciples';
import { AccountingEquation } from './topics/AccountingEquation';
import { TypesOfMajorAccounts } from './topics/TypesOfMajorAccounts';
import { BooksOfAccounts } from './topics/BooksOfAccounts';
import { BusinessTransactionsPart1 } from './topics/BusinessTransactionsPart1';
import { BusinessTransactionsGeneralJournal } from './topics/BusinessTransactionsGeneralJournal';

export interface Topic {
  id: string;
  title: string;
  content: string;
}

export const LEARNING_TOPICS: Record<string, Topic> = {
  'intro': {
    id: 'intro',
    title: 'Introduction to Accounting',
    content: IntroductionToAccounting,
  },
  'users': {
    id: 'users',
    title: 'Users of Accounting Info',
    content: UserOfAccountingInformation,
  },
  'concepts': {
    id: 'concepts',
    title: 'Concepts & Principles',
    content: AccountingConceptsAndPrinciples,
  },
  'equation': {
    id: 'equation',
    title: 'The Accounting Equation',
    content: AccountingEquation,
  },
  'accounts': {
    id: 'accounts',
    title: 'Major Accounts',
    content: TypesOfMajorAccounts,
  },
  'books': {
    id: 'books',
    title: 'Books of Accounts',
    content: BooksOfAccounts,
  },
  'transactions1': {
    id: 'transactions1',
    title: 'Trans. Analysis (P1)',
    content: BusinessTransactionsPart1,
  },
  'transactions2': {
    id: 'transactions2',
    title: 'Trans. & General Journal',
    content: BusinessTransactionsGeneralJournal,
  },
};
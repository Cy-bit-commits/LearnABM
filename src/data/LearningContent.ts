export interface Topic {
  id: string;
  title: string;
  content: string;
}

export const LEARNING_TOPICS: Record<string, Topic> = {
  'intro': {
    id: 'intro',
    title: 'Introduction to Accounting',
    content: `Accounting is the process of identifying, recording, and communicating economic events of an organization to interested users.\n\nIt is often called the "language of business" because it communicates financial information about a business entity to users such as shareholders and managers.\n\nThree Major Activities:\n1. Identifying: Selects economic events (transactions).\n2. Recording: Keeps a systematic, chronological diary of events.\n3. Communicating: Prepares accounting reports.`
  },
  'users': {
    id: 'users',
    title: 'Users of Accounting Information',
    content: `Accounting information is used by a diverse group of people who are divided into two categories:\n\n1. INTERNAL USERS\n   - Managers who plan, organize, and run the business.\n   - Examples: Marketing Managers, Production Supervisors, Finance Directors, and Company Officers.\n   - Questions they ask: "Is cash sufficient to pay dividends?" or "What price for our product will maximize income?"\n\n2. EXTERNAL USERS\n   - Individuals and organizations outside a company who want financial information about the company.\n   - Investors (Owners): Use accounting information to make decisions to buy, hold, or sell stock.\n   - Creditors (Suppliers/Bankers): Use accounting information to evaluate the risks of selling on credit or lending money.`
  },
  'concepts': {
    id: 'concepts',
    title: 'Accounting Concepts & Principles',
    content: `1. GOING CONCERN ASSUMPTION\n   - The assumption that the company will continue in operation for the foreseeable future.\n\n2. MONETARY UNIT ASSUMPTION\n   - Requires that only those things that can be expressed in money are included in the accounting records.\n\n3. ECONOMIC ENTITY ASSUMPTION\n   - States that the activities of the entity be kept separate and distinct from the activities of its owner and all other economic entities.\n\n4. TIME PERIOD ASSUMPTION\n   - The life of a business can be divided into artificial time periods (months, quarters, years).`
  },
  'equation': {
    id: 'equation',
    title: 'The Accounting Equation',
    content: `The basic accounting equation is:\n\nASSETS = LIABILITIES + EQUITY\n\nThis equation must always remain in balance. It provides the underlying framework for recording and summarizing economic events.\n\n- Assets: Resources owned by a business.\n- Liabilities: Claims against assets (debts).\n- Equity: The owner's claim on total assets.`
  },
  'accounts': {
    id: 'accounts',
    title: 'Major Accounts',
    content: `The five major types of accounts are:\n\n1. ASSETS\n   - Cash, Accounts Receivable, Supplies, Equipment.\n\n2. LIABILITIES\n   - Accounts Payable, Notes Payable, Unearned Revenue.\n\n3. EQUITY\n   - Owner's Capital, Owner's Drawings.\n\n4. INCOME (REVENUE)\n   - Service Revenue, Sales Revenue.\n\n5. EXPENSES\n   - Salaries Expense, Rent Expense, Utilities Expense.`
  },
  'books': {
    id: 'books',
    title: 'Books of Accounts',
    content: `1. The Journal (Book of Original Entry)\n   - Transactions are initially recorded here in chronological order.\n   - Shows the complete effect of a transaction.\n\n2. The Ledger (Book of Final Entry)\n   - Contains the entire group of accounts maintained by a company.\n   - It provides the balance of each account (e.g., how much Cash we have left).`
  }
};
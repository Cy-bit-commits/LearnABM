import { JournalRow, LedgerAccount } from '../Types';

export const postToLedger = (rows: JournalRow[]): LedgerAccount[] => {
  const accountsMap: Record<string, JournalRow[]> = {};

  rows.forEach(row => {
    if (!row.accountTitle || !row.date) return;
    const title = row.accountTitle.trim();
    if (!accountsMap[title]) accountsMap[title] = [];
    accountsMap[title].push(row);
  });

  const ledgerAccounts: LedgerAccount[] = Object.keys(accountsMap).map(title => {
    const entries = accountsMap[title];
    let balance = 0;
    entries.forEach(entry => {
      const dr = parseFloat(entry.debit?.replace(/,/g, '') || '0');
      const cr = parseFloat(entry.credit?.replace(/,/g, '') || '0');
      balance += (dr - cr);
    });

    return { accountTitle: title, entries, balance };
  });

  return ledgerAccounts.sort((a, b) => a.accountTitle.localeCompare(b.accountTitle));
};
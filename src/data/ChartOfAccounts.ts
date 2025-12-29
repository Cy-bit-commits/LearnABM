export interface AccountDef {
  name: string;
  code: string;
}

export const CHART_OF_ACCOUNTS: AccountDef[] = [
  { name: "Cash", code: "101" },
  { name: "Accounts Receivable", code: "110" },
  { name: "Notes Receivable", code: "112" },
  { name: "Supplies", code: "120" },
  { name: "Equipment", code: "140" },
  { name: "Furniture & Fixtures", code: "145" },
  { name: "Building", code: "150" },
  { name: "Land", code: "160" },
  { name: "Prepaid Rent", code: "170" },
  { name: "Prepaid Insurance", code: "175" },
  { name: "Accounts Payable", code: "201" },
  { name: "Notes Payable", code: "202" },
  { name: "Salaries Payable", code: "210" },
  { name: "Interest Payable", code: "211" },
  { name: "Unearned Revenue", code: "220" },
  { name: "Owner's Capital", code: "301" },
  { name: "Owner's Drawings", code: "302" },
  { name: "Income Summary", code: "303" },
  { name: "Service Revenue", code: "401" },
  { name: "Sales Revenue", code: "402" },
  { name: "Professional Fees", code: "403" },
  { name: "Salaries Expense", code: "501" },
  { name: "Rent Expense", code: "502" },
  { name: "Utilities Expense", code: "503" },
  { name: "Supplies Expense", code: "504" },
  { name: "Insurance Expense", code: "505" },
  { name: "Depreciation Expense", code: "506" },
  { name: "Miscellaneous Expense", code: "509" }
];
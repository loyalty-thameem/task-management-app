export const mockDashboardData = {
  netWorth: 125000,
  monthlySummary: {
    income: 75000,
    expenses: 50000,
  },
  upcomingBills: [
    { name: "Electricity", amount: 1200, dueInDays: 2 },
    { name: "Credit Card", amount: 5000, dueInDays: 5 },
    { name: "EMI", amount: 10000, dueInDays: 7 },
  ],
  quickActions: [
    { label: "Add Income", action: "addIncome" },
    { label: "Add Expense", action: "addExpense" },
    { label: "Pay Bill", action: "payBill" },
    // { label: "View Report", action: "viewReport" },
  ],
  goalTracker: {
    label: "Vacation Goal",
    saved: 20000,
    target: 50000,
  },
};

export const computeDashboardData = (data) => {
    const stats = data.reduce((acc, t) => {
        const amt = parseFloat(t.amount) || 0;
        if (t.type === 'income') { acc.totalIncome += amt; acc.incomeCount++; }
        else if (t.type === 'expense') { acc.totalExpense += amt; acc.expenseCount++; }
        acc.transactionCount++;
        return acc;
    }, { totalIncome: 0, totalExpense: 0, balance: 0, transactionCount: 0, incomeCount: 0, expenseCount: 0 });
    stats.balance = stats.totalIncome - stats.totalExpense;

    const now = new Date();
    const monthlyData = [];
    for (let i = 2; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthStr = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        monthlyData.push({ month: monthStr, income: 0, expense: 0, monthNum: date.getMonth(), yearNum: date.getFullYear() });
    }

    data.forEach(t => {
        const tDate = new Date(t.date);
        const amt = parseFloat(t.amount) || 0;
        monthlyData.forEach(m => {
            if (m.monthNum === tDate.getMonth() && m.yearNum === tDate.getFullYear()) {
                if (t.type === 'income') m.income += amt;
                else m.expense += amt;
            }
        });
    });

    const catMap = {};
    data.filter(t => t.type === 'expense').forEach(t => {
        catMap[t.category] = (catMap[t.category] || 0) + (parseFloat(t.amount) || 0);
    });
    const categoryData = Object.entries(catMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value);

    const topCat = categoryData[0];
    const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
    const thisMonthExpense = data
        .filter(t => t.type === 'expense' && new Date(t.date).getMonth() === now.getMonth())
        .reduce((sum, t) => sum + (parseFloat(t.amount) || 0), 0);

    return {
        stats,
        monthlyData,
        categoryData,
        topCategory: topCat?.name || 'N/A',
        topCategoryAmount: topCat?.value || 0,
        avgDailyExpense: thisMonthExpense / daysInMonth,
        savingsRate: stats.totalIncome > 0 ? Math.round((stats.balance / stats.totalIncome) * 100) : 0,
    };
};

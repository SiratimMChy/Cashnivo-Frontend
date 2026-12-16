const RANGE_MONTHS = { '1m': 1, '2m': 2, '4m': 4, '6m': 6, '12m': 12 };

export const filterTransactionsByRange = (data, range = '4m') => {
    if (range === 'all') return data;
    const months = RANGE_MONTHS[range] || 4;
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - (months - 1), 1);
    return data.filter(t => new Date(t.date) >= start);
};

export const computeDashboardData = (allData, range = '4m') => {
    const data = filterTransactionsByRange(allData, range);
    const stats = data.reduce((acc, t) => {
        const amt = parseFloat(t.amount) || 0;
        if (t.type === 'income') { acc.totalIncome += amt; acc.incomeCount++; }
        else if (t.type === 'expense') { acc.totalExpense += amt; acc.expenseCount++; }
        acc.transactionCount++;
        return acc;
    }, { totalIncome: 0, totalExpense: 0, balance: 0, transactionCount: 0, incomeCount: 0, expenseCount: 0 });
    stats.balance = stats.totalIncome - stats.totalExpense;

    const now = new Date();
    const chartMonths = range === 'all' ? 4 : (RANGE_MONTHS[range] || 4);
    const monthlyData = [];
    for (let i = chartMonths - 1; i >= 0; i--) {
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
    const curMonthExp = allData.filter(t => t.type === 'expense' && new Date(t.date).getMonth() === now.getMonth() && new Date(t.date).getFullYear() === now.getFullYear()).reduce((s, t) => s + (parseFloat(t.amount) || 0), 0);
    const prevDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const prevMonthExp = allData.filter(t => t.type === 'expense' && new Date(t.date).getMonth() === prevDate.getMonth() && new Date(t.date).getFullYear() === prevDate.getFullYear()).reduce((s, t) => s + (parseFloat(t.amount) || 0), 0);
    const savingsRate = stats.totalIncome > 0 ? Math.round((stats.balance / stats.totalIncome) * 100) : 0;
    const monthDiffPercent = prevMonthExp > 0 ? Math.round(((curMonthExp - prevMonthExp) / prevMonthExp) * 100) : null;

    let healthScore = 0;
    if (data.length > 0) {
        const savingsPts = savingsRate >= 30 ? 45 : savingsRate >= 20 ? 35 : savingsRate >= 10 ? 25 : savingsRate > 0 ? 15 : 5;
        const cashFlowPts = stats.balance > 0 ? 30 : stats.totalIncome > 0 ? 12 : 5;
        const trendPts = prevMonthExp === 0 ? 18 : curMonthExp <= prevMonthExp ? 25 : 12;
        healthScore = Math.min(100, savingsPts + cashFlowPts + trendPts);
    }

    return {
        filteredTransactions: data, stats, monthlyData, categoryData,
        topCategory: topCat?.name || 'N/A', topCategoryAmount: topCat?.value || 0,
        avgDailyExpense: curMonthExp / daysInMonth, savingsRate,
        healthData: { score: healthScore, savingsRate, isPositiveCashFlow: stats.balance >= 0, monthDiffPercent, hasData: data.length > 0 },
    };
};

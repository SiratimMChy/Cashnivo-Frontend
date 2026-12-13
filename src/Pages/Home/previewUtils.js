export const computePreviewData = (data) => {
    const reduceStats = (list) => {
        const s = list.reduce((acc, t) => {
            const amt = parseFloat(t.amount) || 0;
            if (t.type === 'income') { acc.totalIncome += amt; acc.incomeCount++; }
            else if (t.type === 'expense') { acc.totalExpense += amt; acc.expenseCount++; }
            acc.transactionCount++;
            return acc;
        }, { totalIncome: 0, totalExpense: 0, balance: 0, transactionCount: 0, incomeCount: 0, expenseCount: 0 });
        s.balance = s.totalIncome - s.totalExpense;
        return s;
    };

    const stats = reduceStats(data);
    const now = new Date();
    const currentMonthStats = reduceStats(
        data.filter(t => {
            const d = new Date(t.date);
            return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        })
    );

    const monthlyData = [];
    for (let i = 2; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthStr = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
        monthlyData.push({ month: monthStr, income: 0, expense: 0, monthNum: date.getMonth(), yearNum: date.getFullYear() });
    }

    data.forEach(t => {
        const d = new Date(t.date);
        const amt = parseFloat(t.amount) || 0;
        monthlyData.forEach(m => {
            if (m.monthNum === d.getMonth() && m.yearNum === d.getFullYear()) {
                if (t.type === 'income') m.income += amt;
                else m.expense += amt;
            }
        });
    });

    const categoryMap = {};
    data.filter(t => t.type === 'expense').forEach(t => {
        const d = new Date(t.date);
        const amt = parseFloat(t.amount) || 0;
        monthlyData.forEach(m => {
            if (m.monthNum === d.getMonth() && m.yearNum === d.getFullYear()) {
                const key = t.category || 'Other';
                if (!categoryMap[key]) categoryMap[key] = {};
                categoryMap[key][m.month] = (categoryMap[key][m.month] || 0) + amt;
            }
        });
    });

    const categoryExpenseData = monthlyData.map(m => ({ month: m.month }));
    Object.entries(categoryMap).forEach(([category, monthMap]) => {
        monthlyData.forEach(m => {
            categoryExpenseData.find(c => c.month === m.month)[category] = monthMap[m.month] || 0;
        });
    });

    return { stats, currentMonthStats, monthlyData, categoryExpenseData };
};

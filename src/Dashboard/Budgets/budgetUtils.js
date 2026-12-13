export const calculateSpent = (transactions, categoryName) => {
    const now = new Date();
    return transactions
        .filter(t => {
            const txDate = new Date(t.date);
            return t.category === categoryName &&
                t.type === 'expense' &&
                txDate.getMonth() === now.getMonth() &&
                txDate.getFullYear() === now.getFullYear();
        })
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
};

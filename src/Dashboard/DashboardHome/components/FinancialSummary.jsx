import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../Provider/AuthProvider";
import ExpenseBreakdownCard from "./ExpenseBreakdownCard";
import SummaryStatCards from "./SummaryStatCards";
import IncomeExpenseChart from "./IncomeExpenseChart";

const FinancialSummary = ({ stats, monthlyData, categoryData, fmt, transactions, rangeLabel = 'Last 4 Months' }) => {
    const { fmtCompact } = useContext(AuthContext);
    const savingsRate = stats.totalIncome > 0 ? Math.round((stats.balance / stats.totalIncome) * 100) : 0;
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        const checkTheme = () => setIsDark(document.documentElement.getAttribute('data-theme') === 'dark');
        checkTheme();
        const observer = new MutationObserver(checkTheme);
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
        return () => observer.disconnect();
    }, []);

    const COLORS = isDark
        ? ['#60a5fa', '#22d3ee', '#4ade80', '#fbbf24', '#f87171', '#a78bfa', '#f472b6', '#2dd4bf']
        : ['#3b82f6', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6'];

    return (
        <>
            <SummaryStatCards stats={stats} savingsRate={savingsRate} fmt={fmt} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 card bg-base-200 dark:bg-base-200/50 border border-base-content/10 dark:border-base-content/20 shadow-sm p-3.5 sm:p-6 overflow-hidden">
                    <h3 className="font-bold text-base-content dark:text-base-content/90 mb-4 text-sm sm:text-lg">Income vs Expense ({rangeLabel})</h3>
                    {monthlyData.length > 0 ? (
                        <IncomeExpenseChart monthlyData={monthlyData} isDark={isDark} fmt={fmt} fmtAxis={fmtCompact} />
                    ) : (
                        <div className="h-64 flex items-center justify-center text-base-content/40">No data available</div>
                    )}
                </div>

                <ExpenseBreakdownCard transactions={transactions} categoryData={categoryData} COLORS={COLORS} fmt={fmt} />
            </div>
        </>
    );
};

export default FinancialSummary;

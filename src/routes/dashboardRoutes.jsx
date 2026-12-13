import AddTransaction from "../Dashboard/Transactions/AddTransaction.jsx";
import DashboadHome from "../Dashboard/DashboardHome/DashboardHome.jsx";
import Profile from "../Pages/Profile.jsx";
import Transactions from "../Dashboard/Transactions/Transactions.jsx";
import Budgets from "../Dashboard/Budgets/Budgets.jsx";
import SavingsGoals from "../Dashboard/Goals/SavingsGoals.jsx";
import Categories from "../Pages/Categories";
import { Navigate } from "react-router";

const dashboardRoutes = [
    {
        index: true,
        element: <Navigate to="dashboardhome" replace />
    },
    {
        path: 'add-transaction',
        element: <AddTransaction />
    },
    {
        path: 'Profile',
        element: <Profile />
    },
    {
        path: 'dashboardhome',
        element: <DashboadHome />
    },
    {
        path: 'categories',
        element: <Categories />
    },
    {
        path: 'transactions',
        element: <Transactions />
    },
    {
        path: 'budgets',
        element: <Budgets />
    },
    {
        path: 'goals',
        element: <SavingsGoals />
    },
];

export default dashboardRoutes;

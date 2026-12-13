import { createBrowserRouter, Navigate } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Categories from "../Pages/Categories";
import AboutUs from "../Pages/AboutUs";
import ForgetPassword from "../Pages/Forgetpassword";
import AddTransaction from "../Dashboard/Transactions/AddTransaction.jsx";
import DashboadHome from "../Dashboard/DashboardHome/DashboardHome.jsx";
import Profile from "../Pages/Profile.jsx";
import DashboardLayout from "../Dashboard/DashboardLayout/DashboardLayout.jsx";
import Transactions from "../Dashboard/Transactions/Transactions.jsx";
import Budgets from "../Dashboard/Budgets/Budgets.jsx";
import SavingsGoals from "../Dashboard/Goals/SavingsGoals.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import ContactUs from "../Pages/ContactUs.jsx";
import TermsConditions from "../Pages/TermsConditions.jsx";
import ErrorPage from "../Pages/ErrorPage.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement:<ErrorPage/>,
        children: [
            {
                path: '/',
                element: <Home />
            },
            {
                path: '/login',
                element: <Login />
            },
            {
                path: '/register',
                element: <Register />
            },
            {
                path: '/categories',
                element: <Categories />
            },
            {
                path: '/about-us',
                element: <AboutUs />
            },
            {
                path: '/contact',
                element: <ContactUs />
            },
            {
                path: '/terms-conditions',
                element: <TermsConditions />
            },
            {
                path: '/forgetpassword/:email',
                element: <ForgetPassword />
            },
        ]
    },
    {
        path: "/dashboard",
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        errorElement:<ErrorPage/>,
        children: [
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
           
        ]
    }

]);

export default router;
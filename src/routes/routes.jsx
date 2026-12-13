import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout";
import Home from "../Pages/Home/Home";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import Categories from "../Pages/Categories";
import AboutUs from "../Pages/AboutUs";
import ForgetPassword from "../Pages/Forgetpassword";
import DashboardLayout from "../Dashboard/DashboardLayout/DashboardLayout.jsx";
import PrivateRoute from "./PrivateRoute.jsx";
import ContactUs from "../Pages/ContactUs.jsx";
import TermsConditions from "../Pages/TermsConditions.jsx";
import ErrorPage from "../Pages/ErrorPage.jsx";
import dashboardRoutes from "./dashboardRoutes.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        errorElement: <ErrorPage />,
        children: [
            { path: '/', element: <Home /> },
            { path: '/login', element: <Login /> },
            { path: '/register', element: <Register /> },
            { path: '/categories', element: <Categories /> },
            { path: '/about-us', element: <AboutUs /> },
            { path: '/contact', element: <ContactUs /> },
            { path: '/terms-conditions', element: <TermsConditions /> },
            { path: '/forgetpassword/:email', element: <ForgetPassword /> },
        ]
    },
    {
        path: "/dashboard",
        element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
        errorElement: <ErrorPage />,
        children: dashboardRoutes
    }
]);

export default router;

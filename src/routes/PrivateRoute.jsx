import { useContext, useEffect } from "react";
import { AuthContext } from "../Provider/AuthProvider";
import { useLocation, Navigate } from "react-router";
import { toast } from "react-toastify";
import PageLoader from "../Components/PageLoader/PageLoader";

const RedirectToLogin = ({ from }) => {
    useEffect(() => {
        toast.error('Please login to access this feature', { toastId: 'auth-error' });
    }, []);

    return <Navigate state={from} to="/login" replace />;
};

const PrivateRoute = ({ children }) => {
    const { user, loading } = useContext(AuthContext);
    const location = useLocation();

    if (loading) return <PageLoader message="Loading your account..." />;

    if (user) return children;

    return <RedirectToLogin from={location.pathname} />;
};

export default PrivateRoute;
/* eslint-disable react-refresh/only-export-components */
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { createContext, useState } from 'react';
import auth from '../firebase/firebase.config';
import { useEffect } from 'react';
import { ToastContainer } from 'react-toastify';
import axiosInstance from '../api/axiosInstance';
import { formatCurrency } from '../utils/formatCurrency';

export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [role, setRole] = useState(null);
    const [currency, setCurrencyState] = useState(() => localStorage.getItem('currency') || 'USD');

    const setCurrency = (code) => {
        setCurrencyState(code);
        localStorage.setItem('currency', code);
    };

    const fmt = (amt) => formatCurrency(amt, currency);
    const fmtCompact = (amt) => formatCurrency(amt, currency, { compact: true });

    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    }

    const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    }

    const handleSignupWithGoogle = () => {
        setLoading(true);
        const provider = new GoogleAuthProvider();
        return signInWithPopup(auth, provider);
    }

    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => {
            return unsubscribe();
        }
    }, []);

    useEffect(() => {
        if (!user) return;
        axiosInstance.get(`/users/role/${user?.email}`)
            .then(res => {
                setRole(res.data.role);
            })
            .catch(err => {
                // console.log(err);
            });
    }, [user]);

    const authInfo = {
        user,
        loading,
        createUser,
        signIn,
        logOut,
        handleSignupWithGoogle,
        role,
        setUser,
        currency,
        setCurrency,
        fmt,
        fmtCompact
    }

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
            <ToastContainer />
        </AuthContext.Provider>
    );
};

export default AuthProvider;
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, useLocation } from 'react-router';
import auth from '../firebase/firebase.config';
import { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { toast } from 'react-toastify';
import axiosInstance from '../api/axiosInstance';
import LoginForm from './components/LoginForm';

const Login = () => {
    const { setUser, handleSignupWithGoogle } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const path = location.state ? location.state : '/';

    const handleSubmit = (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        signInWithEmailAndPassword(auth, email, password)
            .then((userCredential) => {
                setUser(userCredential.user);
                toast.success('Login successful!');
                navigate(path);
            })
            .catch(() => {
                toast.error('Please try to log in with your Google account.');
            });
    };

    const SignInWithGoogle = async () => {
        try {
            const result = await handleSignupWithGoogle();
            const user = result.user;
            await axiosInstance.post('/users', {
                name: user.displayName,
                email: user.email,
                imageUrl: user.photoURL,
            });
            setUser(user);
            toast.success('Google login successful!');
            navigate(path);
        } catch (error) {
            toast.error(error.message);
        }
    };

    const hanldeforget = (e) => {
        e.preventDefault();
        const emailInput = e.target.form.email.value;
        if (!emailInput) {
            toast.error('Please enter your email first');
            return;
        }
        navigate(`/forgetpassword/${emailInput}`);
    };

    return (
        <div className='flex items-center justify-center min-h-screen px-4 py-8 bg-base-100'>
            <title>Login</title>
            <div className="w-full max-w-md -mt-20">
                <div className="bg-base-100 rounded-2xl shadow-2xl border border-base-content/10 overflow-hidden">
                    <div className="bg-linear-to-r from-blue-600 to-cyan-600 px-6 py-5 sm:px-8 sm:py-6 text-center">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">Welcome Back!</h2>
                        <p className="text-white/90 text-xs sm:text-sm">Continue tracking your expenses with Cashnivo</p>
                    </div>
                    <LoginForm
                        handleSubmit={handleSubmit}
                        hanldeforget={hanldeforget}
                        SignInWithGoogle={SignInWithGoogle}
                    />
                </div>
            </div>
        </div>
    );
};

export default Login;

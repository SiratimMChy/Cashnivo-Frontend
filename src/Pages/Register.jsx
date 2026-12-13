import { useContext } from 'react';
import { AuthContext } from '../Provider/AuthProvider';
import { updateProfile, signOut } from 'firebase/auth';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
import axios from 'axios';
import axiosInstance from '../api/axiosInstance';
import auth from '../firebase/firebase.config';
import RegisterForm from './components/RegisterForm';

const Register = () => {
    const { createUser, setUser, handleSignupWithGoogle } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const name = e.target.name.value;
        const file = e.target.photoUrl.files[0];

        if (password.length < 6) return toast.error('Password must be at least 6 characters long.');
        if (!/[A-Z]/.test(password)) return toast.error('Password must contain at least one uppercase letter.');
        if (!/[a-z]/.test(password)) return toast.error('Password must contain at least one lowercase letter.');

        const res = await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`, { image: file }, { headers: { 'Content-Type': 'multipart/form-data' } });
        const imageUrl = res.data.data.display_url;

        if (res.data.success === true) {
            createUser(email, password)
                .then(() => {
                    updateProfile(auth.currentUser, { displayName: name, photoURL: imageUrl }).then(() => {
                        axiosInstance.post('/users', { email, name, imageUrl, password }).catch(() => {});
                        signOut(auth).then(() => {
                            toast.success('Registration successful! Please login.');
                            navigate('/login');
                        }).catch(() => {});
                    }).catch(() => {});
                })
                .catch(() => toast.error('User email is already exist'));
        }
    };

    const SignUpWithGoogle = async () => {
        try {
            const result = await handleSignupWithGoogle();
            if (!result?.user) return;
            const user = result.user;
            await axiosInstance.post('/users', { name: user.displayName, email: user.email, imageUrl: user.photoURL });
            setUser(user);
            toast.success('Google signup successful!');
            navigate('/');
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className='flex items-center justify-center min-h-screen px-4 py-8 bg-base-100'>
            <title>Registration</title>
            <div className="w-full max-w-md">
                <div className="bg-base-100 rounded-2xl shadow-2xl border border-base-content/10 overflow-hidden">
                    <div className="bg-linear-to-r from-blue-600 to-cyan-600 px-6 py-4 sm:px-8 sm:py-5 text-center">
                        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">Create Account</h2>
                        <p className="text-white/90 text-xs sm:text-sm">Start managing your expenses smarter with Cashnivo</p>
                    </div>
                    <RegisterForm handleSubmit={handleSubmit} SignUpWithGoogle={SignUpWithGoogle} />
                </div>
            </div>
        </div>
    );
};

export default Register;

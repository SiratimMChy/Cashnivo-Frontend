import { Link } from 'react-router';
import { FcGoogle } from 'react-icons/fc';
import { User, Mail, Image, Lock } from 'lucide-react';

const RegisterForm = ({ handleSubmit, SignUpWithGoogle }) => {
    return (
        <form onSubmit={handleSubmit} className="p-5 sm:p-8 space-y-3 sm:space-y-4">
            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2"><User className="w-4 h-4 text-blue-600" />Full Name</span>
                </label>
                <input name='name' type="text" className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" placeholder="Enter your full name" required />
            </div>

            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2"><Mail className="w-4 h-4 text-blue-600" />Email Address</span>
                </label>
                <input name='email' type="email" className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" placeholder="Enter your email" required />
            </div>

            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2"><Image className="w-4 h-4 text-blue-600" />Profile Photo</span>
                </label>
                <input name='photoUrl' type="file" className="file-input file-input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" accept="image/*" required />
            </div>

            <div className="form-control">
                <label className="label">
                    <span className="label-text font-semibold flex items-center gap-2"><Lock className="w-4 h-4 text-blue-600" />Password</span>
                </label>
                <input name='password' type="password" className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all" placeholder="Create a strong password" required />
                <label className="label">
                    <span className="label-text-alt text-xs text-base-content/60">Must be 6+ characters with uppercase & lowercase</span>
                </label>
            </div>

            <button className="btn bg-linear-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-semibold w-full border-none shadow-md hover:shadow-lg transition-all duration-300" type="submit">
                Register
            </button>

            <div className="divider text-sm text-base-content/60">OR</div>

            <button onClick={SignUpWithGoogle} type="button" className="btn btn-outline w-full hover:bg-base-200 border-2 hover:border-blue-600 transition-all duration-300 flex items-center justify-center gap-2 group">
                <FcGoogle className="text-2xl group-hover:scale-110 transition-transform" />
                <span className="font-semibold">Continue with Google</span>
            </button>

            <div className="text-center pt-4 border-t border-base-content/10">
                <p className="text-sm text-base-content/70">
                    Already have an account?{' '}
                    <Link className='text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all' to="/login">Login Now</Link>
                </p>
            </div>
        </form>
    );
};

export default RegisterForm;

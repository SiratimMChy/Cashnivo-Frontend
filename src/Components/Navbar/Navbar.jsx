import { useContext, useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import logo from '../../assets/logo.png';
import { toast } from 'react-toastify';
import { AuthContext } from '../../Provider/AuthProvider';
import auth from '../../firebase/firebase.config';
import { signOut } from 'firebase/auth';
import ThemeToggle from './ThemeToggle';
import NavbarUserMenu from './NavbarUserMenu';
import NavbarMobileMenu from './NavbarMobileMenu';

const NAV_ITEMS = [
    { to: '/', label: 'Home' },
    { to: '/dashboard/dashboardhome', label: 'Dashboard' },
    { to: '/categories', label: 'Categories' },
    { to: '/about-us', label: 'About Us' },
    { to: '/contact', label: 'Contact Us' },
];

const Navbar = () => {
    const { user, currency, setCurrency } = useContext(AuthContext);
    const navigate = useNavigate();
    const [isChecked, setIsChecked] = useState(() => localStorage.getItem("theme") === "dark");

    const handleThemeChange = () => {
        setIsChecked(prev => {
            const newState = !prev;
            const theme = newState ? "dark" : "light";
            localStorage.setItem("theme", theme);
            document.documentElement.setAttribute("data-theme", theme);
            window.dispatchEvent(new CustomEvent('themeChange', { detail: { theme } }));
            return newState;
        });
    };

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", localStorage.getItem("theme") || "light");
    }, []);

    const handleSignOut = () => {
        signOut(auth);
        navigate("/login");
        toast.success("Successfully logged out!");
    };

    const navLinkClass = ({ isActive }) =>
        `font-bold text-lg leading-none ${isActive ? "bg-linear-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent" : "text-base-content hover:text-blue-600"}`;

    return (
        <div className="navbar bg-base-100 shadow-sm border-b border-base-300 h-16 lg:px-30 mx-auto sticky top-0 z-50">
            <div className="navbar-start">
                <NavbarMobileMenu navItems={NAV_ITEMS} navLinkClass={navLinkClass} isChecked={isChecked} handleThemeChange={handleThemeChange} />
                <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                    <img src={logo} alt="Expense Tracker Logo" className="w-10 h-10 md:w-12 md:h-12" />
                    <span className="text-xl md:text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</span>
                </Link>
            </div>

            <div className="navbar-center hidden lg:flex md:pl-15">
                <ul className="menu menu-horizontal px-1 pt-3 space-x-4">
                    {NAV_ITEMS.map(item => (
                        <NavLink key={item.to} to={item.to} className={navLinkClass}>{item.label}</NavLink>
                    ))}
                </ul>
            </div>

            <div className="navbar-end flex items-center gap-3">
                <div className='shrink-0 lg:block hidden'>
                    <ThemeToggle isChecked={isChecked} onChange={handleThemeChange} size="lg" />
                </div>
                {user ? (
                    <NavbarUserMenu user={user} currency={currency} setCurrency={setCurrency} handleSignOut={handleSignOut} />
                ) : (
                    <Link to="/login" className="btn bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white border-none shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 rounded-lg font-bold px-6">
                        Login
                    </Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;

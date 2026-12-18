import { signOut } from 'firebase/auth';
import { LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { useNavigate, Link, NavLink } from 'react-router';
import { toast } from 'react-toastify';
import auth from '../../firebase/firebase.config';
import logo from '../../assets/logo.png';
import { asideNavLinks } from './asideLinks';
import AsideMobileDrawer from './AsideMobileDrawer';

const Aside = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        navigate('/');
        signOut(auth);
        toast.success('Successfully logged out!');
    };

    const activeClass = 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-sm';
    const inactiveClass = 'text-base-content hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400';

    return (
        <>
            <aside className={`hidden md:flex h-screen sticky top-0 ${isOpen ? 'w-56' : 'w-20'} bg-base-100 border-r border-base-content/10 flex-col shadow-lg transition-all duration-300 z-50 shrink-0`}>
                <div className="relative px-4 py-5 border-b border-base-content/10 bg-base-100 shrink-0">
                    <Link to="/" className={`flex items-center gap-2 hover:opacity-90 transition-opacity ${!isOpen ? 'justify-center' : ''}`}>
                        <img src={logo} alt="Logo" className="w-10 h-10 shrink-0" />
                        {isOpen && (
                            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</span>
                        )}
                    </Link>
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="absolute -right-3.5 top-full -translate-y-1/2 bg-base-100 border border-base-content/20 rounded-full w-7 h-7 flex items-center justify-center shadow-md hover:border-blue-400 hover:text-blue-600 hover:scale-110 transition-all duration-200 z-30 cursor-pointer text-base-content"
                        title={isOpen ? "Collapse sidebar" : "Expand sidebar"}
                    >
                        {isOpen ? <ChevronLeft size={15} /> : <ChevronRight size={15} />}
                    </button>
                </div>

                <nav className="flex-1 flex flex-col gap-1 px-2 py-4 overflow-y-auto">
                    {asideNavLinks.map(({ to, end, icon, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive ? activeClass : inactiveClass} ${!isOpen ? 'justify-center' : ''}`}
                        >
                            {icon}
                            {isOpen && <span className="font-medium text-[13px] whitespace-nowrap">{label}</span>}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-2 border-t border-base-content/10 bg-base-100 shrink-0">
                    <button
                        onClick={handleLogout}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-base-content hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 border border-base-content/10 hover:border-blue-300 dark:hover:border-blue-500/30 transition-all duration-200 ${!isOpen ? 'justify-center' : ''}`}
                    >
                        <LogOut size={18} />
                        {isOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            <AsideMobileDrawer
                isOpen={isOpen}
                setIsOpen={setIsOpen}
                handleLogout={handleLogout}
                activeClass={activeClass}
                inactiveClass={inactiveClass}
            />
        </>
    );
};

export default Aside;

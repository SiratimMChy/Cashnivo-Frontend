import { LogOut, ChevronRight, X } from 'lucide-react';
import { Link, NavLink } from 'react-router';
import logo from '../../assets/logo.png';
import { asideNavLinks } from './asideLinks';

const AsideMobileDrawer = ({ isOpen, setIsOpen, handleLogout, activeClass, inactiveClass }) => {
    return (
        <>
            <aside className="md:hidden h-screen sticky top-0 w-14 bg-base-100 border-r border-base-content/10 flex flex-col shadow-sm z-40 shrink-0">
                <Link to="/" className="flex items-center justify-center pt-10 pb-5 border-b border-base-content/10 hover:opacity-90 transition-opacity">
                    <img src={logo} alt="Logo" className="w-8 h-8" />
                </Link>
                <nav className="flex-1 flex flex-col items-center gap-1 py-4 overflow-y-auto">
                    <button onClick={() => setIsOpen(true)} className="p-2.5 rounded-lg text-base-content hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 transition-all" title="Open menu">
                        <ChevronRight size={18} />
                    </button>
                    {asideNavLinks.map(({ to, end, icon, label }) => (
                        <NavLink key={to} to={to} end={end} title={label} className={({ isActive }) => `p-2.5 rounded-lg transition-all duration-200 ${isActive ? activeClass : inactiveClass}`}>
                            {icon}
                        </NavLink>
                    ))}
                </nav>
                <div className="p-2 border-t border-base-content/10">
                    <button onClick={handleLogout} title="Logout" className="w-full flex justify-center p-2.5 rounded-lg text-base-content hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 border border-base-content/10 hover:border-blue-300 dark:hover:border-blue-500/30 transition-all">
                        <LogOut size={18} />
                    </button>
                </div>
            </aside>

            {isOpen && (
                <>
                    <div className="md:hidden fixed inset-0 bg-black/40 z-50" onClick={() => setIsOpen(false)} />
                    <div className="md:hidden fixed top-0 left-0 h-screen w-56 bg-base-100 shadow-2xl z-50 flex flex-col">
                        <div className="flex items-center justify-between px-5 pt-6 pb-5 border-b border-base-content/10">
                            <Link to="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                                <img src={logo} alt="Logo" className="w-9 h-9" />
                                <span className="text-lg font-extrabold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</span>
                            </Link>
                            <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-lg hover:bg-base-200 transition-colors">
                                <X size={18} className="text-base-content/60" />
                            </button>
                        </div>
                        <nav className="flex-1 flex flex-col gap-1 px-3 py-4 overflow-y-auto">
                            {asideNavLinks.map(({ to, end, icon, label }) => (
                                <NavLink key={to} to={to} end={end} onClick={() => setIsOpen(false)} className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${isActive ? activeClass : inactiveClass}`}>
                                    {icon}
                                    <span className="font-medium text-[13px]">{label}</span>
                                </NavLink>
                            ))}
                        </nav>
                        <div className="p-3 border-t border-base-content/10">
                            <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-base-content hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 border border-base-content/10 hover:border-blue-300 dark:hover:border-blue-500/30 transition-all">
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>
                        </div>
                    </div>
                </>
            )}
        </>
    );
};

export default AsideMobileDrawer;

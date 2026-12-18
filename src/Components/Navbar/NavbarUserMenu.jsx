import { CURRENCIES } from '../../utils/formatCurrency';

const NavbarUserMenu = ({ user, currency, setCurrency, handleSignOut }) => {
    const fallbackAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.displayName || 'User')}&background=0284c7&color=fff`;

    return (
        <div className='flex gap-2 items-center'>
            <div className="dropdown dropdown-end">
                <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar hover:scale-110 transition-transform duration-200">
                    <div className="w-10 rounded-full ring-2 ring-blue-500 ring-offset-base-100 ring-offset-2 hover:ring-4 transition-all duration-300">
                        <img alt="User Avatar" src={user?.photoURL || fallbackAvatar} referrerPolicy="no-referrer" onError={(e) => { e.target.onerror = null; e.target.src = fallbackAvatar; }} className="w-full h-full object-cover" />
                    </div>
                </div>
                <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-72 p-4 shadow-xl border border-base-300 dark:border-base-content/10">
                    <li className="menu-title px-0 py-2 mb-2">
                        <div className="flex flex-col gap-1 w-full">
                            <span className="text-base font-bold text-blue-600 dark:text-blue-400 truncate">{user?.displayName}</span>
                            <span className="text-xs text-base-content/70 wrap-break-word leading-relaxed">{user?.email}</span>
                        </div>
                    </li>
                    <div className="divider my-1"></div>
                    <li className="pointer-events-auto">
                        <div className="flex flex-col gap-2 px-2 py-2 hover:bg-transparent cursor-default">
                            <span className="text-xs font-semibold text-base-content/70">Currency</span>
                            <div className="grid grid-cols-4 gap-1 w-full">
                                {CURRENCIES.map(c => (
                                    <button
                                        key={c.code}
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); setCurrency(c.code); }}
                                        className={`py-1.5 text-xs font-bold rounded-lg border transition-all ${currency === c.code ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white border-transparent shadow-sm' : 'bg-base-200 text-base-content/70 border-base-content/10 hover:border-blue-400 hover:text-base-content'}`}
                                        title={c.label}
                                    >
                                        {c.symbol} {c.code}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </li>
                    <li>
                        <button onClick={handleSignOut} className="text-base-content hover:bg-blue-50 dark:hover:bg-blue-500/10 hover:text-blue-600 dark:hover:text-blue-400 rounded-lg transition-colors duration-200 py-2.5">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            <span className="font-semibold">Logout</span>
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default NavbarUserMenu;

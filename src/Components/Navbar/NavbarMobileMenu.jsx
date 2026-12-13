import { NavLink } from 'react-router';
import ThemeToggle from './ThemeToggle';

const NavbarMobileMenu = ({ navItems, navLinkClass, isChecked, handleThemeChange }) => {
    return (
        <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden -ml-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-base-content" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
                </svg>
            </div>
            <ul tabIndex="-1" className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1000 mt-3 w-64 max-w-[90vw] p-2 shadow-lg border border-base-300 space-y-1">
                {navItems.map(item => (
                    <li key={item.to}>
                        <NavLink to={item.to} className={navLinkClass}>{item.label}</NavLink>
                    </li>
                ))}
                <li className="block lg:hidden pt-2 border-t border-base-content/10 mt-2">
                    <div className='flex items-center justify-between py-2'>
                        <span className="font-semibold text-sm text-base-content">Theme</span>
                        <ThemeToggle isChecked={isChecked} onChange={handleThemeChange} size="sm" />
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default NavbarMobileMenu;

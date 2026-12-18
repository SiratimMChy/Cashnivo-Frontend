import { Sun, Moon } from 'lucide-react';

const ThemeToggle = ({ isChecked, onChange, size = 'lg' }) => {
    const isSmall = size === 'sm';

    return (
        <button
            type="button"
            onClick={onChange}
            role="switch"
            aria-checked={isChecked}
            aria-label="Toggle dark mode"
            title={isChecked ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`relative inline-flex items-center rounded-full border border-base-content/15 bg-base-200 hover:border-blue-500/40 transition-colors duration-300 cursor-pointer shrink-0 ${isSmall ? 'w-12 h-6 p-0.5' : 'w-14 h-7 p-0.5'}`}
        >
            <span className="sr-only">Toggle theme</span>
            <span
                className={`flex items-center justify-center rounded-full bg-linear-to-r from-blue-600 to-cyan-600 text-white shadow-sm transition-transform duration-300 ${isSmall ? 'w-5 h-5' : 'w-6 h-6'} ${isChecked ? (isSmall ? 'translate-x-6' : 'translate-x-7') : 'translate-x-0'}`}
            >
                {isChecked
                    ? <Moon size={isSmall ? 11 : 13} />
                    : <Sun size={isSmall ? 11 : 13} />}
            </span>
        </button>
    );
};

export default ThemeToggle;

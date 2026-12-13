import { Link } from 'react-router';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import logo from '../../assets/logo.png';
import FooterLinkColumn from './FooterLinkColumn';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/dashboard/dashboardhome', label: 'Dashboard' },
    { to: '/categories', label: 'Categories' },
];

const companyLinks = [
    { to: '/about-us', label: 'About Us' },
    { to: '/contact', label: 'Contact Us' },
    { to: '/terms-conditions', label: 'Terms & Conditions' },
];

const Footer = () => {
    return (
        <div className="w-full bg-base-200 px-6 pt-10 pb-5 border-t border-base-300 lg:px-30 mx-auto">
            <footer className="footer grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-20 text-base-content pb-10">
                <aside>
                    <Link to="/" className="flex items-center gap-2 font-extrabold text-2xl bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4 hover:opacity-90 transition-opacity">
                        <img src={logo} alt="Cashnivo Logo" className="w-10 h-10" />
                        <span>Cashnivo</span>
                    </Link>
                    <p className="max-w-md text-base-content/80 mb-4 text-sm leading-relaxed">
                        Manage your expenses smarter. Track spending, set budgets, and achieve your financial goals with ease.
                    </p>
                </aside>

                <FooterLinkColumn title="Navigation" links={navLinks} />
                <FooterLinkColumn title="Company" links={companyLinks} />

                <nav>
                    <h6 className="text-base-content text-lg font-semibold mb-4">Contact Us</h6>
                    <div className="space-y-3">
                        <a href="mailto:info@cashnivo.com" className="flex items-center gap-2 text-base-content/80 text-sm font-semibold hover:text-blue-600 transition-colors duration-200">
                            <MdEmail className="w-5 h-5 shrink-0" />
                            <span>info@cashnivo.com</span>
                        </a>
                        <a href="tel:+8801777000000" className="flex items-center gap-2 text-base-content/80 text-sm font-semibold hover:text-blue-600 transition-colors duration-200">
                            <MdPhone className="w-5 h-5 shrink-0" />
                            <span>+880 1777-000000</span>
                        </a>
                        <div className="flex items-start gap-2 text-base-content/80 text-sm font-semibold hover:text-blue-600 transition-colors duration-200">
                            <MdLocationOn className="w-5 h-5 mt-0.5 shrink-0" />
                            <span>Sylhet, Bangladesh</span>
                        </div>
                    </div>
                </nav>
            </footer>

            <div className="border-t border-base-content/20 pt-6 text-center text-base-content/70 text-sm">
                <p>© {new Date().getFullYear()} Cashnivo -- All Rights Reserved.</p>
            </div>
        </div>
    );
};

export default Footer;

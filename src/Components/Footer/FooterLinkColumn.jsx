import { Link } from 'react-router';

const FooterLinkColumn = ({ title, links }) => {
    return (
        <nav>
            <h6 className="text-base-content text-lg font-semibold mb-4">{title}</h6>
            <ul className="space-y-3">
                {links.map((item) => (
                    <li key={item.to}>
                        <Link
                            to={item.to}
                            className="text-base-content/80 text-sm font-semibold hover:text-blue-600 transition-colors duration-200"
                        >
                            {item.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default FooterLinkColumn;

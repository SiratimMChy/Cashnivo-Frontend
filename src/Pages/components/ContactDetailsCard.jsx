import { Link } from 'react-router';

const ContactDetailsCard = () => {
    return (
        <div className="card bg-base-200 border border-base-content/10 shadow-sm p-4 sm:p-8">
            <h2 className="text-lg sm:text-xl font-bold mb-3 sm:mb-4">Contact details</h2>
            <div className="space-y-4 sm:space-y-6 text-xs sm:text-sm text-base-content/80">
                <div>
                    <p className="font-semibold text-base-content mb-2">Customer support</p>
                    <p>support@cashnivo.com</p>
                    <p>+880 1777-76677777</p>
                </div>
                <div>
                    <p className="font-semibold text-base-content mb-2">Office hours</p>
                    <p>Monday - Friday</p>
                    <p>9:00 AM - 6:00 PM</p>
                </div>
                <div>
                    <p className="font-semibold text-base-content mb-2">Address</p>
                    <p>kumarpara house-6</p>
                    <p>Block-C</p>
                    <p>Sylhet, Sylhet-3100</p>
                </div>
            </div>

            <div className="mt-8 border-t border-base-content/10 pt-6">
                <p className="text-sm text-base-content/60 mb-3">Need immediate help?</p>
                <Link
                    to="/about-us"
                    className="btn btn-outline w-full border-blue-500 text-blue-600 hover:bg-blue-500/10"
                >
                    Learn more about Cashnivo
                </Link>
            </div>
        </div>
    );
};

export default ContactDetailsCard;

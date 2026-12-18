import { FileText, CheckCircle } from 'lucide-react';
import { termsSectionsA } from './components/termsSectionsA';
import { termsSectionsB } from './components/termsSectionsB';

const allSections = [...termsSectionsA, ...termsSectionsB];

const TermsConditions = () => {
    return (
        <div className="min-h-screen bg-base-100 px-4 py-8 lg:px-10">
            <div className="max-w-5xl mx-auto">
                <div className="mb-6 sm:mb-8 text-center">
                    <p className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.25em] font-extrabold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">Cashnivo</p>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-base-content mt-1 mb-2 sm:mb-4">Terms & Conditions</h1>
                    <p className="text-xs sm:text-base text-base-content/70 max-w-2xl mx-auto">Please read these terms and conditions carefully before using Cashnivo expense tracker service.</p>
                    <p className="text-[11px] sm:text-sm text-base-content/50 mt-1 sm:mt-2">Last Updated: May 2026</p>
                </div>

                <div className="space-y-6">
                    {allSections.map((sec) => {
                        const Icon = sec.icon;
                        return (
                            <div key={sec.title} className="card bg-base-200 border border-base-content/10 shadow-sm p-6">
                                <div className="flex items-start gap-3 mb-4">
                                    <div className={`${sec.bg} p-2 rounded-lg`}><Icon className="text-white" size={20} /></div>
                                    <h2 className="text-2xl font-bold text-base-content">{sec.title}</h2>
                                </div>
                                <div className="space-y-3 text-base-content/80">
                                    {sec.paragraphs?.map((p, i) => <p key={i}>{p}</p>)}
                                    {sec.items && <ul className="list-disc list-inside space-y-2 ml-4">{sec.items.map((item, i) => <li key={i}>{item}</li>)}</ul>}
                                    {sec.groups?.map((g, gi) => (
                                        <div key={gi} className={gi > 0 ? 'mt-4' : ''}>
                                            <p className="font-semibold text-base-content mb-2">{g.heading}</p>
                                            <ul className="list-disc list-inside space-y-2 ml-4">{g.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}

                    <div className="card bg-base-200 border border-base-content/10 shadow-sm p-6">
                        <div className="flex items-start gap-3 mb-4">
                            <div className="bg-blue-600 p-2 rounded-lg"><FileText className="text-white" size={20} /></div>
                            <h2 className="text-2xl font-bold text-base-content">12. Contact Us</h2>
                        </div>
                        <div className="space-y-3 text-base-content/80">
                            <p>If you have any questions or concerns about these Terms and Conditions, please contact us:</p>
                            <div className="bg-base-100 p-4 rounded-lg border border-base-300">
                                <p className="font-semibold text-base-content">Cashnivo Support</p>
                                <p>Email: support@cashnivo.com</p>
                                <p>Website: www.cashnivo.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="card bg-gradient-to-r from-blue-600 to-cyan-600 border-none shadow-lg p-6 text-white">
                        <div className="flex items-start gap-3">
                            <CheckCircle size={24} className="shrink-0 mt-1" />
                            <div>
                                <h3 className="text-xl font-bold mb-2">Agreement</h3>
                                <p className="text-white/90">By using Cashnivo, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. Thank you for choosing Cashnivo to manage your finances!</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermsConditions;

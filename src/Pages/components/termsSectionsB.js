import { FileText, Shield, Lock, AlertCircle, XCircle } from 'lucide-react';

export const termsSectionsB = [
    {
        icon: Lock, bg: 'bg-indigo-600', title: '6. Data and Privacy',
        groups: [
            {
                heading: 'Your Data:',
                items: [
                    'You retain ownership of all data you input into Cashnivo',
                    'We store your financial data securely using industry-standard encryption',
                    'We will never sell your personal or financial data to third parties',
                    'You can export or delete your data at any time'
                ]
            },
            {
                heading: 'Data Collection:',
                items: [
                    'We collect only the information necessary to provide our services',
                    'We use cookies and similar technologies to improve user experience',
                    'Please refer to our Privacy Policy for detailed information'
                ]
            }
        ]
    },
    {
        icon: Shield, bg: 'bg-orange-600', title: '7. Intellectual Property',
        paragraphs: [
            'All content, features, and functionality of Cashnivo, including but not limited to text, graphics, logos, icons, images, and software, are the exclusive property of Cashnivo and are protected by copyright, trademark, and other intellectual property laws.',
            'You may not copy, modify, distribute, sell, or lease any part of our service without our explicit written permission.'
        ]
    },
    {
        icon: AlertCircle, bg: 'bg-yellow-600', title: '8. Service Availability',
        paragraphs: [
            'We strive to provide uninterrupted service, but we do not guarantee that Cashnivo will be available at all times. We may experience downtime for maintenance, updates, or unforeseen technical issues.',
            'We reserve the right to modify, suspend, or discontinue any part of the service at any time without prior notice.'
        ]
    },
    {
        icon: AlertCircle, bg: 'bg-red-600', title: '9. Limitation of Liability',
        paragraphs: [
            'Cashnivo is provided "as is" without warranties of any kind. We are not liable for any direct, indirect, incidental, consequential, or punitive damages arising from your use of the service.',
            'We are not responsible for any financial decisions you make based on the data or insights provided by Cashnivo. You should consult with a qualified financial advisor for professional advice.'
        ]
    },
    {
        icon: XCircle, bg: 'bg-gray-600', title: '10. Termination',
        paragraphs: [
            'You may terminate your account at any time by contacting us or using the account deletion feature.',
            'We reserve the right to suspend or terminate your account if you violate these Terms or engage in any prohibited activities.',
            'Upon termination, your right to use the service will immediately cease, and we may delete your data in accordance with our data retention policies.'
        ]
    },
    {
        icon: FileText, bg: 'bg-teal-600', title: '11. Changes to Terms',
        paragraphs: [
            'We reserve the right to modify these Terms at any time. We will notify you of any significant changes by email or through the service.',
            'Your continued use of Cashnivo after changes are made constitutes your acceptance of the new Terms.'
        ]
    },
];

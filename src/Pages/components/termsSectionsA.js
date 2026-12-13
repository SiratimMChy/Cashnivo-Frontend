import { FileText, Shield, CheckCircle, XCircle } from 'lucide-react';

export const termsSectionsA = [
    {
        icon: FileText, bg: 'bg-blue-600', title: '1. Introduction',
        paragraphs: [
            'Welcome to Cashnivo! These Terms and Conditions ("Terms") govern your use of our expense tracking application and services. By accessing or using Cashnivo, you agree to be bound by these Terms.',
            'Cashnivo is a personal finance management tool designed to help you track your income and expenses, manage categories, and gain insights into your financial habits.'
        ]
    },
    {
        icon: CheckCircle, bg: 'bg-green-600', title: '2. Acceptance of Terms',
        paragraphs: [
            'By creating an account and using Cashnivo, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.',
            'If you do not agree to these Terms, please do not use our service.'
        ]
    },
    {
        icon: Shield, bg: 'bg-purple-600', title: '3. User Accounts',
        groups: [
            {
                heading: 'Account Registration:',
                items: [
                    'You must provide accurate and complete information during registration',
                    'You are responsible for maintaining the confidentiality of your account credentials',
                    'You must be at least 13 years old to use Cashnivo',
                    'One person or entity may not maintain more than one account'
                ]
            },
            {
                heading: 'Account Security:',
                items: [
                    'You are responsible for all activities that occur under your account',
                    'Notify us immediately of any unauthorized use of your account',
                    'We are not liable for any loss or damage arising from your failure to maintain account security'
                ]
            }
        ]
    },
    {
        icon: CheckCircle, bg: 'bg-cyan-600', title: '4. Permitted Use',
        paragraphs: ['You may use Cashnivo to:'],
        items: [
            'Track your personal income and expenses',
            'Create and manage custom categories',
            'View financial statistics and reports',
            'Manage your transaction history'
        ]
    },
    {
        icon: XCircle, bg: 'bg-red-600', title: '5. Prohibited Activities',
        paragraphs: ['You agree NOT to:'],
        items: [
            'Use the service for any illegal or unauthorized purpose',
            "Attempt to gain unauthorized access to our systems or other users' accounts",
            'Upload malicious code, viruses, or any harmful content',
            'Interfere with or disrupt the service or servers',
            'Use automated systems or bots to access the service',
            'Reverse engineer, decompile, or disassemble any part of the service',
            'Share your account credentials with others',
            'Use the service to store or transmit illegal content'
        ]
    },
];

import { Target, FolderOpen, PiggyBank } from 'lucide-react';
import { MdDashboard, MdOutlineAddCircle } from 'react-icons/md';
import { PiUserCircleGearFill } from "react-icons/pi";
import { SiMoneygram } from 'react-icons/si';

export const asideNavLinks = [
    {
        to: '/dashboard/dashboardhome',
        end: true,
        icon: <MdDashboard className="w-5 h-5" />,
        label: 'Dashboard'
    },
    {
        to: '/dashboard/add-transaction',
        icon: <MdOutlineAddCircle className="w-5 h-5" />,
        label: 'Add Transaction'
    },
    {
        to: '/dashboard/Profile',
        icon: <PiUserCircleGearFill className="w-5 h-5" />,
        label: 'Profile'
    },
    {
        to: '/dashboard/transactions',
        icon: <SiMoneygram className="w-5 h-5" />,
        label: 'Transactions'
    },
    {
        to: '/dashboard/categories',
        icon: <FolderOpen className="w-5 h-5" />,
        label: 'Categories'
    },
    {
        to: '/dashboard/budgets',
        icon: <Target className="w-5 h-5" />,
        label: 'Budgets'
    },
    {
        to: '/dashboard/goals',
        icon: <PiggyBank className="w-5 h-5" />,
        label: 'Savings Goals'
    },
];

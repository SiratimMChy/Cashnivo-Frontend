export const CURRENCIES = [
    { code: 'USD', symbol: '$', label: 'USD ($)' },
    { code: 'BDT', symbol: '৳', label: 'BDT (৳)' },
    { code: 'EUR', symbol: '€', label: 'EUR (€)' },
    { code: 'GBP', symbol: '£', label: 'GBP (£)' },
];

const SYMBOL_MAP = Object.fromEntries(CURRENCIES.map(c => [c.code, c.symbol]));

/**
 * Format a numeric amount using the selected currency symbol.
 */
export const formatCurrency = (amount, currencyCode = 'USD', { compact = false } = {}) => {
    const num = Number(amount) || 0;
    const symbol = SYMBOL_MAP[currencyCode] || '$';
    const absNum = Math.abs(num);
    const sign = num < 0 ? '-' : '';

    const formatted = new Intl.NumberFormat('en-US', compact
        ? { notation: 'compact', maximumFractionDigits: 1 }
        : { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    ).format(absNum);

    return `${sign}${symbol}${formatted}`;
};

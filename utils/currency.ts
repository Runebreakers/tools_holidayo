export const formatCurrency = (value: number) => {
    return !Number.isNaN(value) ? value.toFixed(2) + ' €' : '';
};

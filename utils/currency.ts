export const formatCurrency = (value: number, seperator: string = ',') => {
    return (!Number.isNaN(value) ? value.toFixed(2) + ' €' : '').replace(
        '.',
        seperator,
    );
};

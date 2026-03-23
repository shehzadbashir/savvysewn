export const CURRENCY_SYMBOL = 'PKR';
export const CURRENCY_CODE = 'PKR';

export const formatPrice = (price) => {
  return `PKR ${Number(price).toLocaleString('en-PK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })}`;
};

export const parsePrice = (priceString) => {
  return parseFloat(priceString.replace(/[^0-9.-]+/g, ''));
};

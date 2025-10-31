export const formatKES = (amount: number): string => {
  return `KES ${amount.toLocaleString('en-KE')}`;
};

export const parseKES = (value: string): number => {
  return parseInt(value.replace(/[^0-9]/g, '')) || 0;
};

export const TELEGRAM_URL = 'https://t.me/paypaldonecogel';
export const WHATSAPP_NUMBER = '6288274325328';
export type ExchangeMode = 'jual' | 'beli';

export function isCustomRate(amount: number, mode: ExchangeMode): boolean {
  return mode === 'jual' && amount > 1000;
}

export function exchangeRate(amount: number, mode: ExchangeMode): number {
  if (mode === 'beli') return 18500;
  if (amount < 100) return 14000;
  if (amount <= 500) return 15800;
  if (amount <= 1000) return 16200;
  return 0;
}

export function exchangeTotal(amount: number, mode: ExchangeMode): number {
  if (isCustomRate(amount, mode)) return 0;
  return Math.max(0, amount) * exchangeRate(amount, mode);
}

export const rupiah = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value);

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

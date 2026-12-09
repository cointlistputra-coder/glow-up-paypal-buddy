import { describe, it, expect } from 'vitest';
import { exchangeRate, exchangeTotal, isCustomRate, TELEGRAM_URL, whatsappUrl } from './paypal';

describe('Exchange rate rules', () => {
  it('uses 14000 below $100', () => expect(exchangeRate(99, 'jual')).toBe(14000));
  it('uses 15800 for $100 to $500', () => {
    expect(exchangeRate(100, 'jual')).toBe(15800);
    expect(exchangeRate(500, 'jual')).toBe(15800);
  });
  it('uses 16200 for $501 to $999', () => {
    expect(exchangeRate(501, 'jual')).toBe(16200);
    expect(exchangeRate(999, 'jual')).toBe(16200);
  });
  it('marks $1001+ as custom rate to confirm with admin', () => {
    expect(isCustomRate(1001, 'jual')).toBe(true);
    expect(exchangeRate(1001, 'jual')).toBe(0);
    expect(exchangeTotal(1001, 'jual')).toBe(0);
  });
  it('retains the buy rate on either side of the threshold', () => {
    expect(exchangeRate(99, 'beli')).toBe(18500);
    expect(exchangeRate(100, 'beli')).toBe(18500);
  });
  it('multiplies USD by the rate', () => expect(exchangeTotal(100, 'jual')).toBe(1580000));
  it('does not produce a negative order value', () => expect(exchangeTotal(-1, 'jual')).toBe(0));
  it('uses the requested Telegram testimonial destination', () => expect(TELEGRAM_URL).toBe('https://t.me/paypaldonecogel'));
  it('preserves the original WhatsApp contact', () => expect(whatsappUrl('Halo')).toBe('https://wa.me/6288274325328?text=Halo'));
});

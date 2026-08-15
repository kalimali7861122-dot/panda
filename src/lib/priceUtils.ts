import { MenuItem } from '../types';

/**
 * Calculates the 40% discounted price for any menu item.
 */
export function getDiscountedPrice(price: number): number {
  return Math.round(price * 0.6);
}

/**
 * Gets both original and discounted prices for consistent rendering.
 */
export function getItemPrices(item: MenuItem) {
  const original = item.price;
  const discounted = getDiscountedPrice(original);
  return { original, discounted };
}

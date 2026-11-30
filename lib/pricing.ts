import { MERCADOPAGO_SURCHARGE_RATE } from './constants';

/** Card price = cash/transfer price + surcharge, rounded to whole pesos. */
export function cardPrice(cashPrice: number): number {
  return Math.round(cashPrice * (1 + MERCADOPAGO_SURCHARGE_RATE));
}

/** Fixed installment amount for a card total. */
export function installmentAmount(cardTotal: number): number {
  return cardTotal / 6;
}

import { MERCADOPAGO_SURCHARGE_RATE, OFFLINE_DEPOSIT_RATE } from './constants';

/** Card price = cash/transfer price + surcharge, rounded to whole pesos. */
export function cardPrice(cashPrice: number): number {
  return Math.round(cashPrice * (1 + MERCADOPAGO_SURCHARGE_RATE));
}

/** Fixed installment amount for a card total. */
export function installmentAmount(cardTotal: number): number {
  return cardTotal / 6;
}

/** Cash/transfer deposit, rounded to whole pesos. */
export function depositAmount(cashTotal: number): number {
  return Math.round(cashTotal * OFFLINE_DEPOSIT_RATE);
}

/** What is left to pay on delivery/pickup. */
export function balanceAmount(cashTotal: number): number {
  return Math.round(cashTotal - depositAmount(cashTotal));
}

export const SESSION_COOKIE = 'casa-wiki-session-id';

/** MercadoPago surcharge over the cash/transfer price (card price = cash × 1.25). */
export const MERCADOPAGO_SURCHARGE_RATE = 0.25;

/** Installments offered by MercadoPago Checkout Pro. */
export const MAX_INSTALLMENTS = 6;

/** Display-only discount of the cash price vs. the card price (1 - 1/1.25). */
export const CASH_DISCOUNT_RATE = 0.2;

/** Deposit required on cash/transfer orders (pickup or delivery): 50%. */
export const OFFLINE_DEPOSIT_RATE = 0.5;

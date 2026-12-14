import type { OrderStatus } from './types';

/** Short human reference shown to the customer (Ref. CW-XXXXXXXX). */
export function orderReference(id: string): string {
  return id.slice(0, 8).toUpperCase();
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  processing_payment: 'Procesando pago',
  pending_transfer: 'Pendiente de transferencia',
  paid_preparing: 'En preparación',
  paid_ready_to_ship: 'Listo para enviar',
  paid_shipped: 'En camino',
  paid_delivered: 'Entregado',
  cancelled: 'Cancelado',
  expired: 'Expirado',
  refunded: 'Reembolsado',
};

/** Structured shipping lines, in the order the courier needs them. */
export function deliveryLines(order: {
  deliveryAddress: string;
  deliveryNumber: string;
  deliveryFloor: string;
  deliveryApartment: string;
  deliveryCity: string;
  deliveryState: string;
  deliveryPostalCode: string;
  deliveryNotes: string;
}): string[] {
  const lines: string[] = [];
  const street = [
    [order.deliveryAddress, order.deliveryNumber].filter(Boolean).join(' '),
    order.deliveryFloor && `Piso ${order.deliveryFloor}`,
    order.deliveryApartment && `Depto ${order.deliveryApartment}`,
  ]
    .filter(Boolean)
    .join(', ');
  if (street) lines.push(street);
  const locality = [order.deliveryCity, order.deliveryState, order.deliveryPostalCode]
    .filter(Boolean)
    .join(' · ');
  if (locality) lines.push(locality);
  if (order.deliveryNotes) lines.push(`Referencias: ${order.deliveryNotes}`);
  return lines;
}

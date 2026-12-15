import { backendFetch } from './backend';
import { identityHeaders } from './server-auth';
import type { BackendOrder, Order, OrderStatus } from './types';

const KNOWN: OrderStatus[] = [
  'processing_payment',
  'pending_transfer',
  'paid_preparing',
  'paid_ready_to_ship',
  'paid_shipped',
  'paid_delivered',
  'cancelled',
  'expired',
  'refunded',
];

export function mapOrder(order: BackendOrder): Order {
  const items = (order.items ?? []).map((item) => {
    const image =
      item.productVariation?.images?.find((img) => img.isMain) ??
      item.productVariation?.images?.[0];
    return {
      id: item.id,
      productVariationId: item.productVariationId,
      name: item.title,
      price: Number(item.unitPrice),
      quantity: item.quantity,
      image: image?.url ?? '',
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return {
    id: order.id,
    status: (KNOWN as string[]).includes(order.status)
      ? (order.status as OrderStatus)
      : 'processing_payment',
    total: Number(order.totalAmount ?? subtotal),
    subtotal,
    createdAt: order.createdAt,
    customerName: order.customerName ?? '',
    customerEmail: order.customerEmail ?? '',
    customerPhone: order.customerPhone ?? '',
    customerDni: order.customerDni ?? '',
    deliveryMethod: order.deliveryMethod ?? '',
    deliveryAddress: order.deliveryAddress ?? '',
    deliveryNumber: order.deliveryNumber ?? '',
    deliveryFloor: order.deliveryFloor ?? '',
    deliveryApartment: order.deliveryApartment ?? '',
    deliveryCity: order.deliveryCity ?? '',
    deliveryState: order.deliveryState ?? '',
    deliveryPostalCode: order.deliveryPostalCode ?? '',
    deliveryNotes: order.deliveryNotes ?? '',
    depositAmount:
      order.depositAmount === null || order.depositAmount === undefined
        ? null
        : Number(order.depositAmount),
    balanceAmount:
      order.balanceAmount === null || order.balanceAmount === undefined
        ? null
        : Number(order.balanceAmount),
    depositPaidAt: order.depositPaidAt ?? null,
    items,
  };
}

export async function getOrders(): Promise<Order[]> {
  try {
    const orders = await backendFetch<BackendOrder[]>('/api/orders', {
      headers: await identityHeaders(),
    });
    return orders.map(mapOrder);
  } catch {
    return [];
  }
}

export async function getOrder(id: string): Promise<Order | null> {
  try {
    const order = await backendFetch<BackendOrder>(
      `/api/orders/${encodeURIComponent(id)}`,
      { headers: await identityHeaders() },
    );
    return mapOrder(order);
  } catch {
    return null;
  }
}

/**
 * Fetch an order for the public receipt link the admin shares with the buyer.
 * Authenticated by the signed token only — no shopper session involved.
 */
export async function getOrderForReceipt(
  id: string,
  token: string,
): Promise<Order | null> {
  try {
    const order = await backendFetch<BackendOrder>(
      `/api/orders/receipt/${encodeURIComponent(id)}?token=${encodeURIComponent(token)}`,
    );
    return mapOrder(order);
  } catch {
    return null;
  }
}

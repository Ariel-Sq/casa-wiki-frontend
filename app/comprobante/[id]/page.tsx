import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getOrderForReceipt } from '@/lib/orders';
import { OrderReceipt } from '@/components/order-receipt';
import { PrintOnLoad } from '@/components/print-on-load';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Comprobante del pedido',
  robots: { index: false, follow: false },
};

/**
 * Public receipt link the admin shares with the buyer over WhatsApp or email.
 * No session: access is granted by the signed token (`?t=`) the backend
 * validates, and the route is excluded from the site's Basic Auth gate in
 * middleware.ts. Missing or invalid token → 404.
 */
export default async function PublicReceiptPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ t?: string; print?: string }>;
}) {
  const { id } = await params;
  const { t, print } = await searchParams;
  if (!t) notFound();

  const order = await getOrderForReceipt(id, t);
  if (!order) notFound();

  return (
    <div className="shell py-8">
      {print === '1' ? <PrintOnLoad /> : null}
      <div className="mx-auto max-w-[820px]">
        <div className="mb-4 flex items-center justify-end print:hidden">
          <a
            href={`/comprobante/${order.id}?t=${encodeURIComponent(t)}&print=1`}
            className="btn bg-ink px-5 py-2.5 text-[11.5px] font-semibold text-white hover:bg-olive-dark"
          >
            Imprimir / guardar PDF
          </a>
        </div>

        <OrderReceipt order={order} />
      </div>
    </div>
  );
}

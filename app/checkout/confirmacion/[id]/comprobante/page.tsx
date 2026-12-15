import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrder } from '@/lib/orders';
import { PrintOnLoad } from '@/components/print-on-load';
import { OrderReceipt } from '@/components/order-receipt';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Comprobante del pedido',
  robots: { index: false, follow: false },
};

/**
 * Printable receipt for the shopper's own order (session-authenticated).
 * The admin also shares a signed public link — see app/comprobante/[id].
 */
export default async function ReceiptPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ print?: string }>;
}) {
  const { id } = await params;
  const { print } = await searchParams;
  const order = await getOrder(id);
  if (!order) notFound();

  return (
    <div className="shell py-8">
      {print === '1' ? <PrintOnLoad /> : null}

      <div className="mx-auto max-w-[820px]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href={`/checkout/confirmacion/${order.id}`}
            className="text-[11.5px] font-semibold text-muted hover:text-olive-dark"
          >
            ← Volver al pedido
          </Link>
          <a
            href={`/checkout/confirmacion/${order.id}/comprobante?print=1`}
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

import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrder } from '@/lib/orders';
import { deliveryLines, orderReference, ORDER_STATUS_LABELS } from '@/lib/order-format';
import { cardPrice } from '@/lib/pricing';
import { formatPrice } from '@/lib/utils';
import { SITE_URL } from '@/lib/env';
import { CONTACT_EMAIL, SITE_NAME } from '@/lib/site';
import { PrintOnLoad } from '@/components/print-on-load';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Comprobante del pedido',
  robots: { index: false, follow: false },
};

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' }).format(date);
}

/**
 * Printable receipt for a single order. Laid out for one A4 page so the buyer
 * can keep a copy without printing the whole confirmation screen.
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

  const reference = orderReference(order.id);
  const isDeposit = order.depositAmount !== null;
  const subtotal = isDeposit ? order.subtotal : order.total;
  const shipping = deliveryLines(order);
  const site = SITE_URL.replace(/\/$/, '').replace(/^https?:\/\//, '');

  return (
    <div className="shell py-8">
      {/* Screen-only toolbar and print rules. */}
      <style>{`
        @media print {
          @page { size: A4; margin: 14mm; }
          html, body { background: #fff !important; }
        }
      `}</style>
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

        <article className="rounded-2xl border border-line bg-white px-9 py-9 print:rounded-none print:border-0 print:px-0 print:py-0">
          <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-6">
            <div>
              <Image
                src="/casa-wiki-logo-oficial.png"
                alt={SITE_NAME}
                width={245}
                height={46}
                priority
                className="h-[38px] w-auto print:h-[34px]"
              />
              <p className="mt-3 max-w-[280px] text-[10.5px] leading-snug text-muted">
                Muebles de álamo macizo · Fabricación nacional
              </p>
            </div>
            <div className="text-right">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                Comprobante de pedido
              </p>
              <p className="mt-1 font-display text-[22px] leading-none">Ref. CW-{reference}</p>
              <p className="mt-1.5 text-[11px] text-muted">{formatDate(order.createdAt)}</p>
              <p className="mt-1 text-[11px] font-semibold text-olive-dark">
                {ORDER_STATUS_LABELS[order.status]}
              </p>
            </div>
          </header>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <section>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                Cliente
              </p>
              <p className="mt-2 text-[12.5px] font-semibold">{order.customerName || '—'}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-muted">
                {order.customerDni ? `DNI ${order.customerDni}` : null}
                {order.customerDni && order.customerEmail ? ' · ' : null}
                {order.customerEmail || null}
                {(order.customerDni || order.customerEmail) && order.customerPhone ? <br /> : null}
                {order.customerPhone ? `Tel. ${order.customerPhone}` : null}
              </p>
            </section>

            <section>
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                {order.deliveryMethod === 'pickup' ? 'Retiro' : 'Entrega'}
              </p>
              <p className="mt-2 whitespace-pre-line text-[11.5px] leading-relaxed text-muted">
                {order.deliveryMethod === 'pickup'
                  ? 'Retiro en nuestro depósito · Buenos Aires'
                  : shipping.length
                    ? shipping.join('\n')
                    : 'Dirección a coordinar por WhatsApp'}
              </p>
            </section>
          </div>

          <table className="mt-7 w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="pb-2 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Detalle
                </th>
                <th className="pb-2 text-center text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Cant.
                </th>
                <th className="pb-2 text-right text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Precio
                </th>
                <th className="pb-2 text-right text-[9.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Importe
                </th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => {
                const unit = isDeposit ? item.price : cardPrice(item.price);
                return (
                  <tr key={item.id} className="border-b border-line/70">
                    <td className="py-2.5 pr-3 text-[11.5px] leading-snug">{item.name}</td>
                    <td className="py-2.5 text-center text-[11.5px]">{item.quantity}</td>
                    <td className="py-2.5 text-right text-[11.5px]">{formatPrice(unit)}</td>
                    <td className="py-2.5 text-right text-[11.5px] font-semibold">
                      {formatPrice(unit * item.quantity)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="mt-5 flex justify-end">
            <div className="w-full max-w-[320px] space-y-1.5">
              <div className="flex justify-between text-[11.5px]">
                <span className="text-muted">Subtotal productos</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-[11.5px]">
                <span className="text-muted">Envío</span>
                <span className="text-olive-dark">A coordinar</span>
              </div>
              <div className="flex justify-between text-[11.5px]">
                <span className="text-muted">Montaje</span>
                <span className="text-olive-dark">A coordinar</span>
              </div>
              {isDeposit ? (
                <>
                  <div className="flex justify-between text-[11.5px]">
                    <span className="text-muted">Seña 50% por transferencia</span>
                    <span className="font-semibold">
                      {formatPrice(order.depositAmount ?? 0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11.5px]">
                    <span className="text-muted">
                      Saldo {order.deliveryMethod === 'pickup' ? 'al retirar' : 'al entregar'}
                    </span>
                    <span>{formatPrice(order.balanceAmount ?? 0)}</span>
                  </div>
                </>
              ) : null}
              <div className="flex items-end justify-between border-t border-line pt-2">
                <span className="text-[12.5px] font-semibold">Total</span>
                <span className="font-display text-[24px] leading-none">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          </div>

          {isDeposit ? (
            <p className="mt-5 rounded-lg bg-surface-low px-4 py-3 text-[10.5px] leading-relaxed text-muted">
              {order.depositPaidAt
                ? 'Seña acreditada. Coordinamos la entrega por WhatsApp.'
                : 'Los datos para transferir la seña se envían por WhatsApp al confirmar el pedido.'}
            </p>
          ) : null}

          <footer className="mt-7 border-t border-line pt-4 text-[9.5px] leading-relaxed text-muted">
            <p>
              Comprobante interno de pedido — no válido como factura. El envío y el montaje se
              cotizan y confirman por WhatsApp.
            </p>
            <p className="mt-1">
              {SITE_NAME} · {CONTACT_EMAIL} · {site}
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
}

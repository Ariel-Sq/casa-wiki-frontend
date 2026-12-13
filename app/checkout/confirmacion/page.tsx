import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

/**
 * MercadoPago returns the shopper to a fixed back_url and appends
 * `external_reference` (our order id) as a query param. This page forwards to
 * the real confirmation route so the receipt renders for the right order.
 */
export default async function CheckoutReturnPage({
  searchParams,
}: {
  searchParams: Promise<{
    external_reference?: string;
    status?: string;
  }>;
}) {
  const { external_reference } = await searchParams;

  if (external_reference) {
    redirect(`/checkout/confirmacion/${external_reference}`);
  }

  redirect('/cuenta');
}

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CreditCard,
  Loader2,
  Lock,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { createCheckoutAction, type CheckoutInput } from '@/app/actions/checkout';
import { useCart } from './cart-provider';
import { WhatsAppIcon } from './whatsapp-icon';
import { MAX_INSTALLMENTS, MERCADOPAGO_SURCHARGE_RATE } from '@/lib/constants';
import { PROVINCIAS } from '@/lib/provincias';
import { cn, formatPrice } from '@/lib/utils';
import { balanceAmount, cardPrice, depositAmount } from '@/lib/pricing';
import type { Profile } from '@/lib/types';

export function CheckoutClient({ defaults }: { defaults: Profile | null }) {
  const { cart, pending: cartPending } = useCart();
  const router = useRouter();
  const mpEnabled = process.env.NEXT_PUBLIC_MP_ENABLED === 'true';
  const [firstName, setFirstName] = useState(defaults?.firstName ?? '');
  const [lastName, setLastName] = useState(defaults?.lastName ?? '');
  const [email, setEmail] = useState(defaults?.email ?? '');
  const [phone, setPhone] = useState(defaults?.phoneNumber ?? '');
  const [dni, setDni] = useState(defaults?.dni ?? '');
  const [delivery, setDelivery] = useState<'delivery' | 'pickup'>('delivery');
  const [address, setAddress] = useState(defaults?.address ?? '');
  const [addressNumber, setAddressNumber] = useState(defaults?.addressNumber ?? '');
  const [floor, setFloor] = useState(defaults?.floor ?? '');
  const [apartment, setApartment] = useState(defaults?.apartment ?? '');
  const [city, setCity] = useState(defaults?.city ?? '');
  const [state, setState] = useState(defaults?.state ?? '');
  const [postalCode, setPostalCode] = useState(defaults?.zipCode ?? '');
  const [notes, setNotes] = useState(defaults?.deliveryNotes ?? '');
  const [payment, setPayment] = useState<'offline' | 'mercadopago'>('offline');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const idempotencyKey = useMemo(() => crypto.randomUUID(), []);

  const cardTotal = cardPrice(cart.subtotal);
  const surcharge = cardTotal - cart.subtotal;
  const total = payment === 'mercadopago' ? cardTotal : cart.subtotal;
  const deposit = payment === 'offline' ? depositAmount(total) : 0;
  const balance = payment === 'offline' ? balanceAmount(total) : 0;

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim() || !dni.trim()) {
      setError('Completá tu nombre, apellido y DNI.');
      return;
    }

    if (delivery === 'delivery') {
      if (!address.trim() || !addressNumber.trim() || !city.trim() || !state.trim() || !postalCode.trim()) {
        setError('Completá la dirección completa: calle, número, localidad, provincia y código postal.');
        return;
      }
    }

    setSubmitting(true);
    const payload: CheckoutInput = {
      customerFirstName: firstName.trim(),
      customerLastName: lastName.trim(),
      customerEmail: email.trim(),
      customerPhone: phone.trim(),
      customerDni: dni.trim(),
      deliveryMethod: delivery,
      deliveryAddress: delivery === 'delivery' ? address.trim() : undefined,
      deliveryNumber: delivery === 'delivery' ? addressNumber.trim() : undefined,
      deliveryFloor: delivery === 'delivery' ? floor.trim() || undefined : undefined,
      deliveryApartment:
        delivery === 'delivery' ? apartment.trim() || undefined : undefined,
      deliveryCity: delivery === 'delivery' ? city.trim() : undefined,
      deliveryState: delivery === 'delivery' ? state.trim() : undefined,
      deliveryPostalCode:
        delivery === 'delivery' ? postalCode.trim() : undefined,
      deliveryNotes: delivery === 'delivery' ? notes.trim() || undefined : undefined,
      paymentMethod: payment,
      idempotencyKey,
    };

    const result = await createCheckoutAction(payload);
    setSubmitting(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (result.mode === 'mercadopago' && result.checkoutUrl) {
      window.location.href = result.checkoutUrl;
      return;
    }

    if (result.orderId) {
      router.push(`/checkout/confirmacion/${result.orderId}`);
      return;
    }

    setError('No pudimos generar el pedido. Intentá de nuevo.');
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[1fr_380px]">
      <div>
        <Link
          href="/catalogo"
          className="inline-flex items-center gap-2 text-[11.5px] text-muted hover:text-olive-dark"
        >
          <ArrowLeft className="size-3.5" /> Seguir explorando
        </Link>

        <h1 className="mt-4 font-display text-[38px] leading-tight md:text-[46px]">
          Coordinemos tu pieza
        </h1>
        <p className="mt-2 max-w-xl text-[13.5px] leading-relaxed text-muted">
          Completá tus datos y elegí cómo querés abonar. Nuestro equipo te contactará
          por WhatsApp para confirmar entrega, horarios y armado.
        </p>

        <section className="mt-8 rounded-xl border border-line bg-surface p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-olive text-[12px] font-semibold text-white">
              1
            </span>
            <h2 className="font-display text-[22px]">Tus datos de contacto</h2>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                Nombre *
              </span>
              <input
                type="text"
                required
                autoComplete="given-name"
                value={firstName}
                onChange={(event) => setFirstName(event.target.value)}
                placeholder="Ana"
                className="field mt-1.5"
              />
            </label>
            <label className="block">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                Apellido *
              </span>
              <input
                type="text"
                required
                autoComplete="family-name"
                value={lastName}
                onChange={(event) => setLastName(event.target.value)}
                placeholder="Gómez"
                className="field mt-1.5"
              />
            </label>
            <label className="block">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                DNI / CUIT *
              </span>
              <input
                required
                inputMode="numeric"
                value={dni}
                onChange={(event) => setDni(event.target.value)}
                placeholder="30123456"
                className="field mt-1.5"
              />
            </label>
            <label className="block">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                Correo electrónico *
              </span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="ejemplo@casawiki.com"
                className="field mt-1.5"
              />
            </label>
            <label className="block sm:col-span-2 sm:max-w-[280px]">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                WhatsApp *
              </span>
              <input
                type="tel"
                required
                autoComplete="tel"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                placeholder="+54 9 11 0000-0000"
                className="field mt-1.5"
              />
            </label>
          </div>

          {defaults && (
            <p className="mt-4 text-[10.5px] text-muted">
              Completamos tus datos guardados. Podés modificarlos y se actualizan
              en tu cuenta.
            </p>
          )}
        </section>

        <section className="mt-4 rounded-xl border border-line bg-surface p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-olive text-[12px] font-semibold text-white">
              2
            </span>
            <h2 className="font-display text-[22px]">Entrega</h2>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setDelivery('delivery')}
              className={cn(
                'flex items-start gap-3 rounded-xl border p-4 text-left transition-colors',
                delivery === 'delivery'
                  ? 'border-olive bg-olive-pale/60'
                  : 'border-line hover:border-olive/60',
              )}
            >
              <Truck className="mt-0.5 size-5 text-olive-dark" />
              <span>
                <span className="block text-[13px] font-semibold">Envío a domicilio</span>
                <span className="mt-0.5 block text-[11px] text-muted">
                  Coordinamos costo y plazo según tu localidad.
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => setDelivery('pickup')}
              className={cn(
                'flex items-start gap-3 rounded-xl border p-4 text-left transition-colors',
                delivery === 'pickup'
                  ? 'border-olive bg-olive-pale/60'
                  : 'border-line hover:border-olive/60',
              )}
            >
              <Store className="mt-0.5 size-5 text-olive-dark" />
              <span>
                <span className="block text-[13px] font-semibold">Retiro en nuestro depósito</span>
                <span className="mt-0.5 block text-[11px] text-muted">
                  Nuestro depósito en Buenos Aires. Coordinamos día y horario.
                </span>
              </span>
            </button>
          </div>

          {delivery === 'delivery' ? (
            <div className="mt-5 grid gap-4 sm:grid-cols-6">
              <label className="block sm:col-span-4">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Calle *
                </span>
                <input
                  required
                  autoComplete="address-line1"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  placeholder="Av. Siempre Viva"
                  className="field mt-1.5"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Número *
                </span>
                <input
                  required
                  value={addressNumber}
                  onChange={(event) => setAddressNumber(event.target.value)}
                  placeholder="742"
                  className="field mt-1.5"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Piso
                </span>
                <input
                  autoComplete="address-line2"
                  value={floor}
                  onChange={(event) => setFloor(event.target.value)}
                  placeholder="3"
                  className="field mt-1.5"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Depto
                </span>
                <input
                  value={apartment}
                  onChange={(event) => setApartment(event.target.value)}
                  placeholder="B"
                  className="field mt-1.5"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Código postal *
                </span>
                <input
                  required
                  autoComplete="postal-code"
                  value={postalCode}
                  onChange={(event) => setPostalCode(event.target.value)}
                  placeholder="C1043"
                  className="field mt-1.5"
                />
              </label>
              <label className="block sm:col-span-3">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Localidad *
                </span>
                <input
                  required
                  autoComplete="address-level2"
                  value={city}
                  onChange={(event) => setCity(event.target.value)}
                  placeholder="CABA"
                  className="field mt-1.5"
                />
              </label>
              <label className="block sm:col-span-3">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Provincia *
                </span>
                <select
                  required
                  autoComplete="address-level1"
                  value={state}
                  onChange={(event) => setState(event.target.value)}
                  className="field mt-1.5"
                >
                  <option value="">Elegí una provincia</option>
                  {PROVINCIAS.map((provincia) => (
                    <option key={provincia} value={provincia}>
                      {provincia}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-6">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Aclaraciones de entrega
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Entre calles, timbre, portón, indicaciones de acceso, horarios en los que hay alguien…"
                  className="field mt-1.5 resize-none"
                />
                <span className="mt-1 block text-[10.5px] text-muted">
                  Cuanto más claro sea el domicilio, más simple es la entrega.
                </span>
              </label>
            </div>
          ) : (
            <p className="mt-4 rounded-lg bg-surface-low px-4 py-3 text-[11.5px] leading-snug text-muted">
              Retirás en nuestro depósito de Buenos Aires. Te escribimos por WhatsApp
              para coordinar día, horario y los datos de quien retira.
            </p>
          )}
        </section>

        <section className="mt-4 rounded-xl border border-line bg-surface p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-full bg-olive text-[12px] font-semibold text-white">
              3
            </span>
            <h2 className="font-display text-[22px]">Forma de pago</h2>
          </div>

          <div className="mt-5 space-y-3">
            <button
              type="button"
              onClick={() => setPayment('offline')}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors',
                payment === 'offline'
                  ? 'border-olive bg-olive-pale/60'
                  : 'border-line hover:border-olive/60',
              )}
            >
              <WhatsAppIcon className="mt-0.5 size-5 text-whatsapp" />
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold">
                    Transferencia o efectivo · coordinado por WhatsApp
                  </span>
                  <span className="rounded-full bg-olive-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-olive-dark">
                    Mejor precio
                  </span>
                </span>
                <span className="mt-1 block text-[11.5px] leading-snug text-muted">
                  Reservás la pieza ahora con una seña del 50% por transferencia;
                  el saldo se abona al recibir o retirar. Sin recargos.
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => mpEnabled && setPayment('mercadopago')}
              disabled={!mpEnabled}
              className={cn(
                'flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors',
                payment === 'mercadopago'
                  ? 'border-olive bg-olive-pale/60'
                  : 'border-line hover:border-olive/60',
                !mpEnabled && 'cursor-not-allowed opacity-60 hover:border-line',
              )}
            >
              <CreditCard className="mt-0.5 size-5 text-olive-dark" />
              <span className="flex-1">
                <span className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold">Tarjeta o dinero en cuenta</span>
                  {mpEnabled ? (
                    <span className="text-[11px] font-semibold text-muted">
                      +{Math.round(MERCADOPAGO_SURCHARGE_RATE * 100)}%
                    </span>
                  ) : (
                    <span className="rounded-full bg-surface-mid px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.08em] text-muted">
                      Próximamente
                    </span>
                  )}
                </span>
                <span className="mt-1 block text-[11.5px] leading-snug text-muted">
                  {mpEnabled
                    ? `Pagás ahora con MercadoPago en ${MAX_INSTALLMENTS} cuotas fijas. El recargo del 25% corresponde al precio de lista.`
                    : 'Estamos habilitando los pagos con tarjeta. Por ahora coordinamos transferencia o efectivo por WhatsApp.'}
                </span>
              </span>
            </button>
          </div>
        </section>

        {error && (
          <p className="mt-4 rounded-lg bg-[#fdecea] px-4 py-3 text-[12.5px] text-[#93000a]">
            {error}
          </p>
        )}

      </div>

      <aside className="lg:sticky lg:top-28 lg:h-fit">
        <div className="rounded-xl border border-line bg-surface p-5">
          <h2 className="font-display text-[22px]">Resumen de tu compra</h2>

          <ul className="mt-4 space-y-3">
            {cart.items.map((item) => (
              <li key={item.cartItemId} className="flex gap-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-surface-mid">
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill sizes="64px" className="object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[12.5px] font-medium leading-snug">
                    {item.name}
                  </p>
                  <p className="text-[10.5px] text-muted">
                    {item.quantity} × {formatPrice(item.price)}
                  </p>
                </div>
                <p className="text-[12.5px] font-semibold">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-line pt-4 text-[12.5px]">
            <div className="flex justify-between">
              <span className="text-muted">Subtotal (efectivo o transferencia)</span>
              <span>{formatPrice(cart.subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Envío</span>
              <span className="font-semibold text-olive-dark">A coordinar</span>
            </div>
            {surcharge > 0 && payment === 'mercadopago' && (
              <div className="flex justify-between">
                <span className="text-muted">Recargo tarjeta (25%)</span>
                <span>{formatPrice(surcharge)}</span>
              </div>
            )}
            {payment === 'offline' && (
              <>
                <div className="flex justify-between">
                  <span className="text-muted">Seña a transferir (50%)</span>
                  <span className="font-semibold text-olive-dark">
                    {formatPrice(deposit)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">
                    Saldo {delivery === 'pickup' ? 'al retirar' : 'al entregar'}
                  </span>
                  <span>{formatPrice(balance)}</span>
                </div>
              </>
            )}
            <div className="flex items-end justify-between border-t border-line pt-3">
              <span className="text-[13px] font-semibold">Total</span>
              <span className="font-display text-[28px] leading-none">{formatPrice(total)}</span>
            </div>
            <p className="text-right text-[10.5px] leading-snug text-muted">
              {payment === 'offline'
                ? `Con tarjeta: ${formatPrice(cardTotal)} · ${MAX_INSTALLMENTS} cuotas fijas de ${formatPrice(cardTotal / MAX_INSTALLMENTS)}`
                : `En efectivo o transferencia: ${formatPrice(cart.subtotal)} (20% OFF)`}
            </p>
          </div>

          <button
            type="submit"
            disabled={submitting || cartPending || cart.items.length === 0}
            className="btn btn-primary mt-4 w-full py-4 text-[12px] uppercase tracking-[0.08em] disabled:opacity-60"
          >
            {submitting ? (
              <>
                <Loader2 className="size-4 animate-spin" /> Procesando...
              </>
            ) : (
              <>
                <Lock className="size-4" />
                {payment === 'mercadopago' ? 'Ir a pagar' : 'Confirmar pedido'}
              </>
            )}
          </button>

          <p className="mt-3 text-center text-[10px] leading-relaxed text-muted">
            Al confirmar el pedido aceptás los{' '}
            <Link href="/terminos" className="underline hover:text-olive-dark">
              términos y condiciones
            </Link>{' '}
            y la{' '}
            <Link href="/privacidad" className="underline hover:text-olive-dark">
              política de privacidad
            </Link>
            .
          </p>

          <div className="mt-4 space-y-2 text-[10.5px] text-muted">
            <p className="flex items-center gap-2">
              <ShieldCheck className="size-3.5 text-olive-dark" /> Pago seguro SSL 256-bit
            </p>
            <p className="flex items-center gap-2">
              <Check className="size-3.5 text-olive-dark" /> Garantía de 6 meses
            </p>
            <p className="flex items-center gap-2">
              <WhatsAppIcon className="size-3.5 text-whatsapp" /> Seguimiento por WhatsApp
            </p>
          </div>
        </div>

        <p className="mt-3 px-2 text-center text-[10px] leading-relaxed text-muted">
          Al confirmar, comenzamos a preparar tu pieza. Si elegiste transferencia, el
          pedido queda pendiente hasta acreditar el pago.
        </p>
      </aside>
    </form>
  );
}

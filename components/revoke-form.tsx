'use client';

import { useState } from 'react';
import { WhatsAppIcon } from './whatsapp-icon';
import { CONTACT_EMAIL, gmailComposeUrl } from '@/lib/site';
import { whatsappUrl } from '@/lib/whatsapp';

/**
 * Withdrawal ("botón de arrepentimiento") request form. It does not post to a
 * backend: it composes the request and sends it through the shop's own
 * channels (WhatsApp or email), which is where every order is handled today.
 */
export function RevokeForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [orderId, setOrderId] = useState('');
  const [reason, setReason] = useState('');
  const [sent, setSent] = useState(false);

  const summary = [
    'Solicitud de arrepentimiento — Casa Wiki',
    `Nombre y apellido: ${name || '(completar)'}`,
    `Correo: ${email || '(completar)'}`,
    `Número de pedido: ${orderId || '(completar)'}`,
    reason ? `Motivo: ${reason}` : 'Motivo: (opcional)',
    '',
    'Solicito la revocación de la compra conforme al artículo 34 de la Ley 24.240.',
  ].join('\n');

  return (
    <form
      className="mt-6 space-y-3"
      onSubmit={(event) => {
        event.preventDefault();
        window.open(whatsappUrl(summary), '_blank', 'noopener');
        setSent(true);
      }}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="revoke-name" className="mb-1.5 block text-[12px] font-medium">
            Nombre y apellido
          </label>
          <input
            id="revoke-name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="field bg-surface"
            placeholder="Cómo figurás en el pedido"
          />
        </div>
        <div>
          <label htmlFor="revoke-email" className="mb-1.5 block text-[12px] font-medium">
            Correo electrónico
          </label>
          <input
            id="revoke-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="field bg-surface"
            placeholder="tu@correo.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="revoke-order" className="mb-1.5 block text-[12px] font-medium">
          Número de pedido
        </label>
        <input
          id="revoke-order"
          required
          value={orderId}
          onChange={(event) => setOrderId(event.target.value)}
          className="field bg-surface"
          placeholder="Lo encontrás en el mail de confirmación"
        />
      </div>

      <div>
        <label htmlFor="revoke-reason" className="mb-1.5 block text-[12px] font-medium">
          Motivo <span className="text-muted">(opcional)</span>
        </label>
        <textarea
          id="revoke-reason"
          rows={3}
          value={reason}
          onChange={(event) => setReason(event.target.value)}
          className="field bg-surface resize-none"
          placeholder="No es obligatorio indicarlo"
        />
      </div>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button type="submit" className="btn btn-primary px-6">
          <WhatsAppIcon className="size-4.5" />
          Enviar solicitud por WhatsApp
        </button>
        <a
          href={gmailComposeUrl('Solicitud de arrepentimiento — Casa Wiki', summary)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline px-6"
        >
          Enviar por correo
        </a>
      </div>

      {sent && (
        <p className="text-[12px] leading-relaxed text-olive-dark">
          Se abrió WhatsApp con la solicitud. Si no se abrió, escribinos a{' '}
          {CONTACT_EMAIL} con los mismos datos.
        </p>
      )}
    </form>
  );
}

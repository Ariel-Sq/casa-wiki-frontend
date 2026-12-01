import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { RevokeForm } from '@/components/revoke-form';
import { SITE_INDEXABLE } from '@/lib/env';
import { CONTACT_EMAIL, gmailComposeUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Botón de arrepentimiento',
  description:
    'Ejercé tu derecho de revocación de compra dentro de los 10 días de recibido el producto, sin costo y sin necesidad de justificar el motivo.',
  alternates: { canonical: '/arrepentimiento' },
  robots: SITE_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const SECTIONS = [
  {
    title: 'Qué es',
    body: [
      'Es el derecho que tenés como consumidor de dejar sin efecto una compra realizada a distancia dentro de los diez (10) días corridos contados desde que recibís el producto, según lo previsto en los artículos 34 de la Ley 24.240 y 1110 del Código Civil y Comercial.',
      'No necesitás justificar el motivo y no tiene ningún costo para vos.',
      'Las piezas de Casa Wiki se fabrican a pedido, con el tinte, el tapizado, la medida o la combinación que elegís al comprar. Por eso, las piezas ya configuradas con tus especificaciones quedan fuera de este derecho, según el artículo 1116 del Código Civil y Comercial. La garantía por defectos de fabricación sigue vigente en todos los casos.',
    ],
  },
  {
    title: 'Cómo ejercerlo',
    body: [
      'Completá el formulario de esta página y enviá la solicitud por WhatsApp o por correo electrónico. También podés escribirnos directamente a casawiki.tienda@gmail.com o por WhatsApp indicando tu nombre, el número de pedido y el producto.',
      'Te enviamos una constancia de recepción de la solicitud el mismo día o el día hábil siguiente.',
    ],
  },
  {
    title: 'Qué pasa después',
    body: [
      'Coordinamos el retiro o la devolución de la pieza.',
      'Reintegramos el importe total abonado por el mismo medio de pago utilizado, dentro de los plazos previstos por la normativa vigente. El traslado de la pieza no genera gasto para vos.',
      'Si la compra se hizo con tarjeta, el reintegro se realiza a través de MercadoPago y los plazos de acreditación dependen de la entidad emisora.',
    ],
  },
  {
    title: 'Excepciones',
    body: [
      'No se aplica a piezas confeccionadas según tus especificaciones o claramente personalizadas: tinte, tapizado, medidas o combinación elegidos al momento de la compra (artículo 1116 del Código Civil y Comercial).',
      'Tampoco cubre el deterioro por un uso distinto al normal del mueble, como manchas, quemaduras, cortes o roturas. En esos casos se puede reclamar el costo de la reparación.',
    ],
  },
];

export default function ArrepentimientoPage() {
  return (
    <LegalPage
      eyebrow="Información legal"
      title="Botón de arrepentimiento"
      updated="1 de diciembre de 2026"
      intro="Si compraste a distancia y querés dejar sin efecto la operación, podés hacerlo desde acá."
      sections={SECTIONS}
    >
      <div className="mt-10 rounded-2xl border border-line bg-surface-low px-5 py-6">
        <h2 className="font-display text-[21px] leading-snug">
          Solicitar la revocación
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Completá los datos y elegí por dónde enviar la solicitud.
        </p>
        <RevokeForm />
      </div>

      <div className="mt-8 rounded-xl border border-line bg-surface-mid px-5 py-4">
        <p className="text-[13px] font-semibold">Otras vías de contacto</p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          Correo:{' '}
          <a
            href={gmailComposeUrl('Solicitud de arrepentimiento — Casa Wiki')}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-olive-dark"
          >
            {CONTACT_EMAIL}
          </a>
          . También podés consultar los{' '}
          <Link href="/terminos" className="underline hover:text-olive-dark">
            términos y condiciones
          </Link>{' '}
          de compra.
        </p>
      </div>
    </LegalPage>
  );
}

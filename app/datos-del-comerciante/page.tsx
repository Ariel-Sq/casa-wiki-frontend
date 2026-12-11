import type { Metadata } from 'next';
import { LegalPage } from '@/components/legal-page';

export const metadata: Metadata = {
  title: 'Datos del comerciante',
  description:
    'Datos del titular del comercio y canales de contacto de Casa Wiki.',
  alternates: { canonical: '/datos-del-comerciante' },
  robots: { index: false, follow: true },
};

const SECTIONS = [
  {
    title: 'Titular',
    body: [
      'Jorge Ariel Squatrito',
      'CUIT 20-34148461-9',
    ],
  },
  {
    title: 'Contacto',
    body: [
      'Correo electrónico: casawiki.tienda@gmail.com',
      'Teléfono: 11 2409 7141',
      'Tortuguitas, Malvinas Argentinas, Buenos Aires, Argentina.',
    ],
  },
];

export default function DatosDelComerciantePage() {
  return (
    <LegalPage
      eyebrow="Información legal"
      title="Datos del comerciante"
      updated="diciembre de 2026"
      intro="Datos del titular del comercio que opera este sitio, informados a los fines de la Ley de Defensa del Consumidor."
      sections={SECTIONS}
    />
  );
}

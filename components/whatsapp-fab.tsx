'use client';

import { usePathname } from 'next/navigation';
import { WhatsAppIcon } from './whatsapp-icon';
import { whatsappUrl } from '@/lib/whatsapp';

export function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname.startsWith('/checkout')) return null;

  return (
    <a
      href={whatsappUrl(
        'Hola Casa Wiki, quisiera asesoramiento sobre una pieza del catálogo.',
      )}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-30 grid size-14 place-items-center rounded-full bg-whatsapp text-white shadow-lift transition-transform hover:-translate-y-0.5 hover:bg-whatsapp-dark print:hidden"
      aria-label="Escribir por WhatsApp"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

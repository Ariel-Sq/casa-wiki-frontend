import Image from 'next/image';
import Link from 'next/link';
import { Instagram, Mail, ShieldCheck, Hammer, Facebook } from 'lucide-react';
import { WhatsAppIcon } from './whatsapp-icon';
import { TikTokIcon } from './tiktok-icon';
import {
  FACEBOOK_URL,
  GMAIL_COMPOSE_URL,
  INSTAGRAM_URL,
  TIKTOK_URL,
} from '@/lib/site';

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line bg-surface-low md:mt-20 print:hidden">
      <div className="shell grid grid-cols-2 gap-x-6 gap-y-7 py-9 md:gap-10 md:py-14 lg:grid-cols-5">
        <div className="col-span-2 lg:col-span-2">
          <Link href="/" aria-label="Casa Wiki" className="inline-flex">
            <Image
              src="/casa-wiki-logo-oficial.png"
              alt="Casa Wiki"
              width={1227}
              height={230}
              className="h-9 w-auto md:h-12"
            />
          </Link>
          <p className="mt-3 max-w-sm text-[12.5px] leading-relaxed text-muted md:mt-4 md:text-[13.5px]">
            Mueblería de álamo macizo con fabricación nacional. Muebles simples,
            resistentes y terminados con laca poliuretánica.
          </p>
          <div className="mt-4 hidden items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-olive-dark sm:inline-flex">
            <Hammer className="size-4" />
            Fabricación nacional
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink md:text-[11px]">
            Enlaces de compra
          </h3>
          <ul className="mt-3 space-y-2 text-[12.5px] text-muted md:mt-4 md:space-y-2.5 md:text-[13px]">
            <li><Link href="/catalogo" className="hover:text-olive-dark">Colecciones actuales</Link></li>
            <li><Link href="/catalogo?categoria=mesas-de-comedor" className="hover:text-olive-dark">Mesas de comedor</Link></li>
            <li><Link href="/catalogo?categoria=mesas-ratonas" className="hover:text-olive-dark">Mesas ratonas</Link></li>
            <li><Link href="/catalogo?categoria=mesas-de-luz" className="hover:text-olive-dark">Mesas de luz</Link></li>
            <li><Link href="/catalogo?categoria=combos" className="hover:text-olive-dark">Combos</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink md:text-[11px]">
            Atención al cliente
          </h3>
          <ul className="mt-3 space-y-2 text-[12.5px] text-muted md:mt-4 md:space-y-2.5 md:text-[13px]">
            <li><Link href="/nosotros" className="hover:text-olive-dark">Nosotros</Link></li>
            <li><Link href="/cuenta" className="hover:text-olive-dark">Mis pedidos</Link></li>
            <li><a href="https://wa.me/5491124097141" className="hover:text-olive-dark">Envíos y entregas</a></li>
            <li><a href="https://wa.me/5491124097141" className="hover:text-olive-dark">Asesoramiento de medidas</a></li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h3 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink md:text-[11px]">
            Seguinos
          </h3>
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted md:mt-4 md:text-[13px]">
            Novedades, lanzamientos y el día a día de Casa Wiki.
          </p>
          <div className="mt-3 flex items-center gap-4 text-muted md:mt-4">
            <a href="https://wa.me/5491124097141" aria-label="WhatsApp" className="hover:text-olive-dark">
              <WhatsAppIcon className="size-4.5" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram de Casa Wiki"
              className="hover:text-olive-dark"
            >
              <Instagram className="size-4.5" />
            </a>
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de Casa Wiki"
              className="hover:text-olive-dark"
            >
              <Facebook className="size-4.5" />
            </a>
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Casa Wiki"
              className="hover:text-olive-dark"
            >
              <TikTokIcon className="size-4.5" />
            </a>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribinos por correo"
              className="hover:text-olive-dark"
            >
              <Mail className="size-4.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col items-center justify-between gap-2 py-4 text-center text-[10px] text-muted md:flex-row md:gap-3 md:py-5 md:text-[10.5px] md:text-left">
          <p>
            © 2026 Casa Wiki. Todos los derechos reservados.{' '}
            <Link href="/terminos" className="underline hover:text-olive-dark">
              Términos y condiciones
            </Link>{' '}
            ·{' '}
            <Link href="/privacidad" className="underline hover:text-olive-dark">
              Política de privacidad
            </Link>{' '}
            ·{' '}
            <Link href="/arrepentimiento" className="underline hover:text-olive-dark">
              Botón de arrepentimiento
            </Link>
          </p>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" /> Pago seguro SSL
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Hammer className="size-3.5" /> Fabricación nacional
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

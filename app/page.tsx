import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Sparkles,
  TreePine,
} from 'lucide-react';
import { ProductCard } from '@/components/product-card';
import { WhatsAppIcon } from '@/components/whatsapp-icon';
import type { Metadata } from 'next';
import { getCatalogProducts } from '@/lib/products';
import { formatPrice } from '@/lib/utils';
import { cardPrice } from '@/lib/pricing';
import { whatsappUrl } from '@/lib/whatsapp';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const SPACES = [
  {
    title: 'Mesas & Comedor',
    copy: 'El ritual de compartir',
    href: '/catalogo?categoria=mesas-de-comedor,mesas-ratonas&coleccion=Mesas',
    slugs: ['mesas-de-comedor', 'mesas-ratonas'],
    theme: 'bg-olive-pale text-olive-dark',
    muted: 'text-olive-dark/65',
    chip: 'bg-white/70 text-olive-dark',
  },
  {
    title: 'Mesas de luz',
    copy: 'El detalle que acompaña',
    href: '/catalogo?categoria=mesas-de-luz&coleccion=Mesas de luz',
    slugs: ['mesas-de-luz'],
    theme: 'bg-olive-pale text-olive-dark',
    muted: 'text-olive-dark/65',
    chip: 'bg-white/70 text-olive-dark',
  },
  {
    title: 'Combos',
    copy: 'Todo resuelto en una entrega',
    href: '/catalogo?categoria=combos&coleccion=Combos',
    slugs: ['combos'],
    theme: 'bg-olive-pale text-olive-dark',
    muted: 'text-olive-dark/65',
    chip: 'bg-white/70 text-olive-dark',
  },
];



export default async function HomePage() {
  const products = await getCatalogProducts();
  const featured = products.filter((product) => product.featured);
  const gridProducts = (featured.length ? featured : products).slice(0, 8);

  // Only show the "spaces" that still have visible pieces: the store hides
  // every category except tables for now, and an empty card looks broken.
  const spaces = SPACES.map((space) => ({
    ...space,
    items: products.filter((item) => space.slugs.includes(item.categorySlug)),
  })).filter((space) => space.items.length > 0);
  const heroProduct =
    products.find(
      (product) =>
        product.slug === 'combo-mesa-ovalada-alamo-sillas-bali-tapizadas',
    ) ??
    products.find((product) => product.slug.includes('mesa-comedor-carpintera')) ??
    products.find((product) => product.categorySlug === 'mesas-de-comedor') ??
    products[0];
  const manifestoProduct =
    products.find((product) => product.categorySlug === 'mesas-ratonas') ??
    products.find((product) => product.categorySlug === 'mesas-de-luz') ??
    heroProduct;

  return (
    <>
      {/* Hero editorial */}
      <section className="pt-6">
        <div className="shell">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-olive-pale via-white to-olive-soft/60 px-6 py-10 md:px-12 md:py-14">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-olive/15 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-white/70 blur-3xl" />

            <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-olive-dark backdrop-blur">
                  <span className="size-1.5 rounded-full bg-olive" />
                  Nueva colección · 2026
                </span>
                <h1 className="mt-5 max-w-xl font-display text-[40px] leading-[1.02] tracking-tight text-ink md:text-[56px]">
                  Diseño consciente para hogares con alma.
                </h1>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted md:text-[16.5px]">
                  Muebles de álamo macizo, fabricados en Argentina y terminados con
                  laca poliuretánica. Piezas simples para acompañar el uso de todos
                  los días.
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href="/catalogo" className="btn btn-primary px-7 py-3.5">
                    Explorar colección
                    <ArrowRight className="size-4" />
                  </Link>
                  <a
                    href={whatsappUrl(
                      'Hola Casa Wiki, quisiera consultar por una pieza del catálogo.',
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="btn bg-whatsapp px-7 py-3.5 text-white hover:bg-whatsapp-dark"
                  >
                    <WhatsAppIcon className="size-4" />
                    Consultar por WhatsApp
                  </a>
                </div>
                <p className="mt-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-olive-dark/60">
                  Fabricación nacional · Entrega coordinada
                </p>
              </div>

              {heroProduct && (
                <div className="relative mx-auto w-full max-w-[440px]">
                  <div className="rounded-[2rem] border border-white bg-white p-5 shadow-lift">
                    <div className="relative aspect-square overflow-hidden rounded-2xl bg-white">
                      <Image
                        src={heroProduct.image}
                        alt={heroProduct.name}
                        fill
                        priority
                        sizes="(max-width: 1024px) 90vw, 440px"
                        className="object-contain"
                      />
                    </div>
                    <div className="mt-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-olive-dark/60">
                          Pieza destacada
                        </p>
                        <p className="mt-1 font-display text-[22px] leading-tight">
                          {heroProduct.name}
                        </p>
                        <p className="mt-0.5 text-[11px] text-muted">
                          {heroProduct.material}
                        </p>
                        <p className="mt-0.5 text-[9.5px] text-muted">
                          20% OFF efectivo/transf. · Con tarjeta{' '}
                          {formatPrice(cardPrice(heroProduct.price))}
                        </p>
                      </div>
                      <p className="shrink-0 text-[15px] font-semibold">
                        {formatPrice(heroProduct.price)}
                      </p>
                    </div>
                    <Link
                      href={`/producto/${heroProduct.slug}`}
                      className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-olive-dark underline underline-offset-4"
                    >
                      Ver pieza
                      <ArrowUpRight className="size-3.5" />
                    </Link>
                  </div>
                  <span className="absolute -bottom-3 left-6 rounded-full bg-olive-dark px-3.5 py-2 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-white shadow-soft">
                    Fabricación nacional
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {[
              {
                icon: TreePine,
                iconClass: 'bg-olive-soft text-olive-dark',
                title: 'Álamo macizo',
                copy: 'Muebles de álamo macizo, fabricados en Argentina.',
              },
              {
                icon: ShieldCheck,
                iconClass: 'bg-olive-soft text-olive-dark',
                title: 'Garantía 6 Meses',
                copy: 'Cobertura sobre estructura y terminación.',
              },
              {
                icon: WhatsAppIcon,
                iconClass: 'bg-olive-soft text-olive-dark',
                title: 'Coordinación por WhatsApp',
                copy: 'Atención directa de Casa Wiki, entregas y armado coordinados.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-xl border border-line bg-surface p-5 shadow-soft"
              >
                <span className={`grid size-12 shrink-0 place-items-center rounded-full ${item.iconClass}`}>
                  <item.icon className="size-6" />
                </span>
                <div>
                  <h2 className="text-[14px] font-semibold">{item.title}</h2>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-muted">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Espacios */}
      <section className="shell py-16 md:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow text-olive-dark">Atmósferas habitables</p>
            <h2 className="mt-2 font-display text-[34px] leading-tight md:text-[42px]">
              Explorá por espacios y piezas clave
            </h2>
          </div>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-olive-dark hover:text-olive-dark"
          >
            Ver todas las colecciones
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div
          className={`mt-7 grid grid-cols-2 gap-3 lg:gap-4 ${
            spaces.length === 2
              ? 'lg:grid-cols-2'
              : spaces.length === 3
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-4'
          }`}
        >
          {spaces.map((space) => {
            const product = space.items[0];
            const count = space.items.length;

            return (
              <Link
                key={space.title}
                href={space.href}
                className={`group flex min-h-[320px] flex-col justify-between overflow-hidden rounded-xl p-5 transition-transform duration-300 hover:-translate-y-1 ${space.theme}`}
              >
                <div>
                  <span className={`inline-block rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] ${space.chip}`}>
                    {count} {count === 1 ? 'pieza' : 'piezas'}
                  </span>
                  <h3 className="mt-3 font-display text-[22px] leading-tight md:text-[25px]">
                    {space.title}
                  </h3>
                  <p className={`mt-1 text-[11px] ${space.muted}`}>{space.copy}</p>
                </div>

                {product && (
                  <div className="relative mx-auto mt-5 aspect-square w-full max-w-[160px] overflow-hidden rounded-2xl bg-white p-2 ring-1 ring-black/5">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 40vw, 20vw"
                      className="object-contain"
                    />
                  </div>
                )}

                <span className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em]">
                  Ver colección
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Piezas destacadas */}
      <section className="bg-surface-low py-16 md:py-20">
        <div className="shell">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-olive-dark">Colección vigente</p>
              <h2 className="mt-2 font-display text-[34px] leading-tight md:text-[42px]">
                Piezas esenciales para contemplar
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {[
                { label: 'Todos', href: '/catalogo' },
                { label: 'Mesas', href: '/catalogo?categoria=mesas-de-comedor' },
                { label: 'Ratonas', href: '/catalogo?categoria=mesas-ratonas' },
                { label: 'Mesas de luz', href: '/catalogo?categoria=mesas-de-luz' },
                { label: 'Combos', href: '/catalogo?categoria=combos' },
              ].map((tab, index) => (
                <Link
                  key={tab.label}
                  href={tab.href}
                  className={
                    index === 0
                      ? 'rounded-full bg-olive px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white'
                      : 'rounded-full border border-line bg-surface px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted hover:border-olive hover:text-olive-dark'
                  }
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
            {gridProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 2} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/catalogo" className="btn btn-outline px-7 py-3.5">
              Ver catálogo completo
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Manifiesto */}
      <section id="manifiesto" className="shell py-16 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-2xl bg-olive-dark p-6 text-white md:p-8">
            <div className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-white/10 blur-2xl" />
            {manifestoProduct && (
              <div className="relative mx-auto w-full max-w-[300px] rounded-2xl bg-white p-3">
                <div className="relative aspect-square overflow-hidden rounded-xl">
                  <Image
                    src={manifestoProduct.image}
                    alt={manifestoProduct.name}
                    fill
                    sizes="(max-width: 1024px) 80vw, 300px"
                    className="object-contain"
                  />
                </div>
              </div>
            )}
            <div className="relative mt-6 max-w-[360px]">
              <p className="font-display text-[19px] italic leading-snug">
                “Trabajamos el álamo con criterio: simple, honesto y pensado para el
                uso diario.”
              </p>
              <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-olive-soft">
                Manifiesto Casa Wiki
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow text-olive-dark">El manifiesto Casa Wiki</p>
            <h2 className="mt-2 font-display text-[36px] leading-tight md:text-[46px]">
              Muebles artesanales de álamo macizo.
            </h2>
            <p className="mt-5 text-[14.5px] leading-relaxed text-muted">
              Fabricamos en Argentina muebles simples y resistentes. Elegimos álamo
              macizo y lo terminamos con laca poliuretánica para que aguante el uso de
              todos los días.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-olive-soft text-olive-dark">
                  <TreePine className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-[13.5px] font-semibold">Álamo macizo</h3>
                  <p className="text-[12.5px] leading-snug text-muted">
                    La calidez del álamo de siempre, con líneas actuales y una calidad que perdura.
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full bg-olive-soft text-olive-dark">
                  <Sparkles className="size-4.5" />
                </span>
                <div>
                  <h3 className="text-[13.5px] font-semibold">Terminación duradera</h3>
                  <p className="text-[12.5px] leading-snug text-muted">
                    Laca poliuretánica para proteger la superficie del uso diario.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link href="/catalogo" className="btn btn-primary px-7 py-3.5">
                Ver catálogo
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/catalogo?categoria=mesas-de-comedor"
                className="text-[12.5px] font-semibold text-olive-dark underline underline-offset-4"
              >
                Ver mesas
              </Link>
              <Link
                href="/nosotros"
                className="text-[12.5px] font-semibold text-olive-dark underline underline-offset-4"
              >
                Nuestra historia
              </Link>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

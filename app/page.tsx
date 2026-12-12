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

export const revalidate = 60;

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const SPACES = [
  {
    title: 'Mesas & Comedor',
    copy: 'El ritual de compartir',
    href: '/catalogo?categoria=mesas-de-comedor,mesas-ratonas&coleccion=Mesas',
    slugs: ['mesas-de-comedor', 'mesas-ratonas'],
    theme: 'bg-surface text-ink border border-line',
    muted: 'text-muted',
    chip: 'bg-olive-pale text-olive-dark',
  },
  {
    title: 'Mesas de luz',
    copy: 'El detalle que acompaña',
    href: '/catalogo?categoria=mesas-de-luz&coleccion=Mesas de luz',
    slugs: ['mesas-de-luz'],
    theme: 'bg-surface text-ink border border-line',
    muted: 'text-muted',
    chip: 'bg-olive-pale text-olive-dark',
  },
  {
    title: 'Combos',
    copy: 'Todo resuelto en una entrega',
    href: '/catalogo?categoria=combos&coleccion=Combos',
    slugs: ['combos'],
    theme: 'bg-surface text-ink border border-line',
    muted: 'text-muted',
    chip: 'bg-olive-pale text-olive-dark',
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
  return (
    <>
      {/* Hero editorial */}
      <section className="pt-3 md:pt-6">
        <div className="shell">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-surface px-4 py-6 md:px-12 md:py-14">
            <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-olive-soft/50 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 size-72 rounded-full bg-olive-pale blur-3xl" />

            <div className="relative grid items-center gap-6 md:gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-olive-pale px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-olive-dark md:px-3.5 md:py-1.5 md:text-[10px]">
                  <span className="size-1.5 rounded-full bg-olive" />
                  Nueva colección · 2026
                </span>
                <h1 className="mt-3 max-w-xl font-display text-[30px] leading-[1.06] tracking-tight text-ink md:mt-5 md:text-[52px]">
                  Creemos que una buena mesa es mucho más que un mueble.
                </h1>
                <p className="mt-3 max-w-xl text-[13.5px] leading-relaxed text-muted md:mt-4 md:text-[16.5px]">
                  Es el lugar donde compartimos momentos, nos reunimos y disfrutamos de
                  todos los días. Por eso, hacemos muebles de álamo que combinan diseño,
                  calidad y calidez.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-7">
                  <Link href="/catalogo" className="btn btn-primary px-6 py-3 md:px-7 md:py-3.5">
                    Explorar colección
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
                <p className="mt-3 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-olive-dark/60 md:mt-4 md:text-[10.5px]">
                  Fabricación nacional · Entrega coordinada
                </p>
              </div>

              <div className="relative mx-auto w-full max-w-[270px] md:max-w-[440px]">
                <div className="pointer-events-none absolute inset-x-4 -bottom-3 top-8 rounded-[1.25rem] bg-olive-soft/70 md:inset-x-6 md:-bottom-4 md:top-10 md:rounded-[2rem]" />
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-line shadow-soft md:aspect-[3/4] md:rounded-[2rem] md:shadow-lift">
                  <Image
                    src="/home-hero.jpg"
                    alt="Comedor de álamo macizo con ventanal al jardín"
                    fill
                    priority
                    sizes="(max-width: 1024px) 80vw, 440px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-3 gap-2 md:mt-4 md:gap-3">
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
                className="flex flex-col items-start gap-2 rounded-xl border border-line bg-surface p-3 shadow-soft md:flex-row md:items-center md:gap-4 md:p-5"
              >
                <span className={`grid size-8 shrink-0 place-items-center rounded-full md:size-12 ${item.iconClass}`}>
                  <item.icon className="size-4 md:size-6" />
                </span>
                <div>
                  <h2 className="text-[11.5px] font-semibold leading-tight md:text-[14px]">{item.title}</h2>
                  <p className="mt-0.5 hidden text-[11.5px] leading-snug text-muted md:block">{item.copy}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Espacios */}
      <section className="hidden bg-surface-low py-10 md:block md:py-20">
        <div className="shell">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="eyebrow text-olive-dark">Atmósferas habitables</p>
            <h2 className="mt-2 font-display text-[25px] leading-tight md:text-[42px]">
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
          className={`mt-5 grid grid-cols-2 gap-2.5 md:mt-7 md:gap-3 lg:gap-4 ${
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
                className={`group flex min-h-[190px] flex-col justify-between overflow-hidden rounded-xl p-3.5 transition-transform duration-300 hover:-translate-y-1 md:min-h-[320px] md:p-5 ${space.theme}`}
              >
                <div>
                  <span className={`inline-block rounded-full px-2 py-0.5 text-[8px] font-semibold uppercase tracking-[0.12em] md:px-2.5 md:py-1 md:text-[9px] ${space.chip}`}>
                    {count} {count === 1 ? 'pieza' : 'piezas'}
                  </span>
                  <h3 className="mt-2 font-display text-[15.5px] leading-tight md:mt-3 md:text-[25px]">
                    {space.title}
                  </h3>
                  <p className={`mt-0.5 text-[9.5px] md:mt-1 md:text-[11px] ${space.muted}`}>{space.copy}</p>
                </div>

                {product && (
                  <div className="relative mx-auto mt-3 aspect-square w-full max-w-[88px] overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-black/5 md:mt-5 md:max-w-[160px] md:rounded-2xl md:p-2">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 40vw, 20vw"
                      className="object-contain"
                    />
                  </div>
                )}

                <span className="mt-2.5 inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.12em] md:mt-4 md:text-[10px]">
                  Ver colección
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>
        </div>
      </section>

      {/* Piezas destacadas */}
      <section className="py-10 md:py-20">
        <div className="shell">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-olive-dark">Colección vigente</p>
              <h2 className="mt-2 font-display text-[25px] leading-tight md:text-[42px]">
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
                      ? 'rounded-full bg-ink px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white'
                      : 'rounded-full border border-line bg-surface px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted hover:border-olive hover:text-olive-dark'
                  }
                >
                  {tab.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 md:mt-8 md:gap-x-4 md:gap-y-8 lg:grid-cols-4">
            {gridProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 2} />
            ))}
          </div>

          <div className="mt-7 text-center md:mt-10">
            <Link href="/catalogo" className="btn btn-outline px-7 py-3.5">
              Ver catálogo completo
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Manifiesto */}
      <section id="manifiesto" className="shell py-10 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div className="relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl bg-ink text-white md:min-h-[460px]">
            <Image
              src="/manifesto.jpg"
              alt="Comedor con mesa redonda de álamo macizo y sillas tapizadas"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
            <div className="relative max-w-[400px] p-5 md:p-8">
              <p className="font-display text-[21px] leading-tight md:text-[28px]">
                Nuestra forma de hacer
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-white/85 md:mt-3 md:text-[13.5px]">
                Nos gusta la madera, los buenos diseños y las cosas bien hechas. Por
                eso, trabajamos para ofrecer muebles que se destaquen por su estética,
                calidad y durabilidad.
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow text-olive-dark">El manifiesto Casa Wiki</p>
            <h2 className="mt-2 font-display text-[27px] leading-tight md:text-[46px]">
              Muebles artesanales de álamo macizo.
            </h2>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted md:mt-5 md:text-[14.5px]">
              Fabricamos en Argentina muebles simples y resistentes. Elegimos álamo
              macizo y lo terminamos con laca poliuretánica para que aguante el uso de
              todos los días.
            </p>

            <div className="mt-5 space-y-4 md:mt-6">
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

            <div className="mt-5 flex flex-wrap items-center gap-4 md:mt-7">
              <Link href="/catalogo" className="btn btn-primary px-6 py-3 md:px-7 md:py-3.5">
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

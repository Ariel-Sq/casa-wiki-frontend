import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_INDEXABLE } from '@/lib/env';
import { SITE_DESCRIPTION } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Nosotros',
  description:
    'La historia de Casa Wiki: un emprendimiento que empezó con blanquería y hoy fabrica muebles de álamo macizo en Argentina.',
  alternates: { canonical: '/nosotros' },
  robots: SITE_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const SECTIONS = [
  {
    label: '01',
    title: 'Nuestra historia',
    paragraphs: [
      'Casa Wiki nació en 2024 de la mano de Ariel, un emprendedor que comenzó desde cero con la venta de blanquería y artículos de decoración, construyendo paso a paso una cartera de clientes basada en la confianza, la atención personalizada y el compromiso.',
      'Con el tiempo, el proyecto fue evolucionando y encontró en los muebles de madera de álamo una nueva oportunidad de crecimiento. Lo que comenzó con la comercialización de mesas se transformó en una propuesta cada vez más amplia de muebles para el hogar, acompañando las nuevas tendencias del diseño de interiores.',
      'Hoy trabajamos junto a un taller de fabricación nacional, ofreciendo una variedad de muebles que combinan diseño, funcionalidad y calidad.',
    ],
  },
  {
    label: '02',
    title: 'Lo que nos caracteriza',
    paragraphs: [
      'Creemos que un buen mueble no tiene que ser un lujo inaccesible. Por eso, buscamos ofrecer el equilibrio entre calidad y precio, sin resignar diseño ni durabilidad.',
      'Seleccionamos muebles fabricados con madera de álamo y terminaciones en laca poliuretánica, que aportan resistencia, protección y una estética moderna, pensada para acompañar el uso cotidiano.',
      'Pero sabemos que no todo pasa por el producto. También creemos que una buena experiencia de compra comienza con una buena atención. Por eso, cada cliente recibe un trato cercano y personalizado, con el compromiso de asesorarlo y ayudarlo a encontrar lo que busca.',
    ],
  },
  {
    label: '03',
    title: 'Nuestra visión',
    paragraphs: [
      'Queremos que Casa Wiki se convierta en una de las marcas referentes en muebles para el hogar en Argentina.',
      'Trabajamos para acercar diseño, calidez y calidad a cada ambiente, ofreciendo productos que transformen los espacios y acompañen la vida cotidiana de las personas.',
    ],
  },
];

export default function NosotrosPage() {
  return (
    <>
      <section className="shell pt-12 pb-4 lg:pt-16">
        <div className="mx-auto max-w-[760px]">
          <p className="eyebrow text-olive-dark">Nosotros</p>
          <h1 className="mt-2 font-display text-[38px] leading-[1.08] tracking-tight lg:text-[52px]">
            Muebles que transforman tus espacios
          </h1>
          <p className="mt-4 max-w-[560px] text-[14.5px] leading-relaxed text-muted">
            {SITE_DESCRIPTION}
          </p>
        </div>
      </section>

      <section className="shell py-10 lg:py-14">
        <div className="mx-auto max-w-[760px] divide-y divide-line">
          {SECTIONS.map((section) => (
            <article key={section.title} className="grid gap-4 py-9 first:pt-0 md:grid-cols-[64px_1fr] md:gap-8">
              <p className="font-display text-[19px] leading-none text-olive-dark/50">
                {section.label}
              </p>
              <div>
                <h2 className="font-display text-[26px] leading-tight lg:text-[30px]">
                  {section.title}
                </h2>
                <div className="mt-4 space-y-3.5">
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph.slice(0, 40)}
                      className="text-[14px] leading-relaxed text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="shell pb-16 lg:pb-24">
        <div className="mx-auto max-w-[760px] rounded-2xl border border-line bg-surface-low px-6 py-8 md:px-9 md:py-10">
          <p className="eyebrow text-olive-dark">Nuestro objetivo</p>
          <p className="mt-3 font-display text-[23px] leading-snug lg:text-[27px]">
            Seguir creciendo, manteniendo siempre aquello que nos identifica:{' '}
            <span className="text-olive-dark">
              diseño, calidad, confianza y precios competitivos.
            </span>
          </p>
          <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
            Casa Wiki. Muebles que transforman tus espacios.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/catalogo" className="btn btn-primary px-7 py-3.5">
              Ver catálogo
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/#manifiesto"
              className="text-[12.5px] font-semibold text-olive-dark underline underline-offset-4"
            >
              Cómo trabajamos el álamo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

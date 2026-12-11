import type { ReactNode } from 'react';

export interface LegalSection {
  title: string;
  body: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  updated: string;
  intro?: string;
  sections: LegalSection[];
  children?: ReactNode;
}

/** Shared shell for legal pages (privacy, terms, withdrawal button). */
export function LegalPage({
  eyebrow,
  title,
  updated,
  intro,
  sections,
  children,
}: LegalPageProps) {
  return (
    <div className="shell py-12 lg:py-16">
      <div className="mx-auto max-w-[760px]">
        <p className="eyebrow text-olive-dark">{eyebrow}</p>
        <h1 className="mt-2 font-display text-[36px] leading-tight lg:text-[44px]">
          {title}
        </h1>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
          Última actualización: {updated}.
        </p>
        {intro && (
          <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{intro}</p>
        )}

        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[21px] leading-snug">
                {section.title}
              </h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-[13.5px] leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {children}
      </div>
    </div>
  );
}

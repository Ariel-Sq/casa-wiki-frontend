import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_INDEXABLE } from '@/lib/env';
import { gmailComposeUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description:
    'Cómo Casa Wiki recopila, usa y protege los datos personales de quienes visitan la tienda y realizan compras.',
  alternates: { canonical: '/privacidad' },
  robots: SITE_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const SECTIONS = [
  {
    title: '1. Responsable del tratamiento',
    body: [
      'Los datos personales que se recopilan en este sitio son tratados por Casa Wiki, con domicilio en Buenos Aires, Argentina, y correo de contacto casawiki.tienda@gmail.com.',
      <>
        Los datos del titular del comercio están publicados en la página{' '}
        <Link
          href="/datos-del-comerciante"
          className="underline hover:text-olive-dark"
        >
          Datos del comerciante
        </Link>
        .
      </>,
    ],
  },
  {
    title: '2. Qué datos recopilamos',
    body: [
      'Datos de cuenta: cuando iniciás sesión con Google recibimos tu nombre, tu dirección de correo electrónico y, si está disponible, tu foto de perfil. No accedemos a tu contraseña ni a otros datos de tu cuenta de Google.',
      'Datos de compra y entrega: nombre, correo electrónico, teléfono y dirección o zona de entrega que nos proporcionás al finalizar una compra o al coordinar por WhatsApp.',
      'Datos de navegación: identificador de sesión y contenido del carrito, necesarios para mantener tu compra entre visitas. No utilizamos cookies de publicidad de terceros.',
      'Datos de pedidos: detalle de las piezas compradas, importe, estado del pedido y método de pago elegido.',
    ],
  },
  {
    title: '3. Para qué usamos los datos',
    body: [
      'Para procesar tus pedidos, coordinar la entrega y el pago, responder consultas, emitir comprobantes y cumplir obligaciones legales, impositivas y contables.',
      'Para administrar tu cuenta, mantener tu carrito y mostrarte el historial de tus pedidos.',
      'Para enviarte novedades sobre productos y lanzamientos, únicamente si te suscribiste al boletín. Podés darte de baja en cualquier momento desde el mismo correo o escribiéndonos.',
    ],
  },
  {
    title: '4. Con quién compartimos los datos',
    body: [
      'No vendemos ni alquilamos datos personales. Los compartimos solo con los proveedores necesarios para que la tienda funcione:',
      'Google, para la autenticación con tu cuenta. MercadoPago, cuando elegís pagar con tarjeta o dinero en cuenta. Vercel, como proveedor de alojamiento del sitio. Una base de datos gestionada, para almacenar cuentas, carritos y pedidos. WhatsApp, para coordinar entregas y consultas cuando nos escribís.',
      'Cada proveedor trata los datos según sus propias políticas de privacidad y únicamente para la finalidad indicada.',
    ],
  },
  {
    title: '5. Pagos',
    body: [
      'Los pagos con tarjeta se procesan a través de MercadoPago. Casa Wiki no almacena números de tarjeta, códigos de seguridad ni datos bancarios. El precio en efectivo o transferencia se abona por los medios que coordinamos por WhatsApp.',
    ],
  },
  {
    title: '6. Cookies y almacenamiento local',
    body: [
      'Usamos cookies propias, estrictamente necesarias, para mantener la sesión iniciada, conservar el carrito y recordar preferencias básicas del sitio. Si las desactivás en tu navegador, es posible que el carrito y el inicio de sesión no funcionen correctamente.',
    ],
  },
  {
    title: '7. Plazo de conservación',
    body: [
      'Conservamos los datos mientras tu cuenta esté activa o mientras sean necesarios para el pedido y para cumplir obligaciones legales, impositivas y contables. Cuando dejan de ser necesarios, se eliminan o se anonimizan.',
    ],
  },
  {
    title: '8. Tus derechos',
    body: [
      'De acuerdo con la Ley 25.326 de Protección de los Datos Personales, podés solicitar en cualquier momento el acceso, la rectificación, la actualización o la supresión de tus datos personales.',
      'Para ejercer estos derechos escribinos a casawiki.tienda@gmail.com indicando tu nombre y el correo asociado a tu cuenta. Respondemos dentro de los plazos previstos por la normativa vigente.',
      'La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos.',
    ],
  },
  {
    title: '9. Seguridad',
    body: [
      'El sitio funciona con conexión cifrada HTTPS. El acceso a los datos está restringido al personal que necesita consultarlos para atender pedidos y consultas, y a los proveedores mencionados en el punto 4.',
    ],
  },
  {
    title: '10. Menores de edad',
    body: [
      'La tienda está dirigida a personas mayores de 18 años. No recopilamos de forma consciente datos de menores. Si detectamos una cuenta en esa situación, la eliminamos.',
    ],
  },
  {
    title: '11. Cambios en esta política',
    body: [
      'Podemos actualizar esta política para reflejar cambios en el sitio o en la normativa. La versión vigente es siempre la publicada en esta página, con su fecha de última actualización.',
    ],
  },
];

export default function PrivacidadPage() {
  return (
    <div className="shell py-12 lg:py-16">
      <div className="mx-auto max-w-[760px]">
        <p className="eyebrow text-olive-dark">Información legal</p>
        <h1 className="mt-2 font-display text-[36px] leading-tight lg:text-[44px]">
          Política de privacidad
        </h1>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
          Última actualización: 1 de diciembre de 2026.
        </p>

        <div className="mt-10 space-y-9">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-[21px] leading-snug">{section.title}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[13.5px] leading-relaxed text-muted"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-line bg-surface-mid px-5 py-4">
          <p className="text-[13px] font-semibold">Consultas sobre tus datos</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
            Escribinos a{' '}
            <a
              href={gmailComposeUrl('Consulta sobre mis datos personales')}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-olive-dark"
            >
              casawiki.tienda@gmail.com
            </a>{' '}
            o por{' '}
            <a
              href="https://wa.me/5491124097141"
              className="underline hover:text-olive-dark"
            >
              WhatsApp
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}

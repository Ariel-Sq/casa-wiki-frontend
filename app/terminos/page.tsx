import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage } from '@/components/legal-page';
import { SITE_INDEXABLE } from '@/lib/env';
import { CONTACT_EMAIL, gmailComposeUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Términos y condiciones',
  description:
    'Condiciones de compra de Casa Wiki: precios, medios de pago, plazos de entrega, garantía y cambios.',
  alternates: { canonical: '/terminos' },
  robots: SITE_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const SECTIONS = [
  {
    title: '1. Vendedor',
    body: [
      'Este sitio es operado por Casa Wiki, con domicilio en la provincia de Buenos Aires, República Argentina, y correo de contacto casawiki.tienda@gmail.com.',
      <>
        Los datos fiscales del vendedor están publicados en la página{' '}
        <Link
          href="/datos-del-comerciante"
          className="underline hover:text-olive-dark"
        >
          Datos del comerciante
        </Link>
        , se informan en la confirmación de cada compra y figuran en el
        comprobante que se emite al acreditarse el pago.
      </>,
    ],
  },
  {
    title: '2. Objeto',
    body: [
      'Estos términos regulan la compra de muebles y piezas de mobiliario ofrecidas en este sitio. Al completar una compra, la persona compradora acepta las condiciones vigentes publicadas en esta página.',
    ],
  },
  {
    title: '3. Productos y disponibilidad',
    body: [
      'Las piezas son de fabricación artesanal en álamo macizo. Por tratarse de madera natural, el tono, la veta y el dibujo pueden presentar variaciones respecto de las fotografías, y pueden aparecer pequeñas marcas, nudos o agrietamientos propios del material y de su comportamiento frente a cambios de temperatura y humedad. Estas características no se consideran defectos.',
      'Las medidas y especificaciones publicadas son aproximadas y pueden variar levemente por el proceso artesanal.',
    ],
  },
  {
    title: '4. Precios y medios de pago',
    body: [
      'Los precios se expresan en pesos argentinos. El precio publicado ya incluye un 20% de descuento para el pago en efectivo o por transferencia bancaria.',
      'En las compras en efectivo o por transferencia, con envío o con retiro, se abona una seña del 50% para reservar la pieza e iniciar la fabricación. El saldo restante se abona al recibir o retirar el mueble.',
      'El precio de lista, sin el descuento del 20%, es el que se abona con tarjeta de crédito o débito a través de MercadoPago, en hasta 6 cuotas fijas. No se aplican recargos adicionales por pagar con tarjeta.',
      'Los precios pueden actualizarse sin aviso previo. El precio aplicable es el que figura al momento de confirmar la compra.',
      'La compra se considera perfeccionada cuando se acredita el pago total o la seña acordada, según corresponda.',
    ],
  },
  {
    title: '5. Entrega',
    body: [
      'El plazo estimado de entrega es de 20 días desde la acreditación del pago, por tratarse de piezas de fabricación nacional.',
      'La entrega se coordina por WhatsApp. Está disponible el retiro en nuestro depósito o el envío a domicilio, según la zona, con el costo informado antes de confirmar la compra.',
      'Quien recibe debe revisar la pieza en el momento de la entrega y dejar constancia de cualquier daño visible en el remito o en el plazo de 48 horas.',
      'El servicio de envío en el AMBA incluye el flete correspondiente y el ingreso de la pieza por ascensor, siempre que sus dimensiones lo permitan.',
      'En casas, la entrega se realiza en la entrada del domicilio.',
      'El servicio de ingreso a domicilio y armado de la pieza, cuando corresponda, se cobra por separado. Su costo se informa y se coordina con anticipación, y se abona junto con la compra.',
      'El ingreso por escalera tiene un costo adicional que depende de la pieza, la cantidad de pisos y la dificultad de acceso. El costo se informa antes de la entrega.',
      'No se realizan maniobras de balconeo ni maniobras especiales.',
      'Es responsabilidad de la persona compradora verificar las dimensiones de la pieza y del acceso, y asegurarse de que el producto pueda ingresar al domicilio.',
      'Si se informó que la pieza ingresaría por ascensor y finalmente sus dimensiones no lo permiten, se dejará en la planta baja del edificio.',
      'Envíos al interior: los envíos fuera de nuestra zona de entrega se realizan por empresa de transporte. La persona compradora puede elegir su empresa de confianza o solicitar que le sugiéramos una.',
      'El costo del flete se abona directamente a la empresa transportista. Casa Wiki no interviene en ese pago ni lo incluye en el importe de la compra, salvo que se acuerde expresamente otro esquema por WhatsApp.',
      'La responsabilidad de Casa Wiki en relación con el transporte finaliza en el momento en que la mercadería es entregada a la empresa transportista. No nos hacemos responsables por la manipulación, el deterioro, la pérdida o cualquier daño que ocurra con posterioridad a esa entrega; dicha responsabilidad corresponde a la empresa transportadora.',
      'Al recibir la encomienda, la persona destinataria debe abrirla delante del personal de la empresa transportadora y verificar el estado de la mercadería antes de firmar el remito de conformidad. Una vez firmado el remito sin observaciones, no se aceptarán reclamos por daños, faltantes o diferencias en el contenido.',
      'Envíos al AMBA por flete tercerizado: cuando el envío dentro del AMBA se realice mediante flete tercerizado, con el costo coordinado previamente con Casa Wiki, se aplican las mismas condiciones de recepción. La persona destinataria debe abrir y revisar la mercadería delante del transportista antes de firmar el remito de conformidad. Una vez firmado el remito sin observaciones, no se aceptarán reclamos por daños, faltantes o diferencias en el contenido.',
      'Si corresponde el arreglo o el cambio de la pieza, se coordina directamente con Casa Wiki.',
      'Puede existir un costo de embalaje según las características de la pieza y las condiciones del transporte. Ese costo, cuando corresponda, se informa y se coordina por WhatsApp junto con los detalles de la compra, antes del despacho.',
    ],
  },
  {
    title: '6. Piezas a pedido',
    body: [
      'Las piezas de Casa Wiki se fabrican a pedido. Al confirmar la compra, la persona compradora elige el tinte, el tapizado, la medida o la combinación de la pieza, y el mueble se produce después, con esas especificaciones.',
      'Por esa razón, y conforme al artículo 1116 del Código Civil y Comercial de la Nación, el derecho de revocación no se aplica a los productos confeccionados conforme a las especificaciones suministradas por el consumidor o claramente personalizados.',
      'Una vez confirmada la configuración de la pieza, la compra de ese producto no puede revocarse por la vía del botón de arrepentimiento. Sí se mantienen la garantía por defectos de fabricación y el derecho a reclamar por cualquier diferencia entre lo pactado y lo entregado.',
    ],
  },
  {
    title: '7. Revocación para piezas no personalizadas',
    body: [
      'Cuando la pieza se adquiera sin personalización, la compra puede revocarse dentro de los diez (10) días corridos contados desde la entrega, sin necesidad de justificar el motivo y sin costo alguno, conforme a los artículos 34 de la Ley 24.240 y 1110 del Código Civil y Comercial.',
      'La revocación se solicita desde el botón de arrepentimiento de este sitio, por correo electrónico o por WhatsApp.',
      'El derecho de revocación no cubre el deterioro producido por un uso distinto al normal del mueble, como manchas, quemaduras, cortes o roturas. En esos casos Casa Wiki puede reclamar el costo de la reparación.',
    ],
  },
  {
    title: '8. Cambios y devoluciones',
    body: [
      'Los cambios y devoluciones deben coordinarse previamente con Casa Wiki por WhatsApp o por correo electrónico. No se reciben piezas sin coordinación previa.',
      'Casa Wiki no se hace cargo de los gastos de flete para cambios o devoluciones. La pieza debe ser reintegrada por la persona compradora a nuestro depósito, con previa coordinación.',
      'No se realizará ningún cambio ni devolución, bajo ninguna excepción, si no se cumplen los términos y condiciones aquí descriptos.',
    ],
  },
  {
    title: '9. Garantía',
    body: [
      'Todas las piezas tienen una garantía de 6 meses por defectos de fabricación, contados desde la entrega.',
      'La garantía no cubre daños por uso inadecuado, golpes, humedad excesiva, exposición directa al sol, limpieza con productos abrasivos ni desgaste normal de la terminación.',
      'Ante un reclamo de garantía, se coordina la revisión de la pieza y, si corresponde, su reparación o reemplazo.',
    ],
  },
  {
    title: '10. Responsabilidad',
    body: [
      'Casa Wiki responde por el cumplimiento de las obligaciones asumidas en estas condiciones y por la calidad de las piezas entregadas, conforme a la normativa de defensa del consumidor.',
      'No responde por demoras atribuibles a terceros, casos fortuitos o de fuerza mayor, ni por el uso de los muebles fuera de las condiciones razonables de uso doméstico.',
    ],
  },
  {
    title: '11. Propiedad intelectual',
    body: [
      'Los diseños, textos, fotografías y el nombre Casa Wiki son de titularidad propia o se utilizan con autorización. No pueden reproducirse sin consentimiento previo por escrito.',
    ],
  },
  {
    title: '12. Modificaciones',
    body: [
      'Estas condiciones pueden actualizarse para reflejar cambios en el sitio o en la normativa. La versión vigente es la publicada en esta página, con su fecha de última actualización.',
    ],
  },
  {
    title: '13. Ley aplicable y jurisdicción',
    body: [
      'Estas condiciones se rigen por la legislación argentina, en particular por la Ley 24.240 de Defensa del Consumidor y el Código Civil y Comercial de la Nación.',
      'La persona compradora puede presentar reclamos ante los organismos de defensa del consumidor de su jurisdicción o ante los tribunales de su domicilio.',
    ],
  },
];

export default function TerminosPage() {
  return (
    <LegalPage
      eyebrow="Información legal"
      title="Términos y condiciones"
      updated="1 de diciembre de 2026"
      sections={SECTIONS}
    >
      <div className="mt-12 rounded-xl border border-line bg-surface-mid px-5 py-4">
        <p className="text-[13px] font-semibold">Consultas sobre tu compra</p>
        <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
          Escribinos a{' '}
          <a
            href={gmailComposeUrl('Consulta sobre términos y condiciones')}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-olive-dark"
          >
            {CONTACT_EMAIL}
          </a>{' '}
          o por{' '}
          <Link href="/arrepentimiento" className="underline hover:text-olive-dark">
            el botón de arrepentimiento
          </Link>
          .
        </p>
      </div>
    </LegalPage>
  );
}

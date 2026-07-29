import { Link } from 'react-router-dom'
import { LegalPageLayout } from '../components/layout/LegalPageLayout'
import { siteConfig } from '../data/siteConfig'

const LAST_UPDATED = '28 de julio de 2026'

export function TermsOfServicePage() {
  return (
    <LegalPageLayout title="Términos y Condiciones" lastUpdated={LAST_UPDATED}>
      <p>
        Bienvenido a <strong>{siteConfig.name}</strong>. Estos Términos y Condiciones (“Términos”)
        regulan el acceso y uso de nuestro sitio web, plataforma y servicios de invitaciones
        digitales. Al utilizar la Plataforma, aceptas quedar vinculado por estos Términos. Si no
        estás de acuerdo, no debes utilizar nuestros servicios.
      </p>

      <h2>1. Identificación del prestador del servicio</h2>
      <p>
        Los servicios son prestados por <strong>{siteConfig.name}</strong>, accesibles a través de{' '}
        <a href={siteConfig.websiteUrl}>{siteConfig.websiteUrl}</a>.
      </p>
      <ul>
        <li>
          <strong>Correo electrónico:</strong>{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </li>
        <li>
          <strong>WhatsApp:</strong>{' '}
          <a href={`https://wa.me/${siteConfig.whatsapp.phone}`} target="_blank" rel="noopener noreferrer">
            +{siteConfig.whatsapp.phone}
          </a>
        </li>
      </ul>

      <h2>2. Descripción del servicio</h2>
      <p>
        {siteConfig.name} es una plataforma que permite a los usuarios crear, personalizar y
        compartir invitaciones digitales para eventos como bodas, XV años, cumpleaños y
        celebraciones especiales. Los servicios pueden incluir, entre otros:
      </p>
      <ul>
        <li>Selección y personalización de diseños de invitación.</li>
        <li>Publicación y compartición de invitaciones mediante enlace o WhatsApp.</li>
        <li>Gestión de confirmaciones de asistencia (RSVP).</li>
        <li>Administración de listas de invitados e información del evento.</li>
      </ul>
      <p>
        Nos reservamos el derecho de modificar, ampliar o discontinuar funciones del servicio en
        cualquier momento, procurando notificar a los usuarios cuando sea razonablemente posible.
      </p>

      <h2>3. Registro y cuenta de usuario</h2>
      <p>
        Para acceder a ciertas funciones, puede ser necesario registrarte o proporcionar información
        de contacto. Te comprometes a:
      </p>
      <ul>
        <li>Proporcionar información veraz, completa y actualizada.</li>
        <li>Mantener la confidencialidad de tus credenciales de acceso.</li>
        <li>Notificarnos de inmediato cualquier uso no autorizado de tu cuenta.</li>
        <li>Ser responsable de todas las actividades realizadas bajo tu cuenta.</li>
      </ul>

      <h2>4. Uso aceptable</h2>
      <p>Al utilizar la Plataforma, te comprometes a no:</p>
      <ul>
        <li>Usar el servicio para fines ilegales, fraudulentos o no autorizados.</li>
        <li>Publicar contenido ofensivo, difamatorio, violento, discriminatorio o que infrinja derechos de terceros.</li>
        <li>Subir material protegido por derechos de autor sin la autorización correspondiente.</li>
        <li>Intentar acceder sin autorización a sistemas, cuentas o datos de otros usuarios.</li>
        <li>Interferir con el funcionamiento de la Plataforma o sobrecargar sus sistemas.</li>
        <li>Utilizar bots, scrapers u otros medios automatizados sin nuestro consentimiento expreso.</li>
        <li>Enviar spam o comunicaciones no solicitadas a través de nuestras herramientas.</li>
      </ul>
      <p>
        Nos reservamos el derecho de suspender o cancelar cuentas que violen estos Términos.
      </p>

      <h2>5. Contenido del usuario</h2>
      <p>
        Eres el único responsable del contenido que subas, publiques o compartas a través de la
        Plataforma, incluyendo textos, imágenes, datos de invitados e información del evento.
      </p>
      <p>
        Al publicar contenido, nos otorgas una licencia no exclusiva, mundial y gratuita para
        alojar, reproducir y mostrar dicho contenido únicamente con el fin de prestarte el
        servicio contratado. Conservas todos los derechos de propiedad sobre tu contenido.
      </p>
      <p>
        Declaras que tienes los derechos necesarios sobre el contenido que compartes y que este no
        infringe derechos de propiedad intelectual, privacidad u otros derechos de terceros.
      </p>

      <h2>6. Propiedad intelectual</h2>
      <p>
        La Plataforma, incluyendo su diseño, código, logotipos, plantillas prediseñadas, textos,
        gráficos y demás elementos, es propiedad de {siteConfig.name} o de sus licenciantes, y
        está protegida por las leyes de propiedad intelectual aplicables.
      </p>
      <p>
        Se te concede una licencia limitada, personal, no transferible y revocable para utilizar
        la Plataforma conforme a estos Términos. No está permitido copiar, modificar, distribuir,
        vender o explotar comercialmente ningún elemento de la Plataforma sin autorización previa
        por escrito.
      </p>

      <h2>7. Planes, pagos y facturación</h2>
      <p>
        Algunos servicios pueden requerir pago. Los precios, características incluidas y formas de
        pago se comunicarán antes de confirmar tu contratación. Al realizar un pago, aceptas
        proporcionar información de facturación válida.
      </p>
      <ul>
        <li>Los pagos procesados por terceros están sujetos a sus propios términos y políticas.</li>
        <li>Salvo que se indique lo contrario, los pagos no son reembolsables una vez iniciado el servicio.</li>
        <li>Podemos modificar precios con aviso previo; los cambios no afectarán servicios ya pagados.</li>
      </ul>

      <h2>8. Disponibilidad y limitación de responsabilidad</h2>
      <p>
        Procuramos mantener la Plataforma disponible y funcionando correctamente, pero no
        garantizamos un servicio ininterrumpido, libre de errores o completamente seguro. El
        servicio se proporciona “tal cual” y “según disponibilidad”.
      </p>
      <p>
        En la medida permitida por la ley aplicable, {siteConfig.name} no será responsable por:
      </p>
      <ul>
        <li>Daños indirectos, incidentales, especiales o consecuentes.</li>
        <li>Pérdida de datos, ingresos o beneficios derivados del uso o imposibilidad de uso del servicio.</li>
        <li>Contenido publicado por usuarios o acciones de terceros (incluyendo invitados).</li>
        <li>Interrupciones causadas por mantenimiento, fallas técnicas o eventos fuera de nuestro control.</li>
      </ul>

      <h2>9. Enlaces y servicios de terceros</h2>
      <p>
        La Plataforma puede integrarse o enlazar con servicios de terceros como WhatsApp, Meta
        (Facebook e Instagram), mapas, procesadores de pago u otros proveedores. No controlamos ni
        somos responsables del contenido, políticas o prácticas de dichos terceros. Su uso está
        sujeto a los términos y políticas de privacidad de cada proveedor.
      </p>

      <h2>10. Privacidad y protección de datos</h2>
      <p>
        El tratamiento de datos personales se rige por nuestra{' '}
        <Link to="/privacidad">Política de Privacidad</Link>, la cual forma parte integral de estos
        Términos. Te recomendamos leerla para conocer cómo recopilamos, usamos y protegemos tu
        información.
      </p>

      <h2>11. Suspensión y terminación</h2>
      <p>
        Puedes dejar de utilizar la Plataforma en cualquier momento. Podemos suspender o
        terminar tu acceso si incumples estos Términos, si lo exige la ley o si es necesario para
        proteger la Plataforma, a otros usuarios o a terceros.
      </p>
      <p>
        Tras la terminación, cesarán tus derechos de uso, aunque las disposiciones que por su
        naturaleza deban subsistir (como propiedad intelectual, limitación de responsabilidad y
        jurisdicción) continuarán vigentes.
      </p>

      <h2>12. Modificaciones a los Términos</h2>
      <p>
        Podemos actualizar estos Términos en cualquier momento. Publicaremos la versión vigente
        en esta página e indicaremos la fecha de la última actualización. El uso continuado de la
        Plataforma después de los cambios constituye tu aceptación de los Términos revisados.
      </p>

      <h2>13. Ley aplicable y jurisdicción</h2>
      <p>
        Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier
        controversia derivada de estos Términos o del uso de la Plataforma, las partes se
        someten a la jurisdicción de los tribunales competentes de Guadalajara, Jalisco, renunciando
        a cualquier otro fuero que pudiera corresponderles.
      </p>

      <h2>14. Contacto</h2>
      <p>
        Si tienes preguntas sobre estos Términos y Condiciones, contáctanos:
      </p>
      <ul>
        <li>
          <strong>Correo:</strong>{' '}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </li>
        <li>
          <strong>WhatsApp:</strong>{' '}
          <a href={`https://wa.me/${siteConfig.whatsapp.phone}`} target="_blank" rel="noopener noreferrer">
            +{siteConfig.whatsapp.phone}
          </a>
        </li>
      </ul>
    </LegalPageLayout>
  )
}

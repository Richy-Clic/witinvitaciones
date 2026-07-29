import { LegalPageLayout } from '../components/layout/LegalPageLayout'
import { siteConfig } from '../data/siteConfig'

const LAST_UPDATED = '28 de julio de 2026'

export function PrivacyPolicyPage() {
  return (
    <LegalPageLayout title="Política de Privacidad" lastUpdated={LAST_UPDATED}>
      <p>
        En <strong>{siteConfig.name}</strong> (“nosotros”, “nuestro” o “la Plataforma”) respetamos
        tu privacidad y nos comprometemos a proteger los datos personales que recopilamos a través
        de nuestro sitio web, aplicación y servicios de invitaciones digitales. Esta Política de
        Privacidad describe qué información recopilamos, cómo la utilizamos, con quién la
        compartimos y cuáles son tus derechos.
      </p>
      <p>
        Al utilizar nuestros servicios, aceptas las prácticas descritas en este documento. Si no
        estás de acuerdo, te pedimos que no utilices la Plataforma.
      </p>

      <h2>1. Responsable del tratamiento de datos</h2>
      <p>
        El responsable del tratamiento de tus datos personales es <strong>{siteConfig.name}</strong>.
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
        <li>
          <strong>Sitio web:</strong>{' '}
          <a href={siteConfig.websiteUrl}>{siteConfig.websiteUrl}</a>
        </li>
      </ul>

      <h2>2. Datos personales que recopilamos</h2>
      <p>Podemos recopilar las siguientes categorías de información:</p>
      <ul>
        <li>
          <strong>Datos de identificación y contacto:</strong> nombre, número de teléfono, correo
          electrónico y, en su caso, nombre de usuario.
        </li>
        <li>
          <strong>Datos del evento:</strong> tipo de evento (boda, XV años, cumpleaños, etc.),
          fecha, lugar, itinerario, fotografías y demás información que decidas incluir en tu
          invitación digital.
        </li>
        <li>
          <strong>Datos de invitados:</strong> nombres, confirmaciones de asistencia (RSVP),
          número de acompañantes, mensajes o preferencias que los invitados proporcionen al
          responder una invitación.
        </li>
        <li>
          <strong>Datos de comunicación:</strong> mensajes enviados a través de formularios de
          contacto, WhatsApp, correo electrónico o redes sociales.
        </li>
        <li>
          <strong>Datos técnicos y de uso:</strong> dirección IP, tipo de navegador, dispositivo,
          sistema operativo, páginas visitadas, fecha y hora de acceso, cookies y tecnologías
          similares.
        </li>
        <li>
          <strong>Datos de plataformas de Meta:</strong> si interactúas con nosotros a través de
          Facebook, Instagram, WhatsApp u otros productos de Meta Platforms, Inc., podemos recibir
          información conforme a los permisos que otorgues y a las políticas de Meta.
        </li>
      </ul>

      <h2>3. Finalidades del tratamiento</h2>
      <p>Utilizamos tus datos personales para las siguientes finalidades:</p>
      <ul>
        <li>Crear, personalizar y administrar invitaciones digitales.</li>
        <li>Gestionar confirmaciones de asistencia (RSVP) y listas de invitados.</li>
        <li>Comunicarnos contigo sobre tu cuenta, solicitudes, soporte y actualizaciones del servicio.</li>
        <li>Enviar información comercial o promocional, solo cuando exista consentimiento o base legal aplicable.</li>
        <li>Mejorar la experiencia de usuario, analizar el uso de la Plataforma y optimizar nuestros servicios.</li>
        <li>Cumplir obligaciones legales, resolver disputas y proteger nuestros derechos.</li>
        <li>Integrar funciones de terceros, como WhatsApp, Meta (Facebook e Instagram) y herramientas de analítica.</li>
      </ul>

      <h2>4. Base legal y consentimiento</h2>
      <p>
        El tratamiento de tus datos se realiza con fundamento en: (i) tu consentimiento expreso al
        registrarte, completar formularios o utilizar nuestros servicios; (ii) la ejecución de un
        contrato o relación comercial; (iii) el cumplimiento de obligaciones legales; y (iv) nuestro
        interés legítimo en operar, mejorar y proteger la Plataforma, siempre respetando tus
        derechos.
      </p>
      <p>
        Puedes retirar tu consentimiento en cualquier momento contactándonos, sin que ello afecte
        la licitud del tratamiento previo.
      </p>

      <h2>5. Compartición de datos con terceros</h2>
      <p>No vendemos tus datos personales. Podemos compartirlos con:</p>
      <ul>
        <li>
          <strong>Meta Platforms, Inc.</strong> (Facebook, Instagram, WhatsApp) cuando utilices
          funciones integradas con sus servicios, conforme a la{' '}
          <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer">
            Política de Privacidad de Meta
          </a>
          .
        </li>
        <li>
          <strong>Proveedores de servicios</strong> que nos apoyan en alojamiento web, bases de
          datos, correo electrónico, analítica, pagos o soporte técnico, bajo acuerdos de
          confidencialidad.
        </li>
        <li>
          <strong>Autoridades competentes</strong> cuando sea requerido por ley o para proteger
          derechos, seguridad o propiedad.
        </li>
      </ul>
      <p>
        Algunos proveedores pueden procesar datos fuera de México. En esos casos, adoptamos
        medidas razonables para garantizar un nivel adecuado de protección.
      </p>

      <h2>6. Cookies y tecnologías similares</h2>
      <p>
        Utilizamos cookies y tecnologías similares para recordar preferencias, medir tráfico y
        mejorar el rendimiento del sitio. También podemos utilizar herramientas de Meta (como el
        Meta Pixel) para medir la efectividad de campañas publicitarias.
      </p>
      <p>
        Puedes configurar tu navegador para rechazar cookies; sin embargo, algunas funciones del
        sitio podrían dejar de estar disponibles.
      </p>

      <h2>7. Conservación de los datos</h2>
      <p>
        Conservamos tus datos personales durante el tiempo necesario para cumplir las finalidades
        descritas, mantener la relación contigo, cumplir obligaciones legales o resolver
        controversias. Cuando ya no sean necesarios, los eliminaremos o anonimizaremos de forma
        segura.
      </p>

      <h2>8. Tus derechos (ARCO y revocación)</h2>
      <p>
        De conformidad con la Ley Federal de Protección de Datos Personales en Posesión de los
        Particulares (LFPDPPP), tienes derecho a:
      </p>
      <ul>
        <li><strong>Acceder</strong> a tus datos personales.</li>
        <li><strong>Rectificarlos</strong> si son inexactos o incompletos.</li>
        <li><strong>Cancelarlos</strong> cuando ya no sean necesarios o revoques tu consentimiento.</li>
        <li><strong>Oponerte</strong> al tratamiento para finalidades específicas.</li>
        <li><strong>Revocar</strong> el consentimiento otorgado.</li>
        <li><strong>Limitar</strong> el uso o divulgación de tus datos.</li>
      </ul>
      <p>
        Para ejercer estos derechos, envía una solicitud a{' '}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> o por WhatsApp al{' '}
        <a href={`https://wa.me/${siteConfig.whatsapp.phone}`} target="_blank" rel="noopener noreferrer">
          +{siteConfig.whatsapp.phone}
        </a>
        , indicando tu nombre completo, medio de contacto y descripción clara de tu solicitud.
        Responderemos en un plazo máximo de 20 días hábiles.
      </p>

      <h2>9. Eliminación de datos</h2>
      <p>
        Puedes solicitar la eliminación de tu cuenta y de los datos personales asociados
        contactándonos por los medios indicados. Procesaremos tu solicitud conforme a la ley
        aplicable y a nuestras obligaciones de conservación.
      </p>
      <p>
        Si utilizaste servicios conectados con Meta (por ejemplo, inicio de sesión con Facebook o
        integraciones de WhatsApp Business), también puedes gestionar permisos desde la
        configuración de tu cuenta de Meta.
      </p>

      <h2>10. Seguridad de la información</h2>
      <p>
        Implementamos medidas técnicas, administrativas y organizativas razonables para proteger
        tus datos contra acceso no autorizado, pérdida, alteración o divulgación. Ningún sistema
        es 100 % seguro; te recomendamos proteger tus credenciales y notificarnos cualquier
        incidente de seguridad.
      </p>

      <h2>11. Menores de edad</h2>
      <p>
        Nuestros servicios están dirigidos a personas mayores de 18 años o a menores que actúen
        con consentimiento de un padre o tutor legal. No recopilamos intencionalmente datos de
        menores sin autorización. Si detectamos dicha situación, eliminaremos la información de
        forma oportuna.
      </p>

      <h2>12. Enlaces a sitios de terceros</h2>
      <p>
        La Plataforma puede contener enlaces a sitios externos (redes sociales, mapas, proveedores
        de pago, etc.). No somos responsables de las prácticas de privacidad de esos sitios. Te
        recomendamos revisar sus políticas antes de proporcionar información.
      </p>

      <h2>13. Cambios a esta política</h2>
      <p>
        Podemos actualizar esta Política de Privacidad en cualquier momento. Publicaremos la
        versión vigente en esta página e indicaremos la fecha de la última actualización. El uso
        continuado de la Plataforma después de los cambios implica tu aceptación de la política
        revisada.
      </p>

      <h2>14. Contacto</h2>
      <p>
        Si tienes preguntas sobre esta Política de Privacidad o sobre el tratamiento de tus datos
        personales, contáctanos:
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

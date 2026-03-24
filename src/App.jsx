import './App.css'

const canvaPackages = [
  {
    name: 'Basico Canva',
    price: '$299',
    description:
      'Una opcion practica y bien presentada para compartir la informacion de tu evento con claridad y buena imagen.',
    featured: false,
    note: 'Cotizacion desde $299 · Ideal para eventos sencillos y entrega rapida',
    items: [
      'Presentacion visual clara y facil de compartir',
      'Datos esenciales del evento',
      'Ubicacion integrada',
      'Acceso a mesa de regalos',
      'Entrega lista para WhatsApp',
    ],
  },
  {
    name: 'Canva Plus',
    price: '$399',
    description:
      'Una propuesta equilibrada para quienes desean una invitacion mas completa sin salir de una inversion accesible.',
    featured: true,
    note: 'Cotizacion desde $399 · Opcion recomendada por equilibrio entre presencia y precio',
    items: [
      'Presentacion mas completa y mejor estructurada',
      'Confirmacion de asistencia mediante enlace',
      'Personalizacion de colores y textos',
      'Un ajuste posterior incluido',
    ],
  },
  {
    name: 'Canva Pro',
    price: '$499',
    description:
      'Pensada para eventos que necesitan proyectar una imagen mas cuidada, mas solida y mas profesional.',
    featured: false,
    note: 'Cotizacion desde $499 · Ideal para elevar la percepcion del evento o del servicio',
    items: [
      'Diseno con mejor nivel de detalle',
      'Version optimizada para compartirse por WhatsApp',
      'Botones y recursos mejor integrados',
      'Mayor sensacion de personalizacion',
      'Dos ajustes incluidos',
    ],
  },
]

const webPackages = [
  {
    name: 'Web Basica',
    price: '$599',
    description:
      'La entrada ideal a una presentacion mas elegante, moderna y diferenciada mediante una invitacion web.',
    featured: false,
    note: 'Cotizacion desde $599 · Una presentacion mas elegante y moderna',
    items: [
      'Invitacion en formato web mediante enlace',
      'Presentacion elegante y de lectura sencilla',
      'Ubicacion integrada',
      'Mesa de regalos',
      'Boton de contacto directo',
    ],
  },
  {
    name: 'Web Interactiva',
    price: '$699',
    description:
      'Una experiencia digital mas completa para quienes desean una invitacion que proyecte mayor valor y mejor organizacion.',
    featured: true,
    note: 'Cotizacion desde $699 · Opcion ideal para vender una experiencia digital mas profesional',
    items: [
      'Animaciones suaves y presentacion moderna',
      'Cuenta regresiva del evento',
      'Secciones informativas mejor organizadas',
      'Formulario de confirmacion de asistencia',
      'Musica opcional',
      'Dos ajustes incluidos',
    ],
  },
  {
    name: 'Web Premium',
    price: '$799',
    description:
      'Pensada para eventos que buscan una presencia digital mas exclusiva, cuidada y memorable.',
    featured: false,
    note: 'Cotizacion desde $799 · Para vender experiencia, imagen y detalle',
    items: [
      'Diseno mas personalizado',
      'Galeria de fotos',
      'Itinerario del evento',
      'Confirmacion con acompanantes',
      'Efectos visuales y transiciones',
      'Tres ajustes incluidos',
    ],
  },
]

const videoPackages = [
  {
    name: 'Video Basico',
    price: '$499',
    description:
      'Una opcion ideal para fiestas infantiles que buscan una invitacion dinamica, alegre y lista para sorprender desde el primer envio.',
    featured: false,
    note: 'Cotizacion desde $499 · Perfecto para cumpleanos infantiles',
    items: [
      'Video corto con presentacion animada',
      'Datos principales del evento',
      'Estilo visual infantil y divertido',
      'Musica con energia y formato listo para WhatsApp',
    ],
  },
  {
    name: 'Video Personalizado',
    price: '$699',
    description:
      'Pensado para fiestas tematicas que necesitan una invitacion con mas identidad, color y personalidad.',
    featured: true,
    note: 'Cotizacion desde $699 · Ideal para princesas, superheroes y fiestas tematicas',
    items: [
      'Video mas largo y con mejor desarrollo visual',
      'Personaje adaptado al festejado',
      'Animaciones mas dinamicas',
      'Musica a elegir',
      'Foto opcional del nino o la nina',
      'Un ajuste incluido',
    ],
  },
  {
    name: 'Video Premium',
    price: '$999 - $1,299',
    description:
      'Una propuesta de mayor impacto para quienes desean que la invitacion tambien forme parte de la experiencia del evento.',
    featured: false,
    note: 'Cotizacion desde $999 · Alto impacto visual para familias y eventos infantiles',
    items: [
      'Historia breve dentro del video',
      'Personajes mas detallados',
      'Animaciones mas llamativas',
      'Musica personalizada',
      'Integracion de fotos o clips',
      'De dos a tres ajustes incluidos',
    ],
  },
]

const kidsCombo = {
  name: 'Combo Infantil Premium',
  price: '$1,499 - $1,999',
  description:
    'Una propuesta de mayor valor que combina video animado e invitacion web para ofrecer una experiencia mas completa y mas atractiva.',
  items: [
    'Video animado personalizado',
    'Invitacion web interactiva',
    'Ubicacion del evento',
    'Boton de confirmar asistencia',
    'Mesa de regalos',
    'Cuenta regresiva',
  ],
}

const extras = [
  'Ajustes adicionales para cambios posteriores',
  'Entrega urgente para eventos con poco tiempo',
  'Version adicional para otro momento del evento',
  'Nombre personalizado por invitado',
  'Codigo QR para acceso o confirmacion',
]

const samples = [
  {
    type: 'Boda real',
    title: 'Sofia & Alejandro',
    accent: 'featured',
    note:
      'Una muestra de invitacion web con presencia profesional, ideal para eventos que desean proyectar estilo, orden y una experiencia bien cuidada.',
    badge: 'Demo destacada',
    details: [
      'Presentacion de alto valor',
      'Confirmacion de asistencia',
      'Informacion clara y elegante',
      'Ideal para bodas y eventos sociales',
    ],
  },
  {
    type: 'Social',
    title: 'Invitacion digital express',
    accent: 'rose',
    note:
      'Pensada para quienes necesitan una invitacion atractiva, practica y lista para compartirse con rapidez.',
    badge: 'Rapida y funcional',
  },
  {
    type: 'XV Anos',
    title: 'Sofia celebra 15',
    accent: 'gold',
    note:
      'Una propuesta juvenil con buena presencia visual, ideal para celebraciones que buscan un estilo mas llamativo y actual.',
    badge: 'Imagen destacada',
  },
  {
    type: 'Web',
    title: 'Bienvenida a Emma',
    accent: 'sky',
    note:
      'Ejemplo de invitacion web con mejor estructura visual, detalles del evento y una experiencia mas completa para los invitados.',
    badge: 'Formato premium',
  },
]

const highlights = [
  'Imagen profesional para eventos sociales',
  'Opciones para clientes y organizadores',
  'Formatos digitales faciles de compartir',
  'Propuestas que elevan el valor del evento',
]

function App() {
  return (
    <main className="page-shell">
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">Invitaciones digitales con presencia profesional</p>
          <h1>Invitaciones digitales con estilo, orden y una imagen a la altura de tu evento.</h1>
          <p className="hero-text">
            Desarrollamos invitaciones digitales, invitaciones web y videos animados para
            clientes que desean presentar su evento con mayor elegancia, y para personas
            que organizan celebraciones sociales y buscan ofrecer una propuesta visual mas
            atractiva, moderna y facil de compartir.
          </p>

          <div className="hero-actions">
            <a className="primary-action" href="#paquetes-canva">
              Conocer opciones
            </a>
            <a className="secondary-action" href="#ejemplos">
              Ver ejemplos
            </a>
          </div>

          <ul className="highlight-list" aria-label="Beneficios principales">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="hero-showcase" aria-label="Vista previa de invitacion digital">
          <div className="phone-frame">
            <div className="phone-top">
              <span>invitacion web</span>
              <span>Desde $299</span>
            </div>

            <div className="invite-preview">
              <p className="invite-kicker">Presentacion profesional</p>
              <h2>Sofia & Alejandro</h2>
              <p className="invite-date">Elegancia visual · Confirmacion · Informacion clara</p>

              <div className="preview-panels">
                <article>
                  <span>Imagen</span>
                  <strong>Alta</strong>
                </article>
                <article>
                  <span>Impacto</span>
                  <strong>Premium</strong>
                </article>
              </div>

              <a className="preview-cta" href="#paquetes-canva">
                <span>Ver propuestas</span>
              </a>
            </div>
          </div>

          <article className="video-preview-card" aria-label="Vista previa de video animado infantil">
            <div className="video-preview-card__media">
              <div className="video-phone-frame">
                <div className="video-phone-top">
                  <span>video infantil</span>
                  <span>play</span>
                </div>
                <div className="video-preview-card__screen">
                  <div className="video-preview-card__spark spark-one" />
                  <div className="video-preview-card__spark spark-two" />
                  <div className="video-preview-card__spark spark-three" />
                  <div className="video-preview-card__play" aria-hidden="true">
                    <span className="video-preview-card__play-ring" />
                    <span className="video-preview-card__play-icon" />
                  </div>
                  <p className="video-preview-card__eyebrow">Video animado infantil</p>
                  <h3>Fiesta de Mateo</h3>
                  <p className="video-preview-card__subtitle">
                    Una invitacion visualmente atractiva para sorprender desde el primer vistazo.
                  </p>
                  <div className="video-preview-card__badges">
                    <span>Infantil</span>
                    <span>Tematico</span>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="proof-strip">
        <div>
          <strong>Para clientes</strong>
          <span>una presentacion mejor cuidada para un evento que merece lucir especial</span>
        </div>
        <div>
          <strong>Para organizadores</strong>
          <span>una propuesta que ayuda a elevar el valor percibido de su servicio</span>
        </div>
        <div>
          <strong>Formato digital</strong>
          <span>practico, moderno y listo para compartirse con facilidad</span>
        </div>
      </section>

      <section className="samples-section" id="ejemplos">
        <div className="section-heading">
          <p className="eyebrow">Ejemplos</p>
          <h2>Disenos pensados para generar una mejor impresion desde el primer contacto</h2>
          <p>
            Cada propuesta puede adaptarse al tipo de evento, al estilo del cliente y al
            nivel de presencia que se desea proyectar ante invitados, familias y asistentes.
          </p>
        </div>

        <div className="sample-grid">
          {samples.map((sample) => (
            <article className={`sample-card ${sample.accent}`} key={sample.title}>
              <div className="sample-card__top">
                <span>{sample.type}</span>
                <strong>{sample.badge}</strong>
              </div>
              {sample.accent === 'featured' ? (
                <a
                  className="preview-link sample-preview-link"
                  href="/invitacion/index.html"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Abrir la invitacion real de Sofia y Alejandro"
                >
                  <div className="featured-invite">
                    <div className="featured-invite__frame">
                      <iframe
                        src="/invitacion/index.html"
                        title="Vista previa de la invitacion de Sofia y Alejandro"
                        loading="lazy"
                      />
                    </div>
                    <div className="featured-invite__overlay">
                      <p className="featured-invite__eyebrow">Invitacion web</p>
                      <h3>Sofia & Alejandro</h3>
                      <p className="featured-invite__date">Selecciona para abrir la demostracion completa</p>
                    </div>
                  </div>
                </a>
              ) : (
                <div className="sample-art" aria-hidden="true" />
              )}
              <h3>{sample.title}</h3>
              <p>{sample.note}</p>
              {sample.details ? (
                <ul className="sample-details">
                  {sample.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              ) : null}
              {sample.accent === 'featured' ? (
                <a
                  className="secondary-action sample-card__action"
                  href="/invitacion/index.html"
                  target="_blank"
                  rel="noreferrer"
                >
                  Ver demostracion completa
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="packages-section" id="paquetes-canva">
        <div className="section-heading narrow">
          <p className="eyebrow">Invitaciones digitales</p>
          <h2>Opciones accesibles para compartir tu evento con una imagen cuidada y profesional</h2>
          <p>
            Ideales para clientes que buscan una presentacion atractiva y funcional, y tambien
            para proveedores de eventos que necesitan ofrecer soluciones practicas sin perder presencia.
          </p>
        </div>

        <div className="package-grid">
          {canvaPackages.map((item) => (
            <article
              className={`package-card ${item.featured ? 'featured' : ''}`}
              key={item.name}
            >
              <p className="package-name">{item.name}</p>
              <h3>{item.price}</h3>
              <p className="package-description">{item.description}</p>
              <p className="package-note">{item.note}</p>
              <ul>
                {item.items.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#contacto">
                {item.featured ? 'Solicitar cotizacion' : 'Solicitar informacion'}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="packages-section" id="paquetes-web">
        <div className="section-heading narrow">
          <p className="eyebrow">Invitaciones web</p>
          <h2>Una forma mas elegante de presentar tu evento y elevar su valor percibido</h2>
          <p>
            Pensadas para quienes desean una experiencia mas completa, con mejor presencia visual,
            mayor organizacion y una imagen mas solida ante sus invitados.
          </p>
        </div>

        <div className="package-grid">
          {webPackages.map((item) => (
            <article
              className={`package-card ${item.featured ? 'featured' : ''}`}
              key={item.name}
            >
              <p className="package-name">{item.name}</p>
              <h3>{item.price}</h3>
              <p className="package-description">{item.description}</p>
              <p className="package-note">{item.note}</p>
              <ul>
                {item.items.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#contacto">
                {item.featured ? 'Solicitar cotizacion' : 'Solicitar informacion'}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="packages-section" id="paquetes-video">
        <div className="section-heading narrow">
          <p className="eyebrow">Video animado infantil</p>
          <h2>Invitaciones en video pensadas para sorprender, emocionar y hacer la fiesta aun mas especial</h2>
          <p>
            Esta linea es ideal para familias, fiestas infantiles y organizadores que desean
            ofrecer una invitacion distinta, con mas energia visual y un formato que se vuelve
            parte de la experiencia del evento.
          </p>
        </div>

        <div className="package-grid">
          {videoPackages.map((item) => (
            <article
              className={`package-card ${item.featured ? 'featured' : ''}`}
              key={item.name}
            >
              <p className="package-name">{item.name}</p>
              <h3>{item.price}</h3>
              <p className="package-description">{item.description}</p>
              <p className="package-note">{item.note}</p>
              <ul>
                {item.items.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              <a href="#contacto">
                {item.featured ? 'Solicitar cotizacion' : 'Solicitar informacion'}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="combo-section">
        <div className="combo-card">
          <div className="combo-copy">
            <p className="eyebrow">Propuesta destacada</p>
            <h2>{kidsCombo.name}</h2>
            <p>{kidsCombo.description}</p>
            <p className="combo-price">{kidsCombo.price}</p>
          </div>

          <ul className="combo-list">
            {kidsCombo.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="comparison-section">
        <div className="comparison-card">
          <div>
            <p className="eyebrow">Complementos</p>
            <h2>Servicios adicionales para personalizar aun mas cada propuesta</h2>
          </div>

          <div className="extras-grid">
            {extras.map((extra) => (
              <article key={extra}>
                <p>{extra}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contacto">
        <div>
          <p className="eyebrow">Cotizacion</p>
          <h2>Solicita una cotizacion y encuentra la propuesta ideal para tu evento o tu servicio</h2>
          <p>
            Si eres cliente final, te ayudamos a presentar tu evento con una imagen mas cuidada.
            Si trabajas organizando eventos sociales, puedes ofrecer a tus clientes una propuesta
            digital que eleva el valor de tu servicio y mejora su presentacion.
          </p>
        </div>
        <a className="primary-action" href="https://wa.me/5210000000000">
          Solicitar cotizacion
        </a>
      </section>
    </main>
  )
}

export default App

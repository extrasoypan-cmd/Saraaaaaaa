/**
 * =============================================================================
 * ARCHIVO DE CONFIGURACIÓN — CONTIGO
 * =============================================================================
 * Aquí puedes editar fácilmente todo el contenido de la experiencia:
 * - Nombres de la destinataria y del creador
 * - Frases y textos de cada sección
 * - Fotografías locales (colócalas dentro de /public/assets/aistudio/ o /public/)
 * - Carta romántica completa
 * - Pequeñas razones para quererla
 *
 * No existe ningún panel de administración visible para Sara.
 * Para guardar cambios, edita este archivo y vuelve a compilar/publicar.
 */

export type AnimationStyle = 'fade-rise' | 'polaroid-drift' | 'curtain-reveal' | 'soft-tilt' | 'cinema-scale';

export interface StoryPhoto {
  id: string;
  /** Ruta relativa local para que funcione también en GitHub Pages */
  src: string;
  alt: string;
  /** Ancho natural en píxeles (ayuda a preservar el encuadre sin recortar rostros) */
  width: number;
  /** Alto natural en píxeles */
  height: number;
  /** Rotación de visualización opcional (no modifica el archivo original) */
  rotationDeg?: 0 | 90 | -90 | 180;
  /** Número de capítulo o recuerdo */
  chapter: string;
  /** Título breve del recuerdo */
  title: string;
  /** Frase romántica que acompaña la fotografía */
  phrase: string;
  /** Nota pequeña de pie de foto (tipo Polaroid o archivo) */
  footnote: string;
  /** Animación única de entrada */
  animation: AnimationStyle;
  /** Estilo visual del marco */
  frame: 'monograph' | 'polaroid-left' | 'polaroid-right' | 'velvet' | 'collage';
}

export interface LoveReason {
  id: string;
  /** Título corto que se ve al abrir el corazón */
  title: string;
  /** Mensaje íntimo revelado al tocar la tarjeta */
  message: string;
}

export interface HistoriaConfig {
  identity: {
    projectTitle: string;
    subtitle: string;
    recipientName: string;
    creatorName: string;
    signatureLine: string;
  };
  intro: {
    leadText: string;
    ctaLabel: string;
    hintLabel: string;
  };
  navigation: {
    story: string;
    sanctuary: string;
    letter: string;
    reasons: string;
    finale: string;
  };
  storySection: {
    eyebrow: string;
    title: string;
    description: string;
    photos: StoryPhoto[];
  };
  sanctuarySection: {
    eyebrow: string;
    centralQuote: string;
    secondaryLine: string;
    interactionHint: string;
  };
  letterSection: {
    eyebrow: string;
    title: string;
    envelopeLabel: string;
    envelopeHint: string;
    sealInitials: string;
    greeting: string;
    /** Cada elemento es un párrafo que aparece progresivamente al abrir el sobre */
    paragraphs: string[];
    closing: string;
    signature: string;
    showAllLabel: string;
    replayLabel: string;
    closeEnvelopeLabel: string;
  };
  reasonsSection: {
    eyebrow: string;
    title: string;
    description: string;
    hintUnopened: string;
    hintOpened: string;
    completedMessage: string;
    reasons: LoveReason[];
  };
  finaleSection: {
    eyebrow: string;
    mainQuote: string;
    signature: string;
    replayButtonLabel: string;
    /** IDs de las fotografías de ambos que aparecen en la escena final */
    featuredPhotoIds: string[];
  };
}

export const historiaConfig: HistoriaConfig = {
  identity: {
    projectTitle: 'CONTIGO',
    subtitle: 'Una historia de dos',
    recipientName: 'Sara',
    creatorName: 'Isai',
    signatureLine: 'Con cariño, Isai',
  },

  intro: {
    leadText: 'Hay personas que llegan y, sin darte cuenta, se convierten en lo más bonito que te ha pasado.',
    ctaLabel: 'Descubre nuestra historia',
    hintLabel: 'De Isai para Sara',
  },

  navigation: {
    story: 'Historia',
    sanctuary: 'Nosotros',
    letter: 'Carta',
    reasons: 'Razones',
    finale: 'Final',
  },

  storySection: {
    eyebrow: 'Capítulo I',
    title: 'Nuestra historia',
    description: 'Cinco momentos contigo que guardo cerquita del corazón, porque mirarte siempre me hace sentir en casa.',
    photos: [
      {
        id: 'mirada-cercana',
        src: './assets/aistudio/IMG_20261226_135618_37fca291.jpg',
        alt: 'Sara sonriendo suavemente con la mano en su mejilla junto a Isai',
        width: 1080,
        height: 1356,
        rotationDeg: 0,
        chapter: 'Foto 01',
        title: 'Tu calma y tu sonrisa',
        phrase: 'Cuando me miras así, tan cerquita y con esa sonrisa, siento que por fin estoy exactamente donde quiero estar.',
        footnote: 'No sabes cuánto me gusta perderme un rato en esa mirada.',
        animation: 'fade-rise',
        frame: 'monograph',
      },
      {
        id: 'complicidad',
        src: './assets/aistudio/IMG_20261226_135636_f3235b87.jpg',
        alt: 'Sara cerca de Isai sonriendo a la cámara mientras él lleva un dedo a sus labios',
        width: 1080,
        height: 1334,
        rotationDeg: 0,
        chapter: 'Foto 02',
        title: 'Nuestro propio mundo',
        phrase: 'Me encanta cómo contigo sobran las palabras. Basta tenerte al lado para que cualquier noche se sienta especial.',
        footnote: 'Tú, yo y esa complicidad que no cambio por nada.',
        animation: 'polaroid-drift',
        frame: 'polaroid-right',
      },
      {
        id: 'risa-espontanea',
        src: './assets/aistudio/Screenshot_2026-12-26-14-01-38-65_96b26121e545231a3c569311a54cda96_fd533279.jpg',
        alt: 'Sara riendo con los ojos cerrados junto a Isai',
        width: 1079,
        height: 1106,
        rotationDeg: 90,
        chapter: 'Foto 03',
        title: 'Mi sonido favorito',
        phrase: 'Esa risa tuya con los ojos cerrados me desarma por completo. Es imposible verte así y no enamorarme un poquito más.',
        footnote: 'Qué suerte la mía de ser parte de lo que te hace sonreír.',
        animation: 'curtain-reveal',
        frame: 'polaroid-left',
      },
      {
        id: 'lado-jugueton',
        src: './assets/aistudio/Screenshot_2026-12-26-13-48-57-82_96b26121e545231a3c569311a54cda96_7d19b35e.jpg',
        alt: 'Momento divertido de Sara sacando la lengua con los ojos cerrados junto a Isai',
        width: 1080,
        height: 1357,
        rotationDeg: 0,
        chapter: 'Foto 04',
        title: 'Tan tú, tan mía',
        phrase: 'Me fascina que seas así de auténtica conmigo: tus bromas, tus gestos y esa forma tan linda de querer que no se parece a la de nadie.',
        footnote: 'Si supieras lo mucho que disfruto cada segundo así contigo.',
        animation: 'soft-tilt',
        frame: 'velvet',
      },
      {
        id: 'coleccion-momentos',
        src: './assets/aistudio/IMG_20261226_141320_210_baee3837.webp',
        alt: 'Collage con varios momentos y expresiones de Sara e Isai juntos',
        width: 1080,
        height: 1920,
        rotationDeg: 0,
        chapter: 'Foto 05',
        title: 'Cada versión de ti',
        phrase: 'Me tienes completamente enamorado de todas tus caras: la dulce, la traviesa, la seria y la que me mira con tanto cariño.',
        footnote: 'Cada foto tuya me recuerda por qué te elijo todos los días.',
        animation: 'cinema-scale',
        frame: 'collage',
      },
    ],
  },

  sanctuarySection: {
    eyebrow: 'Capítulo II · Un lugar para nosotros',
    centralQuote: 'De todos los lugares del mundo, mi favorito siempre será donde estés tú',
    secondaryLine: 'No importa el sitio ni la hora; si tengo tu mano cerca y tu risa conmigo, no le pido nada más a la vida.',
    interactionHint: 'Toca el cielo y enciende una estrella para los dos',
  },

  letterSection: {
    eyebrow: 'Capítulo III',
    title: 'Para ti, Sara',
    envelopeLabel: 'Para Sara',
    envelopeHint: 'Toca el sello para abrirla',
    sealInitials: 'S & I',
    greeting: 'Mi querida Sara,',
    /**
     * EDITA AQUÍ TU CARTA ROMÁNTICA:
     * Cada línea entre comillas es un párrafo independiente.
     */
    paragraphs: [
      'A veces me cuesta encontrar las palabras exactas cuando te tengo enfrente, porque me haces sentir tantas cosas bonitas al mismo tiempo que ninguna frase parece suficiente.',
      'Desde que estás en mi vida, los días pesan menos y las noches se sienten más cálidas. Me encanta la paz que me das cuando estás cerca, cómo me haces reír sin proponértelo y lo bonito que se siente compartir hasta los silencios contigo.',
      'Admiro mucho quién eres: tu ternura, tu fuerza, tu forma tan sincera de sentir y esa manera tuya de volver especial cualquier instante sencillo. Eres de esas personas que uno le agradece a la vida haber encontrado.',
      'Quise hacerte este pequeño rincón solo para nosotros, con estas fotos que tanto quiero, para que cuando lo abras recuerdes lo amada que eres y lo feliz que me hace caminar a tu lado.',
      'Gracias por elegirme, por tu cariño, por abrazarme tan bonito y por ser mi persona favorita. Te quiero muchísimo, Sara, hoy y cada día que venga.',
    ],
    closing: 'Con todo mi cariño,',
    signature: 'Isai',
    showAllLabel: 'Leer completa',
    replayLabel: 'Volver a leer',
    closeEnvelopeLabel: 'Guardar en el sobre',
  },

  reasonsSection: {
    eyebrow: 'Capítulo IV',
    title: 'Pequeñas razones',
    description: 'Toca cada corazón y descubre algunas de las razones por las que te quiero tanto.',
    hintUnopened: 'Toca para abrir',
    hintOpened: 'Abierta',
    completedMessage: 'Ya abriste todas… aunque la verdad me faltarían mil corazones más para explicarte cuánto te quiero.',
    /**
     * EDITA AQUÍ TUS RAZONES:
     * Puedes agregar, quitar o cambiar cualquier tarjeta libremente.
     */
    reasons: [
      {
        id: 'razon-1',
        title: 'Tu sonrisa',
        message: 'Porque cada vez que sonríes así me iluminas el día y me haces olvidar cualquier preocupación.',
      },
      {
        id: 'razon-2',
        title: 'Lo auténtica que eres',
        message: 'Porque contigo todo es real, sin poses ni distancias; te quiero justo como eres.',
      },
      {
        id: 'razon-3',
        title: 'La paz que me das',
        message: 'Porque basta escucharte o tenerte cerca para sentir que todo va a estar bien.',
      },
      {
        id: 'razon-4',
        title: 'Tu alegría',
        message: 'Porque tienes una forma preciosa de convertir cualquier rato sencillo en un recuerdo bonito.',
      },
      {
        id: 'razon-5',
        title: 'Tu mirada',
        message: 'Porque en tus ojos encuentro cariño, chispa y una calidez que me enamora cada vez más.',
      },
      {
        id: 'razon-6',
        title: 'Tus pequeños gestos',
        message: 'Porque cada detalle tuyo, hasta el más chiquito, me hace sentir el más afortunado.',
      },
      {
        id: 'razon-7',
        title: 'Tu corazón',
        message: 'Porque eres dulce, sincera y fuerte a la vez, y esa combinación me encanta.',
      },
      {
        id: 'razon-8',
        title: 'Simplemente tú',
        message: 'Porque te quiero por todo lo que eres, por lo que siento contigo y por la suerte de tenerte en mi vida.',
      },
    ],
  },

  finaleSection: {
    eyebrow: 'Final',
    mainQuote: 'No sé qué nos tenga preparado el futuro, pero hay algo que sí sé: volvería a elegirte',
    signature: 'Con mucho amor, Isai',
    replayButtonLabel: 'Volver a vivir nuestra historia',
    featuredPhotoIds: ['mirada-cercana', 'complicidad', 'lado-jugueton'],
  },
};

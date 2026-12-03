import { paths } from "@/data/navigation";

type Item = { title: string; description: string; href?: string; image?: string; imageAlt?: string };

type CommonPage = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageFirst?: boolean;
  solutions: { eyebrow: string; title: string; intro: string; items: Item[] };
  customization: { eyebrow: string; title: string; intro: string; image?: string; imageAlt?: string; points: Item[] };
};

export type DigitalPrintingHubPage = Omit<CommonPage, "customization"> & {
  customization: CommonPage["customization"] & { image: string; imageAlt: string };
  installation: { eyebrow: string; title: string; intro: string };
};

export type DigitalPrintingDetailPage = CommonPage & {
  applications: { eyebrow: string; title: string; intro: string; items: Item[] };
  installation: { eyebrow: string; title: string; intro: string; points: Item[] };
  cta: { title: string; text: string };
};

export const digitalPrintingPages = {
  main: {
    title: "Impresión digital de gran formato para empresas | GrupoClavD",
    description: "Impresión de gran formato para empresas desde Elche. Producimos lonas, vinilos, paneles y gráfica para stands, con instalación según el proyecto.",
    eyebrow: "Impresión digital",
    h1: "Impresión en gran formato para empresas",
    intro: "Imprimimos gráfica de gran formato para comercios, stands, campañas y fachadas. Producimos desde Elche para empresas de Alicante y para proyectos en toda España. Podemos coordinar la instalación según el soporte, el acceso y las fechas del proyecto.",
    image: "/ImagenesWebClav/Fotos%20Que%20si/grafica-decorativa-oficina-interior.jpg",
    imageAlt: "Gráfica de marca aplicada a una pared de oficina",
    solutions: {
      eyebrow: "Qué podemos producir",
      title: "Lonas, paneles, textiles y vinilos impresos",
      intro: "Elige el soporte según el lugar de instalación. Una lona puede cubrir una estructura exterior. Un panel rígido conserva su forma en un expositor. Para un cristal o pared, valoramos un vinilo compatible con esa superficie.",
      items: [
        { title: "Lonas y gráfica para vallas", description: "Gráfica de gran formato para soportes exteriores, fachadas y campañas publicitarias.", href: paths.digitalPrintingBanners, image: "/ImagenesWebClav/Fotos%20Que%20si/valla-publicitaria-cepsa-exterior.jpg", imageAlt: "Lona publicitaria de Cepsa en un soporte exterior" },
        { title: "Soportes rígidos y displays", description: "Cartelería, paneles gráficos y expositores para puntos de venta y espacios corporativos.", href: paths.digitalPrintingRigidSupports, image: "/ImagenesWebClav/Fotos%20Que%20si/expositor-biomecanics-punto-venta.jpg", imageAlt: "Expositor gráfico de Biomecanics en un punto de venta" },
        { title: "Textiles y banderas", description: "Gráfica textil y banderas para comunicación visual en eventos, promociones y espacios comerciales.", href: paths.digitalPrintingTextiles, image: "/ImagenesWebClav/Logos-Cosa-Varias/banderas-textil-exterior.jpg", imageAlt: "Tres banderas verticales con gráfica de marcas en exterior" },
        { title: "Vinilos", description: "Gráfica aplicada a cristales, escaparates e interiores. Consulta la página específica de vinilos en Rotulación.", href: paths.vinyls, image: "/ImagenesWebClav/Fotos%20Nuevas/vinilo-cristales-oficina.jpeg", imageAlt: "Gráfica de vinilo aplicada sobre cristales de una oficina" },
      ],
    },
    customization: {
      eyebrow: "Cada proyecto es distinto",
      title: "Qué necesitamos para presupuestar la impresión",
      intro: "Cuéntanos qué vas a instalar y cuándo debe estar listo. Si aún no tienes el diseño final, comparte una foto del espacio y las medidas aproximadas por WhatsApp o correo para valorar las opciones.",
      image: "/images/work/instalacion-grafica-goldwell.jpg",
      imageAlt: "Profesional instalando una gráfica de gran formato en una pared interior",
      points: [
        { title: "Medidas y cantidad", description: "Indica el ancho, el alto y el número de piezas. Si las medidas varían por sede, comparte las de cada ubicación." },
        { title: "Superficie y uso", description: "Dinos si se trata de cristal, pared, panel o estructura exterior y cuánto tiempo debe permanecer la gráfica." },
        { title: "Archivo disponible", description: "Si ya tienes un arte final, dinos su formato y escala. Si partes de un logotipo o boceto, compártelo para revisar la preparación." },
        { title: "Lugar y fechas", description: "Indica la localidad, la fecha de entrega o apertura y si hay horarios de acceso, trabajo en altura o retirada al acabar la campaña." },
      ],
    },
    installation: {
      eyebrow: "Del archivo al espacio",
      title: "Producción e instalación coordinadas",
      intro: "Podemos producir la gráfica para tu equipo o encargarnos también de la colocación. En el stand de Bistrea hicimos el diseño, la impresión y el montaje. Para la campaña exterior de EITB imprimimos e instalamos la gráfica a partir del diseño del cliente.",
    },
  },
  banners: {
    title: "Lonas y gráfica para vallas publicitarias | GrupoClavD",
    description: "Impresión de lonas y gráfica para vallas publicitarias, fachadas y campañas. Cuéntanos las medidas y la ubicación para valorar producción y colocación.",
    eyebrow: "Impresión digital · Lonas",
    h1: "Lonas y gráfica para vallas publicitarias",
    intro: "Producimos lonas y gráfica para vallas publicitarias, fachadas y campañas exteriores. Adaptamos el diseño a las medidas del soporte y a la distancia desde la que debe leerse, y coordinamos la colocación cuando forma parte del encargo.",
    image: "/ImagenesWebClav/Fotos%20Que%20si/valla-publicitaria-cepsa-exterior.jpg",
    imageAlt: "Lona publicitaria de Cepsa situada en un soporte exterior",
    solutions: {
      eyebrow: "Soluciones de gran formato",
      title: "Lonas para vallas, fachadas y campañas exteriores",
      intro: "No se trata solo de ampliar una imagen: cada ubicación pide una composición y un mensaje legibles.",
      items: [
        { title: "Gráfica para vallas publicitarias", description: "Impresión de la campaña para un soporte exterior, ajustada a sus medidas y a la lectura desde las zonas de paso." },
        { title: "Fachadas comerciales", description: "Gráfica que aprovecha superficies visibles para identificar o promocionar un negocio." },
        { title: "Acciones temporales", description: "Piezas para promociones y comunicaciones con una duración definida." },
      ],
    },
    customization: {
      eyebrow: "Diseño y producción",
      title: "Una lona pensada para su ubicación",
      intro: "El tamaño, la distancia de lectura y el entorno determinan cómo debe organizarse la información visual.",
      points: [
        { title: "Formato", description: "La composición se ajusta al área disponible sin perder claridad." },
        { title: "Mensaje", description: "Priorizamos lo esencial para que la campaña pueda entenderse de un vistazo." },
        { title: "Identidad", description: "Adaptamos el diseño a los recursos gráficos de la marca." },
        { title: "Contexto", description: "Tenemos en cuenta la fachada o el espacio donde se mostrará." },
      ],
    },
    applications: {
      eyebrow: "Aplicaciones",
      title: "Visibilidad para campañas y espacios comerciales",
      intro: "Las lonas tienen sentido cuando una marca necesita ocupar una superficie amplia con un mensaje directo.",
      items: [
        { title: "Publicidad exterior", description: "Para reforzar una campaña en zonas de paso." },
        { title: "Fachadas", description: "Para comunicar identidad, aperturas o acciones puntuales." },
        { title: "Promociones", description: "Para dar protagonismo visual a una oferta o lanzamiento." },
      ],
    },
    installation: {
      eyebrow: "Instalación",
      title: "La gráfica debe funcionar también una vez colocada",
      intro: "Cuando la lona requiere instalación, coordinamos su posición con el espacio previsto para que el mensaje quede visible y bien integrado.",
      points: [
        { title: "Ubicación", description: "Revisamos dónde se verá y desde qué puntos se leerá." },
        { title: "Composición", description: "Preparamos la gráfica para el formato final antes de producirla." },
        { title: "Colocación", description: "Organizamos la instalación cuando forma parte del proyecto." },
      ],
    },
    cta: { title: "¿Necesitas una lona o la gráfica de una valla?", text: "Envíanos las medidas y fotos del soporte, su ubicación y el diseño disponible. Indica si necesitas colocación para valorar el alcance del trabajo." },
  },
  rigid: {
    title: "Soportes rígidos y displays publicitarios | GrupoClavD",
    description: "Impresión en soportes rígidos, displays publicitarios y expositores para puntos de venta. Comparte medidas, cantidad y diseño para solicitar presupuesto.",
    eyebrow: "Impresión digital · Soportes rígidos",
    h1: "Impresión en soportes rígidos y displays publicitarios",
    intro: "Producimos cartelería, paneles gráficos, displays publicitarios y expositores para espacios comerciales y corporativos. Definimos cada pieza según lo que debe comunicar, el producto que acompaña y el espacio disponible en el punto de venta.",
    image: "/images/work/soporte-rigido-tag-heuer.jpg",
    imageAlt: "Panel gráfico rígido de TAG Heuer integrado en un espacio comercial",
    imageFirst: true,
    solutions: {
      eyebrow: "Piezas para cada función",
      title: "Cartelería, paneles y expositores para el punto de venta",
      intro: "Una pieza puede informar, señalar o convertirse en el foco de una zona de venta. Su función determina la propuesta.",
      items: [
        { title: "Cartelería", description: "Mensajes visuales para identificar espacios, productos o promociones." },
        { title: "Señalización gráfica", description: "Piezas que ayudan a reconocer áreas y facilitar la lectura del entorno." },
        { title: "Displays publicitarios y expositores", description: "Elementos gráficos que dan presencia a productos o campañas en el punto de venta." },
      ],
    },
    customization: {
      eyebrow: "Producción a medida",
      title: "Diseñados para ocupar un lugar concreto",
      intro: "Trabajamos la proporción, el contenido y la presentación de cada pieza en relación con el entorno donde irá situada.",
      points: [
        { title: "Escala", description: "El formato se ajusta a la distancia de lectura y al espacio disponible." },
        { title: "Contenido", description: "Organizamos mensajes e imágenes según la función de la pieza." },
        { title: "Identidad de marca", description: "Mantenemos coherencia con el resto de la comunicación visual." },
        { title: "Integración", description: "Valoramos cómo convivirá con producto, mobiliario y señalización existente." },
      ],
    },
    applications: {
      eyebrow: "Aplicaciones",
      title: "De la cartelería al punto de venta",
      intro: "Los soportes rígidos pueden formar parte de una campaña concreta o de la gráfica habitual de un espacio.",
      items: [
        { title: "Comercios", description: "Comunicación de categorías, promociones y zonas de producto." },
        { title: "Espacios corporativos", description: "Gráfica informativa o de identidad integrada en el entorno." },
        { title: "Eventos", description: "Piezas de apoyo visual para zonas de exposición o atención." },
      ],
    },
    installation: {
      eyebrow: "Colocación",
      title: "Cada pieza, en el lugar donde aporta valor",
      intro: "La posición de un cartel o expositor condiciona su lectura. Si el proyecto incluye montaje, coordinamos la ubicación de las piezas con el espacio disponible.",
      points: [
        { title: "Lectura", description: "Definimos qué información debe destacar y desde dónde se verá." },
        { title: "Ubicación", description: "Situamos cada elemento en relación con su uso y recorrido visual." },
        { title: "Montaje", description: "Coordinamos la colocación cuando se incluye en el encargo." },
      ],
    },
    cta: { title: "¿Necesitas cartelería, displays o expositores?", text: "Cuéntanos qué piezas necesitas y en qué espacio van a utilizarse. Prepararemos una propuesta ajustada a su función." },
  },
  textiles: {
    title: "Textiles y banderas para empresas | GrupoClavD",
    description: "Gráfica textil y banderas para empresas, eventos, promociones y espacios comerciales. Soluciones visuales adaptadas a cada contexto.",
    eyebrow: "Impresión digital · Textiles",
    h1: "Textiles y banderas para empresas",
    intro: "Producimos banderas y gráfica textil para dar visibilidad a marcas en eventos, promociones y espacios comerciales. El diseño se adapta al lugar donde se mostrará y al mensaje que debe comunicar.",
    image: "/ImagenesWebClav/Logos-Cosa-Varias/banderas-textil-exterior.jpg",
    imageAlt: "Tres banderas verticales con gráfica de marcas en exterior",
    solutions: {
      eyebrow: "Soluciones textiles",
      title: "Gráfica que acompaña a tu marca",
      intro: "Las aplicaciones textiles ayudan a crear presencia visual en espacios donde la comunicación cambia o se desplaza.",
      items: [
        { title: "Banderas corporativas", description: "Identifican una marca y aportan visibilidad en accesos y zonas abiertas." },
        { title: "Gráfica para eventos", description: "Elementos textiles que acompañan la identidad visual en presentaciones y acciones promocionales." },
        { title: "Gráfica para espacios interiores", description: "Piezas visuales que pueden integrarse en entornos comerciales o expositivos." },
      ],
    },
    customization: {
      eyebrow: "Diseño y producción",
      title: "Una imagen coherente en cada formato",
      intro: "Trabajamos la composición gráfica para que el mensaje conserve su identidad al pasar de una pieza a otra.",
      points: [
        { title: "Formato", description: "Ajustamos el diseño a las proporciones de la pieza." },
        { title: "Marca", description: "Mantenemos legibles los elementos que permiten reconocerla." },
        { title: "Entorno", description: "Consideramos el fondo y la distancia desde los que se verá." },
        { title: "Conjunto", description: "Coordinamos las piezas cuando comparten un mismo espacio o campaña." },
      ],
    },
    applications: {
      eyebrow: "Aplicaciones",
      title: "Presencia visual en movimiento y en espacio",
      intro: "La gráfica textil puede acompañar tanto la señalización de una marca como la ambientación de una acción comercial.",
      items: [
        { title: "Accesos y exteriores", description: "Banderas visibles para identificar un lugar o una marca." },
        { title: "Eventos", description: "Gráfica que refuerza la identidad de una presentación o encuentro." },
        { title: "Promociones comerciales", description: "Piezas visuales que acompañan campañas en espacios de venta." },
      ],
    },
    installation: {
      eyebrow: "Colocación",
      title: "Pensadas para verse bien en su contexto",
      intro: "Antes de situar una bandera o elemento gráfico, importa conocer su emplazamiento y el recorrido del público. Podemos coordinar su colocación si forma parte del proyecto.",
      points: [
        { title: "Visibilidad", description: "Valoramos desde dónde se reconocerá el mensaje." },
        { title: "Composición", description: "Adecuamos el contenido al formato y a su orientación." },
        { title: "Colocación", description: "Integramos las piezas en el espacio cuando el encargo lo requiere." },
      ],
    },
    cta: { title: "¿Necesitas banderas o gráfica textil para tu empresa?", text: "Cuéntanos dónde quieres utilizarlas y qué debe comunicar tu marca. Te ayudaremos a dar forma a las piezas." },
  },
} satisfies {
  main: DigitalPrintingHubPage;
  banners: DigitalPrintingDetailPage;
  rigid: DigitalPrintingDetailPage;
  textiles: DigitalPrintingDetailPage;
};

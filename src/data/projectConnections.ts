import { paths } from "@/data/navigation";
import { allProjects, type Project } from "@/data/projects";

// Relaciones editoriales por aplicación; no atribuyen materiales no confirmados.
const connections: Record<string, { slugs: string[]; heading?: string; intro?: string }> = {
  [paths.services]: { slugs: ["senaletica-aeropuerto-alicante", "stand-bistrea-ifa", "rotulacion-furgoneta"] },
  [paths.signage]: { slugs: ["rotulo-somium", "letras-mimma-gallery", "fachada-labus-bar"] },
  [paths.digitalPrinting]: {
    slugs: ["stand-bistrea-ifa", "grafica-fachada-eitb", "stand-mila-ifa"],
    heading: "Proyectos de impresión en gran formato",
    intro: "Compara la gráfica de los stands de Bistrea y Mila con la campaña exterior de EITB. Cada ficha explica qué aportó el cliente y qué imprimió e instaló GrupoClavD.",
  },
  [paths.installation]: { slugs: ["rotulo-cashber-altura", "senaletica-aeropuerto-alicante", "letras-alcampo-fachada"] },
  [paths.dimensionalLetters]: { slugs: ["letras-mimma-gallery", "letras-alcampo-fachada", "rotulacion-interior-pccomponentes"] },
  [paths.illuminatedSigns]: { slugs: ["rotulo-somium", "fachada-labus-bar", "rotulacion-fachada-zona-atencion"] },
  [paths.vehicles]: { slugs: ["rotulacion-furgoneta"] },
  [paths.wayfinding]: { slugs: ["senaletica-aeropuerto-alicante", "rotulacion-interior-pccomponentes", "rotulacion-fachada-zona-atencion"] },
  [paths.vinyls]: {
    slugs: ["vinilo-arenado-cristales-elche", "vinilo-privacidad-orenes"],
    heading: "Vinilos instalados en cristales",
    intro: "Mira cómo se aplicó vinilo arenado en mamparas y cómo se integró la marca de Orenes en una franja translúcida para sus accesos.",
  },
  [paths.shopWindows]: {
    slugs: ["grafica-escaparates-farmacia"],
    heading: "Campañas gráficas en un escaparate de farmacia",
    intro: "El proyecto muestra la colocación de dos campañas sobre cristal, con vistas del proceso y de la gráfica instalada.",
  },
  [paths.digitalPrintingBanners]: {
    slugs: ["grafica-fachada-eitb"],
    heading: "Una referencia de gráfica exterior",
    intro: "La campaña de EITB muestra una aplicación de impresión de gráfica exterior y su montaje en altura. Explora el trabajo de colocación y las creatividades instaladas en la fachada.",
  },
  [paths.digitalPrintingRigidSupports]: {
    slugs: ["expositor-roomba-tienda", "espacio-tag-heuer"],
    heading: "Expositores y paneles para punto de venta",
    intro: "El expositor de Roomba presenta el producto en tienda. Los paneles y la gráfica de TAG Heuer integran la marca con las zonas de exposición.",
  },
  [paths.digitalPrintingTextiles]: {
    slugs: ["stand-mila-ifa", "stand-bistrea-ifa"],
    heading: "Otros trabajos de gráfica para eventos",
    intro: "Mila y Bistrea son referencias de impresión y montaje para espacios feriales. Conoce cómo se traslada la identidad de cada marca a las paredes del stand y cómo se organiza la colocación de su gráfica.",
  },
  [paths.corporateIdentity]: { slugs: ["rotulo-somium", "grafica-goldwell-mia", "espacio-tag-heuer"] },
  [paths.franchises]: {
    slugs: ["stand-mila-ifa", "stand-bistrea-ifa", "grafica-fachada-eitb"],
    heading: "Referencias de producción e instalación",
    intro: "Del diseño aportado por el cliente al desarrollo de gráfica a partir de sus logotipos: estos encargos muestran diferentes formas de coordinar la imagen de marca, la impresión y el montaje.",
  },
  [paths.about]: { slugs: ["stand-mila-ifa", "stand-bistrea-ifa", "senaletica-aeropuerto-alicante"] },
};

export function relatedProjectsFor(pathname: string) {
  const path = `${pathname.replace(/\/$/, "")}/`;
  const connection = connections[path];
  if (!connection) return undefined;
  return {
    heading: connection.heading ?? "Proyectos relacionados",
    intro: connection.intro ?? "Conoce trabajos reales y consulta cada ficha para ver la aplicación, las imágenes y el alcance del proyecto.",
    projects: connection.slugs.map((slug) => allProjects.find((project) => project.slug === slug)).filter((project): project is Project => Boolean(project)),
  };
}

import { paths } from "@/data/navigation";

const serviceLabels: Record<string, string> = {
  rotulacion: "Rotulación para empresas",
  "impresion-digital": "Impresión digital de gran formato",
  "lonas-publicitarias": "Lonas publicitarias",
  "soportes-rigidos": "Soportes rígidos y displays",
  "textiles-banderas": "Textiles y banderas",
  "instalacion-montaje": "Instalación y montaje",
  "letras-corporeas": "Letras corpóreas",
  "rotulos-luminosos-fachadas": "Rótulos luminosos y fachadas",
  vehiculos: "Rotulación de vehículos",
  vinilos: "Vinilos para empresas",
  senaletica: "Señalética para empresas",
  escaparates: "Rotulación de escaparates",
};

export function serviceInquiryLabel(serviceId: string | null | undefined) {
  return serviceId && Object.hasOwn(serviceLabels, serviceId) ? serviceLabels[serviceId] : undefined;
}

export function serviceInquiryForPath(pathname: string) {
  if (!pathname.startsWith(paths.services)) return;
  const serviceId = pathname.split("/").filter(Boolean).at(-1);
  const label = serviceInquiryLabel(serviceId);
  if (!label) return;

  return {
    label,
    href: `${paths.contact}?servicio=${serviceId}#contact-form`,
    estimate: serviceId === "vinilos" || serviceId === "lonas-publicitarias",
  };
}

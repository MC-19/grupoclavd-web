import { paths } from "./navigation";

export const personalizedBrand = {
  name: "MCREA",
  tagline: "Hazlo tuyo.",
  descriptor: "Productos personalizados, regalos y mucho más.",
  endorsement: { label: "by GrupoClavD", href: paths.home },
  colors: { cream: "#FFFAF1", green: "#264F3B", blue: "#159DDD" },
  visuals: {
    logo: { src: "/images/mcrea/logo.svg", width: 433, height: 180 },
    hero: null as { src: string; width: number; height: number; alt: string } | null,
  },
};

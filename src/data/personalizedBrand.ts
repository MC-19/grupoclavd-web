import { paths } from "./navigation";

export const personalizedBrand = {
  name: "MCREA",
  href: paths.personalized,
  tagline: "Hazlo tuyo.",
  descriptor: "Productos personalizados, regalos y mucho más.",
  endorsement: { name: "GrupoClavD", label: "by GrupoClavD", href: paths.home },
  colors: { cream: "#FFFAF1", green: "#264F3B", blue: "#159DDD" },
  visuals: {
    logo: {
      src: "/images/mcrea/logo-transparent.svg",
      width: 420,
      height: 164,
      variants: {
        cream: "/images/mcrea/logo.svg",
        dark: "/images/mcrea/logo-dark.svg",
        black: "/images/mcrea/logo-black.svg",
        white: "/images/mcrea/logo-white.svg",
      },
    },
    avatar: { light: "/images/mcrea/avatar.svg", dark: "/images/mcrea/avatar-dark.svg" },
    hero: null as { src: string; width: number; height: number; alt: string } | null,
  },
};

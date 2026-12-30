import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Softvarse Solutions",
    short_name: "Softvarse",
    description:
      "Custom Software & Web Development Company in Indore. Expert SaaS, CRM, ERP, AI automation, and e-commerce development services.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0052cc",
    icons: [
      {
        src: "/images/logo-icon.png",
        sizes: "500x500",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}

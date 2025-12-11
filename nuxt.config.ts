import type { NuxtPage } from "@nuxt/schema";
import { fileURLToPath } from "node:url";
import { appRoutes } from "./client/app/config/pages";

const alias = {
  "@": fileURLToPath(new URL("./client", import.meta.url)),
  "~": fileURLToPath(new URL("./client", import.meta.url)),
  "@app": fileURLToPath(new URL("./client/app", import.meta.url)),
  "@api": fileURLToPath(new URL("./client/app/api", import.meta.url)),
  "@adapters": fileURLToPath(
    new URL("./client/app/api/adapters", import.meta.url)
  ),
  "@controllers": fileURLToPath(
    new URL("./client/app/api/controllers", import.meta.url)
  ),
  "@dto": fileURLToPath(new URL("./client/app/api/dto", import.meta.url)),
  "@composables": fileURLToPath(
    new URL("./client/app/composables", import.meta.url)
  ),
  "@config": fileURLToPath(new URL("./client/app/config", import.meta.url)),
  "@middleware": fileURLToPath(
    new URL("./client/app/middleware", import.meta.url)
  ),
  "@plugins": fileURLToPath(new URL("./client/app/plugins", import.meta.url)),
  "@stores": fileURLToPath(new URL("./client/app/stores", import.meta.url)),
  "@styles": fileURLToPath(new URL("./client/assets/css", import.meta.url)),
  "@utils": fileURLToPath(new URL("./client/app/utils", import.meta.url)),
  "@app-types": fileURLToPath(new URL("./client/app/types", import.meta.url)),
  "@assets": fileURLToPath(new URL("./client/assets", import.meta.url)),
  "@components": fileURLToPath(new URL("./client/components", import.meta.url)),
  "@atoms": fileURLToPath(
    new URL("./client/components/atoms", import.meta.url)
  ),
  "@molecules": fileURLToPath(
    new URL("./client/components/molecules", import.meta.url)
  ),
  "@organisms": fileURLToPath(
    new URL("./client/components/organisms", import.meta.url)
  ),
  "@ui": fileURLToPath(new URL("./client/components/ui", import.meta.url)),
  "@pages": fileURLToPath(new URL("./client/pages", import.meta.url)),
  "@layouts": fileURLToPath(new URL("./client/layouts", import.meta.url)),
};

export default defineNuxtConfig({
  ssr: true,

  experimental: {
    asyncContext: true,
    viewTransition: true,
  },

  hooks: {
    "pages:extend"(routes: NuxtPage[]) {
      routes.splice(0, routes.length);
      routes.push(...appRoutes);
    },
  },

  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ["/sitemap.xml", "/"],
    },
  },

  runtimeConfig: {
    public: {},
  },

  css: ["@styles/main.scss"],

  image: {
    dir: "assets/images",
  },

  pinia: {
    storesDirs: ["@stores/**"],
  },

  shadcn: {
    prefix: "ui",
    componentDir: "@/components/ui",
  },

  tailwindcss: {
    cssPath: ["@styles/tailwind.css"],
  },

  modules: [
    "shadcn-nuxt",
    "@nuxtjs/tailwindcss",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@pinia/nuxt",
    "@nuxtjs/sitemap",
    "@nuxt/eslint",
    "nuxt-auth-utils",
    "@vueuse/nuxt",
  ],

  srcDir: "client",

  alias: alias,

  imports: {
    dirs: ["@composables", "@utils", "@adapters", "@stores"],
  },

  components: {
    dirs: [
      {
        path: "~/components/atoms",
        prefix: "a",
        pathPrefix: false,
        extensions: ["vue"],
        pattern: "**/*.vue",
      },
      {
        path: "~/components/molecules",
        pathPrefix: false,
        prefix: "m",
        extensions: ["vue"],
        pattern: "**/*.vue",
      },
      {
        path: "~/components/organisms",
        pathPrefix: false,
        prefix: "o",
        extensions: ["vue"],
        pattern: "**/*.vue",
      },
    ],
  },

  compatibilityDate: "2025-07-15",
  devtools: {
    enabled: true,

    timeline: {
      enabled: true,
    },
  },
});

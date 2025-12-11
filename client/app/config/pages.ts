import type { NuxtPage } from "@nuxt/schema";

export const appRoutes = [
  {
    name: "home",
    path: "/",
    file: "~/pages/home/Home.vue",
  },
] as const;

export type RouteName = (typeof appRoutes)[number]["name"];

export interface Route extends NuxtPage {
  name: RouteName;
}

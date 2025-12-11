import { appRoutes } from "@config/pages";
import type { Route, RouteName } from "@app-types/routeTypes";

interface NameWithProps {
  name: RouteName;
}

type RouteWithProps<T> = Route & T;

class UsePage {
  public getPage(name: RouteName): ComputedRef<Route | false> {
    const route = appRoutes.find((route) => route.name === name);
    if (!route) return computed(() => false);

    return computed(() => route);
  }

  public getPages(): ComputedRef<readonly Route[]>;
  public getPages(names: RouteName[]): ComputedRef<Route[]>;
  public getPages<T extends NameWithProps>(
    names: T[]
  ): ComputedRef<RouteWithProps<T>[]>;
  public getPages<T extends NameWithProps>(
    names?: RouteName[] | T[]
  ): ComputedRef<readonly Route[] | Route[] | RouteWithProps<T>[]> {
    if (!names) return computed(() => appRoutes);

    const routes: (Route | RouteWithProps<T>)[] = [];
    names.forEach((name: string | T) => {
      const route = appRoutes.find(
        (route) => route.name === (typeof name === "string" ? name : name.name)
      );
      if (route && typeof name === "string") {
        routes.push(route);
      } else if (route && typeof name === "object") {
        routes.push({
          ...route,
          ...name,
        });
      }
    });

    return computed(() => routes);
  }
}

export const usePage = new UsePage();
export type { NameWithProps, RouteWithProps };

import type { UseFetchOptions } from "nuxt/app";

class UseApi {
  public fetch<T>(url: string | (() => string), options?: UseFetchOptions<T>) {
    return useFetch(url, {
      ...options,
      $fetch: useNuxtApp().$api as typeof $fetch,
    });
  }
}

export const useApi = new UseApi();

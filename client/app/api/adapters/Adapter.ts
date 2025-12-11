class Adapter {
  public create() {
    const { session } = useUserSession();
    const { API: URL } = useRuntimeConfig().public;

    const api = $fetch.create({
      baseURL: URL as string,
      onRequest({ request, options, error }) {
        if (session.value?.token) {
          options.headers.set(
            "Authorization",
            `Bearer ${session.value?.token}`
          );
        }
      },
      async onResponseError({ response }) {
        if (response.status === 401) {
        }
      },
    });

    return api;
  }
}

export const adapter = new Adapter();

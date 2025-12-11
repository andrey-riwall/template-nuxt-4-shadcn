export default defineNuxtPlugin(() => {
  return {
    provide: {
      api: adapter.create(),
    },
  };
});

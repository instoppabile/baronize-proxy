export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const target = new URL(request.url);

    target.hostname = "www.baronize.workers.dev";

    const proxyRequest = new Request(target, request);

    const response = await env.BACKEND.fetch(
      proxyRequest,
      { redirect: "manual" }
    );

    const result = new Response(response.body, response);

    const location = result.headers.get("Location");

    if (location) {
      const redirect = new URL(location, target);

      if (redirect.origin === target.origin) {
        result.headers.set(
          "Location",
          url.origin + redirect.pathname +
          redirect.search + redirect.hash
        );
      }
    }

    return result;
  }
};

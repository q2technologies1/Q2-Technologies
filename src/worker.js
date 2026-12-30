import { onRequestPost } from "../functions/api/contact.js";
import { onRequestPost as onCareerRequestPost } from "../functions/api/careers.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed." }), {
          status: 405,
          headers: {
            Allow: "POST",
            "Content-Type": "application/json; charset=utf-8",
          },
        });
      }

      return onRequestPost({ request, env });
    }

    if (url.pathname === "/api/careers") {
      if (request.method !== "POST") {
        return new Response(JSON.stringify({ error: "Method not allowed." }), {
          status: 405,
          headers: {
            Allow: "POST",
            "Content-Type": "application/json; charset=utf-8",
          },
        });
      }

      return onCareerRequestPost({ request, env });
    }

    return env.ASSETS.fetch(request);
  },
};

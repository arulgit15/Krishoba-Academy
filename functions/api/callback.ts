interface Env {
  GITHUB_CLIENT_ID?: string;
  GITHUB_CLIENT_SECRET?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

function getCookieValue(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) {
      return rest.join("=");
    }
  }
  return null;
}

function renderOAuthCallbackHtml(status: "success" | "error", payload: string): string {
  const safePayload = JSON.stringify(payload);
  return `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8" /><title>Completing Authentication</title></head>
  <body>
    <script>
      (function () {
        function receiveMessage(e) {
          window.opener.postMessage(
            "authorization:github:${status}:" + ${safePayload},
            e.origin
          );
          window.removeEventListener("message", receiveMessage, false);
        }
        window.addEventListener("message", receiveMessage, false);
        window.opener.postMessage("authorizing:github", "*");
      })();
    </script>
  </body>
</html>`;
}

/**
 * Cloudflare Pages Function: verifies CSRF state and exchanges GitHub OAuth code
 * for an access token without exposing GITHUB_CLIENT_SECRET to the browser.
 */
export async function onRequestGet(context: PagesContext): Promise<Response> {
  const { GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET } = context.env;
  if (!GITHUB_CLIENT_ID || !GITHUB_CLIENT_SECRET) {
    return new Response("Missing GitHub OAuth environment variables.", {
      status: 500,
    });
  }

  const url = new URL(context.request.url);
  const code = url.searchParams.get("code");
  const returnedState = url.searchParams.get("state");
  const expectedState = getCookieValue(
    context.request.headers.get("Cookie"),
    "cms_oauth_state"
  );

  if (!code || !returnedState || !expectedState || returnedState !== expectedState) {
    return new Response(
      renderOAuthCallbackHtml("error", JSON.stringify({ error: "Invalid OAuth state" })),
      {
        status: 400,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      }
    );
  }

  const tokenResponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "User-Agent": "Krishoba-Academy-CMS",
    },
    body: JSON.stringify({
      client_id: GITHUB_CLIENT_ID,
      client_secret: GITHUB_CLIENT_SECRET,
      code,
    }),
  });

  const tokenData = (await tokenResponse.json()) as {
    access_token?: string;
    error?: string;
  };

  if (!tokenResponse.ok || !tokenData.access_token) {
    return new Response(
      renderOAuthCallbackHtml(
        "error",
        JSON.stringify({ error: tokenData.error ?? "OAuth token exchange failed" })
      ),
      {
        status: 401,
        headers: { "Content-Type": "text/html; charset=utf-8" },
      }
    );
  }

  return new Response(
    renderOAuthCallbackHtml(
      "success",
      JSON.stringify({ token: tokenData.access_token, provider: "github" })
    ),
    {
      status: 200,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Set-Cookie": "cms_oauth_state=; HttpOnly; Secure; SameSite=Lax; Path=/api/; Max-Age=0",
      },
    }
  );
}

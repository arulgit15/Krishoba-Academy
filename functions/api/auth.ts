interface Env {
  GITHUB_CLIENT_ID?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

/**
 * Cloudflare Pages Function: initiates GitHub OAuth for Sveltia CMS (/admin).
 * Sets an HttpOnly SameSite=Lax CSRF state cookie before redirecting to GitHub.
 */
export async function onRequestGet(context: PagesContext): Promise<Response> {
  const clientId = context.env.GITHUB_CLIENT_ID;
  if (!clientId) {
    return new Response(
      "Missing GITHUB_CLIENT_ID environment variable on Cloudflare Pages.",
      { status: 500 }
    );
  }

  const requestUrl = new URL(context.request.url);
  const state = crypto.randomUUID();
  const redirectUri = `${requestUrl.origin}/api/callback`;

  const authUrl = new URL("https://github.com/login/oauth/authorize");
  authUrl.searchParams.set("client_id", clientId);
  authUrl.searchParams.set("redirect_uri", redirectUri);
  authUrl.searchParams.set("scope", "repo,user");
  authUrl.searchParams.set("state", state);

  return new Response(null, {
    status: 302,
    headers: {
      Location: authUrl.toString(),
      "Set-Cookie": `cms_oauth_state=${state}; HttpOnly; Secure; SameSite=Lax; Path=/api/; Max-Age=600`,
    },
  });
}

/**
 * Builds a sanitized `https://wa.me/...` enquiry URL with URL-encoded preset text.
 * Strips non-digit characters and ensures only safe digits are placed in the path.
 */
export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const digits = phoneDigits.replace(/\D/g, "");
  const safeDigits = digits.length >= 10 ? digits : "910000000000";
  const encoded = encodeURIComponent(message.trim().slice(0, 500));
  return `https://wa.me/${safeDigits}?text=${encoded}`;
}

/**
 * Validates that external links only use http(s) protocols.
 */
export function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Extracts a YouTube 11-char video ID from standard watch, short, or embed URLs.
 */
export function extractYouTubeId(urlOrId: string): string | null {
  if (/^[A-Za-z0-9_-]{11}$/.test(urlOrId)) {
    return urlOrId;
  }
  try {
    const parsed = new URL(urlOrId);
    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.replace("/", "").slice(0, 11);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : null;
    }
    if (parsed.hostname.includes("youtube.com")) {
      const v = parsed.searchParams.get("v");
      if (v && /^[A-Za-z0-9_-]{11}$/.test(v)) return v;
      const parts = parsed.pathname.split("/").filter(Boolean);
      const last = parts[parts.length - 1];
      if (last && /^[A-Za-z0-9_-]{11}$/.test(last)) return last;
    }
  } catch {
    return null;
  }
  return null;
}

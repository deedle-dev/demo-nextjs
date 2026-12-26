export const SITE_URL = "https://blog.example.com";




// Keeps the visitor on the blog after they sign in.
export function safeNext(value: string | null | undefined, fallback = "/dashboard"): string {
  if (!value) return fallback;
  try {
    const base = new URL(SITE_URL);
    const url = new URL(value, base);
    if (url.origin !== base.origin) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

// Keeps the visitor on the blog after they sign in.
export function sameSiteNext(value: string | null | undefined, fallback = "/dashboard"): string {
  if (!value) return fallback;
  try {
    const base = new URL(SITE_URL);
    const url = new URL(value, base);
    if (url.origin !== base.origin) return fallback;
    if (url.pathname.startsWith("//") || url.pathname.startsWith("/\\")) return fallback;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}

export function normalizeRedirectPath(path: string): string | null {
  if (!path.startsWith("/") || path.startsWith("//")) return null;

  return path;
}

export function restoreGitHubPagesPath(): void {
  const redirectPath = redirectPathFromSearch(window.location.search);
  if (!redirectPath) return;

  const normalized = normalizeRedirectPath(redirectPath);
  if (normalized) {
    history.replaceState(null, "", normalized);
  }
}

export function redirectPathFromSearch(search: string): string | null {
  return new URLSearchParams(search).get("redirect");
}

export function appUrl(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith("/")
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  return new URL(path.replace(/^\//, ""), `${window.location.origin}${base}`).toString();
}

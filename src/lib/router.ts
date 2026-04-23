import { useEffect, useState } from "react";

function normalizeRoutePath(path: string) {
  const [pathname] = path.split(/[?#]/);

  const withoutTrailingSlashes = pathname.replace(/\/+$/, "");
  if (!withoutTrailingSlashes || withoutTrailingSlashes === "/") return "/";

  return withoutTrailingSlashes.startsWith("/")
    ? withoutTrailingSlashes
    : `/${withoutTrailingSlashes}`;
}

export function getHashRoutePath(hash: string) {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  if (!raw) return "/";

  try {
    const decoded = decodeURIComponent(raw);
    return normalizeRoutePath(decoded.startsWith("/") ? decoded : `/${decoded}`);
  } catch {
    return normalizeRoutePath(raw.startsWith("/") ? raw : `/${raw}`);
  }
}

export function useHashRoute() {
  const [routePath, setRoutePath] = useState(() =>
    getHashRoutePath(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoutePath(getHashRoutePath(window.location.hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return routePath;
}

export function toHashHref(path: string) {
  return `#${normalizeRoutePath(path)}`;
}


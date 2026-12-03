/** Prefija una ruta de `public/` con el `base` de Vite (necesario bajo GitHub Pages). */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, '')}`;
}

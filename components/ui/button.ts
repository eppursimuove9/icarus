/** Shared button class names (pill buttons with a sliding fill on hover). */
const base =
  "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold uppercase tracking-wider transition-[transform,background-color,color] duration-300 active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50";

export const btn = {
  primary: `${base} bg-theme-fg text-theme-bg px-7 py-4 text-sm`,
  outline: `${base} border-2 border-current px-7 py-4 text-sm hover:bg-theme-fg hover:text-theme-bg`,
  small: `${base} bg-theme-fg text-theme-bg px-5 py-3 text-xs`,
  ghost: `${base} px-4 py-2 text-xs hover:bg-theme-fg/10`,
};

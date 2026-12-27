export const themes = [
  ["", "টিল (ডিফল্ট)"], ["#1d4ed8", "নীল"], ["#047857", "সবুজ"], ["#be123c", "গোলাপি লাল"], ["#6d28d9", "বেগুনি"],
] as const;

// একটা রং থেকে সব শেড বানিয়ে teal-এর জায়গায় বসায়
export function themeCss(color?: string) {
  if (!color || !/^#[0-9a-f]{6}$/i.test(color)) return "";
  const shades = [[50, 8], [100, 18], [200, 35], [300, 55], [400, 72], [500, 86], [600, 95], [700, 100], [800, 82], [900, 66], [950, 45]];
  const vars = shades.map(([s, p]) => `--color-teal-${s}:color-mix(in oklab, ${color} ${p}%, ${s < 700 ? "white" : "black"});`).join("");
  return `:root{${vars}--color-primary:${color};--color-primary-dark:var(--color-teal-800);--color-primary-light:var(--color-teal-500)}`;
}

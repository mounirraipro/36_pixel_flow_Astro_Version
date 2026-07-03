export const brandAccentClass = "accent-sky";

export const getGameAccentClass = (key: string) => {
  const normalized = key.toLowerCase();
  if (normalized.includes("pixel")) return "accent-sky";
  if (normalized.includes("hexagon") || normalized.includes("nuts")) return "accent-gold";
  if (normalized.includes("screw")) return "accent-coral";
  if (normalized.includes("block")) return "accent-green";
  if (normalized.includes("yarn")) return "accent-violet";
  return brandAccentClass;
};

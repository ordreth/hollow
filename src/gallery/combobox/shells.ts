export type Shell = { value: string; label: string };

export const shells: Shell[] = [
  "Abalone",
  "Argonaut",
  "Conch",
  "Cowrie",
  "Limpet",
  "Murex",
  "Nautilus",
  "Scallop",
  "Turban",
  "Whelk",
].map((label) => ({ value: label.toLowerCase(), label }));

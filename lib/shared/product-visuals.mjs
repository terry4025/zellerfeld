const paletteEntries = {
  "air-max-95000": ["#d4d7dc", "#9aa0a8", "#43484f", "#0f1216"],
  "halo-1": ["#d9dddb", "#99d24e", "#4a6a26", "#0f140d"],
  "mars-mellow-slide": ["#dadbdd", "#8d9096", "#3f434c", "#121419"],
  "apthcry-mule": ["#e0dae3", "#b5a3bb", "#7a687f", "#2d2530"],
  "ivory-rift-clog": ["#f3efe5", "#d7ccb8", "#a8987e", "#4f4538"],
  "blue-current-slip": ["#d6d9df", "#738aa3", "#31485f", "#101820"],
  "dune-frame-runner": ["#d7d2cd", "#a19180", "#6a5544", "#2f241d"],
  "crimson-drift-loafer": ["#efe4df", "#be6d65", "#822f28", "#311110"],
  "aero-forge-runner": ["#d9dce1", "#a4a9b7", "#68707f", "#20252c"],
  "terra-weave-trainer": ["#f2ecdf", "#c9a885", "#7e5c3d", "#2f2217"],
  "mars-mellow": ["#d4d7dc", "#9aa0a8", "#43484f", "#0f1216"],
  "adf-echo": ["#d9dddb", "#99d24e", "#4a6a26", "#0f140d"],
  "icakostika": ["#dadbdd", "#8d9096", "#3f434c", "#121419"],
  "yggdrasil": ["#e0dae3", "#b5a3bb", "#7a687f", "#2d2530"],
  "j9-camo": ["#d4d7dc", "#9aa0a8", "#43484f", "#0f1216"],
  kugun: ["#d6d8db", "#8d9198", "#474c54", "#11151b"],
  paca: ["#e6ddd3", "#c6ac8a", "#8a6c4d", "#473527"],
  "classic-4": ["#e2e0dc", "#b1aea8", "#77736c", "#292621"],
};

export const productAccentPalettes = Object.freeze(paletteEntries);

export function getProductAccentColors(slug) {
  const palette = productAccentPalettes[slug];
  return palette ? [...palette] : undefined;
}

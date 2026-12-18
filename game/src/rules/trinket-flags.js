// Trinkets and rival tricks are plain objects; this adds up one numeric flag across a set of them.
export function sumFlag(tricks, flag) {
  return tricks.reduce((sum, trick) => sum + (trick[flag] ?? 0), 0);
}

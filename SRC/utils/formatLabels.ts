export function createDisplayLabel(level: number, label: string): string {
  if (level === 0) return label;
  const indent = "-".repeat(3 * (level - 1));
  return `${indent}└ ${label}`;
}

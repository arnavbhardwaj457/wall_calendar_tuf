export function pickStyle(
  styles: Record<string, string>,
  ...keys: string[]
): string {
  for (const key of keys) {
    const value = styles[key];
    if (value) {
      return value;
    }
  }
  return "";
}

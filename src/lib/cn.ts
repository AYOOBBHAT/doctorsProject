/**
 * Conditionally join class names.
 * Lightweight alternative to external class-merge utilities.
 */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

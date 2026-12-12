/**
 * A metric value as displayed: the space before "→" becomes non-breaking, so a value
 * such as "4 min → <5 s" may wrap after the arrow but a line never starts with it.
 */
export function metricValue(value: string): string {
  return value.replace(/ →/g, ' →');
}

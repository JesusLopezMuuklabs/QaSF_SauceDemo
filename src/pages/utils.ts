/** Parses a price label such as "$29.99" or "Total: $32.39" into a number. */
export function parsePrice(text: string): number {
  const match = text.match(/\$(\d+(?:\.\d+)?)/);
  if (!match) throw new Error(`No price found in "${text}"`);
  return Number(match[1]);
}

export function roundMoney(value: number): number {
  return Math.round(value * 100) / 100;
}

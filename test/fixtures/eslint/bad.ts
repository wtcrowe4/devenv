export async function load(id: number): Promise<string> {
  await Promise.resolve();
  return `item-${String(id)}`;
}

export function main(): void {
  // no-floating-promises: needs type info to know load() returns a Promise.
  load(1);

  const n = 5;
  // no-unnecessary-condition: TS knows n is always truthy.
  if (n) {
    console.log(n);
  }
}

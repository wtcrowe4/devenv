export async function load(id: number): Promise<string> {
  await Promise.resolve();
  return `item-${String(id)}`;
}

export async function main(): Promise<void> {
  const value = await load(1);
  console.log(value);
}

export async function json(p: Promise<Response>) {
  const res = await p;
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

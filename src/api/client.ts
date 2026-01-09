const API_BASE = "http://localhost:8898";

export async function postHash(data: string): Promise<string> {
  const res = await fetch(`${API_BASE}/hash`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data }),
  });

  if (!res.ok) {
    throw new Error(`HTTP error ${res.status}`);
  }

  const json = await res.json();
  return json.hash as string;
}

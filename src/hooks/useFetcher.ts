import { useState, useEffect } from "react";
import { API_BASE_URL } from "../config";

// FIXME: This need to be separate into another function.
export type HashStatus = "idle" | "loading" | "done" | "error";

export function useFetcher<T>(input: T | null, url: string) {
  const [data, setData] = useState({});
  const [status, setStatus] = useState<HashStatus>("idle");

  useEffect(() => {
    if (
      !input ||
      Object.values(input).every((v) => v === "" || v === 0 || v === null)
    ) {
      setData(data);
      setStatus("idle");
      return;
    }

    const fetchHash = async () => {
      setStatus("loading");
      try {
        const res = await fetch(`${API_BASE_URL}${url}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });

        if (!res.ok) throw new Error("Network error");

        const data = await res.json();
        setData(data);
        setStatus("done");
      } catch {
        setData({ hash: "error" });
        setStatus("error");
      }
    };

    fetchHash();
  }, [input]);

  return { data, status };
}

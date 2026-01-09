import { useState } from "react";
import { postHash } from "../api/client";

export default function Hash() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<string | null>(null);

  async function onSubmit() {
    try {
      const hash = await postHash(input);
      setResult(hash);
    } catch (e) {
      alert(`Request failed: ${e}`);
    }
  }

  return (
    <div>
      <input value={input} onChange={(e) => setInput(e.target.value)} />
      <button onClick={onSubmit}>Hash</button>

      {result && <pre>{result}</pre>}
    </div>
  );
}

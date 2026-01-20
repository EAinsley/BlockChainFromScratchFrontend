import { useState, useMemo } from "react";
import { TextField, Button, Paper, Typography } from "@mui/material";
import { useDebounce } from "../hooks/useDebounce";
import { useFetcher } from "../hooks/useFetcher";

interface MineBlockProps {
  nextIndex: number;
  target: number;
  prev_hash: string;
  onMine: (
    payload: string,
    nonce: number,
    index: number,
    prev_hash: string,
  ) => void;
}

export default function MineBlock({
  nextIndex,
  target,
  prev_hash,
  onMine,
}: MineBlockProps) {
  const [data, setData] = useState({
    index: nextIndex,
    prev_hash,
    payload: "",
    nonce: 0,
  });

  const debouncedInput = useDebounce(data, 400);
  const { hash, status } = useFetcher(debouncedInput, "/blockchain/hash");

  const hashValid = useMemo(() => {
    if (!hash) return undefined;
    return hash.startsWith("0".repeat(target));
  }, [hash, target]);

  return (
    <Paper
      sx={{
        p: 2,
        mt: 3,
        backgroundColor:
          hashValid === undefined
            ? "#f5f5f5"
            : hashValid
              ? "#e8f5e9"
              : "#ffebee",
      }}
    >
      <Typography variant="body2">Index: {nextIndex}</Typography>
      <Typography variant="body2">Prev Hash: {prev_hash}</Typography>
      <TextField
        label="Payload"
        fullWidth
        multiline
        minRows={3}
        value={data.payload}
        onChange={(e) => setData({ ...data, payload: e.target.value })}
        sx={{ mt: 1, mb: 1 }}
      />
      <TextField
        label="Nonce"
        type="number"
        fullWidth
        value={data.nonce}
        onChange={(e) => setData({ ...data, nonce: Number(e.target.value) })}
        sx={{ mb: 1 }}
      />
      <Typography
        variant="body2"
        sx={{ fontFamily: "monospace", wordBreak: "break-all" }}
      >
        Hash: {hash || "Waiting..."}
      </Typography>
      <Button
        variant="contained"
        color="primary"
        sx={{ mt: 1 }}
        onClick={() => onMine(data.payload, data.nonce, nextIndex, prev_hash)}
        disabled={!hashValid}
      >
        Mine
      </Button>
    </Paper>
  );
}

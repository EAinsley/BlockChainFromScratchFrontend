import { useState } from "react";
import { Box, TextField, Typography } from "@mui/material";
import StatusBox from "../components/StatusBox";
import { useDebounce } from "../hooks/useDebounce";
import { useFetcher } from "../hooks/useFetcher";

export default function BlockPage() {
  const [input, setInput] = useState({ index: 0, nonce: 0, data: "" });
  const debouncedInput = useDebounce(input, 400);
  const { data, status } = useFetcher(debouncedInput, "/block");

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Block Hash
      </Typography>

      <TextField
        label="Index"
        type="number"
        fullWidth
        value={input.index}
        onChange={(e) => setInput({ ...input, index: Number(e.target.value) })}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Nonce"
        type="number"
        fullWidth
        value={input.nonce}
        onChange={(e) => setInput({ ...input, nonce: Number(e.target.value) })}
        sx={{ mb: 2 }}
      />

      <TextField
        label="Data"
        multiline
        minRows={4}
        fullWidth
        value={input.data}
        onChange={(e) => setInput({ ...input, data: e.target.value })}
      />

      <StatusBox hash={data.hash} status={status} />
    </Box>
  );
}

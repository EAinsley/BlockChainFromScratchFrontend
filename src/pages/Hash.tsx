import { useState } from "react";
import { Box, TextField, Typography } from "@mui/material";
import StatusBox from "../components/StatusBox";
import { useDebounce } from "../hooks/useDebounce";
import { useFetcher } from "../hooks/useFetcher";

export default function HashPage() {
  const [input, setInput] = useState({ data: "" });
  const debouncedInput = useDebounce(input, 400);
  const { data, status } = useFetcher(debouncedInput, "/hash");

  return (
    <Box sx={{ maxWidth: 800, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        SHA-256 Hash
      </Typography>

      <TextField
        label="Input"
        multiline
        minRows={6}
        fullWidth
        value={input.data}
        onChange={(e) => setInput({ data: e.target.value })}
      />

      <StatusBox hash={data.hash} status={status} />
    </Box>
  );
}

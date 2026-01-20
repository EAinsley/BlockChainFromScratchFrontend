import { Paper, Typography } from "@mui/material";
import type { BlockData } from "../types";

interface StatusBlockProps {
  block: BlockData;
  hashValid?: boolean; // true -> green, false -> red
}

export default function StatusBlock({ block, hashValid }: StatusBlockProps) {
  const bgColor =
    hashValid === undefined ? "#f5f5f5" : hashValid ? "#e8f5e9" : "#ffebee";

  return (
    <Paper
      sx={{
        p: 2,
        minWidth: 200,
        maxWidth: 200,
        backgroundColor: bgColor,
        wordBreak: "break-all",
      }}
    >
      <Typography variant="body2">Index: {block.index}</Typography>
      <Typography variant="body2">Nonce: {block.nonce}</Typography>
      <Typography variant="body2">Payload: {block.payload}</Typography>
      <Typography variant="body2">Hash: {block.hash}</Typography>
    </Paper>
  );
}

import { useEffect, useState } from "react";
import {
  Box,
  TextField,
  Typography,
  Paper,
  CircularProgress,
} from "@mui/material";
import type { Theme } from "@mui/material/styles";

export default function HashPage() {
  const [input, setInput] = useState("");
  const [hash, setHash] = useState("");
  const [loading, setLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (input === "") {
      setHash("");
      setIsTyping(false);
      setLoading(false);
      return;
    }
    setIsTyping(true);

    const handle = setTimeout(async () => {
      setLoading(true);
      setIsTyping(false);
      try {
        const res = await fetch("http://localhost:8898/hash", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data: input }),
        });

        const json = await res.json();
        setHash(json.hash);
      } catch (err) {
        setHash("error");
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(handle);
  }, [input]);

  const renderOutput = () => {
    if (input === "") {
      return "Here shows Hash";
    }
    if (isTyping) {
      return "Typing...";
    }
    if (loading) {
      return "Waiting for response...";
    }
    return hash || "Waiting for input...";
  };
  const getPaperSx = (theme: Theme) => {
    if (input === "") {
      return {
        mt: 3,
        p: 2,
        minHeight: 80,
      };
    }

    const working = isTyping || loading;

    return {
      mt: 3,
      p: 2,
      minHeight: 80,
      backgroundColor: working
        ? theme.palette.warning.light
        : theme.palette.success.light,
      transition: "background-color 200ms ease",
    };
  };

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
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <Paper sx={(theme) => getPaperSx(theme)}>
        {loading ? (
          <CircularProgress size={20} />
        ) : (
          <Typography
            variant="body2"
            sx={{ fontFamily: "monospace", wordBreak: "break-all" }}
          >
            {renderOutput()}
          </Typography>
        )}
      </Paper>
    </Box>
  );
}

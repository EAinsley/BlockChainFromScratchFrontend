import { Paper, CircularProgress, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import type { HashStatus } from "../hooks/useFetcher";

interface StatusBoxProps {
  hash: string;
  status: HashStatus;
}

export default function StatusBox({ hash, status }: StatusBoxProps) {
  const theme = useTheme();

  const backgroundColor =
    status === "idle"
      ? theme.palette.blockStatus.idle
      : status === "typing" || status === "loading"
        ? theme.palette.blockStatus.typing
        : theme.palette.blockStatus.done;

  const displayText =
    status === "idle"
      ? "Hash will appear here"
      : status === "typing"
        ? "Typing..."
        : status === "loading"
          ? "Computing..."
          : hash;

  return (
    <Paper
      sx={{
        mt: 3,
        p: 2,
        minHeight: 80,
        backgroundColor,
        transition: theme.transitions.create("background-color", {
          duration: theme.transitions.duration.short,
        }),
      }}
    >
      {status === "loading" ? (
        <CircularProgress size={20} />
      ) : (
        <Typography
          variant="body2"
          sx={{ fontFamily: "monospace", wordBreak: "break-all" }}
        >
          {displayText}
        </Typography>
      )}
    </Paper>
  );
}

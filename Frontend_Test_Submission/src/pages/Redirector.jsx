import React from "react";
import { useParams, Link as RouterLink } from "react-router-dom";
import { Paper, Typography, Button } from "@mui/material";
import { findByCode } from "../lib/storage";
import { recordClick } from "../lib/analytics";
import { Log } from "../../../LoggingMiddleware/loggingMiddleware";

export default function Redirector() {
  const { code } = useParams();
  const [state, setState] = React.useState({ status: "checking", message: "" });

  React.useEffect(() => {
    async function go() {
      try {
        const rec = findByCode(code);
        if (!rec) {
          setState({ status: "error", message: "Short link not found." });
          await Log("frontend", "error", "page", `Redirect failed: code=${code} not found`);
          return;
        }
        const now = Date.now();
        if (new Date(rec.expiresAt).getTime() < now) {
          setState({ status: "error", message: "This short link has expired." });
          await Log("frontend", "warn", "page", `Redirect expired: code=${code}`);
          return;
        }
        await Log("frontend", "info", "page", `Redirecting code=${code} -> ${rec.longUrl}`);
        recordClick(code, "redirect");
        window.location.replace(rec.longUrl);
        setState({ status: "ok", message: "" });
      } catch (err) {
        setState({ status: "error", message: "Unexpected error during redirect." });
        await Log("frontend", "error", "page", `Redirect exception: ${err?.message || err}`);
      }
    }
    go();
  }, [code]);

  if (state.status === "checking") {
    return <Paper sx={{ p: 3 }}><Typography>Redirecting…</Typography></Paper>;
  }

  if (state.status === "error") {
    return (
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" sx={{ mb: 1 }}>Unable to redirect</Typography>
        <Typography sx={{ mb: 2 }}>{state.message}</Typography>
        <Button component={RouterLink} to="/" variant="contained">Go to Shortener</Button>
      </Paper>
    );
  }

  return null;
}

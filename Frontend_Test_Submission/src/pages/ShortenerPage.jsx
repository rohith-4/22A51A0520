import React from "react";
import { Paper, Typography, Button, Alert, Stack } from "@mui/material";
import UrlRow from "../components/UrlRow";
import ResultCard from "../components/ResultCard";
import { MAX_BULK } from "../lib/constants";
import { isValidUrl, isValidMinutes, validateShortcode } from "../lib/validation";
import { createShortRecord } from "../lib/shortener";
import { Log } from "../../../Logging Middleware/loggingMiddleware";

export default function ShortenerPage() {
  const [rows, setRows] = React.useState(Array.from({ length: MAX_BULK }, () => ({ url: "", minutes: "", preferred: "" })));
  const [errors, setErrors] = React.useState([]);
  const [results, setResults] = React.useState([]);

  React.useEffect(() => {
    Log("frontend", "info", "page", "ShortenerPage mounted");
  }, []);

  const onChange = (idx, next) => {
    const copy = rows.slice();
    copy[idx] = next;
    setRows(copy);
  };

  const handleShorten = async () => {
    const newErrors = [];
    const toCreate = [];

    rows.forEach((r, i) => {
      if (!r.url && !r.minutes && !r.preferred) return;
      if (!isValidUrl(r.url)) { newErrors.push(`Row ${i + 1}: Invalid URL`); return; }
      const mins = r.minutes === "" ? undefined : Number(r.minutes);
      if (mins !== undefined && (!Number.isInteger(mins) || !isValidMinutes(mins))) {
        newErrors.push(`Row ${i + 1}: Validity must be a positive integer (minutes)`); return;
      }
      if (r.preferred) {
        const msg = validateShortcode(r.preferred);
        if (msg) { newErrors.push(`Row ${i + 1}: ${msg}`); return; }
      }
      toCreate.push({ url: r.url.trim(), minutes: mins, preferred: r.preferred.trim() || undefined });
    });

    setErrors(newErrors);
    if (newErrors.length > 0) {
      Log("frontend", "warn", "component", `Validation failed: ${newErrors.length} issues`);
      return;
    }
    if (toCreate.length === 0) {
      setResults([]);
      return;
    }

    const created = toCreate.map(createShortRecord);
    setResults(created);
    Log("frontend", "info", "component", `Created ${created.length} short links`);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Shorten up to 5 URLs</Typography>
      <Stack spacing={1}>
        {rows.map((r, i) => (
          <UrlRow key={i} idx={i} value={r} onChange={onChange} />
        ))}
      </Stack>

      {errors.length > 0 && (
        <Stack sx={{ mt: 2 }} spacing={1}>
          {errors.map((e, i) => <Alert key={i} severity="error">{e}</Alert>)}
        </Stack>
      )}

      <Button variant="contained" sx={{ mt: 2 }} onClick={handleShorten}>Create Short Links</Button>

      <Typography variant="h6" sx={{ mt: 3, mb: 1 }}>Results</Typography>
      <div>
        {results.map((rec) => <ResultCard key={rec.code} rec={rec} />)}
      </div>
    </Paper>
  );
}

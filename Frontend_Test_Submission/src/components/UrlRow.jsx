import React from "react";
import { Grid, TextField } from "@mui/material";

export default function UrlRow({ idx, value, onChange }) {
  const handle = (key) => (e) => onChange(idx, { ...value, [key]: e.target.value });

  return (
    <Grid container spacing={2} sx={{ mb: 1 }}>
      <Grid item xs={12} md={6}>
        <TextField label="Original URL" fullWidth value={value.url} onChange={handle("url")} />
      </Grid>
      <Grid item xs={6} md={3}>
        <TextField label="Validity (minutes, optional)" fullWidth value={value.minutes}
          onChange={handle("minutes")} inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }} />
      </Grid>
      <Grid item xs={6} md={3}>
        <TextField label="Preferred shortcode (optional)" fullWidth value={value.preferred}
          onChange={handle("preferred")} />
      </Grid>
    </Grid>
  );
}

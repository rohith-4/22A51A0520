import React from "react";
import { Card, CardContent, Typography, Stack, Link } from "@mui/material";

export default function ResultCard({ rec }) {
  const shortUrl = `${window.location.origin}/${rec.code}`;
  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardContent>
        <Stack spacing={0.5}>
          <Typography variant="subtitle2">Original</Typography>
          <Typography variant="body2" sx={{ wordBreak: "break-all" }}>{rec.longUrl}</Typography>
          <Typography variant="subtitle2" sx={{ mt: 1 }}>Shortened</Typography>
          <Link href={shortUrl}>{shortUrl}</Link>
          <Typography variant="caption" sx={{ mt: 1, color: "text.secondary" }}>
            Created: {new Date(rec.createdAt).toLocaleString()} &nbsp;|&nbsp; Expires: {new Date(rec.expiresAt).toLocaleString()}
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
}

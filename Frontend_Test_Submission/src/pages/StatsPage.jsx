import React from "react";
import { Paper, Typography, Table, TableHead, TableRow, TableCell, TableBody, IconButton, Chip } from "@mui/material";
import InfoIcon from "@mui/icons-material/Info";
import ClickDetailsDialog from "../components/ClickDetailsDialog";
import { readAll } from "../lib/storage";
import { Log } from "../../../Logging Middleware/loggingMiddleware";

export default function StatsPage() {
  const [records, setRecords] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [clicks, setClicks] = React.useState([]);

  React.useEffect(() => {
    setRecords(readAll());
    Log("frontend", "info", "page", "StatsPage loaded");
  }, []);

  const openDetails = (rec) => {
    setClicks(rec.clicks || []);
    setOpen(true);
    Log("frontend", "debug", "component", `Open click details code=${rec.code}`);
  };

  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>Statistics</Typography>

      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Short URL</TableCell>
            <TableCell>Created</TableCell>
            <TableCell>Expires</TableCell>
            <TableCell>Clicks</TableCell>
            <TableCell></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {records.map((r) => {
            const shortUrl = `${window.location.origin}/${r.code}`;
            const expired = new Date(r.expiresAt).getTime() < Date.now();
            return (
              <TableRow key={r.code} hover>
                <TableCell><a href={shortUrl}>{shortUrl}</a></TableCell>
                <TableCell>{new Date(r.createdAt).toLocaleString()}</TableCell>
                <TableCell>
                  {new Date(r.expiresAt).toLocaleString()}{" "}
                  {expired && <Chip size="small" label="Expired" color="warning" sx={{ ml: 1 }} />}
                </TableCell>
                <TableCell>{r.clicks?.length || 0}</TableCell>
                <TableCell align="right">
                  <IconButton aria-label="details" onClick={() => openDetails(r)}>
                    <InfoIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            );
          })}
          {records.length === 0 && (
            <TableRow><TableCell colSpan={5}>No data yet.</TableCell></TableRow>
          )}
        </TableBody>
      </Table>

      <ClickDetailsDialog open={open} onClose={() => setOpen(false)} clicks={clicks} />
    </Paper>
  );
}

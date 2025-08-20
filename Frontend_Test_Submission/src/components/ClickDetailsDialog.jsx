import React from "react";
import { Dialog, DialogTitle, DialogContent, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

export default function ClickDetailsDialog({ open, onClose, clicks }) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Click Details</DialogTitle>
      <DialogContent>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Timestamp</TableCell>
              <TableCell>Source</TableCell>
              <TableCell>Coarse Location (Time Zone)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {clicks.map((c, i) => (
              <TableRow key={i}>
                <TableCell>{new Date(c.ts).toLocaleString()}</TableCell>
                <TableCell>{c.source}</TableCell>
                <TableCell>{c.tz}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </DialogContent>
    </Dialog>
  );
}

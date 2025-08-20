import React from "react";
import { CssBaseline, AppBar, Toolbar, Typography, Container, Button, Box } from "@mui/material";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import { Log } from "../../Logging Middleware/loggingMiddleware";

export default function App() {
  React.useEffect(() => {
    Log("frontend", "info", "page", "App mounted");
  }, []);

  return (
    <>
      <CssBaseline />
      <AppBar position="static" color="primary">
        <Toolbar sx={{ display: "flex", gap: 2 }}>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            URL Shortener
          </Typography>
          <Button color="inherit" href="/">Shorten</Button>
          <Button color="inherit" href="/stats">Statistics</Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ bgcolor: "#f7f7f9", minHeight: "100vh", py: 4 }}>
        <Container maxWidth="md">
          <RouterProvider router={router} />
        </Container>
      </Box>
    </>
  );
}

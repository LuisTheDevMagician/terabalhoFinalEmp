"use client";

import { createTheme } from "@mui/material/styles";

// Tema escuro inspirado no canvas original (bg-gray-900) com cartões claros.
const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#0d1117",
      paper: "#161b22",
    },
    primary: {
      main: "#f97316", // orange-500 — identidade Bitcoin/TechBet
    },
    text: {
      primary: "#f3f4f6",
      secondary: "#9ca3af",
    },
  },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: "var(--font-geist-sans), system-ui, Arial, sans-serif",
  },
});

export default theme;

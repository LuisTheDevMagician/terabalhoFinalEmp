"use client";

import { createTheme } from "@mui/material/styles";

// Tema da marca Byte Market — azul/verde/tech. Isolado do tema raiz
// (dark + laranja) que o /canvasmodel usa, via ThemeProvider aninhado.
// Usado pela home (mercados) e pela apresentação de pitch.
const brandTheme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#050b14",
      paper: "#0a1420",
    },
    primary: {
      main: "#3b82f6",
    },
    secondary: {
      main: "#22c55e",
    },
    text: {
      primary: "#e5edf7",
      secondary: "#93a4bd",
    },
  },
  shape: {
    borderRadius: 16,
  },
  typography: {
    fontFamily: "var(--font-geist-sans), system-ui, Arial, sans-serif",
  },
});

export default brandTheme;

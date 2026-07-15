"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import { ThemeProvider } from "@mui/material/styles";
import ArrowBackIosNewIcon from "@mui/icons-material/ArrowBackIosNew";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import FullscreenExitIcon from "@mui/icons-material/FullscreenExit";
import HomeIcon from "@mui/icons-material/Home";
import Link from "next/link";

import brandTheme from "../brandTheme";
import { slides } from "./slides";
import { SlideRenderer } from "./slideLayouts";
import MempoolBackground from "./MempoolBackground";

export default function PitchDeck() {
  const [index, setIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(i + 1, slides.length - 1));
  }, []);

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === "PageDown") goNext();
      if (e.key === "ArrowLeft" || e.key === "PageUp") goPrev();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  }, []);

  function onTouchStart(e: TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }

  function onTouchEnd(e: TouchEvent) {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (delta < -50) goNext();
    if (delta > 50) goPrev();
    touchStartX.current = null;
  }

  const slide = slides[index];

  return (
    <ThemeProvider theme={brandTheme}>
      <Box
        sx={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <MempoolBackground />

        <Stack
          direction="row"
          sx={{
            position: "relative",
            zIndex: 2,
            justifyContent: "space-between",
            alignItems: "center",
            px: 2,
            py: 1.5,
          }}
        >
          <IconButton component={Link} href="/escolha" sx={{ color: "#93a4bd" }} aria-label="Voltar">
            <HomeIcon />
          </IconButton>
          <Typography sx={{ color: "#93a4bd", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
            {index + 1} / {slides.length}
          </Typography>
          <IconButton onClick={toggleFullscreen} sx={{ color: "#93a4bd" }} aria-label="Tela cheia">
            {isFullscreen ? <FullscreenExitIcon /> : <FullscreenIcon />}
          </IconButton>
        </Stack>

        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            minHeight: "calc(100vh - 64px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: { xs: 3, md: 8 },
            py: 4,
          }}
        >
          <SlideRenderer slide={slide} />
        </Box>

        <IconButton
          onClick={goPrev}
          disabled={index === 0}
          sx={{
            position: "fixed",
            left: 12,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            color: "#93a4bd",
            bgcolor: "rgba(10,20,32,0.4)",
            "&:hover": { bgcolor: "rgba(10,20,32,0.7)" },
          }}
          aria-label="Slide anterior"
        >
          <ArrowBackIosNewIcon />
        </IconButton>
        <IconButton
          onClick={goNext}
          disabled={index === slides.length - 1}
          sx={{
            position: "fixed",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            zIndex: 2,
            color: "#93a4bd",
            bgcolor: "rgba(10,20,32,0.4)",
            "&:hover": { bgcolor: "rgba(10,20,32,0.7)" },
          }}
          aria-label="Próximo slide"
        >
          <ArrowForwardIosIcon />
        </IconButton>
      </Box>
    </ThemeProvider>
  );
}

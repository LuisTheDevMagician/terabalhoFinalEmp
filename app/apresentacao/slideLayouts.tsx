"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { alpha } from "@mui/material/styles";
import Link from "next/link";
import Image from "next/image";

import type { Slide } from "./slides";

function Eyebrow({ text }: { text: string }) {
  return (
    <Typography
      variant="overline"
      sx={{ color: "#3b82f6", fontWeight: 700, letterSpacing: "0.12em" }}
    >
      {text}
    </Typography>
  );
}

function CtaButton({ cta }: { cta: NonNullable<Slide["cta"]> }) {
  return (
    <Button
      component={Link}
      href={cta.href}
      variant="outlined"
      endIcon={<ArrowForwardIcon />}
      sx={{
        alignSelf: "flex-start",
        mt: 2,
        textTransform: "none",
        fontWeight: 700,
        borderRadius: 999,
        color: "#22c55e",
        borderColor: "#22c55e",
        "&:hover": { borderColor: "#4ade80", bgcolor: alpha("#22c55e", 0.08) },
      }}
    >
      {cta.label}
    </Button>
  );
}

function gridColumns(n: number): number {
  if (n >= 7) return 5;
  if (n >= 5) return 3;
  if (n === 4) return 2;
  return n;
}

export function CoverSlide({ slide }: { slide: Slide }) {
  return (
    <Stack spacing={3} sx={{ alignItems: "center", textAlign: "center" }}>
      <Typography
        variant="h1"
        sx={{
          fontWeight: 900,
          letterSpacing: "-0.03em",
          fontSize: { xs: "3rem", md: "5rem" },
          background: "linear-gradient(90deg, #3b82f6, #22c55e)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {slide.title}
      </Typography>
      {slide.subtitle && (
        <Typography variant="h5" sx={{ color: "#93a4bd", fontWeight: 500 }}>
          {slide.subtitle}
        </Typography>
      )}
      {slide.tags && (
        <Stack direction="row" sx={{ flexWrap: "wrap", justifyContent: "center", gap: 1 }}>
          {slide.tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              sx={{
                fontWeight: 700,
                color: "#e5edf7",
                bgcolor: alpha("#3b82f6", 0.16),
                border: `1px solid ${alpha("#3b82f6", 0.35)}`,
              }}
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
}

export function StatementSlide({ slide }: { slide: Slide }) {
  return (
    <Stack spacing={3} sx={{ maxWidth: 860 }}>
      {slide.eyebrow && <Eyebrow text={slide.eyebrow} />}
      <Typography variant="h3" sx={{ fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>
        {slide.title}
      </Typography>
      <Stack spacing={2}>
        {slide.body?.map((line, i) => (
          <Typography key={i} variant="h6" sx={{ color: "#c7d2e3", fontWeight: 400, lineHeight: 1.5 }}>
            {line}
          </Typography>
        ))}
      </Stack>
      {slide.cta && <CtaButton cta={slide.cta} />}
    </Stack>
  );
}

export function GridSlide({ slide }: { slide: Slide }) {
  const groups = slide.groups ?? [];
  const cols = gridColumns(groups.length);
  return (
    <Stack spacing={3} sx={{ width: "100%", maxWidth: 1100 }}>
      {slide.eyebrow && <Eyebrow text={slide.eyebrow} />}
      <Typography variant="h3" sx={{ fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>
        {slide.title}
      </Typography>
      {slide.subtitle && (
        <Typography variant="body1" sx={{ color: "#93a4bd" }}>
          {slide.subtitle}
        </Typography>
      )}
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: groups.length > 1 ? "repeat(2, 1fr)" : "1fr",
            md: `repeat(${cols}, 1fr)`,
          },
        }}
      >
        {groups.map((g, i) => (
          <Box
            key={i}
            sx={{
              borderRadius: 3,
              p: 2,
              bgcolor: alpha(g.color, 0.1),
              border: `1px solid ${alpha(g.color, 0.35)}`,
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
              <g.icon sx={{ color: g.color, fontSize: 26 }} />
              <Typography sx={{ fontWeight: 800, color: g.color, fontSize: "0.95rem" }}>
                {g.title}
              </Typography>
            </Stack>
            <Stack spacing={0.5}>
              {g.items.map((item, j) => (
                <Stack key={j} direction="row" spacing={0.75} sx={{ alignItems: "flex-start" }}>
                  <FiberManualRecordIcon sx={{ fontSize: 6, mt: "7px", color: g.color, flexShrink: 0 }} />
                  <Typography variant="body2" sx={{ color: "#c7d2e3", lineHeight: 1.4 }}>
                    {item}
                  </Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        ))}
      </Box>
      {slide.example && (
        <Box
          sx={{
            borderRadius: 2,
            p: 1.5,
            bgcolor: alpha("#3b82f6", 0.1),
            border: `1px solid ${alpha("#3b82f6", 0.3)}`,
          }}
        >
          <Typography component="span" variant="body2" sx={{ fontWeight: 700, color: "#3b82f6" }}>
            Exemplo:{" "}
          </Typography>
          <Typography component="span" variant="body2" sx={{ color: "#c7d2e3", fontStyle: "italic" }}>
            {slide.example}
          </Typography>
        </Box>
      )}
      {slide.cta && <CtaButton cta={slide.cta} />}
    </Stack>
  );
}

export function StatsGridSlide({ slide }: { slide: Slide }) {
  const stats = slide.stats ?? [];
  return (
    <Stack spacing={3} sx={{ width: "100%", maxWidth: 1100 }}>
      {slide.eyebrow && <Eyebrow text={slide.eyebrow} />}
      <Typography variant="h3" sx={{ fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>
        {slide.title}
      </Typography>
      {slide.subtitle && (
        <Typography variant="body1" sx={{ color: "#93a4bd" }}>
          {slide.subtitle}
        </Typography>
      )}
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: `repeat(${stats.length}, 1fr)` },
        }}
      >
        {stats.map((s, i) => (
          <Box
            key={i}
            sx={{
              borderRadius: 3,
              p: 2.5,
              textAlign: "center",
              bgcolor: alpha(s.color, 0.1),
              border: `1px solid ${alpha(s.color, 0.35)}`,
            }}
          >
            <Typography sx={{ fontWeight: 900, fontSize: "2.5rem", color: s.color, lineHeight: 1 }}>
              {s.value}
            </Typography>
            <Typography variant="body2" sx={{ color: "#c7d2e3", mt: 1 }}>
              {s.label}
            </Typography>
          </Box>
        ))}
      </Box>
      {slide.body && (
        <Stack spacing={1.5} sx={{ mt: 1 }}>
          {slide.body.map((line, i) => (
            <Typography key={i} variant="body1" sx={{ color: "#c7d2e3" }}>
              {line}
            </Typography>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

export function ImageSlide({ slide }: { slide: Slide }) {
  return (
    <Stack spacing={2.5} sx={{ width: "100%", maxWidth: 980, alignItems: "center" }}>
      {slide.eyebrow && <Eyebrow text={slide.eyebrow} />}
      <Typography
        variant="h3"
        sx={{ fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", textAlign: "center" }}
      >
        {slide.title}
      </Typography>
      {slide.subtitle && (
        <Typography variant="body1" sx={{ color: "#93a4bd", textAlign: "center" }}>
          {slide.subtitle}
        </Typography>
      )}
      {slide.image && (
        <Box
          sx={{
            width: "100%",
            borderRadius: 3,
            overflow: "hidden",
            border: "1px solid rgba(148, 163, 184, 0.35)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
          }}
        >
          <Image
            src={slide.image.src}
            alt={slide.image.alt}
            width={slide.image.width}
            height={slide.image.height}
            style={{ width: "100%", height: "auto", display: "block" }}
            sizes="(max-width: 980px) 100vw, 980px"
          />
        </Box>
      )}
      {slide.body && (
        <Stack spacing={0.75} sx={{ width: "100%" }}>
          {slide.body.map((line, i) => (
            <Stack key={i} direction="row" spacing={0.75} sx={{ alignItems: "flex-start" }}>
              <FiberManualRecordIcon sx={{ fontSize: 6, mt: "9px", color: "#3b82f6", flexShrink: 0 }} />
              <Typography variant="body2" sx={{ color: "#c7d2e3", lineHeight: 1.4 }}>
                {line}
              </Typography>
            </Stack>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

export function ImagesSlide({ slide }: { slide: Slide }) {
  const images = slide.images ?? [];
  const stacked = slide.imagesLayout === "stack";

  return (
    <Stack spacing={4} sx={{ width: "100%", maxWidth: stacked ? 640 : 1200, alignItems: "center" }}>
      {slide.eyebrow && <Eyebrow text={slide.eyebrow} />}
      <Typography
        variant="h2"
        sx={{ fontWeight: 900, color: "#fff", letterSpacing: "-0.02em", textAlign: "center" }}
      >
        {slide.title}
      </Typography>

      {stacked ? (
        <Box sx={{ position: "relative", width: "100%", aspectRatio: "3 / 2" }}>
          {images.map((img, i) => (
            <Image
              key={i}
              src={img.src}
              alt={img.alt}
              fill
              style={{ objectFit: i === 0 ? "cover" : "contain" }}
              sizes="(max-width: 640px) 100vw, 640px"
            />
          ))}
        </Box>
      ) : (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={4}
          sx={{ width: "100%", justifyContent: "center", alignItems: "center" }}
        >
          {images.map((img, i) => (
            <Box key={i} sx={{ flex: "1 1 0", minWidth: 0, maxWidth: 560 }}>
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                style={{ width: "100%", height: "auto", display: "block" }}
                sizes="(max-width: 1200px) 50vw, 560px"
              />
            </Box>
          ))}
        </Stack>
      )}
    </Stack>
  );
}

export function PunchlineSlide({ slide }: { slide: Slide }) {
  return (
    <Stack spacing={5} sx={{ alignItems: "center", textAlign: "center", maxWidth: 1000 }}>
      {slide.eyebrow && <Eyebrow text={slide.eyebrow} />}
      <Typography variant="h2" sx={{ fontWeight: 900, color: "#fff", letterSpacing: "-0.02em" }}>
        {slide.title}
      </Typography>
      {slide.body?.map((line, i) => (
        <Typography
          key={i}
          sx={{
            fontWeight: 900,
            fontSize: { xs: "2.5rem", md: "4.5rem" },
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
            background: "linear-gradient(90deg, #3b82f6, #06b6d4, #22c55e)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            filter:
              "drop-shadow(0 0 24px rgba(59, 130, 246, 0.45)) drop-shadow(0 0 48px rgba(34, 197, 94, 0.35))",
          }}
        >
          {line}
        </Typography>
      ))}
    </Stack>
  );
}

export function ClosingSlide({ slide }: { slide: Slide }) {
  return (
    <Stack spacing={3} sx={{ alignItems: "center", textAlign: "center", maxWidth: 760 }}>
      <Typography
        variant="h2"
        sx={{
          fontWeight: 900,
          color: "#fff",
          letterSpacing: "-0.02em",
          fontSize: { xs: "2.25rem", md: "3.5rem" },
        }}
      >
        {slide.title}
      </Typography>
      {slide.body?.map((line, i) => (
        <Typography key={i} variant="h6" sx={{ color: "#93a4bd", fontWeight: 400 }}>
          {line}
        </Typography>
      ))}
    </Stack>
  );
}

export function SlideRenderer({ slide }: { slide: Slide }) {
  switch (slide.layout) {
    case "cover":
      return <CoverSlide slide={slide} />;
    case "statement":
      return <StatementSlide slide={slide} />;
    case "grid":
      return <GridSlide slide={slide} />;
    case "statsGrid":
      return <StatsGridSlide slide={slide} />;
    case "image":
      return <ImageSlide slide={slide} />;
    case "images":
      return <ImagesSlide slide={slide} />;
    case "punchline":
      return <PunchlineSlide slide={slide} />;
    case "closing":
      return <ClosingSlide slide={slide} />;
  }
}

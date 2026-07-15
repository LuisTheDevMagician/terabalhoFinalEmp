"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import SlideshowIcon from "@mui/icons-material/Slideshow";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import Link from "next/link";
import { alpha } from "@mui/material/styles";

const TAGS = ["On-chain", "Lightning", "No-KYC", "Tor-Friendly"];

export default function LandingPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        px: 2,
        background: "radial-gradient(circle at 50% 0%, #0f2740 0%, #050b14 60%)",
      }}
    >
      <Stack spacing={4} sx={{ alignItems: "center", textAlign: "center", maxWidth: 640 }}>
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <CurrencyBitcoinIcon sx={{ color: "#22c55e", fontSize: 40 }} />
          <Typography
            variant="h3"
            sx={{ fontWeight: 900, letterSpacing: "-0.03em", color: "#fff" }}
          >
            Byte Market
          </Typography>
        </Stack>

        <Typography variant="body1" sx={{ color: "#93a4bd" }}>
          Apostas em eventos tech, liquidadas em Bitcoin. 100% anônimo.
        </Typography>

        <Stack direction="row" sx={{ flexWrap: "wrap", justifyContent: "center", gap: 1 }}>
          {TAGS.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                fontWeight: 700,
                color: "#e5edf7",
                bgcolor: alpha("#3b82f6", 0.16),
                border: `1px solid ${alpha("#3b82f6", 0.35)}`,
              }}
            />
          ))}
        </Stack>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 2 }}>
          <Button
            component={Link}
            href="/apresentacao"
            variant="contained"
            size="large"
            startIcon={<SlideshowIcon />}
            sx={{
              fontWeight: 700,
              textTransform: "none",
              borderRadius: 999,
              px: 4,
              py: 1.5,
              bgcolor: "#3b82f6",
              "&:hover": { bgcolor: "#2563eb" },
            }}
          >
            Apresentação
          </Button>
          <Button
            component={Link}
            href="/canvasmodel"
            variant="outlined"
            size="large"
            startIcon={<DashboardIcon />}
            sx={{
              fontWeight: 700,
              textTransform: "none",
              borderRadius: 999,
              px: 4,
              py: 1.5,
              color: "#22c55e",
              borderColor: "#22c55e",
              "&:hover": { borderColor: "#4ade80", bgcolor: alpha("#22c55e", 0.08) },
            }}
          >
            Canvas Model
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}

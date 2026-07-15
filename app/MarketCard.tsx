"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import { alpha } from "@mui/material/styles";

import type { Market } from "./marketsData";
import { categoryMeta } from "./marketsData";

export default function MarketCard({
  market,
  onVote,
}: {
  market: Market;
  onVote: (id: string, side: "sim" | "nao") => void;
}) {
  const cat = categoryMeta(market.category);
  const yesPct = Math.round(market.yesPct);
  const noPct = 100 - yesPct;

  return (
    <Box
      sx={{
        borderRadius: 3,
        p: 2.5,
        bgcolor: "#0a1420",
        border: "1px solid rgba(148, 163, 184, 0.18)",
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
        transition: "border-color 150ms ease, transform 150ms ease",
        "&:hover": {
          borderColor: alpha(cat.color, 0.45),
        },
      }}
    >
      <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
        <Chip
          size="small"
          icon={<cat.icon style={{ fontSize: 16, color: cat.color }} />}
          label={cat.label}
          sx={{
            fontWeight: 700,
            fontSize: "0.7rem",
            color: cat.color,
            bgcolor: alpha(cat.color, 0.12),
            border: `1px solid ${alpha(cat.color, 0.3)}`,
          }}
        />
        <Typography variant="caption" sx={{ color: "#64748b" }}>
          {market.deadline}
        </Typography>
      </Stack>

      <Typography
        sx={{
          fontWeight: 700,
          fontSize: "1rem",
          color: "#e5edf7",
          lineHeight: 1.35,
          minHeight: "2.7em",
        }}
      >
        {market.question}
      </Typography>

      <Stack direction="row" sx={{ alignItems: "baseline", gap: 1 }}>
        <Typography
          key={yesPct}
          sx={{
            fontWeight: 900,
            fontSize: "2rem",
            color: "#22c55e",
            lineHeight: 1,
            "@keyframes flashIn": {
              "0%": { transform: "scale(1.25)", opacity: 0.5 },
              "100%": { transform: "scale(1)", opacity: 1 },
            },
            animation: "flashIn 0.4s ease-out",
          }}
        >
          {yesPct}%
        </Typography>
        <Typography variant="body2" sx={{ color: "#93a4bd" }}>
          chance de Sim
        </Typography>
      </Stack>

      <Box
        sx={{
          height: 6,
          borderRadius: 999,
          overflow: "hidden",
          display: "flex",
          bgcolor: "rgba(148, 163, 184, 0.18)",
        }}
      >
        <Box
          sx={{
            width: `${yesPct}%`,
            bgcolor: "#22c55e",
            transition: "width 400ms ease-out",
          }}
        />
      </Box>

      <Stack direction="row" spacing={1}>
        <Button
          fullWidth
          onClick={() => onVote(market.id, "sim")}
          sx={{
            fontWeight: 700,
            textTransform: "none",
            borderRadius: 2,
            color: "#22c55e",
            bgcolor: alpha("#22c55e", 0.12),
            border: "1px solid rgba(34, 197, 94, 0.35)",
            "&:hover": { bgcolor: alpha("#22c55e", 0.22) },
          }}
        >
          Sim {yesPct}%
        </Button>
        <Button
          fullWidth
          onClick={() => onVote(market.id, "nao")}
          sx={{
            fontWeight: 700,
            textTransform: "none",
            borderRadius: 2,
            color: "#94a3b8",
            bgcolor: "rgba(148, 163, 184, 0.1)",
            border: "1px solid rgba(148, 163, 184, 0.3)",
            "&:hover": { bgcolor: "rgba(148, 163, 184, 0.18)" },
          }}
        >
          Não {noPct}%
        </Button>
      </Stack>

      <Typography key={market.volumeBtc} variant="caption" sx={{ color: "#64748b" }}>
        ₿ {market.volumeBtc.toFixed(2)} volume
      </Typography>
    </Box>
  );
}

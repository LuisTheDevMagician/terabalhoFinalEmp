"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import { ThemeProvider } from "@mui/material/styles";
import { alpha } from "@mui/material/styles";
import CurrencyBitcoinIcon from "@mui/icons-material/CurrencyBitcoin";
import BoltIcon from "@mui/icons-material/Bolt";

import brandTheme from "./brandTheme";
import { categories, initialMarkets, type Market } from "./marketsData";
import MarketCard from "./MarketCard";

function clamp(n: number, min: number, max: number) {
  return Math.min(Math.max(n, min), max);
}

const INITIAL_WALLET_SATS = 5_000_000;

export default function MarketsHome() {
  const [markets, setMarkets] = useState<Market[]>(initialMarkets);
  const [activeCategory, setActiveCategory] = useState<string>("todos");
  const [walletSats, setWalletSats] = useState(INITIAL_WALLET_SATS);

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets((prev) => {
        const count = Math.min(2 + Math.floor(Math.random() * 2), prev.length);
        const indices = new Set<number>();
        while (indices.size < count) {
          indices.add(Math.floor(Math.random() * prev.length));
        }
        return prev.map((m, i) => {
          if (!indices.has(i)) return m;
          const delta = (Math.random() - 0.5) * 3;
          return {
            ...m,
            yesPct: clamp(m.yesPct + delta, 2, 98),
            volumeBtc: m.volumeBtc + Math.random() * 0.05,
          };
        });
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  function handleVote(id: string, side: "sim" | "nao") {
    setMarkets((prev) =>
      prev.map((m) => {
        if (m.id !== id) return m;
        const delta = 1 + Math.random() * 4;
        return {
          ...m,
          yesPct: clamp(m.yesPct + (side === "sim" ? delta : -delta), 2, 98),
          volumeBtc: m.volumeBtc + 0.01 + Math.random() * 0.14,
        };
      }),
    );
    const bet = 1000 + Math.floor(Math.random() * 49000);
    setWalletSats((prev) => Math.max(prev - bet, 10000));
  }

  const visibleMarkets =
    activeCategory === "todos" ? markets : markets.filter((m) => m.category === activeCategory);

  return (
    <ThemeProvider theme={brandTheme}>
      <Box sx={{ minHeight: "100vh", bgcolor: "#050b14" }}>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, sm: 3 },
            py: 2,
            borderBottom: "1px solid rgba(148, 163, 184, 0.14)",
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <CurrencyBitcoinIcon sx={{ color: "#22c55e", fontSize: { xs: 24, sm: 28 } }} />
            <Typography
              sx={{
                fontWeight: 900,
                letterSpacing: "-0.02em",
                color: "#fff",
                fontSize: { xs: "1.05rem", sm: "1.25rem" },
              }}
            >
              Byte Market
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={0.75}
            sx={{
              alignItems: "center",
              px: 1.5,
              py: 0.75,
              borderRadius: 999,
              bgcolor: alpha("#3b82f6", 0.12),
              border: "1px solid rgba(59, 130, 246, 0.3)",
            }}
          >
            <BoltIcon sx={{ color: "#3b82f6", fontSize: 18 }} />
            <Typography
              sx={{
                fontWeight: 700,
                color: "#e5edf7",
                fontVariantNumeric: "tabular-nums",
                fontSize: { xs: "0.75rem", sm: "0.85rem" },
              }}
            >
              {walletSats.toLocaleString("pt-BR")}
              <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                {" "}
                sats
              </Box>
            </Typography>
          </Stack>
        </Stack>

        <Container maxWidth="lg" sx={{ py: { xs: 2, sm: 3 } }}>
          <Stack spacing={0.5} sx={{ mb: 2.5 }}>
            <Typography
              sx={{ fontWeight: 900, color: "#fff", fontSize: { xs: "1.3rem", sm: "1.6rem" } }}
            >
              Mercados em destaque
            </Typography>
            <Typography variant="body2" sx={{ color: "#93a4bd" }}>
              Aposte em eventos tech reais — sem cadastro, liquidado em Bitcoin.
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{
              overflowX: "auto",
              pb: 1.5,
              mb: 1,
              "&::-webkit-scrollbar": { display: "none" },
              scrollbarWidth: "none",
            }}
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <Chip
                  key={cat.id}
                  icon={<cat.icon style={{ fontSize: 16, color: selected ? "#050b14" : cat.color }} />}
                  label={cat.label}
                  onClick={() => setActiveCategory(cat.id)}
                  sx={{
                    flexShrink: 0,
                    fontWeight: 700,
                    color: selected ? "#050b14" : "#e5edf7",
                    bgcolor: selected ? cat.color : alpha(cat.color, 0.12),
                    border: `1px solid ${alpha(cat.color, 0.35)}`,
                    "&:hover": { bgcolor: selected ? cat.color : alpha(cat.color, 0.22) },
                  }}
                />
              );
            })}
          </Stack>

          <Box
            sx={{
              display: "grid",
              gap: 2,
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
            }}
          >
            {visibleMarkets.map((m) => (
              <MarketCard key={m.id} market={m} onVote={handleVote} />
            ))}
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

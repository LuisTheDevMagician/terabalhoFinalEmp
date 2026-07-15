# Byte Market — Rebrand + Apresentação de Pitch Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand TechBet → Byte Market, turn `/` into a two-button landing
page, move the existing Business Model Canvas to `/canvasmodel` (visually
unchanged), and build a new full-screen pitch deck at `/apresentacao` with a
mempool.space-style animated background in the Byte Market blue/green/tech
palette.

**Architecture:** Next.js App Router, one route folder per page
(`app/canvasmodel`, `app/apresentacao`), each a server `page.tsx` (metadata)
rendering a `"use client"` component. `/apresentacao` gets its own nested MUI
`ThemeProvider` so it doesn't affect the root dark+orange theme that
`/canvasmodel` depends on. The pitch deck's content lives in a typed data
file (`slides.ts`) rendered through a small set of reusable layout
components (`slideLayouts.tsx`), the same data-driven pattern the codebase
already uses for the canvas (`data.ts` + `TechBetCanvas.tsx`).

**Tech Stack:** Next.js 16 (App Router), React 19, MUI v9 (`@mui/material`,
`@mui/icons-material`), TypeScript strict mode, Bun as package manager/runner.
No new dependencies are introduced — the animated background uses the native
Canvas 2D API only.

## Global Constraints

- Package manager is **Bun** (`frontend/bun.lock` present, no
  package-lock.json/yarn.lock). Use `bun run <script>` and `bunx <tool>`,
  never `npm`/`npx`/`yarn`.
- All commands run from `/home/luisthedevmagician/atividadeFinalEMP/frontend`.
- `app/theme.ts` (dark background `#0d1117` + orange primary `#f97316`) is
  **not to be modified**. It's the root MUI theme applied via
  `ThemeRegistry.tsx` and must keep `/canvasmodel` looking exactly as it does
  today.
- `/canvasmodel` must be **visually identical** to the current canvas — the
  only allowed changes are the brand strings "TechBet" → "Byte Market" and
  the exported PDF filename.
- No new npm/bun dependencies. The mempool-style background must be built
  with the native `<canvas>` 2D API, no animation or treemap library.
- Byte Market palette (used only by `/` and `/apresentacao`): background
  `#050b14` → `#0a1420`; blue `#2563eb`/`#3b82f6`; green `#16a34a`/`#22c55e`;
  tech accents cyan `#06b6d4`, teal `#14b8a6`, indigo `#6366f1`; amber
  `#f59e0b` used sparingly for small highlights only.
- The animated background must respect `prefers-reduced-motion: reduce`.
- There is no test framework in this project (no jest/vitest configured, and
  none should be added for this task). Verification per task is:
  `bun run lint`, `bunx tsc --noEmit`, and a manual check with
  `bun run dev` in the browser. A full `bun run build` closes out the plan.
- There is no git repository in this project (confirmed: no `.git`
  directory). Tasks end with a **Verify** step, not a commit step.

---

### Task 1: Rebrand + relocate Business Model Canvas to `/canvasmodel`; new landing page at `/`

**Files:**
- Create: `frontend/app/canvasmodel/data.ts`
- Create: `frontend/app/canvasmodel/ByteMarketCanvas.tsx`
- Create: `frontend/app/canvasmodel/page.tsx`
- Create: `frontend/app/LandingPage.tsx`
- Modify: `frontend/app/page.tsx`
- Modify: `frontend/app/layout.tsx`
- Delete: `frontend/app/data.ts`
- Delete: `frontend/app/TechBetCanvas.tsx`

**Interfaces:**
- Consumes: nothing from other tasks (first task).
- Produces: `sections: CanvasSection[]`, `costSection: CostSection`,
  `headerTags: string[]`, `type CanvasSection` from
  `app/canvasmodel/data.ts` (consumed by Task 2's `slides.ts`). Default
  export `ByteMarketCanvas` from `app/canvasmodel/ByteMarketCanvas.tsx`.
  Default export `LandingPage` from `app/LandingPage.tsx`.

- [ ] **Step 1: Copy the canvas data file to its new location**

Read `frontend/app/data.ts` and write it verbatim to
`frontend/app/canvasmodel/data.ts` (no content changes — it contains no
brand strings).

```bash
mkdir -p "/home/luisthedevmagician/atividadeFinalEMP/frontend/app/canvasmodel"
cp "/home/luisthedevmagician/atividadeFinalEMP/frontend/app/data.ts" "/home/luisthedevmagician/atividadeFinalEMP/frontend/app/canvasmodel/data.ts"
```

- [ ] **Step 2: Create the renamed canvas component**

Write `frontend/app/canvasmodel/ByteMarketCanvas.tsx` with the exact content
of the current `frontend/app/TechBetCanvas.tsx`, applying these changes:
- Function name and default export: `TechBetCanvas` → `ByteMarketCanvas`.
- Header text `"TechBet Canvas"` → `"Byte Market Canvas"`.
- `pdf.save("techbet-canvas.pdf")` → `pdf.save("byte-market-canvas.pdf")`.
- The `import { sections, costSection, headerTags, type CanvasSection } from "./data";` line is unchanged (still a relative import — `data.ts` is now colocated in the same folder).

The full file content:

```tsx
"use client";

import { useCallback, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import BoltIcon from "@mui/icons-material/Bolt";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import FiberManualRecordIcon from "@mui/icons-material/FiberManualRecord";
import { alpha } from "@mui/material/styles";
import type { SvgIconComponent } from "@mui/icons-material";

import { sections, costSection, headerTags, type CanvasSection } from "./data";

/** Ícone do Material Design dentro de um badge circular colorido. */
function IconBadge({
  icon: Icon,
  color,
  size = 36,
}: {
  icon: SvgIconComponent;
  color: string;
  size?: number;
}) {
  return (
    <Box
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        display: "grid",
        placeItems: "center",
        borderRadius: "50%",
        color,
        bgcolor: alpha(color, 0.16),
        border: `1px solid ${alpha(color, 0.35)}`,
      }}
    >
      <Icon sx={{ fontSize: size * 0.58 }} />
    </Box>
  );
}

function ContentList({
  items,
  bulletColor,
}: {
  items: string[];
  bulletColor: string;
}) {
  return (
    <Stack spacing={0.75} sx={{ mb: 1.5 }}>
      {items.map((item, i) => (
        <Stack key={i} direction="row" spacing={0.75} sx={{ alignItems: "flex-start" }}>
          <FiberManualRecordIcon
            sx={{ fontSize: 8, mt: "5px", color: bulletColor, flexShrink: 0 }}
          />
          <Typography variant="body2" sx={{ color: "#374151", lineHeight: 1.4 }}>
            {item}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}

function ExampleBox({
  example,
  color,
  bg,
  border,
}: {
  example: string;
  color: string;
  bg: string;
  border: string;
}) {
  return (
    <Box
      sx={{
        borderRadius: 2,
        p: 1.25,
        bgcolor: bg,
        border: `1px solid ${border}`,
      }}
    >
      <Typography
        component="span"
        variant="caption"
        sx={{ fontWeight: 700, color }}
      >
        Exemplo:{" "}
      </Typography>
      <Typography
        component="span"
        variant="caption"
        sx={{ color: "#4b5563", fontStyle: "italic" }}
      >
        {example}
      </Typography>
    </Box>
  );
}

function SectionCard({
  s,
  forceOpen,
}: {
  s: CanvasSection;
  forceOpen: boolean;
}) {
  const [open, setOpen] = useState(false);
  const expanded = forceOpen || open;

  return (
    <Accordion
      expanded={expanded}
      onChange={() => setOpen((o) => !o)}
      disableGutters
      elevation={0}
      sx={{
        height: "100%",
        bgcolor: s.bg,
        border: `1px solid ${s.border}`,
        borderRadius: 3,
        overflow: "hidden",
        "&:before": { display: "none" },
        "&.Mui-expanded": { margin: 0 },
      }}
    >
      <AccordionSummary
        expandIcon={<ExpandMoreIcon sx={{ color: s.color }} />}
        sx={{
          bgcolor: s.headerBg,
          minHeight: 0,
          px: 1.25,
          "& .MuiAccordionSummary-content": {
            alignItems: "center",
            gap: 1,
            my: 1,
          },
        }}
      >
        <IconBadge icon={s.icon} color={s.color} />
        <Typography
          sx={{ fontWeight: 800, fontSize: "0.8rem", color: s.color, lineHeight: 1.2 }}
        >
          {s.title}
        </Typography>
      </AccordionSummary>
      <AccordionDetails sx={{ px: 1.25, pb: 1.5, pt: 0.5 }}>
        <ContentList items={s.content} bulletColor={s.color} />
        <ExampleBox
          example={s.example}
          color={s.color}
          bg={s.headerBg}
          border={s.border}
        />
      </AccordionDetails>
    </Accordion>
  );
}

export default function ByteMarketCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [forceOpen, setForceOpen] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [costOpen, setCostOpen] = useState(false);

  const top = sections.slice(0, 5);
  const mid = sections.slice(5, 8);

  const handleDownloadPdf = useCallback(async () => {
    if (!canvasRef.current) return;
    setGenerating(true);
    // Expande tudo para o PDF capturar todo o conteúdo.
    setForceOpen(true);

    try {
      // Aguarda o React aplicar a expansão e o layout assentar.
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      await new Promise((r) => setTimeout(r, 250));

      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import("html2canvas-pro"),
        import("jspdf"),
      ]);

      const node = canvasRef.current;
      const canvas = await html2canvas(node, {
        scale: 2,
        backgroundColor: "#0d1117",
        useCORS: true,
        windowWidth: node.scrollWidth,
      });

      const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
      const margin = 8;
      const pageW = pdf.internal.pageSize.getWidth();
      const pageH = pdf.internal.pageSize.getHeight();
      const imgW = pageW - margin * 2;

      // Conversões entre px do canvas e mm da página.
      const nodeRect = node.getBoundingClientRect();
      const ratioY = canvas.height / nodeRect.height; // px-canvas por px-CSS (vertical)
      const mmPerPx = imgW / canvas.width; // mm por px-canvas
      const pageUsablePx = (pageH - margin * 2) / mmPerPx; // altura útil em px-canvas

      // Pontos de corte permitidos = base de cada bloco. Assim um bloco (ex.:
      // a linha dos itens 6, 7 e 8) nunca é fatiado entre duas páginas: se não
      // couber na página atual, vai inteiro para a próxima.
      const boundaries = Array.from(
        node.querySelectorAll<HTMLElement>("[data-pdf-block]"),
      )
        .map((el) => (el.getBoundingClientRect().bottom - nodeRect.top) * ratioY)
        .filter((y) => y > 0 && y < canvas.height)
        .sort((a, b) => a - b);
      boundaries.push(canvas.height);

      // Agrupa os blocos em páginas (greedy), empurrando quem não couber.
      const slices: Array<[number, number]> = [];
      let start = 0;
      let lastFit = 0;
      for (const b of boundaries) {
        if (b - start <= pageUsablePx) {
          lastFit = b;
          continue;
        }
        if (lastFit > start) {
          slices.push([start, lastFit]);
          start = lastFit;
        }
        // Bloco isolado mais alto que a página inteira: fatia na marra.
        while (b - start > pageUsablePx) {
          slices.push([start, start + pageUsablePx]);
          start += pageUsablePx;
        }
        lastFit = b;
      }
      if (start < canvas.height) slices.push([start, canvas.height]);

      // Renderiza cada fatia em sua própria página do PDF.
      slices.forEach(([y0, y1], i) => {
        const sliceH = Math.round(y1 - y0);
        const slice = document.createElement("canvas");
        slice.width = canvas.width;
        slice.height = sliceH;
        const ctx = slice.getContext("2d");
        if (!ctx) return;
        ctx.fillStyle = "#0d1117";
        ctx.fillRect(0, 0, slice.width, slice.height);
        ctx.drawImage(
          canvas,
          0,
          Math.round(y0),
          canvas.width,
          sliceH,
          0,
          0,
          canvas.width,
          sliceH,
        );
        if (i > 0) pdf.addPage();
        pdf.addImage(
          slice.toDataURL("image/png"),
          "PNG",
          margin,
          margin,
          imgW,
          sliceH * mmPerPx,
        );
      });

      pdf.save("byte-market-canvas.pdf");
    } finally {
      setForceOpen(false);
      setGenerating(false);
    }
  }, []);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", py: 3 }}>
      <Container maxWidth="lg">
        {/* Barra de ação — fora da área capturada no PDF */}
        <Stack direction="row" sx={{ justifyContent: "flex-end", mb: 2 }}>
          <Button
            variant="contained"
            color="primary"
            size="large"
            startIcon={
              generating ? (
                <CircularProgress size={18} color="inherit" />
              ) : (
                <PictureAsPdfIcon />
              )
            }
            onClick={handleDownloadPdf}
            disabled={generating}
            sx={{ fontWeight: 700, textTransform: "none", borderRadius: 999 }}
          >
            {generating ? "Gerando PDF…" : "Baixar PDF"}
          </Button>
        </Stack>

        {/* Área capturada pelo PDF */}
        <Box ref={canvasRef} sx={{ bgcolor: "background.default", p: 2, borderRadius: 3 }}>
          {/* Cabeçalho */}
          <Stack data-pdf-block spacing={1.25} sx={{ alignItems: "center", mb: 3 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <BoltIcon sx={{ color: "primary.main", fontSize: 32 }} />
              <Typography
                variant="h4"
                sx={{ fontWeight: 900, letterSpacing: "-0.02em", color: "#fff" }}
              >
                Byte Market Canvas
              </Typography>
            </Stack>
            <Typography variant="body2" sx={{ color: "text.secondary", textAlign: "center" }}>
              Plataforma de apostas descentralizadas em eventos tech · 100% anônimo
              · Bitcoin nativo
            </Typography>
            <Stack direction="row" sx={{ flexWrap: "wrap", justifyContent: "center", gap: 1 }}>
              {headerTags.map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  color="primary"
                  sx={{ fontWeight: 700, color: "#fff" }}
                />
              ))}
            </Stack>
          </Stack>

          {/* Top 5 */}
          <Box
            data-pdf-block
            sx={{
              display: "grid",
              gap: 1.5,
              mb: 1.5,
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(5, 1fr)",
              },
              alignItems: "start",
            }}
          >
            {top.map((s) => (
              <SectionCard key={s.id} s={s} forceOpen={forceOpen} />
            ))}
          </Box>

          {/* Mid 3 */}
          <Box
            data-pdf-block
            sx={{
              display: "grid",
              gap: 1.5,
              mb: 1.5,
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, 1fr)",
                md: "repeat(3, 1fr)",
              },
              alignItems: "start",
            }}
          >
            {mid.map((s) => (
              <SectionCard key={s.id} s={s} forceOpen={forceOpen} />
            ))}
          </Box>

          {/* Estrutura de Custos */}
          <Accordion
            data-pdf-block
            expanded={forceOpen || costOpen}
            onChange={() => setCostOpen((o) => !o)}
            disableGutters
            elevation={0}
            sx={{
              bgcolor: "#1f2937",
              border: "1px solid #4b5563",
              borderRadius: 3,
              overflow: "hidden",
              "&:before": { display: "none" },
              "&.Mui-expanded": { margin: 0 },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "#fbbf24" }} />}
              sx={{
                bgcolor: "#374151",
                px: 1.25,
                "& .MuiAccordionSummary-content": {
                  alignItems: "center",
                  gap: 1,
                  my: 1,
                },
              }}
            >
              <IconBadge icon={costSection.icon} color="#fbbf24" />
              <Typography sx={{ fontWeight: 800, fontSize: "0.8rem", color: "#e5e7eb" }}>
                9. Estrutura de Custos
              </Typography>
            </AccordionSummary>
            <AccordionDetails
              sx={{
                px: 1.5,
                pb: 2,
                pt: 1,
                display: "grid",
                gap: 2,
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              }}
            >
              <Stack spacing={0.75}>
                {costSection.items.map((item, i) => (
                  <Stack key={i} direction="row" spacing={0.75} sx={{ alignItems: "flex-start" }}>
                    <FiberManualRecordIcon
                      sx={{ fontSize: 8, mt: "5px", color: "#9ca3af", flexShrink: 0 }}
                    />
                    <Typography variant="body2" sx={{ color: "#d1d5db", lineHeight: 1.4 }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
              <Box
                sx={{
                  borderRadius: 2,
                  p: 1.25,
                  bgcolor: "#374151",
                  border: "1px solid #4b5563",
                  alignSelf: "flex-start",
                }}
              >
                <Typography component="span" variant="caption" sx={{ fontWeight: 700, color: "#fbbf24" }}>
                  Exemplo:{" "}
                </Typography>
                <Typography component="span" variant="caption" sx={{ color: "#d1d5db", fontStyle: "italic" }}>
                  {costSection.example}
                </Typography>
              </Box>
            </AccordionDetails>
          </Accordion>

          {/* Rodapé */}
          <Typography
            data-pdf-block
            variant="caption"
            sx={{ display: "block", textAlign: "center", color: "text.secondary", mt: 2 }}
          >
            💡 Clique em cada bloco para expandir · IDEIA + VALOR + MODELO =
            NEGÓCIO SUSTENTÁVEL ⚡
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
```

- [ ] **Step 3: Create the canvasmodel route page**

Write `frontend/app/canvasmodel/page.tsx`:

```tsx
import type { Metadata } from "next";
import ByteMarketCanvas from "./ByteMarketCanvas";

export const metadata: Metadata = {
  title: "Byte Market Canvas — Business Model Canvas",
  description:
    "Business Model Canvas da Byte Market: apostas descentralizadas em eventos tech, 100% anônimo e Bitcoin nativo.",
};

export default function CanvasModelPage() {
  return <ByteMarketCanvas />;
}
```

- [ ] **Step 4: Delete the old canvas files**

```bash
rm "/home/luisthedevmagician/atividadeFinalEMP/frontend/app/data.ts"
rm "/home/luisthedevmagician/atividadeFinalEMP/frontend/app/TechBetCanvas.tsx"
```

- [ ] **Step 5: Create the landing page component**

Write `frontend/app/LandingPage.tsx`:

```tsx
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
```

- [ ] **Step 6: Replace the root page with the landing page**

Replace the full content of `frontend/app/page.tsx`:

```tsx
import type { Metadata } from "next";
import LandingPage from "./LandingPage";

export const metadata: Metadata = {
  title: "Byte Market — Apostas Bitcoin em Eventos Tech",
  description:
    "Byte Market: plataforma de apostas descentralizadas em eventos tech, 100% anônima e nativa em Bitcoin.",
};

export default function Home() {
  return <LandingPage />;
}
```

- [ ] **Step 7: Update root layout metadata**

In `frontend/app/layout.tsx`, replace the `metadata` export (keep everything
else — fonts, `RootLayout`, `ThemeRegistry` wiring — unchanged):

```tsx
export const metadata: Metadata = {
  title: "Byte Market",
  description:
    "Byte Market: apostas descentralizadas em eventos tech, 100% anônimo e Bitcoin nativo.",
};
```

- [ ] **Step 8: Verify**

```bash
cd /home/luisthedevmagician/atividadeFinalEMP/frontend
bun run lint
bunx tsc --noEmit
```

Expected: both commands exit with no errors.

Then:

```bash
bun run dev
```

Open `http://localhost:3000/` — see the Byte Market landing page with two
buttons. Click "Canvas Model" → confirm the page title reads
"Byte Market Canvas" and the layout/colors look identical to the old canvas.
Click "Baixar PDF" and confirm the downloaded file is named
`byte-market-canvas.pdf`. Clicking "Apresentação" will 404 at this point —
expected, since `/apresentacao` doesn't exist until Task 5. Stop the dev
server (Ctrl-C) when done.

---

### Task 2: Byte Market pitch theme + slide content data model

**Files:**
- Create: `frontend/app/apresentacao/theme.ts`
- Create: `frontend/app/apresentacao/slides.ts`

**Interfaces:**
- Consumes: `sections`, `costSection`, `headerTags` from
  `../canvasmodel/data` (Task 1).
- Produces: default export `pitchTheme` (MUI `Theme`) from `theme.ts`.
  From `slides.ts`: `type SlideLayout`, `interface SlideGroup { icon:
  SvgIconComponent; color: string; title: string; items: string[] }`,
  `interface StatItem { value: string; label: string; color: string }`,
  `interface Slide { id: number; layout: SlideLayout; eyebrow?: string;
  title: string; subtitle?: string; tags?: string[]; body?: string[];
  groups?: SlideGroup[]; example?: string; stats?: StatItem[]; cta?: {
  label: string; href: string } }`, `const slides: Slide[]` (13 entries,
  ids 0–12). Consumed by Task 3 (`slideLayouts.tsx`) and Task 5
  (`PitchDeck.tsx`).

- [ ] **Step 1: Create the nested pitch theme**

Write `frontend/app/apresentacao/theme.ts`:

```ts
"use client";

import { createTheme } from "@mui/material/styles";

// Tema próprio da apresentação — azul/verde/tech. Isolado do tema raiz
// (dark + laranja) que o /canvasmodel usa, via ThemeProvider aninhado.
const pitchTheme = createTheme({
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

export default pitchTheme;
```

- [ ] **Step 2: Create the slide content data model**

Write `frontend/app/apresentacao/slides.ts`:

```ts
import type { SvgIconComponent } from "@mui/icons-material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import DiamondIcon from "@mui/icons-material/Diamond";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import SavingsIcon from "@mui/icons-material/Savings";

import { sections, costSection, headerTags } from "../canvasmodel/data";

export type SlideLayout = "cover" | "statement" | "grid" | "statsGrid" | "closing";

export interface SlideGroup {
  icon: SvgIconComponent;
  color: string;
  title: string;
  items: string[];
}

export interface StatItem {
  value: string;
  label: string;
  color: string;
}

export interface Slide {
  id: number;
  layout: SlideLayout;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tags?: string[];
  body?: string[];
  groups?: SlideGroup[];
  example?: string;
  stats?: StatItem[];
  cta?: { label: string; href: string };
}

const ATO_1 = "Ato 1 · O Coração do Negócio";
const ATO_2 = "Ato 2 · O Motor da Startup";
const ATO_3 = "Ato 3 · A Prova e o Produto";
const ATO_4 = "Ato 4 · A Sustentação";
const ATO_5 = "Ato 5 · O Crescimento";

export const slides: Slide[] = [
  {
    id: 0,
    layout: "cover",
    title: "BYTE MARKET",
    subtitle: "Apostas em eventos tech, liquidadas em Bitcoin",
    tags: headerTags,
  },
  {
    id: 1,
    layout: "statement",
    eyebrow: ATO_1,
    title: "1. O Problema",
    body: [
      "Todos os dias, milhares de profissionais de tecnologia acompanham em tempo real outages, vazamentos e falhas críticas — e formam uma opinião sobre o que vai acontecer.",
      "Hoje essa opinião não vale nada: não existe onde monetizar ou validar publicamente essa leitura de risco.",
      "Mercados de previsão tradicionais exigem KYC, cadastro e moeda fiduciária — e nenhum deles cobre eventos tech.",
      "Quem é afetado: devs, SREs, pesquisadores de segurança e toda a comunidade que vive de acompanhar a infraestrutura da internet.",
    ],
  },
  {
    id: 2,
    layout: "grid",
    eyebrow: ATO_1,
    title: "2. Público-Alvo",
    groups: [
      {
        icon: sections[0].icon,
        color: sections[0].color,
        title: sections[0].title,
        items: sections[0].content,
      },
    ],
    example: sections[0].example,
  },
  {
    id: 3,
    layout: "grid",
    eyebrow: ATO_1,
    title: "3. Proposta de Valor",
    groups: [
      {
        icon: sections[1].icon,
        color: sections[1].color,
        title: sections[1].title,
        items: sections[1].content,
      },
    ],
    example: sections[1].example,
  },
  {
    id: 4,
    layout: "grid",
    eyebrow: ATO_2,
    title: "4. Business Model Canvas — Visão Geral",
    subtitle: "9 blocos, um modelo de negócio completo",
    groups: [
      ...sections.map((s) => ({
        icon: s.icon,
        color: s.color,
        title: s.title,
        items: [s.content[0]],
      })),
      {
        icon: SavingsIcon,
        color: "#f59e0b",
        title: "9. Estrutura de Custos",
        items: [costSection.items[0]],
      },
    ],
  },
  {
    id: 5,
    layout: "grid",
    eyebrow: ATO_2,
    title: "5. BMC — Frente de Cliente",
    groups: sections.slice(0, 5).map((s) => ({
      icon: s.icon,
      color: s.color,
      title: s.title,
      items: s.content.slice(0, 2),
    })),
    cta: { label: "Ver Business Model Canvas completo", href: "/canvasmodel" },
  },
  {
    id: 6,
    layout: "grid",
    eyebrow: ATO_2,
    title: "6. BMC — Motor Interno",
    groups: [
      ...sections.slice(5, 8).map((s) => ({
        icon: s.icon,
        color: s.color,
        title: s.title,
        items: s.content.slice(0, 2),
      })),
      {
        icon: SavingsIcon,
        color: "#f59e0b",
        title: "Estrutura de Custos",
        items: costSection.items.slice(0, 2),
      },
    ],
    cta: { label: "Ver Business Model Canvas completo", href: "/canvasmodel" },
  },
  {
    id: 7,
    layout: "statsGrid",
    eyebrow: ATO_3,
    title: "7. Validação da Ideia",
    subtitle: "Pesquisa aplicada com 29 profissionais e estudantes de tecnologia",
    stats: [
      { value: "29", label: "pessoas participaram da pesquisa", color: "#3b82f6" },
      { value: "34%", label: 'já queriam "apostar" em eventos tech antes de conhecer a ideia', color: "#22c55e" },
      { value: "52%", label: "experimentariam a Byte Market hoje (nota 4-5 de 5)", color: "#06b6d4" },
      { value: "59%", label: "dizem que o anonimato total é decisivo", color: "#14b8a6" },
      { value: "62%", label: "apostariam algum valor todo mês", color: "#6366f1" },
    ],
    body: [
      "Ajuste real de proposta: 28% dizem não ter interesse em apostas e 38% preferem PIX/cartão a Bitcoin nativo.",
      "Conclusão: a demanda existe, mas concentrada em um nicho tech/crypto-native — não em apostadores de massa. Por isso o foco inicial é esse público, com uma rampa de pagamento híbrida (fiat → Bitcoin) prevista para reduzir fricção de entrada.",
    ],
  },
  {
    id: 8,
    layout: "statement",
    eyebrow: ATO_3,
    title: "8. Planejamento do Produto",
    body: [
      "1. Conecta a carteira Lightning (LNURL-auth) — sem e-mail, sem senha, sem KYC.",
      '2. Navega os mercados abertos: "Vai ter outage na Cloudflare esta semana?"',
      "3. Aposta em sats, com odds definidas pelo mercado.",
      "4. Um oráculo auditável (status pages, feeds de CVE, atestação via Nostr) resolve o evento.",
      "5. Pagamento automático via Lightning, direto na carteira do apostador.",
    ],
    cta: { label: "Ver modelo conceitual completo", href: "/canvasmodel" },
  },
  {
    id: 9,
    layout: "grid",
    eyebrow: ATO_4,
    title: "9. Análise de Viabilidade",
    groups: [
      {
        icon: TrendingUpIcon,
        color: "#3b82f6",
        title: "Demanda",
        items: ["34% já sentiam essa vontade antes de a Byte Market existir; 52% experimentariam a plataforma hoje."],
      },
      {
        icon: sections[4].icon,
        color: sections[4].color,
        title: "Monetização",
        items: sections[4].content.slice(0, 2),
      },
      {
        icon: sections[5].icon,
        color: sections[5].color,
        title: "Operação",
        items: costSection.items.slice(0, 2),
      },
      {
        icon: RocketLaunchIcon,
        color: "#22c55e",
        title: "Tração",
        items: ["Nicho tech/crypto-native validado por pesquisa; expansão natural via comunidades Bitcoin e OSS."],
      },
    ],
  },
  {
    id: 10,
    layout: "grid",
    eyebrow: ATO_5,
    title: "10. Diferencial & Escalabilidade",
    groups: [
      {
        icon: DiamondIcon,
        color: "#22c55e",
        title: "Diferencial Competitivo",
        items: [
          "Único mercado de apostas focado 100% em eventos tech.",
          "Liquidação nativa em Bitcoin/Lightning, sem intermediário fiduciário.",
          "Resolução via oráculos auditáveis, não uma casa de apostas centralizada.",
        ],
      },
      {
        icon: RocketLaunchIcon,
        color: "#3b82f6",
        title: "Escalabilidade",
        items: [
          'Nenhum custo marginal de "loja física": cada novo mercado é só mais um contrato.',
          "Expansão natural para novos verticais: eleições de tecnologia, lançamentos de produto, competições de hacking.",
          "Comunidade global já conectada via Bitcoin e OSS — não depende de presença geográfica.",
        ],
      },
    ],
  },
  {
    id: 11,
    layout: "grid",
    eyebrow: "Conclusão",
    title: "11. Síntese",
    groups: [
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "O problema foi resolvido?",
        items: ["Sim — devs e comunidades tech ganham um mercado real para monetizar sua leitura de risco sobre eventos de infraestrutura."],
      },
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "Os benefícios ficaram claros?",
        items: ["Anonimato total, liquidação em Bitcoin/Lightning e odds definidas pelo mercado, não por uma casa centralizada."],
      },
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "A validação sustenta as decisões?",
        items: ["Sim — 52% experimentariam hoje, e os dados também mostraram a necessidade de focar em um nicho antes da massa."],
      },
      {
        icon: CheckCircleIcon,
        color: "#22c55e",
        title: "O potencial de mercado é evidente?",
        items: ["Sim — a comunidade Bitcoin e tech já existe, é engajada e está subatendida por soluções de apostas tradicionais."],
      },
    ],
  },
  {
    id: 12,
    layout: "closing",
    title: "Perguntas?",
    body: [
      "Byte Market não vende uma ideia. Vende confiança na capacidade de um time de resolver um problema real.",
    ],
  },
];
```

- [ ] **Step 3: Verify**

```bash
cd /home/luisthedevmagician/atividadeFinalEMP/frontend
bunx tsc --noEmit
```

Expected: no errors (this file has no consumers yet, so `bun run lint`
may warn about unused exports in some configs — that's fine, it'll be
consumed starting Task 3).

---

### Task 3: Reusable slide layout components

**Files:**
- Create: `frontend/app/apresentacao/slideLayouts.tsx`

**Interfaces:**
- Consumes: `type Slide` from `./slides` (Task 2).
- Produces: `SlideRenderer({ slide: Slide })` default-flow component (named
  export), plus named exports `CoverSlide`, `StatementSlide`, `GridSlide`,
  `StatsGridSlide`, `ClosingSlide`. Consumed by Task 5 (`PitchDeck.tsx`),
  which only needs `SlideRenderer`.

- [ ] **Step 1: Write the slide layout components**

Write `frontend/app/apresentacao/slideLayouts.tsx`:

```tsx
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
    case "closing":
      return <ClosingSlide slide={slide} />;
  }
}
```

- [ ] **Step 2: Verify**

```bash
cd /home/luisthedevmagician/atividadeFinalEMP/frontend
bunx tsc --noEmit
bun run lint
```

Expected: no errors. `SlideRenderer` is not imported anywhere yet, so this
only checks types/lint — visual verification happens in Task 5.

---

### Task 4: Mempool-style animated background

**Files:**
- Create: `frontend/app/apresentacao/MempoolBackground.tsx`

**Interfaces:**
- Consumes: nothing from other tasks (self-contained, no props).
- Produces: default export `MempoolBackground()` — a full-viewport fixed
  `<Box>` containing an animated `<canvas>`. Consumed by Task 5
  (`PitchDeck.tsx`).

- [ ] **Step 1: Write the animated background component**

Write `frontend/app/apresentacao/MempoolBackground.tsx`:

```tsx
"use client";

import { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

const PALETTE = ["#2563eb", "#3b82f6", "#22c55e", "#16a34a", "#06b6d4", "#14b8a6", "#6366f1"];

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  phase: number;
}

interface Block {
  rects: Rect[];
}

function randomSizes(n: number): number[] {
  return Array.from({ length: n }, () => 0.05 + Math.random() ** 3 * 2);
}

/** Treemap recursivo simples (slice-and-dice), suficiente para o efeito
 * decorativo de blocos de transação — não precisa da otimização "squarified"
 * completa usada em ferramentas de data-viz. */
function buildTreemap(
  sizes: number[],
  x: number,
  y: number,
  w: number,
  h: number,
): Array<{ x: number; y: number; w: number; h: number }> {
  if (sizes.length === 0) return [];
  if (sizes.length === 1) return [{ x, y, w, h }];

  const total = sizes.reduce((a, b) => a + b, 0);
  let acc = 0;
  let splitIdx = 1;
  for (let i = 0; i < sizes.length; i++) {
    acc += sizes[i];
    if (acc >= total / 2) {
      splitIdx = i + 1;
      break;
    }
  }
  splitIdx = Math.min(Math.max(splitIdx, 1), sizes.length - 1);

  const groupA = sizes.slice(0, splitIdx);
  const groupB = sizes.slice(splitIdx);
  const ratio = groupA.reduce((a, b) => a + b, 0) / total;

  if (w >= h) {
    const wA = w * ratio;
    return [
      ...buildTreemap(groupA, x, y, wA, h),
      ...buildTreemap(groupB, x + wA, y, w - wA, h),
    ];
  }
  const hA = h * ratio;
  return [
    ...buildTreemap(groupA, x, y, w, hA),
    ...buildTreemap(groupB, x, y + hA, w, h - hA),
  ];
}

function makeBlock(size: number): Block {
  const sizes = randomSizes(28 + Math.floor(Math.random() * 12));
  const rects = buildTreemap(sizes, 0, 0, size, size).map((r) => ({
    ...r,
    color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
    phase: Math.random() * Math.PI * 2,
  }));
  return { rects };
}

export default function MempoolBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const BLOCK_SIZE = 220;
    const GAP = 28;
    let blocks: Block[] = [];
    let driftX = 0;
    let raf = 0;
    let lastTime = performance.now();

    function resize() {
      const dpr = window.devicePixelRatio || 1;
      canvas!.width = canvas!.clientWidth * dpr;
      canvas!.height = canvas!.clientHeight * dpr;
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.ceil(canvas!.clientWidth / (BLOCK_SIZE + GAP)) + 2;
      blocks = Array.from({ length: count }, () => makeBlock(BLOCK_SIZE));
      driftX = 0;
    }

    function draw(time: number) {
      const w = canvas!.clientWidth;
      const h = canvas!.clientHeight;
      ctx!.clearRect(0, 0, w, h);

      const centerY = h / 2 - BLOCK_SIZE / 2;

      blocks.forEach((block, i) => {
        const blockX = i * (BLOCK_SIZE + GAP) + driftX;
        if (blockX > w || blockX + BLOCK_SIZE < 0) return;

        ctx!.strokeStyle = "rgba(148, 163, 184, 0.25)";
        ctx!.lineWidth = 1;
        ctx!.strokeRect(blockX, centerY, BLOCK_SIZE, BLOCK_SIZE);

        block.rects.forEach((r) => {
          const pulse = reduceMotion ? 0.3 : 0.25 + 0.15 * Math.sin(time / 1400 + r.phase);
          ctx!.globalAlpha = pulse;
          ctx!.fillStyle = r.color;
          const pad = 1.5;
          ctx!.fillRect(
            blockX + r.x + pad,
            centerY + r.y + pad,
            Math.max(r.w - pad * 2, 0),
            Math.max(r.h - pad * 2, 0),
          );
        });
      });
      ctx!.globalAlpha = 1;
    }

    function tick(time: number) {
      const dt = time - lastTime;
      lastTime = time;

      if (!reduceMotion) {
        driftX -= (dt / 1000) * 12;
        while (driftX <= -(BLOCK_SIZE + GAP)) {
          driftX += BLOCK_SIZE + GAP;
          blocks.shift();
          blocks.push(makeBlock(BLOCK_SIZE));
        }
      }

      draw(time);
      raf = requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduceMotion) {
      draw(performance.now());
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      window.removeEventListener("resize", resize);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <Box
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        overflow: "hidden",
        bgcolor: "#050b14",
      }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%", display: "block" }} />
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 40%, rgba(5,11,20,0.4) 0%, rgba(5,11,20,0.88) 75%)",
        }}
      />
    </Box>
  );
}
```

- [ ] **Step 2: Verify**

```bash
cd /home/luisthedevmagician/atividadeFinalEMP/frontend
bunx tsc --noEmit
bun run lint
```

Expected: no errors. Visual verification happens in Task 5 once
`MempoolBackground` is mounted on a page.

---

### Task 5: Pitch deck orchestrator + `/apresentacao` route

**Files:**
- Create: `frontend/app/apresentacao/PitchDeck.tsx`
- Create: `frontend/app/apresentacao/page.tsx`

**Interfaces:**
- Consumes: `pitchTheme` (Task 2), `slides` (Task 2), `SlideRenderer`
  (Task 3), `MempoolBackground` (Task 4).
- Produces: default export `PitchDeck()`, mounted by `page.tsx` at
  `/apresentacao`.

- [ ] **Step 1: Write the pitch deck component**

Write `frontend/app/apresentacao/PitchDeck.tsx`:

```tsx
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

import pitchTheme from "./theme";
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
    <ThemeProvider theme={pitchTheme}>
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
          <IconButton component={Link} href="/" sx={{ color: "#93a4bd" }} aria-label="Voltar">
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
```

- [ ] **Step 2: Create the apresentacao route page**

Write `frontend/app/apresentacao/page.tsx`:

```tsx
import type { Metadata } from "next";
import PitchDeck from "./PitchDeck";

export const metadata: Metadata = {
  title: "Byte Market — Apresentação",
  description: "Pitch da Byte Market: problema, solução, modelo de negócio e validação.",
};

export default function ApresentacaoPage() {
  return <PitchDeck />;
}
```

- [ ] **Step 3: Verify**

```bash
cd /home/luisthedevmagician/atividadeFinalEMP/frontend
bun run lint
bunx tsc --noEmit
```

Expected: no errors.

```bash
bun run dev
```

Open `http://localhost:3000/apresentacao`. Confirm:
- The animated mempool-style background is visible and moving behind the
  cover slide.
- Pressing `→` (or clicking the right arrow button) advances through all
  13 slides in order (capa → 1. O Problema → … → Perguntas?); `←` goes
  back; the "N / 13" counter updates correctly; prev/next buttons disable
  at the first/last slide.
- The fullscreen button toggles fullscreen mode.
- The home icon navigates back to `/`.
- On slides 5, 6, and 8, the "Ver Business Model Canvas completo" /
  "Ver modelo conceitual completo" buttons navigate to `/canvasmodel`.
- Resize the window to a narrow (mobile) width — grid slides (4, 5, 6, 9,
  10, 11) stack into a single column and remain readable.

Stop the dev server (Ctrl-C) when done.

---

### Task 6: Final integration pass

**Files:** none created — verification only.

**Interfaces:** none (final task).

- [ ] **Step 1: Full production build**

```bash
cd /home/luisthedevmagician/atividadeFinalEMP/frontend
bun run build
```

Expected: build completes with no type or lint errors, and all three
routes (`/`, `/canvasmodel`, `/apresentacao`) are listed in the route
summary Next.js prints at the end of the build.

- [ ] **Step 2: Full manual walkthrough**

```bash
bun run start
```

With the production server running, open `http://localhost:3000/` and:
1. Confirm the landing page shows "Byte Market" branding and both buttons.
2. Click "Canvas Model" → confirm identical layout/colors to the original
   canvas, title "Byte Market Canvas", PDF export named
   `byte-market-canvas.pdf`.
3. Go back to `/`, click "Apresentação" → walk through all 13 slides with
   the keyboard, confirm the animated background is present throughout,
   and confirm the cross-links to `/canvasmodel` work.
4. In the browser devtools, enable "prefers-reduced-motion: reduce"
   (Rendering tab → Emulate CSS media feature) and reload `/apresentacao`
   — confirm the background renders a static (non-moving) frame instead of
   crashing or going blank.

Stop the server (Ctrl-C) when done.

- [ ] **Step 3: Clean up stray files**

Confirm no leftover files exist at the old locations:

```bash
ls "/home/luisthedevmagician/atividadeFinalEMP/frontend/app" | grep -E "^(data.ts|TechBetCanvas.tsx)$"
```

Expected: no output (both files were moved/deleted in Task 1).

## Self-Review Notes

- **Spec coverage:** every section of the design doc
  (`docs/superpowers/specs/2026-07-15-byte-market-pitch-design.md`) maps to
  a task: routing/rebrand → Task 1; theme + content model → Task 2; slide
  visuals → Task 3; animated background → Task 4; navigation/interaction →
  Task 5; full verification → Task 6.
- **Placeholder scan:** no TBD/TODO markers; every step has complete,
  runnable code or exact commands.
- **Type consistency:** `Slide`, `SlideGroup`, `StatItem`, `SlideLayout`
  (Task 2) are used with identical shapes in Task 3's components and
  Task 5's `PitchDeck.tsx`. `sections`/`costSection`/`headerTags`
  (Task 1's `data.ts`) are imported with matching names in Task 2's
  `slides.ts`.
- **No git repository:** tasks end in a "Verify" step, not a commit step,
  per the Global Constraints.

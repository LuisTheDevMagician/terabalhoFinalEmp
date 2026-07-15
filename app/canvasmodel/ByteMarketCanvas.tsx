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

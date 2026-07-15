# Byte Market — Rebrand + Apresentação de Pitch

Data: 2026-07-15

## Contexto

Projeto final da disciplina de Empreendedorismo. O produto (antes chamado
"TechBet") passa a se chamar **Byte Market**. Hoje `app/page.tsx` renderiza
diretamente o Business Model Canvas (`TechBetCanvas.tsx` + `data.ts`). É
preciso:

1. Renomear o produto de TechBet para Byte Market em toda a UI.
2. Transformar `/` em uma landing simples com dois botões: "Apresentação"
   (→ `/apresentacao`) e "Canvas Model" (→ `/canvasmodel`).
3. `/canvasmodel` deve ser visualmente **idêntico** ao canvas atual — só o
   texto muda de "TechBet" para "Byte Market".
4. `/apresentacao` é uma apresentação de pitch nova, em formato slide-deck,
   com fundo animado inspirado em mempool.space (blocos de transação Bitcoin
   se movendo), em paleta azul/verde/tech.
5. O conteúdo da apresentação segue a estrutura obrigatória de
   `docs/ROTEIRO PITCH.pdf` (10 pontos), organizada narrativamente conforme
   `docs/Startup_Pitch_Masterclass_(3).pptx` (6 atos), usando os dados reais
   da pesquisa em
   `docs/Pesquisa - TechBet - Empreendedorismo Módulo V (respostas)/`.

Fontes usadas para o conteúdo:
- `frontend/docs/ROTEIRO PITCH.pdf` — 10 itens obrigatórios do pitch.
- `frontend/docs/Startup_Pitch_Masterclass_(3).pptx` — 14 slides, estrutura
  narrativa em atos (O Coração do Negócio, O Motor da Startup, A Prova e o
  Produto, A Sustentação, O Crescimento, Conclusão).
- `frontend/docs/Pesquisa - .../Respostas ao formulário 1.html` — 29
  respostas de pesquisa (Google Forms), usadas como dados reais de validação.
- `frontend/app/data.ts` — conteúdo já existente do Business Model Canvas
  (9 blocos + estrutura de custos), reaproveitado como fonte de verdade do
  negócio.

Não há repositório git neste projeto — a especificação é salva em disco mas
não será commitada.

## Pesquisa: números extraídos (n=29)

Perfil da amostra: 55% desenvolvedores/engenheiros, 17% estudantes de tech,
demais em segurança/QA/DevOps/gestão; 86% masculino; 52% entre 18-25 anos.

- 34% (10/29) já sentiram vontade de "apostar" se um evento tech aconteceria,
  antes mesmo de conhecer a proposta — sinal de demanda orgânica.
- 52% (15/29) dariam nota 4-5 (em 5) para "experimentaria a plataforma hoje".
- 59% (17/29) dizem que anonimato total (sem KYC) é decisivo (nota 4-5).
- 62% (18/29) apostariam algum valor mensalmente (maioria até R$200).
- Honestidade dos dados (usada para justificar ajuste na proposta):
  28% (8/29) dizem não ter interesse em apostas; 38% preferem PIX/cartão a
  Bitcoin on-chain/Lightning (só 31% preferem pagamento Bitcoin nativo).
- Conclusão de validação: demanda real existe, mas concentrada em um nicho
  tech/crypto-native — não em um público de apostas de massa. Isso motiva
  o ajuste de foco (nicho primeiro) e a consideração futura de uma rampa de
  pagamento híbrida (fiat → Bitcoin) para reduzir fricção de adoção.

## Arquitetura de rotas e arquivos

```
app/
  page.tsx                   (server) landing nova, metadata "Byte Market"
  LandingPage.tsx            (client) dois botões grandes
  layout.tsx                 metadata genérica da marca (mantém fontes Geist)
  theme.ts                   INTOCADO — usado só por /canvasmodel
  globals.css                mantém como está

  canvasmodel/
    page.tsx                 (server) metadata própria, renderiza ByteMarketCanvas
    ByteMarketCanvas.tsx      (client) = TechBetCanvas.tsx renomeado, texto
                              "TechBet" → "Byte Market" (título, nome do PDF
                              exportado: byte-market-canvas.pdf)
    data.ts                   = data.ts atual, movido para cá sem mudança de
                              conteúdo de negócio (só strings de marca, se
                              houver)

  apresentacao/
    page.tsx                  (server) metadata própria, renderiza PitchDeck
    PitchDeck.tsx              (client) estado do slide atual, navegação,
                               ThemeProvider aninhado (paleta azul/verde),
                               monta MempoolBackground atrás do conteúdo
    MempoolBackground.tsx      (client) canvas 2D animado
    slides.ts                  conteúdo de cada slide (array tipado)
    slideLayouts.tsx            5-6 componentes de layout reutilizáveis
                                (Cover, Statement, ListBlock, TwoColumn,
                                StatsGrid, BMCGrid, Closing)
```

`app/theme.ts` (dark + laranja `#f97316`) permanece exatamente como está —
é o tema usado pelo MUI `ThemeProvider` em `ThemeRegistry.tsx`, que envolve
toda a árvore. `/canvasmodel` continua usando esse tema sem alterações
visuais. `/apresentacao` aplica seu **próprio** `ThemeProvider` aninhado
(MUI permite isso) com a paleta azul/verde, sem afetar as demais rotas. A
landing (`/`) usa a paleta nova diretamente via `sx`, já que é a porta de
entrada da marca.

## Fundo animado (mempool.space-style)

Componente `MempoolBackground.tsx`, cliente, sem novas dependências:

- `<canvas>` full-viewport, fixo atrás do conteúdo dos slides, desenhado via
  `requestAnimationFrame`.
- Simula uma fileira de "blocos" (como as colunas do mempool.space). Cada
  bloco é preenchido por um treemap simplificado (algoritmo squarify básico
  implementado localmente) de retângulos de tamanhos variados
  ("transações"), coloridos com a paleta Byte Market (azul, verde, ciano,
  teal) — não as cores reais de fee do mempool.
- Animação: leve pulsação de opacidade/brilho por retângulo; a cada
  intervalo, o bloco mais à esquerda desliza para fora da tela ("minerado")
  e um novo bloco se monta à direita, repetindo o ciclo.
- Opacidade baixa + overlay escuro semi-transparente por cima, para manter
  contraste de leitura do texto dos slides.
- Respeita `prefers-reduced-motion: reduce` (congela em um frame estático
  quando ativo).

## Paleta de cores (Byte Market — usada em `/` e `/apresentacao`)

- Fundo: `#050b14` → `#0a1420`
- Azul primário: `#2563eb` / `#3b82f6`
- Verde: `#16a34a` / `#22c55e`
- Acentos tech: ciano `#06b6d4`, teal `#14b8a6`, índigo `#6366f1`
- Âmbar `#f59e0b` pontual, só para pequenos destaques/alertas (ex: o "ajuste
  na proposta" no slide de validação)

## Roteiro da apresentação (13 slides)

**Capa** — "BYTE MARKET" + tagline "Apostas em eventos tech, liquidadas em
Bitcoin" + chips (On-chain · Lightning · No-KYC · Tor-Friendly), usando
`headerTags` de `data.ts` como base.

**Ato 1 — O Coração do Negócio**
1. O Problema — devs/times tech não têm como expressar ou monetizar sua
   leitura de risco sobre outages, breaches, ataques de supply chain;
   mercados de previsão tradicionais exigem KYC e não cobrem eventos tech.
2. Público-Alvo — baseado em `sections[0]` (Segmentos de Clientes).
3. Proposta de Valor — baseado em `sections[1]`.

**Ato 2 — O Motor da Startup (Business Model Canvas)**
4. BMC — visão geral (grade compacta dos 9 blocos, título + ícone de cada).
5. BMC — frente de cliente: Segmentos, Proposta de Valor, Canais,
   Relacionamento, Fontes de Receita (`sections[0..4]`).
6. BMC — motor interno: Recursos Principais, Atividades Principais,
   Parcerias Principais, Estrutura de Custos (`sections[5..7]` +
   `costSection`).

**Ato 3 — A Prova e o Produto**
7. Validação da Ideia — números da pesquisa (seção acima) + a conclusão do
   ajuste de foco (nicho tech/crypto-native).
8. Planejamento do Produto — fluxo do usuário (conectar carteira Lightning
   → navegar mercados → apostar sats → oráculo resolve → payout); inclui
   link/botão para `/canvasmodel` como "modelo conceitual" exigido pelo
   roteiro.

**Ato 4 — A Sustentação**
9. Análise de Viabilidade — quadro Demanda / Monetização / Operação /
   Tração (espelha o slide 11 do masterclass), preenchido com dados da
   Byte Market (`costSection`, `sections[4]`, pesquisa).

**Ato 5 — O Crescimento**
10. Diferencial & Escalabilidade — comparação com casas de apostas
    tradicionais e mercados de previsão com KYC; potencial de expansão para
    novos verticais de eventos tech.

**Conclusão**
11. Síntese — grade de 4 perguntas respondidas (problema resolvido,
    benefícios claros, validação sustenta decisões, potencial de mercado),
    espelhando o slide 13 do masterclass.
12. Encerramento — slide "spotlight" escuro, frase de impacto final +
    convite a perguntas da banca, espelhando o slide 14 do masterclass.

## Navegação e interação em `/apresentacao`

- Teclado: `←`/`→` (ou `PageUp`/`PageDown`) para navegar.
- Clique nas bordas laterais da tela + botões prev/next visíveis.
- Indicador de progresso "N / 13".
- Suporte a swipe em touch.
- Botão de tela cheia (Fullscreen API nativa do navegador).
- Botão discreto de retorno à landing (`/`).
- Responsivo: slides com grid (BMC, viabilidade) empilham em coluna única
  em telas pequenas.

## Fora de escopo (YAGNI)

- Exportação em PDF da apresentação (o canvas já tem isso; a apresentação é
  para uso ao vivo).
- Modo apresentador com notas do orador.
- Autenticação ou qualquer backend — tudo estático/client-side.
- Alterar o conteúdo de negócio em `data.ts` além de strings de marca.

## Auto-revisão da spec

- Sem "TBD"/placeholders pendentes: conteúdo de cada slide tem fonte de
  dados definida (data.ts, pesquisa, ou texto a redigir diretamente do
  roteiro).
- Consistência: tema de `/canvasmodel` permanece intocado por decisão
  explícita do usuário, mesmo com o rebrand geral de cores — documentado
  para não gerar contradição futura.
- Escopo: focado neste único ciclo de trabalho (rebrand + landing +
  apresentação); não inclui expansão de conteúdo de negócio além do já
  existente em `data.ts` e na pesquisa.

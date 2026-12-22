---
name: producao
description: Produz as artes finais dos roteiros em JPEG, PDF e MP4 nas dimensões do Instagram. Terceiro passo do fluxo Social Scale.
---
Leia `2-roteiros.md` do dia e produza as peças. Não reescreva o texto. Se não couber, devolva ao roteirista.

Consulte os padrões e cuidados em `social-scale/referencias.md`. Todo diagrama é desenho próprio, com crédito ao autor do conceito.

## Especificação
- Estático e carrossel: 1080 x 1350, JPEG. Carrossel também em PDF, pra LinkedIn.
- Reel e story: 1080 x 1920. Reel em MP4 (H.264) mais capa JPEG. Texto longe dos 220 px do topo, dos 380 px da base e dos 140 px da direita.
- Texto de conteúdo com 42 px ou mais, fonte de dado com 30 px ou mais.

## Como produzir
HTML e CSS em `social-scale/producao/`, exportados com Playwright e ffmpeg. Use `2026-12-22.html`, `reel.html` e `render.js` como exemplo, e `base.css` pras cores e a fonte. A cada dia, crie uma ideia visual que saia do assunto, em vez de trocar o texto do mesmo layout.

## Conferência
Abra cada imagem e quadros do vídeo antes de entregar. Procure texto cortado, sobreposição, erro de português e número diferente do roteiro. Não publique nada: a aprovação é humana.

# Esquadrão Sentinela · Missão 3 · O Vazamento (Guardião × Vazamento, LGPD)

Material de origem da Missão 3 (entregue como `referencias/EP3/ep3`). O que vai para o pacote é gerado daqui com
`npm run missao3:preparar` (imagens em `assets/img/m3/`, falas em `assets/audio/m3_*.mp3`) e empacotado com `npm run build:scorm:m3`.

## Pastas
- `roteiro/`: documento completo da missão (cenários, roteiro, quiz, tabela de cenas M3-1 a M3-14) e as falas para o ElevenLabs (v2 e v3), para regravar.
- `audio/narrador` (F00, F01, F19, F29, F34), `audio/guardiao` (F02 a F39) e `audio/camaleao` (F33 com o efeito metálico "medio"). A F02 e a F03 chegaram com o corte trocado ("É gente de verdade." no começo da F03) e já estão corrigidas.
- `audio/efeitos/`: os sons do Vazamento (risada, risadinha, risada que ecoa, risada grave, soluço), com o nome que o player espera. Prompts em `docs/prompts-sons-vazamento.md`.
- `imagens/cenas_aprovadas/` (M3-01 a M3-14) e `imagens/cenarios_aprovados/`: as imagens aprovadas. O cenário do arquivo está aprovado, mas não entra no pacote (a lição usa só cenas em que o Guardião aparece).
- `imagens/fichas_personagens/` e `referencia/biblia_da_serie.txt`.

## Qual imagem entra em cada trecho

| Aprovada | No pacote | Onde entra |
| --- | --- | --- |
| cenarios_aprovados/openspace | m3_openspace | abertura (F00, F01), telas do envio (trecho 2) e caça aos dados (trecho 4) |
| M3-01 | m3_01 | F02 |
| M3-02 | m3_02 | F03 e 2C (F07, com o selo) |
| M3-03 | m3_03 | F04 e decisão 1 |
| M3-04 | m3_04 | 2A (F05) e 2B (F06) |
| M3-05 | m3_05 | lição: F08 a F11 (o painel das regras fica no alto, acima do Guardião) |
| M3-11 | m3_11 | F12 |
| M3-12 | m3_12 | F13 |
| cenarios_aprovados/homeoffice | m3_homeoffice | F19, telas do celular (6A, 6B) |
| M3-06 | m3_06 | F20, decisão 2 e 6B (F22) |
| M3-13 | m3_13 | 6A (F21) |
| M3-07 | m3_07 | trecho 7 (F23 a F28; os passos e o canal aparecem num painel à direita do Guardião) |
| cenarios_aprovados/casa_de_maquinas | m3_maquinas | F29 (o reservatório fica verde) |
| M3-08 | m3_08 | F29 (Vazamento gigante), F30 e a válvula |
| M3-09 | m3_09 | depois da válvula, F31 e quiz |
| M3-10 | m3_10 | F32 e resultado |
| M3-14 | m3_14 | F33 e F34 |

## Feito no player
- Câmera descendo pelo duto: ao mudar de ambiente, uma cortina de gosma desce e revela a sala nova.
- O cenário do arquivo (sem o Guardião) não é usado: a lição fica só em cenas em que ele aparece.
- Só as imagens aprovadas entram no pacote (`npm run missao3:preparar` apaga assets/img/m3 e refaz a partir das pastas aprovadas).
- Lanterna como cursor na caça aos dados. A pasta aberta da sala de reunião não está na arte e é desenhada por cima.
- Válvula de clicar e segurar 2 s (mouse, toque ou barra de espaço).
- Canal de incidente do trecho 7: `CONFIG.canalIncidente` e `CONFIG.contatoDPO` (white label, em `src/js/config.js`).
- Falas niveladas em -18 LUFS, com o silêncio das pontas aparado (antes iam de -17 a -28).
- O quiz tinha a resposta certa sempre na letra B; agora as posições variam (B, A, C, A, C).

## Pendências (dependem de gente)
- Ouvir as 40 falas (ninguém ouviu ainda) e decidir se a voz do Guardião (Otto, "Intimidating and Aggressive") combina com o tom caloroso do roteiro.
- Gerar o "glup" contrariado do Vazamento (prompt 6 em `docs/prompts-sons-vazamento.md`), salvar como `audio/efeitos/vazamento_glup.mp3` e rodar `npm run missao3:preparar`. Até lá, os acertos (2C e 6B) tocam o borbulhar sintetizado.
- Autorização escrita do DPO (imagem e voz) e revisão dele nas falas F08 a F13 e F23 a F28.
- Gancho do Camaleão (F33, F34) mantido; decidir se fica, já que a Missão 2 ainda não existe.
- Testar o .zip no SCORM Cloud (o ciclo SCORM foi testado num LMS simulado).

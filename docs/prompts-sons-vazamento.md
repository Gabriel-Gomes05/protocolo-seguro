# Missão 3 · Sons do Vazamento (ElevenLabs · Sound Effects)

O Vazamento não fala: ele ri, borbulha e soluça. São 6 sons curtos, cada um tocando num momento da missão. A intensidade acompanha o tamanho do erro: risada cheia no pior erro, risadinha no quase acerto, e um "glup" contrariado quando o recruta acerta.

**Onde gerar:** ElevenLabs → **Sound Effects** (o gerador de efeitos, não o de voz).

**Como gerar cada som:**
1. Cole o **prompt** (em inglês: o gerador entende melhor) na caixa de texto.
2. Em **Duration**, coloque a duração indicada. Em **Prompt influence**, use o valor indicado (mais alto segue o texto à risca; mais baixo deixa o gerador mais criativo).
3. Gere, ouça as 4 variações e baixe a melhor como **.mp3**.
4. Salve com o **nome indicado** na pasta `referencias/missao3/audio/efeitos/`.

**Depois de salvar os 6 sons:** rode `npm run missao3:preparar` (ele nivela o volume e apara o silêncio) e recarregue o player. Cada som entra sozinho no seu momento. Se faltar algum, o player continua usando o borbulhar sintetizado naquele momento, então dá para ir colocando um por vez.

**Para todos os sons:**
- Nada de palavras. Se a variação soar como uma pessoa falando ou rindo "de gente", descarte.
- O personagem é uma gosma verde translúcida e gigante, cheia de post-its colados. A risada deve soar molhada, borbulhante, viscosa: um monstro de gelatina, não um palhaço nem um vilão de terror.
- Tom: ameaçador com humor, para todas as idades (a série é ação com humor leve; ninguém pode sair com medo).

---

## 1. Risada cheia (o pior erro)

**Para que serve:** o recruta mandou a planilha inteira, e para o endereço errado. A gosma vira cascata e o Vazamento surge rindo.
**Onde toca:** trecho 2A, logo no começo, antes de o Guardião falar.
**Duration:** 2,5 s · **Prompt influence:** 45%
**Salvar como:** `vazamento_risada.mp3`

```
Gleeful villain laugh from a giant blob of green slime, wet and bubbly, gurgling "hehehe" made of thick goo bubbles popping, viscous and squishy, mischievous and triumphant, cartoon creature, no words, no human voice, dry studio recording
```

## 2. Risadinha (quase acertou)

**Para que serve:** o recruta tirou só o CPF e mandou o resto. O Vazamento ganhou pouco: uma risadinha curta, de "quase te peguei".
**Onde toca:** trecho 2B, no começo.
**Duration:** 1,2 s · **Prompt influence:** 45%
**Salvar como:** `vazamento_risadinha.mp3`

```
Short sneaky giggle from a small blob of green slime, three quick wet bubbly "heh heh" pops, sly and teasing, squishy goo texture, cartoon creature, no words, no human voice, dry studio recording
```

## 3. Risada que ecoa (mandou pelo app pessoal)

**Para que serve:** a lista saiu do controle da empresa e foi parar em backup, celular emprestado, grupo errado. A risada se espalha e ecoa, como as cópias que se multiplicam.
**Onde toca:** trecho 6A, no começo, com a poça embaixo do sofá.
**Duration:** 2,5 s · **Prompt influence:** 40%
**Salvar como:** `vazamento_risada_eco.mp3`

```
Bubbly slime creature laugh that multiplies and echoes, the same wet gurgling giggle repeating and spreading in several directions, fading copies bouncing around a quiet living room at night, viscous goo pops, mischievous, cartoon creature, no words, no human voice
```

## 4. Risada grave (o Vazamento gigante)

**Para que serve:** toda a gosma do prédio chegou ao reservatório e o Vazamento se ergue, enorme. É a ameaça final, antes de o Guardião gritar "Recruta, a válvula!".
**Onde toca:** desfecho, logo antes da fala "Recruta, a válvula!".
**Duration:** 2,5 s · **Prompt influence:** 50%
**Salvar como:** `vazamento_risada_grave.mp3`

```
Deep booming laugh of a giant green slime monster rising from a liquid tank, low rumbling "ho ho ho" made of huge thick bubbles bursting, sloshing liquid, big reverberant machine room, menacing but cartoonish, no words, no human voice
```

## 5. Soluço (contido na bolha)

**Para que serve:** o recruta fechou a válvula e o Guardião prendeu o Vazamento na bolha. A risada morre, vira soluço e some: ele encolhe até virar uma gota.
**Onde toca:** logo depois de fechar a válvula.
**Duration:** 2 s · **Prompt influence:** 50%
**Salvar como:** `vazamento_soluco.mp3`

```
Slime creature's laugh collapsing into small wet hiccups, a gurgling chuckle that shrinks and weakens into two or three tiny bubbly hiccups and a final small "blup", muffled as if trapped inside a glass bubble, then silence, cartoon creature, no words, no human voice
```

## 6. "Glup" contrariado (o recruta acertou)

**Para que serve:** quando o recruta faz a escolha certa, o Vazamento perde: um "glup" irritado e a gosma escorrendo de volta para dentro do duto. Não está no roteiro original; é uma pequena recompensa sonora pelo acerto.
**Onde toca:** trechos 2C (mandou só o necessário) e 6B (usou o canal oficial), no começo.
**Duration:** 1,5 s · **Prompt influence:** 45%
**Salvar como:** `vazamento_glup.mp3`

```
Annoyed disappointed "glup" from a slime creature, a sulky wet gulp followed by thick goo being sucked back up into a metal pipe, slurping retreat, cartoon creature grumbling without words, no human voice, dry studio recording
```

---

## Conferência

| Arquivo | Momento | Situação |
| --- | --- | --- |
| vazamento_risada.mp3 | 2A · mandou a planilha inteira | pronto |
| vazamento_risadinha.mp3 | 2B · apagou só o CPF | pronto |
| vazamento_risada_eco.mp3 | 6A · mandou pelo app pessoal | pronto (a "risada v3" com eco aplicado) |
| vazamento_risada_grave.mp3 | desfecho · o Vazamento gigante | pronto |
| vazamento_soluco.mp3 | depois da válvula | pronto (o "soluço b") |
| vazamento_glup.mp3 | 2C e 6B · acertou | **a gerar** (por enquanto toca o borbulhar sintetizado) |

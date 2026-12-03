# Missões 2 a 4

> **Atualização (27/nov/2026):** a Missão 2 foi substituída pela versão v2, com a Chave-Mestra no lugar da Trava, vozes gravadas e a Força Bruta animada (`src/js/missao2.js`, `docs/missao2-roteiro.md`). Este documento vale para a Missão 4. A Missão 3 foi substituída em 29/nov/2026 pelo Episódio 3 recuperado de outubro (`src/js/missao3.js`: arte aprovada, 40 vozes, caça aos dados e válvula; ver o `CLAUDE.md`), então o que está abaixo sobre ela (ids `e3_*`, bonecos em SVG) é só histórico; a linha da história e a estrutura da Missão 2 abaixo seguem como referência de conteúdo, mas ids (`e2_*`), nomes (Trava) e a conquista "Frase Forte"/"Porta Trancada" não existem mais. A narração das Missões 3 e 4 está em `docs/narracao-missoes-3-e-4.csv`.

Roteiro das Missões 2, 3 e 4, vindo da pasta `protocolo-seguro` e convertido para o motor deste projeto (`src/js/roteiro-m2a4.js`). A Missão 1 e a Missão 0 seguem como antes. O conteúdo ainda precisa da aprovação final do cliente.

## Linha da história

O recruta é tratado sem gênero e vive uma semana na {EMPRESA}. Cada missão termina anunciando o vilão seguinte, e cada herói cita o anterior ("A Lupa me contou…").

| Dia | Missão | Herói × vilão | O que acontece |
| --- | --- | --- | --- |
| segunda | 1 · A Isca | Lupa × Isca | e-mail de phishing e SMS de taxa de entrega |
| terça e quinta | 2 · A Força Bruta | Trava × Força Bruta | senha expirada; pedidos de login (push) de madrugada |
| quarta e quinta | 3 · O Vazamento | Guardião × Vazamento | planilha de clientes pedida pelo Gmail; tela aberta no almoço |
| sexta e segunda | 4 · O Camaleão | Eco × Camaleão | ligação do "suporte"; carona na porta do andar |

## Estrutura de cada missão

Todas seguem o mesmo molde (capítulos da barra do topo, `CAPS`): abertura, decisão ramificada, lição do herói, desafio, virada com decisão rápida (10 s), "e se eu errar?", desfecho com insígnia e quiz de 5 perguntas (aprova com 4).

| Missão | Decisão 1 (certa) | Lição | Desafio | Decisão 2, 10 s (certa) | Insígnia |
| --- | --- | --- | --- | --- | --- |
| 2 | frase-senha longa (Frase Forte) | 5 regras da chave forte | classificar: quebra ou resiste? | negar o login e avisar o TI (Porta Trancada) | Trava |
| 3 | compartilhar só o necessário pela pasta oficial (Só o Necessário) | LGPD em 5 hábitos | classificar: que dado é esse? | bloquear a tela (Tela Trancada) | Guardião |
| 4 | desligar e ligar para a Central Sentinela (Outro Canal) | os 5 sinais do Camaleão | pistas: 4 sinais numa conversa | indicar a recepção (Porta Certa) | Eco |

Cada decisão certa vale 100 XP e as erradas 10 ("errar também ensina"); se o tempo da decisão rápida acabar, vale o caminho de não fazer nada. As opções saem em ordem aleatória.

## Como o roteiro funciona

Os ids seguem `e<missão>_...`: `e2_abertura`, `e2_1`, `e2_d1` (decisão), `e2_d1a/b/c` (ramos), `e2_2`, `e2_3` (desafio), …, `e2_quiz`, `e2_fim`. Os campos de palco (`atores`, `tela`, `revelar`, `selo`, `insignia`) estão descritos no `CLAUDE.md`.

Marcadores nos textos: `{EMPRESA}` (nome do cliente), `{slug}` e `{Slug}` (nome sem espaços, minúsculo e capitalizado, para senhas de exemplo), `{dominio}` e `**negrito**`. O canal de reporte aparece como "Central Sentinela" nas falas e, nas telas, com os dados de `CONFIG.canalReporte` e `CONFIG.contatoAlternativo`.

O arquivo `roteiro-m2a4.js` é a fonte daqui em diante (foi gerado uma vez a partir do protocolo-seguro e agora se edita à mão).

## Pendências

1. **Nomes dos heróis.** O roteiro usa o Guardião (Missão 3, com arte própria) e o Eco (Missão 4). O cartão de duelo da Missão 4 (`assets/img/duelo_4.jpg`) ainda vinha da bíblia anterior (Radar e Contraprova); escolher os nomes finais e alinhar arte e texto.
2. **Arte.** Na Missão 4 o Eco e o Camaleão são figuras provisórias em SVG (`src/js/elenco.js`). Para usar arte aprovada, devolva `img: "arquivo.png"` na entrada do personagem em `ELENCO`, com o recorte em `assets/img/`, ou migre a missão para o modelo de herói em cena (`HEROIS`), como as Missões 2 e 3.
3. **Voz.** A Missão 4 está sem gravação: o avanço segue o tempo de leitura e a legenda mostra o nome de quem fala. Grave pelo `docs/narracao-missoes-3-e-4.csv` (a primeira coluna é o nome do mp3), salve em `assets/audio/` e inclua o número da missão em `AUDIO_GRAVADO` (`roteiro.js`). Mudou uma fala? `npm run narracao:gerar` atualiza o CSV.
4. **Quadros.** As Missões 2 a 4 não têm o quadrinho animado da Missão 1.

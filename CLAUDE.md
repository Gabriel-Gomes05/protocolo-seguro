# Esquadrão Sentinela: guia do projeto para o Claude Code

Treinamento interativo de segurança da informação vendido como produto **white label** e entregue como pacote **SCORM 1.2**. O pacote abre na **Missão 0, "O Recrutamento"** (o Comandante apresenta vilões, esquadrão e juramento; roteiro em `docs/missao0-roteiro.md`), passa pela **Central de Missões** e segue pelas cinco missões: **1 "A Isca"** (phishing, com a Lupa), **2 "A Força Bruta"** (senhas, com a Chave-Mestra), **3 "O Vazamento"** (LGPD, com a Guardião) **4 "O Camaleão"** (engenharia social, com o Eco e o Contraprova) e **5 "O Papagaio"** (uso seguro de IA pública, com o Capitão). O colaborador assiste em **modo cinema**: cena em tela cheia, legendas de filme, vozes gravadas e trilha. Decisões, desafio e quiz aparecem por cima da cena.

Tudo é **gamificado**: XP por boa decisão, patentes, conquistas, sequência no quiz, estrelas por missão e progresso salvo no LMS (ver "Gamificação").

## Como rodar

```bash
npm install
npm run dev          # http://localhost:5173/src/
npm run build:scorm  # gera dist/esquadrao-sentinela-scorm12.zip (pacote único, Missões 0 a 4)
npm run narracao:gerar # atualiza docs/narracao-missoes-3-e-4.csv a partir do roteiro (hoje só a Missão 4, a única sem voz)
npm run missao3:preparar # refaz a mídia da Missão 3 (imagens e vozes) a partir de referencias/missao3
```

**Páginas de uma missão só (desenvolvimento):** `src/missao2.html` e `src/missao3.html` (ex.: http://localhost:5173/src/missao3.html) abrem direto na missão, sem recrutamento nem Central, com botão **Pausar** (tecla P) e o Personalizar listando só os trechos dela. É cópia do `index.html` com `const MISSAO_FOCO = n` antes dos scripts, mais o botão e a tela de pausa (se mudar a marcação do index, replique nela). A `missao3.html` carrega também `missao2.js`/`missao2.css`, de que a Missão 3 depende (câmeras e pré-carga compartilhadas). O build tira as páginas `missaoN.html` do pacote.

No modo dev aparece o botão **Personalizar** (troca empresa, cor, logo e canal de reporte, pula para qualquer trecho das Missões 0 a 4 e zera XP e progresso). No pacote SCORM esse painel some (`modoDemo: false`, aplicado pelo build). Fora do LMS, o progresso fica no localStorage do navegador: use "Zerar XP e progresso" para ver a primeira visita de novo.

Para testar no LMS, importe o .zip no SCORM Cloud (cloud.scorm.com, gratuito). O resultado deve registrar `incomplete` enquanto faltar missão, `passed` com a nota (média dos quatro quizzes) ao aprovar as quatro, e o tempo.

## Estrutura

```
src/index.html        marcação do player (palco 16:9, legendas, topbar, overlay de decisões)
src/css/player.css    o visual (modo cinema, telas sobrepostas, cartões)
src/css/missoes.css   visual da Missão 4 (ainda em SVG) e dos desafios de classificar: telas do roteiro (celular, navegador, planilha…), personagens em SVG, abertura
src/css/missao2.css   visual da Missão 2: atuação da Chave-Mestra e da Força Bruta por pose, close do vilão, efeitos, transição glitch, telas (senha, push, regras)
src/css/missao3.css   visual da Missão 3: cenas do prédio, painéis das regras e da Central, telas (e-mail, planilha, celular), caça aos dados, válvula, cortina de gosma
src/js/config.js      CONFIG white label: o ÚNICO arquivo que muda por cliente
src/js/core.js        utilidades (esc, fmt com {EMPRESA}/{slug}/{Slug}/{dominio}, rico) e ponte SCORM 1.2
src/js/cenas.js       desenha cada cena: sceneParts(st), m0HTML (Missão 0), SCREENS (e-mail, login, SMS, tutorial…), ICONES
src/js/elenco.js      Missão 4 (ainda em SVG; e a Chave-Mestra no fecho do esquadrão): personagens (ELENCO, atoresHTML), telas do roteiro (TELAS, tela24HTML) e insígnias (badgeDe)
src/js/roteiro.js     o roteiro como dado: MISSOES, CAPS, regras de XP/PATENTES/CONQUISTAS, AUDIO_GRAVADO, SCENES (Missões 0 e 1), QUIZES, HOTSPOTS
src/js/roteiro-m2a4.js  só o estado-base EP e o quiz antigo da Missão 3 (a Missão 4 antiga em SVG saiu em 03/dez/2026)
src/js/missao4.js     Missão 4 completa (O Camaleão): HEROIS eco/camaleao/contraprova, telas (fone, licao, canal4), desafio dos sinais (type "pistas4"), SCENES c1…cfim e QUIZES[4]; roteiro em docs/missao4-roteiro.md
src/js/missao5.js     Missão 5 completa (O Papagaio): HEROIS capitao/papagaio/time, telas (ia, anuncio, licao5), SCENES i1…ifim e QUIZES[5]; roteiro em docs/missao5-roteiro.md
src/js/missao2.js     Missão 2 completa: HEROIS (Chave-Mestra e Força Bruta), TERMINAIS, telas, FUNDOS.m2, câmeras, SCENES f1…ffim e QUIZES[2]; roteiro em docs/missao2-roteiro.md
src/js/missao3.js     Missão 3 completa (O Vazamento): m3HTML (cenas do prédio), telas, caça aos dados (renderCaca), válvula (renderValvula), som do Vazamento, SCENES m3_abertura e m3a…m3fim, QUIZ_M3; roteiro em referencias/missao3/roteiro
src/js/progresso.js   gamificação: PROG (XP, patente, conquistas, notas), placar de XP no topo e avisos (toasts)
src/js/animacao.js    câmera lenta por cena, transições entre planos (cortes secos no susto e no alarme), troca suave de camadas
src/js/player.js      motor: go(), playLine(), áudio (falar, trilha, efeito, bip sintetizado), overlays, Central de Missões, controles
assets/img            fundos (bg_*.jpg; bg_abertura.jpg é a arte da tela inicial, com a logo do cliente desenhada pelo player no painel vazio), cenas prontas (cena01-03.jpg, m0_O1-O9.jpg) e recortes (isca_*.png, lupa_*.png)
assets/img/m3         as 18 imagens aprovadas da Missão 3 (14 cenas e 4 cenários), geradas por npm run missao3:preparar
assets/img/quadros    um quadro por fala da Missão 1 (gerado por npm run quadros:preparar)
assets/marca          logo do cliente: logo-simbolo.png (CONFIG.logo) e logo-horizontal-branca.png (CONFIG.logoBranca)
assets/audio          185 falas: <trecho>_<nn>_<voz>.mp3 (Missão 1, ex.: t1_04_lupa.mp3), m0_<nn>_<voz>.mp3 (Missão 0), f<n>_<nn>_<voz>.mp3 (Missão 2, ex.: f1_05_chave-mestra.mp3) e m3_<nº>_<voz>.mp3 (Missão 3, ex.: m3_02_guardiao.mp3). Só a Missão 4 ainda está sem voz
assets/sfx            trilha.mp3 (original) e efeitos (notificacao, acerto, erro, insignia, rebobinar); vazamento_*.mp3 são os sons do Vazamento (risada, soluço…)
referencias/          folhas de modelo e poses; cenários; cenas originais; missao0/ (Comandante, cenas em alta); missao3/ (roteiro, falas, cenas M3-01..M3-14 e fichas do Guardião e do Vazamento; ver o LEIA-ME); viloes/; marca/
docs/                 roteiros (Missão 0, Missão 2, Missões 3 e 4 e completo), prompts de arte (Chave-Mestra, Força Bruta, cenários da Missão 2) e de sons do Vazamento, storyboard (.pdf), narração (.csv, inclui a das Missões 3 e 4), textos para o ElevenLabs
scripts/              servidor dev, build SCORM, divisão de áudio, preparar quadros, preparar a Missão 3, narração da Missão 4, colar o broche (Missão 0)
```

Os scripts são clássicos (sem bundler) e compartilham escopo global, nesta ordem: config → core → cenas → elenco → roteiro → roteiro-m2a4 → missao2 → missao3 → progresso → animacao → player. Manter assim: o pacote precisa abrir em qualquer LMS, sem build no cliente.

## Como uma cena funciona

O roteiro é uma lista de trechos (`SCENES`). Um trecho do tipo `lines` tem falas; cada fala pode trazer `set`, que altera o estado do palco (`S.stage`):

| Campo | Valores | Efeito |
| --- | --- | --- |
| `bg` | `title`, `office`, `roof`, `central`, `phone`, `dark` | cenário |
| `lupa` | `true`/`false` | Lupa em cena |
| `lupaPose` | `null`, `"aponta"` | no escritório: cena02 (examinando) ou cena03 (apontando) |
| `isca` | `far`, `fisgou`, `tramando`, `caido`, `irritado`, `mao`, `lancar`, `rede`, `null` | pose do Isca no telhado (arquivo `isca_<pose>.png`) |
| `screen` | `email1`, `login`, `reply1`, `reply2`, `tutorial`, `sms`, `card`, `app`, `steps`, `report`, `null` | tela sobreposta (monitor, celular, telão ou tela cheia) |
| `fx` | `hook`, `cut`, `alert`, `stamp`, `rewind`, `lights`, `badge`, `null` | efeitos |
| `hl` | chave de `ORDEM_PISTAS` ou `"todos"` | pista destacada no tutorial |
| `step` | 1 a 4 | passo destacado no trecho 7 |

Na **Missão 0** (`bg: "m0"`, trechos `m0a` a `m0i`; o estado-base é `M0` em roteiro.js) os campos são outros:

| Campo | Valores | Efeito |
| --- | --- | --- |
| `img` | `m0_O1.jpg` … `m0_O9.jpg` | cena pronta da estação (cada uma tem câmera e camadas animadas próprias em `m0HTML`) |
| `vilao` | `isca`, `forca`, `vazamento`, `camaleao`, `"todos"`, `null` | foco, mira e dossiê do vilão no painel (O4) |
| `pods` | `"lupa"`, `"todos"`, `null` | heróis na galeria (O6) |
| `mapa` | `0`, `1`, `2` | telão das missões com as artes de duelo (O7); `2` mostra também as insígnias |
| `fx` | `nervoso`, `holo`, `glitch`, `vozfalsa`, `alarme`, `central` | suor, transmissão da Isca, Camaleão, carimbo, alarme, fundo da Central |

Na fala: `a` dá o nome do arquivo de áudio e `radio: "esq"`/`"dir"` mostra o comunicador da Lupa. Outros tipos de trecho: `juramento`, `aceite` e `hub` (Central de Missões).

Na **Missão 4** (estado-base `EP`, em roteiro-m2a4.js; a Missão 3 usa o estado-base `M3`, descrito na sua seção) o palco usa os cenários da Missão 1 e estes campos:

| Campo | Valores | Efeito |
| --- | --- | --- |
| `bg` | `office`, `roof`, `central`, `phone`, `dark` | cenário (corredor e casa do protocolo-seguro viram `office` e `phone`) |
| `atores` | `[{ id, lado, pose?, escala? }]` | elenco em cena: ids `lupa`, `chave`, `guardiao`, `eco`, `forca`, `vazamento`, `camaleao`; lados `esquerda`, `meio-esquerda`, `centro`, `meio-direita`, `direita`; poses `derrotado`, `evaporando` |
| `tela` | `{ tipo, … }` ou `null` | tela sobreposta: `senha`, `tentativas`, `push`, `chamada`, `chat`, `planilha`, `alerta`, `aviso`, `telao`, `canal` |
| `revelar` | 0 a N | quantos passos do `telao` já apareceram |
| `fx` | `tremer`, `stamp` (com `selo: "Nome"`), `badge` (com `insignia: "guardiao"`/`"eco"`; a da Chave-Mestra é `INSIGNIAS.chave`), `rewind` | efeitos |

Trechos novos: `abertura` (cartão da missão), `classificar` e `pistas` (desafios), além dos `decision` (com `telaSpec`, que mostra a tela ao lado das opções), `quiz` (com `fim`) e `end` de sempre. Missões sem voz gravada (fora de `AUDIO_GRAVADO`) avançam pelo tempo de leitura e a legenda traz o nome de quem fala.

`renderStage()` só redesenha a arte quando o estado muda. Cada fala toca `assets/audio/<trecho>_<nn>_<voz>.mp3` (ou o arquivo em `a`); quando o áudio termina, o player avança sozinho, se o avanço automático estiver ligado. A legenda mostra `fmt(texto)`, com o nome do cliente.

## Gamificação

- **XP** (`XP` em roteiro.js, motor em progresso.js): `PROG.ganhar(chave, xp, motivo)` soma uma única vez por chave (rever não acumula), mostra o aviso "+XP" com som de moeda e anuncia promoções. Decisões dão XP pela opção (`xp`, `motivo`, `conq`, `reflexo` em cada opção).
- **Patentes** (`PATENTES`): Recruta, Cadete (a Missão 0 inteira já dá), Agente, Sentinela (1100 XP) e Sentinela de Elite (2800 XP, só com as quatro missões quase perfeitas; cada missão perfeita rende de 750 a 800 XP).
- **Conquistas** (`CONQUISTAS`): Recruta Sentinela, Olho Vivo, Caçador de Pistas, Direto na Fonte, Reflexo Rápido (decisão do SMS em menos de 5 s), Gabarito, Insígnia da Lupa; por missão ainda há a insígnia do herói, o selo de cada decisão certa (Frase de Ferro, Segunda Trava, Só o Necessário, Canal Certo, Outro Canal, Porta Certa), Olhos de Guardião (caça sem erros) e Válvula Fechada e o Esquadrão Completo (as quatro insígnias).
- **Quiz:** sequência a partir de 3 acertos seguidos dá bônus; estrelas por missão (3 com 5 acertos, 2 com aprovação). Cada missão tem 5 perguntas (`QUIZES[n]`) e as opções saem em ordem aleatória.
- **Central de Missões** (`hub`): patente, barra de XP, cartões de `MISSOES` com a arte de duelo meio escura (concluída, liberada, bloqueada, em breve) e quadro de conquistas. Fundo: `bg_comando.jpg` (salão vazio). Arte de duelo: `dueloHTML()` em cenas.js, imagens `assets/img/duelo_1..4.jpg` (fontes em `referencias/duelos/`, prompts em `docs/prompts-duelos.md`, `npm run quadros:preparar` liga novas). Escurecida pelo estado: liberada meio escura, bloqueada escura e desfocada (herói secreto), vencida colorida com selo "VENCIDO". Layout de referência: `referencias/duelos/prints/`.
- **Progresso salvo:** `cmi.suspend_data` no LMS (JSON curto: ~350 caracteres só com a Missão 1 e ~1,1 mil com as quatro; limite do SCORM 1.2: 4096) ou localStorage fora dele. Quem já fez a Missão 0 entra direto pela Central.
- **Resultado no LMS** (`registrarScorm()`, chamado em `renderEnd()`): o pacote é um só, então o status fica `incomplete` até as quatro missões serem aprovadas (4 de 5 acertos em cada quiz); aí vira `passed`, com a média dos quizzes (0 a 100) em `score.raw`. Reprovar num quiz não grava `failed`, porque dá para refazer. XP não entra na nota. Com 4 missões o `suspend_data` chega a ~1,1 mil caracteres.

## Regras que não podem quebrar

1. **White label:** nada de nome, logo ou cor do cliente dentro de imagem, vídeo ou áudio. Tudo entra pelo player (`CONFIG`, `fmt`, `.sign`). O áudio diz "empresa".
2. **SCORM 1.2:** manter `SCORM.init`, a gravação de nota/status/tempo (`registrarScorm()`, chamado em `renderEnd()`) e o `LMSFinish` no `pagehide`. Todo arquivo novo precisa ficar dentro de `src/` ou `assets/` para o build incluir no manifesto.
3. **Sem dependência externa em tempo de execução**, além das fontes do Google, que têm fallback. Bibliotecas de animação devem ir como arquivo local em `src/vendor/` (ex.: GSAP), nunca por CDN, porque intranets costumam bloquear.
4. **Funciona sem animação:** com `prefers-reduced-motion`, o player deve mostrar as cenas estáticas, como hoje.
5. **Celular:** em tela estreita, a cena fica no topo e os cartões abaixo (media query em player.css). Nada pode gerar rolagem horizontal.
6. **Tamanho:** o pacote hoje tem ~27 MB (Missões 0 a 4). Mantenha abaixo de ~40 MB.
7. **Conteúdo de segurança correto:** o personagem nunca pode ensinar algo inseguro (ex.: entregar um pen drive).

## Missão 2 (v2, 27/nov/2026; arte v2 em 29/nov/2026)

A Missão 2 vem da versão v2 do projeto e usa o motor de "herói em cena": **Chave-Mestra** (herói, recortes `chave_*.png`) × **Força Bruta** (vilã, recortes `forca_*.png`). Em 29/nov/2026 entrou a arte v2 do arquivo `protocolo-seguro-main (1).zip`: **Chave-Mestra v2** (folha de modelo `chave_mestra_folha_modelo_v2.jpg`, poses v2 e `chave_tresquartos_d.png`, o espelho que olha para a direita, usado no escritório) e as 8 poses v2 da **Força Bruta** com rostos v2 (folhas `forca_bruta_poses_a_v2.jpg`/`_b_v2.jpg` e `forca_bruta_rostos_v2.jpg`; recortes em `referencias/personagens/recortes_v2/` e `recortes_v2_forca/`, gerados por `npm run recortar`; passo a passo em `docs/prompts-melhoria-m2.md`). As âncoras e escalas por pose em `missao2.js` e os brilhos em `missao2.css` seguem a v2; os efeitos (`forca_fx_*`) ainda são os da v1. A versão anterior (v1) ficou em `_backup-ep2-antes-do-arquivo-de-hoje/`, na pasta acima do projeto.

Na fala (`set`): `heroi: "chave"` + `heroiPose` (aponta, cruzado, escudo, token, comemora, pensa; atuação `.act-chave-<pose>`), `cara` (expressão no comunicador; sem ela a boca mexe), `vilao: "forca"` + `vilaoPose` (aquece, soco, insiste, comemora, le, reverencia, furiosa, ameaca), `caraVilao`, `fxVilao` (`"soco"`/`"racha"`), `term` (terminal da sala escura, `TERMINAIS`), `senha`/`digitar` (tela de nova senha), `pushes` (pedidos de login). Na fala também: `radio: "dir"` mostra o comunicador do herói (`st.radioHeroi`) e `impacto: true` dá um tranco de câmera. O estado-base é `M2` (zera atores/tela das Missões 3 e 4). Cenários próprios: `FUNDOS.m2` (`bg_*_m2.jpg`), câmeras em `CAMERAS_MISSAO`, transição `glitch` em `TRANSICOES_MISSAO`, pré-carga em `IMAGENS_MISSAO`. Pontos de extensão do motor que ela usa: `HEROIS`, `TERMINAIS`, `FUNDOS`, `INSIGNIAS` (cenas.js), desafio de classificar em lista (`renderClassificarLista`, trecho `classificar` com `cats`; o das Missões 3 e 4 usa `grupos`), `timeoutTag`/`timeoutTxt` e `reflexo: "<conquista>"` nas decisões. A Trava (herói antigo da Missão 2) saiu: o herói é a Chave-Mestra, como nos cartões de duelo.

Falta: quadros por fala (a Missão 2 usa herói e vilão sobre cenário, não o quadrinho animado).

## Missão 3 (Episódio 3 de outubro/2026, recuperada em 29/nov/2026)

A Missão 3, "O Vazamento" (LGPD e dados), é o Episódio 3 produzido em outubro/2026: **Guardião** (herói) contra o **Vazamento** (a gosma), com 18 imagens aprovadas (`assets/img/m3`, 14 cenas e 4 cenários do prédio), 40 vozes gravadas (`assets/audio/m3_*`), sons do Vazamento (`assets/sfx/vazamento_*`) e dois jogos: a **caça aos dados** expostos (lanterna do Guardião) e a **válvula** (clicar e segurar 2 s). Ela estava só no projeto antigo de `Downloads` (`esquadrao-sentinela-projeto` e `episodio3_missao3_vazamento`) e foi portada para o motor atual como módulo próprio: `src/js/missao3.js` e `src/css/missao3.css`. A versão provisória em SVG (`e3_*`) que ocupava o lugar dela saiu de `roteiro-m2a4.js`; uma cópia está em `_backup-antes-recovery-ep3/` (na pasta acima do projeto).

Trechos: `m3_abertura` (cartão da missão), `m3a`, `m3d1` (decisão do e-mail) com `m3b_a/b/c`, `m3c` (as 4 regras), `m3caca`, `m3e`, `m3d2` (decisão rápida do WhatsApp, 10 s) com `m3f_a/b`, `m3g` (e se eu errar), `m3h`, `m3valvula`, `m3i`, `m3quiz`, `m3fim`. O estado-base é `M3` (`bg: "m3"`) e o palco usa estes campos: `img` (cena em `assets/img/m3/`), `fx` (`gosma`, `alerta`, `reservatorio`, `valvula`, `tremor`, `bolha`, `glitch`, `stamp`, `rewind`, `badge`), `hora` (letreiro de tempo), `regra` (cartão da lição: `"dados"`, 1 a 4, `"todas"`), `passo` e `canal` (telão da Central), `selo` (texto do carimbo, sem o prefixo "Selo conquistado:"), `titulo` e `screen` (`m3email`, `m3enviado_a/b/c`, `m3zap`, `m3copias`, `m3resposta`). Na fala: `a` (arquivo de voz), `pausa` (ms de cena antes da voz), `sfx`, `bip` e `vaz` (som do Vazamento), e `depois` pode ser uma lista `{ set, em | ms, sfx?, bip?, vaz? }`. As decisões da Missão 3 usam `fixa: true` (opções na ordem do roteiro) e o quiz lê a explicação em voz alta (`a` em cada pergunta de `QUIZ_M3`). A câmera das cenas sem entrada em `CAMERAS_MISSAO` é sorteada pelo nome (`camQuadro`), e a troca de ambiente do prédio usa a transição `gosma` (`transicaoM3` + `AMBIENTE_M3`). Conquistas: Só o Necessário, Canal Certo, Olhos de Guardião, Válvula Fechada e a Insígnia do Guardião. `CONFIG.canalIncidente` e `CONFIG.contatoDPO` (opcionais) alimentam o telão "Errou? Avise na hora"; sem eles usa `contatoAlternativo` e `dpo@<dominioOficial>`. `npm run missao3:preparar` refaz a mídia a partir de `referencias/missao3`.

## Missão 4 (vinda do protocolo-seguro, 19/nov/2026)

Roteiro, decisões, desafios e quizzes da Missão 4 (e o quiz da 3, hoje substituído por `missao3.js`) vieram da pasta `protocolo-seguro` (outro player, mais simples) e foram convertidos para o motor deste projeto: `src/js/roteiro-m2a4.js`. Detalhes, linha do tempo da história e pendências em `docs/missoes-2-a-4.md`. O conteúdo ainda precisa da aprovação final do cliente.

Pendências conhecidas:
- **Arte provisória:** o Eco e o Camaleão são figuras SVG (`elenco.js`); só a Lupa, a Chave-Mestra e o Guardião (Missão 3) têm arte aprovada em cena. O cartão de duelo da Missão 4 (`assets/img/duelo_4.jpg`) mostra heróis da bíblia antiga (Radar e Contraprova), que ainda não batem com o Eco do roteiro. Decidir qual nome vale e ajustar `MISSOES.heroi`, `NOME_FALA`/`ELENCO` (elenco.js) e as falas, ou regerar o duelo. A versão v2 da Missão 4 (Eco e Contraprova animados, com voz) existe na pasta `protocolo-seguro-main` do diretório pai e ainda não foi integrada.
- **Sem voz gravada (usa a voz do navegador):** enquanto uma missão não está em `AUDIO_GRAVADO`, o player fala com a voz pt-BR do navegador (`sintetizar()` em player.js: feminina/masculina por personagem, tom e ritmo próprios) e avança quando a fala termina. As falas da Missão 4 estão em `docs/narracao-missoes-3-e-4.csv` (nome do mp3 na primeira coluna). Gravou a missão? Salve os mp3 em `assets/audio/` e inclua o número dela em `AUDIO_GRAVADO` (roteiro.js).
- **Sem quadros:** a Missão 4 usa personagens sobre cenário, não o quadrinho animado da Missão 1.

## Roteiro de animação (backlog)

Faça em ordem. Cada etapa precisa deixar o módulo funcionando e testado.

**Direção atual (06/out/2026):** a série terá vários episódios, cada um com **personagens novos** (Lupa e Isca são só do episódio 1); o pacote entregue hoje é um só, com as Missões 0 a 4 (`npm run build:scorm`); a abertura de série (`MISSOES` em roteiro.js, mostrada na abertura e na Central de Missões). Vídeo de IA (Flow/Veo) foi testado e descartado: os personagens mudam de cara entre clipes. **Formato escolhido: quadrinho animado.** Cada fala traz `set: { quadro: "q_t1_05" }` (e opcionalmente `depois: { quadro: ... }`, aplicado no meio da fala); as imagens aprovadas ficam em `referencias/cenas/` e `npm run quadros:preparar` comprime para `assets/img/quadros/` e atualiza `QUADROS_PRONTOS` em cenas.js. Fala sem quadro pronto mostra a ilustração animada. Prompts das imagens: `docs/prompts-animacao.md`. O suporte a vídeo (clipes por fala, `CONFIG.clipes`, `CONFIG.videos`, `npm run video:preparar`) foi **removido** em 07/out/2026, junto com os clipes brutos.

**Missão 0 (07/out/2026):** integrada com animação nas 9 cenas (ver `docs/missao0-roteiro.md`). É a versão exclusiva Francal: as cenas e o áudio trazem a marca e a voz do presidente, o que foge da regra 1; para vender a outros clientes falta a versão genérica.

### Etapa 1 · Movimento de câmera e vida no palco (só código) · FEITA
- Câmera lenta em cada cena (zoom de 1.0 a ~1.06 e leve deslocamento) em vez de imagem parada; cortes com transição suave (fade ou wipe) entre cenários.
- Personagens recortados com "respiração" (escala vertical 1.000 a 1.012, ciclo de ~3 s), leve balanço e entrada/saída com movimento.
- Animações por efeito: anzol voando no `hook`, linha se partindo no `cut`, janelas acendendo em sequência no `lights` (já existe, refinar), insígnia girando no `badge`.
- Sugestão: GSAP (arquivo local) com uma timeline por mudança de `S.stage`. Critério: nenhuma cena fica 100% parada; nada pisca nem pula ao trocar de fala.

### Etapa 2 · Personagens articulados (cut-out)
- Separar os personagens em partes (cabeça, tronco, braços, antebraços, capa) a partir das folhas de pose em `referencias/personagens`. Pode-se gerar as partes no Gemini ("mesmo personagem, só o braço direito, fundo transparente") ou recortar num editor.
- Montar cada personagem como grupo de camadas com pivôs (ombro, cotovelo, pescoço) e animar gestos: Lupa erguendo a lupa, apontando, entregando a insígnia; Isca lançando a vara, comemorando, caindo.
- Piscar: camada de pálpebras alternando a cada 3 a 6 s. Boca: 2 ou 3 formas trocando enquanto o áudio da fala toca (usar `VOZ.currentTime` ou um AnalyserNode do Web Audio para a abertura da boca).

### Etapa 3 · Clipes de vídeo gerados por IA (Google Flow / Veo) · DESCARTADA (o código foi removido; mantido aqui só como histórico)
- Testado e rejeitado: os personagens mudavam de cara entre clipes. O formato escolhido é o quadrinho animado (acima).

### Etapa 4 · Acabamento
- Mixagem: abaixar a trilha suavemente durante as falas (já existe em `trilha()`), adicionar ambiência por cenário (escritório, noite na cidade, base).
- Rever legendas e tempos com os áudios regravados (ver abaixo).
- Testar o pacote no SCORM Cloud, no desktop e no celular.

## Áudio

As falas atuais foram cortadas de gravações únicas e alguns cortes ficaram secos; as falas do Isca estão desalinhadas. O plano é regravar no ElevenLabs (modelo Multilingual v2) com os textos de `docs/textos-com-pausas-elevenlabs.txt`, que já trazem `<break time="1.5s" />` entre as falas, e dividir com:

```bash
npm run audio:dividir -- "LUPA · PARTE 1 de 3 (falas 1 a 12)" audio-bruto/lupa-parte1.mp3
```

O script confere se a quantidade de pausas bate com a de falas antes de gravar em `assets/audio/`. Salve as gravações inteiras numa pasta `audio-bruto/` (fora do pacote e ignorada pelo git). Os blocos da Missão 0 (`M0 · …`) também estão em `scripts/blocos-audio.json`.

**Sincronia voz × legenda (29/nov/2026):** com voz gravada, a legenda só aparece quando a voz começa a tocar (no máximo 1,2 s depois, `playLine` em player.js), e a próxima fala é baixada enquanto a atual toca (`precarregarVoz`, como blob, então não depende do cache do servidor). A pré-carga de imagens (`preCarregarImagens`, animacao.js) é uma fila de duas por vez que espera enquanto a voz atual está carregando; antes, numa intranet de 6 Mbps, a primeira voz chegava 10 s depois da legenda. Animações de tempo fixo devem acompanhar a duração da voz: o terminal da Força Bruta no fim da Missão 1 usa `termAtrasos` na fala (tempos estimados pela energia do áudio `t8_06`, que dura 13,3 s; ajuste se ouvir diferente).

Sons curtos de interface (moeda do XP, sirene, falha do holograma, chiado do rádio) são sintetizados na hora por `bip()` em player.js, sem arquivo.

## Arte

- Estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.
- Lupa: casaco azul-petróleo #2B5F6E, capa âmbar #F2A93B, calça #25324C, óculos redondos, cabelo preto chanel, lupa de cabo de madeira.
- Isca: sobretudo cinza #3B4459, cachecol e faixa do chapéu vermelhos #D84A4A, chapéu cinza #5B6274, vara com anzol de envelope.
- A Força Bruta (vilã do módulo 2): gigante de blocos de teclas, olhos vermelhos; no módulo 1 aparece só a sombra.
- Cenas que ainda faltam gerar (cenário + personagem): ver `docs/cenas-para-gerar.md`. As 3 primeiras já estão em `assets/img/cena01-03.jpg`.

## Como testar uma mudança

1. `npm run dev` e percorrer o módulo pelo botão Personalizar → "Ir direto para um trecho" (M0 a M4); "Zerar XP e progresso" volta à primeira visita.
2. Conferir em 1280×720 e em 390×844 (celular), sem erros no console.
3. `npm run build:scorm` e importar no SCORM Cloud quando mexer em algo que afete o pacote.

## Missões 4 e 5 (portadas do protocolo-seguro em 03/dez/2026)

A Missão 4 antiga (SVG, sem voz) foi **substituída por completo** pela versão do `protocolo-seguro-main`: **Eco** e **Contraprova** (herói e parceiro, `HEROIS.eco`/`contraprova`, o parceiro entra junto em toda cena do Eco) contra o **Camaleão** (recortes, close ao telefone), 49 vozes `c*_*.mp3`, trechos `c1`…`cfim` em `src/js/missao4.js` + `src/css/missao4.css`. A **cena de despedida do esquadrão reunido foi tirada da Missão 4**; ela está no fim da Missão 5 (`i8`, `HEROIS.time`, sem o Guardião, que ainda não tem recorte). A **Missão 5, "O Papagaio"** (IA pública), vem com 47 vozes `i*_*.mp3`, Capitão × Papagaio, trechos `i1`…`ifim` em `missao5.js` + `missao5.css`; `CONFIG.iaOficial` (opcional) dá o nome da IA aprovada. Páginas de teste: `src/missao4.html` e `src/missao5.html`. Diferenças em relação ao protocolo-seguro: o desafio dos sinais é o tipo `pistas4` (para não mexer no `pistas` da Missão 1), o quiz usa `QUIZES[n]` e `fim`, e o texto do resultado vem de `MISSOES` (sem `FINAIS`; a conquista "Gabarito" é a genérica). O mapa da Missão 0 continua com 4 cartões (`n < 5`). O status `passed` no LMS agora exige as cinco missões. `elenco.js`/`missoes.css` ainda têm o Camaleão e o Eco antigos em SVG, sem uso. Backup do projeto antes da troca: `_backup-antes-ep4-ep5/` (pasta acima).

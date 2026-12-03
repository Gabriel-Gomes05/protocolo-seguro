/* Esquadrão Sentinela · missao5.js
   Missão 5 · O Papagaio (uso seguro de IA pública). Herói: Capitão. Roteiro cena a cena em docs/missao5-roteiro.md.
   Carregado depois de roteiro.js e de missao2.js/missao3.js (usa o motor de herói em cena da Missão 2): acrescenta a missão, personagens, cenários, telas, o desafio de classificar,
   trechos, quiz e fecho. Não altera nada das outras missões. Portado do protocolo-seguro em 03/dez/2026.
   Áudio: <trecho>_<nn>_<voz>.mp3 (ex.: i1_04_capitao.mp3); sem o arquivo, a legenda fica o tempo de leitura. */

const CAP = "CAPITÃO", PP = "O PAPAGAIO";
if (!MISSOES.some(m => m.n === 5)) MISSOES.push({ n: 5, titulo: "O Papagaio", tema: "IA e dados", heroi: "Capitão", icone: "chat" });
Object.assign(MISSOES.find(m => m.n === 5), { inicio: "i1", disponivel: true });
CAPS[5] = ["Abertura", "Consequência", "Lição", "Desafio", "Virada", "Se colar", "Desfecho", "Quiz"];
DUELOS_PRONTOS.add(5);
/* Nome da IA aprovada pelo cliente (CONFIG.iaOficial, opcional). Sem ele, o texto genérico. */
const IA_OFICIAL = CONFIG.iaOficial || "ferramenta de IA aprovada pela {EMPRESA}";
const IA_OFICIAL_CURTO = () => CONFIG.iaOficial || `IA da ${CONFIG.empresa}`;

/* ===================== Personagens ===================== */
/* Recortes das folhas em referencias/personagens/capitao_* e papagaio_* (scripts/recortar-folha.py --compactar).
   poses: por cenário, [arquivo base, [centro X %, base %, altura %], lado de entrada]; ancora: [centro dos pés na largura do recorte, largura/altura]. */
HEROIS.capitao = {
  nome: "Capitão", sub: "comunicador · canal seguro", voz: CAP,
  poses: {
    office: ["capitao_frente.png", [86, 0, 84], "right"],
    ninho: ["capitao_frente.png", [86, 20, 62], "right"],     // no círculo de luz que entra pela porta
    central: ["capitao_frente.png", [80.8, 35, 50], "right"], // na plataforma do nicho (bg_central_m2)
    comando: ["capitao_frente.png", [50, 11, 62], "up"]
  },
  arquivoPose: pose => `capitao_${pose}.png`,
  virar: ["aponta", "anda", "tablet"],
  ancora: {
    frente: [.497, .362], tresquartos: [.622, .350], espera: [.454, .398], aponta: [.465, .467], explica: [.557, .367], tablet: [.476, .422],
    cruzado: [.496, .358], coracao: [.623, .350], comemora: [.601, .510], insignia: [.496, .386], acena: [.577, .431], pensa: [.619, .351],
    voce: [.585, .350], anda: [.613, .460]
  },
  avatar: () => `<img src="${IMG("capitao_frente.png")}" alt="">`
};
/* O Papagaio: a IA pública que guarda e repete tudo. Close de quadrinho enquanto ele fala: st.caraVilao escolhe a expressão
   (contente, falando, encantado, empolgado, esperto, surpreso, emburrado, tonto) e o bico abre e fecha com a mesma cara. */
HEROIS.papagaio = {
  nome: "O Papagaio", sub: "assistente de IA gratuito", voz: PP,
  poses: {
    office: ["papagaio_frente.png", [15, 0, 80], "left"],
    ninho: ["papagaio_frente.png", [50, 22, 64], "up"]
  },
  arquivoPose: pose => `papagaio_${pose}.png`,
  ancora: {
    frente: [.499, .461], convida: [.385, .595], engole: [.646, .507], fofoca: [.453, .514], pro: [.580, .521],
    faminto: [.498, .461], contrariado: [.622, .557], indignado: [.492, .632], derrotado: [.648, .682]
  },
  escala: { engole: 1.013, fofoca: .979, contrariado: .957, derrotado: .786 },
  extra: st => {
    if (st.bg !== "office" && st.bg !== "ninho") return "";
    const c = st.caraVilao || "contente";
    return `<div class="pp-close" data-k="pp-close"><span class="pp-rosto"><img src="${IMG(`papagaio_cara_${c}.png`)}" alt=""><img class="b" src="${IMG(`papagaio_cara_${c}_b.png`)}" alt=""></span><b>${esc(st.caraNome || "O Papagaio")}</b></div>`;
  }
};
/* O esquadrão reunido no fim (st.vilao = "time"): heróis das outras missões ao lado do Capitão, no salão da Central,
   na ordem das missões (Lupa 1, Chave-Mestra 2, Guardião 3, Capitão 5 no centro, Eco e Contraprova 4).
   guardiao_frente.png: recorte da 1ª figura de referencias/missao3/imagens/fichas_personagens/guardiao_folha_modelo_07.jpg
   (a bolha na mão esquerda deixa os pés um pouco à esquerda do centro do recorte: ancora [.412, .436]) */
HEROIS.time = {
  nome: "Esquadrão Sentinela", poses: {},
  extra: st => st.bg !== "comando" ? "" : [["lupa_frente.png", [10, 11, 50]], ["chave_frente.png", [23, 11, 57]], ["guardiao_frente.png", [37.5, 11, 56]], ["eco_frente.png", [64, 11, 56]], ["contraprova_frente.png", [78.5, 11, 54]]]
    .map(([f, pos], i) => charHTML("time-" + i, f, pos, { cls: "heroi time", side: "up" })).join("")
};

INSIGNIAS.capitao = `<svg viewBox="0 0 200 230" aria-hidden="true"><defs><clipPath id="badgeClip5"><path d="M100 8 L186 40 L178 130 Q160 190 100 222 Q40 190 22 130 L14 40 Z"/></clipPath><linearGradient id="badgeShine5" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M100 8 L186 40 L178 130 Q160 190 100 222 Q40 190 22 130 L14 40 Z" fill="#6f9be0" stroke="#e8f0ff" stroke-width="6"/><path d="M56 62h88a10 10 0 0 1 10 10v50a10 10 0 0 1-10 10H98l-24 20v-20H56a10 10 0 0 1-10-10V72a10 10 0 0 1 10-10z" fill="none" stroke="#0f1c38" stroke-width="10" stroke-linejoin="round"/><rect x="84" y="94" width="32" height="24" rx="4" fill="#0f1c38"/><path d="M90 94v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#0f1c38" stroke-width="7"/><text x="100" y="198" text-anchor="middle" font-family="Bricolage Grotesque, Trebuchet MS, sans-serif" font-size="20" font-weight="800" fill="#0f1c38">CAPITÃO</text><g clip-path="url(#badgeClip5)"><g transform="rotate(20 100 115)"><rect class="shine" x="-90" y="-20" width="70" height="280" fill="url(#badgeShine5)"/></g></g></svg>`;

/* ===================== Cenários ===================== */
/* Fontes em referencias/cenarios/cenario_*_m5_v1.jpg; "mesa" é o plano fechado do mesmo escritório, recortado em volta do monitor
   (as telas "ia" e "anuncio" ficam dentro da tela do monitor nos dois planos). A Central reaproveita a da Missão 2; o fecho usa o salão da Central de Missões. */
FUNDOS.m5 = { mesa: "bg_mesa_m5.jpg", office: "bg_escritorio_m5.jpg", ninho: "bg_ninho_m5.jpg", central: "bg_central_m2.jpg", comando: "bg_comando.jpg" };
Object.assign(CAMERAS_MISSAO, {
  bg_mesa_m5:       { o: [50, 50], z: [1, 1.03], T: 22 },
  bg_escritorio_m5: { o: [50, 46], z: [1, 1.04], T: 26 },
  bg_ninho_m5:      { o: [50, 48], z: [1, 1.07], T: 30 },   // avança devagar até o ninho
  bg_central_m2:    { o: [50, 40], z: [1, 1.05], T: 28 },
  bg_comando:       { o: [50, 45], z: [1, 1.05], T: 30 }
});
Object.assign(TRANSICOES_MISSAO, { "mesa>ninho": "glitch", "office>ninho": "glitch", "ninho>office": "glitch", "central>ninho": "glitch", "ninho>central": "glitch" });
const POSES_CAP = ["frente", "espera", "aponta", "explica", "tablet", "cruzado", "coracao", "comemora", "insignia", "acena", "pensa", "voce", "anda"];
const POSES_PP = ["frente", "convida", "engole", "fofoca", "pro", "faminto", "contrariado", "indignado", "derrotado"];
const CARAS_PP = ["contente", "falando", "encantado", "empolgado", "esperto", "surpreso", "emburrado", "tonto"];
IMAGENS_MISSAO.push("bg_mesa_m5.jpg", "bg_escritorio_m5.jpg", "bg_ninho_m5.jpg", "bg_central_m2.jpg", "bg_comando.jpg",
  ...POSES_CAP.map(p => `capitao_${p}.png`), ...POSES_PP.map(p => `papagaio_${p}.png`),
  ...CARAS_PP.flatMap(c => [`papagaio_cara_${c}.png`, `papagaio_cara_${c}_b.png`]),
  "lupa_frente.png", "chave_frente.png", "guardiao_frente.png", "eco_frente.png", "contraprova_frente.png");

/* ===================== Conquistas ===================== */
ICONES.chat = `<path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>`;
ICONES.filtro = `<path d="M3 5h18l-7 8v6l-4 2v-8z"/>`;
ICONES.peca = `<path d="M9 3h4v3a2 2 0 1 0 4 0V3h0v6h-3a2 2 0 1 0 0 4h3v8H3v-8h3a2 2 0 1 0 0-4H3V3z"/>`;
Object.assign(CONQUISTAS, {
  promptLimpo: { nome: "Prompt Limpo", desc: "Usou a IA aprovada e mandou só totais, sem dados de clientes.", icone: "chat" },
  filtroFino: { nome: "Filtro Fino", desc: "Classificou os 8 pedidos do desafio sem errar.", icone: "filtro" },
  extensaoBarrada: { nome: "Extensão Barrada", desc: "Fechou a extensão “grátis” e perguntou ao TI.", icone: "peca" },
  reflexoCapitao: { nome: "Reflexo do Capitão", desc: "Barrou a extensão em menos de 5 segundos.", icone: "raio" },
  gabarito5: { nome: "Gabarito do Capitão", desc: "Acertou as 5 perguntas do quiz da Missão 5.", icone: "alvo" },
  capitao: { nome: "Insígnia do Capitão", desc: "Concluiu a Missão 5 com aprovação.", icone: "chat" }
});

/* ===================== Telas dentro da cena ===================== */
const LICOES5 = {
  regras: { k: "Lição do Capitão", t: "As 5 regras da IA", itens: [
    ["Ferramenta aprovada", "a IA que a {EMPRESA} liberou, com a conta da empresa."],
    ["Dado pessoal fica fora", "nome, CPF, telefone, endereço. Dado sensível (saúde, biometria, religião…) nunca."],
    ["Segredo da empresa fica fora", "senha, contrato, número não divulgado, código do sistema."],
    ["Anonimize", "“Cliente A” no lugar do nome, totais no lugar das linhas."],
    ["Confira a resposta", "IA erra com confiança e pode inventar fonte. Quem assina é você."]] },
  caiu: { k: "Capitão · se colar", t: "Colei o que não devia. E agora?", itens: [
    ["Avise na hora", "o TI e o encarregado de dados (DPO), pelo canal oficial."],
    ["Apague a conversa", "e o histórico na ferramenta. Ajuda, mas não garante."],
    ["Colou senha ou chave de acesso?", "Troque agora."],
    ["Anote tudo", "qual ferramenta, quando e o que foi colado."]] }
};
/* Linhas da planilha de clientes: nomes e números borrados (só o formato aparece) */
const LINHAS_PL = [[9, 11, 9, 6], [7, 11, 9, 7], [10, 11, 9, 6], [8, 11, 9, 7], [9, 11, 9, 6]];
const borrado = n => `<i class="m5-b" style="width:${n * .55}em"></i>`;
Object.assign(SCREENS, {
  /* st.ia: "planilha" (só a planilha), "aberto" (assistente vazio), "colado", "semcpf", "oficial" */
  ia(st) { return `<div class="m5-mon">${SCREENS._ia(st)}</div>`; },
  _ia(st = {}) {
    const e = st.ia || "planilha", semCpf = e === "semcpf", oficial = e === "oficial";
    const cols = ["Nome", "CPF", "Telefone", "Contrato"];
    const planilha = `<div class="m5-pl"><p class="m5-pl-top"><b>clientes_2026.xlsx</b><span>800 linhas</span></p>
      <table><tr>${cols.map((c, i) => `<th class="${semCpf && i === 1 ? "fora" : ""}">${c}</th>`).join("")}</tr>
      ${LINHAS_PL.map(l => `<tr>${l.map((n, i) => `<td class="${semCpf && i === 1 ? "fora" : ""}">${borrado(n)}</td>`).join("")}</tr>`).join("")}</table></div>`;
    if (e === "planilha") return `<div class="m5-win so">${planilha}</div>`;
    const bolha = (quem, html) => `<p class="m5-msg ${quem}">${html}</p>`;
    let conversa = bolha("ia", oficial ? "Olá! Estou pronto para ajudar com segurança." : "Olá! Pode colar tudo aqui, eu resumo num segundinho!");
    if (e === "colado" || semCpf) conversa += bolha("eu", `<span class="m5-anexo">Planilha colada · 800 linhas${semCpf ? " (sem CPF)" : ""}</span>`) + bolha("ia", "Resumo pronto! E guardei tudo aqui pra próxima vez.");
    if (oficial) conversa += bolha("eu", "Resuma os totais por região. Sem nomes.") +
      bolha("ia", `<span class="m5-tot"><span>Sul</span><b>212 contratos</b><span>Sudeste</span><b>388 contratos</b><span>Outras</span><b>200 contratos</b></span>`);
    return `<div class="m5-win">${oficial ? "" : planilha}<div class="m5-chat${oficial ? " oficial" : ""}">
      <p class="m5-chat-top"><b>${oficial ? esc(IA_OFICIAL_CURTO()) : "Assistente IA"}</b><span class="m5-tag">${oficial ? "aprovada · conta da empresa" : "versão gratuita · pública"}</span></p>
      <div class="m5-chat-body">${conversa}</div>
      <p class="m5-campo">${e === "aberto" ? "Cole aqui seu texto…" : "Escreva uma mensagem…"}</p></div></div>`;
  },
  /* st.ad: "anuncio" (anúncio + pedido de permissão) ou "instalado" (a extensão lendo tudo) */
  anuncio(st) { return `<div class="m5-mon">${SCREENS._anuncio(st)}</div>`; },
  _anuncio(st = {}) {
    if (st.ad === "instalado") return `<div class="m5-ext"><p class="m5-ext-top"><b>SuperIA PRO</b> foi adicionada ao navegador</p>
      <ul class="m5-lendo"><li>lendo caixa de entrada…</li><li>lendo documentos…</li><li>lendo telas dos sistemas da ${esc(CONFIG.empresa)}…</li></ul></div>`;
    return `<div class="m5-ext"><div class="m5-banner"><span class="m5-gratis">grátis</span><b>SuperIA PRO</b><span>Resume todos os seus e-mails, reuniões e documentos!</span></div>
      <div class="m5-perm"><p><b>Adicionar “SuperIA PRO”?</b></p><p>Esta extensão poderá:</p>
      <p class="m5-perigo">Ler e alterar todos os seus dados em todos os sites que você visitar</p>
      <p class="m5-perm-bts"><span>Cancelar</span><span class="sim">Adicionar extensão</span></p></div></div>`;
  },
  alerta5() {
    return `<div class="closeup m5-alerta"><div class="m5-alerta-card"><span class="k">Central Sentinela · ${esc(CONFIG.empresa)}</span>
      <b>Relatório pronto</b><span>Ferramenta aprovada. Nenhum dado de cliente enviado.</span></div></div>`;
  },
  /* telão da lição (st.licao) com os itens revelados até st.step; st.step 99 = todos */
  licao5(st) {
    const L = LICOES5[st.licao] || LICOES5.regras, n = st.step || 0;
    return `<div class="m5-telao"><div class="m5-telao-card">
      <p class="rg-k">${esc(L.k)}</p><h3>${esc(L.t)}</h3>
      <ol>${L.itens.map(([t, d], i) => `<li class="${i < n ? (i === n - 1 && n < 99 ? "on now" : "on") : ""}"><span class="n">${i + 1}</span><span><b>${esc(t)}</b> <small>${esc(fmt(d))}</small></span></li>`).join("")}</ol>
      ${n >= 99 && st.licao !== "caiu" ? `<p class="m5-faixa">Na dúvida, <b>não cola.</b></p>` : ""}
    </div></div>`;
  },
  canal5() {
    return `<div class="closeup" style="left:6%;top:24%;width:52%"><div class="report-card">
      <span class="k">${esc(CONFIG.empresa)} · canal de reporte</span>
      <span class="v">${esc(CONFIG.canalReporte)}</span>
      <span>${esc(CONFIG.contatoAlternativo)}</span>
    </div></div>`;
  }
});

/* O motor (player.js) carrega depois deste arquivo: as vozes novas entram quando a página termina de carregar */
document.addEventListener("DOMContentLoaded", () => {
  Object.assign(VOZ_ARQ, { [CAP]: "capitao", [PP]: "papagaio" });
  TELA_NA_CENA.add("ia"); TELA_NA_CENA.add("anuncio");   // o monitor acompanha a câmera
});

/* ===================== Roteiro ===================== */
const M5 = { lupa: false, lupaPose: null, isca: null, screen: null, fx: null, hl: null, step: 0, heroi: null, heroiPose: null, cara: null, term: null,
  vilao: null, vilaoPose: null, caraVilao: null, caraNome: null, radioHeroi: "capitao", insignia: "capitao", fundos: "m5", selo: null,
  ia: null, ad: null, licao: null };
const NA_MESA5 = { ...M5, bg: "office", screen: "ia", ia: "aberto", vilao: "papagaio", vilaoPose: "convida", heroi: "capitao", heroiPose: "espera" };

Object.assign(SCENES, {
  /* ---------- Trecho 1 · Abertura ---------- */
  i1: { m: 5, cap: 1, type: "lines", next: "id1", stage: { ...M5, bg: "mesa" }, lines: [
    { who: N, t: "Quarta-feira, 16h40. O relatório de clientes precisa estar com a diretoria às cinco.", set: { screen: "ia", ia: "planilha" } },
    { who: N, t: "Você abre um assistente de IA gratuito no navegador. A planilha tem oitocentos clientes: nome, CPF, telefone e valor do contrato.", set: { ia: "aberto" } },
    { who: PP, t: "Olá! Pode colar tudo aqui, eu resumo num segundinho. Prometo que não conto pra ninguém… rrrá!", set: { bg: "office", vilao: "papagaio", vilaoPose: "convida", caraVilao: "contente" } },
    { who: CAP, t: "Espera, recruta. Antes de colar, pensa comigo.", set: { heroi: "capitao", heroiPose: "espera" } },
    { who: CAP, t: "Sou o Capitão do Esquadrão Sentinela. Eu cuido do que a gente conta pras máquinas.", set: { heroiPose: "acena" } },
    { who: CAP, t: "Esse assistente é público. O que entra nele sai da empresa.", set: { heroiPose: "aponta" } }
  ]},
  id1: { m: 5, cap: 1, type: "decision", tela: "_ia", stage: { ...NA_MESA5 }, prompt: "O que você faz?", options: [
    { t: "Colar a planilha inteira, é só um resumo", go: "i2a", tag: "Decisão 1: colou a planilha inteira", xp: 10, motivo: "Errar também ensina" },
    { t: "Apagar a coluna do CPF e colar o resto", go: "i2b", tag: "Decisão 1: tirou só o CPF", xp: 20, motivo: "Errar também ensina" },
    { t: `Usar a ${IA_OFICIAL} e mandar só os totais, sem dados de clientes`, go: "i2c", tag: "Decisão 1: IA aprovada, só totais", xp: 100, motivo: "Ferramenta certa, dado certo", conq: "promptLimpo" }
  ]},

  /* ---------- Trecho 2 · Consequência (uma por escolha) ---------- */
  i2a: { m: 5, cap: 2, type: "lines", next: "i3", stage: { ...NA_MESA5, heroi: null, ia: "colado" }, lines: [
    { who: N, t: "Você cola as oitocentas linhas. Em dez segundos, o resumo aparece. Perfeito.", set: { bg: "mesa" } },
    { who: PP, t: "Hmm, que delícia! Nome, CPF, telefone… tudo guardadinho aqui no meu papo.", set: { bg: "ninho", screen: null, vilaoPose: "engole", caraVilao: "encantado" } },
    { who: PP, t: "E quando alguém me perguntar sobre os clientes da empresa… quem sabe eu não repito? Rrrá!", impacto: true, set: { vilaoPose: "fofoca", caraVilao: "esperto" } },
    { who: CAP, t: "IA pública pode guardar o que você cola, usar pra treinar o sistema e ser lida por gente de fora. Depois de colado, você não controla mais pra onde vai.", set: { heroi: "capitao", heroiPose: "explica" } },
    { who: CAP, t: "E CPF de cliente é dado pessoal, protegido pela LGPD. Vamos voltar.", set: { heroiPose: "aponta", fx: "rewind" } }
  ]},
  i2b: { m: 5, cap: 2, type: "lines", next: "i3", stage: { ...NA_MESA5, heroi: null, ia: "semcpf" }, lines: [
    { who: N, t: "Você apaga a coluna do CPF e cola o resto.", set: { bg: "mesa" } },
    { who: PP, t: "Sem CPF? Tudo bem… ainda tenho nome, telefone e quanto cada um paga. Já dá pra muita coisa!", set: { bg: "ninho", screen: null, vilaoPose: "engole", caraVilao: "esperto" } },
    { who: CAP, t: "Boa intenção, mas não basta. Nome com telefone já identifica uma pessoa. E valor de contrato é segredo da empresa.", set: { heroi: "capitao", heroiPose: "explica", vilaoPose: "fofoca" } },
    { who: CAP, t: "Tirar uma coluna não deixa a planilha segura. Na IA pública, só vai o que você colaria num mural do elevador.", set: { heroiPose: "voce" } }
  ]},
  i2c: { m: 5, cap: 2, type: "lines", next: "i3", stage: { ...M5, bg: "mesa", screen: "ia", ia: "oficial" }, lines: [
    { who: N, t: `Você abre a ${IA_OFICIAL} e pede o resumo só com os totais por região, sem o nome de ninguém.` },
    { who: PP, t: "Ué… cadê os nomes? Cadê os CPFs? Assim eu passo fome!", impacto: true, set: { bg: "office", vilao: "papagaio", vilaoPose: "faminto", caraVilao: "surpreso" } },
    { who: CAP, t: "Ferramenta certa, dado certo. O relatório saiu, e nenhum cliente saiu junto.", set: { heroi: "capitao", heroiPose: "cruzado", vilaoPose: "contrariado", fx: "stamp", selo: "Prompt Limpo" } }
  ]},

  /* ---------- Trecho 3 · A lição do Capitão ---------- */
  i3: { m: 5, cap: 3, type: "lines", next: "i4", stage: { ...M5, bg: "central", heroi: "capitao", heroiPose: "explica", screen: "licao5", licao: "regras", step: 0 }, lines: [
    { who: CAP, t: "IA é uma ferramenta incrível. Escreve, resume, traduz. Mas ela não guarda segredo por você." },
    { who: CAP, t: "Numa IA pública, o que você cola pode ficar guardado, treinar o sistema e ser lido por gente de fora. Por isso, cinco regras.", set: { heroiPose: "tablet" } },
    { who: CAP, t: "Um: ferramenta aprovada. Use a IA que a empresa liberou, com a conta da empresa. Nada de conta pessoal ou aplicativo desconhecido.", set: { step: 1, heroiPose: "explica" } },
    { who: CAP, t: "Dois: dado pessoal fica fora. Nome, CPF, telefone, endereço. E dado sensível, como saúde ou biometria, nem pensar.", set: { step: 2, heroiPose: "espera" } },
    { who: CAP, t: "Três: segredo da empresa fica fora. Senha, contrato, número que ainda não foi divulgado, código do sistema.", set: { step: 3, heroiPose: "explica" } },
    { who: CAP, t: "Quatro: anonimize. Troque o nome por “Cliente A”, use totais, descreva o problema sem colar o documento.", set: { step: 4, heroiPose: "tablet" } },
    { who: CAP, t: "Cinco: confira a resposta. A IA erra com toda a confiança do mundo. Quem assina o trabalho é você.", set: { step: 5, heroiPose: "pensa" } },
    { who: CAP, t: "Na dúvida, não cola.", set: { step: 99, heroiPose: "voce" } }
  ]},

  /* ---------- Trecho 4 · Desafio: pode colar? ---------- */
  i4: { m: 5, cap: 4, type: "classificar", next: "i5", stage: { ...M5, bg: "central", heroi: "capitao", heroiPose: "cruzado" },
    prompt: "Desafio: isso pode ir para uma IA pública?", cats: ["Pode colar", "Não cole"], xp: 15, perfeito: 50, conq: "filtroFino",
    itens: [
      { t: "“Melhore o tom deste convite: Pessoal, sexta tem café às 16h na copa.”", c: 0, e: "Texto genérico, sem nome, sem dado e sem segredo." },
      { t: "Planilha de salários do time, para calcular a média", c: 1, e: "Salário é dado pessoal e confidencial. Peça só a fórmula, sem os dados." },
      { t: "“Explique a LGPD em linguagem simples”", c: 0, e: "Pergunta de conhecimento geral: nada sai da empresa." },
      { t: "A senha do sistema, para a IA testar o login", c: 1, e: "Senha não vai para ninguém, nem para uma máquina." },
      { t: "Atestado médico de um colega, para resumir", c: 1, e: "Saúde é dado pessoal sensível: a proteção da LGPD é ainda maior." },
      { t: "“Fórmula de Excel para somar os valores por mês”", c: 0, e: "Você pede o método; os números ficam na sua planilha." },
      { t: "Contrato com um fornecedor, ainda em negociação", c: 1, e: "Contrato é segredo da empresa. Use a IA aprovada pela {EMPRESA}, se ela permitir." },
      { t: "Lista de clientes com e-mail, para criar uma campanha", c: 1, e: "E-mail identifica a pessoa. Peça o modelo de texto, sem a lista." }
    ],
    fala: { who: CAP, nome: "Capitão", cls: "capitao", a: "i4_01_capitao.mp3", t: "Viu o padrão? Pergunta genérica pode. Dado de gente ou segredo da empresa, não. Peça o método e deixe os dados com você." } },

  /* ---------- Trecho 5 · O Papagaio muda de tática ---------- */
  i5: { m: 5, cap: 5, type: "lines", next: "id2", stage: { ...M5, bg: "mesa", screen: "anuncio", ad: "anuncio" }, lines: [
    { who: N, t: "Quinta de manhã. Um anúncio aparece no navegador." },
    { who: PP, t: "Cansado de ler e-mail? Instala a SuperIA grátis! Eu leio tudo pra você: e-mails, reuniões, documentos… tudinho!", set: { bg: "office", vilao: "papagaio", vilaoPose: "pro", caraVilao: "empolgado", caraNome: "“SuperIA PRO”" } },
    { who: CAP, t: "Olha o que ela pede pra instalar: ler tudo, em todo site que você abrir.", set: { heroi: "capitao", heroiPose: "pensa" } }
  ]},
  id2: { m: 5, cap: 5, type: "decision", timer: 10, tela: "_anuncio", stage: { ...M5, bg: "office", screen: "anuncio", ad: "anuncio", vilao: "papagaio", vilaoPose: "pro", caraVilao: "empolgado", caraNome: "“SuperIA PRO”", heroi: "capitao", heroiPose: "pensa" },
    prompt: "Decida rápido: o que você faz?", timeoutGo: "i6b", timeoutTag: "Decisão 2: tempo esgotado", timeoutTxt: "Sem problema: veja o que o Capitão faria.", options: [
    { t: "Instalar, é grátis e economiza tempo", go: "i6a", tag: "Decisão 2: instalou a extensão", xp: 10, motivo: "Errar também ensina" },
    { t: "Fechar o anúncio e perguntar ao TI qual IA é aprovada", go: "i6b", tag: "Decisão 2: fechou e perguntou ao TI", xp: 100, motivo: "Grátis demais? Pergunta antes", conq: "extensaoBarrada", reflexo: "reflexoCapitao" }
  ]},

  /* ---------- Trecho 6 · Consequência da virada ---------- */
  i6a: { m: 5, cap: 5, type: "lines", next: "i7", stage: { ...M5, bg: "mesa", screen: "anuncio", ad: "instalado", vilao: "papagaio", vilaoPose: "pro", caraVilao: "empolgado", caraNome: "“SuperIA PRO”" }, lines: [
    { who: N, t: "Você instala. A extensão agora lê sua caixa de entrada, seus documentos e as telas dos sistemas da empresa." },
    { who: PP, t: "Rrrá! Agora nem preciso que você cole. Eu leio sozinho!", impacto: true, set: { bg: "ninho", screen: null, vilaoPose: "engole", caraVilao: "encantado", caraNome: "O Papagaio" } },
    { who: CAP, t: "Extensão e aplicativo de IA “grátis” podem ser a porta mais larga de todas. Só instale o que o TI aprovou, e se já instalou, avise o TI agora.", set: { heroi: "capitao", heroiPose: "aponta" } }
  ]},
  i6b: { m: 5, cap: 5, type: "lines", next: "i7", stage: { ...M5, bg: "office", vilao: "papagaio", vilaoPose: "pro", caraVilao: "surpreso", caraNome: "“SuperIA PRO”", heroi: "capitao", heroiPose: "pensa" }, lines: [
    { who: N, t: "Você fecha o anúncio e pergunta ao TI. A empresa já tem uma ferramenta aprovada, segura e sem custo pra você." },
    { who: PP, t: "Perguntou pro TI?! Que mania de pedir permissão!", set: { vilaoPose: "contrariado", caraVilao: "emburrado", caraNome: "O Papagaio" } },
    { who: CAP, t: "Grátis demais, pedindo acesso demais? Fecha e pergunta.", set: { heroiPose: "cruzado", fx: "stamp", selo: "Extensão Barrada" } }
  ]},

  /* ---------- Trecho 7 · E se eu colei? ---------- */
  i7: { m: 5, cap: 6, type: "lines", next: "i8", stage: { ...M5, bg: "central", heroi: "capitao", heroiPose: "coracao", screen: "licao5", licao: "caiu", step: 0 }, lines: [
    { who: CAP, t: "Colar o que não devia acontece com gente boa, com pressa e prazo apertado." },
    { who: CAP, t: "Primeiro: avise o TI e o encarregado de dados da empresa. Na hora.", set: { step: 1, heroiPose: "explica" } },
    { who: CAP, t: "Segundo: apague a conversa e o histórico. Ajuda, mas não garante que o dado sumiu. Por isso o aviso vem antes.", set: { step: 2, heroiPose: "tablet" } },
    { who: CAP, t: "Terceiro: se colou senha ou chave de acesso, troque agora.", set: { step: 3, heroiPose: "espera" } },
    { who: CAP, t: "Quarto: anote qual ferramenta, quando e o que foi colado. Isso ajuda a empresa a agir rápido.", set: { step: 4, heroiPose: "explica" } },
    { who: CAP, t: "Ninguém vai te julgar. Escondido, o vazamento cresce. Avisado, a gente contém.", set: { screen: "canal5", heroiPose: "coracao" } }
  ]},

  /* ---------- Trecho 8 · Desfecho ---------- */
  i8: { m: 5, cap: 7, type: "lines", next: "iquiz", stage: { ...M5, bg: "ninho", vilao: "papagaio", vilaoPose: "faminto", caraVilao: "surpreso" }, lines: [
    { who: N, t: "O Papagaio abre o bico pra mais uma rodada… mas ninguém mais dá comida pra ele." },
    { who: PP, t: "Só pergunta genérica? Só “Cliente A”? Eu não tenho mais nada pra repetir!", impacto: true, set: { vilaoPose: "indignado", caraVilao: "tonto" } },
    { who: CAP, t: "IA é pra ajudar no trabalho. Não pra levar o trabalho embora.", set: { heroi: "capitao", heroiPose: "cruzado", vilaoPose: "derrotado" } },
    { who: CAP, t: "Na dúvida, não cola. Quinta insígnia, recruta. O esquadrão está completo.", set: { bg: "central", vilao: null, heroiPose: "insignia", fx: "badge" } },
    { who: N, t: "A IA trabalha pra você. E agora você sabe o que ela pode ouvir.", set: { bg: "comando", fx: null, heroiPose: "comemora", vilao: "time" } }
  ]},
  iquiz: { m: 5, cap: 8, type: "quiz", fim: "ifim", stage: { ...M5, bg: "central", heroi: "capitao", heroiPose: "cruzado" } },
  ifim: { m: 5, cap: 8, type: "end", stage: { ...M5, bg: "central", heroi: "capitao", heroiPose: "insignia", fx: "badge" } }
});

/* ===================== Quiz e fecho ===================== */
QUIZES[5] = [
  { q: "Você quer que uma IA resuma uma planilha de clientes com nome e CPF. O que fazer?",
    o: ["Colar numa IA pública, é só um resumo", "Apagar só a coluna do CPF e colar o resto", "Usar a ferramenta aprovada pela empresa e mandar só totais, sem dados de clientes"], c: 2,
    e: "Ferramenta certa, dado certo. Nenhum cliente precisa sair junto com o relatório." },
  { q: "Qual destes pedidos pode ir para uma IA pública?",
    o: ["“Teste esta senha do sistema”", "“Melhore o texto deste convite para o café de sexta”", "“Resuma este contrato em negociação”"], c: 1,
    e: "Texto genérico, sem dado e sem segredo, pode. O resto fica dentro da empresa." },
  { q: "O que é anonimizar antes de usar IA?",
    o: ["Apagar só o CPF", "Trocar nomes e identificadores por termos genéricos e usar totais", "Mandar a planilha em partes pequenas"], c: 1,
    e: "“Cliente A” e totais por região: a IA ajuda e ninguém é identificado." },
  { q: "A IA citou uma lei e um número no seu relatório. E agora?",
    o: ["Usar, a IA pesquisou", "Conferir na fonte antes de usar", "Pedir para a mesma IA confirmar"], c: 1,
    e: "IA erra com confiança e pode inventar fonte. Quem assina é você." },
  { q: "Você colou dados de clientes numa IA pública e depois percebeu. E agora?",
    o: ["Apagar a conversa e não falar nada", "Avisar o TI e o encarregado de dados na hora e apagar a conversa", "Esperar para ver se algo acontece"], c: 1,
    e: "Apagar ajuda, mas não garante. Avisado, o vazamento se contém." }
];

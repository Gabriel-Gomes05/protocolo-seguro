/* Esquadrão Sentinela · missao3.js
   Missão 3 · O Vazamento (LGPD e dados). Herói: Guardião. Recuperada do Episódio 3 de outubro/2026 (voz gravada, 14 cenas ilustradas,
   caça aos dados e válvula), portada para o motor atual. Roteiro em referencias/missao3/roteiro/missao3_documento_completo.md.
   Carregado por index.html (e por missao3.html, a página de desenvolvimento), depois de missao2.js: acrescenta as telas, as cenas do prédio
   (bg "m3"), os desafios (caca e valvula), o som do Vazamento, os trechos m3a a m3fim e o quiz. Conquistas, XP, MISSOES e AUDIO_GRAVADO ficam em roteiro.js.
   Mídia: assets/img/m3 (18 imagens), assets/audio/m3_<nº>_<voz>.mp3 (40 falas) e assets/sfx/vazamento_*.mp3 (npm run missao3:preparar refaz). */

const G = "GUARDIÃO";   // N (narrador) e K (Camaleão) vêm de roteiro.js

/* Estado-base das cenas da Missão 3 (m3HTML, mais abaixo). img: cena em assets/img/m3/ · hora: letreiro de tempo ("Sexta-feira · 17h45")
   regra: cartão da lição ("dados", 1 a 4, "todas") · passo: passo aceso no telão da Central (1 a 4) · canal: canal de reporte no telão
   selo: texto do carimbo (fx "stamp") · titulo: letreiro da abertura. Os demais campos zeram o que sobrou de outras missões. */
const M3 = { bg: "m3", img: "m3_openspace", screen: null, fx: null, quadro: null, hora: null, regra: null, passo: 0, canal: false, selo: null, titulo: false,
  lupa: false, lupaPose: null, isca: null, hl: null, step: 0, atores: [], tela: null, revelar: 0, heroi: null, heroiPose: null, cara: null, term: null, senha: null,
  pushes: 0, digitar: false, vilao: null, vilaoPose: null, caraVilao: null, fxVilao: null, fundos: null, insignia: null };

Object.assign(ICONES, {
  filtro: `<path d="M3 4.5h18l-7 8.5v6l-4 1.5v-7.5z"/>`,
  balao: `<path d="M4 5.5h16v10H10l-4.5 3.5v-3.5H4z"/><path d="m9 10.5 2 2 4-4"/>`,
  lanterna: `<path d="M9 3h6M10 3v3h4V3M7.5 6h9l-1 13h-7z"/><path d="M12 10v4"/>`,
  valvula: `<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2"/><path d="M12 4v6M12 14v6M4 12h6M14 12h6"/>`
});

/* ===================== Missão 3 (cenas prontas do prédio) ===================== */
/* Trecho 7: os passos do painel da Central */
const PASSOS_M3 = [
  ["Avise na hora", "Canal oficial: TI ou encarregado de dados."],
  ["Conte o essencial", "Que dados, quantas pessoas, para quem, quando."],
  ["Não conserte sozinho", "Não apague provas. Recolheu? Avise mesmo assim."],
  ["Deixe a equipe avaliar", "A empresa decide se comunica titulares e autoridade."]
];
const REGRAS_M3 = [
  ["Só o necessário", "Preciso mesmo disso? Para quê?"],
  ["Só para quem precisa", "Canal aprovado e destinatário lido até o fim."],
  ["Nada à vista", "Saiu da mesa: tela bloqueada, papel recolhido."],
  ["Guardar e descartar direito", "Pasta certa ou triturador. Nunca a lixeira comum."]
];
const TELAS_CENTRO_M3 = new Set(["m3enviado_a", "m3enviado_b", "m3enviado_c"]);   // telas no meio da cena: o fundo escurece

function m3HTML(st, cena) {
  let h = "";
  if (st.screen && TELAS_CENTRO_M3.has(st.screen)) h += `<div class="dim" data-k="dim"></div>`;
  if (st.fx === "gosma") h += `<div class="gosma-fx" data-k="gosma">${[6, 15, 27, 41, 58, 70, 83, 94].map((x, i) => `<i style="left:${x}%;animation-delay:${(i * .23) % 1}s;--h:${8 + (i * 7) % 13}%"></i>`).join("")}</div>`;
  if (st.fx === "alerta") h += `<div class="pulso-vermelho leve" data-k="pulso"></div>`;
  if (st.fx === "reservatorio") h += `<div class="reserv" data-k="reserv"><i></i><i></i><i></i></div>`;
  if (st.fx === "valvula") h += `<div class="alvo-valvula" data-k="alvo"></div>`;
  if (st.fx === "tremor") h += `<div class="tremor" data-k="tremor"></div>`;
  if (st.fx === "bolha") h += `<div class="bolha-brilho" data-k="bolha"></div>`;
  if (st.fx === "glitch") h += `<div class="glitch m3" data-k="glitch"><i style="top:20%"></i><i style="top:52%;animation-delay:.7s"></i><i style="top:78%;animation-delay:1.3s"></i></div>`;
  if (st.hora) h += `<p class="hora" data-k="hora">${esc(st.hora)}</p>`;
  if (st.titulo) h += `<div class="title-ov m3" data-k="titulo"><span>ESQUADRÃO SENTINELA</span><span>Missão 3 · O Vazamento</span></div>`;
  if (st.regra) h += regraHTML(st.regra);
  if (cena === "m3_07") h += passosCentralHTML(st);
  return h;
}
/* No celular, o painel da lição e o da Central descem para baixo da cena (dock), em tamanho legível */
function m3DockHTML(st) {
  if (st.bg !== "m3") return "";
  return (st.regra ? regraHTML(st.regra) : "") + (st.img === "m3_07" ? passosCentralHTML(st) : "");
}
/* Lição (trecho 3): faixa centralizada no alto da cena, acima da cabeça do Guardião.
   Primeiro o que é dado pessoal; depois as 4 regras lado a lado, acendendo uma a uma */
function regraHTML(r) {
  if (r === "dados") return `<div class="m3-painel regras dados" data-k="regra">
    <div><p class="pn-k">Dado pessoal</p><p class="pn-t">Qualquer informação que identifica uma pessoa</p>
      <p class="pn-chips">${["nome", "CPF", "e-mail", "telefone", "endereço", "foto"].map(c => `<span>${c}</span>`).join("")}</p></div>
    <div class="sens"><p class="pn-k">Dado sensível: cuidado extra</p><p class="pn-chips">${["saúde", "religião", "biometria"].map(c => `<span>${c}</span>`).join("")}</p></div></div>`;
  const atual = r === "todas" ? 5 : r;
  return `<div class="m3-painel regras" data-k="regra"><div class="pn-topo"><p class="pn-k">As 4 regras do Guardião</p>${r === "todas" ? `<p class="pn-fecho">Dado de alguém é confiança de alguém.</p>` : ""}</div>
    <ol>${REGRAS_M3.map(([t, d], i) => `<li class="${i + 1 === atual ? "on" : i + 1 < atual || atual === 5 ? "done" : ""}"><b>${i + 1}</b><span><strong>${t}</strong><small>${d}</small></span></li>`).join("")}</ol></div>`;
}
/* Trecho 7: painel à direita do Guardião sentado, com os 4 passos e, no fecho, o canal de incidente do cliente (CONFIG) */
function passosCentralHTML(st) {
  if (st.canal) return `<div class="m3-painel passos canal" data-k="passos"><p class="pn-k">Errou? Avise na hora</p>
    <p class="pn-canal">${esc(fmt(CONFIG.canalIncidente || CONFIG.contatoAlternativo))}</p><p class="pn-dpo">${esc(fmt(CONFIG.contatoDPO || ("Encarregado de dados (DPO): dpo@" + CONFIG.dominioOficial)))}</p>
    <p class="pn-fecho">Incidente avisado cedo é incidente pequeno.</p></div>`;
  return `<div class="m3-painel passos" data-k="passos"><p class="pn-k">Mandou dados para a pessoa errada?</p><p class="pn-t">O que fazer nos minutos seguintes</p>
    <ol>${PASSOS_M3.map(([t, d], i) => `<li class="${i + 1 === st.passo ? "on" : i + 1 < st.passo ? "done" : ""}"><b>${i + 1}</b><span><strong>${t}</strong><small>${d}</small></span></li>`).join("")}</ol></div>`;
}
/* Telas da Missão 3 (e-mail do parceiro, planilha, envio, mensagens no celular). Nomes com "_": versão para o painel de decisão. */
const PLANILHA = [
  ["Ana Lima", "ana.lima@email.com", "123.***.***-01", "(11) 9****-1020", "R. das Flores, 12", "03/05/1988"],
  ["Bruno Reis", "bruno.reis@email.com", "456.***.***-22", "(21) 9****-3344", "Av. Central, 900", "17/11/1975"],
  ["Carla Dias", "carla.d@email.com", "789.***.***-33", "(31) 9****-5566", "R. do Porto, 45", "29/02/1992"]
];
const COLUNAS = ["Nome", "E-mail", "CPF", "Telefone", "Endereço", "Nascimento"];
function planilhaHTML() {
  return `<div class="planilha"><div class="pl-bar"><span>clientes_2026.xlsx</span><span>1.240 linhas</span></div>
    <table><thead><tr>${COLUNAS.map(c => `<th>${c}</th>`).join("")}</tr></thead>
    <tbody>${PLANILHA.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}<tr class="mais"><td colspan="6">… mais 1.237 clientes</td></tr></tbody></table></div>`;
}
function emailParceiroHTML() {
  return `<div class="mail">
    <div class="mail-bar"><span>Caixa de entrada</span><span class="mono">17:48</span></div>
    <div class="mail-head"><div><b>De:</b> Campanhas &lt;contato@parceiro-exemplo.net&gt;</div><div class="subj">Lista para a promoção de sexta</div></div>
    <div class="mail-body"><p>Oi! Para disparar a promoção ainda hoje, pode me mandar a lista de clientes? Preciso <b>só do nome e do e-mail</b> de cada um.</p><p>Obrigado!</p></div>
  </div>`;
}
/* Mensagem enviada (consequência de cada escolha da decisão 1): para quem foi, por onde e com quais colunas */
function enviadoHTML(tipo) {
  const certo = "contato@parceiro-exemplo.net";
  const para = tipo === "a"
    ? `<span class="m3-mk ruim">contato@parceir<u>a</u>-exemplo.net</span><span class="m3-tag ruim">autopreenchido · não é o parceiro</span>`
    : `<span class="m3-mk${tipo === "c" ? " bom" : ""}">${certo}</span>${tipo === "c" ? `<span class="m3-tag bom">conferido até o fim</span>` : ""}`;
  const col = { a: [1, 1, 1, 1, 1, 1], b: [1, 1, 0, 1, 1, 1], c: [1, 1, 0, 0, 0, 0] }[tipo];
  const chips = COLUNAS.map((c, i) => {
    if (!col[i]) return tipo === "b" && i === 2 ? `<span class="col fora">${c} · removido</span>` : "";
    return `<span class="col ${i < 2 ? "ok" : "amais"}">${c}${i < 2 ? "" : " · a mais"}</span>`;
  }).join("");
  const arq = { a: "clientes_2026.xlsx", b: "clientes_sem_cpf.xlsx", c: "clientes_promocao.xlsx" }[tipo];
  const fecho = { a: "6 colunas e 1.240 clientes para quem pediu 2 colunas, no endereço errado.", b: "Sem CPF, mas ainda com 3 colunas que ninguém pediu.", c: "Só o necessário, só para quem precisa." }[tipo];
  return `<div class="closeup m3-centro"><div class="mail enviado ${tipo}">
    <div class="mail-bar"><span>Mensagem enviada · ${tipo === "c" ? "e-mail corporativo, canal aprovado" : "e-mail"}</span><span class="mono">17:52</span></div>
    <div class="mail-head"><div class="m3-para"><b>Para:</b> ${para}</div><div class="subj">Re: Lista para a promoção de sexta</div></div>
    <div class="mail-body"><p class="anexo"><span class="attach">${arq}</span></p><p class="cols">${chips}</p><p class="m3-fecho ${tipo === "c" ? "bom" : "ruim"}">${fecho}</p></div>
  </div></div>`;
}
const zapCabeca = `<div class="ph-head zap">Colega<small>app de mensagens pessoal</small></div>`;
const zapPedido = `<div class="bubble">Oi! Me passa a lista de clientes aqui rapidinho? Preciso mostrar pro diretor amanhã cedo. Manda por aqui mesmo, é mais fácil.</div>`;

/* Insígnia do Guardião (Missão 3): verde-água, gota contida na bolha */
const BADGE_GUARDIAO = `<svg viewBox="0 0 200 230" aria-hidden="true"><defs><clipPath id="badgeClipG"><path d="M100 8 L186 40 L178 130 Q160 190 100 222 Q40 190 22 130 L14 40 Z"/></clipPath><linearGradient id="badgeShineG" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><path d="M100 8 L186 40 L178 130 Q160 190 100 222 Q40 190 22 130 L14 40 Z" fill="#3fc9ac" stroke="#e8fff8" stroke-width="6"/><circle cx="100" cy="100" r="46" fill="#e8fff8" fill-opacity=".35" stroke="#0b3a33" stroke-width="7"/><path d="M100 66 C100 66 124 92 124 108 a24 24 0 0 1 -48 0 C76 92 100 66 100 66z" fill="#0b3a33"/><text x="100" y="194" text-anchor="middle" font-family="Bricolage Grotesque, Trebuchet MS, sans-serif" font-size="20" font-weight="800" fill="#0b3a33">GUARDIÃO</text><g clip-path="url(#badgeClipG)"><g transform="rotate(20 100 115)"><rect class="shine" x="-90" y="-20" width="70" height="280" fill="url(#badgeShineG)"/></g></g></svg>`;
INSIGNIAS.guardiao = BADGE_GUARDIAO;

/* Telas da Missão 3 (as funções ficam no bloco "Missão 3", acima) */
Object.assign(SCREENS, {
  m3email() { return `<div class="closeup m3-esq">${emailParceiroHTML()}</div><div class="closeup m3-dir">${planilhaHTML()}</div>`; },
  _m3email() { return `<div class="m3-dec">${emailParceiroHTML()}${planilhaHTML()}</div>`; },
  m3enviado_a() { return enviadoHTML("a"); },
  m3enviado_b() { return enviadoHTML("b"); },
  m3enviado_c() { return enviadoHTML("c"); },
  m3zap() { return `<div class="closeup m3-fone">${SCREENS._m3zap()}</div>`; },
  _m3zap() { return `<div class="phone-ui">${zapCabeca}<div class="ph-body"><div class="ph-time">Sexta, 21:02</div>${zapPedido}</div></div>`; },
  m3copias() {
    const copias = ["Backup na nuvem", "Galeria do celular", "Celular emprestado", "Grupo errado"];
    return `<div class="closeup m3-fone"><div class="phone-ui">${zapCabeca}<div class="ph-body"><div class="ph-time">Sexta, 21:03</div>
      <div class="bubble eu"><span class="attach">clientes_2026.xlsx</span></div>
      <div class="copias">${copias.map((c, i) => `<span style="animation-delay:${.5 + i * .55}s">${c}</span>`).join("")}</div>
      <p class="sem-volta">Fora da empresa: ninguém rastreia nem apaga.</p></div></div></div>`;
  },
  m3resposta() {
    return `<div class="closeup m3-fone"><div class="phone-ui">${zapCabeca}<div class="ph-body"><div class="ph-time">Sexta, 21:02</div>${zapPedido}
      <div class="bubble eu">Te mando pelo e-mail da empresa agora.</div><p class="canal-ok">Canal oficial: com registro e controle de acesso.</p></div></div></div>`;
  }
});

/* ---------- Missão 3: desafio e quiz ---------- */
/* Caça aos dados expostos (trecho 4), no cenário do open space. area: [esquerda, topo, largura, altura] em % da cena, medidas na arte
   (referencias/missao3/imagens/cenarios/openspace_b_03.jpg). adesivo: o objeto não está na arte; o player desenha por cima. */
const DADOS_EXPOSTOS = [
  { k: "folhas", nome: "Folhas esquecidas na impressora", rotulo: "Folhas na impressora", frase: "Papel na impressora é papel à vista de todo mundo.", a: "m3_14_guardiao.mp3", area: [66, 68, 10, 19] },
  { k: "planilha", nome: "Planilha de clientes aberta numa mesa vazia", rotulo: "Planilha aberta", frase: "Saiu da mesa? Bloqueia a tela.", a: "m3_15_guardiao.mp3", area: [4.5, 79.5, 12, 16] },
  { k: "postits", nome: "Post-its com dados colados no monitor", rotulo: "Post-its com dados", frase: "Dado em post-it é dado que qualquer um lê.", a: "m3_16_guardiao.mp3", area: [17.5, 81.5, 12.5, 12] },
  { k: "pasta", nome: "Pasta aberta na sala de reunião", rotulo: "Pasta aberta", frase: "Reunião acabou? Leve os papéis com você.", a: "m3_17_guardiao.mp3", area: [79.5, 70.5, 10.5, 11], adesivo: true }
];
const CACA_FIM = { a: "m3_18_guardiao.mp3", t: "Repara: nenhum desses dados foi roubado. Foram esquecidos. O Vazamento quase nunca arromba a porta. Ele espera alguém deixar aberta." };

/* a: o Guardião lê a explicação depois da resposta */
const QUIZ_M3 = [
  { q: "Um fornecedor vai enviar um comunicado por e-mail aos clientes e pede a lista. O que você envia?",
    o: ["A planilha inteira, por garantia", "Só nome e e-mail", "Nome, e-mail e CPF"], c: 1,
    e: "Dado a mais é gosma a mais; leve só o necessário para a finalidade.", a: "m3_35_guardiao.mp3" },
  { q: "Antes de enviar um arquivo com dados de clientes, o que você confere?",
    o: ["O endereço completo do destinatário, sem confiar só no autopreenchimento", "Se o nome do arquivo está organizado", "Se o anexo está compactado"], c: 0,
    e: "O autopreenchimento sugere, quem confirma é você.", a: "m3_36_guardiao.mp3" },
  { q: "Uma colega pede a lista de clientes pelo WhatsApp pessoal, “só dessa vez”. O melhor caminho é:",
    o: ["Mandar, é colega", "Mandar só metade", "Combinar o envio pelo canal oficial da empresa"], c: 2,
    e: "Fora do canal oficial a empresa perde o controle do dado.", a: "m3_37_guardiao.mp3" },
  { q: "Qual destes costuma exigir cuidado extra, por ser dado sensível?",
    o: ["A informação de saúde de um cliente", "O ramal de um setor", "O nome de um prédio"], c: 0,
    e: "Saúde, religião e biometria pedem mais cuidado do que um simples nome.", a: "m3_38_guardiao.mp3" },
  { q: "Você enviou um arquivo com dados para a pessoa errada. A primeira coisa a fazer é:",
    o: ["Esperar para ver se ela avisa", "Apagar o e-mail e esquecer", "Avisar na hora o canal oficial e contar o que foi enviado"], c: 2,
    e: "Incidente avisado cedo é incidente pequeno.", a: "m3_39_guardiao.mp3" }
];
QUIZES[3] = QUIZ_M3;

/* ===================== Som do Vazamento ===================== */
/* O Vazamento não fala: ri, borbulha e soluça. Toca assets/sfx/vazamento_<nome>.mp3 (prompts em docs/prompts-sons-vazamento.md);
   enquanto o arquivo não existir, toca o borbulhar sintetizado. */
const SONS_VAZAMENTO = new Set(["risada", "risada_eco", "risada_grave", "risadinha", "soluco"]);   // sons já gravados; a lista é mantida por: npm run missao3:preparar
function vazamento(nome) {
  if (!S.som) return;
  if (!SONS_VAZAMENTO.has(nome)) { bip("gosma"); return; }
  try {
    const a = new Audio(CONFIG.midia + "sfx/vazamento_" + nome + ".mp3");
    a.volume = .8;
    a.onerror = () => bip("gosma");
    const p = a.play(); if (p && p.catch) p.catch(() => {});
  } catch (e) { bip("gosma"); }
}

/* ===================== Desafios: a caça aos dados e a válvula ===================== */
/* Missão 3 · desafio: a caça aos dados expostos no open space. A lanterna do Guardião segue o cursor;
   cada achado acende em verde-água e o Guardião comenta (DADOS_EXPOSTOS em roteiro.js). Depois de 3 erros, os que faltam piscam. */
function renderCaca(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("wide");
  S.hs = { found: new Set(), miss: 0 };
  const total = DADOS_EXPOSTOS.length;
  let ultima = null;
  const draw = () => {
    const f = S.hs.found, done = f.size === total;
    const zona = d => {
      const [x, y, w, h] = d.area, achou = f.has(d.k);
      return `<button class="cz${achou ? " found" : ""}${!achou && S.hs.miss >= 3 && !done ? " hint" : ""}" data-k="${d.k}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%" aria-label="${achou ? esc(d.nome) : "Área suspeita"}">${achou ? `<span class="cz-tag">${esc(d.rotulo)}</span>` : ""}</button>`;
    };
    const adesivos = DADOS_EXPOSTOS.filter(d => d.adesivo).map(d => `<div class="pasta-aberta" style="left:${d.area[0] + d.area[2] / 2}%;top:${d.area[1] + d.area[3] * .62}%"><i></i><i></i></div>`).join("");
    $("panel").innerHTML = `
      <p class="prompt">${done ? "Todos os dados expostos encontrados!" : "Desafio: encontre os 4 dados expostos neste escritório."}</p>
      <div class="counter"><span class="dots g">${DADOS_EXPOSTOS.map((_, i) => `<i class="${i < f.size ? "on" : ""}"></i>`).join("")}</span><span class="hint">${f.size} de ${total} · ${XP.pista} XP cada${S.hs.miss ? ` · ${S.hs.miss} erro${S.hs.miss > 1 ? "s" : ""}` : " · sem erros vale bônus"}${S.hs.miss >= 3 && !done ? " · os que faltam estão piscando" : ""}</span></div>
      <div class="caca${done ? " acesa" : ""}" id="caca"><img src="${IMG("m3/m3_openspace.jpg")}" alt="Open space no fim do expediente, com impressora, mesas, monitores e uma sala de reunião de vidro">${adesivos}<div class="escuro"></div>${DADOS_EXPOSTOS.map(zona).join("")}</div>
      ${done ? `<div class="cap"><span class="who who--guardiao">Guardião</span><p class="line">${esc(CACA_FIM.t)}</p></div>
        <div class="cap-actions"><button class="primary" id="btnNext">Continuar</button></div>`
        : ultima ? `<p class="cz-fala"><b>Guardião:</b> ${esc(ultima.frase)}</p>` : `<p class="hint">Passe a lanterna pelo escritório e clique onde houver dado pessoal à vista.</p>`}`;
    const caca = $("caca");
    caca.onpointermove = e => { const r = caca.getBoundingClientRect(); caca.style.setProperty("--x", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%"); caca.style.setProperty("--y", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%"); };
    caca.onclick = e => {
      const z = e.target.closest(".cz");
      if (z) { achar(z.dataset.k); return; }
      if (!done) { S.hs.miss++; efeito("erro", .35); draw(); }
    };
    if (done) {
      $("btnNext").onclick = () => go(sc.next);
      $("btnNext").focus({ preventScroll: true });
    }
  };
  const achar = k => {
    if (S.hs.found.has(k)) return;
    const d = DADOS_EXPOSTOS.find(x => x.k === k);
    S.hs.found.add(k); ultima = d; efeito("acerto", .45);
    PROG.ganhar("dado:" + k, XP.pista, "Dado exposto encontrado");
    const done = S.hs.found.size === DADOS_EXPOSTOS.length;
    draw();
    if (done) {
      if (!S.hs.miss) { PROG.ganhar("dados-perfeitos", XP.pistasPerfeitas, "Nenhum erro no desafio"); PROG.conquistar("olhos"); }
      S.escolhas.push(`Desafio: 4 dados expostos encontrados${S.hs.miss ? ` (${S.hs.miss} erro${S.hs.miss > 1 ? "s" : ""})` : ", sem erros"}`);
      falar(CONFIG.midia + "audio/" + d.a, () => later(() => falar(CONFIG.midia + "audio/" + CACA_FIM.a, () => trilha(TRILHA_ALTA)), 350));
    } else {
      falar(CONFIG.midia + "audio/" + d.a, () => trilha(TRILHA_ALTA));
      const z = $("panel").querySelector(`.cz[data-k="${k}"]`); if (z) z.focus({ preventScroll: true });
    }
  };
  draw();
}

/* Missão 3 · desfecho: clicar e segurar 2 s para fechar a válvula (mouse, toque ou barra de espaço/Enter).
   Soltar antes devolve o progresso aos poucos: a gosma empurra de volta. */
function renderValvula(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("card");
  const DUR = 2000;
  let p = 0, segurando = false, ultimo = 0, raf = 0, clique = 0, fechada = false;
  $("panel").innerHTML = `
    <p class="eyebrow chamado">Casa de máquinas · ação rápida</p>
    <p class="prompt">Feche a válvula: clique e segure por 2 segundos.</p>
    <div class="valv-wrap"><button class="valvula" id="valv" aria-label="Segure para fechar a válvula" aria-describedby="valvDica">
      <svg viewBox="0 0 120 120" aria-hidden="true"><circle class="v-trilho" cx="60" cy="60" r="54"/><circle class="v-prog" id="valvProg" cx="60" cy="60" r="54" pathLength="100"/>
      <g id="valvRoda"><circle cx="60" cy="60" r="36" class="v-aro"/><path d="M60 24v72M24 60h72M34.5 34.5l51 51M85.5 34.5l-51 51" class="v-raio"/><circle cx="60" cy="60" r="9" class="v-cubo"/></g></svg>
    </button>
    <p class="hint" id="valvDica">Mouse, toque ou barra de espaço. Soltou antes? A gosma empurra de volta.</p></div>`;
  const btn = $("valv"), prog = $("valvProg"), roda = $("valvRoda");
  const pintar = () => { prog.style.strokeDashoffset = String(100 - p * 100); roda.setAttribute("transform", `rotate(${p * 540} 60 60)`); btn.classList.toggle("ativa", segurando); };
  const passo = t => {
    const dt = ultimo ? t - ultimo : 16; ultimo = t;
    if (fechada || !$("valv")) return;
    p = segurando ? Math.min(1, p + dt / DUR) : Math.max(0, p - dt / (DUR * 1.6));
    if (segurando && t - clique > 170) { clique = t; bip("valvula"); }
    pintar();
    if (p >= 1) return fechar();
    if (segurando || p > 0) raf = requestAnimationFrame(passo); else { raf = 0; ultimo = 0; }
  };
  const iniciar = () => { if (fechada) return; segurando = true; if (!raf) { ultimo = 0; raf = requestAnimationFrame(passo); } };
  const soltar = () => { segurando = false; };
  const fechar = () => {
    fechada = true; segurando = false; pintar(); btn.classList.add("fechada"); btn.disabled = true;
    efeito("acerto", .5); bip("bolha"); later(() => vazamento("soluco"), 700);
    PROG.ganhar("valvula", XP.valvula, "Válvula fechada"); PROG.conquistar("valvula");
    S.escolhas.push("Desfecho: fechou a válvula");
    $("panel").querySelector(".prompt").textContent = "Válvula fechada! O Guardião fecha a bolha.";
    later(() => { showOverlay(null); S.stage = { ...S.stage, img: "m3_09", fx: "bolha" }; renderStage(); }, 900);
    later(() => go(sc.next), 2900);
  };
  btn.onpointerdown = e => { e.preventDefault(); try { btn.setPointerCapture(e.pointerId); } catch (_) {} iniciar(); };
  btn.onpointerup = btn.onpointercancel = btn.onlostpointercapture = soltar;
  btn.oncontextmenu = e => e.preventDefault();
  btn.onkeydown = e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); iniciar(); } else if (e.key === " " || e.key === "Enter") e.preventDefault(); };
  btn.onkeyup = e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); soltar(); } };
  btn.onblur = soltar;
  pintar();
  btn.focus({ preventScroll: true });
}
/* O motor (player.js) carrega depois deste arquivo: os tipos de trecho entram quando a página termina de carregar */
document.addEventListener("DOMContentLoaded", () => { RENDER.caca = renderCaca; RENDER.valvula = renderValvula; });

/* ===================== Cenário, câmera e transições ===================== */
/* As cenas da Missão 3 são imagens prontas (bg "m3", st.img = nome do arquivo em assets/img/m3). O resto do palco segue o motor. */
const sceneBaseM3 = sceneParts;
sceneParts = st => {
  if (st.bg !== "m3") return sceneBaseM3(st);
  const cena = st.img || "m3_openspace";
  return { bg: "m3/" + cena + ".jpg", cam: cena, palco: "m3", layers: m3HTML(st, cena) };
};
/* As cenas sem entrada aqui usam um ponto de aproximação sorteado pelo nome (camQuadro, animacao.js) */
Object.assign(CAMERAS_MISSAO, {
  m3_openspace: { o: [50, 40], z: [1, 1.12], T: 32 },      // aproxima da gota no duto
  m3_homeoffice: { o: [28, 30], z: [1, 1.1], T: 30 },
  m3_07: { o: [52, 44], z: [1, 1.035], T: 30 },            // o telão com os passos fica legível
  m3_maquinas: { o: [56, 62], z: [1, 1.08], T: 24 },       // o reservatório
  m3_08: { o: [60, 60], z: [1.01, 1.06], T: 10 },          // tensão: câmera mais nervosa
  m3_14: { o: [64, 70], z: [1, 1.14], T: 34 }              // avança devagar até a silhueta
});
/* Cada cena pertence a um ambiente do prédio. Mudar de ambiente é seguir o duto: a gosma escorre e revela a sala nova.
   transicaoM3 é chamada por tipoTransicao (animacao.js). */
const AMBIENTE_M3 = [[/^m3_(openspace|0[1-4])/, "openspace"], [/^m3_(arquivo|05|11|12)/, "arquivo"], [/^m3_(homeoffice|06|13)/, "casa"], [/^m3_07/, "central"],
  [/^m3_(maquinas|08|09|10)/, "maquinas"], [/^m3_14/, "gancho"]];
const ambienteM3 = bg => { const a = AMBIENTE_M3.find(([re]) => re.test(bg.replace(/^m3\//, ""))); return a ? a[1] : bg; };
function transicaoM3(de, para, deBg, paraBg) {
  if (de !== "m3" || para !== "m3") return null;
  const a = ambienteM3(deBg), b = ambienteM3(paraBg);
  if (a === b) return "fade";
  return a === "gancho" || b === "gancho" ? "dip" : "gosma";   // o gancho do Camaleão entra e sai pelo escuro
}

/* ===================== Roteiro ===================== */
Object.assign(SCENES, {
  /* ---------- Abertura (cartão da missão) ---------- */
  m3_abertura: { m: 3, cap: 1, type: "abertura", next: "m3a", texto: "Sexta-feira, fim de expediente, e uma gosma verde escorre pelos dutos do prédio. Com o Guardião, você decide o que enviar, encontra dados esquecidos e ajuda a conter o Vazamento. Cada boa decisão vale XP.", stage: { ...M3, titulo: true } },

  /* ---------- Missão 3 · O Vazamento (roteiro: referencias/missao3/roteiro/missao3_documento_completo.md) ----------
     a: fala em assets/audio (m3_<nº da fala>_<voz>.mp3) · sfx: efeito (assets/sfx), bip: som sintetizado e vaz: som do Vazamento
     (assets/sfx/vazamento_<nome>.mp3: risada, risadinha, risada_eco, risada_grave, soluco, glup), tocados no início da fala
     pausa: ms de cena antes da voz entrar · depois: lista de mudanças no meio da fala, em ms ("ms") ou em fração da fala ("em") */
  m3a: { m: 3, cap: 1, type: "lines", next: "m3d1", stage: { ...M3, img: "m3_openspace" }, lines: [
    { who: N, a: "m3_00_narrador.mp3", t: "Todo vazamento começa pequeno. Uma gota. Um descuido. Um clique.", pausa: 900 },
    { who: N, a: "m3_01_narrador.mp3", t: "Sexta-feira, quase seis da tarde. O escritório esvazia… e alguma coisa escorre pelo teto.", set: { hora: "Sexta-feira · 17h45" } },
    { who: G, a: "m3_02_guardiao.mp3", t: "Opa. Antes de sair, olha isso. Uma lista de clientes esquecida na impressora: nome, CPF, endereço, telefone. Isso não é só papel. É gente de verdade.", set: { img: "m3_01", hora: null, fx: null } },
    { who: G, a: "m3_03_guardiao.mp3", t: "Prazer, sou o Guardião, do Esquadrão Sentinela. Aqui, quem cuida de dado pessoal é o encarregado de dados, o DPO. No esquadrão, eu sou a versão com capa.", set: { img: "m3_02" } },
    { who: G, a: "m3_04_guardiao.mp3", t: "Você tem a planilha inteira aí. O parceiro pediu pouco. O que você faz?", set: { img: "m3_03", screen: "m3email" }, sfx: "notificacao", pausa: 1400 }
  ]},
  m3d1: { m: 3, cap: 1, type: "decision", fixa: true, tela: "_m3email", stage: { screen: null }, prompt: "O parceiro pediu nome e e-mail. O que você envia?", options: [
    { t: "A planilha inteira, por garantia", go: "m3b_a", tag: "Decisão 1: enviou a planilha inteira", xp: 10, motivo: "Errar também ensina" },
    { t: "A planilha sem a coluna de CPF", go: "m3b_b", tag: "Decisão 1: apagou só o CPF", xp: 30, motivo: "Boa intuição" },
    { t: "Só nome e e-mail, pelo canal aprovado, conferindo o destinatário", go: "m3b_c", tag: "Decisão 1: enviou só o necessário", xp: 100, motivo: "Só o necessário", conq: "necessario" }
  ]},
  m3b_a: { m: 3, cap: 2, type: "lines", next: "m3c", stage: { ...M3, img: "m3_04", fx: "gosma" }, lines: [
    { who: G, a: "m3_05_guardiao.mp3", t: "Acontece com gente muito experiente. Mas olha o que rolou: você mandou muito mais do que o parceiro precisava, e o autopreenchimento trocou o destinatário por outra pessoa. Vamos voltar a fita.",
      vaz: "risada", pausa: 2400, depois: [{ em: .27, set: { img: "m3_openspace", fx: null, screen: "m3enviado_a" } }, { em: .87, set: { fx: "rewind" }, sfx: "rebobinar" }] }
  ]},
  m3b_b: { m: 3, cap: 2, type: "lines", next: "m3c", stage: { ...M3, img: "m3_04", fx: "gosma" }, lines: [
    { who: G, a: "m3_06_guardiao.mp3", t: "Tirar o CPF foi uma boa intuição. Mas sobraram telefone, endereço e data de nascimento, e o parceiro só pediu nome e e-mail. Dado a mais é gosma a mais. Vem comigo que eu mostro por quê.",
      vaz: "risadinha", pausa: 1700, depois: [{ em: .22, set: { img: "m3_openspace", fx: null, screen: "m3enviado_b" } }, { em: .86, set: { img: "m3_04", screen: null } }] }
  ]},
  m3b_c: { m: 3, cap: 2, type: "lines", next: "m3c", stage: { ...M3, img: "m3_02", fx: "stamp", selo: "Só o Necessário" }, lines: [
    { who: G, a: "m3_07_guardiao.mp3", t: "Jogada de mestre, recruta. Só o necessário, só pra quem precisa, e você ainda leu o endereço do destinatário até o fim. Agora deixa eu te mostrar as regras que você acabou de usar.",
      sfx: "acerto", vaz: "glup", pausa: 1600, depois: [{ em: .2, set: { img: "m3_openspace", fx: null, screen: "m3enviado_c" } }, { em: .7, set: { img: "m3_02", screen: null } }] }
  ]},
  m3c: { m: 3, cap: 3, type: "lines", next: "m3caca", stage: { ...M3, img: "m3_05" }, lines: [
    { who: G, a: "m3_08_guardiao.mp3", t: "Dado pessoal é qualquer informação que identifica uma pessoa: nome, CPF, e-mail, telefone, endereço, foto. Alguns pedem ainda mais cuidado, como saúde, religião e biometria. E o Vazamento adora um descuido. São quatro regras:", set: { regra: "dados" } },
    { who: G, a: "m3_09_guardiao.mp3", t: "Só o necessário. Antes de pedir, guardar ou enviar um dado, pergunte: eu preciso mesmo disso? Para quê? Se não souber responder, não leve.", set: { img: "m3_05", regra: 1 } },
    { who: G, a: "m3_10_guardiao.mp3", t: "Só para quem precisa. Compartilhe com quem tem motivo de trabalho, pelo canal aprovado. E leia o endereço do destinatário inteiro antes de enviar: o autopreenchimento erra.", set: { img: "m3_05", regra: 2 } },
    { who: G, a: "m3_11_guardiao.mp3", t: "Nada à vista. Papel esquecido na impressora, tela aberta com planilha de clientes, post-it com dado: tudo isso é gosma esperando para escorrer. Saiu da mesa, bloqueou a tela e recolheu o papel, protegeu.", set: { img: "m3_05", regra: 3 } },
    { who: G, a: "m3_12_guardiao.mp3", t: "Guardar e descartar direito. Documento com dado pessoal vai para a pasta certa ou para o triturador. Nunca para a lixeira comum, nem para o pen drive ou o WhatsApp pessoal.", set: { img: "m3_11", regra: 4 } },
    { who: G, a: "m3_13_guardiao.mp3", t: "Quatro regras, uma ideia: dado de alguém é confiança de alguém. Agora me mostra que você enxerga o que eu enxergo.", set: { img: "m3_12", regra: "todas" } }
  ]},
  m3caca: { m: 3, cap: 4, type: "caca", next: "m3e", stage: { ...M3, img: "m3_openspace" } },
  m3e: { m: 3, cap: 5, type: "lines", next: "m3d2", stage: { ...M3, img: "m3_homeoffice" }, lines: [
    { who: N, a: "m3_19_narrador.mp3", t: "Sexta-feira, nove da noite. O recruta já está em casa, mas o Vazamento não sabe o que é fim de expediente.", set: { hora: "Sexta-feira · 21h" },
      depois: [{ em: .96, set: { screen: "m3zap" }, sfx: "notificacao" }] },
    { who: G, a: "m3_20_guardiao.mp3", t: "O Vazamento mudou de endereço: agora ele escorre até a sala da sua casa. E aí, recruta?", set: { img: "m3_06", hora: null, fx: null, screen: "m3zap" } }
  ]},
  m3d2: { m: 3, cap: 5, type: "decision", fixa: true, tela: "_m3zap", stage: { screen: null }, timer: 10, prompt: "Decida rápido: o que você faz?", timeoutGo: "m3f_b", options: [
    { t: "Mandar, é colega e é para o trabalho", go: "m3f_a", tag: "Decisão 2: mandou pelo app pessoal", xp: 10, motivo: "Errar também ensina" },
    { t: "Não mandar por ali e combinar o envio pelo canal oficial da empresa", go: "m3f_b", tag: "Decisão 2: usou o canal oficial", xp: 100, motivo: "Canal certo", conq: "canal", reflexo: true }
  ]},
  m3f_a: { m: 3, cap: 5, type: "lines", next: "m3g", stage: { ...M3, img: "m3_13", fx: "gosma" }, lines: [
    { who: G, a: "m3_21_guardiao.mp3", t: "Era a colega, era para o trabalho, e mesmo assim a lista saiu do controle da empresa. Num app pessoal ela vai parar em backup de nuvem, em celular emprestado, em grupo errado. Depois, ninguém consegue rastrear nem apagar.",
      vaz: "risada_eco", pausa: 2400, depois: [{ em: .36, set: { img: "m3_homeoffice", fx: null, screen: "m3copias" } }] }
  ]},
  m3f_b: { m: 3, cap: 5, type: "lines", next: "m3g", stage: { ...M3, img: "m3_homeoffice", screen: "m3resposta" }, lines: [
    { who: G, a: "m3_22_guardiao.mp3", t: "Isso! A pressa dela não vira urgência sua. Mesmo dado, canal certo: com registro, com controle de acesso e com jeito de recolher se precisar. E se ela só precisa de um pedaço, manda só o pedaço.",
      vaz: "glup", pausa: 1700, depois: [{ em: .3, set: { img: "m3_06", screen: null } }] }
  ]},
  m3g: { m: 3, cap: 6, type: "lines", next: "m3h", stage: { ...M3, img: "m3_07", fx: "alerta" }, lines: [
    { who: G, a: "m3_23_guardiao.mp3", t: "Agora a parte mais importante. Um dia, com pressa, você vai mandar um arquivo para a pessoa errada. Acontece com todo mundo. O que separa um susto de um desastre é o que você faz nos minutos seguintes:" },
    { who: G, a: "m3_24_guardiao.mp3", t: "Avise na hora, pelo canal oficial, o TI ou o encarregado de dados. Sem vergonha: ninguém vai te crucificar.", set: { passo: 1 } },
    { who: G, a: "m3_25_guardiao.mp3", t: "Conte o essencial: que dados eram, de quantas pessoas, para quem foram e quando.", set: { passo: 2 } },
    { who: G, a: "m3_26_guardiao.mp3", t: "Não tente consertar sozinho. Não apague provas e não peça para a pessoa “esquecer” sem combinar com o time. Se der para recolher a mensagem, tente, mas avise de qualquer jeito.", set: { passo: 3 } },
    { who: G, a: "m3_27_guardiao.mp3", t: "Deixe a equipe avaliar. É a empresa que decide se precisa comunicar os titulares e a autoridade. O seu trabalho é avisar rápido.", set: { passo: 4 } },
    { who: G, a: "m3_28_guardiao.mp3", t: "Incidente avisado cedo é incidente pequeno. O Vazamento conta com o silêncio.", set: { passo: 0, canal: true } }
  ]},
  m3h: { m: 3, cap: 7, type: "lines", next: "m3valvula", stage: { ...M3, img: "m3_maquinas", fx: "reservatorio" }, lines: [
    { who: N, a: "m3_29_narrador.mp3", t: "Tudo que escorreu pelo prédio foi parar no mesmo lugar. E o Vazamento não vai parar sozinho.",
      depois: [{ em: .55, set: { img: "m3_08", fx: "tremor" }, bip: "gosma" }] },
    { who: G, a: "m3_30_guardiao.mp3", t: "Recruta, a válvula! Eu seguro a gosma, você fecha.", set: { img: "m3_08", fx: null }, vaz: "risada_grave", pausa: 3500 }
  ]},
  m3valvula: { m: 3, cap: 7, type: "valvula", next: "m3i", stage: { ...M3, img: "m3_08", fx: "valvula" } },
  m3i: { m: 3, cap: 7, type: "lines", next: "m3quiz", stage: { ...M3, img: "m3_09" }, lines: [
    { who: G, a: "m3_31_guardiao.mp3", t: "Contido. Lembra das quatro: só o necessário, só para quem precisa, nada à vista, e avisar cedo." },
    { who: G, a: "m3_32_guardiao.mp3", t: "Dado de alguém é confiança de alguém, e nesse prédio quem cuida dessa confiança é você. Terceira insígnia conquistada.", set: { img: "m3_10" },
      depois: [{ em: .72, set: { fx: "badge" }, sfx: "insignia" }] },
    { who: K, a: "m3_33_camaleao.mp3", t: "Oi, tudo bem? Aqui é do suporte de TI. Preciso só da sua senha rapidinho. É urgente.", set: { img: "m3_14", fx: "glitch" }, bip: "glitch", pausa: 1200 },
    { who: N, a: "m3_34_narrador.mp3", t: "Próxima missão: O Camaleão.", set: { fx: null } }
  ]},
  m3quiz: { m: 3, cap: 8, type: "quiz", fim: "m3fim", stage: { ...M3, img: "m3_09" } },
  m3fim: { m: 3, cap: 8, type: "end", stage: { ...M3, img: "m3_10", fx: "badge" } }
});

/* Pré-carga: todas as cenas citadas no roteiro (estado do trecho, das falas e das mudanças no meio das falas) */
{
  const imgs = new Set(), junta = st => { if (st && st.img) imgs.add(st.img); };
  Object.values(SCENES).filter(sc => sc.m === 3 || (sc.stage && sc.stage.bg === "m3")).forEach(sc => {
    junta(sc.stage);
    (sc.lines || []).forEach(ln => { junta(ln.set); [].concat(ln.depois || []).forEach(d => junta(d.set || d)); });
  });
  imgs.forEach(n => IMAGENS_MISSAO.push(`m3/${n}.jpg`));
}

/* Esquadrão Sentinela · player.js
   Motor do player: estado, avanço das falas, áudio, legendas, overlays (decisões, juramento, Central de Missões, quiz), SCORM e controles. */

/* ===================== Estado e motor ===================== */
/* Páginas de desenvolvimento por missão (missao2.html) definem MISSAO_FOCO antes dos scripts; o index.html não. */
const FOCO = typeof MISSAO_FOCO === "number" ? MISSAO_FOCO : null;
const S = { scene: "inicio", missao: 1, li: 0, stage: { bg: "title" }, auto: true, som: true, token: 0, timers: [], escolhas: [], hs: { found: new Set(), miss: 0 }, quiz: { i: 0, ok: 0, answered: false, seq: 0 }, inicio: Date.now(), lastSig: "", lastFx: "" };
const quizNovo = () => ({ i: 0, ok: 0, answered: false, seq: 0 });
const quizAtual = () => QUIZES[S.missao] || QUIZES[1];
const missaoAtual = () => MISSOES.find(m => m.n === S.missao) || MISSOES[1];
/* Ordem aleatória (a resposta certa não cai sempre na mesma letra) */
function embaralhar(n) { const a = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

function clearTimers() { S.timers.forEach(t => clearTimeout(t)); S.timers = []; }
function later(fn, ms) { const tok = S.token; S.timers.push(setTimeout(() => { if (tok === S.token) fn(); }, ms)); }

const RENDER = { start: renderStart, decision: renderDecision, hotspot: renderHotspot, pistas: renderPistas, classificar: renderClassificar, abertura: renderAbertura, quiz: renderQuiz, end: renderEnd, juramento: renderJuramento, aceite: renderAceite, hub: renderHub };
function go(id) {
  const sc = SCENES[id];
  if (!sc) return;
  S.token++; clearTimers(); stopVoice();
  S.scene = id; S.li = 0;
  if (sc.m >= 1) S.missao = sc.m;
  if (sc.stage) S.stage = { ...S.stage, quadro: null, com: null, ...sc.stage };   // o quadro não passa de um trecho para outro
  markChapters(sc);
  if (sc.type === "lines") playLine();
  else { marcarFala(null); renderStage(); RENDER[sc.type](sc); }
}

function playLine() {
  const sc = SCENES[S.scene], ln = sc.lines[S.li];
  S.token++; clearTimers(); stopVoice();
  S.stage = { ...S.stage, ...(ln.set || {}), com: ln.radio || null };   // com: a fala chega pelo comunicador
  marcarFala(ln.who);
  renderStage();
  /* pausa: a cena respira antes da voz. Com voz gravada, a legenda espera a voz começar (no máximo 1,2 s), para as duas entrarem
     juntas mesmo numa rede lenta; sem som ou sem voz gravada, ela aparece na hora */
  const legendaComVoz = S.som && !semVoz(sc);
  if (ln.pausa || legendaComVoz) { showOverlay(null); $("subs").textContent = ""; $("btnSkip").hidden = false; }
  else renderCaption(ln);
  if (ln.sfx) efeito(ln.sfx, .5);
  if (ln.bip) bip(ln.bip);
  if (ln.vaz) vazamento(ln.vaz);   // som do Vazamento (missao3.js)
  const set = ln.set || {};
  const tl = set.tela || (S.li === 0 && sc.stage && sc.stage.tela);
  if (set.screen === "email1" || set.screen === "sms" || (tl && ["chat", "push", "chamada"].includes(tl.tipo) && tl.som !== false) || set.pushes) efeito("notificacao", .5);
  if (set.fx === "rewind") efeito("rebobinar", .5);
  if (set.fx === "badge") efeito("insignia", .55);
  if (set.fx === "stamp") efeito("acerto", .5);
  if (set.fx === "glitch" || set.fx === "holo") bip("glitch");
  if (set.fx === "vozfalsa") efeito("erro", .45);
  if (S.li === 0 && S.stage.fx === "alarme") bip("sirene");
  if (ln.radio) bip("radio");
  if (set.digitar) bip("teclas");
  /* impacto: true na fala dá um tranco de câmera (estilo .art.impacto em missao2.css) */
  if (ln.impacto) { const a = $("art"); a.classList.remove("impacto"); void a.offsetWidth; a.classList.add("impacto"); bip("glitch"); }
  /* depois: muda o palco no meio da fala (ex.: a Lupa andando → já parada na mesa). Um objeto de palco vale para a metade da fala;
     uma lista traz { set, em: fração da fala } ou { set, ms: desde o início da fala }, e cada item pode tocar sfx, bip ou vaz */
  const itens = [].concat(ln.depois || []).map(d => d.set ? d : { set: d, em: .5 });
  const aplicar = d => { S.stage = { ...S.stage, ...d.set }; renderStage(); if (d.sfx) efeito(d.sfx, .5); if (d.bip) bip(d.bip); if (d.vaz) vazamento(d.vaz); };
  itens.filter(d => d.ms != null).forEach(d => later(() => aplicar(d), d.ms));
  const porFracao = itens.filter(d => d.ms == null);
  const voz = () => {
    const tok = S.token;
    let legenda = !(ln.pausa || legendaComVoz);   // legenda já na tela?
    const mostrar = () => { if (legenda || tok !== S.token) return; legenda = true; renderCaption(ln); };
    if (!legendaComVoz) mostrar();                  // sem voz gravada (ou mudo): a legenda entra quando a pausa acaba
    /* sem voz gravada (missão fora de AUDIO_GRAVADO, hoje só a 4): só a trilha, mais baixa, e o avanço segue o tempo de leitura */
    if (semVoz(sc)) {
      trilha(.16);
      porFracao.forEach(d => later(() => aplicar(d), lineMs(ln) * d.em));
      if (sintetizar(ln, () => { if (tok === S.token && S.auto) later(nextLine, 350); })) { if (S.auto) later(nextLine, lineMs(ln) * 2.6); return; }   // o segundo later é a rede de segurança se a voz travar
      if (S.auto) later(nextLine, lineMs(ln));
      return;
    }
    if (falar(arquivoFala(S.scene, S.li, ln), () => { if (S.auto) later(nextLine, 250); }, lineMs(ln))) {
      VOZ.addEventListener("playing", mostrar, { once: true }); later(mostrar, 1200);   // a legenda entra com a voz (ou em 1,2 s, se a voz demorar)
      const prox = sc.lines[S.li + 1]; if (prox) precarregarVoz(arquivoFala(S.scene, S.li + 1, prox));   // a próxima fala baixa enquanto esta toca
      if (!porFracao.length) return;
      /* as frações contam sobre a duração real do áudio (com uma estimativa se ele demorar a carregar) */
      let marcado = false;
      const marcar = ms => { if (marcado || tok !== S.token) return; marcado = true; porFracao.forEach(d => later(() => aplicar(d), ms * d.em)); };
      if (VOZ.readyState >= 1 && isFinite(VOZ.duration)) marcar(VOZ.duration * 1000);
      else { VOZ.onloadedmetadata = () => { if (isFinite(VOZ.duration)) marcar(VOZ.duration * 1000); }; later(() => marcar(lineMs(ln)), 2000); }
      return;
    }
    mostrar();
    porFracao.forEach(d => later(() => aplicar(d), lineMs(ln) * d.em));
    if (S.auto) later(nextLine, lineMs(ln));
  };
  if (ln.pausa) later(voz, ln.pausa); else voz();
}
/* Quem fala: data-voz no palco (ex.: olhos da Força Bruta acendem) e .falando no herói em cena (HEROIS[k].voz). O estilo fica no CSS da missão. */
function marcarFala(who) {
  $("stage").dataset.voz = (who && VOZ_ARQ[who]) || "";
  for (const c of $("art").querySelectorAll(".char[data-k^=\"heroi-\"]")) { const h = HEROIS[c.dataset.k.slice(6)]; c.classList.toggle("falando", !!who && !!h && h.voz === who); }
}
const lineMs = ln => Math.max(2600, 1300 + fmt(ln.t).length * 52);

function nextLine() {
  const sc = SCENES[S.scene];
  if (!sc || sc.type !== "lines") return;
  if (S.li < sc.lines.length - 1) { S.li++; playLine(); } else go(sc.next);
}

/* Palco */
function renderStage(force) {
  if (S.pausado) return;
  const st = S.stage;
  const sig = JSON.stringify(st) + CONFIG.empresa + CONFIG.corMarca + CONFIG.dominioOficial;
  if (sig !== S.lastSig || force) {
    const artSig = JSON.stringify({ ...st, screen: st.screen ? (st.screen === "tutorial" ? "t" : "s") : 0, hl: 0, step: 0, tela: 0, revelar: 0, selo: 0, insignia: 0 }) + CONFIG.empresa + CONFIG.corMarca;
    if (artSig !== S.artSig || force) {
      montarCena(sceneParts(st));
      S.artSig = artSig;
    }
    /* tela: objeto das Missões 2 a 4 (elenco.js); screen: chave das telas da Missão 1 (cenas.js) */
    const telaKey = st.tela ? JSON.stringify({ ...st.tela }) + CONFIG.empresa : "";
    if (telaKey && telaKey === S.lastTela && st.tela.tipo === "telao" && !force) {
      /* mesma lista de passos: só revela o próximo item, sem redesenhar (a transição suave continua) */
      document.querySelectorAll(".t-telao li").forEach((li, i) => li.classList.toggle("on", i < (st.revelar || 0)));
    } else {
      const scr = st.tela ? tela24HTML(st.tela, st)
        : st.screen && SCREENS[st.screen] && !quadroAtivo(st) ? SCREENS[st.screen](st) : "";   // com quadro, a imagem ocupa a cena
      const chave = st.tela ? "t:" + st.tela.tipo : st.screen;
      $("screen").classList.toggle("still", chave === S.lastScreen);
      S.lastScreen = chave;
      $("screen").innerHTML = scr;
      $("dock").innerHTML = scr + (typeof m3DockHTML === "function" ? m3DockHTML(st) : "");   // Missão 3: painéis da lição e da Central descem para baixo da cena no celular
    }
    S.lastTela = telaKey;
    let fx = "";
    if (st.fx === "rewind") fx = `<div class="rewind">◀◀ VOLTANDO A FITA</div>`;
    if (st.fx === "badge") fx = `<div class="badge-fx${st.bg === "m3" ? " guardiao" : ""}">${st.bg === "m3" ? BADGE_GUARDIAO : (INSIGNIAS[st.insignia] || badgeDe(st.insignia))}</div>`;
    if (st.fx === "stamp") fx = `<div class="stamp">Selo conquistado: ${esc(st.selo || "Olho Vivo")}</div>`;
    if (fx !== S.lastFx) { $("fx").innerHTML = fx; S.lastFx = fx; }   // mesmo efeito: não reinicia a animação
    S.lastSig = sig;
  }
}

/* Legenda e painel */
function renderCaption(ln) {
  showOverlay(null);
  const subs = $("subs"), sc = SCENES[S.scene];
  /* Missões 2 a 4 ainda não têm voz gravada: a legenda traz o nome de quem fala */
  if (sc && semVoz(sc) && ln.who !== N && NOME_FALA[ln.who]) subs.innerHTML = `<b class="quem">${esc(NOME_FALA[ln.who])}</b> ${esc(fmt(ln.t))}`;
  else subs.textContent = fmt(ln.t);
  subs.className = "subs" + (ln.who === N ? " narr" : "") + (ln.who === K || ln.who === "CAMALEÃO" ? " falsa" : "");
  void subs.offsetWidth; subs.classList.add("entra");   // reinicia a entrada da legenda (estilo opcional no CSS da missão)
  $("btnSkip").hidden = false;
}
function showOverlay(kind) {
  const ov = $("overlay");
  $("dock").hidden = !!kind;
  $("screen").classList.toggle("sob-painel", !!kind);   // as telas das Missões 2 a 4 saem de cena enquanto o painel está aberto
  if (!kind) { ov.hidden = true; return; }
  $("subs").textContent = ""; $("btnSkip").hidden = true;
  ov.className = "overlay" + (kind === "start" ? " start" : kind === "wide" ? " wide" : "");
  ov.hidden = false;
}

/* Abertura: primeira vez, o recrutamento; quem já fez entra pela Central de Missões */
function renderStart() {
  if (FOCO !== null) return renderFoco();
  trilha(TRILHA_ALTA);
  showOverlay("start");
  const volta = PROG.m0, p = PROG.patente();
  const estado = m => PROG.passou(m.n) ? "feita" : PROG.liberada(m.n) || (m.n === 1 && !volta) ? "atual" : "breve";
  const rotulo = { feita: "Concluída", atual: "Disponível", breve: "Em breve" };
  $("panel").innerHTML = `
    <div class="ep">
      <p class="ep-kicker">Esquadrão Sentinela${volta ? "" : " · Missão 0"}</p>
      <h1 class="ep-title">${volta ? `Bem-vindo de volta, ${esc(p.nome.toLowerCase())}` : "O Recrutamento"}</h1>
      <p class="ep-meta">${volta ? `<span class="gold">${PROG.xp} XP</span><span>${PROG.patente().prox ? `próxima patente: ${esc(p.prox[1])}` : "patente máxima"}</span>` : `<span>cerca de 12 min</span><span>XP e patentes</span><span>decisões, desafio e quiz</span>`}</p>
      <p class="ep-sinopse">${volta ? "Suas missões, sua patente e suas conquistas estão na Central. Continue de onde parou." : "O Comandante vai te apresentar os vilões, o esquadrão e o juramento do Sentinela. Depois, sua primeira missão: A Isca. Cada boa decisão vale XP."}</p>
      <p class="ep-welcome">Recruta da <b>${esc(CONFIG.empresa)}</b>.</p>
    </div>
    <div class="cap-actions"><button class="primary" id="btnStart">${volta ? "Ir para a Central de Missões" : "Começar o recrutamento"}</button>${volta ? `<button class="secondary" id="btnRever">Rever o recrutamento</button>` : `<span class="hint">Com som. Toque na cena para avançar as falas.</span>`}</div>
    <ol class="ep-list" aria-label="Missões da série">${MISSOES.map(m => `<li class="${estado(m)}"><b>M${m.n}</b><span>${esc(m.titulo)}</span><small>${esc(m.tema)} · ${rotulo[estado(m)]}</small></li>`).join("")}</ol>`;
  $("btnStart").onclick = () => { S.inicio = Date.now(); bip(); go(volta ? "hub" : "m0a"); };
  if (volta) $("btnRever").onclick = () => { S.inicio = Date.now(); bip(); go("m0a"); };
}

/* Abertura da página de desenvolvimento: só a missão em foco, sem passar pelo recrutamento nem pela Central */
function renderFoco() {
  trilha(TRILHA_ALTA);
  showOverlay("start");
  const m = MISSOES.find(x => x.n === FOCO);
  $("panel").innerHTML = `
    <div class="ep">
      <p class="ep-kicker">Esquadrão Sentinela · página de desenvolvimento</p>
      <h1 class="ep-title">Missão ${m.n} · ${esc(m.titulo)}</h1>
      <p class="ep-meta"><span>${esc(m.tema)}</span>${m.heroi ? `<span>com ${esc(m.heroi)}</span>` : ""}</p>
      <p class="ep-sinopse">${m.inicio ? "Só esta missão. Use Personalizar para pular direto para um trecho." : "Esta missão ainda não tem roteiro."}</p>
    </div>
    <div class="cap-actions">${m.inicio ? `<button class="primary" id="btnStart">Começar a missão</button>` : ""}</div>`;
  if (m.inicio) $("btnStart").onclick = () => { S.inicio = Date.now(); bip(); iniciarMissao(FOCO); };
}

/* Decisões (e a enquete da Missão 0). Cada opção pode trazer xp, motivo, conq (conquista) e reflexo (bônus por decidir rápido). */
function renderDecision(sc) {
  trilha(TRILHA_ALTA);
  /* tela: a mensagem sobre a qual se decide (e-mail, SMS) fica ao lado das opções */
  const tela = sc.tela || sc.telaSpec;
  showOverlay(tela ? "wide" : "card");
  const letters = "ABCDE", t0 = Date.now();
  /* Missões 2 a 4: opções em ordem aleatória (a boa não cai sempre na mesma letra); as da Missão 1 seguem a ordem do roteiro */
  const ordem = sc.m >= 2 && !sc.fixa ? embaralhar(sc.options.length) : [...sc.options.keys()];   // fixa: true mantém a ordem do roteiro
  const escolha = `<p class="prompt">${esc(fmt(sc.prompt))}</p>${sc.nota ? `<p class="hint">${esc(sc.nota)}</p>` : ""}
    ${sc.timer ? `<div class="countdown"><i style="animation-duration:${sc.timer}s;--d:${sc.timer}s"></i></div>` : ""}
    <div class="options">${ordem.map((k, i) => `<button class="opt" data-i="${k}"><span class="k">${letters[i]}</span><span>${esc(fmt(sc.options[k].t))}</span></button>`).join("")}</div>`;
  const telaHTML = sc.tela ? SCREENS[sc.tela](S.stage) : sc.telaSpec ? tela24Inline(sc.telaSpec, S.stage) : "";
  $("panel").innerHTML = tela ? `<div class="dec-grid"><div class="dec-tela challenge">${telaHTML}</div><div class="dec-opcoes">${escolha}</div></div>` : escolha;
  $("panel").querySelectorAll(".opt").forEach(btn => btn.onclick = () => {
    const o = sc.options[+btn.dataset.i];
    S.escolhas.push(o.tag);
    PROG.ganhar("dec:" + S.scene, o.xp, o.motivo);
    if (o.conq) PROG.conquistar(o.conq);
    /* reflexo: true (Missões 1, 3 e 4) ou o id da conquista de reflexo da missão (Missão 2: "dedo"), com XP próprio da missão */
    if (o.reflexo && Date.now() - t0 < 5000) { PROG.ganhar(typeof o.reflexo === "string" ? "reflexo" + sc.m : "reflexo", XP.reflexo, "Reflexo rápido"); PROG.conquistar(o.reflexo === true ? "reflexo" : o.reflexo); }
    go(o.go);
  });
  if (sc.timer) later(() => {
    S.escolhas.push(sc.timeoutTag || "Decisão rápida: tempo esgotado");
    $("panel").innerHTML = `<p class="prompt">Tempo esgotado.</p><p class="line" style="font-size:17px">${esc(sc.timeoutTxt || `Sem problema: veja o que ${missaoAtual().heroi} faria.`)}</p>`;
    bip("erro");
    later(() => go(sc.timeoutGo), 1600);
  }, sc.timer * 1000);
  const first = $("panel").querySelector(".opt"); if (first) first.focus({ preventScroll: true });
}

function renderHotspot(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("wide");
  S.hs = { found: new Set(), miss: 0 };
  const draw = () => {
    const f = S.hs.found, done = f.size === 4;
    const hs = (k, html) => `<span class="hs${f.has(k) ? " found" : ""}${!f.has(k) && S.hs.miss >= 3 ? " hint" : ""}" role="button" tabindex="0" data-k="${k}">${html}</span>`;
    $("panel").innerHTML = `
      <p class="prompt">${done ? "Todas as pistas encontradas!" : "Desafio: encontre os 4 sinais de golpe nesta mensagem."}</p>
      <div class="counter"><span class="dots">${[0, 1, 2, 3].map(i => `<i class="${i < f.size ? "on" : ""}"></i>`).join("")}</span><span class="hint">${f.size} de 4 sinais · ${XP.pista} XP cada${S.hs.miss ? ` · ${S.hs.miss} erro${S.hs.miss > 1 ? "s" : ""}` : " · sem erros vale bônus"}${S.hs.miss >= 3 && !done ? " · as pistas restantes estão piscando" : ""}</span></div>
      <div class="challenge"><div class="mail" id="chMail">
        <div class="mail-bar"><span>Caixa de entrada</span><span class="mono">09:31</span></div>
        <div class="mail-head">
          <div><b>De:</b> Suporte TI ${hs("dominio", `&lt;suporte@${esc(slug())}-ti-helpdesk.com&gt;`)}</div>
          <div class="subj">Sua caixa de e-mail atingiu 99%: ação necessária</div>
        </div>
        <div class="mail-body">
          <p>Olá, ${hs("ameaca", "sua caixa será bloqueada em 24 horas")}.</p>
          <p>${hs("validar", `Valide sua conta para continuar recebendo mensagens. <span class="fakebtn" style="margin-left:.3em">VALIDAR AGORA</span>`)}</p>
          <p>${hs("anexo", `<span class="attach">Anexo: validacao_conta.html</span>`)}</p>
          <p class="sig">Equipe de Suporte</p>
        </div>
      </div></div>
      ${f.size ? `<ul class="found-list">${[...f].map(k => `<li>${esc(HOTSPOTS[k])}</li>`).join("")}</ul>` : ""}
      ${done ? `<div class="cap"><span class="who who--lupa">Lupa</span><p class="line">${esc(fmt("Repara no truque do domínio: ele colocou o nome da {EMPRESA} no endereço pra parecer de casa. Nome conhecido no meio do endereço não é garantia de nada."))}</p></div>
        <div class="cap-actions"><button class="primary" id="btnNext">Continuar</button></div>` : ""}`;
    const mail = $("chMail");
    mail.onclick = e => {
      const t = e.target.closest(".hs");
      if (t) { found(t.dataset.k); return; }
      if (!done) { S.hs.miss++; efeito("erro", .35); draw(); }
    };
    mail.querySelectorAll(".hs").forEach(el => el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); found(el.dataset.k); } });
    if (done) {
      $("btnNext").onclick = () => go(sc.next);
      if (!S.hs.miss) { PROG.ganhar("pistas-perfeitas", XP.pistasPerfeitas, "Nenhum erro no desafio"); PROG.conquistar("cacador"); }
      efeito("insignia", .45); later(() => falar(CONFIG.midia + "audio/t4_01_lupa.mp3", () => trilha(TRILHA_ALTA)), 700);
    }
  };
  const found = k => {
    if (S.hs.found.has(k)) return;
    S.hs.found.add(k); efeito("acerto", .45);
    PROG.ganhar("pista:" + k, XP.pista, "Pista encontrada");
    draw();
    const el = $("panel").querySelector(`[data-k="${k}"]`); if (el) el.focus({ preventScroll: true });
  };
  draw();
}

/* Desafio de pistas (Missões 2 a 4): clicar nos sinais de golpe escondidos numa mensagem. 25 XP por sinal; sem erros vale bônus. */
function renderPistas(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("wide");
  const total = Object.keys(sc.sinais).length, cena = S.scene;
  S.hs = { found: new Set(), miss: 0 };
  const draw = () => {
    const f = S.hs.found, done = f.size === total;
    $("panel").innerHTML = `
      <p class="prompt">${done ? "Todos os sinais encontrados!" : esc(fmt(sc.instrucao))}</p>
      <div class="counter"><span class="dots">${Object.keys(sc.sinais).map((_, i) => `<i class="${i < f.size ? "on" : ""}"></i>`).join("")}</span><span class="hint">${f.size} de ${total} sinais · ${XP.pista} XP cada${S.hs.miss ? ` · ${S.hs.miss} erro${S.hs.miss > 1 ? "s" : ""}` : " · sem erros vale bônus"}${S.hs.miss >= 3 && !done ? " · os sinais restantes estão piscando" : ""}</span></div>
      <div class="dec-grid"><div class="dec-tela challenge pistas ${S.hs.miss >= 3 ? "dica" : ""}" id="chMsg">${tela24Inline({ ...sc.mensagem, jogo: true }, S.stage)}</div>
      <ul class="found-list sinais">${Object.entries(sc.sinais).map(([k, s]) => f.has(k) ? `<li><b>${esc(fmt(s.nome))}.</b> ${esc(fmt(s.explica))}</li>` : `<li class="oculto">?</li>`).join("")}</ul></div>
      ${done ? `<div class="cap-actions"><button class="primary" id="btnNext">Continuar</button></div>` : ""}`;
    const box = $("chMsg");
    box.querySelectorAll(".hs").forEach(el => { if (f.has(el.dataset.k)) el.classList.add("found"); else if (S.hs.miss >= 3) el.classList.add("hint"); });
    box.onclick = e => {
      const t = e.target.closest(".hs");
      if (t) { achou(t.dataset.k); return; }
      if (!done) { S.hs.miss++; efeito("erro", .35); draw(); }
    };
    box.querySelectorAll(".hs").forEach(el => el.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); achou(el.dataset.k); } });
    if (done) {
      $("btnNext").onclick = () => go(sc.next);
      $("btnNext").focus({ preventScroll: true });
      if (!S.hs.miss) PROG.ganhar("pistas-perfeitas:" + cena, XP.pistasPerfeitas, "Nenhum erro no desafio");
      efeito("insignia", .45);
    }
  };
  const achou = k => {
    if (S.hs.found.has(k) || !sc.sinais[k]) return;
    S.hs.found.add(k); efeito("acerto", .45);
    PROG.ganhar("pista:" + cena + ":" + k, XP.pista, "Sinal encontrado");
    draw();
  };
  draw();
}

/* Desafio de classificar em lista (Missão 2, sc.cats): cada item recebe uma categoria (ex.: senha fraca ou forte). Erro mostra a resposta certa, sem XP.
   sc: prompt, cats (rótulos), itens [{t, c: índice da categoria certa, e: explicação}], xp por acerto, perfeito (bônus sem erro),
   conq (conquista sem erro), fala {who, cls, t, a} dita ao terminar */
function renderClassificarLista(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("wide");
  const resp = {}, n = sc.itens.length; let ultimo = -1;
  const draw = () => {
    const feitos = Object.keys(resp).length, done = feitos === n;
    const erros = Object.keys(resp).filter(i => resp[i] !== sc.itens[i].c).length;
    $("panel").innerHTML = `
      <p class="prompt">${done ? (erros ? `Desafio concluído: ${n - erros} de ${n}.` : "Nenhum erro. Nada passa por você!") : esc(fmt(sc.prompt))}</p>
      <div class="counter"><span class="dots">${sc.itens.map((_, i) => `<i class="${i in resp ? "on" : ""}"></i>`).join("")}</span><span class="hint">${feitos} de ${n} · ${sc.xp} XP por acerto${erros ? ` · ${erros} erro${erros > 1 ? "s" : ""}` : " · sem erros vale bônus"}</span></div>
      <ul class="classif">${sc.itens.map((it, i) => {
        if (!(i in resp)) return `<li class="cl-item"><span class="cl-t">${esc(fmt(it.t))}</span><span class="cl-bts">${sc.cats.map((c, k) => `<button class="secondary cl-b" data-i="${i}" data-k="${k}">${esc(c)}</button>`).join("")}</span></li>`;
        const certo = resp[i] === it.c;
        return `<li class="cl-item ${certo ? "certo" : "errado"}${i === ultimo ? " agora" : ""}"><span class="cl-t">${esc(fmt(it.t))}</span><span class="cl-tag">${esc(sc.cats[it.c])}</span>
          <span class="cl-e"><b>${certo ? "Certo." : `Na verdade, é ${esc(sc.cats[it.c].toLowerCase())}.`}</b> ${esc(fmt(it.e))}</span></li>`;
      }).join("")}</ul>
      ${done && sc.fala ? `<div class="cap"><span class="who who--${sc.fala.cls || "lupa"}">${esc(sc.fala.nome)}</span><p class="line">${esc(fmt(sc.fala.t))}</p></div>` : ""}
      ${done ? `<div class="cap-actions"><button class="primary" id="btnNext">Continuar</button></div>` : ""}`;
    $("panel").querySelectorAll(".cl-b").forEach(b => b.onclick = () => {
      const i = +b.dataset.i, k = +b.dataset.k, it = sc.itens[i];
      if (i in resp) return;
      resp[i] = k; ultimo = i;
      if (k === it.c) { efeito("acerto", .45); PROG.ganhar(`cl:${S.scene}:${i}`, sc.xp, "Classificação certa"); } else efeito("erro", .35);
      draw();
      const prox = $("panel").querySelector(".cl-b"); if (prox) prox.focus({ preventScroll: true });
      if (Object.keys(resp).length === n) {
        if (!Object.keys(resp).some(j => resp[j] !== sc.itens[j].c)) { PROG.ganhar(`cl-perfeito:${S.scene}`, sc.perfeito, "Nenhum erro no desafio"); if (sc.conq) PROG.conquistar(sc.conq); }
        efeito("insignia", .45);
        if (sc.fala && sc.fala.a) later(() => falar(CONFIG.midia + "audio/" + sc.fala.a, () => trilha(TRILHA_ALTA)), 700);
        $("btnNext").focus({ preventScroll: true });
      }
    });
    if (done) $("btnNext").onclick = () => go(sc.next);
  };
  draw();
}

/* Desafio de classificar (Missões 3 e 4): cada item vai para o grupo certo. 15 XP por acerto; sem erros vale bônus. */
function renderClassificar(sc) {
  if (sc.cats) return renderClassificarLista(sc);   // formato da Missão 2
  trilha(TRILHA_ALTA);
  showOverlay("card");
  const cena = S.scene, n = sc.itens.length;
  let i = 0, ok = 0, resp = null;
  const draw = () => {
    const it = sc.itens[i], dado = resp !== null, certo = dado && resp === it.grupo;
    $("panel").innerHTML = `
      <div class="meta"><span>Desafio · ${esc(fmt(sc.titulo))}</span><span class="dots quiz-dots">${sc.itens.map((_, k) => `<i class="${k < i || (k === i && dado) ? "on" : ""}"></i>`).join("")}</span><span>${ok} acerto${ok === 1 ? "" : "s"}</span></div>
      <p class="prompt">${esc(fmt(sc.instrucao))}</p>
      <div class="carta ${dado ? (certo ? "certa" : "errada") : ""}"><span>${esc(fmt(it.texto))}</span></div>
      <div class="grupos">${sc.grupos.map((g, k) => `<button class="opt${dado ? (g.id === it.grupo ? " right" : g.id === resp ? " wrong" : "") : ""}" data-g="${esc(g.id)}" ${dado ? "disabled" : ""}><span class="k">${"ABC"[k]}</span><span>${esc(fmt(g.nome))}</span></button>`).join("")}</div>
      ${dado ? `<p class="explain"><b>${certo ? "Isso!" : "Quase."}</b> ${esc(fmt(it.explica))}</p><div class="cap-actions"><button class="primary" id="btnC">${i < n - 1 ? "Próximo item" : "Continuar"}</button></div>` : ""}`;
    $("panel").querySelectorAll(".grupos .opt:not(:disabled)").forEach(b => b.onclick = () => {
      resp = b.dataset.g;
      if (resp === it.grupo) { ok++; efeito("acerto", .45); PROG.ganhar(`cls:${cena}:${i}`, XP.classif, "Classificou certo"); } else efeito("erro", .45);
      draw();
      $("btnC").focus({ preventScroll: true });
    });
    const nb = $("btnC");
    if (nb) nb.onclick = () => {
      if (i < n - 1) { i++; resp = null; draw(); return; }
      if (ok === n) PROG.ganhar("cls-perfeito:" + cena, XP.pistasPerfeitas, "Nenhum erro no desafio");
      go(sc.next);
    };
  };
  draw();
}

/* Cartão de abertura das Missões 2 a 4: arte de duelo, a premissa e a recompensa */
function recompensaMax(n) {
  const desafio = Object.values(SCENES).find(s => s.m === n && (s.type === "classificar" || s.type === "pistas" || s.type === "pistas4" || s.type === "caca"));
  const dxp = !desafio ? 0 : desafio.type === "caca" ? DADOS_EXPOSTOS.length * XP.pista + XP.pistasPerfeitas + (XP.valvula || 0) : desafio.type === "classificar" ? desafio.itens.length * XP.classif + XP.pistasPerfeitas : Object.keys(desafio.sinais).length * XP.pista + XP.pistasPerfeitas;
  return XP.aprovado + 2 * 100 + dxp + QUIZ_N * XP.quiz + 3 * XP.sequencia;
}
function renderAbertura(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("card");
  const m = MISSOES.find(x => x.n === sc.m);
  $("panel").innerHTML = `
    <p class="eyebrow chamado">Missão ${m.n} · ${esc(m.tema)}</p>
    <div class="ab-arte">${dueloHTML(m)}</div>
    <p class="prompt">${esc(m.titulo)}</p>
    <p class="line" style="font-size:17px">${rico(sc.texto)}</p>
    <p class="hint">Com ${esc(m.heroi)}. Recompensa: até ${recompensaMax(m.n)} XP e a ${esc(m.insignia)}.</p>
    <div class="cap-actions"><button class="primary pulsa" id="btnAb">Começar a missão</button></div>`;
  $("btnAb").onclick = () => { bip(); go(sc.next); };
  $("btnAb").focus({ preventScroll: true });
}

/* Quiz: 40 XP por acerto (uma vez por pergunta) e bônus de sequência a partir do 3º acerto seguido */
function renderQuiz() {
  trilha(TRILHA_ALTA);
  showOverlay("card");
  const QZ = quizAtual(), q = QZ[S.quiz.i];
  const ans = S.quiz.answered;
  const ord = (S.quiz.ord = S.quiz.ord || {})[S.quiz.i] || (S.quiz.ord[S.quiz.i] = embaralhar(q.o.length));
  $("panel").innerHTML = `
    <div class="meta"><span>Pergunta ${S.quiz.i + 1} de ${QZ.length}</span><span class="dots quiz-dots">${QZ.map((_, i) => `<i class="${i < S.quiz.i || (i === S.quiz.i && ans !== false) ? "on" : ""}"></i>`).join("")}</span><span>${S.quiz.seq >= 2 ? `<b class="seq">Sequência ×${S.quiz.seq}</b> · ` : ""}${S.quiz.ok} acerto${S.quiz.ok === 1 ? "" : "s"}</span></div>
    <p class="prompt">${esc(fmt(q.q))}</p>
    <div class="options">${ord.map((j, pos) => `<button class="opt${ans !== false ? (j === q.c ? " right" : j === ans ? " wrong" : "") : ""}" data-i="${j}" ${ans !== false ? "disabled" : ""}><span class="k">${"ABC"[pos]}</span><span>${esc(fmt(q.o[j]))}</span></button>`).join("")}</div>
    ${ans !== false ? `<p class="explain"><b>${ans === q.c ? "Na mosca." : "Não foi dessa vez."}</b> ${esc(fmt(q.e))}</p>
      <div class="cap-actions"><button class="primary" id="btnQ">${S.quiz.i < QZ.length - 1 ? "Próxima pergunta" : "Ver resultado"}</button></div>` : ""}`;
  $("panel").querySelectorAll(".opt:not(:disabled)").forEach(b => b.onclick = () => {
    const i = +b.dataset.i, certo = i === q.c;
    S.quiz.answered = i;
    if (certo) {
      S.quiz.ok++; S.quiz.seq++;
      PROG.ganhar(`quiz:${S.missao}:${S.quiz.i}`, XP.quiz, "Resposta certa");
      if (S.quiz.seq >= 3) PROG.ganhar(`seq:${S.missao}:${S.quiz.i}`, XP.sequencia, `Sequência de ${S.quiz.seq} acertos`);
    } else S.quiz.seq = 0;
    efeito(certo ? "acerto" : "erro", .45);
    if (q.a) later(() => falar(CONFIG.midia + "audio/" + q.a, () => trilha(TRILHA_ALTA)), 450);   // com "a", o herói lê a explicação
    renderQuiz();
    $("btnQ").focus({ preventScroll: true });
  });
  const nb = $("btnQ");
  if (nb) nb.onclick = () => {
    S.quiz.answered = false; stopVoice();
    if (S.quiz.i < QZ.length - 1) { S.quiz.i++; renderQuiz(); } else go(SCENES[S.scene].fim);
  };
}

const estrelas = ok => ok >= QUIZ_N ? 3 : ok >= CONFIG.notaMinima ? 2 : ok >= 2 ? 1 : 0;
const estrelasHTML = n => `<span class="estrelas" aria-label="${n} de 3 estrelas">${[1, 2, 3].map(i => `<i class="${i <= n ? "on" : ""}">${ic("estrela")}</i>`).join("")}</span>`;
const idQuiz = n => n === 1 ? "quiz" : Object.keys(SCENES).find(id => SCENES[id].m === n && SCENES[id].type === "quiz");

/* Resultado no LMS (SCORM 1.2). O pacote é um só: fica "incomplete" até as quatro missões serem aprovadas; aí vira "passed",
   com a média dos quizzes (0 a 100) como nota. Reprovar num quiz não grava "failed": dá para refazer. */
function registrarScorm() {
  const ms = MISSOES.filter(m => m.n > 0 && m.disponivel), todas = ms.every(m => PROG.passou(m.n));
  SCORM.set("cmi.core.score.min", 0);
  SCORM.set("cmi.core.score.max", 100);
  if (todas) SCORM.set("cmi.core.score.raw", Math.round(ms.reduce((s, m) => s + PROG.nota(m.n) * 20, 0) / ms.length));
  SCORM.set("cmi.core.lesson_status", todas ? "passed" : "incomplete");
  SCORM.set("cmi.core.session_time", tempoSessao());
  SCORM.commit();
  return todas;
}

function renderEnd() {
  trilha(TRILHA_ALTA);
  showOverlay("card");
  const n = S.missao, m = missaoAtual(), QZ = quizAtual();
  const ok = S.quiz.ok, pass = ok >= CONFIG.notaMinima;
  if (pass) efeito("insignia", .55);
  PROG.registrarNota(n, ok);
  if (pass) { PROG.ganhar("aprovado:" + n, XP.aprovado, `Missão ${n} cumprida`); PROG.conquistar(m.conq); }
  if (ok === QZ.length) PROG.conquistar("gabarito");
  const completo = registrarScorm();
  if (completo) PROG.conquistar("completo");
  if (!pass) { S.stage = { ...S.stage, fx: null }; renderStage(); }
  const p = PROG.patente();
  $("panel").innerHTML = `<div class="result">
    <p class="eyebrow">${pass ? "Missão cumprida" : "Quase lá"}</p>
    <div class="res-top"><p class="score">${ok}<small> de ${QZ.length} acertos</small></p>${estrelasHTML(estrelas(ok))}</div>
    <p class="line" style="font-size:17px">${pass ? esc(m.fim) : `Para conquistar a insígnia são ${CONFIG.notaMinima} acertos. Refaça o quiz; as explicações ${esc(m.de || "de " + m.heroi)} ajudam.`}</p>
    ${completo ? `<p class="line" style="font-size:17px"><b>Esquadrão completo.</b> Todas as insígnias são suas: você é um Sentinela, e o resultado já foi enviado ao LMS.</p>` : ""}
    <div class="chips"><span class="chip gold">${ic("estrela")} ${PROG.xp} XP · ${esc(p.nome)}</span>${Object.keys(CONQUISTAS).filter(PROG.tem).map(c => `<span class="chip gold">${esc(CONQUISTAS[c].nome)}</span>`).join("")}<span class="chip">Tempo: ${tempoSessao()}</span></div>
    <ul class="choices">${S.escolhas.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
    <div class="cap-actions">${pass ? `<button class="primary" id="btnHub">Voltar à Central de Missões</button>` : `<button class="primary" id="btnRetry">Refazer o quiz</button>`}<button class="secondary" id="btnAgain">Rever a missão</button></div>
  </div>`;
  const r = $("btnRetry"); if (r) r.onclick = () => { S.quiz = quizNovo(); go(idQuiz(n)); };
  const h = $("btnHub"); if (h) h.onclick = () => go("hub");
  $("btnAgain").onclick = () => iniciarMissao(n);
}

/* ===================== Missão 0: juramento e aceite ===================== */
function renderJuramento(sc) {
  trilha(TRILHA_ALTA);
  showOverlay("card");
  const aceitas = new Set();
  const draw = () => {
    const prox = aceitas.size;
    const todas = prox === PROMESSAS.length;
    $("panel").innerHTML = `
      <p class="eyebrow">O juramento do Sentinela</p>
      <p class="prompt">${todas ? "Juramento feito. Bem-vindo ao esquadrão." : "Toque em cada promessa para aceitá-la."}</p>
      <div class="promessas">${PROMESSAS.map(([t, d], i) => `<button class="promessa${aceitas.has(i) ? " ok" : ""}" data-i="${i}" ${i !== prox ? "disabled" : ""} aria-pressed="${aceitas.has(i)}">
        <span class="p-n">${i + 1}</span><span><b>${esc(t)}</b><span class="p-d">${esc(d)}</span></span><span class="p-v">${aceitas.has(i) ? "Eu juro" : i === prox ? `Aceitar · +${XP.promessa} XP` : ""}</span></button>`).join("")}</div>
      ${todas ? `<div class="recruta">
          <div class="r-insignia">${BADGE_RECRUTA}</div>
          <div><p class="eyebrow">Insígnia conquistada</p><p class="r-nome">Recruta Sentinela</p></div>
        </div>
        <div class="canal"><p class="eyebrow">Canal da Central Sentinela</p><p class="c-main">${esc(fmt(CONFIG.canalReporte))}</p><p class="hint">${esc(fmt(CONFIG.contatoAlternativo))}</p></div>
        <div class="cap-actions"><button class="primary" id="btnJur">Continuar</button></div>` : ""}`;
    $("panel").querySelectorAll(".promessa:not(:disabled)").forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (aceitas.has(i)) return;
      aceitas.add(i);
      efeito(aceitas.size === PROMESSAS.length ? "insignia" : "acerto", .5);
      PROG.ganhar("jur:" + i, XP.promessa, "Promessa: " + PROMESSAS[i][0]);
      if (aceitas.size === PROMESSAS.length) PROG.conquistar("recruta");
      draw();
    });
    if (todas) {
      $("btnJur").onclick = () => go(sc.next);
      later(() => falar(CONFIG.midia + "audio/m0_23_comandante.mp3", () => trilha(TRILHA_ALTA)), 900);
      $("btnJur").focus({ preventScroll: true });
    } else { const b = $("panel").querySelector(".promessa:not(:disabled)"); if (b) b.focus({ preventScroll: true }); }
  };
  draw();
}
function renderAceite() {
  trilha(TRILHA_ALTA);
  showOverlay("card");
  $("panel").innerHTML = `
    <p class="eyebrow chamado">Chamado da Central · prioridade máxima</p>
    <div class="aceite"><span class="a-ic">${ic("anzol")}</span><div><p class="prompt">Missão 1 · A Isca</p>
    <p class="line" style="font-size:17px">Atividade suspeita no setor de e-mails. A Lupa espera você em campo.</p></div></div>
    <p class="hint">Recompensa: até ${XP.aprovado + 2 * 100 + 4 * XP.pista + XP.pistasPerfeitas + XP.reflexo + QUIZ_N * XP.quiz + 3 * XP.sequencia} XP e a Insígnia da Lupa.</p>
    <div class="cap-actions"><button class="primary pulsa" id="btnAceite">Aceitar a missão</button></div>`;
  $("btnAceite").onclick = () => { PROG.marcarM0(); PROG.ganhar("m0", XP.m0, "Missão 0 concluída"); efeito("acerto", .45); go("hub"); };
  $("btnAceite").focus({ preventScroll: true });
}

/* ===================== Central de Missões ===================== */
function iniciarMissao(n) {
  const m = MISSOES.find(x => x.n === n);
  if (!m || !m.inicio) return;
  if (n >= 1) { S.escolhas = []; S.quiz = quizNovo(); S.missao = n; }
  S.stage = { bg: "title" };
  go(m.inicio);
}
function renderHub() {
  trilha(TRILHA_ALTA);
  showOverlay("wide");
  const p = PROG.patente();
  const pct = p.prox ? Math.round((PROG.xp - p.min) / (p.prox[0] - p.min) * 100) : 100;
  const ms = MISSOES.filter(m => m.n > 0), vencidas = ms.filter(m => PROG.passou(m.n)).length;
  const card = m => {
    const feita = PROG.passou(m.n), nota = PROG.nota(m.n);
    const livre = m.n === 1 ? PROG.m0 : PROG.passou(m.n - 1);   // a anterior foi vencida
    /* feita · aberta (jogável) · proxima (liberada, mas ainda não está neste pacote) · bloqueada */
    const estado = feita ? "feita" : livre ? (m.disponivel ? "aberta" : "proxima") : "bloqueada";
    const pct = n => Math.round(n / QUIZ_N * 100);
    const status = { feita: `<p class="m-st ok">Concluída · nota ${pct(nota)}</p>`, aberta: `<p class="m-st">Liberada${nota !== null ? ` · melhor nota ${pct(nota)}` : ""}</p>`, proxima: `<p class="m-st">Liberada</p>`, bloqueada: "" }[estado];
    const acao = {
      feita: `<button class="secondary" data-m="${m.n}">Rever missão</button>`,
      aberta: `<button class="primary pulsa" data-m="${m.n}">Iniciar missão</button>`,
      proxima: `<button class="breve" disabled>Em breve</button>`,
      bloqueada: `<p class="tag">${ic("cadeado")} Conclua a Missão ${m.n - 1} para liberar</p>`
    }[estado];
    return `<article class="missao ${estado}">
      <div class="m-arte">${dueloHTML(m)}<span class="m-ic">${ic(estado === "bloqueada" ? "cadeado" : m.icone)}</span>${feita ? `<b class="m-selo">Vencido</b>` : ""}</div>
      <div class="m-corpo"><p class="m-n">Missão ${m.n}</p><p class="m-t">${esc(m.titulo)}</p>
      <p class="m-d">${esc(m.tema)}${m.heroi ? ` · ${estado === "bloqueada" ? "herói secreto" : `com ${esc(m.heroi)}`}` : ""}</p>
      ${status}${feita ? estrelasHTML(estrelas(nota)) : ""}<div class="m-acao">${acao}</div></div></article>`;
  };
  const conqs = Object.entries(CONQUISTAS);
  $("panel").innerHTML = `
    <div class="hub-top">
      <div><p class="eyebrow">Painel de missões</p><p class="hub-tit">Escolha sua missão, recruta.</p></div>
      <div class="hub-lado">
        <div class="patente"><span class="pat-ins">${ic("escudo")}<b>${p.i + 1}</b></span>
          <div class="pat-tx"><p class="pat-nome">${esc(p.nome)}</p><div class="xpbar"><i style="width:${pct}%"></i></div>
          <p class="hint">${PROG.xp} XP${p.prox ? ` · faltam ${p.prox[0] - PROG.xp} para ${esc(p.prox[1])}` : " · patente máxima"}</p></div></div>
        <p class="ins-cont"><span class="ins-dots">${ms.map(m => `<i class="${PROG.passou(m.n) ? "on" : ""}"></i>`).join("")}</span>${vencidas} de ${ms.length} insígnias</p>
      </div>
    </div>
    <div class="missoes">${ms.map(card).join("")}</div>
    ${vencidas === ms.length ? `<p class="hub-fim">Você é um Sentinela completo. Missão cumprida, recruta.</p>` : ""}
    <div class="conq-box"><div class="conq-top"><p class="eyebrow">Conquistas · ${conqs.filter(([id]) => PROG.tem(id)).length} de ${conqs.length}</p><button class="ghost" id="btnM0">Rever o recrutamento</button></div>
      <ul class="conqs">${conqs.map(([id, c]) => `<li class="${PROG.tem(id) ? "on" : ""}" title="${esc(c.nome)}: ${esc(c.desc)}"><span>${ic(PROG.tem(id) ? c.icone : "cadeado")}</span><small>${esc(c.nome)}</small></li>`).join("")}</ul></div>`;
  $("panel").querySelectorAll("[data-m]").forEach(b => b.onclick = () => iniciarMissao(+b.dataset.m));
  $("btnM0").onclick = () => iniciarMissao(0);
  const b = $("panel").querySelector(".missao.aberta [data-m]"); if (b) b.focus({ preventScroll: true });
}

function markChapters(sc) {
  const caps = CAPS[sc.m] || [];
  const ch = $("chapters");
  ch.style.gridTemplateColumns = `repeat(${Math.max(caps.length, 1)}, minmax(0, 1fr))`;
  ch.innerHTML = caps.map((c, i) => `<li class="${i + 1 < sc.cap ? "done" : i + 1 === sc.cap ? "now" : ""}"><div class="bar"></div><span class="lbl">${c}</span></li>`).join("");
  const m = MISSOES.find(x => x.n === sc.m);
  $("modName").textContent = m ? `· Missão ${m.n}: ${m.titulo}` : sc.type === "hub" ? "· Central de Missões" : "";
}

/* ===================== Pausa ===================== */
/* Só nas páginas que têm o botão (missao2.html). Congela a fala, o avanço automático, a trilha, o cronômetro das decisões,
   a câmera (animacao.js) e as animações CSS; a tela de pausa cobre o quadro até a pessoa voltar. */
function pausar() {
  if (S.pausado) return;
  S.pausado = Date.now();
  clearTimers();
  try { VOZ.pause(); TRILHA.pause(); } catch (e) {}
  $("frame").classList.add("pausado");
  $("pausa").hidden = false;
  $("btnContinuar").focus({ preventScroll: true });
}
function continuar() {
  if (!S.pausado) return;
  const parado = Date.now() - S.pausado;
  S.pausado = 0;
  for (const sh of $("art").children) if (sh._cam) sh._cam.t0 += parado;   // a câmera segue de onde parou
  $("frame").classList.remove("pausado");
  $("pausa").hidden = true;
  bip();
  const sc = SCENES[S.scene];
  if (sc.type !== "lines") {
    trilha(TRILHA_ALTA);
    if (sc.timer) go(S.scene);   // decisão com tempo: recomeça a contagem
    return;
  }
  const ln = sc.lines[S.li];
  if (ln.depois && !Array.isArray(ln.depois) && Object.entries(ln.depois).some(([k, v]) => S.stage[k] !== v)) later(() => { S.stage = { ...S.stage, ...ln.depois }; renderStage(); }, 600);
  if (S.som && VOZ.src && !VOZ.error && !VOZ.ended) {
    trilha(TRILHA_BAIXA);
    const p = VOZ.play(); if (p && p.catch) p.catch(() => { if (S.auto) later(nextLine, 1500); });
  } else {
    if (S.som) trilha(TRILHA_BAIXA);
    if (S.auto) later(nextLine, VOZ.ended ? 250 : lineMs(ln));
  }
}

function restart() {
  S.escolhas = []; S.quiz = quizNovo(); S.stage = { bg: "title" };
  go("inicio");
}

/* ===================== Áudio: falas gravadas, trilha, efeitos e sons sintetizados ===================== */
const VOZ_ARQ = { [N]: "narrador", [L]: "lupa", [I]: "isca", [F]: "forca-bruta", [C]: "comandante", [K]: "camaleao", [H]: "chave-mestra", "GUARDIÃO": "guardiao", ECO: "eco", VAZAMENTO: "vazamento" };
const VOZ = new Audio(); VOZ.preload = "auto";
const TRILHA = new Audio(); TRILHA.loop = true; TRILHA.preload = "auto";
const TRILHA_ALTA = .32, TRILHA_BAIXA = .05;
let trilhaAlvo = TRILHA_ALTA, trilhaFade = null;
/* a: nome do arquivo na fala (Missão 0); sem ele, <trecho>_<nn>_<voz>.mp3 */
function arquivoFala(sid, i, ln) { return CONFIG.midia + "audio/" + (ln.a || `${sid}_${String(i + 1).padStart(2, "0")}_${VOZ_ARQ[ln.who]}.mp3`); }
/* faltaMs: quanto esperar antes de seguir quando o arquivo não existe ou não toca */
/* Pré-carga da próxima fala: baixa o mp3 como blob enquanto a atual toca, para a próxima entrar na hora, mesmo que o servidor não use cache */
const PRE_VOZ = new Map();   // endereço do mp3 -> blob URL (null enquanto baixa)
function precarregarVoz(src) {
  if (!S.som || PRE_VOZ.has(src) || typeof fetch !== "function") return;
  PRE_VOZ.set(src, null);
  fetch(src).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { if (PRE_VOZ.has(src)) PRE_VOZ.set(src, URL.createObjectURL(b)); }).catch(() => PRE_VOZ.delete(src));
}
function falar(src, onend, faltaMs) {
  if (!S.som) return false;
  try {
    VOZ.pause(); VOZ.onended = null; VOZ.onerror = null;
    const pre = PRE_VOZ.get(src); PRE_VOZ.delete(src);
    if (falar.blob) { URL.revokeObjectURL(falar.blob); falar.blob = null; }
    VOZ.src = typeof pre === "string" ? (falar.blob = pre) : src; VOZ.currentTime = 0;
    const tok = S.token;
    VOZ.onended = () => { if (tok === S.token && onend) onend(); };
    VOZ.onerror = () => { if (tok === S.token && onend) later(onend, faltaMs || 1500); };
    const p = VOZ.play();
    if (p && p.catch) p.catch(() => { if (tok === S.token && onend) later(onend, faltaMs || 2500); });
    trilha(TRILHA_BAIXA);
    return true;
  } catch (e) { return false; }
}
function stopVoice() { try { VOZ.pause(); VOZ.onended = null; if (TTS.ok) speechSynthesis.cancel(); } catch (e) {} }

/* Voz do navegador (português do Brasil) para os trechos sem gravação: feminina ou masculina conforme o personagem, com tom e ritmo próprios.
   Quando a gravação existir (AUDIO_GRAVADO em roteiro.js), o mp3 passa a valer e isto deixa de ser usado. */
const TTS = { ok: "speechSynthesis" in window, fem: null, masc: null };
const VOZES_FEM = new Set(["LUPA", "FORÇA BRUTA"]);
const PERFIL_VOZ = { NARRADOR: { pitch: .9, rate: .98 }, LUPA: { pitch: 1.05, rate: 1.04 }, "FORÇA BRUTA": { pitch: .6, rate: .92 }, "GUARDIÃO": { pitch: .85, rate: .97 }, ECO: { pitch: 1, rate: .97 }, "CAMALEÃO": { pitch: 1.05, rate: 1.05 }, VAZAMENTO: { pitch: .7, rate: .9 } };
function ttsEscolher() {
  const pt = speechSynthesis.getVoices().filter(v => /^pt[-_]BR/i.test(v.lang) || /portugu.s.*bras/i.test(v.name));
  pt.sort((a, b) => (/natural|online|neural/i.test(a.name) ? 0 : 1) - (/natural|online|neural/i.test(b.name) ? 0 : 1));
  TTS.fem = pt.find(v => /maria|francisca|thalita|luciana|fernanda|raquel|leila|vit[oó]ria|brenda|giovanna|let[ií]cia|manuela|yara|elza|helo[ií]sa|google/i.test(v.name)) || pt[0] || null;
  TTS.masc = pt.find(v => /daniel|ant[oô]nio|donato|f[aá]bio|humberto|j[uú]lio|nicolau|val[eé]rio/i.test(v.name)) || pt.find(v => v !== TTS.fem) || TTS.fem;
}
if (TTS.ok) { ttsEscolher(); speechSynthesis.onvoiceschanged = ttsEscolher; }
function sintetizar(ln, onend) {
  if (!S.som || !TTS.ok || !(TTS.fem || TTS.masc)) return false;
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(fmt(ln.t).replace(/[“”"*]/g, ""));
    u.voice = VOZES_FEM.has(ln.who) ? TTS.fem : TTS.masc;
    u.lang = "pt-BR";
    Object.assign(u, PERFIL_VOZ[ln.who] || {});
    u.onend = onend;
    u.onerror = () => { if (onend) later(onend, 1200); };
    speechSynthesis.speak(u);
    trilha(.1);
    return true;
  } catch (e) { return false; }
}
function trilha(alvo) {
  trilhaAlvo = alvo;
  if (!S.som) { TRILHA.pause(); return; }
  try {
    if (!TRILHA.src) TRILHA.src = CONFIG.midia + "sfx/trilha.mp3";
    if (TRILHA.paused) { TRILHA.volume = 0; const p = TRILHA.play(); if (p && p.catch) p.catch(() => {}); }
    clearInterval(trilhaFade);
    trilhaFade = setInterval(() => {
      const d = trilhaAlvo - TRILHA.volume;
      if (Math.abs(d) < .02) { TRILHA.volume = trilhaAlvo; clearInterval(trilhaFade); } else TRILHA.volume = Math.max(0, Math.min(1, TRILHA.volume + Math.sign(d) * .02));
    }, 40);
  } catch (e) {}
}
function efeito(nome, vol) {
  if (!S.som) return;
  try { const a = new Audio(CONFIG.midia + "sfx/" + nome + ".mp3"); a.volume = vol ?? .6; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
/* Sons curtos gerados na hora (Web Audio): moeda do XP, sirene do alarme, falha do holograma, chiado do rádio.
   Sem arquivo: não pesam no pacote. bip() sem nome só destrava o áudio no primeiro clique. */
let AC = null;
function bip(tipo) {
  if (!S.som) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === "suspended") AC.resume();
    if (!tipo) return;
    const t = AC.currentTime, saida = AC.createGain();
    saida.connect(AC.destination);
    const tom = (tipoOnda, f0, f1, ini, dur, vol) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = tipoOnda; o.frequency.setValueAtTime(f0, t + ini);
      if (f1) o.frequency.exponentialRampToValueAtTime(f1, t + ini + dur);
      g.gain.setValueAtTime(0, t + ini); g.gain.linearRampToValueAtTime(vol, t + ini + .01); g.gain.exponentialRampToValueAtTime(.0001, t + ini + dur);
      o.connect(g); g.connect(saida); o.start(t + ini); o.stop(t + ini + dur + .02);
    };
    const ruido = (ini, dur, vol) => {
      const b = AC.createBuffer(1, AC.sampleRate * dur, AC.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
      const s = AC.createBufferSource(), g = AC.createGain(), f = AC.createBiquadFilter();
      f.type = "bandpass"; f.frequency.value = 1800; g.gain.value = vol;
      s.buffer = b; s.connect(f); f.connect(g); g.connect(saida); s.start(t + ini);
    };
    if (tipo === "xp") { saida.gain.value = .16; tom("square", 988, 0, 0, .08, .5); tom("square", 1319, 0, .07, .22, .5); }
    if (tipo === "sirene") { saida.gain.value = .07; for (let i = 0; i < 3; i++) { tom("sawtooth", 520, 880, i * .7, .35, .6); tom("sawtooth", 880, 520, i * .7 + .35, .35, .6); } }
    if (tipo === "teclas") { saida.gain.value = .09; for (let i = 0; i < 14; i++) ruido(.25 + i * (.07 + (i % 3) * .015), .018, .8); }
    if (tipo === "glitch") { saida.gain.value = .12; ruido(0, .12, .6); tom("square", 140, 60, .05, .15, .4); ruido(.22, .08, .5); }
    if (tipo === "radio") { saida.gain.value = .08; ruido(0, .18, .8); tom("sine", 1400, 0, .02, .06, .4); }
    if (tipo === "erro") { saida.gain.value = .1; tom("square", 220, 160, 0, .3, .5); }
    /* Missão 3: a gosma do Vazamento (borbulhas graves), a gota, a catraca da válvula e a bolha do Guardião se fechando */
    if (tipo === "gosma") { saida.gain.value = .22; [0, .13, .22, .38, .5, .66, .8].forEach((ini, i) => tom("sine", 90 + (i * 37) % 70, 40, ini, .16 + (i % 3) * .05, .7)); }
    if (tipo === "gota") { saida.gain.value = .12; tom("sine", 1250, 520, 0, .12, .6); tom("sine", 900, 420, .16, .1, .25); }
    if (tipo === "valvula") { saida.gain.value = .07; ruido(0, .03, .9); tom("square", 320, 0, 0, .03, .4); }
    if (tipo === "bolha") { saida.gain.value = .12; tom("sine", 220, 880, 0, .5, .5); tom("triangle", 440, 1320, .08, .55, .3); }
  } catch (e) {}
}

/* Marca do cliente */
function applyBrand() {
  document.documentElement.style.setProperty("--brand", CONFIG.corMarca);
  $("logo").innerHTML = CONFIG.logo ? `<img src="${esc(CONFIG.logo)}" alt="">` : esc(iniciais());
  $("brandName").textContent = CONFIG.empresa;
}
function rerenderCurrent() {
  applyBrand(); renderStage(true);
  const sc = SCENES[S.scene];
  if (sc.type === "lines") renderCaption(sc.lines[S.li]);
  else if (sc.type === "start") renderStart();
  else if (sc.type === "quiz") renderQuiz();
  else if (sc.type === "hub") renderHub();
}

/* ===================== Ligações de interface ===================== */
$("btnSkip").onclick = e => { e.stopPropagation(); nextLine(); };
$("btnFull").onclick = () => {
  try {
    if (document.fullscreenElement) document.exitFullscreen();
    else { const p = $("cine").requestFullscreen && $("cine").requestFullscreen(); if (p && p.catch) p.catch(() => {}); }
  } catch (e) {}
};
if (!document.fullscreenEnabled) $("btnFull").hidden = true;
$("stage").addEventListener("click", e => {
  if (e.target.closest(".screen > *")) return;
  if (SCENES[S.scene].type === "lines") nextLine();
});
if ($("btnPause")) {
  $("btnPause").onclick = pausar;
  $("btnContinuar").onclick = continuar;
  document.addEventListener("keydown", e => {
    if (e.target.closest("input, textarea")) return;
    if (e.key === "p" || e.key === "P") { e.preventDefault(); S.pausado ? continuar() : pausar(); }
    else if (S.pausado && e.key === "Escape") continuar();
  });
}
document.addEventListener("keydown", e => {
  if (S.pausado || e.target.closest("input, textarea, .opt, .hs, button")) return;
  if (e.key === " " || e.key === "ArrowRight") {
    if (SCENES[S.scene].type === "lines") { e.preventDefault(); nextLine(); }
  }
});
$("btnAuto").onclick = () => {
  S.auto = !S.auto;
  $("btnAuto").setAttribute("aria-pressed", String(S.auto));
  if (SCENES[S.scene].type === "lines") playLine();
};
$("btnVoice").onclick = () => {
  S.som = !S.som;
  $("btnVoice").setAttribute("aria-pressed", String(S.som));
  if (!S.som) { stopVoice(); TRILHA.pause(); } else trilha(SCENES[S.scene].type === "lines" ? TRILHA_BAIXA : TRILHA_ALTA);
  if (SCENES[S.scene].type === "lines") playLine();
};
$("btnRestart").onclick = restart;

/* Painel de personalização */
const JUMPS = [["M0 · Abertura", "m0a"], ["M0 · Vilões", "m0c"], ["M0 · Enquete", "m0d"], ["M0 · Esquadrão", "m0e"], ["M0 · Missões", "m0f"], ["M0 · Juramento", "m0g"], ["M0 · Alarme", "m0h"], ["Central", "hub"],
  ["M1 · Abertura", "t1"], ["Lição", "t3"], ["Desafio", "t4"], ["Virada", "t5"], ["Se eu cair", "t7"], ["Desfecho", "t8"], ["Quiz", "quiz"],
  ["M2 · Abertura", "f1"], ["M2 · Lição", "f3"], ["M2 · Desafio", "f4"], ["M2 · Virada", "f5"], ["M2 · Se vazar", "f7"], ["M2 · Desfecho", "f8"], ["M2 · Quiz", "fquiz"],
  ["M3 · Abertura", "m3_abertura"], ["M3 · Decisão", "m3d1"], ["M3 · Lição", "m3c"], ["M3 · Caça aos dados", "m3caca"], ["M3 · Em casa", "m3e"], ["M3 · Se eu errar", "m3g"], ["M3 · Desfecho", "m3h"], ["M3 · Quiz", "m3quiz"],
  ["M4 · Abertura", "c1"], ["M4 · Lição", "c3"], ["M4 · Desafio", "c4"], ["M4 · Virada", "c5"], ["M4 · Desfecho", "c8"], ["M4 · Quiz", "cquiz"],
  ["M5 · Abertura", "i1"], ["M5 · Lição", "i3"], ["M5 · Desafio", "i4"], ["M5 · Virada", "i5"], ["M5 · Desfecho", "i8"], ["M5 · Quiz", "iquiz"]];
function fillForm() {
  $("cfgEmpresa").value = CONFIG.empresa; $("cfgDominio").value = CONFIG.dominioOficial; $("cfgCor").value = CONFIG.corMarca;
  $("cfgCanal").value = CONFIG.canalReporte; $("cfgCanalDet").value = CONFIG.contatoAlternativo; $("cfgLogo").value = "";
}
if (CONFIG.modoDemo) {
  $("btnCloseDrawer").onclick = () => { $("drawer").hidden = true; $("btnConfig").setAttribute("aria-expanded", "false"); };
  $("btnConfig").onclick = () => { const d = $("drawer"); d.hidden = !d.hidden; $("btnConfig").setAttribute("aria-expanded", String(!d.hidden)); };
  /* Na página de uma missão: todos os trechos dela, com o capítulo de cada um, e a Central */
  const jumps = FOCO === null ? JUMPS : [
    ...Object.entries(SCENES).filter(([, sc]) => sc.m === FOCO).map(([id, sc]) => [`${(CAPS[FOCO] || [])[sc.cap - 1] || "Trecho"} · ${id}`, id]),
    ["Central", "hub"]];
  $("jump").innerHTML = jumps.map(([l, id]) => `<button class="ghost" data-go="${id}">${l}</button>`).join("");
  $("jump").onclick = e => {
    const b = e.target.closest("[data-go]"); if (!b) return;
    bip();
    if (/quiz$/.test(b.dataset.go)) S.quiz = quizNovo();
    go(b.dataset.go);
  };
  [["cfgEmpresa", "empresa"], ["cfgDominio", "dominioOficial"], ["cfgCor", "corMarca"], ["cfgCanal", "canalReporte"], ["cfgCanalDet", "contatoAlternativo"]].forEach(([id, k]) => {
    $(id).addEventListener("input", () => { CONFIG[k] = $(id).value || CONFIG_PADRAO[k]; rerenderCurrent(); });
  });
  $("cfgLogo").addEventListener("change", () => {
    const f = $("cfgLogo").files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { CONFIG.logo = r.result; rerenderCurrent(); }; r.readAsDataURL(f);
  });
  $("cfgReset").onclick = () => { CONFIG = JSON.parse(JSON.stringify(CONFIG_PADRAO)); fillForm(); rerenderCurrent(); };
  $("cfgZerar").onclick = () => { PROG.zerar(); restart(); };
  fillForm();
} else {
  $("btnConfig").hidden = true;
}

/* Início */
SCORM.init();
PROG.carregar();
if (SCORM.ok) { $("lmsStatus").textContent = "Conectado ao LMS"; $("lmsStatus").classList.add("on"); $("lmsStatus").hidden = false; }
else if (CONFIG.modoDemo) $("lmsStatus").hidden = false;
window.addEventListener("pagehide", () => { SCORM.set("cmi.core.session_time", tempoSessao()); SCORM.commit(); SCORM.finish(); });
applyBrand();
hud();
go("inicio");

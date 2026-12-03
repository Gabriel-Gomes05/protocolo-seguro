/* Esquadrão Sentinela · elenco.js
   Elenco e telas das Missões 2 a 4 (A Força Bruta, O Vazamento, O Camaleão).
   - Personagens: a Lupa usa o recorte aprovado; Guardião, Eco e os vilões são figuras provisórias em SVG (a Chave-Mestra usa o recorte aprovado)
     (marcadas como "arte provisória" no CLAUDE.md) até as folhas deles serem geradas. Para trocar, devolva o arquivo em ELENCO[id].img.
   - Telas: ficam em st.tela (objeto) e são desenhadas aqui; as telas da Missão 1 continuam em SCREENS (cenas.js). */

/* ===================== Personagens ===================== */
function figura({ casaco, gola = casaco, calca = "#1d2433", pele = "#b07a55", cabelo = "#1b1b22", largura = 1, extra = "", olhos = "#1b1b22", peito = "" }) {
  const w = 64 * largura;
  return `<svg viewBox="0 0 200 460" aria-hidden="true">
    <ellipse cx="100" cy="452" rx="${58 * largura}" ry="7" fill="rgba(0,0,0,.28)"/>
    <rect x="${100 - w / 2 + 8}" y="300" width="${w / 2 - 12}" height="138" rx="10" fill="${calca}" stroke="#111" stroke-width="3"/>
    <rect x="104" y="300" width="${w / 2 - 12}" height="138" rx="10" fill="${calca}" stroke="#111" stroke-width="3"/>
    <rect x="${100 - w / 2 + 2}" y="418" width="${w / 2 - 2}" height="30" rx="8" fill="#151820" stroke="#111" stroke-width="3"/>
    <rect x="102" y="418" width="${w / 2 - 2}" height="30" rx="8" fill="#151820" stroke="#111" stroke-width="3"/>
    <path d="M${100 - w / 2} 130 Q100 112 ${100 + w / 2} 130 L${100 + w / 2 + 14} 340 L${100 - w / 2 - 14} 340 Z" fill="${casaco}" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
    <path d="M${100 - w / 2 - 2} 136 L${100 - w / 2 - 22} 280 L${100 - w / 2 - 6} 284 L${100 - w / 2 + 12} 170 Z" fill="${casaco}" stroke="#111" stroke-width="3"/>
    <path d="M${100 + w / 2 + 2} 136 L${100 + w / 2 + 22} 280 L${100 + w / 2 + 6} 284 L${100 + w / 2 - 12} 170 Z" fill="${casaco}" stroke="#111" stroke-width="3"/>
    <circle cx="${100 - w / 2 - 14}" cy="290" r="10" fill="${pele}" stroke="#111" stroke-width="3"/>
    <circle cx="${100 + w / 2 + 14}" cy="290" r="10" fill="${pele}" stroke="#111" stroke-width="3"/>
    <path d="M78 120 L100 150 L122 120 Z" fill="${gola}" stroke="#111" stroke-width="3"/>
    ${peito}
    <rect x="90" y="100" width="20" height="22" fill="${pele}" stroke="#111" stroke-width="3"/>
    <ellipse cx="100" cy="72" rx="34" ry="38" fill="${pele}" stroke="#111" stroke-width="3"/>
    <path d="M64 70 Q62 30 100 30 Q140 30 136 70 Q122 50 100 52 Q78 50 64 70 Z" fill="${cabelo}" stroke="#111" stroke-width="3"/>
    <circle cx="87" cy="76" r="4.5" fill="${olhos}"/><circle cx="113" cy="76" r="4.5" fill="${olhos}"/>
    <path d="M90 94 Q100 100 110 94" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>
    ${extra}
  </svg>`;
}
function forcaBrutaSVG() {
  let teclas = "", k = 0;
  const letras = "123456QWERTYASDFGH!@#$%&ZXCVBN";
  for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) {
    const x = 30 + c * 30 + (r % 2) * 6, y = 120 + r * 50;
    teclas += `<g><rect x="${x}" y="${y}" width="26" height="44" rx="5" fill="#3b3f4a" stroke="#0d0f14" stroke-width="3"/><text x="${x + 13}" y="${y + 28}" font-size="15" text-anchor="middle" fill="#9aa3b5" font-family="monospace">${letras[k++ % letras.length]}</text></g>`;
  }
  return `<svg viewBox="0 0 200 460" aria-hidden="true">
    <ellipse cx="100" cy="452" rx="80" ry="8" fill="rgba(0,0,0,.35)"/>
    <rect x="22" y="420" width="64" height="30" rx="6" fill="#2a2d35" stroke="#0d0f14" stroke-width="3"/><rect x="114" y="420" width="64" height="30" rx="6" fill="#2a2d35" stroke="#0d0f14" stroke-width="3"/>
    ${teclas}
    <rect x="-4" y="140" width="34" height="150" rx="10" fill="#2f333d" stroke="#0d0f14" stroke-width="3"/><rect x="170" y="140" width="34" height="150" rx="10" fill="#2f333d" stroke="#0d0f14" stroke-width="3"/>
    <rect x="44" y="20" width="112" height="92" rx="14" fill="#2f333d" stroke="#0d0f14" stroke-width="3"/>
    <rect x="64" y="52" width="26" height="12" rx="3" fill="#ff2e3b" class="olho-brilho"/><rect x="110" y="52" width="26" height="12" rx="3" fill="#ff2e3b" class="olho-brilho"/>
    <path d="M70 88 L130 88" stroke="#ff2e3b" stroke-width="5" stroke-linecap="round"/>
  </svg>`;
}
const vazamentoSVG = () => `<svg viewBox="0 0 220 300" aria-hidden="true">
    <defs><linearGradient id="gosma" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ef0c4"/><stop offset="1" stop-color="#1f9e7a"/></linearGradient></defs>
    <path d="M40 270 Q20 180 60 120 Q90 60 120 70 Q170 80 175 150 Q182 210 200 268 Q160 290 130 276 Q110 296 84 280 Q60 292 40 270 Z" fill="url(#gosma)" stroke="#0e3b2f" stroke-width="4" opacity=".92"/>
    <path d="M70 130 Q80 100 104 96" fill="none" stroke="#e8fff6" stroke-width="6" stroke-linecap="round" opacity=".7"/>
    <ellipse cx="100" cy="150" rx="11" ry="15" fill="#0e3b2f"/><ellipse cx="140" cy="152" rx="11" ry="15" fill="#0e3b2f"/>
    <circle cx="104" cy="145" r="4" fill="#fff"/><circle cx="144" cy="147" r="4" fill="#fff"/>
    <path d="M108 190 Q122 200 138 190" fill="none" stroke="#0e3b2f" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 268 Q58 292 64 298 M176 262 Q182 288 176 296" stroke="#1f9e7a" stroke-width="8" stroke-linecap="round"/>
  </svg>`;

/* h: altura em % do palco · img: recorte aprovado (assets/img) · svg: figura provisória · vilao: movimento mais lento */
const ELENCO = {
  lupa: { img: "lupa_frente.png", h: 66 },
  chave: { img: "chave_frente.png", h: 66 },
  guardiao: { h: 66, svg: () => figura({ casaco: "#1b3a5c", gola: "#2fb5a3", pele: "#b07a55", cabelo: "#1b1b22", olhos: "#1b1b22",
    extra: '<circle cx="87" cy="76" r="9" fill="#7ff3ff" opacity=".35"/><circle cx="113" cy="76" r="9" fill="#7ff3ff" opacity=".35"/><g transform="translate(150 110)"><g class="flutua"><rect width="46" height="46" rx="6" fill="#e0b84a" stroke="#111" stroke-width="3"/><circle cx="23" cy="23" r="11" fill="none" stroke="#111" stroke-width="3"/><path d="M23 12 v22 M12 23 h22" stroke="#111" stroke-width="2"/></g></g>' }) },
  eco: { h: 66, svg: () => figura({ casaco: "#e07a4f", gola: "#f3c06b", pele: "#c48a5f", cabelo: "#2b1d14",
    extra: '<path d="M62 74 Q62 30 100 30 Q138 30 138 74" fill="none" stroke="#222" stroke-width="7"/><rect x="54" y="64" width="16" height="26" rx="6" fill="#333"/><rect x="130" y="64" width="16" height="26" rx="6" fill="#333"/><path d="M160 60 q12 18 0 36 M172 50 q20 28 0 56" fill="none" stroke="#f3c06b" stroke-width="4" stroke-linecap="round" class="ondas"/>' }) },
  forca: { h: 74, vilao: true, svg: forcaBrutaSVG },
  vazamento: { h: 44, vilao: true, svg: vazamentoSVG },
  camaleao: { h: 66, vilao: true, pele: true, svg: () => figura({ casaco: "#3d7f45", gola: "#cfe8c6", pele: "#86c27a", cabelo: "#2d5a2c",
    peito: '<g><rect x="60" y="180" width="36" height="46" rx="4" fill="#fff" stroke="#111" stroke-width="2"/><rect x="66" y="186" width="24" height="18" fill="#9ec5ff"/><rect x="66" y="210" width="24" height="4" fill="#555"/><rect x="66" y="217" width="16" height="6" fill="#555"/></g>' }) }
};
/* posição do centro de cada personagem, em % da largura do palco */
const LADO_X = { esquerda: 17, "meio-esquerda": 34, centro: 50, "meio-direita": 66, direita: 83 };

/* st.atores: [{ id, lado, pose?, escala? }]. Poses: "derrotado" e "evaporando" (CSS em missoes.css). */
function atoresHTML(st) {
  return (st.atores || []).map(a => {
    const e = ELENCO[a.id]; if (!e) return "";
    if (a.id === "forca" && st.bg === "dark") return "";   // na sala escura a Força Bruta é a silhueta do fundo (cenas.js · darkHTML)
    const lado = a.lado || "centro", x = LADO_X[lado] ?? 50, h = Math.round(e.h * (a.escala || 1));
    const corpo = e.img ? `<img src="${IMG(e.img)}" alt="">` : (e.pele ? `<div class="camaleao-pele">${e.svg()}</div>` : e.svg());
    const side = x < 40 ? "left" : x > 60 ? "right" : "up";
    return `<div class="char ator${e.vilao ? " vilao" : ""}" data-k="ator-${a.id}" data-side="${side}" data-pose="${a.pose || ""}" style="left:${x}%;bottom:${e.vilao && a.id === "vazamento" ? 8 : 1}%;height:${h}%"><div class="ctr"><div class="act">${corpo}</div></div></div>`;
  }).join("");
}

/* ===================== Telas ===================== */
/* Texto da tela: **negrito** e, nos desafios de pistas, {{trecho|chave}} vira um ponto clicável (.hs) */
function marcar(t, jogo) {
  return rico(t || "").replace(/\{\{(.+?)\|(\w+)\}\}/g, (_, x, k) => jogo ? `<span class="hs" role="button" tabindex="0" data-k="${k}">${x}</span>` : x);
}
const celular = (html, extra = "") => `<div class="t-celular ${extra}"><div class="t-celular-notch"></div><div class="t-celular-tela">${html}</div></div>`;
const navegador = (url, html) => `<div class="t-navegador"><div class="t-nav-barra"><i></i><i></i><i></i><span class="t-url">🔒 ${esc(fmt(url))}</span></div>${html}</div>`;
function canalHTML() {
  return `<small>VIU ALGO ESTRANHO? REPORTE</small><b>Central Sentinela</b><ul>${[CONFIG.canalReporte, CONFIG.contatoAlternativo].filter(Boolean).map(i => `<li>${esc(fmt(i))}</li>`).join("")}</ul>`;
}

const TELAS = {
  chat: t => {
    const corpo = `<div class="t-chat ${esc(t.app || "")}"><div class="t-chat-topo"><span class="t-av">${esc(fmt(t.titulo)[0] || "?")}</span><div><b>${marcar(t.titulo)}</b><small>${marcar(t.sub || "")}</small></div></div>
      <div class="t-msgs">${(t.msgs || []).map((m, i) => `<div class="t-msg ${esc(m.de || "eles")}" style="--i:${i}">${marcar(m.texto, t.jogo)}<small>${esc(m.hora || "")}</small></div>`).join("")}</div></div>`;
    return t.celular === false ? `<div class="t-janela-chat">${corpo}</div>` : celular(corpo);
  },
  senha: t => navegador(`intranet.{dominio}/senha`, `<div class="t-login"><div class="t-login-logo">${logoHTML()}<b>${esc(CONFIG.empresa)}</b></div><h4>${marcar(t.titulo || "Sua senha expirou")}</h4><p class="t-sub">${marcar(t.sub || "Crie uma nova senha para continuar.")}</p>
    <label>Nova senha<span class="t-campo ${t.valor ? "digitando" : ""}">${esc(fmt(t.valor || ""))}</span></label>
    <div class="t-forca f${t.forca ?? 0}"><i></i><i></i><i></i><i></i><small>${["", "Fraca", "Média", "Boa", "Forte"][t.forca ?? 0]}</small></div><span class="t-botao">Salvar</span></div>`),
  tentativas: t => `<div class="t-terminal"><div class="t-terminal-topo">${marcar(t.titulo || "ataque.exe")}</div>${(t.linhas || []).map((l, i) => `<div class="t-linha ${l.ok ? "ok" : ""}" style="--i:${i}"><span>${l.ok ? "✔" : "✖"}</span> ${marcar(l.texto)}</div>`).join("")}</div>`,
  push: t => celular(`<div class="t-push-fundo"><div class="t-push"><small>${esc(CONFIG.empresa)} Autenticador · agora</small><b>${marcar(t.titulo || "Aprovar login?")}</b><p>${marcar(t.texto || "").replace(/\n/g, "<br>")}</p>
    <div class="t-push-botoes"><span>Negar</span><span>Aprovar</span></div>${t.contador ? `<span class="t-push-badge">${esc(t.contador)}</span>` : ""}</div></div>`, "escuro"),
  chamada: t => celular(`<div class="t-chamada"><small>Chamada recebida</small><b>${marcar(t.nome || "Número desconhecido")}</b><span>${marcar(t.numero || "")}</span>
    <div class="t-chamada-botoes"><i class="desliga">✆</i><i class="atende">✆</i></div></div>`, "escuro"),
  planilha: t => `<div class="t-planilha ${t.vazando ? "vazando" : ""}"><div class="t-planilha-topo">${marcar(t.titulo || "clientes.xlsx")}</div>
    <table><thead><tr>${t.colunas.map((c, i) => `<th class="${(t.ocultas || []).includes(i) ? "oculta" : ""}">${marcar(c)}</th>`).join("")}</tr></thead>
    <tbody>${t.linhas.map(l => `<tr>${l.map((c, i) => `<td class="${(t.ocultas || []).includes(i) ? "oculta" : ""}">${marcar(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>${t.vazando ? '<div class="t-gosma"></div>' : ""}</div>`,
  alerta: t => `<div class="t-alerta ${esc(t.cor || "")}"><div class="t-alerta-icone">!</div><div><small>Central Sentinela</small><b>${marcar(t.titulo)}</b><p>${marcar(t.texto || "")}</p></div></div>`,
  aviso: t => `<div class="t-aviso ${esc(t.cor || "")}">${t.icone ? `<div class="t-aviso-icone">${esc(t.icone)}</div>` : ""}<b>${marcar(t.titulo)}</b>${t.texto ? `<p>${marcar(t.texto)}</p>` : ""}</div>`,
  telao: (t, st) => `<div class="t-telao"><small>${esc(fmt(t.rotulo || "Central Sentinela"))}</small><h3>${marcar(t.titulo)}</h3><ol>${t.itens.map((i, n) => `<li class="${n < ((st && st.revelar) || 0) ? "on" : ""}"><span>${marcar(i)}</span></li>`).join("")}</ol></div>`,
  canal: () => `<div class="t-canal">${canalHTML()}</div>`
};
/* tela solta (decisões e desafios: dentro do painel) */
function tela24Inline(t, st) {
  if (!t || !TELAS[t.tipo]) return "";
  return `<div class="t24 t24-${esc(t.tipo)}">${TELAS[t.tipo](t, st)}</div>`;
}
/* tela do palco (st.tela): camada centralizada sobre a cena */
function tela24HTML(t, st) {
  if (!t || !TELAS[t.tipo]) return "";
  return `<div class="screen24"><div class="t24 t24-${esc(t.tipo)} ${t.posicao ? "pos-" + esc(t.posicao) : ""}" data-k="${esc(t.tipo)}">${TELAS[t.tipo](t, st)}</div></div>`;
}
/* nome de quem fala, na legenda */
const NOME_FALA = { LUPA: "Lupa", "CHAVE-MESTRA": "Chave-Mestra", "GUARDIÃO": "Guardião", ECO: "Eco", "FORÇA BRUTA": "Força Bruta", VAZAMENTO: "Vazamento", "CAMALEÃO": "Camaleão" };

/* ===================== Insígnias ===================== */
/* Mesmo escudo dourado da Lupa, com o símbolo e o nome de cada herói */
const GLIFOS = {
  guardiao: `<path d="M50 108s20-32 50-32 50 32 50 32-20 32-50 32-50-32-50-32z" fill="none" stroke="#281904" stroke-width="10" stroke-linejoin="round"/><circle cx="100" cy="108" r="15" fill="#281904"/>`,
  eco: `<path d="M68 72q-24 38 0 76M96 84q-15 26 0 52M124 96q-7 14 0 28" fill="none" stroke="#281904" stroke-width="11" stroke-linecap="round"/><circle cx="148" cy="110" r="10" fill="#281904"/>`
};
const NOME_INSIGNIA = { guardiao: "GUARDIÃO", eco: "ECO" };
function badgeDe(k) {
  if (!GLIFOS[k]) return BADGE_SVG;
  return BADGE_SVG.replace(/<circle cx="92"[^>]*\/><line[^>]*\/>/, GLIFOS[k]).replace(">LUPA<", `>${NOME_INSIGNIA[k]}<`);
}

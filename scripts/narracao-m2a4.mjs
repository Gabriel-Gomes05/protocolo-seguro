// Gera docs/narracao-missoes-3-e-4.csv: uma linha por fala das Missões 3 e 4, com o nome do mp3 que o player procura em assets/audio/.
// O roteiro (src/js/roteiro-m2a4.js) é a fonte; rode de novo depois de mudar qualquer fala.  Uso: npm run narracao:gerar
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import vm from "node:vm";

const RAIZ = join(import.meta.dirname, "..");
const ler = f => readFile(join(RAIZ, "src", "js", f), "utf8");
const ctx = vm.createContext({});
/* roteiro.js e roteiro-m2a4.js só declaram dados; const vira var para ficar visível no contexto */
vm.runInContext((await ler("roteiro.js")).replace(/^const /gm, "var ") + "\n" + (await ler("roteiro-m2a4.js")).replace(/^const /gm, "var "), ctx);

const VOZ_ARQ = { NARRADOR: "narrador", "GUARDIÃO": "guardiao", ECO: "eco", "FORÇA BRUTA": "forca-bruta", VAZAMENTO: "vazamento", "CAMALEÃO": "camaleao" };
const NOME = { NARRADOR: "Narrador", "GUARDIÃO": "Guardião", ECO: "Eco", "FORÇA BRUTA": "Força Bruta", VAZAMENTO: "Vazamento", "CAMALEÃO": "Camaleão" };
/* o áudio não leva nome do cliente: "empresa" (regra 1 do CLAUDE.md) */
const gravar = t => t.replace(/\{EMPRESA\}|\{Slug\}|\{slug\}/g, "empresa").replace(/\{dominio\}/g, "domínio oficial").replace(/\*\*/g, "");

const linhas = ["arquivo;missão;trecho;fala;voz;texto para gravar (sem nome do cliente);legenda no player"];
for (const [id, sc] of Object.entries(ctx.SCENES)) {
  if (!(sc.m >= 3) || sc.type !== "lines") continue;   // a Missão 2 já tem voz gravada (missao2.js)
  sc.lines.forEach((l, i) => {
    const arq = `${id}_${String(i + 1).padStart(2, "0")}_${VOZ_ARQ[l.who]}.mp3`;
    linhas.push([arq, sc.m, id, i + 1, NOME[l.who], gravar(l.t), l.t].map(c => String(c).replace(/;/g, ",")).join(";"));
  });
}
await writeFile(join(RAIZ, "docs", "narracao-missoes-3-e-4.csv"), "﻿" + linhas.join("\n") + "\n");
console.log(`docs/narracao-missoes-3-e-4.csv: ${linhas.length - 1} falas`);

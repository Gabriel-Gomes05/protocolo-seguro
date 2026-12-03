// Prepara a mídia da Missão 3 (O Vazamento) para o pacote:
// imagens de referencias/missao3/imagens → assets/img/m3/ (comprimidas, 16:9)
// falas de referencias/missao3/audio → assets/audio/m3_<nn>_<voz>.mp3 (silêncio aparado e volume igualado ao das Missões 0 e 1)
// Uso: npm run missao3:preparar
import { execFile } from "node:child_process";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import ffmpeg from "ffmpeg-static";

const RAIZ = join(import.meta.dirname, "..");
const REF = join(RAIZ, "referencias", "missao3");
const run = promisify(execFile);

/* Imagem do pacote ← arquivo aprovado: só as pastas cenas_aprovadas/ e cenarios_aprovados/ (tabela M3-1..M3-14 no roteiro) */
const IMAGENS = {
  m3_openspace: "cenarios_aprovados/openspace.jpg",
  m3_homeoffice: "cenarios_aprovados/homeoffice.jpg",
  m3_maquinas: "cenarios_aprovados/casa_de_maquinas.jpg",
  ...Object.fromEntries(Array.from({ length: 14 }, (_, i) => { const n = String(i + 1).padStart(2, "0"); return [`m3_${n}`, `cenas_aprovadas/M3-${n}.jpg`]; }))
};
/* Falas: m3_f<nn>.mp3 em audio/<voz>/. O Camaleão usa a versão "medio" do efeito metálico. */
const VOZES = { narrador: "narrador", guardiao: "guardiao", camaleao: "camaleao" };
const ESCOLHA_CAMALEAO = "m3_f33_medio.mp3";
const ALVO_LUFS = -18;

await rm(join(RAIZ, "assets", "img", "m3"), { recursive: true, force: true });   // só as aprovadas ficam no pacote
await mkdir(join(RAIZ, "assets", "img", "m3"), { recursive: true });
let kbImg = 0;
for (const [id, origem] of Object.entries(IMAGENS)) {
  const destino = join(RAIZ, "assets", "img", "m3", id + ".jpg");
  await run(ffmpeg, ["-y", "-loglevel", "error", "-i", join(REF, "imagens", origem), "-vf", "scale=1600:-2:flags=lanczos", "-q:v", "5", destino]);
  kbImg += (await stat(destino)).size / 1024;
}
console.log(`${Object.keys(IMAGENS).length} imagens em assets/img/m3 (${(kbImg / 1024).toFixed(1)} MB)`);

/* Duas passadas de loudnorm: mede e depois aplica, para todas as falas ficarem no mesmo volume */
const APARA = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.4,areverse";
async function prepararFala(entrada, saida) {
  const { stderr } = await run(ffmpeg, ["-hide_banner", "-i", entrada, "-af", `${APARA},loudnorm=I=${ALVO_LUFS}:TP=-1.5:LRA=11:print_format=json`, "-f", "null", "-"]);
  const m = JSON.parse(stderr.slice(stderr.lastIndexOf("{"), stderr.lastIndexOf("}") + 1));
  const ln = `loudnorm=I=${ALVO_LUFS}:TP=-1.5:LRA=11:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
  await run(ffmpeg, ["-y", "-loglevel", "error", "-i", entrada, "-af", `${APARA},${ln}`, "-ar", "44100", "-ac", "1", "-c:a", "libmp3lame", "-b:a", "128k", saida]);
}
let falas = 0, kbAud = 0;
for (const [pasta, voz] of Object.entries(VOZES)) {
  for (const nome of await readdir(join(REF, "audio", pasta))) {
    const m = /^m3_f(\d+)(?:_(\w+))?\.mp3$/.exec(nome);
    if (!m || (m[2] && nome !== ESCOLHA_CAMALEAO)) continue;
    const saida = join(RAIZ, "assets", "audio", `m3_${m[1]}_${voz}.mp3`);
    await prepararFala(join(REF, "audio", pasta, nome), saida);
    falas++; kbAud += (await stat(saida)).size / 1024;
  }
}
console.log(`${falas} falas em assets/audio/m3_*.mp3 (${(kbAud / 1024).toFixed(1)} MB, ${ALVO_LUFS} LUFS)`);

/* Sons do Vazamento (ElevenLabs Sound Effects): referencias/missao3/audio/efeitos/vazamento_<nome>.mp3 → assets/sfx/ */
const EFEITOS = join(REF, "audio", "efeitos");
await mkdir(EFEITOS, { recursive: true });
const sons = (await readdir(EFEITOS)).filter(n => /^vazamento_[a-z_]+\.mp3$/.test(n));
for (const nome of sons) await prepararFala(join(EFEITOS, nome), join(RAIZ, "assets", "sfx", nome));
const PLAYER = join(RAIZ, "src", "js", "missao3.js");   // a lista SONS_VAZAMENTO fica no módulo da Missão 3
const nomes = sons.map(n => n.replace(/^vazamento_|\.mp3$/g, ""));
let player = await readFile(PLAYER, "utf8");
player = player.replace(/const SONS_VAZAMENTO = new Set\(\[[^\]]*\]\);/, `const SONS_VAZAMENTO = new Set([${nomes.map(n => `"${n}"`).join(", ")}]);`);
await writeFile(PLAYER, player);
console.log(sons.length ? `${sons.length} sons do Vazamento em assets/sfx: ${sons.join(", ")}` : "Sons do Vazamento: nenhum ainda em referencias/missao3/audio/efeitos (o player usa o borbulhar sintetizado)");

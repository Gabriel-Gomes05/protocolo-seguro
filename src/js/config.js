/* Esquadrão Sentinela · config.js
   Configuração white label. É o ÚNICO arquivo que muda de um cliente para outro. */

/* =====================================================================
   CONFIGURAÇÃO WHITE LABEL — único bloco que muda de um cliente para outro
   ===================================================================== */
const CONFIG_PADRAO = {
  empresa: "Francal",
  dominioOficial: "francal.com.br",
  corMarca: "#2f6fdb",
  logo: "../assets/marca/logo-simbolo.png",                        // símbolo quadrado (chips, telas); data URI ou caminho; null usa as iniciais
  logoBranca: "../assets/marca/logo-horizontal-branca.png",        // logotipo branco para fundo escuro (abertura, letreiro do prédio); null usa o nome em texto
  canalReporte: "Botão “Reportar phishing” no Outlook",
  contatoAlternativo: "soc@francal.com.br · ramal 4040",
  midia: "../assets/",               // pasta com img/, audio/ e sfx/ (no pacote SCORM vira "assets/")
  notaMinima: 4,                    // acertos (de 5) para aprovação
  modoDemo: true                    // mostra o painel de personalização
};
let CONFIG = JSON.parse(JSON.stringify(CONFIG_PADRAO));

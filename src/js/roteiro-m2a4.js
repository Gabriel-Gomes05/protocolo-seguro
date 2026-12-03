/* Esquadrão Sentinela · roteiro-m2a4.js
   Restos do roteiro em elenco/SVG: só o estado-base EP e o quiz antigo da Missão 3 (substituído por missao3.js). A Missão 4 está em missao4.js e a 5 em missao5.js.
   Vindo do protocolo-seguro e convertido para o motor do player (mesmo formato de roteiro.js).
   Campos novos: atores (elenco no palco), tela (tela sobreposta, ver TELAS em cenas.js), revelar (itens do telão),
   selo/insignia (efeitos). Sem voz gravada: o avanço segue o tempo de leitura (ver AUDIO_GRAVADO em roteiro.js). */

/* Estado-base dos palcos das Missões 2 a 4: limpa o que sobrou das outras missões */
const EP = { bg: "office", atores: [], tela: null, screen: null, fx: null, quadro: null, lupa: false, lupaPose: null, isca: null, hl: null, step: 0, revelar: 0, selo: null, insignia: null };


/* Quizzes das Missões 3 e 4 (o da Missão 1 está em roteiro.js e o da Missão 2 em missao2.js) */
Object.assign(QUIZES, {
  3: [
    {"q":"Qual destes é um dado pessoal sensível?","o":["O e-mail corporativo de um colega","A informação de saúde de um colega","O faturamento da empresa"],"c":1,"e":"Saúde, biometria, religião e origem racial, entre outros, são dados sensíveis: pedem cuidado redobrado."},
    {"q":"Um colega pede a planilha de clientes no e-mail pessoal dele. O que fazer?","o":["Enviar, é colega","Compartilhar pelo canal oficial, só com quem precisa e só o necessário","Mandar no grupo do time"],"c":1,"e":"Fora do canal oficial, a empresa não protege nem consegue apagar. E só vai o que a tarefa exige."},
    {"q":"Você vai sair da mesa por 5 minutos com dados de clientes na tela.","o":["Deixo como está, é rápido","Bloqueio a tela (Windows + L)","Desligo só o monitor"],"c":1,"e":"Desligar o monitor não trava nada. Bloquear a tela trava de verdade."},
    {"q":"O que diz o princípio da necessidade, da LGPD?","o":["Coletar o máximo de dados possível","Usar só os dados necessários para a finalidade","Guardar os dados para sempre"],"c":1,"e":"Quanto menos dado circula, menos dado pode vazar."},
    {"q":"Você enviou dados de clientes para a pessoa errada. Qual a primeira coisa a fazer?","o":["Torcer para a pessoa não abrir","Avisar o TI e o encarregado de dados imediatamente","Apagar o e-mail enviado"],"c":1,"e":"A empresa tem prazos curtos para agir. Avisar rápido protege as pessoas cujos dados saíram."}
  ]
});

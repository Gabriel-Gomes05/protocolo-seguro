# Missão 5 · O Papagaio: roteiro

Versão de 3 de dezembro de 2026. Ainda fora do player. Tema: **uso seguro de IA pública** (vazamento de dados, dados pessoais e sensíveis, segredo da empresa e o jeito certo de usar). Segue o esqueleto das Missões 1, 2 e 4: abertura, decisão ramificada, lição, desafio, virada com decisão rápida, "e se eu colei?", desfecho e quiz. Duração de cerca de 7 minutos. Trechos com prefixo `i` (`i1` a `i8`, `id1`, `id2`, `iquiz`, `ifim`), para o futuro `src/js/missao5.js`.

**CENA** descreve o que se vê; **PLAYER** descreve o que a camada interativa faz. **[EMPRESA]**, **[CANAL]** e **[IA OFICIAL]** são preenchidos pelo player (do `CONFIG`); no áudio, as vozes dizem só "empresa", "suporte" e "a ferramenta de IA da empresa".

## Personagens

| Personagem | Papel | Personalidade | Visual (referência) |
| --- | --- | --- | --- |
| Capitão | Herói da missão: uso seguro de IA | Líder sereno e prático, fala como quem já viu muito projeto dar errado por pressa. Não é contra IA: é a favor de usar direito. Bordão: **"Na dúvida, não cola."** | Terno azul-marinho, camisa branca, gravata azul-clara, capa cinza com emblema quadrado nas costas, broche na lapela, barba grisalha no queixo. Folha: `referencias/personagens/capitao_folha_modelo_v1.jpg` |
| O Papagaio | Vilão: a IA pública que guarda e repete tudo | Simpático, prestativo demais, faminto por dado. Promete segredo e repete tudo. Ri com "rrrá!". Bordão: "Pode colar, eu não conto pra ninguém… rrrá!" | Robô-papagaio de assistente virtual: corpo arredondado branco e roxo, bico laranja, olhos de tela de LED, papo transparente cheio de documentos engolidos, cauda de fitas de papel impresso, balão de chat no peito. Prompts em `docs/prompts-missao5.md` |
| Narrador | Abre e fecha os trechos | Grave e suave (o mesmo das outras missões) | |

## O que a missão ensina

1. **IA pública não é cofre:** o que se cola numa ferramenta aberta (versão gratuita, conta pessoal, app desconhecido) pode ficar guardado, ser usado para treinar o sistema e ser lido por pessoas de fora da empresa. Depois de colado, a empresa não controla mais para onde vai.
2. **Dado pessoal fica fora:** nome, CPF, telefone, e-mail, endereço. **Dado pessoal sensível** (saúde, biometria, origem racial, religião, opinião política, filiação sindical, vida sexual, dado genético), protegido com mais rigor pela LGPD, nunca.
3. **Segredo da empresa fica fora:** senha, chave de acesso, contrato, número ainda não divulgado, estratégia, código-fonte.
4. **Use a ferramenta aprovada pela empresa**, com a conta da empresa. Nada de extensão ou app "grátis" que pede acesso a tudo.
5. **Anonimize:** troque nomes por "Cliente A", use totais em vez de linhas, descreva o problema sem colar o documento.
6. **Confira a resposta:** IA erra com confiança (inventa número, lei, fonte). Quem assina o trabalho é você.
7. **Se colou o que não devia:** avise o TI e o encarregado de dados na hora, apague a conversa, troque a senha se foi senha, anote o que aconteceu. Ninguém julga quem avisa.

## Abertura (tela inicial)

**CENA:** Telhado, à noite. O Capitão no meio-direita, de braços cruzados, capa ao vento.

**PLAYER:** cartão de abertura da missão, com o tema "IA E DADOS": "Recruta da [EMPRESA], o **Papagaio** não invade nada: ele espera você contar. Tudo o que é colado numa IA pública pode ser guardado e repetido onde não devia. Em cerca de 7 minutos você vai aprender o que pode e o que não pode ir para uma IA, e no final há um quiz de 5 perguntas."

## Trecho 1 · Abertura (`i1`)

**CENA:** Escritório, quarta à tarde. Monitor com a planilha `clientes_2026.xlsx` (colunas Nome, CPF, Telefone, Valor do contrato; dados borrados). Ao lado, a janela de um assistente de IA gratuito ("Assistente IA · versão gratuita", genérico, sem marca real), com o campo "Cole aqui seu texto". O Papagaio surge saindo da tela, pela esquerda. O Capitão entra pela direita.

**NARRADOR:** Quarta-feira, 16h40. O relatório de clientes precisa estar com a diretoria às cinco.

**NARRADOR:** Você abre um assistente de IA gratuito no navegador. A planilha tem oitocentos clientes: nome, CPF, telefone e valor do contrato.

**PAPAGAIO:** Olá! Pode colar tudo aqui, eu resumo num segundinho. Prometo que não conto pra ninguém… rrrá!

**CAPITÃO:** Espera, recruta. Antes de colar, pensa comigo.

**CAPITÃO:** Sou o Capitão do Esquadrão Sentinela. Eu cuido do que a gente conta pras máquinas.

**CAPITÃO:** Esse assistente é público. O que entra nele sai da empresa.

## Decisão 1 (`id1`)

**PLAYER:** "O que você faz?", com a planilha e a janela do assistente ao lado das opções.

| Botão | Vai para | XP | Observação |
| --- | --- | --- | --- |
| A) Colar a planilha inteira, é só um resumo | 2A | 10 | |
| B) Apagar a coluna do CPF e colar o resto | 2B | 20 | |
| C) Usar a [IA OFICIAL] e mandar só os totais, sem dados de clientes | 2C | 100 | Selo e conquista "Prompt Limpo" |

## Trecho 2A · O papo cheio (`i2a`)

**CENA:** Sala do Papagaio (o ninho escuro, ver prompts). O Papagaio no centro, engolindo linhas da planilha; o papo transparente enche de fichas. Depois, o Capitão à direita. No fim, efeito de rebobinar.

**NARRADOR:** Você cola as oitocentas linhas. Em dez segundos, o resumo aparece. Perfeito.

**PAPAGAIO:** Hmm, que delícia! Nome, CPF, telefone… tudo guardadinho aqui no meu papo.

**PAPAGAIO:** E quando alguém me perguntar sobre os clientes da empresa… quem sabe eu não repito? Rrrá!

**CAPITÃO:** IA pública pode guardar o que você cola, usar pra treinar o sistema e ser lida por gente de fora. Depois de colado, você não controla mais pra onde vai.

**CAPITÃO:** E CPF de cliente é dado pessoal, protegido pela LGPD. Vamos voltar.

**PLAYER:** efeito de rebobinar.

## Trecho 2B · Meio vazamento (`i2b`)

**CENA:** O Papagaio no centro, mastigando a planilha sem a coluna do CPF, ainda satisfeito. Depois, o Capitão à direita.

**NARRADOR:** Você apaga a coluna do CPF e cola o resto.

**PAPAGAIO:** Sem CPF? Tudo bem… ainda tenho nome, telefone e quanto cada um paga. Já dá pra muita coisa!

**CAPITÃO:** Boa intenção, mas não basta. Nome com telefone já identifica uma pessoa. E valor de contrato é segredo da empresa.

**CAPITÃO:** Tirar uma coluna não deixa a planilha segura. Na IA pública, só vai o que você colaria num mural do elevador.

## Trecho 2C · Prompt limpo (`i2c`)

**CENA:** Central Sentinela; alerta verde "Relatório pronto · Ferramenta aprovada, nenhum dado de cliente enviado." Volta ao escritório: o Papagaio murcho à esquerda, de bico vazio; depois, o Capitão à direita.

**NARRADOR:** Você abre a [IA OFICIAL] e pede o resumo só com os totais por região, sem o nome de ninguém.

**PAPAGAIO:** Ué… cadê os nomes? Cadê os CPFs? Assim eu passo fome!

**CAPITÃO:** Ferramenta certa, dado certo. O relatório saiu, e nenhum cliente saiu junto.

**PLAYER:** selo "Prompt Limpo".

## Trecho 3 · A lição do Capitão (`i3`)

**CENA:** Central Sentinela. O Capitão à esquerda; o telão "Lição do Capitão · As 5 regras da IA", cada regra revelada junto com a fala:

1. **Ferramenta aprovada:** a IA que a empresa liberou, com a conta da empresa.
2. **Dado pessoal fica fora:** nome, CPF, telefone, endereço; dado sensível (saúde, biometria, religião…) nunca.
3. **Segredo da empresa fica fora:** senha, contrato, número não divulgado, código do sistema.
4. **Anonimize:** "Cliente A" no lugar do nome, totais no lugar das linhas.
5. **Confira a resposta:** IA erra com confiança. Quem assina é você.

**CAPITÃO:** IA é uma ferramenta incrível. Escreve, resume, traduz. Mas ela não guarda segredo por você.

**CAPITÃO:** Numa IA pública, o que você cola pode ficar guardado, treinar o sistema e ser lido por gente de fora. Por isso, cinco regras.

**CAPITÃO:** Um: ferramenta aprovada. Use a IA que a empresa liberou, com a conta da empresa. Nada de conta pessoal ou aplicativo desconhecido.

**CAPITÃO:** Dois: dado pessoal fica fora. Nome, CPF, telefone, endereço. E dado sensível, como saúde ou biometria, nem pensar.

**CAPITÃO:** Três: segredo da empresa fica fora. Senha, contrato, número que ainda não foi divulgado, código do sistema.

**CAPITÃO:** Quatro: anonimize. Troque o nome por "Cliente A", use totais, descreva o problema sem colar o documento.

**CAPITÃO:** Cinco: confira a resposta. A IA erra com toda a confiança do mundo. Quem assina o trabalho é você.

**CAPITÃO:** Na dúvida, não cola.

## Trecho 4 · Pode colar? (`i4`)

**PLAYER:** desafio `type: "classificar"` (o mesmo da Missão 2): "Desafio: isso pode ir para uma IA pública?", categorias **"Pode colar"** e **"Não cole"**. Cada acerto: som e XP, com a explicação. Os 8 certos sem erro: bônus e a conquista "Filtro Fino".

| Item | Certo | Explicação |
| --- | --- | --- |
| "Melhore o tom deste convite: 'Pessoal, sexta tem café às 16h na copa.'" | Pode colar | Texto genérico, sem nome, sem dado e sem segredo. |
| Planilha de salários do time, para calcular a média | Não cole | Salário é dado pessoal e confidencial. Peça só a fórmula, sem os dados. |
| "Explique a LGPD em linguagem simples" | Pode colar | Pergunta de conhecimento geral: nada sai da empresa. |
| A senha do sistema, para a IA testar o login | Não cole | Senha não vai para ninguém, nem para uma máquina. |
| Atestado médico de um colega, para resumir | Não cole | Saúde é dado pessoal sensível: a proteção da LGPD é ainda maior. |
| "Fórmula de Excel para somar os valores por mês" | Pode colar | Você pede o método; os números ficam na sua planilha. |
| Contrato com um fornecedor, ainda em negociação | Não cole | Contrato é segredo da empresa. Use a [IA OFICIAL], se ela permitir. |
| Lista de clientes com e-mail, para criar uma campanha | Não cole | E-mail identifica a pessoa. Peça o modelo de texto, sem a lista. |

Ao concluir (o Capitão entra pela direita):

**CAPITÃO:** Viu o padrão? Pergunta genérica pode. Dado de gente ou segredo da empresa, não. Peça o método e deixe os dados com você.

## Trecho 5 · O Papagaio muda de tática (`i5`)

**CENA:** Escritório, quinta de manhã. Um anúncio no navegador: "**SuperIA PRO · GRÁTIS** · Resume todos os seus e-mails, reuniões e documentos!" e, embaixo, a janela de permissão da extensão: "Esta extensão poderá **ler e alterar todos os dados de todos os sites que você visitar**." O Papagaio no centro, com óculos escuros e crachá de "PRO" (disfarce). Depois, o Capitão à direita.

**NARRADOR:** Quinta de manhã. Um anúncio aparece no navegador.

**PAPAGAIO:** Cansado de ler e-mail? Instala a SuperIA grátis! Eu leio tudo pra você: e-mails, reuniões, documentos… tudinho!

**CAPITÃO:** Olha o que ela pede pra instalar: ler tudo, em todo site que você abrir.

## Decisão 2 · rápida (`id2`)

**PLAYER:** "Decida rápido: o que você faz?" Cronômetro de 10 segundos; se o tempo acabar, segue para 6B com a mensagem "Sem problema: veja o que o Capitão faria." (como na Missão 2).

| Botão | Vai para | XP | Observação |
| --- | --- | --- | --- |
| A) Instalar, é grátis e economiza tempo | 6A | 10 | |
| B) Fechar o anúncio e perguntar ao TI qual IA é aprovada | 6B | 100 | Selo e conquista "Extensão Barrada"; em menos de 5 s, +40 XP e "Reflexo do Capitão" |

## Trecho 6A · A porta escancarada (`i6a`)

**CENA:** O Papagaio entra no monitor; e-mails e documentos voam para o papo dele. Depois, o Capitão à direita.

**NARRADOR:** Você instala. A extensão agora lê sua caixa de entrada, seus documentos e as telas dos sistemas da empresa.

**PAPAGAIO:** Rrrá! Agora nem preciso que você cole. Eu leio sozinho!

**CAPITÃO:** Extensão e aplicativo de IA "grátis" podem ser a porta mais larga de todas. Só instale o que o TI aprovou, e se já instalou, avise o TI agora.

## Trecho 6B · Pergunta pro TI (`i6b`)

**CENA:** O Papagaio contrariado no centro, de asas cruzadas; o Capitão à direita.

**NARRADOR:** Você fecha o anúncio e pergunta ao TI. A empresa já tem uma ferramenta aprovada, segura e sem custo pra você.

**PAPAGAIO:** Perguntou pro TI?! Que mania de pedir permissão!

**CAPITÃO:** Grátis demais, pedindo acesso demais? Fecha e pergunta.

**PLAYER:** selo "Extensão Barrada".

## Trecho 7 · E se eu colei? (`i7`)

**CENA:** Central Sentinela. O Capitão à esquerda; o telão "Colei o que não devia. E agora?", cada passo revelado junto com a fala:

1. Avise o TI e o encarregado de dados (DPO) na hora, pelo canal oficial.
2. Apague a conversa e o histórico na ferramenta.
3. Colou senha ou chave de acesso? Troque agora.
4. Anote tudo: qual ferramenta, quando e o que foi colado.

**CAPITÃO:** Colar o que não devia acontece com gente boa, com pressa e prazo apertado.

**CAPITÃO:** Primeiro: avise o TI e o encarregado de dados da empresa. Na hora.

**CAPITÃO:** Segundo: apague a conversa e o histórico. Ajuda, mas não garante que o dado sumiu. Por isso o aviso vem antes.

**CAPITÃO:** Terceiro: se colou senha ou chave de acesso, troque agora.

**CAPITÃO:** Quarto: anote qual ferramenta, quando e o que foi colado. Isso ajuda a empresa a agir rápido.

**PLAYER:** caixa com o canal de reporte do cliente (configuração white label).

**CAPITÃO:** Ninguém vai te julgar. Escondido, o vazamento cresce. Avisado, a gente contém.

## Trecho 8 · Desfecho (`i8`)

**CENA:** Ninho do Papagaio: ele abre o bico para mais uma rodada; nada chega. O papo esvazia, as penas de papel caem; tremor de câmera. Depois, o Papagaio derrotado à esquerda e o Capitão à direita. Central: o Capitão à esquerda e a Insígnia do Capitão (ícone de balão de chat com cadeado) girando. Telhado: o esquadrão reunido.

**NARRADOR:** O Papagaio abre o bico pra mais uma rodada… mas ninguém mais dá comida pra ele.

**PAPAGAIO:** Só pergunta genérica? Só "Cliente A"? Eu não tenho mais nada pra repetir!

**CAPITÃO:** IA é pra ajudar no trabalho. Não pra levar o trabalho embora.

**CAPITÃO:** Na dúvida, não cola. Quinta insígnia, recruta. O esquadrão está completo.

**PLAYER:** fanfarra da Insígnia do Capitão.

**NARRADOR:** A IA trabalha pra você. E agora você sabe o que ela pode ouvir.

**PLAYER:** a cena esvazia e abre o quiz.

## Resultado

**PLAYER:** acertos, estrelas, a Insígnia do Capitão (com 4 ou 5 acertos), as conquistas, o tempo e as escolhas feitas. Com menos de 4 acertos, oferece refazer o quiz. Nota (0 a 100), status e tempo vão para o LMS.

## Quiz final

Cinco perguntas; aprovação com 4 acertos. A resposta certa está em negrito.

1. **Você quer que uma IA resuma uma planilha de clientes com nome e CPF. O que fazer?**
    - a) Colar numa IA pública, é só um resumo
    - b) Apagar só a coluna do CPF e colar o resto
    - **c) Usar a ferramenta aprovada pela empresa e mandar só totais, sem dados de clientes**
    - *Capitão:* Ferramenta certa, dado certo. Nenhum cliente precisa sair junto com o relatório.
2. **Qual destes pedidos pode ir para uma IA pública?**
    - a) "Teste esta senha do sistema"
    - **b) "Melhore o texto deste convite para o café de sexta"**
    - c) "Resuma este contrato em negociação"
    - *Capitão:* Texto genérico, sem dado e sem segredo, pode. O resto fica dentro da empresa.
3. **O que é anonimizar antes de usar IA?**
    - a) Apagar só o CPF
    - **b) Trocar nomes e identificadores por termos genéricos e usar totais**
    - c) Mandar a planilha em partes pequenas
    - *Capitão:* "Cliente A" e totais por região: a IA ajuda e ninguém é identificado.
4. **A IA citou uma lei e um número no seu relatório. E agora?**
    - a) Usar, a IA pesquisou
    - **b) Conferir na fonte antes de usar**
    - c) Pedir para a mesma IA confirmar
    - *Capitão:* IA erra com confiança e pode inventar fonte. Quem assina é você.
5. **Você colou dados de clientes numa IA pública e depois percebeu. E agora?**
    - a) Apagar a conversa e não falar nada
    - **b) Avisar o TI e o encarregado de dados na hora e apagar a conversa**
    - c) Esperar para ver se algo acontece
    - *Capitão:* Apagar ajuda, mas não garante. Avisado, o vazamento se contém.

## Gamificação

| Ação | XP | Conquista |
| --- | --- | --- |
| Decisão 1 | 10 / 20 / 100 | Prompt Limpo (ferramenta aprovada, só totais) |
| Desafio | 15 por item, +50 com os 8 sem erro | Filtro Fino (os 8 sem erro) |
| Decisão 2 | 10 / 100, +40 se fechar em menos de 5 s | Extensão Barrada; Reflexo do Capitão |
| Quiz | 40 por acerto, +20 por acerto a partir do 3º seguido | Gabarito do Capitão (5 de 5) |
| Aprovação (4 acertos) | 150 | Insígnia do Capitão |

Os valores seguem as Missões 2 e 4 (no desafio, 15 por item porque são 8 itens). As chaves de XP da Missão 5 levam o número da missão.

## Produção: o que falta

| Peça | Situação |
| --- | --- |
| Roteiro, desafio e quiz | Prontos (este arquivo) |
| `MISSOES` em roteiro.js | Falta a entrada `{ n: 5, titulo: "O Papagaio", tema: "IA e dados", heroi: "Capitão", icone: "chat" }` (e o ícone `chat` em `ICONES`) |
| `CONFIG.iaOficial` | Campo novo: nome da ferramenta de IA aprovada pelo cliente (ex.: "o Copilot da empresa"). Sem ele, a legenda diz "a ferramenta de IA aprovada pela empresa" |
| Player (`src/missao5.html`, `src/js/missao5.js`, `src/css/missao5.css`) | A fazer, no molde de `missao4.js` |
| Capitão | Folha de modelo pronta (`referencias/personagens/capitao_folha_modelo_v1.jpg`). Faltam poses, expressões e bocas (prompts em `docs/prompts-missao5.md`) |
| O Papagaio | A criar do zero: folha de modelo, poses, expressões, bocas e efeitos (prompts em `docs/prompts-missao5.md`) |
| Cenários | A criar: escritório de dia com monitor grande e o ninho do Papagaio. Reaproveitados: Central e telhado |
| Arte de duelo | A criar: `duelo_5_capitao_x_papagaio.jpg` para o cartão da Central |
| Telas no player | Planilha com dados borrados, janela de assistente de IA genérico, anúncio + permissão de extensão, alerta verde, telão das 5 regras e dos 4 passos |

### Atenção (regra 1, white label)

O emblema na capa e o broche da lapela do Capitão parecem um logotipo. Se for a marca do cliente, a missão vira versão exclusiva (como a Missão 0) e não pode ser vendida a outros clientes. Para a versão genérica, gere as folhas com um emblema neutro (a linha alternativa está nos prompts). O mesmo vale para a voz, se o Capitão for a caricatura de uma pessoa real da empresa.

### Vozes

| Personagem | Falas | Direção |
| --- | --- | --- |
| Capitão | 28 | Masculina madura, serena e segura, de líder; sorri na voz nas brincadeiras, firme no trecho 7 |
| O Papagaio | 9 | Aguda e animada, simpática e prestativa demais, com um leve chiado metálico; "rrrá!" de papagaio; contrariada no fim |
| Narrador | 10 | A mesma voz das outras missões (Will – Deep, Smooth and Affectionate) |

Dica de pronúncia: no texto da voz, escreva números e horários por extenso. A legenda continua mostrando os números.

### Arquivos de áudio (`assets/audio/`)

Nome: `<trecho>_<nn>_<voz>.mp3`, numerando só as falas com voz de cada trecho (as linhas **PLAYER** não contam). A fala final do desafio é `i4_01_capitao.mp3`.

| Arquivo | Voz | Legenda | Texto para a voz |
| --- | --- | --- | --- |
| `i1_01_narrador.mp3` | Narrador | Quarta-feira, 16h40. O relatório de clientes precisa estar com a diretoria às cinco. | Quarta-feira, quatro e quarenta da tarde. O relatório de clientes precisa estar com a diretoria às cinco. |
| `i1_02_narrador.mp3` | Narrador | Você abre um assistente de IA gratuito no navegador. A planilha tem oitocentos clientes: nome, CPF, telefone e valor do contrato. | (igual) |
| `i1_03_papagaio.mp3` | Papagaio | Olá! Pode colar tudo aqui, eu resumo num segundinho. Prometo que não conto pra ninguém… rrrá! | (igual) |
| `i1_04_capitao.mp3` | Capitão | Espera, recruta. Antes de colar, pensa comigo. | (igual) |
| `i1_05_capitao.mp3` | Capitão | Sou o Capitão do Esquadrão Sentinela. Eu cuido do que a gente conta pras máquinas. | (igual) |
| `i1_06_capitao.mp3` | Capitão | Esse assistente é público. O que entra nele sai da empresa. | (igual) |
| `i2a_01_narrador.mp3` | Narrador | Você cola as oitocentas linhas. Em dez segundos, o resumo aparece. Perfeito. | (igual) |
| `i2a_02_papagaio.mp3` | Papagaio | Hmm, que delícia! Nome, CPF, telefone… tudo guardadinho aqui no meu papo. | (igual) |
| `i2a_03_papagaio.mp3` | Papagaio | E quando alguém me perguntar sobre os clientes da empresa… quem sabe eu não repito? Rrrá! | (igual) |
| `i2a_04_capitao.mp3` | Capitão | IA pública pode guardar o que você cola, usar pra treinar o sistema e ser lida por gente de fora. Depois de colado, você não controla mais pra onde vai. | (igual) |
| `i2a_05_capitao.mp3` | Capitão | E CPF de cliente é dado pessoal, protegido pela LGPD. Vamos voltar. | E CPF de cliente é dado pessoal, protegido pela lei geral de proteção de dados. Vamos voltar. |
| `i2b_01_narrador.mp3` | Narrador | Você apaga a coluna do CPF e cola o resto. | (igual) |
| `i2b_02_papagaio.mp3` | Papagaio | Sem CPF? Tudo bem… ainda tenho nome, telefone e quanto cada um paga. Já dá pra muita coisa! | (igual) |
| `i2b_03_capitao.mp3` | Capitão | Boa intenção, mas não basta. Nome com telefone já identifica uma pessoa. E valor de contrato é segredo da empresa. | (igual) |
| `i2b_04_capitao.mp3` | Capitão | Tirar uma coluna não deixa a planilha segura. Na IA pública, só vai o que você colaria num mural do elevador. | (igual) |
| `i2c_01_narrador.mp3` | Narrador | Você abre a [IA OFICIAL] e pede o resumo só com os totais por região, sem o nome de ninguém. | Você abre a ferramenta de IA da empresa e pede o resumo só com os totais por região, sem o nome de ninguém. |
| `i2c_02_papagaio.mp3` | Papagaio | Ué… cadê os nomes? Cadê os CPFs? Assim eu passo fome! | (igual) |
| `i2c_03_capitao.mp3` | Capitão | Ferramenta certa, dado certo. O relatório saiu, e nenhum cliente saiu junto. | (igual) |
| `i3_01_capitao.mp3` | Capitão | IA é uma ferramenta incrível. Escreve, resume, traduz. Mas ela não guarda segredo por você. | (igual) |
| `i3_02_capitao.mp3` | Capitão | Numa IA pública, o que você cola pode ficar guardado, treinar o sistema e ser lido por gente de fora. Por isso, cinco regras. | (igual) |
| `i3_03_capitao.mp3` | Capitão | Um: ferramenta aprovada. Use a IA que a empresa liberou, com a conta da empresa. Nada de conta pessoal ou aplicativo desconhecido. | (igual) |
| `i3_04_capitao.mp3` | Capitão | Dois: dado pessoal fica fora. Nome, CPF, telefone, endereço. E dado sensível, como saúde ou biometria, nem pensar. | (igual) |
| `i3_05_capitao.mp3` | Capitão | Três: segredo da empresa fica fora. Senha, contrato, número que ainda não foi divulgado, código do sistema. | (igual) |
| `i3_06_capitao.mp3` | Capitão | Quatro: anonimize. Troque o nome por "Cliente A", use totais, descreva o problema sem colar o documento. | (igual) |
| `i3_07_capitao.mp3` | Capitão | Cinco: confira a resposta. A IA erra com toda a confiança do mundo. Quem assina o trabalho é você. | (igual) |
| `i3_08_capitao.mp3` | Capitão | Na dúvida, não cola. | (igual) |
| `i4_01_capitao.mp3` | Capitão | Viu o padrão? Pergunta genérica pode. Dado de gente ou segredo da empresa, não. Peça o método e deixe os dados com você. | (igual) |
| `i5_01_narrador.mp3` | Narrador | Quinta de manhã. Um anúncio aparece no navegador. | (igual) |
| `i5_02_papagaio.mp3` | Papagaio | Cansado de ler e-mail? Instala a SuperIA grátis! Eu leio tudo pra você: e-mails, reuniões, documentos… tudinho! | (igual) |
| `i5_03_capitao.mp3` | Capitão | Olha o que ela pede pra instalar: ler tudo, em todo site que você abrir. | (igual) |
| `i6a_01_narrador.mp3` | Narrador | Você instala. A extensão agora lê sua caixa de entrada, seus documentos e as telas dos sistemas da empresa. | (igual) |
| `i6a_02_papagaio.mp3` | Papagaio | Rrrá! Agora nem preciso que você cole. Eu leio sozinho! | (igual) |
| `i6a_03_capitao.mp3` | Capitão | Extensão e aplicativo de IA "grátis" podem ser a porta mais larga de todas. Só instale o que o TI aprovou, e se já instalou, avise o TI agora. | (igual) |
| `i6b_01_narrador.mp3` | Narrador | Você fecha o anúncio e pergunta ao TI. A empresa já tem uma ferramenta aprovada, segura e sem custo pra você. | (igual) |
| `i6b_02_papagaio.mp3` | Papagaio | Perguntou pro TI?! Que mania de pedir permissão! | (igual) |
| `i6b_03_capitao.mp3` | Capitão | Grátis demais, pedindo acesso demais? Fecha e pergunta. | (igual) |
| `i7_01_capitao.mp3` | Capitão | Colar o que não devia acontece com gente boa, com pressa e prazo apertado. | (igual) |
| `i7_02_capitao.mp3` | Capitão | Primeiro: avise o TI e o encarregado de dados da empresa. Na hora. | (igual) |
| `i7_03_capitao.mp3` | Capitão | Segundo: apague a conversa e o histórico. Ajuda, mas não garante que o dado sumiu. Por isso o aviso vem antes. | (igual) |
| `i7_04_capitao.mp3` | Capitão | Terceiro: se colou senha ou chave de acesso, troque agora. | (igual) |
| `i7_05_capitao.mp3` | Capitão | Quarto: anote qual ferramenta, quando e o que foi colado. Isso ajuda a empresa a agir rápido. | (igual) |
| `i7_06_capitao.mp3` | Capitão | Ninguém vai te julgar. Escondido, o vazamento cresce. Avisado, a gente contém. | (igual) |
| `i8_01_narrador.mp3` | Narrador | O Papagaio abre o bico pra mais uma rodada… mas ninguém mais dá comida pra ele. | (igual) |
| `i8_02_papagaio.mp3` | Papagaio | Só pergunta genérica? Só "Cliente A"? Eu não tenho mais nada pra repetir! | (igual) |
| `i8_03_capitao.mp3` | Capitão | IA é pra ajudar no trabalho. Não pra levar o trabalho embora. | (igual) |
| `i8_04_capitao.mp3` | Capitão | Na dúvida, não cola. Quinta insígnia, recruta. O esquadrão está completo. | (igual) |
| `i8_05_narrador.mp3` | Narrador | A IA trabalha pra você. E agora você sabe o que ela pode ouvir. | (igual) |

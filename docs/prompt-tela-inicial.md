# Prompt · tela inicial (Nano Banana)

Arte de abertura do player (`bg_telhado.jpg`, usada em `bg: "title"`). O player desenha por cima: o título ESQUADRÃO SENTINELA (canto superior esquerdo), o painel da missão (terço direito) e o letreiro do prédio com a logo do cliente. Por isso a imagem **não leva texto nem logo** (regra white label) e deixa espaço livre.

**Anexar como referência:** `referencias/personagens/lupa_folha_modelo_v1.jpg` (Lupa), `referencias/cenarios/cenario_telhado_v1.jpg` (cenário), `referencias/viloes/*_folha_modelo_v1.jpg` (silhuetas dos vilões).

```
Ilustração 2D flat de cena de abertura de série animada de segurança da informação, formato 16:9 horizontal, 2560x1440. Estilo: contorno limpo e escuro, cores chapadas, sombreamento simples em blocos, estética de desenho animado adulto-jovem, sem texturas fotográficas.

Cena: telhado de um prédio comercial à noite, céu azul-marinho profundo com estrelas pequenas e uma lua crescente clara no canto superior direito. Skyline da cidade ao fundo em azul escuro, com algumas janelas acesas em amarelo âmbar.

Personagem principal: a LUPA, exatamente como na folha de modelo anexada (casaco longo azul-petróleo #2B5F6E, capa âmbar #F2A93B, calça #25324C, óculos redondos, cabelo preto chanel, lupa de cabo de madeira na mão). Em pé, de frente, postura heroica e calma, olhando para a câmera, ocupando cerca de 60% da altura da imagem. Posicionada no centro-esquerda, com o centro do corpo a 42% da largura da imagem.

Ameaça: no fundo, sobre outros prédios e na névoa da cidade, quatro silhuetas escuras e ameaçadoras dos vilões, só o contorno e olhos brilhantes, sem detalhes: (1) um homem de sobretudo e chapéu com uma vara de pescar e um anzol em forma de envelope; (2) um gigante feito de blocos de teclas de teclado com olhos vermelhos; (3) uma massa de gosma verde-azulada escorrendo; (4) uma figura que muda de aparência, metade rosto humano, metade máscara reptiliana. Distribuídas ao longo do horizonte, pequenas e distantes, em tons de azul quase preto com brilhos vermelhos e verdes discretos.

Composição: a metade esquerda e o centro concentram a ação. O TERÇO DIREITO da imagem (a partir de 66% da largura) fica visualmente calmo, escuro e sem personagens, pois receberá um painel de texto por cima. No prédio do lado direito, um letreiro retangular LISO E VAZIO (painel azul fosco, sem nenhum texto, logo ou desenho), ocupando de 67% a 87% da largura e de 7% a 20% da altura. Deixe o canto superior esquerdo (até 35% da largura e 25% da altura) limpo, só céu, para o título.

Iluminação: luz azulada da lua e luz quente âmbar vindaca das janelas, contraluz suave recortando a capa da Lupa. Atmosfera de vigilância e coragem, tensão leve, nada macabro.

Restrições: nenhum texto, letra, número, logotipo ou marca d'água em lugar nenhum da imagem. Sem outros personagens humanos em primeiro plano. Sem sangue ou armas.
```

**Variação sem vilões (mais limpa):** apague o parágrafo "Ameaça" e acrescente "skyline vazia, apenas o brilho vermelho de uma antena distante".

**Depois de gerar:** salve em `assets/img/bg_telhado.jpg` (mesma proporção 16:9; o player usa essa imagem também na Missão 1) ou, para um fundo exclusivo da abertura, como `bg_abertura.jpg` e peça para apontar `case "title"` de `cenas.js` para ele.

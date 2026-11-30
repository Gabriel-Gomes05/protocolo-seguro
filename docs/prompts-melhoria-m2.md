# Prompts · Melhoria da Força Bruta e da Chave-Mestra (v2)

Refação das folhas da Missão 2 no Gemini (Nano Banana). Os prompts v1 continuam em `prompts-forca-bruta.md` e `prompts-chave-mestra.md`. Estes corrigem o que ficou fraco nas folhas v1.

## O que está errado nas v1

**Força Bruta** (`forca_bruta_folha_v1.jpg`, `forca_bruta_poses_a_v1.jpg`)
- Tem proporção de soldado comum, não de gigante: cabeça grande em relação ao corpo, ombros estreitos e mãos do tamanho normal.
- As placas parecem blocos de armadura genéricos, não **teclas de teclado** (falta o formato de tecla com topo côncavo e o vão entre elas).
- Há símbolos nas placas do peito ("T", "≡"). Nenhuma tecla pode ter letra ou símbolo.
- O molho de chaves fica pendurado no meio das pernas, o que lê mal e atrapalha o recorte.
- As poses são duras e simétricas: o soco não tem escorço e "insistindo" parece flexão de braço.

**Chave-Mestra** (`chave_mestra_folha_modelo_v1.jpg`, `chave_mestra_poses_expressoes_v1.jpg`)
- Cabeça grande e corpo curto, com cara de avatar e não do herói da série (a Lupa tem ~7 cabeças de altura).
- O token troca de braço (pose 6) e aparece duplicado (pose 4).
- Pés juntos, capa reta e braços colados ao corpo deixam as poses sem peso.
- Nas expressões, quase só a boca muda: sobrancelhas, olhos e bochechas ficam iguais.

## Ordem de trabalho

1. Gere a **folha de modelo v2** de cada personagem e aprove-a antes de seguir. Comece pela "Trava de rosto" (abaixo), que edita a v1 e preserva a cabeça. Os prompts FB-1 e CM-1 redesenham do zero e só valem se a trava não der conta do corpo.
2. Gere poses, expressões e bocas v2 **anexando a folha v2** (não a v1).
3. Anexe também `referencias/personagens/lupa_poses_v1.jpg` como **referência de estilo da série** (traço, proporção, sombreamento), deixando claro no prompt que é só estilo.
4. Recorte para `assets/img/` com os mesmos nomes. Depois do recorte, confira `escala` e `ancora` por pose em `HEROIS.forca` e a atuação `.act-chave-<pose>` em `missao2.css`, porque a proporção nova muda o pé e a altura.

**Lados da Chave-Mestra (28/nov/2026, seguindo a folha v2):** escudo no antebraço DIREITO dele e token no pulso ESQUERDO. A v1 era o contrário; os prompts abaixo já seguem a v2.

## Como manter o rosto

O Gemini troca o rosto quando precisa **redesenhar** a pessoa. A saída é nunca pedir um personagem "novo": pedir uma **edição** de uma imagem que já tem o rosto certo e travar a cabeça.

1. **Anexe o rosto como primeira imagem, sozinho.** Use os recortes que já existem: `referencias/personagens/rosto_chave_mestra_frente.png` (Chave-Mestra) e `referencias/personagens/rosto_forca_bruta_frente.png` + `rosto_forca_bruta_tresquartos.png` (Força Bruta; a de três-quartos tem mais resolução). Abra o prompt com "A imagem 1 é o rosto oficial: não mude nada nele". Corpo e estilo vêm nas imagens seguintes.
2. **Mude o corpo por edição, não por geração.** Para a folha de modelo v2, use o prompt "Trava de rosto" abaixo em cima da folha v1: o Gemini mexe do pescoço para baixo e preserva a cabeça.
3. **Na mudança de proporção, mexa no corpo, não na cabeça.** Peça "corpo mais alto e mais largo, cabeça do mesmo tamanho e igual". Pedir "cabeça menor" faz o Gemini redesenhar o rosto. Se precisar diminuir a cabeça, faça depois, no editor, redimensionando a camada.
4. **Uma conversa por personagem.** Quando o rosto começar a mudar (costuma acontecer depois de 3 ou 4 pedidos), abra uma conversa nova com o rosto e a folha aprovada anexados.
5. **Expressões e bocas saem do mesmo rosto de frente.** Peça "edite esta imagem e mude só a expressão", uma de cada vez se a folha de 8 variar demais.
6. **Último recurso: colar a cabeça.** Se o corpo novo ficou ótimo e só o rosto saiu errado, recorte a cabeça da v1 e cole por cima no editor (Photopea, gratuito). No traço chapado a emenda some na gola.
7. **Confira antes de aprovar:** ponha o rosto novo ao lado do `*_cara_*.png` atual, com o mesmo tamanho. Formato dos óculos, barba e linha do cabelo (Chave-Mestra), rosto anguloso e cabelo raspado (Força Bruta) precisam bater.

### Trava de rosto · Chave-Mestra (edição da folha v1)

Anexe: 1) `referencias/personagens/rosto_chave_mestra_frente.png`, 2) `referencias/personagens/chave_mestra_folha_modelo_v1.jpg`, 3) `referencias/personagens/lupa_poses_v1.jpg`.

```
Edite a imagem 2. A imagem 1 é o rosto oficial do personagem: a cabeça (rosto, óculos retangulares de aro fino, barba, cabelo, orelhas, expressão) deve ficar EXATAMENTE igual, mesmo tamanho, mesmo traço, mesmas cores. Não redesenhe a cabeça.

Mude só do pescoço para baixo: corpo mais alto e atlético, com proporção de herói de desenho animado como na imagem 3 (cerca de 7 cabeças de altura), ombros largos, cintura mais fina, pernas longas, pés afastados na largura dos ombros, capa com leve volume. Mantenha o traje, o cadeado no peito, o escudo no antebraço DIREITO e um só token verde no pulso ESQUERDO.

A imagem 3 serve só como referência de estilo e proporção; não copie nada da personagem dela. Mantenha as 4 vistas (frente, três-quartos, perfil, costas), fundo branco liso, sem texto, sem marca d'água.
```

### Trava de rosto · Força Bruta (edição da folha v1)

Anexe: 1) `referencias/personagens/rosto_forca_bruta_frente.png`, 2) `referencias/personagens/rosto_forca_bruta_tresquartos.png`, 3) `referencias/viloes/forca_bruta_folha_modelo_v1.jpg`, 4) `referencias/personagens/lupa_poses_v1.jpg`.

A folha v1 ainda tem o capacete antigo, por isso o prompt manda trocar a cabeça pela dos recortes.

```
Edite a imagem 3. As imagens 1 (de frente) e 2 (de três-quartos) são o rosto oficial da personagem: rosto anguloso, cabelo grisalho raspado bem curto, olhos vermelhos brilhantes sem pupila, SEM capacete. Tire o capacete da imagem 3 e coloque essa cabeça em todas as vistas, EXATAMENTE igual às imagens 1 e 2: mesmo traço, mesmas cores, mesmas proporções do rosto. Não invente outro rosto.

Mude também o corpo: transforme o corpo numa gigante, bem mais alta e massiva, com ombros duas vezes mais largos, braços grossos e luvas enormes (cada punho maior que a cabeça), para que a cabeça pareça pequena em relação ao corpo. As placas da armadura viram teclas de teclado mecânico: quadradas, cantos arredondados, topo côncavo, vão escuro entre elas, todas lisas, sem letras nem símbolos, algumas brilhando em vermelho. Mova o molho de chaves antigas para uma argola no quadril direito, ao lado do corpo.

A imagem 4 serve só como referência de estilo; não copie nada da personagem dela. Mantenha as 4 vistas, fundo branco liso, sem texto, sem marca d'água.
```

Com a folha v2 aprovada, nas poses, expressões e bocas (FB-2 a FB-5, CM-2 a CM-4) anexe sempre **o rosto como imagem 1** e a folha v2 como imagem 2, e comece o prompt com: "A imagem 1 é o rosto oficial: mantenha-o exatamente igual em todas as poses."

Regras para o recorte (valem para todas as folhas): fundo branco liso, figuras bem separadas, corpo inteiro sem cortar pés nem capa, sem sombra no chão, sem texto.

---

## Força Bruta

### FB-1 · Folha de modelo v2 → `forca_bruta_folha_modelo_v2.jpg`

Anexe: `referencias/viloes/forca_bruta_soco_v1.png` (rosto), `referencias/viloes/forca_bruta_folha_modelo_v1.jpg` (armadura) e `referencias/personagens/lupa_poses_v1.jpg` (só estilo).

```
Redesenhe a personagem das duas primeiras imagens anexas como uma vilã GIGANTE e imponente, mantendo a identidade: mulher adulta de uns 45 anos, rosto anguloso com maçãs do rosto marcadas e queixo forte, cabelo grisalho raspado bem curto, olhos vermelhos brilhantes sem pupila, sem capacete.

Use a terceira imagem anexa SOMENTE como referência de estilo (traço, espessura do contorno, cores chapadas, sombreamento em dois tons). Não copie nada da personagem dela.

Proporção de gigante: cerca de 8 cabeças de altura, cabeça pequena em relação ao corpo, ombros muito largos (mais que o dobro da largura da cabeça de cada lado), tronco em V, braços grossos e luvas enormes, com cada punho maior que a cabeça dela. Pernas firmes e afastadas. A silhueta deve ler como "força bruta" mesmo toda preenchida de preto.

A armadura é feita de TECLAS DE TECLADO MECÂNICO de verdade: cada placa é uma tecla quadrada de cantos arredondados, topo levemente côncavo, borda chanfrada e um vão escuro entre uma tecla e outra. Teclas de tamanhos variados, como num teclado (algumas largas como a barra de espaço nos ombros e no cinto). Cor cinza-grafite #3A3D45 com topo um tom mais claro #50545E. Umas 8 teclas brilham em vermelho #E5383B (ombros, centro do peito, antebraços). TODAS AS TECLAS SÃO LISAS: sem letras, sem números, sem símbolos, sem traços.

Por baixo, malha preta com gola alta. Botas pretas de blocos. Uma argola grande de metal presa no QUADRIL DIREITO, ao lado do corpo, com um molho de chaves antigas de ferro penduradas.

Folha de modelo com 4 vistas de corpo inteiro, lado a lado, mesma escala, bem espaçadas: frente, três-quartos, perfil e costas. Postura neutra de pé, braços levemente afastados do corpo, expressão de sorriso frio.

Fundo branco liso. Sem sombra no chão, sem texto, sem números, sem letras, sem marca d'água.
```

### FB-2 · Poses A v2 (ataque) → `forca_bruta_poses_a_v2.jpg`

Anexe: `forca_bruta_folha_modelo_v2.jpg` e `lupa_poses_v1.jpg` (só estilo).

```
Use exatamente a personagem da primeira imagem anexa, sem mudar nada no visual: a gigante de armadura de teclas de teclado mecânico cinza-grafite, teclas lisas sem nenhuma letra ou símbolo, algumas brilhando em vermelho, cabelo grisalho raspado, olhos vermelhos brilhantes, luvas enormes e molho de chaves antigas no quadril direito. Mantenha a proporção de gigante (cabeça pequena, ombros muito largos, punhos maiores que a cabeça). A segunda imagem é só referência de estilo.

Folha de poses de corpo inteiro, ilustração 2D flat, contorno limpo, cores chapadas, sombreamento em dois tons. Poses com peso e intenção: quadril e ombros inclinados, peso numa perna, nada simétrico nem duro.

4 poses lado a lado, uma fileira, mesma escala, pés na mesma linha de base, bastante espaço vazio entre elas:
1. Aquecendo: estalando os nós dos dedos, um punho enorme dentro da outra mão na frente do peito, ombros curvados para a frente, cabeça baixa, olhar por baixo das sobrancelhas, sorriso malicioso.
2. Soco: soco direto para a ESQUERDA da imagem, braço direito todo esticado, punho em primeiro plano e maior por perspectiva, perna de trás esticada, perna da frente dobrada, tronco girado no golpe, dentes cerrados.
3. Insistindo: os dois punhos juntos erguidos bem acima da cabeça, prestes a martelar para baixo, corpo arqueado para trás como quem pega impulso, expressão teimosa.
4. Comemorando: braços abertos para cima em V, peito estufado, cabeça jogada para trás, gargalhando de boca aberta.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem punhos. Sem sombra no chão, sem efeitos, sem faíscas, sem texto, sem letras, sem marca d'água.
```

### FB-3 · Poses B v2 (reação) → `forca_bruta_poses_b_v2.jpg`

Mesmos anexos da FB-2.

```
Use exatamente a personagem da primeira imagem anexa, sem mudar nada no visual (gigante, armadura de teclas lisas sem letras, algumas vermelhas, cabelo grisalho raspado, olhos vermelhos, luvas enormes, chaves no quadril direito). A segunda imagem é só referência de estilo.

Folha de poses de corpo inteiro, mesmo estilo, poses com peso e assimetria.

4 poses lado a lado, uma fileira, mesma escala, pés na mesma linha de base, bastante espaço entre elas:
1. Lendo: segurando com as duas mãos, perto do rosto, uma longa tira de papel contínuo que cai em dobras até o chão na frente dela, coberta só por linhas cinza abstratas (nada legível); corpo levemente curvado, olhar guloso, língua no canto da boca.
2. Reverência irônica: tronco curvado para a frente, mão direita no peito, braço esquerdo aberto para o lado com a mão espalmada, uma perna recuada, olhar para cima com sorriso de deboche.
3. Furiosa: punhos fechados descendo ao lado do corpo, ombros erguidos até as orelhas, pernas afastadas e firmes, inclinada para a frente, bocão aberto gritando, olhos vermelhos arregalados.
4. Ameaça: corpo de três-quartos virado para a esquerda como quem vai embora, cabeça olhando para trás por cima do ombro, braço esquerdo apontando para a DIREITA da imagem, olhar estreito e sorriso frio.

Fundo branco liso. Corpo inteiro visível. Sem sombra no chão, sem texto, sem letras, sem números, sem marca d'água.
```

### FB-4 · Expressões v2 → `forca_bruta_expressoes_v2.jpg`

```
Use exatamente a personagem da imagem anexa (mesmo rosto anguloso, cabelo grisalho raspado, olhos vermelhos brilhantes sem pupila, gola preta alta e ombreiras de teclas lisas).

Folha de expressões no mesmo estilo, só cabeça e ombros, de frente, mesma escala e mesma posição da cabeça em todas, duas fileiras de 4, com espaço entre elas. Expressões EXAGERADAS como em desenho animado: o rosto todo muda (sobrancelhas, pálpebras, bochechas, rugas da testa e do nariz), não só a boca.
1. Sorriso malicioso: canto da boca puxado para um lado, uma sobrancelha erguida, pálpebras semicerradas.
2. Falando com deboche: boca aberta mostrando os dentes de cima, sobrancelhas altas.
3. Concentrada: olhos estreitos, testa franzida, lábios apertados.
4. Gargalhando: boca enorme aberta, olhos fechados em arco, cabeça levemente para trás.
5. Surpresa indignada: sobrancelhas no alto da testa, olhos arregalados, boca em "o".
6. Furiosa: gritando, sobrancelhas em V bem marcado, rugas no nariz, veia na têmpora.
7. Frustrada: bico de birra, bochechas infladas, olhar de lado.
8. Piscando com deboche: um olho fechado, sorriso de canto, queixo erguido.

Fundo branco liso. Sem texto, sem números, sem marca d'água.
```

### FB-5 · Bocas v2 → `forca_bruta_bocas_v2.jpg`

```
Use exatamente a personagem da imagem anexa. Só cabeça e ombros, de frente, no mesmo estilo.

3 versões lado a lado, IDÊNTICAS pixel a pixel em tudo (enquadramento, posição da cabeça, olhos vermelhos, sobrancelhas, cabelo, gola, ombros), mudando SOMENTE a boca:
1. Boca fechada, sorriso de canto.
2. Boca entreaberta, dentes de cima aparecendo.
3. Boca bem aberta, como quem fala a vogal "a".

Fundo branco liso, bastante espaço entre as três. Sem texto, sem marca d'água.
```

---

## Chave-Mestra

### CM-1 · Folha de modelo v2 → `chave_mestra_folha_modelo_v2.jpg`

Anexe: `chave_mestra_folha_modelo_v1.jpg` (identidade) e `lupa_poses_v1.jpg` (só estilo).

```
Redesenhe o personagem da primeira imagem anexa com proporção de HERÓI DE DESENHO ANIMADO, mantendo a identidade: homem adulto de uns 35 anos, cabelo castanho-escuro curto com topete, barba escura cheia e bem aparada, óculos retangulares de aro fino prateado, sorriso simpático e confiante.

Use a segunda imagem anexa SOMENTE como referência de estilo e de proporção (traço, espessura do contorno, cores chapadas, sombreamento em dois tons, cerca de 7 cabeças de altura). Não copie nada da personagem dela.

Corpo: cerca de 7 cabeças de altura, ombros largos, peito definido, cintura mais fina, pernas longas. Cabeça menor que na imagem anexa.

Traje (igual ao da imagem anexa): macacão azul #4A6A9A com linhas de circuito em azul-claro #A9C4E8, cadeado prateado no centro do peito, cinto azul-marinho, luvas e botas azul-marinho #24345A, capa azul-marinho #1E2A4A presa nos ombros. ESCUDO redondo de metal com um cadeado em relevo, preso SEMPRE no antebraço DIREITO dele. TOKEN de pulso (aparelho com tela verde #3BE8A0) SEMPRE no pulso ESQUERDO dele, só um.

Folha de modelo com 4 vistas de corpo inteiro, lado a lado, mesma escala, bem espaçadas: frente, três-quartos, perfil e costas. Postura de herói: pés afastados na largura dos ombros, peito aberto, capa com leve volume e caimento, não reta.

Fundo branco liso. Sem sombra no chão, sem texto, sem números, sem letras, sem logotipo, sem marca d'água.
```

### CM-2 · Poses v2 → `chave_mestra_poses_v2.jpg`

Anexe: `chave_mestra_folha_modelo_v2.jpg` e `lupa_poses_v1.jpg` (só estilo).

```
Use exatamente o personagem da primeira imagem anexa, sem mudar nada no visual nem na proporção: barba escura cheia, cabelo castanho curto, óculos retangulares de aro fino, traje azul com linhas de circuito claras, cadeado prateado no peito, capa azul-marinho. Escudo-cadeado SEMPRE no antebraço DIREITO. Token de tela verde SEMPRE no pulso ESQUERDO, um só. Capa lisa, sem capuz. A segunda imagem é só referência de estilo.

Folha de poses de corpo inteiro, ilustração 2D flat, contorno limpo, cores chapadas, sombreamento em dois tons. Poses vivas: peso numa perna, ombros e quadril inclinados, braços afastados do corpo para a silhueta ficar clara, capa se movendo com o gesto.

6 poses lado a lado, uma fileira, mesma escala, pés na mesma linha de base, bastante espaço vazio entre elas:
1. Apontando: corpo de três-quartos, braço esquerdo esticado apontando para a DIREITA da imagem, escudo baixo no braço direito, olhando para onde aponta, sorriso confiante, capa esvoaçando para trás.
2. Braços cruzados: braços cruzados no peito (o token aparecendo por cima), peso numa perna, cabeça levemente inclinada, sorriso de canto.
3. Defesa: escudo erguido na frente do corpo com o braço direito, pernas afastadas e dobradas, corpo abaixado atrás do escudo, olhar firme por cima dele.
4. Explicando o token: braço esquerdo dobrado mostrando a tela verde do pulso para quem assiste, mão direita apontando para a tela, sorriso de professor.
5. Comemorando: punho esquerdo erguido bem alto (token à mostra), joelho direito levantado, sorriso aberto, capa voando.
6. Pensativo: mão esquerda no queixo, braço direito cruzado sob o cotovelo esquerdo, olhar para o lado e para cima, sobrancelhas franzidas.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem capa. Sem sombra no chão, sem texto, sem números, sem letras, sem marca d'água.
```

### CM-3 · Expressões v2 → `chave_mestra_expressoes_v2.jpg`

```
Use exatamente o personagem da imagem anexa (mesmo rosto, barba, cabelo, óculos retangulares de aro fino e gola do traje azul).

Folha de expressões no mesmo estilo, só cabeça e ombros, de frente, mesma escala e mesma posição da cabeça em todas, duas fileiras de 4, com espaço entre elas. Expressões EXAGERADAS como em desenho animado: sobrancelhas, olhos atrás dos óculos, bochechas e testa mudam junto com a boca.
1. Confiante: sorriso fechado, uma sobrancelha um pouco mais alta.
2. Falando: boca aberta, sobrancelhas erguidas, olhar simpático.
3. Sério: boca reta, sobrancelhas baixas e retas.
4. Preocupado: sobrancelhas inclinadas para cima no meio, boca torta.
5. Surpreso: olhos arregalados, sobrancelhas no alto, boca em "o".
6. Piscando: um olho fechado, sorriso de canto, cabeça levemente inclinada.
7. Bravo e determinado: sobrancelhas em V, dentes cerrados.
8. Rindo: olhos fechados em arco, boca aberta, bochechas erguidas.

Fundo branco liso. Sem texto, sem números, sem marca d'água.
```

### CM-4 · Bocas v2 → `chave_mestra_bocas_v2.jpg`

```
Use exatamente o personagem da imagem anexa. Só cabeça e ombros, de frente, no mesmo estilo.

3 versões lado a lado, IDÊNTICAS em tudo (enquadramento, posição da cabeça, olhos, óculos, sobrancelhas, barba, gola), mudando SOMENTE a boca dentro da barba:
1. Boca fechada, sorriso leve.
2. Boca entreaberta, dentes de cima aparecendo.
3. Boca bem aberta, como quem fala a vogal "a".

Fundo branco liso, bastante espaço entre as três. Sem texto, sem marca d'água.
```

---

## Recorte das folhas v2

Salve cada folha aprovada em `referencias/personagens/` com o nome indicado no prompt e rode `npm run recortar -- <folha> <nomes...>` (`scripts/recortar-folha.py`, Python com Pillow, numpy e scipy). O script tira o fundo branco, separa as figuras pelas faixas vazias, põe todas na mesma escala e grava em `assets/img/`. Rode primeiro com `--teste` para conferir se achou o número certo de figuras, e abra a `previa.jpg` para conferir olhos, dentes e bordas (`--buracos` apaga branco fechado; valores baixos apagam também olhos e dentes). Se as figuras se encostarem, `--cortes X1,X2,...` corta nas colunas dadas (px da folha).

Resolução: as v1 ficaram pequenas demais (poses de 270 a 500 px, rostos de ~130 px) e borram em tela cheia. Nas v2, use `--altura 900` nas poses e `--altura 420` nos rostos.

```bash
# Força Bruta
npm run recortar -- referencias/personagens/forca_bruta_poses_a_v2.jpg forca_aquece forca_soco forca_insiste forca_comemora --altura 900 --buracos 3000 --previa previa.jpg
npm run recortar -- referencias/personagens/forca_bruta_poses_b_v2.jpg forca_le forca_reverencia forca_furiosa forca_ameaca --altura 900 --buracos 3000 --previa previa.jpg
npm run recortar -- referencias/personagens/forca_bruta_expressoes_v2.jpg forca_cara_malicioso forca_cara_deboche forca_cara_concentrada forca_cara_gargalhando forca_cara_surpresa forca_cara_furiosa forca_cara_frustrada forca_cara_piscando --linhas 2 --altura 420
npm run recortar -- referencias/personagens/forca_bruta_bocas_v2.jpg forca_cara_neutra forca_cara_falando forca_cara_gritando --altura 420

# Chave-Mestra (frente e três-quartos saem da folha de modelo; perfil e costas não são usados)
# a folha v2 foi espelhada (token no pulso esquerdo), por isso a ordem é costas, perfil, três-quartos, frente
npm run recortar -- referencias/personagens/chave_mestra_folha_modelo_v2.jpg chave_costas chave_perfil chave_tresquartos chave_frente --altura 1000 --buracos 3000 --previa previa.jpg
npm run recortar -- referencias/personagens/chave_mestra_poses_v2.jpg chave_aponta chave_cruzado chave_escudo chave_token chave_comemora chave_pensa --altura 900 --buracos 3000 --previa previa.jpg
npm run recortar -- referencias/personagens/chave_mestra_expressoes_v2.jpg chave_cara_confiante chave_cara_falando chave_cara_serio chave_cara_preocupado chave_cara_surpreso chave_cara_piscando chave_cara_bravo chave_cara_rindo --linhas 2 --altura 420
npm run recortar -- referencias/personagens/chave_mestra_bocas_v2.jpg chave_boca1 chave_boca2 chave_boca3 --altura 420
```

A expressão 2 da Força Bruta ("falando com deboche") vira `forca_cara_deboche` para não sobrescrever `forca_cara_falando`, que é uma das 3 bocas do close. Na folha de poses B, a tira de papel da pose "lendo" toca o chão na frente dela: se o script achar 5 figuras, afaste a tira no editor ou peça ao Gemini para afastar as poses.

Depois do recorte, atualize em `missao2.js` o `ancora` de cada pose (o segundo número é a "largura/altura" que o script mostra; o primeiro é o centro da cabeça na largura do recorte, medido a olho) e a `escala` da Força Bruta, e confira as poses no player (`src/missao2.html`).

## Se o Gemini errar

| Problema | Frase para pedir a correção (na mesma conversa) |
| --- | --- |
| Voltou a pôr letras ou símbolos nas teclas | "Apague todos os símbolos e letras das teclas; todas lisas, sem mudar mais nada." |
| Força Bruta ficou do tamanho de uma pessoa comum | "Deixe-a mais massiva: cabeça menor, ombros duas vezes mais largos, punhos maiores que a cabeça." |
| Token trocou de braço ou duplicou | "O token fica só no pulso esquerdo dele e o escudo só no antebraço direito. Corrija sem mudar a pose." |
| Personagem mudou de rosto entre as poses | Recomece a conversa anexando só a folha de modelo v2 aprovada. |
| Poses encostando umas nas outras | "Afaste as poses: deixe pelo menos meia largura de corpo de espaço branco entre elas." |

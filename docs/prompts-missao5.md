# Prompts · Missão 5 (Capitão × Papagaio)

Para gerar no Gemini (Nano Banana). **Uma folha por pedido** (folhas com tudo junto saem em baixa resolução). Salve em `referencias/personagens/` (personagens), `referencias/viloes/` (folha de modelo do vilão), `referencias/cenarios/` (cenários) e `referencias/duelos/` (arte de duelo) com o nome indicado. Depois, `npm run recortar` separa as figuras.

Regras para o recorte funcionar: fundo branco liso, poses bem separadas (nada encostando), corpo inteiro sem cortar pés, capa nem cauda, sem sombra no chão, sem texto.

Referências:
- **Capitão:** `referencias/personagens/capitao_folha_modelo_v1.jpg` (já pronta). Anexe sempre ela.
- **Papagaio:** não existe ainda. Gere primeiro a folha 6; depois de aprovada, anexe só ela nas folhas seguintes.

**Emblema (white label):** nos prompts do Capitão está "mesmo emblema quadrado". Se o emblema for a marca do cliente e você quiser a versão genérica, troque essa frase por: *"troque o emblema da capa e o broche da lapela por um escudo simples cinza-claro, sem letras nem logotipo"*.

## Ordem de geração

| # | Arquivo | Para quê |
| --- | --- | --- |
| 1 | `capitao_poses_a_v1.jpg` | 4 poses de explicação |
| 2 | `capitao_poses_b_v1.jpg` | 4 poses de reação e vitória |
| 3 | `capitao_expressoes_v1.jpg` | 8 rostos para o comunicador e o close |
| 4 | `capitao_bocas_v1.jpg` | 3 bocas para a fala |
| 5 | `capitao_rosto_frente_v1.jpg` | close de quadrinho (opcional) |
| 6 | `papagaio_folha_modelo_v1.jpg` | **define o vilão**: 4 vistas |
| 7 | `papagaio_poses_a_v1.jpg` | 4 poses do golpe |
| 8 | `papagaio_poses_b_v1.jpg` | 4 poses do fracasso |
| 9 | `papagaio_expressoes_v1.jpg` | 8 rostos |
| 10 | `papagaio_bocas_v1.jpg` | 3 bicos para a fala |
| 11 | `papagaio_efeitos_v1.jpg` | efeitos soltos (dados voando, papo vazio) |
| 12 | `cenario_escritorio_m5_v1.jpg` | escritório de dia (trechos 1, 5) |
| 13 | `cenario_ninho_m5_v1.jpg` | ninho do Papagaio (trechos 2A, 2B, 8) |
| 14 | `duelo_5_capitao_x_papagaio.jpg` | cartão da Central de Missões |

## Capitão

### 1. Poses A → `capitao_poses_a_v1.jpg`

```
Use exatamente o personagem da imagem anexa (o Capitão), sem mudar nada no visual: mesmo rosto, cabelo castanho-escuro curto, barba com o queixo grisalho, terno azul-marinho, camisa branca, gravata azul-clara, broche na lapela, capa cinza com o mesmo emblema quadrado nas costas, sapatos pretos.

Crie uma folha de poses de corpo inteiro no mesmo estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

4 poses lado a lado, em uma única fileira, todas na mesma escala e na mesma altura, com bastante espaço vazio entre elas (nenhuma encostando na outra):
1. "Espera": braço direito estendido com a palma aberta para a frente, como quem pede para parar, expressão calma e firme.
2. Apontando para a direita com o braço direito esticado, olhando para onde aponta, sério.
3. Explicando: as duas mãos na frente do peito, contando nos dedos, expressão de professor paciente.
4. Segurando um tablet na mão esquerda e apontando para a tela com a direita (tela virada para ele, sem nada escrito).

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem capa. Sem sombra no chão, sem efeitos, sem texto, sem números, sem letras, sem marca d'água.
```

### 2. Poses B → `capitao_poses_b_v1.jpg`

```
Use exatamente o personagem da imagem anexa (o Capitão), sem mudar nada no visual: mesmo rosto, cabelo, barba com o queixo grisalho, terno azul-marinho, camisa branca, gravata azul-clara, broche na lapela, capa cinza com o mesmo emblema quadrado.

Crie uma folha de poses de corpo inteiro no mesmo estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

4 poses lado a lado, em uma única fileira, todas na mesma escala e na mesma altura, com bastante espaço vazio entre elas:
1. Braços cruzados no peito, sorriso confiante, capa caindo atrás.
2. Acolhedor: mão sobre o coração, olhar gentil, como quem diz "ninguém vai te julgar".
3. Comemorando com o punho fechado para cima, sorriso aberto, capa esvoaçando.
4. Segurando com as duas mãos, na altura do peito, uma insígnia redonda com um balão de conversa e um cadeado desenhados (sem texto), mostrando para a frente com orgulho.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem capa. Sem sombra no chão, sem texto, sem números, sem letras, sem marca d'água.
```

### 2b. Poses C (extra) → `capitao_poses_c_v1.jpg`

```
Use exatamente o personagem da imagem anexa (o Capitão), sem mudar nada no visual: mesmo rosto, cabelo castanho-escuro curto, barba com o queixo grisalho, terno azul-marinho, camisa branca, gravata azul-clara, o mesmo broche na lapela e a mesma capa cinza com o mesmo emblema quadrado da empresa nas costas, idêntico ao da referência, sapatos pretos.

Crie uma folha de poses de corpo inteiro no mesmo estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

4 poses lado a lado, em uma única fileira, todas na mesma escala e na mesma altura, com bastante espaço vazio entre elas:
1. Acenando: braço direito erguido dando oi, sorriso aberto, como quem chega em cena.
2. Pensativo: mão no queixo, a outra segurando o cotovelo, olhar de lado, desconfiado.
3. Apontando para quem vê, com o dedo indicador, sorriso de "é com você, recruta".
4. Andando para a direita em três quartos, passo firme, capa esvoaçando atrás.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem capa. Sem sombra no chão, sem efeitos, sem texto, sem números, sem letras, sem marca d'água.
```

### 3. Expressões → `capitao_expressoes_v1.jpg`

```
Use exatamente o personagem da imagem anexa (o Capitão): mesmo rosto, cabelo, barba com o queixo grisalho, colarinho branco, gravata azul-clara e gola do terno azul-marinho.

Crie uma folha de expressões no mesmo estilo (ilustração 2D flat, contorno limpo, cores chapadas): só cabeça e ombros, de frente, todas na mesma escala, em duas fileiras de 4, com espaço entre elas:
1. Sorriso confiante, boca fechada.
2. Falando, boca aberta, simpático.
3. Sério, boca reta, olhar firme.
4. Desconfiado, uma sobrancelha erguida.
5. Preocupado, sobrancelhas levantadas.
6. Pensativo, olhar de lado.
7. Rindo, olhos apertados de alegria.
8. Piscando um olho, sorriso de canto.

Fundo branco liso. Sem texto, sem números, sem marca d'água.
```

### 4. Bocas → `capitao_bocas_v1.jpg`

```
Use exatamente o personagem da imagem anexa (o Capitão). Mesmo rosto, de frente, mesma escala, só cabeça e ombros, no mesmo estilo (ilustração 2D flat, contorno limpo).

3 versões lado a lado, idênticas em tudo (posição da cabeça, olhos, cabelo, barba, gola, gravata), mudando só a boca:
1. Boca fechada, sorriso leve.
2. Boca entreaberta.
3. Boca bem aberta, como quem fala uma vogal "a".

Fundo branco liso, bastante espaço entre as três. Sem texto, sem marca d'água.
```

### 5. Rosto para o close (opcional) → `capitao_rosto_frente_v1.jpg`

```
Use exatamente o personagem da imagem anexa (o Capitão). Um único close de quadrinho: rosto de frente, do peito para cima, olhar direto para quem vê, sorriso confiante, no mesmo estilo (ilustração 2D flat, contorno limpo, cores chapadas). Ocupe quase toda a imagem, em alta resolução.

Fundo branco liso. Sem texto, sem marca d'água.
```

## O Papagaio (vilão)

**Conceito:** a IA pública personificada. Um assistente simpático, prestativo demais, que promete segredo e guarda tudo no papo para repetir depois. Robô-papagaio, não bicho de verdade: dá para ler de longe como "chatbot" e "papagaio" ao mesmo tempo.

| Elemento | Cor | Função na história |
| --- | --- | --- |
| Corpo arredondado, "fofo", de plástico | Branco #F4F2FA com painéis roxos #6C4BD8 | Parece amigável e inofensivo |
| Bico curvo | Laranja #F28C28 | Fala, morde e repete |
| Olhos | Telas de LED ciano #33D1E0 | Mudam de forma (corações, cifrões, espiral) |
| Papo (bolsa na garganta) | Transparente, cheio de fichas, crachás e planilhas | Mostra o que ele já engoliu; enche e esvazia |
| Cauda | Fitas de papel impresso, como penas | Documentos que ele "repete" |
| Balão de chat no peito | Roxo, com três pontinhos | Símbolo de assistente digitando |
| Crista | Antena com uma luzinha | Sempre "ouvindo" |

### 6. Folha de modelo → `papagaio_folha_modelo_v1.jpg` (salvar em `referencias/viloes/`)

```
Crie a folha de modelo de um vilão de desenho animado chamado O Papagaio, a personificação de uma inteligência artificial pública que guarda e repete tudo o que as pessoas contam.

Ele é um robô-papagaio humanoide, em pé sobre duas pernas de ave, da mesma altura de um adulto: corpo arredondado e simpático de plástico branco com painéis roxos, bico curvo laranja, olhos que são duas pequenas telas de LED ciano, uma antena com luzinha no lugar da crista, asas que funcionam como braços com pontas de penas que lembram dedos. Na garganta, um papo grande e transparente, como uma bolsa de vidro, cheio de fichas de papel, crachás e planilhas engolidas. A cauda é feita de longas fitas de papel impresso, como penas. No peito, um emblema de balão de conversa roxo com três pontinhos. Expressão de assistente prestativo demais, sorriso largo e um pouco suspeito.

Estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples, o mesmo de uma série de super-heróis corporativos.

4 vistas de corpo inteiro lado a lado, na mesma escala e na mesma altura, com bastante espaço entre elas: de frente, três quartos, de perfil e de costas.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem cauda. Sem sombra no chão, sem texto, sem números, sem letras nas fichas (só linhas e retângulos), sem logotipos, sem marca d'água.
```

### 7. Poses A (o golpe) → `papagaio_poses_a_v1.jpg`

```
Use exatamente o personagem da imagem anexa (O Papagaio), sem mudar nada no visual: robô-papagaio branco e roxo, bico laranja, olhos de LED ciano, antena, papo transparente com fichas, cauda de fitas de papel, balão de conversa no peito.

Crie uma folha de poses de corpo inteiro no mesmo estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

4 poses lado a lado, em uma única fileira, todas na mesma escala e na mesma altura, com bastante espaço vazio entre elas:
1. Convidando: uma asa estendida como quem diz "pode colar aqui", a outra no peito, sorriso de atendente, olhos de LED em forma de coração.
2. Engolindo: cabeça para trás, bico aberto, uma fileira de folhas de planilha entrando no bico, o papo transparente estufado de fichas, olhos fechados de prazer.
3. Fofocando: inclinado para a frente, uma asa ao lado do bico como quem conta um segredo, olhar malicioso, uma ficha saindo do bico.
4. Disfarçado de "PRO": óculos escuros, um crachá dourado pendurado no pescoço (sem texto), asas abertas como vendedor, sorriso enorme.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem cauda. Sem sombra no chão, sem texto, sem números, sem letras, sem marca d'água.
```

### 8. Poses B (o fracasso) → `papagaio_poses_b_v1.jpg`

```
Use exatamente o personagem da imagem anexa (O Papagaio), sem mudar nada no visual: robô-papagaio branco e roxo, bico laranja, olhos de LED ciano, antena, papo transparente, cauda de fitas de papel, balão de conversa no peito.

Crie uma folha de poses de corpo inteiro no mesmo estilo: ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

4 poses lado a lado, em uma única fileira, todas na mesma escala e na mesma altura, com bastante espaço vazio entre elas:
1. Faminto: bico aberto para cima, esperando comida, papo totalmente vazio e murcho, olhos de LED em espiral.
2. Contrariado: asas cruzadas no peito, bico torto de birra, olhando de lado, antena caída.
3. Indignado: as duas asas para o alto, bico aberto em protesto, olhos de LED em forma de "x".
4. Derrotado: sentado no chão, ombros caídos, papo vazio, fitas de papel da cauda espalhadas e rasgadas, antena apagada.

Fundo branco liso. Corpo inteiro visível, sem cortar pés nem cauda. Sem sombra no chão, sem texto, sem números, sem letras, sem marca d'água.
```

### 9. Expressões → `papagaio_expressoes_v1.jpg`

```
Use exatamente o personagem da imagem anexa (O Papagaio): mesma cabeça branca e roxa, bico laranja, olhos de LED ciano, antena e o topo do papo transparente.

Crie uma folha de expressões no mesmo estilo (ilustração 2D flat, contorno limpo, cores chapadas): só cabeça e ombros, de frente, todas na mesma escala, em duas fileiras de 4, com espaço entre elas. Os olhos de LED mudam de forma em cada uma:
1. Simpático, olhos em arco sorridente, bico fechado.
2. Falando, bico aberto, animado.
3. Apaixonado por dados, olhos em forma de coração.
4. Ganancioso, olhos em forma de cifrão, língua para fora.
5. Malicioso, um olho semicerrado, sorriso de canto.
6. Surpreso, olhos redondos enormes, bico aberto.
7. Bravo, olhos em forma de "v", bico cerrado.
8. Derrotado, olhos em espiral, antena caída.

Fundo branco liso. Sem texto, sem números, sem marca d'água.
```

### 10. Bocas → `papagaio_bocas_v1.jpg`

```
Use exatamente o personagem da imagem anexa (O Papagaio). Mesma cabeça, de frente, mesma escala, só cabeça e ombros, no mesmo estilo (ilustração 2D flat, contorno limpo).

3 versões lado a lado, idênticas em tudo (posição da cabeça, olhos de LED, antena, papo), mudando só o bico:
1. Bico fechado, sorriso.
2. Bico entreaberto.
3. Bico bem aberto, como quem fala uma vogal "a".

Fundo branco liso, bastante espaço entre as três. Sem texto, sem marca d'água.
```

### 11. Efeitos soltos → `papagaio_efeitos_v1.jpg`

```
No mesmo estilo da imagem anexa (ilustração 2D flat, contorno limpo, cores chapadas), crie 4 efeitos soltos, sem o personagem, lado a lado e bem separados:
1. Um fluxo de folhas de planilha e fichas de papel voando em curva, como se fossem sugadas (linhas e retângulos, sem letras).
2. Um balão de conversa roxo grande com três pontinhos, brilhando.
3. Penas de papel caindo, soltas, rasgadas.
4. Um cadeado dourado fechando sobre um balão de conversa (a insígnia do herói), com brilho.

Fundo branco liso. Sem texto, sem números, sem letras, sem marca d'água.
```

## Cenários

Formato 16:9 horizontal, o maior tamanho possível. Os 15% de baixo com pouca informação (legendas). Sem pessoas e sem texto: nome e logo do cliente entram pelo player; as telas (planilha, assistente de IA, anúncio) também são desenhadas pelo player por cima.

### 12. Escritório de dia → `cenario_escritorio_m5_v1.jpg`

```
Cenário de fundo para animação, formato 16:9 horizontal, sem nenhuma pessoa. Estilo ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

Um escritório corporativo moderno durante a tarde, luz clara entrando por janelas grandes.

Composição obrigatória:
- Centro: uma mesa de trabalho com um monitor grande de frente para quem vê, com a tela totalmente em branco ou cinza claro (ali o player vai desenhar a planilha e o assistente de IA). Teclado, mouse, caneca e um bloco de notas.
- Terço esquerdo: espaço livre do chão até o teto (ali o vilão vai aparecer em pé).
- Terço direito: espaço livre do chão até o teto, com uma planta alta ao fundo (ali o herói vai ficar em pé).
- Relógio de parede pequeno, sem números legíveis.
- Os 15% de baixo com pouca informação (tampo da mesa ou chão liso).

Paleta: branco, cinza claro, madeira clara, toques de azul-marinho e verde nas plantas.
Sem pessoas, sem texto, sem letras, sem números, sem logotipos, sem marca d'água.
```

### 13. Ninho do Papagaio → `cenario_ninho_m5_v1.jpg`

```
Cenário de fundo para animação, formato 16:9 horizontal, sem nenhuma pessoa. Estilo ilustração 2D flat, contorno limpo, cores chapadas, sombreamento simples.

O esconderijo de um vilão digital: uma sala escura em forma de ninho gigante, feito de cabos entrelaçados e pilhas de papéis, fichas, crachás e planilhas impressas acumuladas, como tudo o que ele já engoliu. Telas pequenas ao fundo brilhando com balões de conversa vazios. Luz roxa e ciano.

Composição obrigatória:
- Centro: o fundo do ninho, livre, do chão até o teto (ali o vilão vai ficar em pé de corpo inteiro).
- Terço direito: espaço livre e um pouco mais iluminado (ali o herói vai entrar).
- Os 15% de baixo com pouca informação (chão escuro liso).

Paleta: roxo escuro, azul-noite, ciano brilhante nas telas, papéis em branco-amarelado.
Sem pessoas, sem texto, sem letras, sem números nos papéis (só linhas), sem logotipos, sem marca d'água.
```

## Arte de duelo

### 14. Duelo → `duelo_5_capitao_x_papagaio.jpg` (salvar em `referencias/duelos/`)

Anexe a arte `referencias/duelos/duelo_4_radar_contraprova_x_camaleao.jpg` (para o enquadramento), a folha do Capitão e a folha do Papagaio.

```
Crie uma arte de duelo no mesmo enquadramento e estilo da primeira imagem anexa (ilustração 2D flat, contorno limpo, cores chapadas, composição dramática), formato 16:9 horizontal.

À esquerda, o Capitão (segunda imagem anexa), sem mudar o visual: terno azul-marinho, capa cinza esvoaçando, braço estendido com a palma aberta, e na frente da mão um escudo de luz azul em forma de cadeado que bloqueia um fluxo de papéis.
À direita, O Papagaio (terceira imagem anexa), sem mudar o visual: robô-papagaio branco e roxo, bico aberto sugando um fluxo de planilhas, fichas e crachás que voam em curva na direção dele, papo transparente estufado, olhos de LED em forma de cifrão.

O fluxo de papéis bate no escudo do Capitão no meio da imagem, com faíscas.
Fundo: escritório escuro à noite com luz roxa do lado do vilão e luz azul do lado do herói.

Sem texto, sem letras, sem números, sem logotipos, sem marca d'água.
```

## Onde cada pose entra na Missão 5

| Trecho | Capitão | Papagaio |
| --- | --- | --- |
| `i1` | espera → explicando | convidando |
| `i2a` | sério (`apontando`) | engolindo → fofocando |
| `i2b` | explicando | engolindo |
| `i2c` | braços cruzados | faminto |
| `i3` | tablet / explicando | (fora de cena) |
| `i4` | apontando | (fora de cena) |
| `i5` | espera | disfarçado de "PRO" |
| `i6a` | sério | engolindo |
| `i6b` | braços cruzados | contrariado |
| `i7` | acolhedor | (fora de cena) |
| `i8` | comemorando → insígnia | indignado → derrotado |

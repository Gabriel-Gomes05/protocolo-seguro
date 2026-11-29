# Recorta uma folha de poses/expressões (fundo branco) em PNGs com transparência, um por figura.
# Uso:
#   python scripts/recortar-folha.py <folha.jpg> <nome1> <nome2> ... [--linhas N] [--altura PX] [--saida DIR] [--teste]
# Ex.: python scripts/recortar-folha.py referencias/personagens/chave_mestra_poses_v2.jpg \
#        chave_aponta chave_cruzado chave_escudo chave_token chave_comemora chave_pensa --altura 900
# - O fundo branco é removido só onde toca a borda (o branco dentro da figura, como olhos e reflexos, fica).
# - As figuras são separadas pelas faixas vazias: primeiro em N linhas (--linhas, padrão 1), depois em colunas.
# - Todas as figuras da folha recebem a MESMA escala (--altura vale para a mais alta), para manter o tamanho relativo.
# - --buracos N apaga também áreas brancas fechadas com N px ou mais (vão entre as pernas, entre braço e corpo).
#   CUIDADO: olhos e dentes também são brancos fechados. Em folha de 2752 px, use uns 3000; confira sempre com --previa.
# - --cortes X1,X2,... corta nas colunas dadas quando as figuras se encostam; cada fatia fica só com a maior figura.
# - --componentes separa pelo contorno: cada figura que não toca outra vira uma peça, mesmo que as caixas se sobreponham.
# - --apagar x0,y0,x1,y1;... pinta de branco retângulos da folha antes (ex.: uma cabeça solta que o Gemini deixou).
# - --espelhar 2,3 espelha as figuras 2 e 3 (escudo e token nos braços trocados).
# - Nome "-" pula a figura. Para cada figura o script mostra o ancora do player ([centro dos pés, largura/altura]) e a escala.
# - --compactar grava em 256 cores (PNG com paleta): ~10x menor, sem diferença visível em arte chapada.
# - --previa ARQ.jpg grava todas as figuras lado a lado sobre fundo escuro, para conferir o recorte.
# - --teste só mostra quantas figuras achou e o tamanho de cada uma, sem gravar.
# Requer Pillow e numpy.
import sys, os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

args = sys.argv[1:]
def opt(nome, padrao=None, tipo=str):
    if nome in args:
        i = args.index(nome); v = args[i + 1]; del args[i:i + 2]; return tipo(v)
    return padrao
teste = '--teste' in args
if teste: args.remove('--teste')
linhas = opt('--linhas', 1, int)
altura = opt('--altura', None, int)
saida = opt('--saida', 'assets/img')
limiar = opt('--limiar', 232, int)  # acima disso (nos 3 canais) conta como fundo branco
cortes = [int(v) for v in opt('--cortes', '').split(',') if v]  # x (px da folha) onde cortar figuras encostadas
buracos = opt('--buracos', 0, int)
componentes = '--componentes' in args
if componentes: args.remove('--componentes')
espelhar = [int(v) for v in opt('--espelhar', '').split(',') if v]  # números (1, 2...) das figuras a espelhar (lados trocados)
apagar = [tuple(int(v) for v in r.split(',')) for r in opt('--apagar', '').split(';') if r]  # x0,y0,x1,y1;... pinta de branco antes
previa = opt('--previa', None)
compactar = '--compactar' in args
if compactar: args.remove('--compactar')  # grava uma prévia de todas as figuras sobre fundo escuro (conferir olhos, dentes e bordas)  # px: apaga também o branco fechado (ex.: 300); 0 = só o que toca a borda
if not args:
    print(__doc__ or open(__file__, encoding='utf-8').read().split('import')[0]); sys.exit(1)
folha, nomes = args[0], args[1:]

img = Image.open(folha).convert('RGB')
W, H = img.size
# 1) máscara de "quase branco" e preenchimento a partir da borda (com 2 px de margem branca para ligar a borda toda)
for r in apagar: ImageDraw.Draw(img).rectangle(r, fill=(255, 255, 255))
a = np.asarray(img)
branco = (a.min(axis=2) >= limiar)
m = Image.fromarray(np.pad(branco, 2, constant_values=True).astype(np.uint8) * 255).copy()  # copy: a imagem vinda do numpy é só leitura
ImageDraw.floodfill(m, (0, 0), 128)
fundo = (np.asarray(m)[2:-2, 2:-2] == 128)
if buracos:  # áreas brancas fechadas (fundo entre braço e corpo) maiores que N px também viram transparentes
    from scipy import ndimage
    rot, n = ndimage.label(branco & ~fundo)
    tam = ndimage.sum(np.ones_like(rot), rot, index=np.arange(1, n + 1))
    grandes = np.zeros(n + 1, bool); grandes[1:] = tam >= buracos
    fundo |= grandes[rot]
alpha = Image.fromarray(np.where(fundo, 0, 255).astype(np.uint8))
# borda: come 1 px do halo branco e suaviza
alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
al = np.asarray(alpha).astype(np.float32) / 255
# tira o branco misturado na borda (desfaz a mistura com fundo branco)
rgb = a.astype(np.float32)
k = np.clip(al, 0.05, 1)[..., None]
rgb = np.clip((rgb - 255 * (1 - k)) / k, 0, 255)
rgba = np.dstack([rgb, al * 255]).astype(np.uint8)

ocupado = al > 0.5
def faixas(proj, minimo_gap, minimo_tam):
    """Trechos com conteúdo separados por pelo menos minimo_gap vazios."""
    on = proj > 0
    res, ini, vazio = [], None, 0
    for i, v in enumerate(on):
        if v:
            if ini is None: ini = i
            vazio = 0; fim = i
        elif ini is not None:
            vazio += 1
            if vazio >= minimo_gap:
                res.append((ini, fim + 1)); ini = None
    if ini is not None: res.append((ini, fim + 1))
    return [r for r in res if r[1] - r[0] >= minimo_tam]

# 2) separa as figuras. Cada peça: (x0, y0, x1, y1, máscara ou None); a máscara isola a figura dentro da própria caixa
pecas = []
def peca_da_mascara(mk):
    ys, xs_ = np.where(mk)
    y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs_.min(), xs_.max() + 1
    return (x0, y0, x1, y1, mk[y0:y1, x0:x1])
if componentes or cortes:
    from scipy import ndimage
    if componentes:  # cada contorno fechado é uma figura (as caixas podem se sobrepor, desde que as figuras não se toquem)
        sep = ocupado.copy()
        for c in cortes: sep[:, max(0, c - 1):c + 2] = False  # com --cortes: separa só onde duas figuras se tocam
        rot, n = ndimage.label(sep)
        tam = ndimage.sum(np.ones_like(rot), rot, index=np.arange(1, n + 1))
        for c in 1 + np.where(tam >= tam.max() * 0.08)[0]:
            pecas.append(peca_da_mascara(rot == c))
        # ordem de leitura: agrupa em fileiras pelo centro vertical e ordena cada fileira da esquerda para a direita
        pecas.sort(key=lambda p: (p[1] + p[3]) / 2)
        fileiras, atual = [], []
        for p in pecas:
            if atual and (p[1] + p[3]) / 2 - (atual[-1][1] + atual[-1][3]) / 2 > H * .12:
                fileiras.append(atual); atual = []
            atual.append(p)
        if atual: fileiras.append(atual)
        pecas = [p for f in fileiras for p in sorted(f, key=lambda p: (p[0] + p[2]) / 2)]
    else:  # figuras encostadas: corta nas colunas dadas e, em cada fatia, fica só com a maior figura
        xs = [0] + cortes + [W]
        for x0, x1 in zip(xs, xs[1:]):
            rot, n = ndimage.label(ocupado[:, x0:x1])
            if not n: continue
            tam = ndimage.sum(np.ones_like(rot), rot, index=np.arange(1, n + 1))
            mk = np.zeros_like(ocupado); mk[:, x0:x1] = rot == 1 + int(np.argmax(tam))
            pecas.append(peca_da_mascara(mk))
else:
    proj_l = (ocupado.sum(axis=1) > W * 0.002).astype(int)
    fl = faixas(proj_l, max(4, H // 80), H // 20)
    if len(fl) != linhas:
        print(f'Aviso: achei {len(fl)} faixa(s) horizontais, esperava {linhas}.')
    for (y0, y1) in fl:
        sub = ocupado[y0:y1]
        proj_c = (sub.sum(axis=0) > (y1 - y0) * 0.004).astype(int)
        for (x0, x1) in faixas(proj_c, max(4, W // 120), W // 40):
            bloco = sub[:, x0:x1]
            ys = np.where(bloco.any(axis=1))[0]
            pecas.append((x0, y0 + ys[0], x1, y0 + ys[-1] + 1, None))

print(f'{folha}: {len(pecas)} figura(s)')
for i, (x0, y0, x1, y1, _) in enumerate(pecas):
    print(f'  {i + 1}. x={x0}-{x1} y={y0}-{y1}  ({x1 - x0}x{y1 - y0}, largura/altura {(x1 - x0) / (y1 - y0):.3f})' + (f'  -> {nomes[i]}' if i < len(nomes) else ''))
if teste: sys.exit(0)
if len(pecas) != len(nomes):
    print(f'Erro: {len(pecas)} figuras e {len(nomes)} nomes. Ajuste --linhas/--limiar, use --componentes/--cortes/--apagar ou afaste as figuras na folha.')
    sys.exit(2)

esc = altura / max(p[3] - p[1] for p in pecas) if altura else 1
os.makedirs(saida, exist_ok=True)
for k, ((x0, y0, x1, y1, mk), nome) in enumerate(zip(pecas, nomes), 1):
    if nome == '-': continue  # nome "-" pula a figura (para reprocessar só algumas com outras opções)
    if mk is None:
        pad = 4; x0, y0, x1, y1 = max(0, x0 - pad), max(0, y0 - pad), min(W, x1 + pad), min(H, y1 + pad)
        bloco = rgba[y0:y1, x0:x1].copy()
    else:  # a máscara (dilatada 2 px para não comer a borda suave) apaga o que for da figura vizinha
        bloco = rgba[y0:y1, x0:x1].copy()
        mk = np.asarray(Image.fromarray(mk.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(5))) > 0
        bloco[..., 3] = np.where(mk, bloco[..., 3], 0)
    p = Image.fromarray(bloco)
    if k in espelhar: p = p.transpose(Image.FLIP_LEFT_RIGHT)
    if esc != 1:
        p = p.resize((max(1, round(p.width * esc)), max(1, round(p.height * esc))), Image.LANCZOS)
    destino = os.path.join(saida, nome + '.png')
    if compactar: p = p.quantize(256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE)  # arte chapada: ~10x menor
    p.save(destino, optimize=True)
    # ancora do player: centro dos pés (8% de baixo) na largura do recorte e largura/altura; escala: altura em relação à 1ª figura da folha
    alf = np.asarray(p.convert('RGBA'))[..., 3] > 128; base = alf[int(p.height * .92):]
    pes = np.where(base.any(axis=0))[0].mean() / p.width if base.any() else .5
    ref = next(q for q, n in zip(pecas, nomes) if n != '-')
    print(f'  ancora {nome.split("_", 1)[-1]}: [{pes:.3f}, {p.width / p.height:.3f}]  escala {(y1 - y0) / (ref[3] - ref[1]):.3f}')
    print(f'  gravado {destino} ({p.width}x{p.height}, {os.path.getsize(destino) // 1024} KB)' + ('  [espelhada]' if k in espelhar else ''))
if previa:
    feitas = [Image.open(os.path.join(saida, n + '.png')).convert('RGBA') for n in nomes if n != '-']
    Wp = sum(f.width for f in feitas) + 20 * (len(feitas) + 1); Hp = max(f.height for f in feitas) + 40
    pv = Image.new('RGBA', (Wp, Hp), (20, 24, 40, 255)); x = 20
    for f in feitas: pv.alpha_composite(f, (x, Hp - 20 - f.height)); x += f.width + 20
    pv.convert('RGB').save(previa, quality=88); print(f'  prévia: {previa}')

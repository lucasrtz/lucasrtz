"""Sincroniza o roteiro com a narração (assets/narracao.mp3, um arquivo só com pausas entre os trechos).

Cada trecho da narração é colocado no início da sua cena; as legendas usam os tempos reais das frases.
Gera assets/narracao_alinhada.wav e reescreve os blocos "legs" de roteiro.js.
"""
import os, re, subprocess, wave
import numpy as np
D = os.path.dirname(os.path.abspath(__file__)); SR = 44100

# trechos na narração original (início, fim) e onde entram no vídeo
TRECHOS = [(0.0, 2.89, 0.1), (4.34, 8.28, 4.3), (9.33, 14.08, 10.1), (15.0, 19.62, 15.1), (20.56, 24.13, 21.1), (25.0, 30.73, 25.1),
           (31.69, 41.60, 31.05), (42.53, 50.96, 41.1), (51.72, 55.54, 51.1), (56.36, 59.18, 55.1), (59.93, 63.46, 60.1), (64.17, 69.25, 64.1),
           (70.01, 72.98, 70.1), (73.82, 77.53, 73.6), (78.19, 80.09, 78.1), (80.80, 85.21, 81.55), (85.93, 87.60, 86.1), (88.36, 94.23, 89.6),
           (94.92, 100.45, 97.05), (101.14, 105.09, 102.8)]
FIM = {1: 10, 2: 15, 3: 21, 4: 25, 5: 31, 6: 41, 7: 51, 8: 55, 9: 60, 10: 64, 11: 70, 12: 73.5, 13: 78, 14: 81.5, 15: 86, 16: 89.5, 17: 97, 18: 102.7}
# frases (tempos da narração original)
LEGS = {
 1: [(4.34, 6.06, 'Você compra uma *bancada* linda.'), (6.36, 8.28, '*Cuba* de um lado, *cooktop* do outro.')],
 2: [(9.33, 11.06, 'Mas a torneira *pinga*…'), (11.06, 13.04, 'na *bancada*, no *armário*…'), (13.32, 14.08, 'no *chão*!')],
 3: [(15.0, 16.86, 'Então você faz um *rebaixo* *italiano*'), (16.86, 17.79, 'em volta da *cuba*.'), (18.06, 19.62, 'Agora a *água* fica na *pedra*.')],
 4: [(20.56, 22.2, 'Mas você vai lavar a *louça*…'), (22.52, 24.13, 'e o *pé* *bate* no armário.')],
 5: [(25.0, 26.61, 'Então você *recua* o *rodapé*:'), (26.92, 28.23, '*10* *cm* de altura,'), (28.37, 29.24, '*7* de fundo.'), (29.51, 30.73, 'Agora o *pé* *encaixa*.')],
 6: [(31.69, 33.03, 'Agora você *cozinha*!'), (33.28, 35.0, 'Pega o *tomate*, corre pra *cuba*,'), (35.0, 35.93, 'começa a *cortar*…'), (36.25, 37.1, 'a *cebola*!'),
     (37.97, 39.11, 'Volta pra *geladeira*.'), (39.44, 41.6, 'Vai e *volta*, o dia *todo*.')],
 7: [(42.53, 43.87, 'Então você segue a *ordem*:'), (44.12, 44.55, '*Pegar*.'), (44.82, 45.38, '*Lavar*.'), (45.64, 46.14, '*Cortar*.'), (46.39, 47.07, 'E *cozinhar*.'),
     (47.39, 49.35, 'E deixa pelo menos *90* *cm*'), (49.35, 50.96, 'entre a *cuba* e o *cooktop*.')],
 8: [(51.72, 53.69, 'Mas o *cooktop* fica na *ponta*…'), (53.96, 55.54, 'e você *esbarra* na *panela*!')],
 9: [(56.36, 57.9, 'Então você deixa *30* *cm*'), (57.9, 59.18, 'de bancada do *lado*.')],
 10: [(59.93, 61.73, 'Mas a *gordura* suja a *parede*,'), (61.87, 63.46, 'e a *água* escorre pra *trás*.')],
 11: [(64.17, 67.07, 'Então você coloca um *frontão* de *10* *cm* na cuba,'), (67.26, 69.25, 'e reveste de *pedra* até a *coifa*.')],
 12: [(70.01, 70.85, 'Mas à *noite*…'), (71.39, 72.98, 'você corta na própria *sombra*.')],
 13: [(73.82, 75.65, 'Então você esconde uma fita de *LED*'), (75.65, 77.53, 'embaixo do armário, perto da *borda*.')],
 14: [(78.19, 80.09, 'Mas a *cabeça* bate no *armário*.')],
 15: [(80.8, 82.33, 'Então você sobe o *aéreo*'), (82.33, 84.06, 'pra uns *60* *cm* da bancada.'), (84.41, 85.21, '*Perfeito*!')],
 16: [(85.93, 87.6, 'Mas não tem onde *sentar* pra *comer*.')],
 17: [(88.36, 89.73, 'Então você faz uma *ilha*:'), (89.94, 91.81, '*110* *cm* pra *circular*,'), (91.98, 94.23, 'e *60* *cm* por *pessoa* sentada.')],
 18: [(94.92, 97.73, '*Pegar*. *Lavar*. *Cortar*. *Cozinhar*.'), (98.03, 100.45, 'Agora sim, uma cozinha que *funciona*.')],
}
f = lambda x: round(x, 2)
s = open(os.path.join(D, 'roteiro.js')).read()
for ci, ls in LEGS.items():
    a0, _, dst = TRECHOS[ci]; off = dst - a0
    ent = []
    for k, (a, b, txt) in enumerate(ls):
        t0 = a + off; te = b + off
        t1 = (ls[k + 1][0] + off) if k + 1 < len(ls) else FIM[ci] - 0.08
        t1 = max(t1, te + 0.05)
        ent.append(f"[{f(t0)}, {f(t1)}, '{txt}', {f(te)}]")
    novo = 'legs: [' + ', '.join(ent) + '],'
    # localiza o bloco legs da cena ci
    marc = f'{{ // {ci}\n' if ci != 0 else None
    i = s.index(f'  {{ // {ci}\n'); j = s.index('legs: [', i); k = s.index("]],", j) + 3
    s = s[:j] + novo + s[k:]
open(os.path.join(D, 'roteiro.js'), 'w').write(s)

# narração alinhada
raw = subprocess.check_output(['ffmpeg', '-v', 'error', '-i', os.path.join(D, 'assets', 'narracao.mp3'), '-f', 's16le', '-ac', '2', '-ar', str(SR), '-'])
voz = np.frombuffer(raw, np.int16).reshape(-1, 2).astype(np.float32) / 32768
out = np.zeros((int(107 * SR), 2), np.float32)
for a, b, dst in TRECHOS:
    seg = voz[int((a - 0.05) * SR) if a > 0.05 else 0:int((b + 0.12) * SR)].copy()
    n = len(seg); fade = np.ones(n); m = int(0.03 * SR); fade[:m] = np.linspace(0, 1, m); fade[-m:] = np.linspace(1, 0, m)
    s0 = int((dst - 0.05) * SR); out[s0:s0 + n] += seg * fade[:, None]
with wave.open(os.path.join(D, 'assets', 'narracao_alinhada.wav'), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
print('ok')

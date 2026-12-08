"""Mistura a trilha (assets/trilha_chill.wav) com efeitos sonoros sincronizados ao roteiro.

Uso: python3 gerar_audio.py [narracao.wav]
- Lê os tempos de roteiro.js (via node) e sintetiza os efeitos: pop, tag, hit, bonk, clang, gotas etc.
- Se houver narração, a música abaixa (ducking) enquanto a voz fala.
Saída: assets/audio_final.wav
"""
import json, os, subprocess, sys, wave
import numpy as np

D = os.path.dirname(os.path.abspath(__file__))
SR = 44100
rng = np.random.default_rng(5)

js = """import('./roteiro.js').then(m => {
  const ev = [...m.SFX];
  for (const c of m.CENAS) { for (const e of c.etiq || []) ev.push({ t: e.t0, s: e.cls === 'pop' ? 'hit' : 'pop' });
                             for (const g of c.tags || []) ev.push({ t: g.t, s: 'tag' }); }
  console.log(JSON.stringify({ dur: m.DUR, ev }));
});"""
info = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=D))
DUR = info['dur']; N = int(DUR * SR)


def ler(p):
    with wave.open(p) as w:
        a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
        a = a.reshape(-1, w.getnchannels()); sr = w.getframerate()
    if a.shape[1] == 1: a = np.repeat(a, 2, 1)
    if sr != SR:
        idx = np.arange(int(len(a) * SR / sr)) * sr / SR
        a = np.stack([np.interp(idx, np.arange(len(a)), a[:, k]) for k in range(2)], 1)
    out = np.zeros((N, 2), np.float32); out[:min(N, len(a))] = a[:N]
    return out


tt = lambda s: np.arange(int(s * SR)) / SR
def lp(x, c):
    k = max(1, int(SR / (c * 2.2))); return np.convolve(x, np.ones(k) / k, 'same')


def pop():
    t = tt(0.12); f = 600 + 900 * np.exp(-t * 40)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 38) * 0.5
def tag():
    t = tt(0.25); s = sum(np.sin(2 * np.pi * f * t) * np.exp(-t * 14) for f in (880, 1320))
    return s * 0.25
def hit():
    t = tt(0.35); n = lp(rng.standard_normal(len(t)), 3000) * np.exp(-t * 18)
    return (n * 0.6 + np.sin(2 * np.pi * 120 * t) * np.exp(-t * 20)) * 0.7
def bonk():
    t = tt(0.4); f = 320 * np.exp(-t * 4) + 140
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 12) * 0.8
def clang():
    t = tt(1.4); s = sum(np.sin(2 * np.pi * f * t + rng.random() * 6) * np.exp(-t * d) for f, d in ((523, 3), (1187, 4), (1764, 5), (2690, 7), (3410, 9)))
    return s * 0.22 * (1 + 0.3 * np.sin(2 * np.pi * 7 * t))
def gota():
    t = tt(0.09); f = 1400 + 1600 * np.exp(-t * 60)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 55) * 0.25
def whoosh():
    t = tt(0.8); p = t / 0.8; n = rng.standard_normal(len(t))
    return (lp(n, 900) * (1 - p) + (n - lp(n, 2500)) * p) * np.sin(np.pi * p) ** 2 * 0.35
def thud():
    t = tt(0.5); f = 90 * np.exp(-t * 8) + 40
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9) * 0.9
def stone():  # deslizar de pedra
    t = tt(0.7); n = lp(rng.standard_normal(len(t)), 1800)
    return n * np.sin(np.pi * t / 0.7) * 0.45
def click():
    t = tt(0.05); return (rng.standard_normal(len(t)) * np.exp(-t * 200)) * 0.5
def ok():
    t = tt(0.5); s = np.sin(2 * np.pi * 988 * t) * np.exp(-t * 8) * (t < 0.12) + np.sin(2 * np.pi * 1319 * t) * np.exp(-np.maximum(0, t - 0.1) * 6) * (t >= 0.1)
    return s * 0.3
def chop():
    t = tt(0.06); return lp(rng.standard_normal(len(t)), 4000) * np.exp(-t * 80) * 0.5
def dark():
    t = tt(0.9); f = 300 * np.exp(-t * 2.5) + 60
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 3) * 0.35

SONS = dict(pop=pop, tag=tag, hit=hit, bonk=bonk, clang=clang, whoosh=whoosh, thud=thud, stone=stone, click=click, ok=ok, dark=dark)
fx = np.zeros(N, np.float32)
def add(sig, t, g=1.0):
    s = int(t * SR); e = min(N, s + len(sig)); fx[s:e] += sig[:e - s] * g
for e in info['ev']:
    if e['s'] == 'drips':
        for k in np.arange(0, e['d'], 0.22): add(gota(), e['t'] + k + rng.random() * 0.08)
    elif e['s'] == 'chop':
        for k in np.arange(0, e['d'], 0.11): add(chop(), e['t'] + k)
    else:
        add(SONS[e['s']](), e['t'])

mus = ler(os.path.join(D, 'assets', 'trilha_chill.wav')) * 0.55
mix = mus.copy()
if len(sys.argv) > 1:
    voz = ler(sys.argv[1])
    env = lp(np.abs(voz[:, 0]), 3) ; env = np.convolve(env, np.ones(int(0.25 * SR)) / int(0.25 * SR), 'same')
    duck = 1 - 0.55 * np.clip(env / (env.max() * 0.15 + 1e-9), 0, 1)
    mix = mus * duck[:, None] + voz * 1.0
mix += fx[:, None] * 0.7
pk = np.abs(mix).max(); mix = np.tanh(1.2 * mix / pk) * 0.9
out = os.path.join(D, 'assets', 'audio_final.wav')
with wave.open(out, 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
print('ok', out, f'{DUR}s', len(info['ev']), 'efeitos')

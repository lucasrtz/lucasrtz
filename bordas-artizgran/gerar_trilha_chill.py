"""Trilha original lo-fi/chill (80 bpm) para o vídeo de tipos de borda.

Uso: python3 gerar_trilha_chill.py [duracao_seg]
Saída: assets/trilha_chill.wav. Cada bloco de 6s do vídeo = 2 compassos.
"""
import os, sys, wave
import numpy as np

SR = 44100
DUR = float(sys.argv[1]) if len(sys.argv) > 1 else 54.0
N = int(SR * DUR)
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "assets", "trilha_chill.wav")
rng = np.random.default_rng(21)
BEAT = 60 / 80; BAR = BEAT * 4; SWING = 0.12 * BEAT


def hz(m): return 440.0 * 2 ** ((m - 69) / 12)
def tt(s): return np.arange(int(s * SR)) / SR


def lp(x, cutoff, passes=2):
    k = max(1, int(SR / (cutoff * 2.2))); ker = np.ones(k) / k
    for _ in range(passes): x = np.convolve(x, ker, mode="same")
    return x


L = np.zeros(N); R = np.zeros(N)


def add(sig, start, pan=0.0, gain=1.0):
    s = int(round(start * SR))
    if s >= N: return
    e = min(N, s + len(sig)); sig = sig[:e - s] * gain
    L[s:e] += sig * np.sqrt(0.5 * (1 - pan)); R[s:e] += sig * np.sqrt(0.5 * (1 + pan))


def rhodes(m, length, vel=1.0):
    t = tt(length); f = hz(m)
    mod = np.sin(2 * np.pi * f * 1.0 * t) * 1.2 * np.exp(-t * 3)          # "tine" FM
    s = np.sin(2 * np.pi * f * t + mod) * np.exp(-t * 0.9)
    s += 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 2.5)
    s *= 1 + 0.18 * np.sin(2 * np.pi * 4.5 * t)                            # trêmolo
    env = np.minimum(1, t / 0.006) * np.minimum(1, (length - t) / 0.08)
    return s * env * vel


def kick():
    t = tt(0.5); f = 42 + 70 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)


def snare():
    t = tt(0.35); n = rng.standard_normal(len(t))
    n = n - lp(n, 1200, 1); n = lp(n, 5000, 1)
    body = np.sin(2 * np.pi * 190 * t) * np.exp(-t * 25) * 0.4
    return (n * np.exp(-t * 16) + body) * 0.5


def hat():
    t = tt(0.07); n = rng.standard_normal(len(t)); n = n - lp(n, 6000, 1)
    return n * np.exp(-t * 60)


def bass(m, length):
    t = tt(length); f = hz(m)
    s = np.sin(2 * np.pi * f * t) + 0.2 * np.sin(4 * np.pi * f * t)
    return s * np.minimum(1, t / 0.01) * np.exp(-t * 0.8) * np.minimum(1, (length - t) / 0.05)


# Fmaj9 – Em7 – Dm9 – Cmaj9 (1 compasso cada)
CH = [[53, 57, 64, 67, 72], [52, 55, 59, 62, 67], [50, 57, 60, 64, 65], [48, 55, 59, 62, 64]]
ROOT = [41, 40, 38, 36]
K, SN, HH = kick(), snare(), hat()
END = DUR - 1.5
nbar = int(np.ceil(DUR / BAR))
for b in range(nbar):
    t0 = b * BAR; ci = b % 4
    if t0 >= END + BAR: break
    # acordes: ataque no 1 e "antecipação" no 4e
    for j, m in enumerate(CH[ci]):
        add(rhodes(m, BAR * 0.72, 0.9), t0 + j * 0.012, pan=-0.25 + 0.12 * j, gain=0.11)
    for j, m in enumerate(CH[(ci + 1) % 4][1:4]):
        add(rhodes(m, BEAT * 0.9, 0.6), t0 + BEAT * 3.5 + SWING + j * 0.01, pan=0.2, gain=0.08)
    if b == 0:
        continue  # primeiro compasso só com piano (entrada suave)
    add(bass(ROOT[ci], BEAT * 1.8), t0, gain=0.38)
    add(bass(ROOT[ci] + 7, BEAT * 0.9), t0 + BEAT * 2.5 + SWING, gain=0.25)
    if t0 < END:
        add(K, t0, gain=0.7); add(K, t0 + BEAT * 2.5 + SWING, gain=0.45)
        add(SN, t0 + BEAT, gain=0.5, pan=0.05); add(SN, t0 + BEAT * 3, gain=0.5, pan=0.05)
        for k in range(8):
            add(HH, t0 + k * BEAT / 2 + (SWING if k % 2 else 0), gain=0.07 if k % 2 else 0.11, pan=0.3)

# melodia simples e espaçada (pentatônica de lá menor)
mel = [76, 74, 72, 69, 72, 74, 76, 79]
for i, tm in enumerate(np.arange(BAR * 2, END - BAR, BEAT * 1.5)):
    if i % 4 == 3: continue
    add(rhodes(mel[i % len(mel)], BEAT * 1.4, 0.7), tm + (SWING if i % 2 else 0), pan=0.35, gain=0.06)

# chiado de vinil
crack = lp(rng.standard_normal(N), 3000, 1) * 0.006
pops = (rng.random(N) > 0.99985) * rng.standard_normal(N) * 0.25
L += crack + pops; R += crack + pops

# "lo-fi": filtro passa-baixa suave, reverb curto e saturação
L = lp(L, 7000, 1); R = lp(R, 7000, 1)
ir = rng.standard_normal(int(1.6 * SR)) * np.exp(-tt(1.6) * 3.5); ir = lp(ir, 4000, 1)
def conv(x):
    n = 1 << int(np.ceil(np.log2(len(x) + len(ir))))
    return np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n)[:len(x)]
pk = max(np.abs(L).max(), np.abs(R).max())
wl, wr = conv(L), conv(R)
wl *= pk / np.abs(wl).max() * 0.25; wr *= pk / np.abs(wr).max() * 0.25
L2, R2 = L + wl, R + wr
fade = np.ones(N); fi = int(0.5 * SR); fo = int(2.5 * SR)
fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo) ** 1.5
L2 *= fade; R2 *= fade
pk = max(np.abs(L2).max(), np.abs(R2).max())
L2 = np.tanh(1.5 * L2 / pk) * 0.8; R2 = np.tanh(1.5 * R2 / pk) * 0.8
with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.stack([L2, R2], 1) * 32767).astype(np.int16).tobytes())
print("ok", OUT)

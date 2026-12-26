"""EP24 audio edit ("The leetcode interview", story-first + flash-forward hook): tighten takes, lay the 30 s timeline, synthesize SFX, mix.
Outputs: build/vo.wav, build/sfx.wav, build/mix.wav (pre-loudnorm), build/timeline.json
"""
import json, subprocess, os, numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
VO = os.path.join(HERE, 'vo')
OUT = os.path.join(HERE, 'build'); os.makedirs(OUT, exist_ok=True)
DUR = 60.0
TRIM_TAILS = True
GRILL_TEMPO = 1.07

def load(gid, tempo=1.0):
    af = ['-af', f'atempo={tempo}'] if tempo != 1.0 else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{VO}/{gid}.mp3', *af, '-ac', '1', '-ar', str(SR),
                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    words = json.load(open(f'{VO}/{gid}.words.json'))
    for w in words:
        w['start'] /= tempo; w['end'] /= tempo
    return np.frombuffer(raw, np.float32).copy(), words

def tighten(audio, words, cap, keep_tags=(), cut_after=None, skip=0, drop=()):
    """Keep spoken words; shorten any gap longer than `cap` to `cap`. Returns audio + retimed words."""
    spoken, inside = [], False
    for w in words:
        txt = w['text']
        is_tag = inside or txt.startswith('[')
        if txt.startswith('['): inside = not txt.endswith(']')
        elif inside and txt.endswith(']'): inside = False
        if not is_tag: spoken.append(w)
        elif txt in keep_tags: spoken.append(dict(w, tag=True))
    if cut_after is not None:
        spoken = spoken[:cut_after]
    spoken = spoken[skip:]
    spoken = [w for i, w in enumerate(spoken) if i not in drop]
    segs, cursor, out_words = [], 0.0, []
    pad = 0.03
    prev_end = None
    for w in spoken:
        s, e = w['start'], w['end']
        if prev_end is None:
            a = max(0, s - pad)
        else:
            gap = s - prev_end
            a = prev_end if gap <= cap else s - cap  # drop the middle of long gaps
        b = e
        if TRIM_TAILS and e - s > 0.35:  # trim silence held inside a word's timestamp (end of sentence)
            seg_ = audio[int(s * SR):int(e * SR)]
            fr = int(0.01 * SR); nfr = len(seg_) // fr
            if nfr > 4:
                rms = np.sqrt(np.mean(seg_[:nfr * fr].reshape(nfr, fr) ** 2, axis=1))
                thr = max(rms.max() * 0.06, 1e-4)
                loud = np.where(rms > thr)[0]
                if len(loud): b = min(e, s + (loud[-1] + 1) * 0.01 + 0.06)
        segs.append((a, b))
        out_words.append({'text': w['text'], 'start': cursor + (s - a), 'end': cursor + (b - a), **({'tag': True} if w.get('tag') else {})})
        cursor += b - a
        prev_end = e
    # tail
    a, b = segs[-1]; segs[-1] = (a, b + 0.08); cursor += 0.08
    parts = []
    for a, b in segs:
        x = audio[int(a * SR):int(b * SR)].copy()
        f = min(len(x) // 2, int(0.008 * SR))
        if f:
            x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        parts.append(x)
    return np.concatenate(parts), out_words

# (id, speaker, take, tempo, cap, extra)
# Story-first (runbook, 22 Dec): the opening IS the ending, cut before the payoff; it replays and plays through at the end.
Z1T = 'KoTzmuts8Ke84XvqIgSX'
RT, ZT, GT = 1.06, 1.06, 1.06
LINES = [
    ('R0', 'ryan', '98v7myVMPFsck3jM8dW0', RT, 0.12, {}),
    ('Z1h', 'zara', Z1T, ZT, 0.12, {}),                       # "...Your first big ticket is..." CUT
    ('G1', 'grill', 'egJM7RrXqa7FliTLlyLu', GT, 0.12, {}),
    ('R1', 'ryan', 'OamJEP8566FP6qsQ9EuR', RT, 0.12, {}),
    ('R2', 'ryan', 'XS1GG4PSnlEQDpcMbAVO', RT, 0.12, {}),
    ('G2', 'grill', 'kitKoPEUag0o5v6LIWqF', GT, 0.12, {}),
    ('R3', 'ryan', 'z5GBeBQyhpQYuiLvJlYU', RT, 0.12, {}),
    ('R4', 'ryan', 'j82RudOsfGHoKHv9ashK', 1.03, 0.12, {}),
    ('G3', 'grill', 'jNQTvlcJ6GINRVYIZLOx', 1.0, 0.2, {}),
    ('Z1', 'zara', Z1T, ZT, 0.12, {}),                        # same moment again, this time it plays through
    ('Z2', 'zara', 'a6BfTzqyeMVMbL6YM2eX', 1.0, 0.12, {}),
    ('R5', 'ryan', '946gsyf0fVtgijdUV2jw', 1.0, 0.15, {}),
    ('Q', 'zara', 'vEh3QQPUFRtzyVDbz8W4', 1.08, 0.12, {}),
    ('R6', 'ryan', 'js8A7KAx33KxLzt2FvLc', 1.0, 0.15, {}),
]
GAP_BEFORE = {'R0': 0.1, 'Z1h': 0.3, 'G1': 1.5, 'R1': 0.3, 'R2': 0.9, 'G2': 0.3, 'R3': 0.9, 'R4': 0.4, 'G3': 1.0,
              'Z1': 1.4, 'Z2': 0.3, 'R5': 0.9, 'Q': 0.6, 'R6': 0.4}
vo = np.zeros(int(DUR * SR), np.float32)
timeline, t = [], 0.0
for lid, spk, gid, tempo, cap, extra in LINES:
    a, w = load(gid, tempo)
    clip, words = tighten(a, w, cap, **extra)
    t += GAP_BEFORE[lid]
    i = int(t * SR)
    vo[i:i + len(clip)] += clip[:len(vo) - i]
    for x in words:
        x['start'] = round(x['start'] + t, 3); x['end'] = round(x['end'] + t, 3)
    timeline.append({'id': lid, 'speaker': spk, 'start': round(t, 3), 'end': round(t + len(clip) / SR, 3), 'words': words})
    t += len(clip) / SR
print('speech ends at %.2f s' % t)
DUR = round(t + 0.45, 1); vo = vo[:int(DUR * SR)]
L = {x['id']: x for x in timeline}

# ---------- SFX (all synthesized here) ----------
rng = np.random.default_rng(7)
sfx = np.zeros_like(vo)
def put(sig, at, gain=1.0):
    i = int(at * SR); n = min(len(sig), len(sfx) - i)
    if n > 0: sfx[i:i + n] += sig[:n] * gain
def env(n, attack=0.002, decay=0.1):
    tt = np.arange(n) / SR
    return np.minimum(1, tt / attack) * np.exp(-tt / decay)
def noise(d): return rng.standard_normal(int(d * SR)).astype(np.float32)
def lowpass(x, k):  # crude moving-average low-pass
    return np.convolve(x, np.ones(k) / k, mode='same').astype(np.float32)
def tone(f, d, shape='sine'):
    tt = np.arange(int(d * SR)) / SR
    if shape == 'square': return np.sign(np.sin(2 * np.pi * f * tt)).astype(np.float32)
    if shape == 'saw': return (2 * ((f * tt) % 1) - 1).astype(np.float32)
    return np.sin(2 * np.pi * f * tt).astype(np.float32)

def slam(d=0.35):
    n = int(d * SR)
    thud = tone(58, d) * env(n, 0.001, 0.09) + tone(110, d) * env(n, 0.001, 0.05) * 0.5
    crack = lowpass(noise(d), 6) * env(n, 0.0005, 0.025)
    return (thud * 0.9 + crack * 0.7)
def tick():
    d = 0.06; n = int(d * SR)
    return (tone(2400, d) * 0.5 + noise(d) * 0.3) * env(n, 0.0005, 0.008)
def buzzer(d=0.55):
    n = int(d * SR); x = tone(110, d, 'saw') * 0.6 + tone(116, d, 'square') * 0.25
    e = np.ones(n); f = int(0.01 * SR); e[:f] = np.linspace(0, 1, f); e[-f * 4:] = np.linspace(1, 0, f * 4)
    return lowpass(x, 3) * e
def glint():
    d = 0.4; n = int(d * SR)
    return (tone(3520, d) + tone(5274, d) * 0.5) * env(n, 0.002, 0.12) * 0.3
def whoosh(d=0.3):
    n = int(d * SR); x = lowpass(noise(d), 18)
    return x * np.sin(np.linspace(0, np.pi, n)) ** 2
def printer(d):
    n = int(d * SR); x = lowpass(noise(d), 4)
    gate = (np.sin(2 * np.pi * 38 * np.arange(n) / SR) > 0.2).astype(np.float32)
    return x * (0.35 + 0.65 * gate) * 0.5
def blip(f=880):
    d = 0.07; return tone(f, d, 'square') * env(int(d * SR), 0.001, 0.03) * 0.25
def pop():
    d = 0.08; n = int(d * SR); f = np.linspace(900, 300, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * env(n, 0.001, 0.03)

# Beat sheet (seconds) derived from the VO timeline
def wd(lid, word):
    return next(w for w in L[lid]['words'] if not w.get('tag') and w['text'].strip('".,?!—').lower().startswith(word.lower()))
T = {}
T['cut'] = L['Z1h']['end'] + 0.05
T['flash'] = L['G1']['start'] - 0.25       # 3 weeks earlier: interview room
T['solve'] = L['R1']['start']              # starts drawing
T['pen'] = L['R2']['start'] - 0.3          # pen dies
T['red'] = L['G2']['end'] - 0.1            # red marker handed over
T['perm'] = L['R3']['start'] - 0.2         # it's permanent
T['window'] = L['R4']['start']             # redraws it on the window
T['done'] = wd('R4', 'done')['start']
T['hired'] = L['G3']['start'] - 0.1
T['back'] = L['Z1']['start'] - 0.5
T['ticket'] = L['Z2']['start'] - 0.05
T['q'] = L['Q']['start'] - 0.1
T['end'] = DUR
def keys(d):  # fast typing
    out = np.zeros(int(d * SR), np.float32)
    for k in range(int(d / 0.07)):
        c = (noise(0.03) * 0.5) * env(int(0.03 * SR), 0.0005, 0.006)
        i = int(k * 0.07 * SR); out[i:i + len(c)] += c[:len(out) - i]
    return out
def poweroff():
    d = 0.35; n = int(d * SR); f = np.linspace(1200, 80, n)
    return np.sin(2 * np.pi * np.cumsum(f) / SR).astype(np.float32) * env(n, 0.002, 0.15) * 0.4

def tapestop(d=0.5):
    n = int(d * SR); f = np.linspace(400, 30, n)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.6 + lowpass(noise(d), 3) * 0.3).astype(np.float32) * np.linspace(1, 0, n)
def ping():
    d = 0.35; n = int(d * SR)
    return (tone(1318, d) * env(n, 0.002, 0.08) + np.concatenate([np.zeros(int(0.09 * SR)), tone(1760, d - 0.09) * env(n - int(0.09 * SR), 0.002, 0.1)])).astype(np.float32) * 0.45
def chime():
    out = np.zeros(int(0.9 * SR), np.float32)
    for j, f in enumerate((784, 988, 1175, 1568)):
        s = tone(f, 0.5) * env(int(0.5 * SR), 0.002, 0.18); i = int(j * 0.08 * SR); out[i:i + len(s)] += s
    return out * 0.35
def pager(n=3):
    out = np.zeros(int(n * 0.22 * SR), np.float32)
    for k in range(n):
        x = tone(2900, 0.12, 'square') * 0.35 * env(int(0.12 * SR), 0.001, 0.2); i = int(k * 0.22 * SR); out[i:i + len(x)] += x
    return out
def crash():
    d = 0.9; n = int(d * SR)
    return (lowpass(noise(d), 3) * env(n, 0.001, 0.25) + tone(70, d) * env(n, 0.001, 0.12) * 0.8 + sum(tone(f, d) * env(n, 0.001, 0.3) * 0.12 for f in (2093, 2637, 3136))).astype(np.float32)
def cracker():
    d = 0.3; n = int(d * SR)
    return (noise(d) * env(n, 0.0005, 0.04) + tone(90, d) * env(n, 0.001, 0.06)).astype(np.float32)
put(tapestop(0.55), T['cut'] - 0.05, 0.9)
put(whoosh(0.4), T['cut'] + 0.35, 0.6)
put(whoosh(0.4), T['flash'] - 0.1, 0.6)
put(printer(1.2) * 0.6, T['solve'] + 0.1, 0.5)   # marker squeak
put(poweroff(), T['pen'] + 0.1, 0.5)
put(pop(), T['red'], 0.5)
put(slam(0.3), T['perm'], 0.4)
put(printer(1.6) * 0.6, T['window'] + 0.2, 0.5)
put(chime(), T['done'] + 0.3, 0.6)
put(glint(), T['hired'] + 0.6, 0.4)
put(whoosh(0.4), T['back'], 0.5)
put(slam(0.3), T['ticket'], 0.4); put(buzzer(0.45), L['Z2']['end'] + 0.05, 0.25)
put(glint(), T['q'], 0.4)
put(pop(), L['R6']['start'] + 0.1, 0.4)

bpm = 100; beat = 60 / bpm
bed = np.zeros_like(vo)
notes = [55.0, 55.0, 65.41, 49.0]
for k in range(int(DUR / (beat / 2))):
    f = notes[(k // 2) % 4] * (2 if k % 4 == 3 else 1)
    d = beat / 2
    n = int(d * SR)
    s = (tone(f, d, 'saw') * 0.5 + tone(f / 2, d) * 0.7)
    s = lowpass(s, 24) * env(n, 0.003, 0.11)
    i = int(k * d * SR); bed[i:i + n] += s[:len(bed) - i]
# hat on offbeats
for k in range(int(DUR / beat)):
    put_at = (k + 0.5) * beat
    h = lowpass(noise(0.04), 1) * env(int(0.04 * SR), 0.0005, 0.01) * 0.12
    i = int(put_at * SR); bed[i:i + len(h)] += h[:len(bed) - i]
# sidechain-ish duck from VO envelope
venv = np.convolve(np.abs(vo), np.ones(int(0.05 * SR)) / int(0.05 * SR), mode='same')
duck = 1 - 0.6 * np.clip(venv / (venv.max() * 0.15), 0, 1)
bed *= duck * 0.16
# fade bed in/out
fi = int(0.3 * SR); bed[:fi] *= np.linspace(0, 1, fi); bed[-fi:] *= np.linspace(1, 0, fi)

mix = vo * 1.0 + sfx * 0.55 + bed
mix /= max(1.0, np.abs(mix).max() / 0.95)
for name, sig in (('vo', vo), ('sfx', sfx), ('bed', bed), ('mix', mix)):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-',
                    f'{OUT}/{name}.wav'], input=sig.astype(np.float32).tobytes(), check=True)
json.dump({'duration': DUR, 'lines': timeline, 'beats': T}, open(f'{OUT}/timeline.json', 'w'), indent=1)
for x in timeline: print(x['id'], x['start'], x['end'], ' '.join(w['text'] for w in x['words']))

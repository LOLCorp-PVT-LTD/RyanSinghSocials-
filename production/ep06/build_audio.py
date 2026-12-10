"""EP06 audio edit: tighten takes, lay the 30 s timeline, synthesize SFX, mix.
Outputs: build/vo.wav, build/sfx.wav, build/mix.wav (pre-loudnorm), build/timeline.json
"""
import json, subprocess, os, numpy as np

SR = 48000
HERE = os.path.dirname(os.path.abspath(__file__))
VO = os.path.join(HERE, 'vo')
OUT = os.path.join(HERE, 'build'); os.makedirs(OUT, exist_ok=True)
DUR = 30.0
GRILL_TEMPO = 1.07

def load(gid, tempo=1.0):
    af = ['-af', f'atempo={tempo}'] if tempo != 1.0 else []
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{VO}/{gid}.mp3', *af, '-ac', '1', '-ar', str(SR),
                          '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    words = json.load(open(f'{VO}/{gid}.words.json'))
    for w in words:
        w['start'] /= tempo; w['end'] /= tempo
    return np.frombuffer(raw, np.float32).copy(), words

def tighten(audio, words, cap, keep_tags=(), cut_after=None, skip=0):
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
LINES = [
    ('R1', 'ryan', '5un6TKWKdw6Aqc7b7Jc0', 1.15, 0.12, {}),
    ('U1', 'ray',  'QraIlejLphAA8ghjyKeM', 1.12, 0.12, {}),
    ('U2', 'ray',  'rqCp3ejo594YXSGhnFIS', 1.15, 0.12, {}),
    ('R3', 'ryan', 't98OGKbmxTvE8ECXznUM', 1.18, 0.1, {}),
    ('U4', 'ray',  'GQN1vSsZeObqX2bv184U', 1.1, 0.12, {}),
    ('R4', 'ryan', '1oaR4HKPMGdlL0CTtsKE', 1.15, 0.12, {}),
    ('Z1', 'zara', '1sXO7F2YuHK6RLScqOdJ', 1.1, 0.25, {'cut_after': 5}),
    ('Z2', 'zara', 'zryruOEszSnJPbjL1PYz', 1.15, 0.15, {}),
    ('U5', 'ray',  '6bnj1zYdQGOXyaY0HNCe', 1.1, 0.15, {}),
    ('Q1', 'zara', 'lAlzfV4IvLXRzlYera6Q', 1.1, 0.12, {'skip': 2, 'cut_after': 9}),
]
GAP_BEFORE = {'R1': 0.1, 'U1': 0.15, 'U2': 0.15, 'R3': 0.15, 'U4': 0.15, 'R4': 0.15, 'Z1': 0.75, 'Z2': 0.2, 'U5': 0.2, 'Q1': 0.2}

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
pass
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
    return next(w for w in L[lid]['words'] if w['text'].strip('.,?!').lower().startswith(word.lower()))
T = {}
T['open'] = 0.0
T['ray'] = L['U1']['start']
T['blocks'] = [wd('U2', 'bigger')['start'], wd('U2', 'spin')['start'], wd('U2', 'jingle')['start']]
T['creak'] = L['R3']['start']
T['taxes'] = wd('U4', 'taxes')['start']
T['zara'] = L['R4']['start']
T['drum'] = L['R4']['end']
T['reveal'] = L['Z1']['start']
T['sticky'] = L['Z2']['start']
T['button'] = L['U5']['start']
T['card'] = L['Q1']['start'] - 0.2
T['end_slam'] = DUR - 0.25

def drumroll(d):
    n = int(d * SR); x = np.zeros(n, np.float32)
    for k in range(int(d / 0.045)):
        h = lowpass(noise(0.03), 2) * env(int(0.03 * SR), 0.0005, 0.012) * (0.3 + 0.7 * k * 0.045 / d)
        i = int(k * 0.045 * SR); x[i:i + len(h)] += h[:n - i]
    return x
def buzz(d=0.35):
    tt = np.arange(int(d * SR)) / SR
    x = np.sin(2 * np.pi * 150 * tt) * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 22 * tt)))
    return lowpass(x.astype(np.float32), 3) * 0.6
def creak(d=0.8):
    tt = np.arange(int(d * SR)) / SR
    f = 90 + 40 * np.sin(2 * np.pi * 1.3 * tt)
    x = (2 * ((np.cumsum(f) / SR) % 1) - 1).astype(np.float32)
    return lowpass(x, 8) * np.sin(np.linspace(0, np.pi, len(x))) * 0.5
def crash(d=1.0):
    n = int(d * SR)
    return lowpass(noise(d), 3) * env(n, 0.001, 0.25) + slam(d) * 0.8

for k in range(5): put(buzz(0.25), 0.05 + k * 0.4, 0.5)
put(slam(0.4), 0.0, 0.6)
put(whoosh(0.4), T['ray'] - 0.2, 0.5)
for x in T['blocks']: put(slam(0.2), x + 0.1, 0.55)
put(creak(1.2), T['creak'] + 0.4, 0.5)
put(slam(0.25), T['taxes'] + 0.2, 0.6); put(creak(0.9), T['taxes'] + 0.4, 0.6)
put(whoosh(0.3), T['zara'] + 0.3, 0.5)
put(drumroll(T['reveal'] - T['drum']), T['drum'], 0.6)
put(crash(1.0), T['reveal'], 0.7); put(buzzer(0.35), T['reveal'] + 0.1, 0.3)
put(pop(), T['sticky'], 0.7)
for k in range(2): put(buzz(0.25), T['button'] + k * 0.35, 0.5)
put(pop(), T['card'], 0.7)
put(slam(), T['end_slam'], 0.5)

# light music bed: plucked bass ostinato, 100 bpm, ducked under VO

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

"""EP04 audio edit: tighten takes, lay the 30 s timeline, synthesize SFX, mix.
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
    ('R1', 'ryan',   'xEM4J8RXHlPGyACX2ddZ', 1.04, 0.18, {}),
    ('J1', 'raj',    'aiCBOYXUm5pwOX1slNh0', 1.1, 0.15, {}),
    ('B1', 'botley', 'KWUrjlnxMVEcM7mJYLsK', 1.12, 0.15, {'keep_tags': ('[gasps,',)}),
    ('R2', 'ryan',   'xeRtvhhoZDiS7lIMV2Yi', 1.1, 0.16, {}),
    ('R3', 'ryan',   'yZtlKnVQA78t45ibPZnj', 1.08, 0.2, {}),
    ('B2', 'botley', 'VINjKUC1Ag1BftzlrNst', 1.0, 0.15, {}),
    ('R4', 'ryan',   '5ZxqVdnxVeEudCIiY4xE', 1.0, 0.15, {}),
    ('J2', 'raj',    'nFxepRSwlg0R9yklBnNH', 1.1, 0.12, {}),
    ('B3', 'botley', 'EHpb0PWl2h4uvwqCryqQ', 1.0, 0.1, {}),
    ('R5', 'ryan',   'jVYIjcVGaFJTb4ROssz8', 1.0, 0.1, {}),
]
GAP_BEFORE = {'R1': 0.1, 'J1': 0.2, 'B1': 0.15, 'R2': 0.2, 'R3': 0.25, 'B2': 0.25, 'R4': 0.15, 'J2': 0.3, 'B3': 0.1, 'R5': -0.35}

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
T['crash'] = 0.0
T['raj'] = L['J1']['start'] - 0.2
T['botley'] = L['B1']['start'] - 0.15
T['confident'] = wd('B1', 'am')['start'] - 0.1
T['inside'] = L['R2']['start'] - 0.2
T['reels'] = [wd('R2', 'predicts')['start'] + k * 0.35 for k in range(4)]
T['docs'] = wd('R2', 'nobody')['start']
T['typing'] = L['R3']['start'] - 0.2
T['test'] = wd('R3', 'test')['start'] + 0.3
T['sticky'] = L['B2']['start'] - 0.2
T['ask'] = L['J2']['start'] - 0.15
T['spin'] = L['B3']['start']
T['no'] = L['R5']['start']
T['end_slam'] = DUR - 0.25

put(slam(0.4), 0.0, 0.9); put(buzzer(0.5), 0.05, 0.5)
for k in range(5): put(pop(), 0.15 + k * 0.12, 0.5)          # croissants flying
put(whoosh(0.3), T['raj'], 0.6)
put(blip(1320), T['botley'], 0.6); put(blip(1760), T['botley'] + 0.08, 0.6)
for k in range(12): put(blip(2200), T['confident'] + 0.3 + k * 0.06, 0.25)   # tiny disclaimer chatter
put(whoosh(0.5), T['inside'], 0.6)
for x in T['reels']:
    for k in range(4): put(tick(), x - 0.25 + k * 0.06, 0.4)
    put(slam(0.15) * 0.5, x, 0.5)
put(glint(), T['docs'], 0.7)
for k in range(16): put(tick(), T['typing'] + 0.2 + k * 0.17, 0.4)
put(glint(), T['test'], 0.9)
put(slam(0.2) * 0.6, T['sticky'], 0.6)
for k in range(10): put(tick(), T['spin'] - 0.2 + k * 0.07, 0.4)
put(slam(0.4), T['no'], 0.9)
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

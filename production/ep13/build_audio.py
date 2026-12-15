"""EP13 audio edit ("How it went down: GitLab 2017", incident lane): tighten takes, lay the 30 s timeline, synthesize SFX, mix.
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
RT, ZT = 1.18, 1.12
LINES = [
    ('R1', 'ryan', 'RT4qCIjHvXgEL3EAAVL2', RT, 0.28, {}),
    ('Z1', 'zara', 'cWUm0ciFXrlJWVJG8FLR', ZT, 0.14, {'cut_after': 3}),
    ('R2', 'ryan', 'QlHA9xHJKhpAykx3XguL', RT, 0.12, {}),
    ('R3', 'ryan', 'TF3UPx3F2pMr44mBJKlX', RT, 0.14, {'drop': (2, 3, 4, 5)}),
    ('Z2', 'zara', '9RzRStEirw0hHvX4hMRE', ZT, 0.12, {}),
    ('R4', 'ryan', 'NKpuNbIHnADwx2BYEbNw', RT, 0.22, {}),
    ('R5', 'ryan', 'MpwEfUsVVZEKGeQRfIEO', RT, 0.16, {}),
    ('Z3', 'zara', '8Wrqa1eKsAze5TDA6wVg', 1.0, 0.12, {}),
    ('R6', 'ryan', 'FOaqYGJk9XibG0eKISFD', RT, 0.12, {}),
    ('R7', 'ryan', 'e0YwigNfViZyQtebSAl6', RT, 0.14, {'cut_after': 10}),
    ('R8', 'ryan', 'joKuNB6f3dIeiJZhuQrS', RT, 0.14, {}),
    ('Z4', 'zara', 'NGzGwSMs5G9GTdbdEurC', 1.04, 0.16, {}),
    ('R9', 'ryan', '3c3rJHIKckCnpsHJ946F', RT, 0.18, {'drop': (4,)}),
    ('Q1', 'zara', 'OaTo1LG8zpGTMuQnMJdc', ZT, 0.14, {}),
]
GAP_BEFORE = {'R1': 0.08, 'Z1': 0.18, 'R2': 0.1, 'R3': 0.1, 'Z2': 0.2, 'R4': 0.12, 'R5': 0.1, 'Z3': 0.25,
              'R6': 0.1, 'R7': 0.15, 'R8': 0.1, 'Z4': 0.25, 'R9': 0.22, 'Q1': 0.3}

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
for x in timeline:
    for w in x['words']:
        if w['text'] == 'checking': w['text'] = 'Checking'
print('speech ends at %.2f s' % t)
DUR = round(t + 0.37, 1); vo = vo[:int(DUR * SR)]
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
T['wiped'] = wd('R1', 'wiped')['start']
T['right'] = wd('R1', 'Right')['start']
T['src'] = L['Z1']['start']
T['s1'] = L['R2']['start']
T['wrong'] = L['R3']['start']
T['gone'] = wd('R3', 'gone')['start']
T['restore'] = L['Z2']['start']
T['s2'] = L['R4']['start']
T['empty'] = wd('R4', 'empty')['start']
T['failing'] = wd('R5', 'failing')['start']
T['bounced'] = wd('R5', 'bounced')['start']
T['knew'] = wd('R5', 'Nobody')['start']
T['snap'] = L['Z3']['start']
T['s3'] = L['R6']['start']
T['s4'] = L['R7']['start']
T['saved'] = wd('R7', 'six')['start']
T['lost'] = L['R8']['start']
T['eighteen'] = wd('R8', 'Eighteen')['start']
T['live'] = wd('R8', 'livestreamed')['start']
T['lesson'] = L['Z4']['start']
T['test'] = wd('Z4', 'test')['start']
T['runoff'] = L['R9']['start']
T['card'] = L['Q1']['start'] - 0.2
T['end_slam'] = DUR - 0.25

def horn(d=0.5):
    tt = np.arange(int(d * SR)) / SR
    x = np.sign(np.sin(2 * np.pi * 330 * tt)) * 0.4 + np.sign(np.sin(2 * np.pi * 415 * tt)) * 0.4
    e = np.ones(len(tt)); f = int(0.01 * SR); e[:f] = np.linspace(0, 1, f); e[-f * 3:] = np.linspace(1, 0, f * 3)
    return lowpass(x.astype(np.float32), 6) * e
def screech(d=0.6):
    n = int(d * SR); x = noise(d)
    tt = np.arange(n) / SR
    s = np.sin(2 * np.pi * (2200 - 900 * tt / d) * tt) * 0.5
    return (lowpass(x, 2) * 0.3 + s.astype(np.float32)) * np.sin(np.linspace(0, np.pi, n)) * 0.5
def ding():
    d = 0.5; n = int(d * SR)
    return (tone(1320, d) + tone(1980, d) * 0.4) * env(n, 0.002, 0.15) * 0.4
def clack():
    d = 0.08; n = int(d * SR)
    return (lowpass(noise(d), 2) * 0.8 + tone(900, d) * 0.3) * env(n, 0.0005, 0.015)

def drone(d):
    n = int(d * SR); tt = np.arange(n) / SR
    x = tone(46, d, 'saw') * 0.5 + tone(69.3, d, 'saw') * 0.3
    return lowpass(x, 30) * np.minimum(1, tt / 0.05) * np.exp(-tt / (d * 0.6))
put(slam(0.3), 0.02, 0.6)
put(whoosh(0.4), T['wiped'] - 0.1, 0.6)
put(pop(), T['right'], 0.5)
put(tick(), T['src'], 0.6)
for k in ('s1', 's2', 's3', 's4'): put(tick(), T[k], 0.9); put(blip(1320), T[k] + 0.05, 0.8)
put(slam(0.4), T['wrong'], 0.8); put(buzzer(0.45), T['wrong'] + 0.05, 0.35)
put(whoosh(0.6), T['gone'], 0.7)
put(pop(), T['restore'], 0.5)
put(blip(220), T['empty'], 1.2); put(blip(165), T['empty'] + 0.12, 1.2)
put(buzzer(0.3), T['failing'], 0.25)
for j in range(3): put(pop(), T['bounced'] + j * 0.12, 0.5)
put(tick(), T['snap'], 0.8)
put(buzzer(0.35), T['s3'] + 0.8, 0.25)
put(glint(), T['saved'], 0.9)
for j in range(8): put(clack(), T['eighteen'] + j * 0.07, 0.5)
put(ding(), T['live'], 0.5)
put(slam(0.35), T['lesson'], 0.6)
put(ding(), T['test'], 0.8); put(glint(), T['test'] + 0.1, 0.7)
put(whoosh(0.5), T['runoff'] + 0.6, 0.7)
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

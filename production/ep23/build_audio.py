"""EP23 audio edit ("How it went down: AWS S3 2017", story-first + flash-forward hook): tighten takes, lay the 30 s timeline, synthesize SFX, mix.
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
# Story-first (runbook, 22 Dec): the opening IS the ending, cut before the payoff; it replays at the end.
# Every 2017 fact is from AWS's own summary (aws.amazon.com/message/41926/, 28 Feb 2017).
R1T, Z1T = 'xrZZ61mVlIiaxUHfrOCl', 'uGHrjoJ83JKYuS2skZKp'
ZT, ZC = 1.18, 0.09
LINES = [
    ('R1h', 'ryan', R1T, 1.08, 0.13, {'skip': 1}),     # "Christmas rush is over. Switching off the spare servers."
    ('Z1h', 'zara', Z1T, 1.08, 0.1, {'cut_after': 2}),         # "Ryan, wait!" CUT
    ('Z2', 'zara', 'NlDiZU5p86bEmh18zm3e', ZT, ZC, {}),
    ('Z3', 'zara', 'nsbLb5KKgUVZPRsET42C', ZT, ZC, {}),
    ('Z4', 'zara', 'N16VNxG7MpNHhBgJhfYM', ZT, ZC, {}),
    ('Z5', 'zara', 'XQMkQdRjtxyEY7Rx5UEg', ZT, ZC, {}),
    ('Z6', 'zara', 's2H48acvjksg6tcDWOAW', ZT, ZC, {}),
    ('Z7', 'zara', 'IgNBxuhndwAeNQfcvleP', ZT, ZC, {}),
    ('R1', 'ryan', R1T, 1.08, 0.13, {'skip': 5}),             # same moment again: "Switching off the spare servers."
    ('Z1', 'zara', Z1T, 1.08, 0.1, {}),                        # ...and this time it plays through
    ('R2', 'ryan', 'YoE932onGOxSAdHdDhBA', 1.0, 0.35, {}),
    ('Z8', 'zara', 'mmm50lZyNE07KtgssDLW', 1.15, 0.1, {'skip': 2}),
    ('R3', 'ryan', 'T3NaaNjnDcHJjoLCprIf', 1.0, 0.13, {}),
]
GAP_BEFORE = {'R1h': 0.1, 'Z1h': 0.15, 'Z2': 1.3, 'Z3': 0.3, 'Z4': 0.3, 'Z5': 0.35, 'Z6': 0.4, 'Z7': 0.4,
              'R1': 1.2, 'Z1': 0.15, 'R2': 0.3, 'Z8': 0.45, 'R3': 0.35}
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
T['flash'] = L['Z2']['start'] - 0.25       # 2017 ops room
T['enter'] = wd('Z4', 'wrong')['end'] + 0.05   # the command runs
T['dark'] = T['enter'] + 0.25          # racks go dark
T['restart'] = wd('Z5', 'they')['start']   # FULL RESTART bar
T['status'] = L['Z6']['start'] - 0.1       # status board can't update
T['fixed'] = L['Z7']['start'] - 0.1        # 1:54 PM PST, racks back
T['rule'] = wd('Z7', 'now')['start']       # the new safeguard
T['back'] = L['R1']['start'] - 0.5
T['twenty'] = wd('R2', 'twenty')['start']
T['two'] = wd('R2', 'two')['start']
T['q'] = L['Z8']['start'] - 0.1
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
put(keys(0.9), L['R1h']['start'] + 0.3, 0.3)
put(tapestop(0.55), T['cut'] - 0.05, 0.9)
put(whoosh(0.4), T['cut'] + 0.35, 0.6)
put(whoosh(0.4), T['flash'] - 0.1, 0.6)
put(keys(0.8), L['Z3']['end'] - 0.9, 0.3)
put(slam(0.3), T['enter'], 0.5)
for k in range(5): put(poweroff(), T['dark'] + 0.18 * k, 0.35)
put(crash(), T['dark'] + 1.0, 0.35)
put(buzzer(0.45), T['restart'], 0.25)
put(blip(300), T['status'] + 0.4, 0.4); put(blip(300), T['status'] + 0.7, 0.4)
put(chime(), T['fixed'], 0.8)
put(glint(), T['rule'], 0.4)
put(whoosh(0.4), T['back'], 0.5)
put(slam(0.3), T['twenty'], 0.35)
put(buzzer(0.45), T['two'] + 0.1, 0.3)
put(glint(), T['q'], 0.4)
put(pop(), L['R3']['start'] + 0.1, 0.4)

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

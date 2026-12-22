"""Offline analyzer for run 5 GOT dump (run5_dump.txt).

Input: lines "idx: slot@value,slot@value,..." from MEASURE-GOT-DUMP-* beacons
(one line per beacon; idx is the beacon suffix, slot offsets are relative to
GOT base delta 0x1d0000 = VT + 0x1d0000).
"""
import re
from collections import defaultdict

NOISE_MAX = 0x800000200
LIBC_BASE = 0x800808000
GOT_BASE = 0x1d0000

rows = []
seen = set()
for line in open('run5_dump.txt'):
    line = line.strip()
    if not line:
        continue
    idx_s, rest = line.split(':', 1)
    idx = int(idx_s)
    if idx in seen:
        print('DUP INDEX', idx)
    seen.add(idx)
    for tok in rest.strip().split(','):
        m = re.fullmatch(r'0x([0-9a-f]+)@0x([0-9a-f]+)', tok.strip())
        if not m:
            print('BAD', idx, tok)
            continue
        rows.append((int(m.group(1), 16), int(m.group(2), 16), idx))

print('entries', len(rows), 'indices', len(seen), 'min/max idx', min(seen), max(seen))
print('missing indices', sorted(set(range(200)) - seen))
prev = -1
badorder = 0
for s, v, idx in rows:
    if s <= prev:
        badorder += 1
    prev = s
print('slot order violations', badorder, 'slot min/max', hex(rows[0][0]), hex(rows[-1][0]))

noise = [(s, v) for s, v, idx in rows if v < NOISE_MAX]
real = [(s, v) for s, v, idx in rows if v >= NOISE_MAX]
print('noise(<0x800000200)', len(noise), 'real', len(real))

groups = defaultdict(list)
for s, v in real:
    groups[v >> 24].append((s, v))
print('\n== top-24-bit groups (real only) ==')
for k in sorted(groups):
    g = groups[k]
    print(hex(k << 24), 'n=%d' % len(g), 'min=%x' % min(v for s, v in g),
          'max=%x' % max(v for s, v in g),
          'slots=%x..%x' % (min(s for s, v in g), max(s for s, v in g)))

vals = defaultdict(list)
for s, v in real:
    vals[v].append(s)

print('\n== all pairs dv==0x50 (lower=setjmp cand, higher=longjmp cand) ==')
pairs = []
for v in sorted(vals):
    if v + 0x50 in vals:
        pairs.append((v, v + 0x50, vals[v], vals[v + 0x50]))
for v1, v2, s1, s2 in pairs:
    band = v1 >> 24
    print('lo=%x@%s  hi=%x@%s  band=%x' % (
        v1, ','.join(hex(x) for x in s1), v2, ','.join(hex(x) for x in s2), band << 24))
print('total unique pair50', len(pairs),
      'slot combos', sum(len(a) * len(b) for _, _, a, b in pairs))

print('\n== libc-band pairs (base 0x800808000, 0x50 apart) ==')
lib = [p for p in pairs if LIBC_BASE <= p[0] < LIBC_BASE + 0x180000]
for i, (lo, hi, sl, sh) in enumerate(lib):
    print('%s lo=libc+0x%x@%s  hi=libc+0x%x@%s' % (
        chr(65 + i), lo - LIBC_BASE, ','.join(hex(x) for x in sl),
        hi - LIBC_BASE, ','.join(hex(x) for x in sh)))
print('libc-band pairs', len(lib))

print('\n== known libc RVAs from 14.00-14.23 system libc layout ==')
for name, rva in [('lowest import', 0x490), ('memcpy', 0x5ad80), ('time', 0x64cb0)]:
    v = LIBC_BASE + rva
    print('%-14s libc+0x%x value=%x slots=%s' % (
        name, rva, v, ','.join(hex(x) for x in vals.get(v, [])) or 'NOT IN DUMP'))

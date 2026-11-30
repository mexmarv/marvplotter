#!/usr/bin/env python3
"""Check this release's movement-only drawing format. Never connects to a printer."""
import argparse
import json
import math
from pathlib import Path
import re
import sys

WORD = re.compile(r'([A-Z])([-+]?(?:\d+(?:\.\d*)?|\.\d+))')

def validate(path):
    position = {}
    feed = None
    units = absolute = lifted = False
    last_command = None
    segments = 0
    ink_mm = 0.0
    xy_points = []
    for lineno, raw in enumerate(path.read_text().splitlines(), 1):
        line = raw.split(';', 1)[0].strip().upper()
        if not line:
            continue
        def reject(reason):
            raise ValueError(f'{path.name}:{lineno}: {reason}: {line}')
        parts = line.split(maxsplit=1)
        command = parts[0]
        if command not in {'G21', 'G90', 'G0', 'G1', 'M400'}:
            reject('unsupported command; this validator accepts drawings, not setup files')
        arguments = parts[1] if len(parts) > 1 else ''
        matches = list(WORD.finditer(arguments))
        if WORD.sub('', arguments).strip():
            reject('unsupported syntax')
        if len({m[1] for m in matches}) != len(matches):
            reject('duplicate argument')
        args = {m[1]: float(m[2]) for m in matches}
        if not all(math.isfinite(v) for v in args.values()):
            reject('nonfinite argument')
        if command in {'G21', 'G90', 'M400'}:
            if args:
                reject('unexpected arguments')
            if command == 'G21':
                units = True
            if command == 'G90':
                absolute = True
        else:
            if not (units and absolute):
                reject('G21 and G90 required before motion')
            if set(args) - set('XYZF'):
                reject('unsupported motion argument')
            if 'F' in args:
                feed = args['F']
                if not 0 < feed <= 1200:
                    reject('feed outside 0 < F <= 1200')
            if 'Z' in args:
                if any(k in args for k in 'XY'):
                    reject('combined XY and Z movement is not supported')
                if args['Z'] not in (20, 21):
                    reject('only fitted Z20 contact and Z21 lift are supported')
                if feed is None or feed > 180:
                    reject('Z feed must be at most F180')
                if not lifted and args['Z'] != 21:
                    reject('first Z must lift to Z21')
                lifted = True
            nxt = position | {k: v for k, v in args.items() if k in 'XYZ'}
            if any(k in args for k in 'XY'):
                if not lifted or position.get('Z') not in (20, 21):
                    reject('XY before initial Z21 lift')
                for axis, low, high in [('X', 45, 240), ('Y', 11, 255)]:
                    if axis in nxt and not low <= nxt[axis] <= high:
                        reject(f'{axis} outside measured drawing bounds {low}..{high}')
                if not all(k in nxt for k in 'XY'):
                    reject('first XY travel must establish both coordinates')
                if feed is None or feed > (1200 if position['Z'] == 20 else 600):
                    reject('XY feed exceeds drawing F1200 or lifted travel F600')
                if position['Z'] == 20 and not all(k in position for k in 'XY'):
                    reject('pen down before initial XY position')
                if position['Z'] == 20:
                    ink_mm += math.hypot(nxt['X'] - position['X'], nxt['Y'] - position['Y'])
                segments += 1
                xy_points.append((nxt['X'], nxt['Y']))
            position = nxt
        last_command = command
    if not xy_points or position.get('Z') != 21 or last_command != 'M400':
        raise ValueError(f'{path.name}: drawing must contain XY, finish lifted at Z21, and end M400')
    return {'file': path.name, 'passed': True, 'xy_segments': segments,
            'ink_mm': round(ink_mm, 2),
            'bounds': {'x': [min(x for x,y in xy_points), max(x for x,y in xy_points)],
                       'y': [min(y for x,y in xy_points), max(y for x,y in xy_points)]}}

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('files', nargs='+', type=Path)
    args = parser.parse_args()
    try:
        for path in args.files:
            print(json.dumps(validate(path)))
    except (ValueError, OSError) as exc:
        print(str(exc), file=sys.stderr)
        return 1
    return 0

if __name__ == '__main__':
    sys.exit(main())

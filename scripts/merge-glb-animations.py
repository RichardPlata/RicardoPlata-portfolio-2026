"""Merge several GLB exports of the same rigged model into one GLB with all animations.

Blender exported each Carnotaurus animation as its own GLB (same mesh, skeleton, texture and
binary buffer; only the listed animation changes). This keeps the first file and appends the
animations of the others, renamed, so the site downloads the model once.

Usage: python3 scripts/merge-glb-animations.py out.glb Idle=Dino_IDLE.glb LieDown=Dino_Rest_01.glb ...
"""
import copy, json, struct, sys


def load(path):
    data = open(path, 'rb').read()
    offset, chunks = 12, {}
    while offset < len(data):
        length, kind = struct.unpack('<I4s', data[offset:offset + 8])
        chunks[kind] = data[offset + 8:offset + 8 + length]
        offset += 8 + length
    return json.loads(chunks[b'JSON']), chunks[b'BIN\x00']


def main(out, pairs):
    base, binary = None, None
    for pair in pairs:
        name, path = pair.split('=', 1)
        doc, buf = load(path)
        anim = copy.deepcopy(doc['animations'][0])
        if base is None:
            base, binary = doc, buf
            base['animations'] = []
        if buf != binary or doc['bufferViews'] != base['bufferViews'] or doc['nodes'] != base['nodes']:
            sys.exit(f'{path} is not the same model export; cannot merge.')
        anim['name'] = name
        remap = {}
        for sampler in anim['samplers']:
            for key in ('input', 'output'):
                index = sampler[key]
                if index not in remap:
                    base['accessors'].append(doc['accessors'][index])
                    remap[index] = len(base['accessors']) - 1
                sampler[key] = remap[index]
        base['animations'].append(anim)
    js = json.dumps(base, separators=(',', ':')).encode()
    js += b' ' * (-len(js) % 4)
    binary += b'\0' * (-len(binary) % 4)
    total = 12 + 8 + len(js) + 8 + len(binary)
    with open(out, 'wb') as fh:
        fh.write(struct.pack('<4sII', b'glTF', 2, total))
        fh.write(struct.pack('<I4s', len(js), b'JSON') + js)
        fh.write(struct.pack('<I4s', len(binary), b'BIN\0') + binary)


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2:])

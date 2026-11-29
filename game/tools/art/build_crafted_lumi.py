"""Author the illustrated Midnight-Reef guide Lumi (bioluminescent starlight anglerfish)
as one skinned, textured, Shelly-grade runtime GLB pair (crafted-lumi.glb & crafted-lumi-view.glb).

Matches crafted-shelly.glb's exact runtime contract:
  * Single skinned mesh, single PBR material with Base Color, Roughness/Metallic, and Emissive maps (1 draw call).
  * All 6 Shelly animation clips: Idle, Swim, Turn, Happy, Curious, Celebrate.
  * Required anchors & bones: Root, Body, Neck, Head, HatAnchor, MouthAnchor, EyeL, EyeR, FinL, FinR, Tail, TailTip, LureStem, LureBulb.
  * Blender space: faces look along -Y, +Z is up -> glTF (+Z forward, +Y up) on export.

Usage (Blender 4.3.2):
  blender -b --factory-startup --python tools/art/build_crafted_lumi.py -- --output assets/models
"""
import argparse, importlib.util, json, math, struct, sys, zlib
from pathlib import Path
import bpy
import numpy as np
from mathutils import Vector, Quaternion

_ce_spec = importlib.util.spec_from_file_location('conforming_eye', str(Path(__file__).with_name('conforming_eye.py')))
CE = importlib.util.module_from_spec(_ce_spec)
_ce_spec.loader.exec_module(CE)

T = math.tau
Z = Vector((0, 0, 1))

TILES = {
    'skin':   (0,   0,   512, 1024),
    'eye_l':  (512, 0,   256, 128),
    'eye_r':  (512, 128, 256, 128),
    'mantle': (512, 256, 512, 384),
    'fin':    (512, 640, 256, 384),
    'tail':   (768, 640, 256, 384),
    'gold':   (768, 0,   128, 128),
    'lure':   (896, 0,   128, 128),
    'dark':   (768, 128, 256, 128),
}


def _pad(w, h):
    return min(16, min(w, h) // 10)


def uv(tile, u, v):
    x, y, w, h = TILES[tile]
    p = _pad(w, h)
    return ((x + p + u * (w - 2 * p)) / 1024, (y + p + v * (h - 2 * p)) / 1024)


def mix(a, b, t):
    return np.asarray(a, float) + (np.asarray(b, float) - np.asarray(a, float)) * np.asarray(t, float)[..., None]


def paint_over(a, c, t):
    return a + (np.asarray(c, float) - a) * np.clip(t, 0, 1)[..., None]


def smooth(a, b, x):
    t = np.clip((np.asarray(x, float) - a) / (b - a), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def smooth_s(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3.0 - 2.0 * t)


def curve(points, t):
    q = max(0.0, min(len(points) - 1.000001, t))
    i = int(q)
    u = q - i
    a, b, c, d = (points[max(0, i - 1)], points[i], points[i + 1], points[min(i + 2, len(points) - 1)])
    return tuple(
        b0 + .5 * u * ((c0 - a0) + u * ((2 * a0 - 5 * b0 + 4 * c0 - d0) + u * (3 * b0 - 3 * c0 + d0 - a0)))
        for a0, b0, c0, d0 in zip(a, b, c, d)
    )


def png(path, a):
    def chunk(n, p):
        return struct.pack('>I', len(p)) + n + p + struct.pack('>I', zlib.crc32(n + p))
    h, w, _ = a.shape
    d = a.copy()
    d[:, 1:] -= a[:, :-1]
    path.write_bytes(
        b'\x89PNG\r\n\x1a\n'
        + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0))
        + chunk(b'IDAT', zlib.compress(b''.join(b'\1' + r.tobytes() for r in d[::-1]), 8))
        + chunk(b'IEND', b'')
    )


# ---------------------------------------------------------------------------
# Lumi's Organic Sculpted Anatomy (Blender space: -Y forward, +Z up)
# ---------------------------------------------------------------------------
def lumi_body_profile(v):
    """Smooth Pixar chibi deep-sea fish proportions with a plump C1 rounded dome snout (ZERO pinch!) and sealed tail."""
    vc = max(0.0, min(1.0, v))
    # True spherical nose-cap parameterization near v=0: y = -cos(theta), r = sin(theta) -> 100% plump round plush snout!
    if vc < 0.34:
        th = math.pi * 0.5 * (vc / 0.34)
        y = -0.78 + 0.50 * (1.0 - math.cos(th))
        front_cap = math.sin(th)
    else:
        y = -0.28 + 1.08 * ((vc - 0.34) / 0.66)
        front_cap = 1.0
    zc = 0.64 + 0.075 * math.sin(math.pi * min(1.0, vc * 1.15)) - 0.05 * smooth_s(0.65, 1.0, vc)

    tail_seal = math.sin(math.pi * 0.5 * max(0.0, (1.0 - vc) / 0.035)) if vc > 0.965 else 1.0
    back_taper = (1.0 - smooth_s(0.32, 0.94, vc)) * 0.85 + 0.15
    cheek_puff = 0.082 * math.exp(-((vc - 0.30) / 0.16) ** 2)
    rx = (0.55 * back_taper + cheek_puff) * front_cap * tail_seal

    rz_up = (0.48 * ((1.0 - smooth_s(0.30, 0.94, vc)) * 0.82 + 0.18) + 0.052 * math.exp(-((vc - 0.26) / 0.17) ** 2)) * front_cap * tail_seal
    rz_dn = (0.44 * ((1.0 - smooth_s(0.34, 0.94, vc)) * 0.84 + 0.16) + 0.048 * math.exp(-((vc - 0.34) / 0.18) ** 2)) * front_cap * tail_seal
    return y, zc, rx, rz_up, rz_dn


def lumi_body(u, v):
    """Parametric sculpted body surface (u=0 top +Z, u=0.25 right +X, u=0.50 belly -Z, u=0.75 left -X)."""
    # Exact polar closure at v=0 (snout center) & v=1 (tail center inside veil root)
    v_c = max(0.0002, min(0.9998, v))
    a = T * u
    sa, ca = math.sin(a), math.cos(a)
    y, zc, rx, rz_up, rz_dn = lumi_body_profile(v_c)

    up_w = 0.5 + 0.5 * ca
    rz = rz_dn + (rz_up - rz_dn) * (up_w * up_w * (3.0 - 2.0 * up_w))

    pole_fade = smooth_s(0.02, 0.12, v_c) * smooth_s(0.98, 0.90, v_c)
    sq = 1.0 + 0.045 * (sa * sa * ca * ca) * pole_fade

    side_abs = abs(sa)
    cheek_bump = 0.028 * math.exp(-((v_c - 0.23) / 0.10) ** 2 - ((ca + 0.22) / 0.38) ** 2) * smooth_s(0.20, 0.72, side_abs) * pole_fade
    brow_bump = 0.016 * math.exp(-((v_c - 0.17) / 0.08) ** 2 - ((ca - 0.55) / 0.28) ** 2) * smooth_s(0.15, 0.65, side_abs) * pole_fade
    muzzle_bump = 0.020 * math.exp(-((v_c - 0.08) / 0.065) ** 2 - ((ca + 0.25) / 0.42) ** 2) * (1.0 - smooth_s(0.35, 0.78, side_abs)) * pole_fade
    mouth_v = 0.115 + 0.025 * (sa * sa)
    mouth_groove = -0.012 * math.exp(-((v_c - mouth_v) / 0.019) ** 2) * smooth_s(-0.12, -0.56, ca) * (1.0 - smooth_s(0.38, 0.64, side_abs)) * pole_fade

    rad_add = cheek_bump + brow_bump + muzzle_bump + mouth_groove
    px = (rx * sq + rad_add * 0.85) * sa
    pz = zc + (rz * sq + rad_add * 0.75) * ca
    py = y - muzzle_bump * 0.55
    return Vector((px, py, pz))


def lumi_eye_axes(side):
    """Big expressive soulful Lumi eyes bisecting front & elevated board camera (matching Shelly's readability!)."""
    u_e = 0.144 if side > 0 else (1.0 - 0.144)
    v_e = 0.184
    c = lumi_body(u_e, v_e)
    normal = Vector((side * 0.36, -0.86, 0.35)).normalized()
    h = Z.cross(normal).normalized()
    zz = normal.cross(h).normalized()
    return c, h, zz, normal


def paint_skin_rgb(u, v):
    """Seamless 100% periodic watercolor marine skin: velvety twilight-cerulean crown -> luminous seafoam-aqua flanks -> warm moonlit-pearl belly!"""
    a = T * u
    dorsal = 0.5 + 0.5 * np.cos(a)
    u_dist = np.minimum(u, 1.0 - u)
    nose_fade = smooth(0.015, 0.12, v)

    m1 = 0.48 * np.sin(3 * a + 11 * v + 0.7 * np.sin(6 * v)) + 0.34 * np.cos(5 * a - 19 * v) + 0.18 * np.sin(9 * a + 31 * v)
    m2 = 0.50 * np.sin(7 * a - 23 * v) + 0.50 * np.cos(11 * a + 29 * v)
    mottle = (0.5 + 0.5 * m1) * nose_fade

    # Luminous velvety storybook palette (pairs harmoniously with Shelly!)
    crown_col = mix((64, 102, 198), (112, 162, 232), 0.38 + 0.36 * mottle + 0.16 * smooth(0.15, 0.75, v))
    flank_col = mix((84, 178, 228), (144, 228, 242), 0.42 + 0.34 * mottle + 0.14 * (0.5 + 0.5 * m2))
    rgb = mix(flank_col, crown_col, smooth(0.42, 0.86, dorsal))

    # Warm moonlit pearl-aqua face window around eyes & muzzle so expression pops crisply in Midnight Reef
    face_glow = smooth(0.32, 0.02, v) * smooth(0.86, 0.18, dorsal)
    rgb = paint_over(rgb, (176, 234, 246), face_glow * 0.54)

    # Creamy moonlit-ivory belly
    belly_mask = smooth(0.38, 0.12, dorsal) * smooth(0.92, 0.55, v)
    belly_col = mix((222, 242, 248), (250, 248, 236), 0.58 + 0.24 * (1.0 - v) + 0.08 * m1 * nose_fade)
    rgb = paint_over(rgb, belly_col, belly_mask * 0.92)

    # Delicate scattered bioluminescent starlight speckles on upper flanks (well clear of eyes)
    eye_dist = np.hypot((u_dist - 0.146) / 0.105, (v - 0.178) / 0.125)
    clear_eyes = smooth(0.78, 1.38, eye_dist)
    speck_mask = smooth(0.28, 0.48, v) * smooth(0.90, 0.65, v) * smooth(0.30, 0.66, dorsal) * clear_eyes
    sp_a = np.exp(-((((u * 11.0) % 1.0) - 0.5) / 0.13) ** 2 - ((((v * 15.0) % 1.0) - 0.5) / 0.13) ** 2)
    sp_gate = (0.5 + 0.5 * np.sin(u * 41.0 + v * 29.0)) ** 3.2
    rgb = paint_over(rgb, (196, 254, 252), sp_a * sp_gate * speck_mask * 0.62)

    # Warm rosy coral-peach cheek blushes right below & outboard of the big jewel eyes
    cheek = np.exp(-(((u_dist - 0.232) / 0.048) ** 2 + ((v - 0.228) / 0.066) ** 2))
    cheek_hi = np.exp(-(((u_dist - 0.232) / 0.026) ** 2 + ((v - 0.228) / 0.036) ** 2))
    rgb = paint_over(rgb, (248, 118, 152), cheek * 0.72)
    rgb = paint_over(rgb, (255, 166, 188), cheek_hi * 0.34)

    # Soft friendly arched twilight-indigo eyebrows cleanly above the eyes
    brow_v = 0.132 + 0.018 * ((u_dist - 0.118) / 0.045) ** 2
    brow = np.exp(-(((u_dist - 0.118) / 0.042) ** 2 + ((v - brow_v) / 0.013) ** 2))
    rgb = paint_over(rgb, (44, 68, 142), brow * 0.48)

    # Subtle dorsal mantle seating AO
    mantle_ao = smooth(0.22, 0.36, v) * smooth(0.86, 0.68, v) * smooth(0.70, 0.94, dorsal)
    rgb = paint_over(rgb, (48, 66, 144), mantle_ao * 0.30)

    return np.clip(rgb, 0, 255)


def paint_tile(name, u, v):
    a = T * u
    zero = np.zeros_like(u)
    rough = np.full_like(u, 0.86)
    metal = zero
    emis = np.zeros(u.shape + (3,), float)

    if name in ('eye_l', 'eye_r'):
        rgb, rough = CE.paint_eye('lumi', u, v, side=(-1 if name == 'eye_l' else 1))
        ey = v * np.sin(T * u)
        iris_glow = smooth(0.05, -0.48, ey) * smooth(0.28, 0.56, v) * smooth(0.76, 0.62, v)
        emis = paint_over(emis, (38, 134, 156), iris_glow * 0.42)
    elif name == 'skin':
        rgb = paint_skin_rgb(u, v)
        dorsal = 0.5 + 0.5 * np.cos(a)
        u_dist = np.minimum(u, 1.0 - u)
        eye_dist = np.hypot((u_dist - 0.146) / 0.105, (v - 0.178) / 0.125)
        speck_mask = smooth(0.30, 0.48, v) * smooth(0.88, 0.65, v) * smooth(0.32, 0.68, dorsal) * smooth(0.88, 1.45, eye_dist)
        sp_a = np.exp(-((((u * 11.0) % 1.0) - 0.5) / 0.11) ** 2 - ((((v * 15.0) % 1.0) - 0.5) / 0.11) ** 2)
        sp_gate = (0.5 + 0.5 * np.sin(u * 41.0 + v * 29.0)) ** 3.2
        emis = paint_over(emis, (92, 224, 236), sp_a * sp_gate * speck_mask * 0.38)
        rough = np.full_like(u, 0.86)
    elif name == 'mantle':
        # Shelly-grade painterly watercolor lavender-periwinkle iridescent dorsal shell-mantle (NO white donut!)
        r = v
        ang = T * u
        x_p, z_p = r * np.sin(ang), r * np.cos(ang)
        g = 0.45 * np.sin(4.2 * x_p + 4.8 * z_p) + 0.35 * np.cos(7.5 * z_p - 6.1 * x_p) + 0.20 * np.sin(13 * x_p + 11 * z_p)
        bloom = 0.5 + 0.5 * np.sin(9 * x_p + 7 * z_p + g)
        # Rich Shelly-harmonized lavender-amethyst -> sunlit pearl-violet -> soft seafoam-aqua iridescent rim
        base = mix((84, 78, 178), (168, 142, 228), 0.38 + 0.36 * g + 0.22 * bloom)
        base = mix(base, (212, 178, 224), 0.36 * smooth(0.20, 0.82, bloom))
        aqua_sheen = smooth(0.50, 0.96, r) * (0.48 + 0.42 * np.cos(3 * ang + 1.0))
        base = mix(base, (124, 222, 234), aqua_sheen * 0.52)
        # Organic scalloped carapace-like radiating grooves & warm cream-lavender ridge highlights
        rib_seam = np.abs(np.sin(5 * ang + 0.25 * np.sin(2 * ang)))
        groove = np.exp(-((rib_seam / 0.12) ** 2)) * smooth(0.24, 0.48, r)
        base = mix(base, (62, 54, 134), groove * 0.52)
        hi_rib = np.exp(-(((rib_seam - 0.18) / 0.08) ** 2)) * smooth(0.28, 0.56, r)
        base = mix(base, (226, 214, 248), hi_rib * 0.38)
        # Subtle delicate constellation pearl dots (small & refined — ZERO big glowing white bullseye!)
        dots = (
            np.exp(-((((u * 5.0 + 0.5) % 1.0) - 0.5) / 0.055) ** 2 - ((r - 0.58) / 0.042) ** 2)
            + 0.8 * np.exp(-((((u * 5.0) % 1.0) - 0.5) / 0.045) ** 2 - ((r - 0.34) / 0.036) ** 2)
        )
        base = paint_over(base, (244, 246, 255), dots * 0.72)
        rim = smooth(0.84, 0.97, r)
        base = mix(base, (206, 236, 248), rim * 0.62)
        emis = paint_over(emis, (108, 206, 236), dots * 0.34 + rim * 0.14)
        rgb = base
        rough = 0.64 - 0.14 * rim
    elif name in ('fin', 'tail'):
        ray_n = 11.0 if name == 'tail' else 8.0
        ray = 0.5 + 0.5 * np.cos(T * u * ray_n)
        ray_line = (ray ** 5) * smooth(0.08, 0.28, v) * (1.0 - 0.22 * smooth(0.82, 1.0, v))
        c_base = (74, 112, 212) if name == 'fin' else (88, 96, 206)
        c_mid = (120, 202, 244) if name == 'fin' else (142, 178, 246)
        c_tip = (196, 252, 250)
        rgb = mix(c_base, c_mid, smooth(0.05, 0.65, v))
        rgb = mix(rgb, c_tip, smooth(0.58, 0.98, v))
        rgb = paint_over(rgb, (238, 255, 255), ray_line * 0.44)
        edge_glow = smooth(0.72, 0.98, v)
        emis = paint_over(emis, (88, 218, 238), edge_glow * 0.38 + ray_line * 0.15)
        rough = 0.58 - 0.14 * edge_glow
    elif name == 'gold':
        shimmer = 0.5 + 0.5 * np.sin(3 * a + 5 * v)
        rgb = mix((204, 146, 42), (255, 224, 118), 0.48 + 0.32 * v + 0.16 * shimmer)
        rough = np.full_like(u, 0.28)
        metal = np.full_like(u, 0.58)
        emis = paint_over(emis, (58, 42, 14), 0.20)
    elif name == 'lure':
        # Warm honey-gold starlight lantern core (rich golden gradient — never blown-out flat white!)
        core = np.sin(math.pi * v)
        flute = 0.5 + 0.5 * np.cos(5.0 * a)
        rgb = mix((242, 172, 58), (255, 242, 186), 0.28 + 0.58 * core + 0.12 * flute)
        rough = np.full_like(u, 0.26)
        emis = mix((186, 122, 34), (255, 224, 134), 0.25 + 0.65 * core + 0.10 * flute)
    else:  # dark (warm friendly smile)
        rgb = mix((52, 38, 86), (98, 70, 128), 0.25 + 0.40 * v)
        rough = np.full_like(u, 0.72)

    return np.clip(rgb, 0, 255), np.clip(rough, 0.04, 1.0), np.clip(metal, 0.0, 1.0), np.clip(emis, 0, 255)


def build_atlas(out, size):
    CE.SKIN_MAPS.pop('lumi', None)
    CE.calibrate_skin('lumi', lumi_eye_axes, 0.205, lumi_body, lambda us, vs: paint_skin_rgb(us, vs), g=32)

    color = np.full((size, size, 3), 120, np.uint8)
    sur = np.zeros_like(color)
    emi = np.zeros_like(color)
    f = size / 1024.0
    for name, tile in TILES.items():
        x, y, w, h = (int(round(n * f)) for n in tile)
        p = _pad(tile[2], tile[3]) * f
        u, v = np.meshgrid((np.arange(w) + 0.5 - p) / (w - 2 * p), (np.arange(h) + 0.5 - p) / (h - 2 * p))
        u, v = np.clip(u, 0.0, 1.0), np.clip(v, 0.0, 1.0)
        rgb, r, m, e = paint_tile(name, u, v)
        color[y:y + h, x:x + w] = np.uint8(np.clip(rgb, 0, 255))
        sur[y:y + h, x:x + w, 0] = 255
        sur[y:y + h, x:x + w, 1] = np.uint8(np.clip(r * 255, 0, 255))
        sur[y:y + h, x:x + w, 2] = np.uint8(np.clip(m * 255, 0, 255))
        emi[y:y + h, x:x + w] = np.uint8(np.clip(e, 0, 255))

    raw_c = out / f'lumi-color-{size}.png'
    jpg_c = out / f'lumi-color-{size}.jpg'
    surf_p = out / f'lumi-surface-{size // 4}.png'
    emis_p = out / f'lumi-emissive-{size // 4}.png'

    png(raw_c, color)
    im = bpy.data.images.load(str(raw_c))
    _ = im.size[:]
    im.file_format = 'JPEG'
    im.save(filepath=str(jpg_c), quality=90)
    bpy.data.images.remove(im)
    raw_c.unlink(missing_ok=True)

    s_ds = np.uint8(sur.reshape(size // 4, 4, size // 4, 4, 3).mean(axis=(1, 3)))
    e_ds = np.uint8(emi.reshape(size // 4, 4, size // 4, 4, 3).mean(axis=(1, 3)))
    png(surf_p, s_ds)
    png(emis_p, e_ds)

    mat = bpy.data.materials.new('Lumi | bioluminescent velvet skin, starlight mantle and lantern')
    mat.use_nodes = True
    ns = mat.node_tree.nodes
    lk = mat.node_tree.links
    bs = ns.get('Principled BSDF')
    bs.inputs['Specular IOR Level'].default_value = 0.20
    if 'Coat Weight' in bs.inputs:
        bs.inputs['Coat Weight'].default_value = 0.0

    t_col = ns.new('ShaderNodeTexImage')
    t_col.image = bpy.data.images.load(str(jpg_c))
    t_col.image.pack()
    lk.new(t_col.outputs['Color'], bs.inputs['Base Color'])

    t_sur = ns.new('ShaderNodeTexImage')
    t_sur.image = bpy.data.images.load(str(surf_p))
    t_sur.image.colorspace_settings.name = 'Non-Color'
    t_sur.image.pack()
    sep = ns.new('ShaderNodeSeparateColor')
    lk.new(t_sur.outputs['Color'], sep.inputs[0])
    lk.new(sep.outputs['Green'], bs.inputs['Roughness'])
    lk.new(sep.outputs['Blue'], bs.inputs['Metallic'])

    t_emi = ns.new('ShaderNodeTexImage')
    t_emi.image = bpy.data.images.load(str(emis_p))
    t_emi.image.pack()
    lk.new(t_emi.outputs['Color'], bs.inputs['Emission Color'])
    bs.inputs['Emission Strength'].default_value = 0.92

    return mat


class MeshBuilder:
    def __init__(self):
        self.v = []
        self.f = []
        self.uv = []
        self.w = []

    def grid(self, fn, n, m, tile, bone, wrap=False, reverse=False, uvfn=None, wrap_v=False):
        off = len(self.v)
        cols = n if wrap else n + 1
        rows = m if wrap_v else m + 1
        for j in range(rows):
            for i in range(cols):
                u, v = i / n, j / m
                p = Vector(fn(u, v))
                self.v.append(p)
                self.w.append(bone(p, u, v) if callable(bone) else {bone: 1.0})
        for j in range(m):
            jn = (j + 1) % rows if wrap_v else j + 1
            for i in range(n):
                inn = (i + 1) % cols if wrap else i + 1
                ids = (off + j * cols + i, off + j * cols + inn, off + jn * cols + inn, off + jn * cols + i)
                ts = ((i / n, j / m), ((i + 1) / n, j / m), ((i + 1) / n, (j + 1) / m), (i / n, (j + 1) / m))
                us = [uv(tile, *(uvfn(*t) if uvfn else t)) for t in ts]
                self.f.append(ids[::-1] if reverse else ids)
                self.uv.extend(us[::-1] if reverse else us)

    def ellipsoid(self, c, scale, tile, bone, n=18, m=10, uvfn=None):
        c = Vector(c)
        self.grid(
            lambda u, v: c + Vector((
                scale[0] * math.sin(math.pi * (0.0005 + 0.999 * v)) * math.sin(T * u),
                -scale[1] * math.sin(math.pi * (0.0005 + 0.999 * v)) * math.cos(T * u),
                scale[2] * math.cos(math.pi * (0.0005 + 0.999 * v)),
            )),
            n, m, tile, bone, True, True, uvfn=uvfn
        )

    def tube(self, fn, rad, n, m, tile, bone, flat=1.0, uvfn=None, ref=None):
        ref_v = Vector(ref).normalized() if ref is not None else Z
        def point(u, v):
            p = Vector(fn(v))
            t = (Vector(fn(min(1.0, v + 0.002))) - Vector(fn(max(0.0, v - 0.002)))).normalized()
            a = t.cross(ref_v)
            if a.length < 0.05:
                a = t.cross(Vector((0, 1, 0)))
                if a.length < 0.05:
                    a = t.cross(Vector((1, 0, 0)))
            a.normalize()
            b = t.cross(a).normalized()
            r = rad(v) if callable(rad) else rad
            return p + r * (a * math.cos(T * u) + b * math.sin(T * u) * flat)
        self.grid(point, n, m, tile, bone, True, uvfn=uvfn)

    def build_object(self, mat, rig, name):
        me = bpy.data.meshes.new(name + ' mesh')
        me.from_pydata(self.v, [], self.f)
        me.update()
        me.uv_layers.new(name='Atlas').data.foreach_set('uv', np.ravel(self.uv))
        me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
        me.materials.append(mat)
        ob = bpy.data.objects.new(name, me)
        bpy.context.collection.objects.link(ob)
        ob.parent = rig
        groups = {b.name: ob.vertex_groups.new(name=b.name) for b in rig.data.bones}
        for i, ws in enumerate(self.w):
            for bname, w in ws.items():
                if w > 0.0001 and bname in groups:
                    groups[bname].add([i], w, 'REPLACE')
        mod = ob.modifiers.new('LumiArmature', 'ARMATURE')
        mod.object = rig
        return ob


def make_rig():
    data = bpy.data.armatures.new('LumiRig')
    rig = bpy.data.objects.new('LumiRig', data)
    bpy.context.collection.objects.link(rig)
    bpy.context.view_layer.objects.active = rig
    rig.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')

    def bone(name, a, b_, parent='Body'):
        q = data.edit_bones.new(name)
        q.head = Vector(a)
        q.tail = Vector(b_)
        if parent:
            q.parent = data.edit_bones[parent]

    bone('Root', (0, 0, 0), (0, 0, 0.22), None)
    bone('Body', (0, 0.05, 0.66), (0, -0.18, 0.68), 'Root')
    bone('Neck', (0, -0.18, 0.68), (0, -0.34, 0.72), 'Body')
    bone('Head', (0, -0.34, 0.72), (0, -0.74, 0.72), 'Neck')
    bone('HatAnchor', (0, -0.02, 1.18), (0, -0.02, 1.34), 'Head')
    bone('MouthAnchor', (0, -0.78, 0.52), (0, -0.92, 0.52), 'Head')

    for side, suf in ((-1, 'L'), (1, 'R')):
        ec, _h, _z, en = lumi_eye_axes(side)
        bone('Eye' + suf, ec, ec + en * 0.14, 'Head')
        bone('Fin' + suf, (side * 0.44, 0.00, 0.53), (side * 0.96, 0.18, 0.45), 'Body')

    bone('Tail', (0, 0.56, 0.64), (0, 0.96, 0.66), 'Body')
    bone('TailTip', (0, 0.96, 0.66), (0, 1.48, 0.68), 'Tail')
    bone('LureStem', (0, -0.24, 1.13), (0, -0.58, 1.56), 'Head')
    bone('LureBulb', (0, -0.58, 1.56), (0, -0.82, 1.36), 'LureStem')

    bpy.ops.object.mode_set(mode='OBJECT')
    return rig


def make_mesh(lod, mat, rig):
    b = MeshBuilder()
    q = lambda lo, hi: lo if lod == 'board' else hi

    # 1. Main sculpted organic marine body (100% sealed snout & tail peduncle!)
    def body_weights(p, u, v):
        w_head = smooth_s(0.46, 0.16, v)
        w_tail = smooth_s(0.58, 0.92, v)
        w_body = max(0.0, 1.0 - w_head - w_tail)
        tot = w_head + w_body + w_tail or 1.0
        return {'Head': w_head / tot, 'Body': w_body / tot, 'Tail': w_tail / tot}

    nu_b, nv_b = q(40, 64), q(32, 52)
    b.grid(lumi_body, nu_b, nv_b, 'skin', body_weights, wrap=True, reverse=True)

    # 2. Big Soulful Living Pixar Conforming Jewel Eyes (seamless skin skirt + glossy cornea!)
    for side, suf in ((-1, 'L'), (1, 'R')):
        def eye_w(p, u, v, suf=suf):
            k = smooth_s(0.66, 0.86, v)
            return {'Eye' + suf: 1.0 - k, 'Head': k}
        CE.conforming_eye(
            b, side, q(24, 38), q(12, 18), lumi_eye_axes, 0.205, lumi_body,
            bone=eye_w, depth=0.22, res=(nu_b, nv_b), swell=0.048,
            tile=('eye_l' if side < 0 else 'eye_r'), lid_scale=0.86, char='lumi'
        )

    # 3. Warm Joyful Upturned Pixar Smile (:)) seated visibly on the front-lower face right beneath her eyes!
    def smile_pt(t):
        s = 2.0 * t - 1.0  # -1..1
        # Center sits gently lower (v=0.095 on lower chin curve), corners lift joyfully UP & outward toward rosy cheeks!
        u_sm = (0.5 - 0.155 * s) % 1.0
        v_sm = 0.095 + 0.015 * (s * s)
        p = lumi_body(u_sm, v_sm)
        # Ensure genuine upturned smile arc in Z (+0.048 upward lift at corners!) projected snugly onto snout
        p = Vector((p.x, p.y - 0.012 * (1.0 - s * s), p.z + 0.048 * (s * s)))
        n_approx = Vector((p.x * 0.80, p.y - 0.05, (p.z - 0.64) * 0.70)).normalized()
        return p + n_approx * 0.008

    def smile_r(t):
        base = 0.0155 * (0.74 + 0.30 * math.sin(math.pi * t))
        if t < 0.16:
            return base * math.sqrt(max(0.0, 1.0 - ((0.16 - t) / 0.16) ** 2))
        if t > 0.84:
            return base * math.sqrt(max(0.0, 1.0 - ((t - 0.84) / 0.16) ** 2))
        return base

    b.tube(smile_pt, smile_r, q(6, 8), q(16, 22), 'dark', 'Head')

    # 4. Shelly-Grade Sculpted Iridescent Starlight Shell-Mantle (strictly rides cleanly OVER the curved dorsal skin!)
    def mantle_pt(u, v):
        ang = T * u
        r = math.sin(v * math.pi * 0.5)
        scallop = 1.0 - 0.032 * math.cos(10.0 * ang) * smooth_s(0.68, 1.0, r)
        # Parameterize directly over the dorsal body (u_body, v_body) so it NEVER sinks under the skin!
        # v_body spans 0.36 (just behind head crown) .. 0.80 (before tailstock)
        # u_body spans +/- 0.215 around dorsal ridge (u=0)
        u_b = (0.215 * r * math.sin(ang) * scallop * (1.0 - 0.15 * r * math.cos(ang))) % 1.0
        v_b = 0.57 + 0.22 * r * math.cos(ang) * scallop
        base_p = lumi_body(u_b, v_b)
        # True outward dorsal-radial offset: raised plump carapace dome in center, smoothly beveled at rim!
        dome = max(0.0, 1.0 - (r * 0.92) ** 2) ** 0.68
        out_n = Vector((base_p.x * 0.72, 0.0, max(0.22, base_p.z - 0.56))).normalized()
        lift = 0.022 + 0.072 * dome
        return base_p + out_n * lift

    def mantle_w(p, u, v):
        t_back = smooth_s(0.42, 0.74, (p.y + 0.25) / 0.85)
        return {'Body': 1.0 - 0.22 * t_back, 'Tail': 0.22 * t_back}

    b.grid(mantle_pt, q(36, 60), q(14, 22), 'mantle', mantle_w, wrap=True, reverse=True)

    # Smooth tucked underside bevel closing the mantle edge cleanly onto the dorsal skin
    def mantle_rim(u, v):
        top = mantle_pt(u, 1.0)
        ang = T * u
        scallop = 1.0 - 0.032 * math.cos(10.0 * ang)
        u_b = (0.215 * math.sin(ang) * scallop * (1.0 - 0.15 * math.cos(ang))) % 1.0
        v_b = 0.57 + 0.22 * math.cos(ang) * scallop
        skin_p = lumi_body(u_b, v_b)
        return top.lerp(skin_p - Vector((0, 0, 0.012)), v)

    b.grid(mantle_rim, q(36, 60), 3, 'mantle', 'Body', wrap=True, reverse=True, uvfn=lambda u, v: (u, 0.90 + 0.09 * v))

    # 5. Swept Ribbon-Ray Pectoral Fins (100% SEALED closed tips!) + Flowing Dorsal Fin Crest
    def add_foil_fin(side, base_pos, length, width, sweep_y, droop_z, thick, bone_name, tile='fin'):
        def fin_pt(u, v):
            a = T * u
            s = v
            tip_cap = math.sin(math.pi * 0.5 * max(0.0, (1.0 - s) / 0.14)) ** 0.65 if s > 0.86 else 1.0
            env = (max(0.0, math.sin(math.pi * (0.04 + 0.92 * s))) ** 0.55) * tip_cap
            w_s = (width * env * (1.10 - 0.20 * s) + 0.055 * ((1.0 - s) ** 2.6)) * tip_cap
            th_s = (thick * env + 0.032 * ((1.0 - s) ** 2.6)) * tip_cap
            cx = base_pos[0] + side * (length * s)
            cy = base_pos[1] + sweep_y * (s ** 1.25)
            cz = base_pos[2] + droop_z * s + 0.060 * math.sin(math.pi * s)
            ca, sa = math.cos(a), math.sin(a)
            wave = 0.018 * math.sin(a * 2.0 + s * 4.2) * smooth_s(0.30, 0.95, s) * tip_cap
            return Vector((cx, cy + w_s * ca, cz + th_s * sa + wave))

        def fin_w(p, u, v):
            k = smooth_s(0.0, 0.24, v)
            return {bone_name: 0.15 + 0.85 * k, 'Body': 0.85 * (1.0 - k)}

        b.grid(fin_pt, q(16, 26), q(14, 22), tile, fin_w, wrap=True, reverse=(side < 0))

    for side, suf in ((-1, 'L'), (1, 'R')):
        add_foil_fin(side, (side * 0.42, -0.02, 0.50), length=0.66, width=0.25, sweep_y=0.28, droop_z=-0.10, thick=0.050, bone_name='Fin' + suf)

    # Graceful swept translucent-look dorsal ribbon fin rising smoothly along spine behind mantle
    def dorsal_fin_pt(u, v):
        a = T * u
        s = v  # 0 base on spine -> 1 swept crest tip
        tip_cap = math.sin(math.pi * 0.5 * max(0.0, (1.0 - s) / 0.16)) ** 0.65 if s > 0.84 else 1.0
        env = (max(0.0, math.sin(math.pi * (0.04 + 0.92 * s))) ** 0.55) * tip_cap
        w_s = (0.16 * env * (1.05 - 0.15 * s) + 0.045 * ((1.0 - s) ** 2.4)) * tip_cap
        th_s = (0.032 * env + 0.022 * ((1.0 - s) ** 2.4)) * tip_cap
        cy = 0.44 + 0.30 * (s ** 1.2)
        cz = 0.82 + 0.26 * s
        ca, sa = math.cos(a), math.sin(a)
        return Vector((th_s * sa, cy + w_s * ca, cz + 0.03 * ca * tip_cap))

    b.grid(dorsal_fin_pt, q(14, 22), q(10, 16), 'fin', lambda p, u, v: {'Body': 0.55, 'Tail': 0.45}, wrap=True, reverse=False)

    # 6. Flowing Twin-Lobe Lyretail / Swallowtail Veil Fin (100% SEALED closed tips!)
    for lobe in (-1, 1):
        def tail_lobe_pt(u, v, lobe=lobe):
            a = T * u
            s = v
            tip_cap = math.sin(math.pi * 0.5 * max(0.0, (1.0 - s) / 0.16)) ** 0.65 if s > 0.84 else 1.0
            env = (max(0.0, math.sin(math.pi * (0.04 + 0.92 * s))) ** 0.52) * tip_cap
            w_s = (0.205 * env * (0.85 + 0.42 * s) + 0.04 * ((1.0 - s) ** 2.2)) * tip_cap
            th_s = (0.042 * env + 0.028 * ((1.0 - s) ** 2.2)) * tip_cap
            cy = 0.72 + 0.76 * s
            cz = 0.63 + lobe * (0.07 * s + 0.34 * (s ** 1.35))
            cx = 0.024 * math.sin(s * math.pi * 1.1) * lobe * tip_cap
            ca, sa = math.cos(a), math.sin(a)
            return Vector((cx + th_s * sa, cy + 0.03 * ca * tip_cap, cz + w_s * ca))

        def tail_w(p, u, v):
            k = smooth_s(0.18, 0.68, v)
            return {'Tail': 1.0 - k, 'TailTip': k}

        b.grid(tail_lobe_pt, q(16, 26), q(16, 24), 'tail', tail_w, wrap=True, reverse=(lobe < 0))

    # 7. Graceful Arched Bioluminescent Star-Lantern Lure (held slightly higher above brow so face is 100% clear!)
    stem_pts = [
        (0.0, -0.24, 1.09),
        (0.0, -0.34, 1.44),
        (0.0, -0.58, 1.66),
        (0.0, -0.82, 1.56),
        (0.0, -0.86, 1.40),
    ]
    def stem_w(p, u, v):
        k1 = smooth_s(0.02, 0.30, v)
        k2 = smooth_s(0.55, 0.92, v)
        w_head = 1.0 - k1
        w_bulb = k2
        w_stem = max(0.0, 1.0 - w_head - w_bulb)
        tot = w_head + w_stem + w_bulb or 1.0
        return {'Head': w_head / tot, 'LureStem': w_stem / tot, 'LureBulb': w_bulb / tot}

    b.tube(
        lambda t: Vector(curve(stem_pts, t * 4.0)),
        lambda t: 0.034 * (1.0 - 0.56 * t) + 0.011,
        q(8, 12), q(16, 24), 'fin', stem_w, ref=(1, 0, 0)
    )
    b.ellipsoid((0.0, -0.24, 1.11), (0.086, 0.086, 0.042), 'gold', 'Head', n=q(12, 18), m=q(6, 10))
    b.ellipsoid((0.0, -0.86, 1.40), (0.068, 0.068, 0.036), 'gold', 'LureBulb', n=q(12, 18), m=q(6, 10))

    # Warm sculpted golden-star teardrop lantern bulb (sealed cleanly at poles!)
    def bulb_pt(u, v):
        a = T * u
        ph = math.pi * (0.0005 + 0.999 * v)
        s_ph, c_ph = math.sin(ph), math.cos(ph)
        star = 1.0 + 0.095 * math.cos(5.0 * a) * (s_ph ** 1.4)
        teardrop = 0.88 + 0.24 * smooth_s(0.15, 0.72, v)
        rx = 0.118 * s_ph * star * teardrop
        rz = 0.148 * c_ph
        return Vector((rx * math.sin(a), -0.86 - rx * math.cos(a), 1.26 + rz))

    b.grid(bulb_pt, q(18, 28), q(12, 18), 'lure', 'LureBulb', wrap=True, reverse=True)

    # Gold filigree equator band + dainty bottom finial jewel on the star-lantern
    b.tube(
        lambda t: Vector((0.128 * math.sin(T * t), -0.86 - 0.128 * math.cos(T * t), 1.26 + 0.016 * math.cos(5.0 * T * t))),
        0.012, q(6, 8), q(20, 30), 'gold', 'LureBulb', ref=Z
    )
    b.ellipsoid((0.0, -0.86, 1.115), (0.032, 0.032, 0.036), 'gold', 'LureBulb', n=q(10, 14), m=q(6, 8))

    return b.build_object(mat, rig, 'Lumi | crafted starlight anglerfish')


def animate(rig):
    clips = {
        'Idle': [
            (1,  0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
            (16, 0.042, -2.5,  2.4,  4.5, -2.0,  2.5,  14.0,  8.0,  11.0,  -6.0, -6.0, -4.0,  0.022),
            (32, 0.000,  0.5,  0.0,  0.0,  1.0,  0.0,  -4.0, -3.0,   0.0,  12.0,  4.0,  2.0,  0.000),
            (48,-0.036,  2.5, -2.4, -4.5,  2.0, -2.5, -12.0, -8.0, -11.0,   6.0,  6.0,  4.0, -0.018),
            (64, 0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
        ],
        'Swim': [
            (1,  0.000,  6.0,  0.0,  0.0, -4.0,  0.0,   0.0,  0.0,   0.0,   0.0, -10.0, 0.0,  0.000),
            (8,  0.038,  8.5,  5.5, -5.0, -5.0, -3.0,  28.0, 22.0,  24.0, -18.0, -14.0,-8.0,  0.030),
            (16, 0.000,  5.5,  0.0,  0.0, -3.5,  0.0,  -6.0,-10.0,   0.0,  24.0,  -8.0, 4.0, -0.018),
            (24, 0.038,  8.5, -5.5,  5.0, -5.0,  3.0, -28.0,-22.0, -24.0,  18.0, -14.0, 8.0,  0.030),
            (32, 0.000,  6.0,  0.0,  0.0, -4.0,  0.0,   0.0,  0.0,   0.0,   0.0, -10.0, 0.0,  0.000),
        ],
        'Turn': [
            (1,  0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
            (10, 0.030, -3.0, 12.0, 14.0, -3.0,  6.0,  22.0, 18.0, -22.0, -16.0, -8.0, 12.0,  0.015),
            (22, 0.018, -1.5,  6.0,  8.0, -1.5,  3.0,  10.0,  8.0, -10.0,  -6.0, -4.0,  6.0,  0.008),
            (32, 0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
        ],
        'Happy': [
            (1,  0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
            (7, -0.045,  5.0, -3.0, -4.0,  4.0, -4.0, -14.0,-10.0, -14.0,  -8.0,  8.0, -5.0, -0.055),
            (15, 0.115, -9.0,  6.5,  8.0, -8.0,  8.0,  34.0, 16.0,  24.0,  16.0,-16.0, 10.0,  0.065),
            (23, 0.060, -4.0, -6.5, -8.0, -5.0, -8.0,  28.0,-12.0, -22.0, -16.0, -8.0,-10.0,  0.035),
            (32, 0.085, -7.0,  4.0,  5.0, -6.0,  5.0,  30.0, 12.0,  18.0,  12.0,-12.0,  7.0,  0.045),
            (44, 0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
        ],
        'Curious': [
            (1,  0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
            (12, 0.035, -4.0,  4.5, 11.0, -6.0, 13.5,  16.0,  6.0,  12.0,   8.0, 14.0,  9.0,  0.018),
            (28, 0.042, -3.5,  3.5,  9.0, -5.0, 12.0,  12.0,  4.0,   9.0,   6.0, 16.0,  7.0,  0.014),
            (42, 0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
        ],
        'Celebrate': [
            (1,  0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
            (6, -0.055,  7.0,  0.0,  0.0,  5.0,  0.0, -18.0,-14.0,  -8.0,  -6.0, 10.0,  0.0, -0.070),
            (14, 0.160,-12.0, 11.0, 10.0,-10.0,  9.0,  42.0, 20.0,  28.0,  20.0,-18.0, 14.0,  0.085),
            (22, 0.120, -8.0,-11.0,-10.0, -8.0, -9.0,  36.0,-18.0, -28.0, -20.0,-14.0,-14.0,  0.055),
            (30, 0.145,-10.0,  9.0,  8.0, -9.0,  7.0,  40.0, 18.0,  24.0,  18.0,-16.0, 11.0,  0.070),
            (38, 0.045, -3.0, -4.0, -4.0, -3.0, -4.0,  16.0, -8.0, -12.0,  -8.0, -6.0, -5.0,  0.020),
            (48, 0.000,  0.0,  0.0,  0.0,  0.0,  0.0,   0.0,  0.0,   0.0,   0.0,  0.0,  0.0,  0.000),
        ],
    }

    rig.animation_data_create()
    bpy.context.scene.render.fps = 30
    for clip_name, keys in clips.items():
        action = bpy.data.actions.new(clip_name)
        rig.animation_data.action = action
        for row in keys:
            frame, zbob, bpitch, broll, hyaw, hpitch, hroll, fflap, fsweep, tsway, ttip, lpitch, lsway, sq = row
            for pb in rig.pose.bones:
                pb.rotation_mode = 'QUATERNION'
                pb.location = (0, 0, 0)
                pb.scale = (1, 1, 1)
                ax = rig.data.bones[pb.name].matrix_local.to_quaternion().inverted()
                q = Quaternion()

                if pb.name == 'Body':
                    pb.location = ax @ Vector((0, 0, zbob))
                    pb.keyframe_insert(data_path='location', frame=frame, group=pb.name)
                    sy = 1.0 + sq
                    sxz = 1.0 / math.sqrt(max(0.75, sy))
                    pb.scale = (sxz, sy, sxz)
                    pb.keyframe_insert(data_path='scale', frame=frame, group=pb.name)
                    q = Quaternion(ax @ Vector((0, 1, 0)), math.radians(broll)) @ Quaternion(ax @ Vector((1, 0, 0)), math.radians(bpitch))
                elif pb.name == 'Neck':
                    q = Quaternion(ax @ Z, math.radians(hyaw * 0.35)) @ Quaternion(ax @ Vector((1, 0, 0)), math.radians(hpitch * 0.35))
                elif pb.name == 'Head':
                    q = (
                        Quaternion(ax @ Z, math.radians(hyaw * 0.65))
                        @ Quaternion(ax @ Vector((1, 0, 0)), math.radians(hpitch * 0.65))
                        @ Quaternion(ax @ Vector((0, 1, 0)), math.radians(hroll))
                    )
                elif pb.name in ('FinL', 'FinR'):
                    s = -1.0 if pb.name == 'FinL' else 1.0
                    sym = 1.0 if clip_name in ('Happy', 'Celebrate', 'Idle') else s
                    q = (
                        Quaternion(ax @ Vector((0, 1, 0)), math.radians(fflap * s * sym))
                        @ Quaternion(ax @ Z, math.radians(fsweep * s))
                    )
                elif pb.name == 'Tail':
                    q = Quaternion(ax @ Z, math.radians(tsway))
                elif pb.name == 'TailTip':
                    q = Quaternion(ax @ Z, math.radians(ttip))
                elif pb.name == 'LureStem':
                    q = Quaternion(ax @ Vector((1, 0, 0)), math.radians(lpitch * 0.65)) @ Quaternion(ax @ Vector((0, 1, 0)), math.radians(lsway * 0.65))
                elif pb.name == 'LureBulb':
                    q = Quaternion(ax @ Vector((1, 0, 0)), math.radians(lpitch * 0.85)) @ Quaternion(ax @ Vector((0, 1, 0)), math.radians(lsway * 0.85))

                pb.rotation_quaternion = q
                pb.keyframe_insert(data_path='rotation_quaternion', frame=frame, group=pb.name)

        for fc in action.fcurves:
            for kp in fc.keyframe_points:
                kp.handle_left_type = kp.handle_right_type = 'AUTO_CLAMPED'
        action.use_fake_user = True
        rig.animation_data.action = None
        tr = rig.animation_data.nla_tracks.new()
        tr.name = clip_name
        tr.strips.new(clip_name, 1, action)
        tr.mute = True

    rig.animation_data.action = bpy.data.actions['Idle']
    bpy.context.scene.frame_set(1)


def glb_stats(path):
    raw = path.read_bytes()
    jl = struct.unpack_from('<I', raw, 12)[0]
    d = json.loads(raw[20:20 + jl])
    tris = sum(d['accessors'][p['indices']]['count'] // 3 for m in d['meshes'] for p in m['primitives'])
    clips = [a['name'] for a in d.get('animations', [])]
    return {
        'file': path.name,
        'bytes': len(raw),
        'triangles': tris,
        'meshCount': len(d['meshes']),
        'draws': sum(len(m['primitives']) for m in d['meshes']),
        'materials': len(d['materials']),
        'bones': len(d['skins'][0]['joints']),
        'images': len(d.get('images', [])),
        'clips': clips,
    }


def build(lod, output, workdir):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    size = 1024 if lod == 'board' else 2048
    mat = build_atlas(workdir, size)
    rig = make_rig()
    mesh = make_mesh(lod, mat, rig)
    animate(rig)

    bpy.ops.object.select_all(action='DESELECT')
    rig.select_set(True)
    mesh.select_set(True)
    bpy.context.view_layer.objects.active = mesh

    fname = 'crafted-lumi-view.glb' if lod == 'board' else 'crafted-lumi.glb'
    dest = output / fname
    bpy.ops.export_scene.gltf(
        filepath=str(dest),
        export_format='GLB',
        use_selection=True,
        export_animations=True,
        export_animation_mode='ACTIONS',
        export_force_sampling=True,
        export_apply=False,
        export_image_format='AUTO',
        export_extras=False,
        export_yup=True,
        export_rest_position_armature=True,
    )
    rep = glb_stats(dest)
    assert rep['draws'] == rep['materials'] == rep['meshCount'] == 1, rep
    assert set(rep['clips']) == {'Idle', 'Swim', 'Turn', 'Happy', 'Curious', 'Celebrate'}, rep
    print('LUMI_GLB_REPORT', json.dumps(rep), flush=True)


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--output', type=Path, required=True)
    p.add_argument('--workdir', type=Path, default=None)
    p.add_argument('--lod', choices=['both', 'board', 'close'], default='both')
    a = p.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
    a.output = a.output.resolve()
    a.output.mkdir(parents=True, exist_ok=True)
    wd = (a.workdir or (a.output / '_lumi_tmp')).resolve()
    wd.mkdir(parents=True, exist_ok=True)
    for lod in (['board', 'close'] if a.lod == 'both' else [a.lod]):
        build(lod, a.output, wd)

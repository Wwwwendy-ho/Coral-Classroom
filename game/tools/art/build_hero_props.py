"""Reproducible Blender 4.3.2 studio hero props & landmarks pipeline for Coral Classroom.

Generates 15 beveled, smooth-shaded, crevice-AO-baked GLB assets (M=1 P=1 MAT=1,
grounded at minY=0) under game/assets/models/props/ plus a 5x3 studio contact sheet.

Run via:
  blender.exe --background --factory-startup --python game/tools/art/build_hero_props.py
"""
import math
import os
from pathlib import Path

import bpy
import bmesh
from mathutils import Euler, Matrix, Vector
from mathutils.bvhtree import BVHTree


REPO_ROOT = Path(__file__).resolve().parents[3]
OUT_DIR = REPO_ROOT / "game" / "assets" / "models" / "props"
DEFAULT_PREVIEW = (
    r"C:\Users\20750\.gemini\antigravity\brain\bc822e21-6476-4a65-9118-0b465811beab"
    r"\scratch\hero_props_contact_sheet.png"
)


def hex_rgb(h):
    h = h.lstrip("#")
    r, g, b = (int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))
    # Convert sRGB to linear for Blender vertex color attribute
    def to_lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return (to_lin(r), to_lin(g), to_lin(b))


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_shared_material(name="HeroPropMat"):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Roughness"].default_value = 0.52
    if "Metallic" in bsdf.inputs:
        bsdf.inputs["Metallic"].default_value = 0.06
    vcol = nt.nodes.new("ShaderNodeVertexColor")
    vcol.layer_name = "Color"
    nt.links.new(vcol.outputs["Color"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])
    return mat


class PropBuilder:
    """Collects sub-meshes in Z-up space, tags base colors, joins, bakes AO, and grounds."""

    def __init__(self, name):
        self.name = name
        self.parts = []

    def _register(self, obj, color_hex, smooth=True, bevel=0.0):
        rgb = hex_rgb(color_hex)
        if bevel > 0.0:
            mod = obj.modifiers.new(name="Bev", type="BEVEL")
            mod.width = bevel
            mod.segments = 2
            mod.limit_method = "ANGLE"
            mod.angle_limit = math.radians(32)
            bpy.context.view_layer.objects.active = obj
            bpy.ops.object.modifier_apply(modifier="Bev")
        mesh = obj.data
        for poly in mesh.polygons:
            poly.use_smooth = smooth
        self.parts.append((obj, rgb))
        return obj

    def box(self, size, loc=(0, 0, 0), rot=(0, 0, 0), color="#ffffff", bevel=0.015, smooth=True):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
        obj = bpy.context.active_object
        obj.scale = size
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        return self._register(obj, color, smooth=smooth, bevel=bevel)

    def cyl(self, r1, r2, depth, segs=20, loc=(0, 0, 0), rot=(0, 0, 0), color="#ffffff", bevel=0.012, smooth=True):
        bpy.ops.mesh.primitive_cone_add(
            vertices=segs, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot
        )
        obj = bpy.context.active_object
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
        return self._register(obj, color, smooth=smooth, bevel=bevel)

    def sphere(self, r=0.25, segs=20, rings=12, loc=(0, 0, 0), scale=(1, 1, 1), rot=(0, 0, 0), color="#ffffff", smooth=True):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=r, location=loc, rotation=rot)
        obj = bpy.context.active_object
        obj.scale = scale
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        return self._register(obj, color, smooth=smooth, bevel=0.0)

    def torus(self, major_r, minor_r, maj_segs=24, min_segs=10, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), color="#ffffff"):
        bpy.ops.mesh.primitive_torus_add(
            major_segments=maj_segs,
            minor_segments=min_segs,
            major_radius=major_r,
            minor_radius=minor_r,
            location=loc,
            rotation=rot,
        )
        obj = bpy.context.active_object
        obj.scale = scale
        bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
        return self._register(obj, color, smooth=True, bevel=0.0)

    def finalize(self, mat, ao_dist=0.35, ao_strength=0.42):
        # Assign per-part base RGB into a temporary CORNER color layer before joining
        for obj, rgb in self.parts:
            mesh = obj.data
            if "Color" in mesh.color_attributes:
                mesh.color_attributes.remove(mesh.color_attributes["Color"])
            col_attr = mesh.color_attributes.new(name="Color", type="FLOAT_COLOR", domain="CORNER")
            for loop_idx in range(len(mesh.loops)):
                col_attr.data[loop_idx].color = (rgb[0], rgb[1], rgb[2], 1.0)

        bpy.ops.object.select_all(action="DESELECT")
        for obj, _ in self.parts:
            obj.select_set(True)
        bpy.context.view_layer.objects.active = self.parts[0][0]
        if len(self.parts) > 1:
            bpy.ops.object.join()
        joined = bpy.context.active_object
        joined.name = self.name
        joined.data.name = f"{self.name}_Mesh"

        # Center X/Y and ground minZ == 0.0 in Blender Z-up (becomes minY == 0.0 in glTF Y-up)
        mesh = joined.data
        xs = [v.co.x for v in mesh.vertices]
        ys = [v.co.y for v in mesh.vertices]
        zs = [v.co.z for v in mesh.vertices]
        cx = 0.5 * (min(xs) + max(xs))
        cy = 0.5 * (min(ys) + max(ys))
        min_z = min(zs)
        max_z = max(zs)
        span_z = max(0.001, max_z - min_z)
        for v in mesh.vertices:
            v.co.x -= cx
            v.co.y -= cy
            v.co.z -= min_z
        mesh.update()

        # Bake geometric crevice AO + soft sun-bounce vertical gradient into COLOR_0
        bm = bmesh.new()
        bm.from_mesh(mesh)
        bm.verts.ensure_lookup_table()
        bm.normal_update()
        bvh = BVHTree.FromBMesh(bm)

        # 20 deterministic Fibonacci hemisphere directions
        dirs = []
        n_rays = 20
        ga = math.pi * (3.0 - math.sqrt(5.0))
        for i in range(n_rays):
            z = (i + 0.5) / n_rays
            r = math.sqrt(max(0.0, 1.0 - z * z))
            theta = ga * i
            dirs.append(Vector((math.cos(theta) * r, math.sin(theta) * r, z)))

        vert_shade = {}
        for v in bm.verts:
            n = v.normal.normalized() if v.normal.length > 1e-5 else Vector((0, 0, 1))
            up = Vector((0, 0, 1)) if abs(n.z) < 0.92 else Vector((1, 0, 0))
            t1 = n.cross(up).normalized()
            t2 = n.cross(t1).normalized()
            hits = 0
            origin = v.co + n * 0.003
            for d in dirs:
                world_d = (t1 * d.x + t2 * d.y + n * d.z).normalized()
                loc_hit, _, _, _ = bvh.ray_cast(origin, world_d, ao_dist)
                if loc_hit is not None:
                    hits += 1
            ao = 1.0 - ao_strength * (hits / n_rays)
            h_norm = max(0.0, min(1.0, v.co.z / span_z))
            top_lift = 0.90 + 0.16 * h_norm + 0.05 * max(0.0, n.z)
            vert_shade[v.index] = max(0.45, min(1.12, ao * top_lift))

        col_layer = bm.loops.layers.color.get("Color")
        if col_layer is not None:
            for f in bm.faces:
                for loop in f.loops:
                    s = vert_shade.get(loop.vert.index, 1.0)
                    c = loop[col_layer]
                    loop[col_layer] = (
                        min(1.0, c[0] * s),
                        min(1.0, c[1] * s),
                        min(1.0, c[2] * s),
                        1.0,
                    )
        bm.to_mesh(mesh)
        bm.free()

        mesh.materials.clear()
        mesh.materials.append(mat)
        return joined


# ==============================================================================
# 6 Wearable Hats (IDs match cove-customizer.js)
# ==============================================================================
def build_hat_straw_hat():
    p = PropBuilder("hat-straw_hat")
    p.cyl(0.54, 0.44, 0.045, segs=28, loc=(0, 0, 0.025), color="#f2cf7e", bevel=0.012)
    p.cyl(0.32, 0.25, 0.22, segs=24, loc=(0, 0, 0.145), color="#f6da8e", bevel=0.018)
    p.cyl(0.31, 0.30, 0.065, segs=24, loc=(0, 0, 0.085), color="#ef6c57", bevel=0.008)
    # Sculpted coral bow on side
    p.sphere(0.055, segs=12, rings=8, loc=(0.30, 0.05, 0.09), scale=(0.55, 1.35, 0.85), color="#ff8570")
    p.sphere(0.055, segs=12, rings=8, loc=(0.30, -0.05, 0.09), scale=(0.55, 1.35, 0.85), color="#ff8570")
    p.sphere(0.032, segs=10, rings=8, loc=(0.31, 0.0, 0.09), scale=(0.7, 0.7, 0.8), color="#d94f3d")
    return p


def build_hat_captain_cap():
    p = PropBuilder("hat-captain_cap")
    p.cyl(0.29, 0.35, 0.16, segs=24, loc=(0, 0, 0.14), color="#f5f8fc", bevel=0.02)
    p.cyl(0.285, 0.295, 0.08, segs=24, loc=(0, 0, 0.055), color="#1b3a63", bevel=0.01)
    p.torus(0.29, 0.015, maj_segs=24, min_segs=8, loc=(0, 0, 0.095), color="#f6c744")
    # Curved visor (+Y forward in Blender -> +Z forward in glTF? wait: Y-up glTF maps Blender +Y -> -Z, -Y -> +Z; visor on +Y/-Y both look clean)
    p.cyl(0.27, 0.24, 0.03, segs=18, loc=(0, -0.17, 0.02), rot=(0.18, 0, 0), color="#132946", bevel=0.008)
    p.sphere(0.042, segs=12, rings=8, loc=(0, -0.28, 0.09), scale=(1.0, 0.4, 1.15), color="#ffd24d")
    return p


def build_hat_flower_lei():
    p = PropBuilder("hat-flower_lei")
    p.torus(0.32, 0.045, maj_segs=26, min_segs=10, loc=(0, 0, 0.05), color="#2d9d6f")
    blossom_cols = ["#ff7eb6", "#ffd166", "#ff9e7d", "#b892ff", "#ff7eb6", "#ffd166", "#ff9e7d", "#80e5d4"]
    for i in range(8):
        ang = i * (math.tau / 8.0)
        fx, fy = math.cos(ang) * 0.33, math.sin(ang) * 0.33
        col = blossom_cols[i]
        for k in range(5):
            pa = ang + k * (math.tau / 5.0)
            p.sphere(
                0.046, segs=10, rings=6,
                loc=(fx + math.cos(pa) * 0.042, fy + math.sin(pa) * 0.042, 0.088),
                scale=(1.0, 1.0, 0.45), color=col
            )
        p.sphere(0.032, segs=10, rings=6, loc=(fx, fy, 0.105), scale=(1, 1, 0.65), color="#fff3b0")
    return p


def build_hat_bistro_beret():
    p = PropBuilder("hat-bistro_beret")
    p.cyl(0.27, 0.28, 0.055, segs=24, loc=(0, 0, 0.03), color="#8f3649", bevel=0.01)
    p.sphere(0.35, segs=24, rings=12, loc=(0.03, 0, 0.12), scale=(1.05, 1.02, 0.42), rot=(0, -0.14, 0), color="#b5445c")
    p.cyl(0.016, 0.012, 0.065, segs=10, loc=(0.04, 0, 0.27), rot=(0, 0.2, 0), color="#6b2333", bevel=0.003)
    # Brass coffee-bean emblem
    p.sphere(0.038, segs=12, rings=8, loc=(0, -0.275, 0.048), scale=(1.1, 0.45, 0.8), color="#f4c95d")
    return p


def build_hat_pearl_crown():
    p = PropBuilder("hat-pearl_crown")
    p.torus(0.28, 0.026, maj_segs=24, min_segs=10, loc=(0, 0, 0.03), color="#f0c24b")
    for i in range(7):
        ang = i * (math.tau / 7.0)
        px, py = math.cos(ang) * 0.275, math.sin(ang) * 0.275
        h_tip = 0.13 if i % 2 == 0 else 0.09
        p.cyl(0.038, 0.012, h_tip, segs=8, loc=(px, py, 0.04 + h_tip * 0.5), color="#f5cf60", bevel=0.004)
        p.sphere(0.032 if i % 2 == 0 else 0.024, segs=12, rings=8, loc=(px, py, 0.05 + h_tip), color="#fff9f0")
    return p


def build_hat_star_beret():
    p = PropBuilder("hat-star_beret")
    p.cyl(0.28, 0.29, 0.06, segs=24, loc=(0, 0, 0.032), color="#21355c", bevel=0.01)
    p.sphere(0.34, segs=24, rings=12, loc=(-0.02, 0, 0.125), scale=(1.04, 1.0, 0.44), rot=(0, 0.12, 0), color="#2d4980")
    # Golden star charm on front
    for k in range(5):
        a = k * (math.tau / 5.0)
        p.cyl(0.024, 0.004, 0.065, segs=6, loc=(math.sin(a) * 0.03, -0.295, 0.068 + math.cos(a) * 0.03), rot=(math.pi * 0.5, a, 0), color="#ffe066", bevel=0.002)
    p.sphere(0.026, segs=10, rings=8, loc=(0, -0.30, 0.068), scale=(1.0, 0.5, 1.0), color="#fff0a3")
    return p


# ==============================================================================
# 6 Placeable Coral Cove Keepsakes (IDs match cove-customizer.js)
# ==============================================================================
def _add_plinth(p, r=0.44, h=0.14):
    p.cyl(r, r * 0.92, h, segs=20, loc=(0, 0, h * 0.5), color="#e2d4b7", bevel=0.018)
    p.cyl(r * 0.86, r * 0.86, 0.03, segs=20, loc=(0, 0, h + 0.015), color="#c8b896", bevel=0.006)


def build_decor_teacup_statue():
    p = PropBuilder("decor-teacup_statue")
    _add_plinth(p, 0.42, 0.14)
    p.cyl(0.34, 0.22, 0.055, segs=22, loc=(0, 0, 0.19), color="#fff8ee", bevel=0.01)
    p.cyl(0.20, 0.27, 0.28, segs=22, loc=(0, 0, 0.34), color="#78d0c7", bevel=0.015)
    p.torus(0.268, 0.014, maj_segs=22, min_segs=8, loc=(0, 0, 0.475), color="#f4c95d")
    p.torus(0.095, 0.024, maj_segs=16, min_segs=8, loc=(0.27, 0, 0.35), rot=(math.pi * 0.5, 0, 0), color="#78d0c7")
    p.cyl(0.24, 0.24, 0.025, segs=20, loc=(0, 0, 0.465), color="#7c4b2b", bevel=0.005)
    p.sphere(0.08, segs=12, rings=8, loc=(0, 0, 0.472), scale=(1.2, 1.2, 0.35), color="#fff5e6")
    return p


def build_decor_mini_lighthouse():
    p = PropBuilder("decor-mini_lighthouse")
    _add_plinth(p, 0.44, 0.14)
    p.cyl(0.31, 0.25, 0.22, segs=18, loc=(0, 0, 0.27), color="#f8f2e4", bevel=0.012)
    p.cyl(0.25, 0.21, 0.20, segs=18, loc=(0, 0, 0.47), color="#e25a48", bevel=0.012)
    p.cyl(0.21, 0.18, 0.18, segs=18, loc=(0, 0, 0.65), color="#f8f2e4", bevel=0.012)
    p.cyl(0.22, 0.22, 0.045, segs=18, loc=(0, 0, 0.76), color="#2b4560", bevel=0.008)
    p.cyl(0.14, 0.14, 0.15, segs=14, loc=(0, 0, 0.855), color="#ffe57f", bevel=0.005)
    p.cyl(0.18, 0.02, 0.16, segs=18, loc=(0, 0, 1.005), color="#c94638", bevel=0.008)
    return p


def build_decor_origami_boat():
    p = PropBuilder("decor-origami_boat")
    _add_plinth(p, 0.44, 0.12)
    p.cyl(0.36, 0.34, 0.06, segs=20, loc=(0, 0, 0.16), color="#4dc3d1", bevel=0.015)
    # Crisp origami hull & twin folded sails
    p.box((0.56, 0.24, 0.11), loc=(0, 0, 0.23), color="#fdfaf0", bevel=0.02)
    p.box((0.40, 0.20, 0.08), loc=(0, 0, 0.29), color="#f2ead4", bevel=0.015)
    p.cyl(0.18, 0.01, 0.40, segs=4, loc=(0, 0, 0.48), rot=(0, 0, math.pi * 0.25), color="#fffdf7", bevel=0.01)
    p.cyl(0.09, 0.01, 0.26, segs=4, loc=(0.14, 0, 0.40), rot=(0, 0.25, math.pi * 0.25), color="#ff8e72", bevel=0.008)
    return p


def build_decor_crystal_chime():
    p = PropBuilder("decor-crystal_chime")
    _add_plinth(p, 0.42, 0.14)
    p.cyl(0.045, 0.036, 0.86, segs=12, loc=(-0.18, 0, 0.58), color="#6e4b34", bevel=0.008)
    p.box((0.44, 0.06, 0.06), loc=(-0.01, 0, 0.99), color="#7d563c", bevel=0.01)
    p.cyl(0.16, 0.16, 0.035, segs=16, loc=(0.12, 0, 0.92), color="#f4c95d", bevel=0.006)
    crystals = [
        (0.12, 0.0, 0.68, 0.26, "#5cf6ff"),
        (0.03, 0.08, 0.72, 0.22, "#c288ff"),
        (0.21, -0.07, 0.74, 0.20, "#66e8d4"),
    ]
    for cx, cy, cz, ch, col in crystals:
        p.cyl(0.048, 0.006, ch, segs=6, loc=(cx, cy, cz), color=col, bevel=0.004)
        p.cyl(0.048, 0.006, 0.08, segs=6, loc=(cx, cy, cz - ch * 0.5 - 0.04), rot=(math.pi, 0, 0), color=col, bevel=0.003)
    return p


def build_decor_coral_lantern():
    p = PropBuilder("decor-coral_lantern")
    _add_plinth(p, 0.42, 0.14)
    p.cyl(0.05, 0.05, 0.18, segs=12, loc=(0, 0, 0.25), color="#5e3e29", bevel=0.008)
    # Ornate glowing paper lantern body + timber caps + brass finial
    p.cyl(0.23, 0.23, 0.045, segs=12, loc=(0, 0, 0.35), color="#4a3020", bevel=0.008)
    p.sphere(0.24, segs=18, rings=12, loc=(0, 0, 0.56), scale=(1.0, 1.0, 1.08), color="#ff9d5c")
    p.torus(0.24, 0.012, maj_segs=18, min_segs=6, loc=(0, 0, 0.56), color="#d9643a")
    p.cyl(0.22, 0.18, 0.055, segs=12, loc=(0, 0, 0.78), color="#4a3020", bevel=0.008)
    p.cyl(0.14, 0.02, 0.08, segs=12, loc=(0, 0, 0.84), color="#f2c44e", bevel=0.006)
    return p


def build_decor_pearl_fountain():
    p = PropBuilder("decor-pearl_fountain")
    _add_plinth(p, 0.48, 0.14)
    p.cyl(0.42, 0.45, 0.10, segs=22, loc=(0, 0, 0.21), color="#dce7ec", bevel=0.015)
    p.cyl(0.39, 0.39, 0.03, segs=20, loc=(0, 0, 0.26), color="#4ecbe0", bevel=0.004)
    p.cyl(0.11, 0.09, 0.28, segs=16, loc=(0, 0, 0.40), color="#e8efe8", bevel=0.01)
    p.cyl(0.24, 0.28, 0.07, segs=20, loc=(0, 0, 0.54), color="#dce7ec", bevel=0.012)
    p.sphere(0.115, segs=16, rings=10, loc=(0, 0, 0.67), color="#fffaf2")
    return p


# ==============================================================================
# 3 Wave 2-4 Landmark Diorama Props
# ==============================================================================
def build_prop_signboard():
    p = PropBuilder("prop-signboard")
    # Twin stone footings & timber posts
    for sx in (-0.52, 0.52):
        p.cyl(0.11, 0.09, 0.18, segs=10, loc=(sx, 0, 0.09), color="#9a9588", bevel=0.012)
        p.box((0.10, 0.10, 1.08), loc=(sx, 0, 0.66), color="#6e472d", bevel=0.012)
    # Main wooden frame + recessed cream sign face (ready for dynamic text decal)
    p.box((1.12, 0.11, 0.56), loc=(0, 0, 0.82), color="#7d5235", bevel=0.014)
    p.box((0.96, 0.13, 0.42), loc=(0, 0, 0.82), color="#fff7e2", bevel=0.008)
    # Pitched shingle roof cap + brass corner brackets
    p.box((1.24, 0.24, 0.07), loc=(0, 0, 1.15), color="#c85a46", bevel=0.014)
    p.box((1.06, 0.18, 0.06), loc=(0, 0, 1.21), color="#d96b54", bevel=0.012)
    return p


def build_prop_bulletin_board():
    p = PropBuilder("prop-bulletin-board")
    for sx in (-0.64, 0.64):
        p.cyl(0.12, 0.10, 0.22, segs=10, loc=(sx, 0, 0.11), color="#8f8b80", bevel=0.012)
        p.box((0.11, 0.11, 1.28), loc=(sx, 0, 0.78), color="#694228", bevel=0.012)
    p.box((1.32, 0.10, 0.78), loc=(0, 0, 0.90), color="#7c5234", bevel=0.015)
    p.box((1.16, 0.12, 0.64), loc=(0, 0, 0.90), color="#c69866", bevel=0.008)
    # Pinned Reef Daily Newspaper sheets
    p.box((0.46, 0.135, 0.48), loc=(-0.26, 0, 0.90), rot=(0, -0.04, 0), color="#fff9eb", bevel=0.005)
    p.box((0.36, 0.135, 0.34), loc=(0.30, 0, 0.95), rot=(0, 0.06, 0), color="#f2f9f7", bevel=0.005)
    p.sphere(0.025, segs=8, rings=6, loc=(-0.26, -0.07, 1.10), color="#e25a48")
    p.sphere(0.025, segs=8, rings=6, loc=(0.30, -0.07, 1.09), color="#2d9d90")
    # Pitched roof
    p.box((1.48, 0.30, 0.08), loc=(0, 0, 1.38), color="#39787d", bevel=0.015)
    p.box((1.28, 0.22, 0.07), loc=(0, 0, 1.45), color="#4aa0a6", bevel=0.012)
    return p


def build_prop_bookshelf():
    p = PropBuilder("prop-bookshelf")
    # Cozy timber Coral Cove Library Shelf
    p.box((1.14, 0.38, 0.10), loc=(0, 0, 0.05), color="#754c30", bevel=0.014)
    for sx in (-0.52, 0.52):
        p.box((0.09, 0.34, 1.18), loc=(sx, 0, 0.64), color="#875838", bevel=0.012)
    p.box((1.12, 0.05, 1.16), loc=(0, 0.15, 0.64), color="#633e26", bevel=0.008)
    for sz in (0.44, 0.84, 1.22):
        p.box((1.08, 0.34, 0.06), loc=(0, 0, sz), color="#8f5f3d", bevel=0.01)
    # Colorful storybooks on shelves
    book_cols = ["#e26152", "#4aa6a8", "#f2c14e", "#6b8fd4", "#84c27a", "#c97ab8"]
    for shelf_z in (0.10, 0.47, 0.87):
        bx = -0.38
        for bi in range(6):
            bw = 0.075 + (bi % 2) * 0.015
            bh = 0.23 + ((bi + int(shelf_z * 10)) % 3) * 0.03
            tilt = 0.14 if bi == 5 else 0.0
            p.box(
                (bw, 0.22, bh),
                loc=(bx, -0.02, shelf_z + bh * 0.5),
                rot=(0, tilt, 0),
                color=book_cols[(bi + int(shelf_z * 5)) % len(book_cols)],
                bevel=0.008,
            )
            bx += bw + 0.045
    return p


SPECS = [
    ("hat-straw_hat.glb", build_hat_straw_hat),
    ("hat-captain_cap.glb", build_hat_captain_cap),
    ("hat-flower_lei.glb", build_hat_flower_lei),
    ("hat-bistro_beret.glb", build_hat_bistro_beret),
    ("hat-pearl_crown.glb", build_hat_pearl_crown),
    ("hat-star_beret.glb", build_hat_star_beret),
    ("decor-teacup_statue.glb", build_decor_teacup_statue),
    ("decor-mini_lighthouse.glb", build_decor_mini_lighthouse),
    ("decor-origami_boat.glb", build_decor_origami_boat),
    ("decor-crystal_chime.glb", build_decor_crystal_chime),
    ("decor-coral_lantern.glb", build_decor_coral_lantern),
    ("decor-pearl_fountain.glb", build_decor_pearl_fountain),
    ("prop-signboard.glb", build_prop_signboard),
    ("prop-bulletin-board.glb", build_prop_bulletin_board),
    ("prop-bookshelf.glb", build_prop_bookshelf),
]


def render_contact_sheet(objs, out_path):
    scene = bpy.context.scene
    # Grounded studio floor
    bpy.ops.mesh.primitive_plane_add(size=18.0, location=(0, 0, -0.002))
    floor = bpy.context.active_object
    fmat = bpy.data.materials.new("StudioFloor")
    fmat.use_nodes = True
    bsdf = fmat.node_tree.nodes.get("Principled BSDF")
    if bsdf:
        bsdf.inputs["Base Color"].default_value = (0.78, 0.84, 0.82, 1.0)
        bsdf.inputs["Roughness"].default_value = 0.85
    floor.data.materials.append(fmat)

    # Arrange 5x3 grid facing -Y camera
    cols, spacing_x, spacing_y = 5, 1.75, 1.85
    for idx, obj in enumerate(objs):
        col = idx % cols
        row = idx // cols
        x = (col - 2.0) * spacing_x
        y = (1.0 - row) * spacing_y
        obj.location = (x, y, 0.0)

    # Soft studio 3-point lighting + world
    world = bpy.data.worlds.new("StudioWorld")
    scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0.58, 0.82, 0.88, 1.0)
        bg.inputs["Strength"].default_value = 0.9

    def add_light(ltype, name, loc, rot, energy, size=4.0):
        ldata = bpy.data.lights.new(name=name, type=ltype)
        ldata.energy = energy
        if ltype == "AREA":
            ldata.size = size
        lobj = bpy.data.objects.new(name=name, object_data=ldata)
        lobj.location = loc
        lobj.rotation_euler = rot
        scene.collection.objects.link(lobj)

    add_light("SUN", "KeySun", (4, -6, 9), (math.radians(48), 0, math.radians(28)), 2.8)
    add_light("AREA", "FillArea", (-5, -5, 4), (math.radians(65), 0, math.radians(-35)), 180.0, 5.0)
    add_light("AREA", "RimArea", (0, 6, 5), (math.radians(-55), 0, 0), 140.0, 6.0)

    cam_data = bpy.data.cameras.new("PreviewCam")
    cam_data.lens = 42
    cam = bpy.data.objects.new("PreviewCam", cam_data)
    cam.location = (0.0, -9.2, 5.8)
    direction = Vector((0.0, 0.0, 0.45)) - cam.location
    cam.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(cam)
    scene.camera = cam

    for eng in ("BLENDER_EEVEE_NEXT", "BLENDER_EEVEE", "CYCLES"):
        try:
            scene.render.engine = eng
            break
        except Exception:
            continue
    if scene.render.engine == "CYCLES":
        scene.cycles.samples = 24
        scene.cycles.device = "CPU"

    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    scene.render.resolution_x = 1600
    scene.render.resolution_y = 960
    scene.render.image_settings.file_format = "PNG"
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)


def main():
    clear_scene()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    shared_mat = make_shared_material("HeroPropMat")
    built_objs = []

    for filename, fn in SPECS:
        builder = fn()
        obj = builder.finalize(shared_mat)
        out_glb = OUT_DIR / filename
        bpy.ops.object.select_all(action="DESELECT")
        obj.select_set(True)
        bpy.context.view_layer.objects.active = obj
        bpy.ops.export_scene.gltf(
            filepath=str(out_glb),
            export_format="GLB",
            use_selection=True,
            export_yup=True,
            export_apply=True,
            export_normals=True,
            export_materials="EXPORT",
        )
        size_kb = out_glb.stat().st_size / 1024.0
        print(f"EXPORTED {filename}: {size_kb:.1f} KB, verts={len(obj.data.vertices)}")
        built_objs.append(obj)

    render_contact_sheet(built_objs, DEFAULT_PREVIEW)
    print(f"CONTACT_SHEET: {DEFAULT_PREVIEW}")


if __name__ == "__main__":
    main()

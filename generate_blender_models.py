import bpy
import os
import math
from pxr import Usd, UsdGeom, UsdUtils, Sdf


def clean_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def create_pbr_material(name, base_color=(0.1, 0.12, 0.15, 1.0), metallic=0.3, roughness=0.35, image_path=None, emissive_image=False):
    mat = bpy.data.materials.new(name=name)
    mat.use_nodes = True
    nodes = mat.node_tree.nodes
    links = mat.node_tree.links
    bsdf = nodes.get("Principled BSDF")

    bsdf.inputs['Base Color'].default_value = base_color
    bsdf.inputs['Metallic'].default_value = metallic
    bsdf.inputs['Roughness'].default_value = roughness

    if image_path and os.path.exists(image_path):
        tex_image = nodes.new('ShaderNodeTexImage')
        tex_image.image = bpy.data.images.load(image_path)
        links.new(tex_image.outputs['Color'], bsdf.inputs['Base Color'])
        if emissive_image:
            links.new(tex_image.outputs['Color'], bsdf.inputs['Emission'])
            bsdf.inputs['Emission Strength'].default_value = 0.6
    return mat


def export_glb(filepath):
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    bpy.ops.export_scene.gltf(
        filepath=filepath,
        export_format='GLB',
        export_draco_mesh_compression_enable=True,
        export_draco_mesh_compression_level=7,
        export_yup=True
    )
    print(f"Exported GLB: {filepath} ({os.path.getsize(filepath)} bytes)")


def export_arkit_usdz(filepath):
    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    for obj in bpy.context.scene.objects:
        if obj.type == 'MESH':
            obj.select_set(True)

    bpy.ops.transform.rotate(value=math.radians(90), orient_axis='X', center_override=(0, 0, 0))
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    tmp_usda = filepath.replace('.usdz', '.usda')
    bpy.ops.wm.usd_export(
        filepath=tmp_usda,
        export_materials=True,
        generate_preview_surface=True,
        export_textures=True,
        export_uvmaps=True,
        export_normals=True,
        relative_paths=True
    )

    stage = Usd.Stage.Open(tmp_usda)
    UsdGeom.SetStageUpAxis(stage, UsdGeom.Tokens.y)
    UsdGeom.SetStageMetersPerUnit(stage, 1.0)
    stage.Save()

    UsdUtils.CreateNewARKitUsdzPackage(Sdf.AssetPath(tmp_usda), filepath)
    if os.path.exists(tmp_usda):
        os.remove(tmp_usda)

    compliance = UsdUtils.CheckUsdzCompliance(filepath)
    print(f"Exported USDZ: {filepath} ({os.path.getsize(filepath)} bytes) [Apple ARKit Compliance: {compliance}]")


# ==============================================================================
# UNDANGAN DIGITAL WEB AR / AR POP-UP CARD (15cm x 21cm x 12cm)
# ==============================================================================
clean_scene()
tex_card = os.path.abspath('public/models/textures/popup_card_panel.png')
mat_ivory = create_pbr_material('IvoryCard', (0.96, 0.94, 0.89, 1.0), metallic=0.05, roughness=0.55)
mat_card_face = create_pbr_material('CardFace', (1, 1, 1, 1), metallic=0.05, roughness=0.4, image_path=tex_card)
mat_gold = create_pbr_material('GoldFoil', (0.83, 0.68, 0.28, 1.0), metallic=0.85, roughness=0.22)
mat_navy = create_pbr_material('NavyAccent', (0.08, 0.14, 0.28, 1.0), metallic=0.2, roughness=0.35)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0, 0.003))
bpy.context.active_object.scale = (0.15, 0.21, 0.006)
bpy.ops.object.transform_apply(scale=True)
bpy.context.active_object.data.materials.append(mat_ivory)

bpy.ops.mesh.primitive_plane_add(size=1.0, location=(0, 0, 0.0065))
bpy.context.active_object.scale = (0.146, 0.206, 1.0)
bpy.ops.object.transform_apply(scale=True)
bpy.context.active_object.data.materials.append(mat_card_face)

for px in (-0.028, 0.028):
    for pz in (-0.022, 0.022):
        bpy.ops.mesh.primitive_cylinder_add(radius=0.0035, depth=0.048, location=(px, 0.025 - pz, 0.046))
        bpy.context.active_object.data.materials.append(mat_gold)

bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0.025, 0.072))
bpy.context.active_object.scale = (0.076, 0.068, 0.006)
bpy.ops.object.transform_apply(scale=True)
bpy.context.active_object.data.materials.append(mat_gold)

export_glb('public/models/ar-popup-card.glb')
export_arkit_usdz('public/models/ar-popup-card.usdz')

print(">>> UNDANGAN DIGITAL WEB AR (GLB & USDZ) GENERATED! <<<")

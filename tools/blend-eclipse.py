"""Make an editable Blender file with packed textures and all game actions."""
import bpy
from pathlib import Path
root=Path(__file__).resolve().parents[1]/'characters'/'shade'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(root/'shade-eclipse.glb'),bone_heuristic='TEMPERANCE')
rig=next(o for o in bpy.context.scene.objects if o.type=='ARMATURE')
rig.name='Shade Rig'
rig.data.display_type='STICK'
rig.show_in_front=False
mesh=next(o for o in bpy.context.scene.objects if o.type=='MESH')
print('RIG',len(rig.data.bones),len(bpy.data.actions),len(mesh.data.vertices),len(mesh.vertex_groups))
print('TRACKS',[t.name for t in rig.animation_data.nla_tracks])
assert len(rig.data.bones)==52 and len(bpy.data.actions)==24
for a in bpy.data.actions:
    a.use_fake_user=True
rig.animation_data.action=next(a for a in bpy.data.actions if a.name.startswith('eclipse_break'))
bpy.context.scene.frame_start=0
bpy.context.scene.frame_end=int(rig.animation_data.action.frame_range[1])
bpy.context.scene.frame_set(0)
bpy.context.view_layer.objects.active=rig
bpy.ops.object.select_all(action='DESELECT')
rig.select_set(True)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        v=area.spaces.active
        v.region_3d.view_location=(0,0,.9)
        v.region_3d.view_distance=3.4
        v.region_3d.view_rotation=(.773,.623,.072,.089)
        v.shading.color_type='TEXTURE'
        v.overlay.show_floor=False
        v.overlay.show_axis_x=False
        v.overlay.show_axis_y=False
bpy.ops.file.pack_all()
bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(root/'Shade-Eclipse.blend'),compress=True)



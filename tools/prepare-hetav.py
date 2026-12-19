"""Prepare a lighter, unmodified-in-appearance copy of the static Meshy export."""
import bpy, pathlib, sys, mathutils, json

source, output = (pathlib.Path(s) for s in sys.argv[sys.argv.index("--")+1:])
output.parent.mkdir(parents=True, exist_ok=True)
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(source))
meshes=[ob for ob in bpy.context.scene.objects if ob.type=='MESH']
if len(meshes)!=1: raise RuntimeError(f"Expected one mesh, found {len(meshes)}")
ob=meshes[0]
matrix=ob.matrix_world.copy()
ob.parent=None
ob.matrix_world=matrix
bpy.context.view_layer.objects.active=ob
for item in bpy.context.selected_objects: item.select_set(False)
ob.select_set(True)
bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
verts=ob.data.vertices
lo=mathutils.Vector(tuple(min(v.co[d] for v in verts) for d in range(3)))
hi=mathutils.Vector(tuple(max(v.co[d] for v in verts) for d in range(3)))
center=(lo+hi)/2
for v in verts: v.co-=mathutils.Vector((center.x,center.y,lo.z))
ob.name='HetavMesh'
for item in list(bpy.context.scene.objects):
    if item!=ob: bpy.data.objects.remove(item,do_unlink=True)
num=len(ob.data.polygons)
if num>100000:
    mod=ob.modifiers.new('Game mesh decimation','DECIMATE')
    mod.ratio=min(.85,76000/num)
    mod.use_collapse_triangulate=True
    bpy.ops.object.modifier_apply(modifier=mod.name)
for image in bpy.data.images:
    w,h=image.size
    if image.source=='FILE' and max(w,h)>2048:
        s=2048/max(w,h)
        image.scale(max(1,round(w*s)),max(1,round(h*s)))
        image.pack()
bpy.ops.export_scene.gltf(filepath=str(output),export_format='GLB',
    export_yup=True,export_animations=False,export_materials='EXPORT')
print('HETAV_PREP='+json.dumps({'vertices':len(ob.data.vertices),'faces':len(ob.data.polygons),'extent':list(hi-lo),'file':str(output)}))

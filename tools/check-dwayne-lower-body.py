"""Compare the original Dwayne rig and fitted version in the same combat pose."""
import bpy
from mathutils import Vector
from pathlib import Path
import sys,json

root=Path(__file__).resolve().parents[1]/'characters'/'dwayne'
name=sys.argv[sys.argv.index('--')+1]
source=root/(name+'.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(source))
scene=bpy.context.scene
mesh=next(o for o in scene.objects if o.type=='MESH')
rig=next(o for o in scene.objects if o.type=='ARMATURE')
actions=list(bpy.data.actions)
mesh0=[mesh.matrix_world@v.co for v in mesh.data.vertices]
edges=[tuple(e.vertices) for e in mesh.data.edges]
hip=[(a,b,(mesh0[a]-mesh0[b]).length) for a,b in edges
    if max(abs(mesh0[a].x),abs(mesh0[b].x))<.084 and .51<min(mesh0[a].z,mesh0[b].z)
    and max(mesh0[a].z,mesh0[b].z)<.90 and .0021<(mesh0[a]-mesh0[b]).length]
assert len(hip)>120
rig.animation_data.use_nla=False
def pose(which, t):
 action=next(a for a in actions if a.name==which or a.name.startswith(which+'.'))
 rig.animation_data.action=action
 if len(action.slots):rig.animation_data.action_slot=action.slots[0]
 lo,hi=action.frame_range
 scene.frame_set(round(lo+(hi-lo)*t))
 bpy.context.view_layer.update()
 return rig.evaluated_get(bpy.context.evaluated_depsgraph_get())
def measure():
 obj=mesh.evaluated_get(bpy.context.evaluated_depsgraph_get())
 mod=obj.to_mesh()
 pts=[obj.matrix_world@v.co for v in mod.vertices]
 obj.to_mesh_clear()
 stretch=sorted((pts[a]-pts[b]).length/rest for a,b,rest in hip)
 return [round(stretch[int(len(stretch)*.95)],3),round(stretch[int(len(stretch)*.99)],3),round(stretch[-1],3)]
metrics={}
for clip in ('stance','walk_fwd','highkick','crouch'):
 metrics[clip]=[]
 for t in (.12,.41,.72):
  pose(clip,t)
  metrics[clip].append(measure())
print('TROUSER_METRICS '+json.dumps({'model':name,'edges':len(hip),'poses':metrics}),flush=True)
pose('stance',.41)
cam=bpy.data.objects.new('Comparison camera',bpy.data.cameras.new('Comparison camera'))
scene.collection.objects.link(cam)
cam.location=(.40,-4.35,1.15)
look=Vector((0,0,.67))
cam.rotation_euler=(look-cam.location).to_track_quat('-Z','Y').to_euler()
cam.data.type='ORTHO';cam.data.ortho_scale=1.65;scene.camera=cam
world=bpy.data.worlds.new('Comparison daylight');scene.world=world;world.use_nodes=True
world.node_tree.nodes['Background'].inputs['Color'].default_value=(.33,.38,.48,1)
world.node_tree.nodes['Background'].inputs['Strength'].default_value=.52
def area(name,where,power,color):
 data=bpy.data.lights.new(name,'AREA');data.energy=power;data.shape='DISK';data.size=2.15;data.color=color
 ob=bpy.data.objects.new(name,data);scene.collection.objects.link(ob);ob.location=where
 ob.rotation_euler=(look-ob.location).to_track_quat('-Z','Y').to_euler()
area('Sun',(-2.0,-3.5,4.1),480,(1,.90,.77))
area('Fill',(1.6,-1.1,2.6),190,(.78,.89,1))
bpy.ops.mesh.primitive_plane_add(size=120,location=(0,0,-.014))
ground=bpy.context.object
mat=bpy.data.materials.new('Warm court');mat.diffuse_color=(.57,.53,.47,1);ground.data.materials.append(mat)
scene.render.engine='CYCLES';scene.cycles.samples=20;scene.cycles.use_denoising=True
scene.render.threads_mode='FIXED';scene.render.threads=4
scene.render.resolution_x=520;scene.render.resolution_y=520;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG'
scene.render.filepath=str(root/(name+'-stance-detail.png'))
bpy.ops.render.render(write_still=True)

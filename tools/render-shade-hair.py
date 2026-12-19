"""Render a game portrait from the source Meshy GLB without changing the model."""
import argparse
from pathlib import Path
import sys
import bpy
from mathutils import Vector

parser=argparse.ArgumentParser()
parser.add_argument("model")
parser.add_argument("output")
parser.add_argument("--side", type=float, default=-1)
args=parser.parse_args(sys.argv[sys.argv.index("--")+1:])
source=Path(args.model).resolve()
out=Path(args.output).resolve()
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(source))
scene=bpy.context.scene
mesh=next(o for o in scene.objects if o.type=="MESH")
corners=[mesh.matrix_world @ Vector(v) for v in mesh.bound_box]
bottom=min(v.z for v in corners); top=max(v.z for v in corners)
height=top-bottom
center_x=(min(v.x for v in corners)+max(v.x for v in corners))/2
center_y=(min(v.y for v in corners)+max(v.y for v in corners))/2
head_world=Vector((center_x,center_y,top-.105*height))
focus=head_world
front=args.side
def aim(obj, target):
    obj.rotation_euler=(target-obj.location).to_track_quat("-Z","Y").to_euler()
def light(name,dx,dy,dz,energy,color,size):
    data=bpy.data.lights.new(name,"AREA")
    data.energy=energy; data.color=color; data.shape="DISK"; data.size=size
    obj=bpy.data.objects.new(name,data); scene.collection.objects.link(obj)
    obj.location=focus+Vector((dx,dy,dz)); aim(obj,focus)
camera=bpy.data.objects.new("Portrait camera",bpy.data.cameras.new("Portrait camera"))
scene.collection.objects.link(camera)
camera.location=focus+Vector((2.45,front*1.90,.12))
aim(camera,focus)
camera.data.type="ORTHO"; camera.data.ortho_scale=.30*height
scene.camera=camera
light("Warm key",-.80,front*1.35,.78,103,(1,.86,.72),1.15)
light("Cool fill",.84,front*1.18,.14,59,(.58,.76,1),1.25)
light("Cyan outline",.64,-front*.74,.52,95,(.21,.69,1),.8)
light("Soft neutral bounce",-.2,front*.72,-.56,27,(1,.96,.92),1.2)
world=bpy.data.worlds.new("Portrait atmosphere")
scene.world=world
world.use_nodes=True
background=world.node_tree.nodes.get("Background")
background.inputs["Color"].default_value=(.36,.42,.58,1)
background.inputs["Strength"].default_value=.3
scene.view_settings.exposure=-.38
scene.render.engine="CYCLES"
scene.cycles.samples=24
scene.cycles.use_denoising=True
scene.cycles.device="CPU"
scene.render.threads_mode="FIXED"
scene.render.threads=4
scene.render.resolution_x=384; scene.render.resolution_y=384
scene.render.resolution_percentage=100
scene.render.film_transparent=True
scene.render.image_settings.file_format="PNG"
scene.render.image_settings.color_mode="RGBA"
scene.render.filepath=str(out)
print("PORTRAIT_ORIENTATION",tuple(head_world),front,flush=True)
bpy.ops.render.render(write_still=True)

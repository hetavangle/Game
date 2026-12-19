import bpy, pathlib, sys, mathutils
source, output = map(pathlib.Path,sys.argv[sys.argv.index("--")+1:])
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=str(source))
ob=next(o for o in bpy.context.scene.objects if o.type=='MESH')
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
for item in list(bpy.context.scene.objects):
    if item!=ob: bpy.data.objects.remove(item,do_unlink=True)
ob.name='AyushMesh'
if len(ob.data.polygons)>64000:
    mod=ob.modifiers.new('Game mesh decimation','DECIMATE')
    mod.ratio=min(.85,64000/len(ob.data.polygons))
    mod.use_collapse_triangulate=True
    bpy.ops.object.modifier_apply(modifier=mod.name)
images=[image for image in bpy.data.images if image.type=='IMAGE' and min(image.size)>1]
if images:
    print('Preserving Meshy texture maps:',[(im.name,tuple(im.size)) for im in images],flush=True)
    for image in images:
        w,h=image.size
        if max(w,h)>2048:
            scale=2048/max(w,h)
            image.scale(max(1,round(w*scale)),max(1,round(h*scale)))
            image.pack()
else:
    height=hi.z-lo.z
    width=hi.x-lo.x
    def srgb(v): return v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4
    def color(s): return tuple(srgb(int(s[k:k+2],16)/255) for k in (0,2,4))
    hair,skin,shirt,pants,shoes=map(color,('221c21','b98160','a99a89','303541','ddd6c9'))
    colors=ob.data.color_attributes.new(name='Character palette',type='BYTE_COLOR',domain='POINT')
    ob.data.color_attributes.active_color=colors
    for i,v in enumerate(ob.data.vertices):
        x,y,z=v.co
        h=z/height; u=abs(x)/(width*.5)
        c=hair if h>.934 or h>.899 and y>-.005 else skin if (h>.855 or h>.819 and abs(x)<.075) or u>.873 and h>.66 else shirt if h>.512 else pants if h>.067 else shoes
        colors.data[i].color=(*c,1)
    mat=bpy.data.materials.new('Ayush palette')
    mat.use_nodes=True
    ob.data.materials.clear();ob.data.materials.append(mat)
    bsdf=mat.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value=(1,1,1,1)
    bsdf.inputs['Roughness'].default_value=.86
    node=mat.node_tree.nodes.new('ShaderNodeVertexColor');node.layer_name=colors.name
    mat.node_tree.links.new(node.outputs['Color'],bsdf.inputs['Base Color'])
print('Ayush raw bounds',list(lo),list(hi),'game faces',len(ob.data.polygons),flush=True)
bpy.ops.export_scene.gltf(filepath=str(output),export_format='GLB',export_yup=True,export_animations=False,export_materials='EXPORT')
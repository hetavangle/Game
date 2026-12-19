"""Simplify the 1351 Meshy export with Blender, preserving the original UV seams."""
import sys, json, struct, bpy
import numpy as np
from pathlib import Path
src,work = map(Path,sys.argv[sys.argv.index('--')+1:])
work.mkdir(exist_ok=True,parents=True)
b=src.read_bytes()
n=struct.unpack_from('<I',b,12)[0]
j=json.loads(b[20:20+n])
def array(i,dtype):
    a=j['accessors'][i]
    v=j['bufferViews'][a['bufferView']]
    return np.frombuffer(b,dtype,offset=28+n+v['byteOffset'],count=v['byteLength']//np.dtype(dtype).itemsize)
node=j['nodes'][0]
pos=array(0,'<f4').reshape(-1,3)*node['scale']+node['translation']
pos[:,1]-=pos[:,1].min()
assert len(pos)==547456 and abs(pos[:,1].max()-1.902)<.005
tf=j['materials'][0]['normalTexture']['extensions']['KHR_texture_transform']
uv=array(2,'<u2').reshape(-1,2)/65535*tf['scale']+tf['offset']
faces=array(3,'<u4')
# Weld coincident positions before collapse. Store UVs per corner to keep islands separate.
xyz,lookup=np.unique(pos,axis=0,return_inverse=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
mesh=bpy.data.meshes.new('Shade')
mesh.vertices.add(len(xyz))
mesh.vertices.foreach_set('co',xyz.astype('f').ravel())
mesh.loops.add(len(faces))
mesh.loops.foreach_set('vertex_index',lookup[faces].astype('i'))
mesh.polygons.add(len(faces)//3)
mesh.polygons.foreach_set('loop_start',np.arange(0,len(faces),3,dtype='i'))
mesh.update(calc_edges=True)
layer=mesh.uv_layers.new(name='UVMap')
layer.uv.foreach_set('vector',uv[faces].astype('f').ravel())
mesh.validate()
mesh.update()
obj=bpy.data.objects.new('Shade',mesh)
bpy.context.collection.objects.link(obj)
dec=obj.modifiers.new('Game resolution','DECIMATE')
dec.use_collapse_triangulate=True
for name,budget in [('desktop',55000),('mobile',24000)]:
    dec.ratio=budget/len(mesh.polygons)
    deps=bpy.context.evaluated_depsgraph_get()
    ev=obj.evaluated_get(deps)
    m=ev.to_mesh()
    def get(seq,attr,dims,dtype='f'):
        data=np.empty(len(seq)*dims,dtype=dtype)
        seq.foreach_get(attr,data)
        return data.reshape(-1,dims)
    ids=get(m.loops,'vertex_index',1,'i').ravel()
    assert len(ids)==len(m.polygons)*3
    coords=get(m.vertices,'co',3)
    normals=get(m.vertices,'normal',3)
    tex=get(m.uv_layers.active.uv,'vector',2)
    corners,which,idx=np.unique(np.column_stack((ids,tex)),axis=0,return_index=True,return_inverse=True)
    use=ids[which]
    np.savez(work/(name+'.npz'),p=coords[use],normals=normals[use],uv=tex[which],idx=idx)
    print(name,len(m.polygons),len(use),coords.min(axis=0),coords.max(axis=0),flush=True)
    ev.to_mesh_clear()

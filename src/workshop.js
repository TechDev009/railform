import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'

export const sides=[-1,1], pi=Math.PI
export function paint(name,color,metalness=.22,roughness=.34,opts={}){
  const m=new T.MeshStandardMaterial({color,metalness,roughness,side:T.DoubleSide,...opts})
  m.name=name
  return m
}
export const pearl=paint('Ceramic white',0xf6f6ef,.25,.26), navy=paint('Indigo',0x132944,.42,.28),
black=paint('Window frit',0x09111b,.32,.22), iron=paint('Chassis',0x27303b,.58,.49),
steel=paint('Machined steel',0xa6b0b8,.78,.31), alloy=paint('Aluminium',0xadb7bf,.52,.4),
rubber=paint('Gaskets',0x14191e,.1,.76), slate=paint('Service panels',0x495565,.45,.44),
glass=paint('Solar glass',0x15354a,.49,.13,{transparent:true,opacity:.83,depthWrite:false,side:T.FrontSide}),
visor=paint('Cockpit glass',0x10263b,.58,.20), saffron=paint('Saffron',0xff5815,.18,.26),
blue=paint('Ultramarine',0x1555c2), teal=paint('Malabar teal',0x00887e), gold=paint('Amber',0xffac29),
light=paint('Daylights',0xffffff,.1,.2,{emissive:0xc7efff,emissiveIntensity:2}),
red=paint('Marker',0xb4151d,.1,.2,{emissive:0x6b0301}),
trim=paint('Saloon panels',0xe4e0d6,.06,.64)
export const vec=p=>new T.Vector3(...p)
export function workshop(name){
  const train=new T.Group()
  train.name=name
  let current
  const parts=new Map()
  function section(title,joint){
    if(!parts.has(title))parts.set(title,new Map())
    current=parts.get(title)
    if(joint)current.joint=joint
  }
  function add(g,m,x=0,y=0,z=0,rot){
    if(rot instanceof T.Quaternion) g.applyQuaternion(rot)
    else if(rot) g.applyQuaternion(new T.Quaternion().setFromEuler(new T.Euler(...rot)))
    g.translate(x,y,z)
    if(!current.has(m))current.set(m,[])
    if(!g.index) g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
    current.get(m).push(g)
  }
  function box(m,x,y,z,w,h,d,r=0,rot){
    add(r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d),m,x,y,z,rot)
  }
  function rod(m,a,b,r,n=12,r2=r){
    const A=vec(a),B=vec(b),mid=A.clone().lerp(B,.5)
    add(new T.CylinderGeometry(r2,r,A.distanceTo(B),n),m,...mid.toArray(),
      new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.sub(A).normalize()))
  }
  function line(m,points,r,n=8){
    const path=new T.CatmullRomCurve3(points.map(vec))
    add(new T.TubeGeometry(path,Math.max(points.length*2,12),r,n),m)
  }
  function panel(m,x,y,z,w,h,d,r,rot){
    const shape=new T.Shape(),a=w/2,b=h/2
    shape.moveTo(-a+r,-b)
    shape.lineTo(a-r,-b);shape.quadraticCurveTo(a,-b,a,-b+r)
    shape.lineTo(a,b-r);shape.quadraticCurveTo(a,b,a-r,b)
    shape.lineTo(-a+r,b);shape.quadraticCurveTo(-a,b,-a,b-r)
    shape.lineTo(-a,-b+r);shape.quadraticCurveTo(-a,-b,-a+r,-b)
    add(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:5}).translate(0,0,-d/2),m,x,y,z,rot)
  }
  function ring(m,x,y,z,w,h,wi,hi,d,r){
    function rounded(path,width,height,k){
      const a=width/2,b=height/2
      path.moveTo(-a+k,-b)
      path.lineTo(a-k,-b);path.quadraticCurveTo(a,-b,a,-b+k)
      path.lineTo(a,b-k);path.quadraticCurveTo(a,b,a-k,b)
      path.lineTo(-a+k,b);path.quadraticCurveTo(-a,b,-a,b-k)
      path.lineTo(-a,-b+k);path.quadraticCurveTo(-a,-b,-a+k,-b)
      return path
    }
    const shape=rounded(new T.Shape(),w,h,Math.min(.029,r))
    shape.holes.push(rounded(new T.Path(),wi,hi,r))
    add(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:false,curveSegments:6}).translate(0,0,-d/2),m,x,y,z)
  }
  function grid(m,nu,nv,fn,flip=false){
    const p=[],uv=[],idx=[]
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
      p.push(...fn(i/nu,j/nv));uv.push(i/nu,j/nv)
      let a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1
      if(i<nu&&j<nv)idx.push(...(flip?[a,c,b,b,c,d]:[a,b,c,b,d,c]))
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3))
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    g.setIndex(idx);g.computeVertexNormals()
    // At a loft tip the final row converges. Borrow the adjacent face normal.
    const normal=g.attributes.normal
    for(let i=0;i<normal.count;i++){
      if(!normal.getX(i)&&!normal.getY(i)&&!normal.getZ(i)){
        const near=i>nu?i-nu-1:i+nu+1
        normal.setXYZ(i,normal.getX(near),normal.getY(near),normal.getZ(near))
      }
    }
    add(g,m)
  }
  function label(str,x,y,z,w,h,s,color='#10243a',bg='',font='Manrope',angle=0){
    const c=document.createElement('canvas')
    c.height=128;c.width=Math.ceil(128*w/h)
    const ctx=c.getContext('2d')
    if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,128)}
    ctx.font='bold 108px '+font+', Devanagari, sans-serif'
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
    ctx.fillText(str,c.width/2,65,c.width*.96)
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=8
    const ink=paint(str,0xffffff,.03,.55,{map:tex,alphaTest:.32,side:T.FrontSide})
    add(new T.PlaneGeometry(w,h),ink,x,y,z,[0,angle+(s<0?pi:0),0])
  }
  function finish(){
    for(const [name,entries] of parts){
      const group=new T.Group();group.name=name
      if(entries.joint)group.userData.joint=entries.joint
      for(const [mat,geos] of entries){
        const geo=mergeGeometries(geos)
        const mesh=new T.Mesh(geo,mat)
        mesh.name=name+' - '+mat.name;group.add(mesh)
      }
      train.add(group)
    }
    parts.clear()
    return train
  }
  return {box,rod,line,panel,ring,grid,label,section,finish}
}

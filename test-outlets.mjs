import {outletPlan} from './src/outlets.js'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {validateBytes} from 'gltf-validator'

for(const model of ['Vande-Vayu','Vande-Tara','Vande-Tara-Day']){
  const file=readFileSync('models/'+model+'.glb')
  const gltf=JSON.parse(file.subarray(20,20+file.readUInt32LE(12)))
  const binary=28+file.readUInt32LE(12)
  const sleeper=model.includes('Tara')
  const component=name=>{
    const node=gltf.nodes.find(part=>part.name===name)
    assert(node,name)
    return gltf.meshes[node.mesh].primitives[0]
  }
  const blades=component('Recessed cross-flow fans - Cross-flow blades')
  // Each cross-flow rotor has 18 rectangular blades with 12 triangles each.
  assert.equal(gltf.accessors[blades.indices].count/(18*36),12)
  const nozzles=new Set()
  function check(section,count){
    const schedule=outletPlan(sleeper).filter(port=>port.group===section)
    assert.equal(schedule.length,count)
    const jet=component(section+' vents - Nozzle opening')
    const coords=gltf.accessors[jet.attributes.POSITION]
    const view=gltf.bufferViews[coords.bufferView]
    const offset=binary+(view.byteOffset||0)+(coords.byteOffset||0)
    // Each nozzle throat is a capped 20-segment cylinder, batched by material.
    assert.equal(gltf.accessors[jet.indices].count,count*240)
    assert.equal(coords.componentType,5126)
    assert.equal(coords.count,count*124)
    for(let i=0;i<count;i++){
      const centre=[0,0,0]
      for(let v=0;v<124;v++)for(let a=0;a<3;a++){
        centre[a]+=file.readFloatLE(offset+(124*i+v)*(view.byteStride||12)+a*4)/124
      }
      const port=schedule[i]
      // The throat extends from 29 to 30 mm along the mounting normal at full depth.
      assert(port.point.every((v,j)=>Math.abs(v+port.normal[j]*.0295*port.depth-centre[j])<.001),port.id)
      nozzles.add(centre.map(x=>x.toFixed(3)).join(','))
    }
  }
  check('Seat',sleeper?64:85)
  if(sleeper){
    check('Side berth',16)
    check('Transverse berth',48)
    assert(gltf.animations?.length)
  }
  assert.equal(nozzles.size,sleeper?128:85)
  assert(!gltf.nodes.some(n=>/tank|pump|evaporative|cooler|heat exchanger/i.test(n.name)))
  const result=await validateBytes(new Uint8Array(file))
  console.log(model,nozzles.size,'distinct outlets, 12 rotors,',result.issues.numErrors,'errors,',result.issues.numWarnings,'warnings')
  assert.equal(result.issues.numErrors,0)
}

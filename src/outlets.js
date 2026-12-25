// Coach-local positions in metres. Numbering follows the plates on the racks
// and ladders. A place has separate daytime and overnight terminals in Tara.
export function outletPlan(sleep){
  const ports=[]
  const add=(group,zone,number,place,point,normal,reach,aim,depth=1)=>{
    const day=group==='Seat',id=(sleep?'SL':'2S')+'-'+(day?'S':'B')+String(number).padStart(2,'0')
    ports.push({id,group,zone,number,place,point,normal,reach,aim,depth,day})
  }
  if(!sleep){
    for(let row=0;row<17;row++){
      const x=-8.26+row*1.0325-.2
      for(const s of [-1,1]){
        const n=s>0?3:2,inner=-.205+s*.256,w=(1.45-s*inner)/n
        for(let i=0;i<n;i++)add('Seat',row+1,row*5+(s>0?3:1)+i,
          i===0?'Aisle':i===n-1?'Window':'Centre',[x,2.96,inner+s*(i+.5)*w],[0,-1,0],.67,[16,0])
      }
    }
  }else{
    for(let k=0;k<8;k++)for(const t of [-1,1]){
      const x=(k-3.5)*17.7/8,first=k*8+(t<0?1:4)
      for(let j=0;j<3;j++){
        add('Transverse berth',k+1,first+j,['Lower','Middle','Upper'][j],
          [x+t*1.004,[1.996,2.585,3.166][j],-1.395],[0,0,1],.71,[-t*23,-7])
        add('Seat',k+1,first+j,['Window','Centre','Aisle'][j],
          [x+t*.477,2.795,-.458+(j-1)*.62],[0,-1,0],.48,[t*18,0],.15)
      }
      add('Seat',k+1,k*8+(t<0?7:8),'Side',[x+t*.58,2.698,1.179],[0,-1,0],.4,[t*6,0],.15)
      add('Side berth',k+1,k*8+(t<0?8:7),t<0?'Side upper':'Side lower',
        [x+t*1.022,t<0?3.106:2.444,1.179],[-t,0,0],t<0?.7:1.12,[0,t<0?-6:-25])
    }
  }
  return ports
}

export function jetVector(port,aim=port.aim){
  const [a,b]=aim.map(angle=>Math.tan(angle*Math.PI/180))
  const [x,y,z]=port.normal
  const v=y?[a,y,b]:x?[x,b,a]:[a,b,z]
  const length=Math.hypot(...v)
  return v.map(d=>d/length)
}

export function inspectLink(port){
  return (port.id.startsWith('SL')?'Tara.html#sleep-':'Walkthrough.html#')+
    (port.day?'seat':'berth')+'-'+port.number
}

export function inspection(hash){
  const link=/^#(sleep-)?(fans|vents|seat-(\d+)|berth-(\d+))$/.exec(hash)
  if(!link)return null
  return {fan:link[2]==='fans',day:!!link[3],number:Number(link[3]||link[4])||null}
}

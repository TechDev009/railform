export const vehicles=[
  ['Aero','DTC','Driving trailer',44,'0','Studio.html#cab',
    'A streamlined driving cab and a 44-seat passenger saloon, inspired by the Vande Bharat and sized for Indian broad gauge.',
    'Two driving positions sit ahead of eleven rows of paired seats. The wraparound windscreen and recessed lights define the cab face. The trailer needs separate motor cars for traction.'],
  ['Neel','CC','AC chair car',64,'1','Neel.html',
    'A climate-controlled day coach with paired seats, deep blue upholstery and a clear central aisle.',
    'Sixteen rows of 2+2 seating give each passenger a window or aisle seat. Two roof units serve the sealed saloon. Blue entry surrounds distinguish Neel on the platform.'],
  ['Vayu','2S','Non-AC chair car',85,'2','Walkthrough.html',
    'A high-capacity day coach with bottom-opening windows, clear guards and a ducted fresh air system.',
    'Seventeen rows of 3+2 seats share a central aisle. Ash trim, jade upholstery and cinnamon headrests mark the seating zones. The lower sash rises 400 mm at the passenger’s shoulder.'],
  ['Kesar','1A','First AC',24,'sleep1','Kesar.html',
    'An overnight coach with private two-berth coupés, four-berth cabins and sliding doors.',
    'Four coupés alternate with four larger cabins. The sofa back folds beneath the upper bunk, exposing a 773 mm wide lower bed. A desk occupies the facing wall in each coupé.'],
  ['Raat','2A','AC two-tier',48,'sleep2','Raat.html',
    'Wide facing sofas and paired side seats convert into six sleeping places in each open bay.',
    'Eight bays each contain four transverse berths and a side pair. The main backrests park beneath the upper bunks. Across the aisle the side cushions slide together to form a bed.'],
  ['Nila','3A','AC three-tier',64,'sleep3','Nila.html',
    'A three-tier sleeper with folding middle berths, individual lights and a mineral blue interior.',
    'Eight bays each combine six transverse berths and two side berths. During conversion the head pads retract, then the back lifts into the middle bed. Each lower bench stays in place.'],
  ['Tara','SL','Non-AC sleeper',64,'sleep4','Tara.html',
    'A naturally ventilated sleeper with lower lift windows, powered fresh air and convertible three-tier bays.',
    'Sixteen opening windows, clear perforated guards and ducted airflow free the ceiling of hanging fans. Tara shares Nila’s eight-bay layout and 665 mm wide lower benches.']
].map(([name,code,role,count,key,walk,intro,detail])=>({
  name,code,role,count,key,walk,intro,detail,night:key.startsWith('sleep'),
  model:'models/Vande-'+name+'.glb'
}))

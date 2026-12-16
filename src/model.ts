export const models=[
 {series:'911',tag:['Timeless by design.','Unmistakable by nature.'],id:'carrera',name:'Carrera', specs:['3.0 L twin-turbo flat-six','394 PS','450 Nm','4.1 s','294 km/h','8-speed PDK','Rear-wheel drive'],paints:['Forest Green','Jet Black','Arctic Silver'],colors:['#16362a','#171819','#bec3c7'],details:[
 'The roof falls in one uninterrupted curve towards the rear. A narrow strip of light links the two tail lamps across the width of the car.',
 'A curved digital instrument cluster puts the tachometer in the centre. The compact drive mode switch sits within reach of your right thumb.',
 'Larger rear wheels fill the broad haunches and give the rear-driven Carrera its characteristic stance.']},
 {series:'911',tag:['Born on the track.','Built for the road.'],id:'gt3-rs',name:'GT3 RS', specs:['4.0 L naturally aspirated flat-six','525 PS','465 Nm','3.2 s','296 km/h','7-speed PDK','Rear-wheel drive'],paints:['White','Guards Red','Shark Blue'],colors:['#fff','#c72125','#006bc0'],details:[
 'The upper element of the swan-neck rear wing changes angle. On a straight, the drag reduction system flattens it to reduce resistance.',
 'Four rotary controls on the steering wheel let the driver adjust the chassis and differential in Track mode.',
 'Vents above the front wheels release pressure from the wheel arches. The openings behind them guide air out along the sides.']},
 {series:'718',name:'Cayman GT4 RS',id:'gt4-rs',tag:['Mid-engine balance.','A 9,000 rpm redline.'],specs:['4.0 L naturally aspirated flat-six','500 PS','450 Nm','3.4 s','315 km/h','7-speed PDK','Rear-wheel drive'],paints:['Shark Blue','Racing Yellow','White'],colors:['#007dc6','#f6cb15','#fff'],details:[
 'Swan-neck supports carry the wing from above, leaving the underside clear for the air flowing beneath it.',
 'Air intakes replace the rear quarter windows. From the driver’s seat you can hear the flat-six drawing air just behind your shoulders.',
 'A single central fastener holds each wheel in place. The vents above the front wheels help air escape from the arches.']},
 {series:'911',name:'Turbo S',id:'turbo-s',tag:['Twin turbos.','Four driven wheels.'],specs:['3.8 L twin-turbo flat-six','650 PS','800 Nm','2.7 s','330 km/h','8-speed PDK','All-wheel drive'],paints:['Chalk','Guards Red','Jet Black'],colors:['#bcbab4','#cc1721','#171717'],details:[
 'The rear wing moves in concert with the front spoiler to adjust the aerodynamic balance of the car.',
 'Turn the drive mode dial on the steering wheel to change how the throttle and eight-speed gearbox respond.',
 'The 2020 Turbo S pairs 20-inch front wheels with 21-inch rear wheels. The wider rear tyres help put the engine’s torque to work.']},
 {series:'918',name:'Spyder',id:'918-spyder',tag:['An open cockpit.','A V8 and two motors.'],specs:['4.6 L V8 plug-in hybrid','887 PS','1280 Nm','2.6 s','345 km/h','7-speed PDK','All-wheel drive'],paints:['Metallic Silver','Racing Green','Lava Orange'],colors:['#bbbfc3','#144832','#f45612'],details:[
 'Two exhaust outlets emerge above the engine, just behind the cockpit. Their short route keeps the hot exhaust away from the battery.',
 'The rising centre console brings the controls close to the driver. A steering-wheel switch selects how the V8 and electric motors work together.',
 'The front electric motor drives the front axle. At the rear, the V8 and a second motor deliver power through the dual-clutch gearbox.']}
]
export const wheels=['Silver','Satin Black']
export const labels=['Engine','Power','Torque','0–100 km/h','Top speed','Transmission','Drive']
export const titles=['Aerodynamics','Cockpit','Wheels']
export const params=new URLSearchParams(location.search)
export const initial=Math.max(0,models.findIndex(c=>c.id===params.get('model')))
export const valid=(n:number)=>Number.isInteger(n)&&n>=0&&n<6?n:0
export const memory:Record<number,string>={}
export function read(m:number){
 try{return localStorage.getItem('911-'+m)}catch{return memory[m]??null}
}
export function update(m:number,k:number,config=false){
 const url=new URL(location.href)
 url.search='?model='+models[m].id+(config?'&build='+k:'')
 history.replaceState(null,'',url)
 document.title='Porsche '+models[m].series+' '+models[m].name+' | Design Studio'
}


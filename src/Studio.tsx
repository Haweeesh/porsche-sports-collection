import {useState,useEffect,useRef} from 'react'
import {Download,Link2,RotateCcw,Bookmark} from 'lucide-react'
import {memory,models,wheels,read,update,params,initial,valid,labels} from './model'

export function Studio({m}:{m:number}){
 const car=models[m], saved=read(m)
 const [k,set]=useState(valid(Number(m===initial&&params.has('build')?params.get('build'):saved??0)))
 const [note,message]=useState('')
 const pic=useRef<HTMLImageElement>(null)
 const paint=Math.floor(k/2),wheel=(Number(m===1)+k)%2, desc=car.paints[paint]+' / '+wheels[wheel]+' wheels'
 useEffect(()=>{if(params.has('build')&&m===initial)document.getElementById('configure')?.scrollIntoView({behavior:'instant'})},[])
 function choose(n:number){set(n);message('');update(m,n,true)}
 async function pdf(){
 try{
 const img=pic.current!
 await img.decode()
 const canvas=document.createElement('canvas')
 canvas.width=1500;canvas.height=750
 canvas.getContext('2d')!.drawImage(img,0,0)
 const {jsPDF}=await import('jspdf')
 const doc=new jsPDF()
 doc.setFillColor(22,43,37).rect(0,0,210,297,'F')
 doc.setTextColor(248,246,235).setFontSize(12).text('PORSCHE     /     MY BUILD',16,21)
 doc.setFontSize(32).text(car.series+' '+car.name,16,43)
 doc.addImage(canvas.toDataURL('image/jpeg',.94),'JPEG',16,55,178,89)
 doc.setFontSize(17).text(desc,16,161)
 doc.setFontSize(11)
 labels.forEach((l,i)=>{doc.text(l,16,181+i*12);doc.text(car.specs[i],194,181+i*12,{align:'right'})})
 doc.text('Independent concept. Illustrative finishes only.',16,282)
 doc.save((car.id.startsWith(car.series)?car.id:car.series+'-'+car.id)+'.pdf')
 message('PDF ready.')
 }catch{message('Unable to export. Wait for the preview to load and try again.')}
 }
 return <section id="configure"><small>Configuration studio</small><h2>Make it yours.</h2>
 <div className="studio"><img loading="lazy" width="1500" height="750" ref={pic} src={'/v'+m+k+'.webp'} alt={car.name+' in '+desc}/>
 <div><h3>{car.series} {car.name}</h3><p>Paint · {car.paints[paint]}</p>
 <div className="flex gap-4">{car.colors.map((c,i)=><button key={c} className="swatch" aria-label={car.paints[i]} aria-pressed={paint===i} style={{backgroundColor:c}} onClick={()=>choose(i*2+k%2)}/>)}</div>
 <p>Wheel finish</p><div className="flex gap-2">{wheels.map((w,i)=><button className="finish" aria-pressed={wheel===i} key={w} onClick={()=>choose(paint*2+(i^Number(m===1)))}>{w}</button>)}</div>
 <div className="actions"><button onClick={()=>{try{localStorage.setItem('911-'+m,String(k));message('Build saved on this device.')}catch{memory[m]=String(k);message('Saved for this tab until reload. Share a link to keep this build.')}}}><Bookmark/>Save build</button>
 <button onClick={async()=>{update(m,k,true);const url=location.href.split('#')[0]+'#configure';try{await navigator.clipboard.writeText(url);message('Build link copied.')}catch{message(url)}}}><Link2/>Share</button>
 <button onClick={pdf}><Download/>PDF</button><button onClick={()=>choose(0)}><RotateCcw/>Reset</button></div>
 <p role="status">{note||'Illustrative colours and finishes.'}</p></div></div></section>
}





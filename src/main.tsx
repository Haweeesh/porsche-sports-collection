import type {MouseEvent} from 'react'
import {createRoot} from 'react-dom/client'
import {useState,useRef,useEffect} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight,ArrowDown,Menu,X,Plus,Minus,SlidersHorizontal} from 'lucide-react'
import {gsap} from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {models,initial,labels,titles,update,params} from './model'
import {Studio} from './Studio'
import '@fontsource-variable/manrope'
import '@fontsource/allura/latin-400.css'
import '@fontsource/anton/latin-400.css'
import './style.css'
gsap.registerPlugin(ScrollTrigger)
function Logo(){return <a href="#overview" aria-label="Porsche home"><svg className="brand" viewBox="0 0 230 18" fill="none" stroke="currentColor" strokeWidth="3.6"><path d="M2 18V2H28V9H2 M36 2H62V16H36Z M70 18V2H96V9H70 M91 9L97 17 M131 2H105V9H130V16H103 M164 2H138V16H164 M171 0V18 M171 9H196 M196 0V18 M230 2H204V16H230 M204 9H230"/></svg></a>}
function App(){
 const [m,setModel]=useState(initial),[menu,toggle]=useState(false),[idx,index]=useState(0),[zoom,magnify]=useState(false)
 const [pinned,setPinned]=useState(false)
 const [active,setActive]=useState('overview')
 useEffect(()=>{
   const sections=Array.from(document.querySelectorAll<HTMLElement>('main > section'))
   function syncNavigation(){
     setPinned(window.scrollY>12)
     const visible=sections.filter(section=>section.getBoundingClientRect().top<=90)
     setActive(visible.at(-1)?.id??'overview')
   }
   syncNavigation()
   window.addEventListener('scroll',syncNavigation,{passive:true})
   window.addEventListener('resize',syncNavigation)
   return ()=>{
     window.removeEventListener('scroll',syncNavigation)
     window.removeEventListener('resize',syncNavigation)
   }
 },[])
 const dialog=useRef<HTMLDialogElement>(null),touch=useRef(0)
 const car=models[m], photos=['/'+m+'.webp',...titles.map((_,i)=>'/'+m+'d'+i+'.webp'),'/v'+m+'0.webp'],names=[car.series+' '+car.name,...titles,'Side profile']
 function open(i:number){index((i+5)%5);magnify(false);dialog.current?.showModal()}
 function revealDetail(event:MouseEvent<HTMLButtonElement>,i:number){
   const panel=dialog.current!
   const rect=event.currentTarget.getBoundingClientRect()
   const x=event.detail ? event.clientX : rect.left+rect.width/2
   const y=event.detail ? event.clientY : rect.top+rect.height/2
   panel.style.setProperty('--tap-x',x+'px')
   panel.style.setProperty('--tap-y',y+'px')
   panel.classList.add('reveal')
   open(i)
 }
 function switchCar(n:number){toggle(false);setModel(n);params.delete('build');history.replaceState(null,'',location.pathname);update(n,0);window.scrollTo({top:0,behavior:'instant'})}
 useEffect(()=>{
 document.title='Porsche '+car.series+' '+car.name+' | Design Studio'
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const ctx=gsap.context(()=>{
 gsap.from('.intro,.copy',{y:12,opacity:.85,stagger:.1,duration:.65})
 gsap.to('.photo',{yPercent:4,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})
 gsap.utils.toArray<HTMLElement>('.counter').forEach(el=>{const obj={n:0},end=parseInt(el.innerText);gsap.to(obj,{n:end,duration:1,scrollTrigger:{trigger:el},onUpdate:()=>{el.innerText=String(Math.round(obj.n))}})})
 })
 return ()=>ctx.revert()
 },[m])
 return <main className={m===1?'rs':m>1?'collection '+car.id:''}>
 <header className={pinned?'pinned':''} onKeyDown={e=>{if(e.key==='Escape')toggle(false)}} onClick={e=>{if((e.target as Element).closest('a'))toggle(false)}}><Logo/><nav className={menu?'show':''}>{['Overview','Design','Engineering','Gallery'].map(n=><a key={n} aria-current={active===n.toLowerCase()?'location':undefined} href={'#'+n.toLowerCase()}>{n}</a>)}<label className="models" onClick={e=>e.stopPropagation()}>Models <span aria-hidden="true">⌄</span><select aria-label="Models" value={m} onChange={e=>switchCar(+e.target.value)}>{models.map((c,i)=><option key={c.id} value={i}>{c.series} {c.name}</option>)}</select></label></nav>
 <a className="outlineBtn" href="#configure" aria-current={active==="configure"?"location":undefined}><SlidersHorizontal size={16}/>Configure</a>
 <button className="mobile" aria-label="Menu" aria-expanded={menu} onClick={()=>toggle(!menu)}>{menu?<X/>:<Menu/>}</button></header>
 <div className="hero" id="overview">
 <picture key={m} className="photo"><source media="(max-width:600px)" srcSet={'/'+m+'-sm.webp'}/><img fetchPriority="high" src={photos[0]} alt={car.paints[0]+' Porsche '+names[0]}/></picture>
 <div className="intro"><h1 aria-live="polite">{car.series} <em>{car.name}</em></h1></div>
 <div className="copy"><p>{car.tag[0]}<br/>{car.tag[1]}</p>
 <a className="cta" href="#design">Explore model <ArrowDown size={18}/></a></div>
 <div className="rail"><div className="metrics">{[3,4,1].map(i=><div key={i}><b>{car.specs[i].split(' ')[0]} <span>{car.specs[i].split(' ')[1]}</span></b><small>{labels[i]}</small></div>)}</div>
 <div className="pager"><button aria-label="Previous model" onClick={()=>switchCar((m+models.length-1)%models.length)}><ArrowLeft/></button><span>0{m+1}</span><i/><span>0{models.length}</span><button aria-label="Next model" onClick={()=>switchCar((m+1)%models.length)}><ArrowRight/></button></div></div>
 </div>
 <section id="design"><small>{car.series} {car.name} / Design</small><h2>In the details.</h2>
 <div className="cards">{titles.map((t,i)=><button key={t} aria-haspopup="dialog" onClick={e=>revealDetail(e,i+1)}><span className="frame"><img loading="lazy" src={photos[i+1]} alt=""/></span><strong>{t}<ArrowUpRight/></strong></button>)}</div></section>
 <section id="engineering" key={m}><small>Engineering</small><h2>Performance in numbers.</h2>
 <div className="numbers">{[1,2,4].map(i=><div key={i}><small>{labels[i]}</small><div><span className="counter">{car.specs[i].split(' ')[0]}</span> {car.specs[i].split(' ')[1]}</div></div>)}</div>
 <div className="compare" role="region" aria-label="Model comparison" tabIndex={0}><table><thead><tr><th>Compare</th>{models.map((c,j)=><th key={c.id}><button aria-pressed={j===m} onClick={()=>switchCar(j)}>{c.series} {c.name} ↗</button></th>)}</tr></thead><tbody>{labels.map((l,i)=><tr key={l}><th>{l}</th>{models.map(c=><td key={c.id}>{c.specs[i]}</td>)}</tr>)}</tbody></table></div><p className="technical">Turbo S figures refer to the 2020 Coupé. Spyder torque is the peak crankshaft equivalent of the hybrid system.</p></section>
 <section id="gallery"><small>Gallery</small><h2>{car.series} {car.name}</h2><div className="gallery">{photos.map((src,i)=><button key={src} onClick={()=>open(i)}><img loading="lazy" src={src} alt={names[i]}/></button>)}</div></section>
 <Studio m={m} key={car.id}/>
 <footer><Logo/><a href="#overview">Back to top ↑</a><a href="https://www.porsche.com/">Porsche.com ↗</a><p>Independent design concept. Unaffiliated with Porsche AG. AI-generated imagery. European specifications may vary by model year and market.</p></footer>
 <dialog ref={dialog} onClose={e=>e.currentTarget.classList.remove('reveal')} aria-label={names[idx]} aria-describedby="photo-info" onKeyDown={e=>{if(e.key==='ArrowRight')open(idx+1);if(e.key==='ArrowLeft')open(idx-1)}}>
 <div className="tools"><button aria-label="Zoom" onClick={()=>magnify(!zoom)}>{zoom?<Minus/>:<Plus/>}</button><button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></div>
 <div className="viewer" key={idx} onTouchStart={e=>touch.current=e.touches[0].clientX} onTouchEnd={e=>{const d=e.changedTouches[0].clientX-touch.current;if(!zoom&&Math.abs(d)>50)open(idx-Math.sign(d))}}><img className={zoom?'zoom':''} src={photos[idx]} onClick={()=>magnify(!zoom)} alt={names[idx]}/></div>
 <div className="description" aria-live="polite"><small>{car.series} {car.name} · 0{idx+1} / 05</small><h3>{names[idx]}</h3>
 <p id="photo-info">{car.details[idx-1]??(idx===0?car.tag.join(" "):car.paints[0]+" · "+car.specs[0])}</p>
 <div className="controls"><button aria-label="Previous photo" onClick={()=>open(idx-1)}><ArrowLeft/></button><button aria-label="Next photo" onClick={()=>open(idx+1)}><ArrowRight/></button></div>
 </div></dialog>
 </main>
}
createRoot(document.getElementById('root')!).render(<App/>)


import {useEffect,useState} from 'react'
import {Link,NavLink,useLocation} from 'react-router-dom'
import {FiArrowRight,FiMenu,FiX} from 'react-icons/fi'
import {FaFacebook} from 'react-icons/fa'
import {company,services} from './data'
export const nav=[['/','Home'],['/about','About Us'],['/services','Services'],['/projects','Projects'],['/team','Our Team'],['/contact','Contact']]
export function Page({title,description,children}){
 useEffect(()=>{document.title=`${title} | Earthworks Consulting`;document.querySelector('meta[name=description]').content=description},[title,description])
 return <main className="page">{children}</main>}
export function Header(){
 const [open,setOpen]=useState(false),{pathname}=useLocation()
 useEffect(()=>{setOpen(false);window.scrollTo(0,0)},[pathname])
 return <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white"><div className="wrap flex h-20 items-center justify-between">
  <Link to="/"><img src="/img/logo.png" alt="Earthworks Consulting home" className="h-14"/></Link>
  <button className="lg:hidden p-2 text-2xl" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Menu">{open?<FiX/>:<FiMenu/>}</button>
  <nav className={`${open?'flex':'hidden'} absolute inset-x-0 top-20 flex-col gap-4 bg-white p-5 shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-8 lg:p-0 lg:shadow-none`}>
   {nav.slice(0,5).map(([to,l])=><NavLink key={to} to={to} className={({isActive})=>`font-bold hover:text-leaf ${isActive?'text-indigo underline decoration-leaf decoration-2 underline-offset-8':''}`}>{l}</NavLink>)}
   <Link to="/contact" className="btn text-center">Contact Us</Link></nav></div></header>}
export const More=({to,children})=><Link to={to} className="group mt-6 inline-flex items-center gap-3 font-bold text-leaf">{children}<FiArrowRight className="transition-transform group-hover:translate-x-2"/></Link>
export const Photo=({name,alt,className=''})=>name?<img src={`/img/${name}.jpg`} alt={alt} loading="lazy" decoding="async" className={`w-full rounded-card object-cover ${className}`}/>:<div className={`grid w-full place-items-center rounded-card bg-indigo/10 text-indigo ${className}`}>Project photograph to follow</div>
export const Capabilities=()=><div className="space-y-16 md:space-y-28">{services.map((s,i)=><article key={s.slug} className="grid items-center gap-8 md:grid-cols-12 md:gap-14">
 <div className={`md:col-span-7 ${i%2?'md:order-2':''}`}><Photo name={s.image} alt={s.title} className="aspect-[3/2]"/></div>
 <div className="md:col-span-5"><h3 className="!text-2xl md:!text-3xl">{s.title}</h3><p className="mt-4 text-lg leading-relaxed">{s.summary}</p><More to={`/services/${s.slug}`}>Explore our capabilities</More></div></article>)}</div>
export const Cards=({items})=><div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">{items.map(p=><article key={p.slug}><Photo name={p.image} alt={p.title} className="aspect-[4/3]"/><p className="mt-4 text-sm text-neutral-600">{p.sector} in {p.location}</p><h3 className="mt-1">{p.title}</h3><p className="mt-2">{p.summary}</p><More to={`/projects/${p.slug}`}>View project</More></article>)}</div>
export const Banner=({title,text})=><div className="bg-indigo text-white"><div className="wrap py-16 md:py-24"><h1 className="!text-white max-w-3xl">{title}</h1>{text&&<p className="mt-5 max-w-2xl text-lg">{text}</p>}</div></div>
export const CTA=()=><section className="bg-indigo text-white section"><div className="wrap"><h2 className="!text-white">Planning a project? Let’s make it sustainable.</h2><p className="my-5 max-w-xl">Tell us about your site and the approvals or support you need.</p><Link to="/contact" className="btn !bg-white !text-indigo">Contact Us</Link></div></section>
export const Footer=()=><footer className="border-t-4 border-leaf bg-mist"><div className="wrap grid gap-10 py-14 md:grid-cols-4">
 <div><img src="/img/logo.png" alt="Earthworks Consulting" className="h-20"/><p className="mt-4">Environmental assessment, compliance and sustainability consultancy in Maseru.</p></div>
 {[['Explore',nav],['Services',services.map(s=>[`/services/${s.slug}`,s.title])]].map(([h,l])=><div key={h}><h3>{h}</h3><ul className="mt-4 space-y-2">{l.map(([to,t])=><li key={to}><Link to={to} className="hover:text-leaf">{t}</Link></li>)}</ul></div>)}
 <address className="not-italic space-y-2"><h3>Contact</h3>{company.phones.map(p=><a className="block" key={p} href={`tel:${p.replace(/ /g,'')}`}>{p}</a>)}<a className="block break-all" href={`mailto:${company.email}`}>{company.email}</a><p>{company.address}</p><a className="inline-flex items-center gap-2" href={company.facebook} target="_blank" rel="noreferrer"><FaFacebook/>Facebook</a></address></div>
 <p className="wrap pb-6 text-sm">© {new Date().getFullYear()} Earthworks Consulting</p></footer>

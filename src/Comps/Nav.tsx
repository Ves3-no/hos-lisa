import { Link, NavLink } from "react-router-dom"
import { motion } from "motion/react"
import logo from "/logo.jpg"

export default function Main({setCartIsOpen, cartIsOpen}: {setCartIsOpen: any, cartIsOpen: boolean}){
    const pageLink = ({isActive}: {isActive: boolean}) => `text-xs font-semibold uppercase tracking-[0.13em] transition-colors ${isActive ? "text-[#344034] underline decoration-[#a6a894] underline-offset-[9px]" : "text-[#85877f] hover:text-[#344034]"}`
    return(
        <header className="border-b border-[#dcd9d0] bg-[#f8f7f2]">
            <nav aria-label="Hovednavigasjon" className="mx-auto grid min-h-[76px] max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-2 sm:grid-cols-[1fr_auto_1fr] sm:px-8 lg:px-12">
                <Link to="/" aria-label="Hos Lisa – hjem" className="flex items-center gap-3"><img src={logo} alt="" className="h-10 w-10 object-cover"/><span className="font-heading text-xl tracking-tight text-[#344034]">Hos Lisa</span></Link>
                <div className="col-span-2 row-start-2 flex items-center justify-center gap-7 border-t border-[#e6e3da] pt-2.5 sm:col-span-1 sm:row-start-1 sm:border-0 sm:pt-0 sm:gap-8"><NavLink to="/" end onClick={()=>setCartIsOpen(false)} className={pageLink}>Hjem</NavLink><NavLink to="/Products" onClick={()=>setCartIsOpen(false)} className={pageLink}>Produkter</NavLink></div>
                <div className="flex items-center justify-end gap-2 sm:gap-4"><a href="https://www.instagram.com/hos.liisa/" target="_blank" rel="noreferrer" aria-label="Hos Lisa på Instagram" className="inline-flex h-9 w-9 items-center justify-center text-[#4e5b49] transition-colors hover:text-[#344034]"><svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/></svg></a><motion.button type="button" onClick={()=>setCartIsOpen(!cartIsOpen)} whileTap={{scale: 0.98}} className={`inline-flex min-h-10 items-center gap-2 border border-[#4e5b49] px-3 text-xs font-semibold uppercase tracking-[0.08em] transition-colors ${cartIsOpen ? "bg-[#344034] text-white" : "bg-[#4e5b49] text-white hover:bg-[#344034]"}`}><svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span>Kurv</span></motion.button></div>
            </nav>
        </header>
    )
}

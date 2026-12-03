import { useEffect } from "react"
import { Link } from "react-router-dom"
import { motion } from "motion/react"

export default function Main(){
    useEffect(()=>{localStorage.removeItem("Cart")}, [])
    return(
        <main className="flex min-h-[82vh] flex-col items-center justify-center px-6 py-24 text-center">
            <motion.div initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} transition={{duration: 0.45}} className="flex max-w-xl flex-col items-center"><span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#edf0e9] text-2xl text-[#4e5b49]">✓</span><p className="mt-7 text-xs font-semibold uppercase tracking-[0.23em] text-[#7a806f]">Tusen takk</p><h1 className="mt-3 font-heading text-4xl text-[#344034] sm:text-5xl">Bestillingen din er mottatt</h1><p className="mt-5 leading-7 text-[#62665d]">Du får ordrebekreftelse og sporingsnummer på e-post når pakken er på vei.</p><p className="mt-3 text-sm text-[#73776d]">Spørsmål? <a className="font-medium text-[#4e5b49] underline underline-offset-4" href="mailto:info@hoslisa.com">Ta kontakt med oss</a></p><Link to="/Products" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#4e5b49] px-7 text-sm font-medium text-white transition-colors hover:bg-[#394637]">Se flere vesker</Link></motion.div>
        </main>
    )
}

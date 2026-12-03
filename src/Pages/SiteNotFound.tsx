import { Link } from "react-router-dom"
import { motion } from "motion/react"

export default function Main(){
    return <main className="flex min-h-[75vh] flex-col items-center justify-center px-6 py-24 text-center"><motion.p initial={{opacity: 0}} animate={{opacity: 1}} className="text-xs font-semibold uppercase tracking-[0.24em] text-[#7a806f]">404 · Siden finnes ikke</motion.p><h1 className="mt-5 max-w-2xl font-heading text-4xl leading-tight text-[#344034] sm:text-6xl">Det ser ut som vesken har gått en annen vei</h1><p className="mt-5 max-w-md leading-7 text-[#62665d]">Lenken kan være feil, eller siden har flyttet på seg.</p><Link to="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-[#4e5b49] px-7 text-sm font-medium text-white transition-colors hover:bg-[#394637]">Tilbake til forsiden</Link></main>
}

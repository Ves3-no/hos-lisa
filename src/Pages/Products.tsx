import type { product } from "../types";
import ProductCard from "../Comps/ProductCard"
import { motion } from "motion/react"

export default function Main({Products, addToCart }: {Products: product[] | undefined, addToCart: any}){
    return(
        <main className="min-h-[70vh] bg-[#f8f7f2] pb-20 pt-7 text-[#242620] sm:pt-10">
            <section id="Collection" className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
                <motion.header initial={{opacity: 0, y: 18}} animate={{opacity: 1, y: 0}} className="grid grid-cols-1 items-end gap-6 border-b border-[#d8d6cc] pb-8 md:grid-cols-[1fr_auto] md:pb-10"><div><p className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#9a654e]">HL—02 / Veskeoversikt</p><h1 className="font-heading text-4xl leading-[1.02] tracking-[-0.035em] text-[#344034] sm:text-5xl md:text-6xl">Alle vesker</h1></div><p className="max-w-xs text-sm leading-6 text-[#62665d]">Hvert stykke stoff blir til en egen veske. Finn din — og legg navnet ditt til på innsiden.</p></motion.header>
                {Products?.length ? <div className="grid grid-cols-1 gap-x-6 gap-y-10 pt-7 sm:grid-cols-2 lg:gap-x-10 lg:gap-y-14">{Products.map((prod, index)=><ProductCard key={prod.id} product={prod} index={index} addToCart={addToCart}/>)}</div> : <div className="border-b border-[#d8d6cc] py-20 text-center"><p className="font-heading text-2xl text-[#344034]">Vi gjør klart nye vesker</p><p className="mt-2 text-sm text-[#73776d]">Sjekk innom igjen litt senere.</p></div>}
            </section>
        </main>
    )
}

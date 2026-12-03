import type { product } from "../types";
import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function Main({product, index, addToCart} : {product: product, index:number, addToCart: any}){
    const inStock = Number(product.stock) > 0
    return(
        <motion.article initial={{opacity: 0, y: 22}} whileInView={{opacity: 1, y: 0}} viewport={{once: true, amount: 0.15}} transition={{duration: 0.42, delay: Math.min(index % 3 * 0.07, 0.14)}} className="group min-w-0 border-b border-[#d8d6cc] bg-[#f8f7f2] pb-4">
            <Link to={`/Product?id=${product.id}`} aria-label={`Se ${product.name}`} className="relative block aspect-[4/4.65] overflow-hidden bg-[#e8e4dc]"><motion.img loading="lazy" whileHover={{scale: 1.025}} transition={{duration: 0.45, ease: "easeOut"}} src={product.image_url ?? ""} alt={product.name} className="h-full w-full object-cover"/>{!inStock && <span className="absolute left-3 top-3 bg-[#f8f7f2] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#62665d]">Utsolgt</span>}</Link>
            <div className="flex items-start justify-between gap-3 pt-4"><div><p className="mb-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#8d7668]">Håndlaget hos Lisa</p><Link to={`/Product?id=${product.id}`} className="font-heading text-xl leading-tight text-[#344034] decoration-[#a7aa9b] underline-offset-4 hover:underline sm:text-2xl">{product.name}</Link></div><p className="pt-1 text-sm tabular-nums text-[#344034]">{product.price} <span className="text-[#73766b]">kr</span></p></div>
            <div className="mt-4 flex min-w-0 items-center gap-2"><Link to={`/Product?id=${product.id}`} className="inline-flex min-h-10 min-w-0 flex-1 items-center gap-1 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.09em] text-[#666a60] hover:text-[#344034]">Produktdetaljer <span aria-hidden="true">↗</span></Link><motion.button type="button" disabled={!inStock} onClick={()=>addToCart(product, 1, false, "")} whileTap={inStock ? {scale: 0.98} : {}} className={`min-h-10 shrink-0 whitespace-nowrap px-3 text-[10px] font-semibold uppercase tracking-[0.05em] transition-colors ${inStock ? "bg-[#4e5b49] text-white hover:bg-[#344034]" : "cursor-not-allowed bg-[#e7e5de] text-[#85877f]"}`}>{inStock ? <>Legg i kurv <span aria-hidden="true">+</span></> : "Utsolgt"}</motion.button></div>
        </motion.article>
    )
}

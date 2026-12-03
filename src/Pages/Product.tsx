import { Link, useSearchParams } from "react-router-dom";
import type { product } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";
import ProductCard from "../Comps/ProductCard";

export default function Main({Products, addToCart}: {Products: product[], addToCart: any}){
    const [searchParams] = useSearchParams();
    const [currentImage, setCurrentImage] = useState<string>()
    const [count, setNumber] = useState<number>(1)
    const [wantsIngravedName, setWantsIngravedName] = useState<boolean>(false)
    const [name, setName] = useState<string | undefined>(undefined)

    const productId = searchParams.get("id")
    const currentProduct = Products.find((item) => item.id === productId)
    const relatedProducts = Products.filter((item) => item.id !== productId).slice(0, 3)
    const productImages = currentProduct ? [currentProduct.image_url, currentProduct.image_url_1, currentProduct.image_url_2].filter((image): image is string => Boolean(image)) : []
    useEffect(()=>{setCurrentImage(undefined); setName(undefined); setWantsIngravedName(false); setNumber(1)}, [productId])
    const inStock = Number(currentProduct?.stock) > 0

    if (!currentProduct) return <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-start justify-center px-6 pt-24"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#727766]">Hos Lisa · produktarkiv</p><h1 className="mt-4 font-heading text-4xl text-[#344034]">{Products.length === 0 ? "Henter produktet …" : "Vi fant ikke denne vesken"}</h1><p className="mt-3 text-sm leading-6 text-[#62665d]">{Products.length === 0 ? "Et lite øyeblikk mens vi finner fram." : "Produktet kan være tatt ut av utvalget."}</p>{Products.length > 0 && <Link to="/Products" className="mt-6 border-b border-[#4e5b49] pb-1 text-sm font-semibold text-[#4e5b49]">Tilbake til alle produktene <span aria-hidden="true">→</span></Link>}</main>

    return(
        <main className="min-h-[75vh] bg-[#fbfaf7] px-5 pb-20 pt-8 text-[#272a24] sm:pt-10 md:px-10">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
                <div><div className="relative aspect-[4/4.6] overflow-hidden bg-[#f0eee8]">{(currentImage || currentProduct.image_url) && <motion.img key={currentImage || currentProduct.image_url} initial={{opacity: 0}} animate={{opacity: 1}} transition={{duration: 0.25}} src={currentImage || currentProduct.image_url || ""} alt={currentProduct.name} className="h-full w-full object-cover"/>}{!inStock && <span className="absolute left-4 top-4 bg-white/90 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#62665d]">Utsolgt</span>}</div><div className="mt-3 grid grid-cols-4 gap-3">{productImages.map((img, index)=><button key={`${img}-${index}`} type="button" aria-label={`Vis produktbilde ${index + 1}`} onClick={()=>setCurrentImage(img)} className={`aspect-square overflow-hidden bg-[#f0eee8] transition-opacity hover:opacity-80 ${currentImage === img ? "ring-2 ring-[#4e5b49] ring-offset-2" : ""}`}><img loading="lazy" src={img} alt={`${currentProduct.name}, bilde ${index + 1}`} className="h-full w-full object-cover"/></button>)}</div></div>
                <div className="lg:sticky lg:top-32 lg:self-start">
                    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#7a806f]">Håndlaget i Trondheim</p><h1 className="font-heading text-5xl leading-tight text-[#344034] md:text-6xl">{currentProduct.name}</h1><p className="mt-4 text-lg text-[#4e5b49]">{currentProduct.price} kr</p>
                    <div className="mt-7 border-y border-[#e4e1da] py-6"><h2 className="font-heading text-xl text-[#344034]">Om vesken</h2><p className="mt-3 whitespace-pre-line leading-7 text-[#62665d]">{currentProduct.description}</p></div>
                    <div className="mt-6 rounded-2xl border border-[#dfe1d9] bg-white p-5">
                        <label className="flex cursor-pointer items-start gap-3"><input type="checkbox" checked={wantsIngravedName} onChange={(e)=> setWantsIngravedName(e.target.checked)} className="mt-1 h-4 w-4 accent-[#4e5b49]"/><span><span className="block text-sm font-semibold text-[#344034]">Legg til personlig brodering</span><span className="mt-1 block text-xs leading-5 text-[#73776d]">Navnet ditt broderes på innsiden av vesken · +49 kr</span></span></label>
                        <AnimatePresence>{wantsIngravedName && <motion.input value={name} onChange={(e)=> {setName(e.currentTarget.value)}} key="engraved-input" initial={{opacity: 0, height: 0, y: -6}} animate={{opacity: 1, height: 44, y: 0}} exit={{opacity: 0, height: 0, y: -6}} type="text" placeholder="Skriv inn navnet" className="mt-4 w-full rounded-xl border border-[#dfe1d9] bg-[#fbfaf7] px-4 text-sm text-[#344034] outline-none transition focus:border-[#4e5b49] focus:ring-2 focus:ring-[#4e5b49]/15"/>}</AnimatePresence>
                    </div>
                    <div className="mt-6 flex items-end gap-4"><label className="flex flex-col gap-2 text-xs font-medium text-[#62665d]" htmlFor="product-count">Antall<input id="product-count" type="number" min="1" value={count} onChange={(e)=> setNumber(Number(e.currentTarget.value))} className="h-12 w-24 border border-[#d9dbd3] bg-white px-4 text-center text-sm text-[#344034] outline-none focus:border-[#4e5b49]"/></label><motion.button disabled={!inStock} onClick={()=>{ addToCart(currentProduct, count, wantsIngravedName, wantsIngravedName ? name : "")}} whileHover={inStock ? {y: -1} : {}} whileTap={inStock ? {scale: 0.98} : {}} className={`h-12 flex-1 px-6 text-sm font-medium transition-colors ${inStock ? "bg-[#4e5b49] text-white hover:bg-[#394637]" : "cursor-not-allowed bg-[#e8e8e4] text-[#85877f]"}`}>{inStock ? "Legg i handlekurv" : "Utsolgt"}</motion.button></div>
                    <p className="mt-3 text-xs text-[#73776d]">{inStock ? "På lager · sydd for hånd på bestilling" : "Denne vesken er for øyeblikket utsolgt"}</p>
                    <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#e4e1da] pt-6 sm:grid-cols-3 sm:gap-3"><div className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center"><span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#edf0e9] text-[#4e5b49]">♡</span><div><p className="text-xs font-semibold text-[#4b5047]">Håndlaget i Trondheim</p><p className="mt-1 text-xs leading-5 text-[#73776d]">Vesken sys én om gangen hos Lisa.</p></div></div><div className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center"><span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#edf0e9] text-[#4e5b49]">⌂</span><div><p className="text-xs font-semibold text-[#4b5047]">Laget i små opplag</p><p className="mt-1 text-xs leading-5 text-[#73776d]">Hver veske har sitt eget stoff og uttrykk.</p></div></div><div className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center"><span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#edf0e9] text-[#4e5b49]">↗</span><div><p className="text-xs font-semibold text-[#4b5047]">Trygg betaling</p><p className="mt-1 text-xs leading-5 text-[#73776d]">Betal enkelt og sikkert med Stripe.</p></div></div></div>
                </div>
            </div>
            {relatedProducts.length > 0 && <section className="mx-auto mt-16 max-w-6xl border-t border-[#e4e1da] px-5 pt-10 md:mt-24 md:px-0 md:pt-14"><div className="mb-6 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#9a654e]">Fra sybordet</p><h2 className="font-heading text-3xl text-[#344034] sm:text-4xl">Flere vesker fra Lisa</h2></div><Link to="/Products" className="border-b border-[#a7aa9b] pb-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#4e5b49]">Se hele utvalget <span aria-hidden="true">↗</span></Link></div><div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">{relatedProducts.map((product, index)=><ProductCard key={product.id} product={product} index={index} addToCart={addToCart}/>)}</div></section>}
        </main>
    )
}

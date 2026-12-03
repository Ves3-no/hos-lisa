import { useEffect, useState } from "react";
import type { product } from "../types";
import { motion } from "motion/react";

type image = {index: number, url: string, isPlaceHolder: boolean}

export default function Main({product, setCurrentProductInEdit, addProductImage}: {product: product, setCurrentProductInEdit: any, addProductImage: any}){
    const [images, setImages] = useState<image[]>([])
    const [currentImage, setCurrentImage] = useState<image>()
    useEffect(()=>{
        const nextImages: image[] = [
            {index: 0, url: product.image_url ?? "", isPlaceHolder: !product.image_url},
            {index: 1, url: product.image_url_1 ?? "", isPlaceHolder: !product.image_url_1},
            {index: 2, url: product.image_url_2 ?? "", isPlaceHolder: !product.image_url_2}
        ]
        setImages(nextImages)
        setCurrentImage(nextImages[0])
    }, [product.id, product.image_url, product.image_url_1, product.image_url_2])
    if(!product) return null
    const inStock = Number(product.stock) > 0

    return(
        <div className="mx-auto grid w-full max-w-6xl min-w-0 gap-8 font-body lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
            <section className="min-w-0" aria-label="Produktbilder">
                <div className="relative mb-3 aspect-[4/4.6] overflow-hidden rounded-[4px] bg-[#f0eee8]">
                    <motion.div className="absolute inset-0 h-full w-full" whileHover={{scale: 1.015}} transition={{type: "spring", stiffness: 200, damping: 20}}>
                        <input aria-label={`Last opp bilde ${currentImage ? currentImage.index + 1 : 1} for ${product.name}`} type="file" accept="image/*" className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0" onChange={(e)=>addProductImage(product, currentImage?.index, e.target.files?.[0])}/>
                        {currentImage?.isPlaceHolder ? <div className="flex h-full w-full cursor-pointer items-center justify-center bg-[#e8e4dc] px-6 text-center text-sm text-[#64695e]">Trykk for å laste opp bilde</div> : <motion.img loading="lazy" src={currentImage?.url} alt={product.name} className="h-full w-full cursor-pointer object-cover"/>}
                    </motion.div>
                    {!inStock && <span className="absolute left-4 top-4 z-10 bg-white/90 px-4 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#62665d]">Utsolgt</span>}
                </div>
                <div className="grid grid-cols-4 gap-3">
                    {images.map((img, index)=><button type="button" key={index} aria-label={`Velg produktbilde ${index + 1}`} aria-pressed={currentImage?.index === img.index} onClick={()=>setCurrentImage(img)} className={`aspect-square min-w-0 cursor-pointer overflow-hidden rounded-[4px] bg-[#f0eee8] ${currentImage?.index === img.index ? "ring-2 ring-[#4e5b49] ring-offset-2" : "border border-[#dedbd2]"}`}>{img.isPlaceHolder ? <span className="flex h-full w-full items-center justify-center text-[10px] text-[#777a70]">Legg til</span> : <motion.img loading="lazy" whileTap={{scale: 0.975}} whileHover={{scale: 1.04}} transition={{type: "spring", stiffness: 200, damping: 20}} src={img.url} alt={`${product.name}, bilde ${index + 1}`} className="h-full w-full object-cover"/>}</button>)}
                </div>
            </section>
            <section className="min-w-0 lg:sticky lg:top-4" aria-label="Produktinformasjon">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#7a806f]">Håndlaget i Trondheim</p>
                <label htmlFor="edit-product-name" className="sr-only">Produktnavn</label><input id="edit-product-name" aria-label="Produktnavn" type="text" className="w-full min-w-0 border-b border-transparent bg-transparent py-1 font-heading text-4xl leading-tight text-[#344034] outline-none focus:border-[#d8d6cc] sm:text-5xl" value={product.name} onChange={(e)=>setCurrentProductInEdit((prevProduct: product)=>({...prevProduct, name: e.target.value}))}/>
                <div className="mt-3 flex items-center gap-2 text-lg text-[#4e5b49]"><label htmlFor="edit-product-price" className="sr-only">Pris</label><input id="edit-product-price" type="number" min="0" className="w-24 border-b border-transparent bg-transparent py-1 text-lg tabular-nums text-[#4e5b49] outline-none focus:border-[#d8d6cc]" value={product.price} onChange={(e)=>setCurrentProductInEdit((prevProduct: product)=>({...prevProduct, price: Number(e.target.value)}))}/><span>kr</span></div>
                <div className="mt-6 border-y border-[#e4e1da] py-5"><h2 className="font-heading text-xl text-[#344034]">Om vesken</h2><label htmlFor="edit-product-description" className="sr-only">Produktbeskrivelse</label><textarea id="edit-product-description" aria-label="Produktbeskrivelse" className="mt-3 min-h-28 w-full resize-y border border-transparent bg-transparent p-0 text-sm leading-7 text-[#62665d] outline-none focus:border-[#d8d6cc] focus:bg-white focus:px-3" value={product.description} onChange={(e)=>setCurrentProductInEdit((prevProduct: product)=>({...prevProduct, description: e.target.value}))}/></div>
                <div className="mt-6 border border-[#dfe1d9] bg-white p-4"><div className="flex items-start gap-3"><span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center border border-[#7d8377] text-[10px] text-[#4e5b49]">✓</span><span><span className="block text-sm font-semibold text-[#344034]">Legg til personlig brodering</span><span className="mt-1 block text-xs leading-5 text-[#73776d]">Navnet ditt broderes på innsiden av vesken · +49 kr</span></span></div></div>
                <div className="mt-6 flex items-end gap-4"><label className="flex shrink-0 flex-col gap-2 text-xs font-medium text-[#62665d]" htmlFor="edit-product-stock">Antall på lager<input id="edit-product-stock" aria-label="Antall på lager" type="number" min="0" className="h-12 w-24 border border-[#d9dbd3] bg-white px-3 text-center text-sm text-[#344034] outline-none focus:border-[#4e5b49]" value={product.stock} onChange={(e)=>setCurrentProductInEdit((prevProduct: product)=>({...prevProduct, stock: Number(e.target.value)}))}/></label><button type="button" aria-disabled="true" className={`h-12 min-w-0 flex-1 px-4 text-sm font-medium ${inStock ? "bg-[#4e5b49] text-white" : "bg-[#e8e8e4] text-[#85877f]"}`}>{inStock ? "Legg i handlekurv" : "Utsolgt"}</button></div>
                <p className="mt-3 text-xs text-[#73776d]">{inStock ? "På lager · sydd for hånd på bestilling" : "Denne vesken er for øyeblikket utsolgt"}</p>
                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#e4e1da] pt-6 sm:grid-cols-3 sm:gap-3"><div className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center"><span className="grid h-10 w-10 shrink-0 place-items-center bg-[#edf0e9] text-[#4e5b49]">♡</span><div><p className="text-xs font-semibold text-[#4b5047]">Håndlaget i Trondheim</p><p className="mt-1 text-xs leading-5 text-[#73776d]">Vesken sys én om gangen hos Lisa.</p></div></div><div className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center"><span className="grid h-10 w-10 shrink-0 place-items-center bg-[#edf0e9] text-[#4e5b49]">⌂</span><div><p className="text-xs font-semibold text-[#4b5047]">Laget i små opplag</p><p className="mt-1 text-xs leading-5 text-[#73776d]">Hver veske har sitt eget stoff og uttrykk.</p></div></div><div className="flex items-start gap-3 text-left sm:flex-col sm:items-center sm:text-center"><span className="grid h-10 w-10 shrink-0 place-items-center bg-[#edf0e9] text-[#4e5b49]">↗</span><div><p className="text-xs font-semibold text-[#4b5047]">Trygg betaling</p><p className="mt-1 text-xs leading-5 text-[#73776d]">Betal enkelt og sikkert med Stripe.</p></div></div></div>
            </section>
        </div>
    )
}

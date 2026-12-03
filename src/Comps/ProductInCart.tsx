import type {  ProductInCart } from "../types";
import { motion } from "motion/react";


export default function Main({product, index, removeFromCart} : {product: ProductInCart, index:number, removeFromCart:any}){
    return(
        <div key={index} className="flex w-full items-center gap-3 rounded-2xl border border-[#eeece6] bg-white p-3">
            <img src={product.Product.image_url ?? ""} alt={product.Product.name} className="aspect-square w-16 rounded-xl object-cover" />
            <div className="flex min-w-0 flex-1 flex-col justify-center">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-base text-[#344034]">{product.Product.name}</h3>
                    <p className="whitespace-nowrap text-sm font-medium text-[#4e5b49]">{product.engraved_name ? product.Product.price + 49 : product.Product.price } kr</p>
                </div>
                {product.with_engraved_name == true ? <p className="mt-1 text-xs text-[#73776d]">Brodert: {product.engraved_name}</p> : <></>}
            </div>
            <motion.button aria-label={`Fjern ${product.Product.name} fra handlekurven`} onClick={()=>removeFromCart(product)} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#888b82] transition-colors hover:bg-[#f7eeee] hover:text-[#985a51]"><svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></motion.button>
        </div>
    )
}

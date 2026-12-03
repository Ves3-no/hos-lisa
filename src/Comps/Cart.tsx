import { motion, AnimatePresence } from "motion/react"
import type { ProductInCart as TypeProductInCart } from "../types"
import { useEffect, useState } from "react"
import ProductInCart from "./ProductInCart"
import { supabase } from "../supabase"

export default function Main({cartIsOpen, setCartIsOpen, Cart, removeFromCart, cartError, setCartError }: {cartIsOpen: boolean, setCartIsOpen: (value: boolean) => void, Cart: TypeProductInCart[], removeFromCart:any, cartError: string | null, setCartError: any}){
    const [total, setTotal] = useState<number>(0)
    const[acceptedTerms, setAcceptedTerms] = useState<boolean>(false)
    useEffect(()=>{
        var totalnow = 0
        Cart.forEach(item => {
            totalnow += item.Product.price
        })
        Cart.forEach(item=>{
            item.with_engraved_name == true ? totalnow += 49 : ""
        })
        setTotal(totalnow)
    }, [Cart])
    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
    async function HandleCheckOut() {
        if (acceptedTerms) {
            try {
                const { data, error } = await supabase.functions.invoke('create-checkout-session', {
                    body: { items: Cart },
                })
                if (error) {
                    console.log(error.message)
                    setCartError("Noe gikk galt! Prøv på nytt, om dette gjentar seg kontakt oss")
                    await sleep(5000)
                    setCartError(null)
                }
                if (data?.url) {
                    window.location.href = data.url;
                } 
            } catch (err) {
                console.log(err)
            }
        } else {
            setCartError("Du må akseptere våre Salgsvilkår!")
            await sleep(5000)
            setCartError(null)
        }
    }
    return(
        <AnimatePresence>
            {cartIsOpen ? <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} exit={{ opacity: 0, y: -8 }} className="absolute right-3 top-full z-50 mt-2 flex max-h-[calc(100dvh_-_112px)] w-[min(440px,calc(100vw_-_24px))] flex-col gap-5 overflow-hidden border border-[#e8e5dd] bg-[#fbfaf7] p-5 shadow-[0_18px_48px_rgba(39,42,36,0.18)] sm:right-[max(calc((100vw_-_1152px)/2),24px)] sm:p-6">
                <div className="flex items-center justify-between"><div><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#85897c]">Handlekurven din</p><h2 className="mt-1 font-heading text-2xl text-[#344034]">Klar for noe fint?</h2></div><button type="button" onClick={()=>setCartIsOpen(false)} className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e4e1da] text-lg text-[#62665d] hover:bg-white" aria-label="Lukk handlekurv">×</button></div>
                <div className="flex min-h-20 flex-col gap-3 overflow-y-auto pr-1">
                    {Cart.length === 0 && <div className="rounded-2xl bg-white px-4 py-7 text-center"><p className="font-heading text-lg text-[#344034]">Handlekurven er tom</p><p className="mt-1 text-xs text-[#73776d]">Kanskje du finner en ny favoritt?</p></div>}
                    {Cart.map((item, index)=>(
                        <ProductInCart key={index} product={item} index={index} removeFromCart={removeFromCart}/>
                    ))}
                </div>
                <div className="flex items-center justify-between border-t border-[#e4e1da] pt-4"><p className="text-sm text-[#62665d]">Sum</p><p className="font-heading text-xl text-[#344034]">{total} kr</p></div>
                <label className="flex cursor-pointer items-start gap-2 text-xs leading-5 text-[#686d63]"><input type="checkbox" checked={acceptedTerms} onChange={(e)=> setAcceptedTerms(e.currentTarget.checked)} className="mt-1 accent-[#4e5b49]"/><span>Jeg godtar <a className="font-semibold text-[#4e5b49] underline underline-offset-2" href="/Salgsvilkar">salgsvilkårene</a></span></label>
                <motion.button className="min-h-12 rounded-full bg-[#4e5b49] px-5 text-sm font-medium text-white transition-colors hover:bg-[#394637]" onClick={()=>HandleCheckOut()} whileHover={{y: -1}} whileTap={{scale: 0.98}}>Fortsett til betaling <span className="ml-2">↗</span></motion.button>
                <AnimatePresence mode="wait">
                    {cartError != null && <motion.p key={cartError} className="text-red-400" initial={{ x: 0 }} animate={{ x: [0, -6, 6, -4, 4, 0] }} transition={{ duration: 0.35 }} exit={{ x: 0 }}>{cartError}</motion.p>}
                </AnimatePresence>
            </motion.div> : null}
        </AnimatePresence>
    )
}

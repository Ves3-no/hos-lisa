import { useEffect, useState } from "react";
import type { Order, saveTracking } from "../types";
import { motion } from "motion/react"
import DBProductInOrder from "./DBProductInOrder";

export default function Main({orders, sendOrderStatus, sendOrderTracking, saveOrderTracking}: {orders: Order[], sendOrderStatus: any, sendOrderTracking: any, saveOrderTracking: any}){
    const [filterOrders, setFilterOrders] = useState<Order[]>([])
    const [trackingNumber, setTrackingNumber ] = useState<saveTracking>()
    const [trackingprovider, setTrackingprovider ] = useState<saveTracking>()

    useEffect(()=>{
        if(orders){
            setFilterOrders(orders)
        }
    }, [orders])

    function sortOrders(value: string){
        if(value == "alle"){
            setFilterOrders(orders)
        } else {
            setFilterOrders(orders.filter(order => order.status == value))
        }
    }
    


    return(
    <div className="p-4 sm:p-6 lg:p-8">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#d8d6cc] pb-5"><div><p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a654e]">Butikk / Ordre</p><h2 className="font-heading text-3xl font-medium text-[#344034] sm:text-4xl">Bestillinger</h2></div>
        <div className="flex flex-row items-center gap-2 text-xs text-[#62665d]">
            <label htmlFor="order-filter">Vis</label>
            <motion.select id="order-filter" onChange={(e)=>sortOrders(e.currentTarget.value)} defaultValue={"alle"} whileTap={{scale: 0.99}} className="min-h-10 border border-[#c9c9be] bg-white px-3 text-xs text-[#344034]">
                <option value="alle">Alle</option>
                <option value="paid">Betalt</option>
                <option value="pending">Venter</option>
                <option value="shipped">Sendt</option>
                <option value="delivered">Levert</option>
            </motion.select>
        </div></header>
        <div className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-2 xl:grid-cols-3">
            {filterOrders.map((order, index)=>(
                <article key={index} className="flex min-w-0 flex-col gap-4 border border-[#dedcd3] bg-white p-4 text-[#34372f] shadow-[0_3px_12px_rgba(39,42,36,0.04)] sm:p-5">
                    <h2 className="font-heading text-xl text-[#344034]">Ordre fra: <span className="font-semibold">{order.customer_name != undefined ? order.customer_name : order.shipping_address.name }</span></h2>
                    <div className="">
                        Status:
                        <motion.select aria-label="Endre ordrestatus" onChange={(e)=>sendOrderStatus(order, e.currentTarget.value)} defaultValue={order.status} whileTap={{scale: 0.99}} className="ml-2 min-h-9 border border-[#d8d6cc] bg-[#f8f7f2] px-2 text-xs text-[#344034]">
                            <option value="paid">Betalt</option>
                            <option value="pending">Venter</option>
                            <option value="shipped">Sendt</option>
                            <option value="delivered">Levert</option>
                        </motion.select>
                    </div>
                    <div className="border-t border-[#e5e3dc] pt-3 text-xs leading-6">
                        <h2 className="mb-1 font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777c6c]">Kunde og levering</h2>
                        <p>Navn: <span className="font-medium">{order.customer_name != undefined ? order.customer_name : order.shipping_address.name }</span> </p>
                        <p className="break-all">E-post: <span className="font-medium">{order.customer_email}</span></p>
                        <p>Adresse: <span className="font-medium">{order.shipping_address.address.line1}, {order.shipping_address.address.postal_code}, {order.shipping_address.address.city}</span></p>
                        {order.shipping_address.address.line2 != undefined ? <p>Adresse 2 : <span className="font-bold">{order.shipping_address.address.line2}</span></p>: ""}
                    </div>
                    <div className="flex min-w-0 flex-col gap-2 border-t border-[#e5e3dc] pt-3">
                        <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777c6c]">Sporing</h2>
                        <input type="text" aria-label="Sporingsnummer" placeholder="Skriv sporingsnummer" defaultValue={order.tracking_number} onChange={(e)=> setTrackingNumber({tracking: e.currentTarget.value, order: order})} className="min-h-10 min-w-0 border border-[#d8d6cc] bg-[#f8f7f2] px-3 text-xs"/>
                        <input type="text" aria-label="Transportør" placeholder="Transportør (valgfritt)" defaultValue={order.tracking_provider} onChange={(e)=> setTrackingprovider({tracking: e.currentTarget.value, order: order})} className="min-h-10 min-w-0 border border-[#d8d6cc] bg-[#f8f7f2] px-3 text-xs"/>
                        <motion.button onClick={()=> sendOrderTracking(order, trackingNumber, trackingprovider)} className="min-h-10 bg-[#4e5b49] px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#344034]" whileTap={{scale: 0.99}}>Send sporing</motion.button>
                        <motion.button onClick={()=> saveOrderTracking(order, trackingNumber, trackingprovider)} className="min-h-10 border border-[#bfc3b7] bg-white px-3 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#4e5b49] hover:bg-[#f4f3ee]" whileTap={{scale: 0.99}}>Lagre sporing</motion.button>
            
                    </div>
                    <div className="flex flex-col gap-2 border-t border-[#e5e3dc] pt-3">
                        <h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-[#777c6c]">Varer i ordren</h2>

                        {order.items.map((item, index)=>(
                            <DBProductInOrder index={index} product={item} />
                        ))}

                        <p className="mt-1 flex justify-between border-t border-[#e5e3dc] pt-2 text-sm">Total <span className="font-semibold">{order.total_amount} kr</span></p>
                    </div>
                </article>
            ))}
        </div>
    </div>)
}

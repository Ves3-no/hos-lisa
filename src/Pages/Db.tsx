import { useEffect, useState } from "react"
import type { product, Page, Order, Image, DBPage, saveTracking } from "../types"
import { supabase } from "../supabase"
import Products from "../Comps/DbProducts"
import { AnimatePresence, motion } from "motion/react"
import Orders from "../Comps/Orders"
import Images from "../Comps/DBImages"
import Pages from "../Comps/DBSites"



export default function Main({products, pages, setProducts}:{products: product[], pages: Page[], setProducts: any}){
    const [orders, setOrders] = useState<Order[]>([])
    const [images, setImages] =useState<Image[]>([])
    const [previewPages, setPreviewPages] = useState<Page[]>([])
    const [alert, setAlert] = useState<string | undefined>(undefined)

    const [page, setPage] = useState<DBPage>("Orders")
    const [sidebarExpanded, setSidebarExpanded] = useState<boolean>(false)


    useEffect(()=>{
            async function getImages() {
                const {data, error} = await supabase
                    .from("Images")
                    .select()
                if(error){
                    console.log(error.message)
                    return
                }
              const json: Image[] = data as Image[]
              setImages(json)
            }
            async function getOrders() {
                const {data, error} = await supabase
                    .from("orders")
                    .select()
                    .order("created_at", { ascending: false });
                if(error){
                    console.log(error.message)
                    return
                }
                const json: Order[] = data as Order[]
                setOrders(json)
            }
            async function checkIfLoggedInn(){
                const { data: { user }, error } = await supabase.auth.getUser()
                if(!user || error){
                    window.location.href = "/auth"
                }
            }
            checkIfLoggedInn()
            getOrders()
            getImages()
    }, [])
    useEffect(()=>{
        if(pages){
            setPreviewPages(pages)
        }
    }, [pages])

    const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

    async function showAlert(value: string){
        setAlert(value)

        await sleep(2500)

        setAlert(undefined)
    }

    async function sendOrderStatus(order: Order, status: string) {
        const { error } = await supabase
            .from('orders')
            .update({ 
                status: status 
            })
            .eq('id', order.id);
        if(error){
            showAlert(error.message)
        } else{
            showAlert(`Opptatter status for ${order.shipping_address.name} sin bestilling`)
        }
    }
    async function sendOrderTracking(order: Order, tracking: saveTracking, trackingprovider: saveTracking) {
        var number
        var provider
        if(order.tracking_number){
            number = order.tracking_number
        } else if(order.id == tracking.order.id){
            number = tracking.tracking
        }
        if(order.tracking_provider){
            provider = order.tracking_provider
        } else if(order.id == trackingprovider.order.id){
            provider = trackingprovider.tracking
        }
        if(number){
            const { error } = await supabase.functions.invoke('send-shipping-email', {
                body: {
                    orderId: order.id,           
                    trackingNumber: number,  
                    trackingProvider: provider       
                }
            })
            if(error){
                showAlert(error.message)
            } else{
                showAlert(`Sporing sendt til ${order.customer_email}`)
            }
        }
        
    }
    async function saveOrderTracking(order: Order, tracking: saveTracking, trackingprovider: saveTracking) {
        if(order.id == tracking.order.id && (trackingprovider.order.id == order.id || trackingprovider.tracking == undefined || null)){
            const { error } = await supabase
                .from('orders')
                .update({ 
                    tracking_provider: trackingprovider.tracking, 
                    tracking_number: tracking.tracking 
                })
                .eq('id', order.id);
            if(error){
                showAlert(error.message)
            } else{
                showAlert(`Sporing for ${order.shipping_address.name} er lagret`)
            }
        }
    }

    return(
        <>
        <AnimatePresence>
            {alert !== undefined && (
                <motion.p
                initial={{ opacity: 0, y: -50, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0, y: -50, x: "-50%" }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="fixed left-1/2 top-5 z-50 -translate-x-1/2 rounded-2xl border border-[#d9e0d3] bg-white px-5 py-4 font-body text-sm text-[#344034] shadow-xl"
                >
                {alert}
                </motion.p>
            )}
        </AnimatePresence>
        <div className="flex h-[100dvh] min-h-0 flex-col overflow-hidden bg-[#f5f4ef] font-body lg:flex-row">
            <aside className={`z-20 flex w-full shrink-0 flex-col bg-[#344034] text-white transition-[width] duration-200 lg:h-full ${sidebarExpanded ? "lg:w-64" : "lg:w-[76px]"}`}>
                <div className={`flex items-center justify-between gap-3 px-4 py-3 lg:flex-col lg:py-5 ${sidebarExpanded ? "lg:items-stretch lg:px-5" : "lg:items-center lg:px-2"}`}>
                    <div className={`flex min-w-0 items-center gap-3 ${sidebarExpanded ? "lg:flex-col lg:items-stretch" : "lg:justify-center"}`}>
                        <span className={`grid h-10 w-10 shrink-0 place-items-center bg-white/10 font-heading text-sm text-white ${sidebarExpanded ? "hidden" : "hidden lg:grid"}`}>HL</span>
                        <div className={sidebarExpanded ? "block" : "block lg:hidden"}><h1 className="font-heading text-2xl font-medium text-white lg:text-3xl">Hos Lisa</h1><p className="mt-1 text-xs text-[#d6d8cf]">Butikkadministrasjon · <a href="https://ves3.no/" className="font-semibold hover:underline">Ves3</a></p></div>
                    </div>
                    <button type="button" aria-label={sidebarExpanded ? "Skjul hovedmeny" : "Utvid hovedmeny"} aria-expanded={sidebarExpanded} onClick={()=>setSidebarExpanded(!sidebarExpanded)} className={`min-h-10 shrink-0 border border-white/20 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10 ${sidebarExpanded ? "" : "lg:w-10 lg:px-0"}`}>{sidebarExpanded ? <><span className="lg:hidden">Meny −</span><span className="hidden lg:inline">Skjul meny ←</span></> : <><span className="lg:hidden">Meny +</span><span className="hidden lg:inline">☰</span></>}</button>
                </div>
                <nav aria-label="Dashboard" className={`${sidebarExpanded ? "grid grid-cols-2 px-3 pb-3" : "hidden"} gap-2 lg:flex lg:flex-col lg:px-3 lg:pb-4 ${sidebarExpanded ? "lg:items-stretch" : "lg:items-center"}`}>
                    {[{id: "Orders" as const, label: "Bestillinger", short: "BE"}, {id: "Products" as const, label: "Produkter", short: "PR"}, {id: "Images" as const, label: "Bilder", short: "BI"}, {id: "Sites" as const, label: "Sider", short: "SI"}].map(item=><motion.button key={item.id} type="button" aria-label={item.label} title={item.label} aria-pressed={page === item.id} onClick={()=>setPage(item.id)} className={`min-h-11 transition-colors ${sidebarExpanded ? "px-3 text-left text-sm" : "hidden lg:grid lg:h-11 lg:w-11 lg:place-items-center lg:text-xs lg:font-semibold"} ${page === item.id ? "bg-[#fbfaf7] font-semibold text-[#344034]" : "text-white/80 hover:bg-white/10 hover:text-white"}`} whileTap={{scale: 0.98}}>{sidebarExpanded ? item.label : item.short}</motion.button>)}
                </nav>
            </aside>
            <div className="min-h-0 min-w-0 w-full flex-1 overflow-auto">
                {
                    page == "Products" ? <Products setProducts={setProducts} showAlert={showAlert} products={products} /> : page == "Orders" ? <Orders saveOrderTracking={saveOrderTracking} sendOrderStatus={sendOrderStatus} sendOrderTracking={sendOrderTracking} orders={orders}/> : page == "Images" ? <Images showAlert={showAlert} images={images} setImages={setImages}/>  : <Pages showAlert={showAlert} previewPages={previewPages} setPreviewPages={setPreviewPages}/>
                }
            </div>
        </div>
        </>
    )
}

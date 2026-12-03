import { useState } from "react"
import type { product } from "../types"
import ProductCard from "./DbProductCard"
import { AnimatePresence, motion } from "motion/react"
import { supabase } from "../supabase"


export default function Main({products, showAlert, setProducts}: {products: product[], showAlert: any, setProducts:any}){
    const newEmptyProduct = {
        id: "",
        created_at: "",
        name: "",
        description: "",
        price: 0,
        stock: 0,
        image_url: null,
        image_url_1: null,
        image_url_2: null,
    }

    const [showSavingPopUp, setShowSavingPopUp] = useState<boolean>(false)
    const [showDeleatePopUp, setShowDeleatePopUp] = useState<[boolean, product]>([false, newEmptyProduct])

    const [currentProductInEdit, setCurrentProductInEdit] = useState<product>(products[0] ?? newEmptyProduct)
    const [currentProductInEditOriginal, setCurrentProductInEditOriginal] = useState<product>(products[0] ?? newEmptyProduct)

    async function Save() {
        if(currentProductInEdit.id == newEmptyProduct.id){
            await CreateNewProduct()
        } else{
            await SaveProduct()
        }
    }
    async function CreateNewProduct() {
        const { data, error } = await supabase
            .from('products')
            .insert({ name: currentProductInEdit.name, description: currentProductInEdit.description, price: currentProductInEdit.price, stock: currentProductInEdit.stock, image_url: ""})
            .select()
            .single();
        if(error){
            showAlert(error.message)
        } else{
            showAlert(`La til produktet ${data.name}`)
            setProducts([...products, data])
        }
    }
    async function SaveProduct() {
        const { data, error } = await supabase
            .from('products')
            .update({ name: currentProductInEdit.name, description: currentProductInEdit.description, price: currentProductInEdit.price, stock: currentProductInEdit.stock})
            .eq(`id`, currentProductInEdit.id)
            .select()
            .single();
        if(error){
            showAlert(error.message)
        } else{
            showAlert(`Redigerte produktet ${data.name}`)
            setProducts(products.map(product => 
                product.id === data.id ? data : product
            ))
        }
    }
    async function DeleateProduct(product: product){
        setShowDeleatePopUp([false, newEmptyProduct])
        const response = await supabase
            .from('products')
            .delete()
            .eq('id', product.id)
        if(response.error){
            showAlert(response.error?.message)
        } else{
            showAlert(`Slettet produktet ${product.name}`)
            setProducts(products.filter(p => p.id !== product.id));
        }
    }
    function changeProductInEdit(product: product){
        if(currentProductInEdit == currentProductInEditOriginal){
            setCurrentProductInEdit(product)
            setCurrentProductInEditOriginal(product)
        } else{
            setShowSavingPopUp(true)
            setCurrentProductInEditOriginal(product)
        }
    }
    function changeProductInEditCancel(product: product){
        setShowSavingPopUp(false)
        setCurrentProductInEdit(product)
        setCurrentProductInEditOriginal(product)
    }
    async function changeProductInEditSave(product: product){
        setShowSavingPopUp(false)
        await SaveProduct()
        setCurrentProductInEdit(product)
        setCurrentProductInEditOriginal(product)
    }
    const convertToWebP = (file: File) => {
        return new Promise((resolve) => {
            const img = new Image();
            img.src = URL.createObjectURL(file);
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = 1200;
                canvas.height = (img.height * 1200) / img.width;
                canvas?.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height);
                canvas.toBlob((blob) => resolve(blob), 'image/webp', 0.8);
            }
        })
    }
    async function addProductImage(product: product, index: number, image: File  ){
        if(product.id !== "") {
            const path = `Vesker/${product.id}_Image_${index + 1}.webp`
            const webpBlob = await convertToWebP(image)
            const {error} = await supabase
                .storage
                .from('Veske_Bilder')
                .upload(path, webpBlob, {
                    cacheControl: '3600',
                    upsert: true,
                    contentType: 'image/webp'
                })
            if (error?.message) {
                showAlert("feil melding fra opplastning av bildet til storage: " + error.message)
                return
            }
            const {data: urlData} = supabase
                .storage
                .from('Veske_Bilder')
                .getPublicUrl(path)
            if (urlData) {
                const freshUrl = `${urlData.publicUrl}?t=${Date.now()}`;
                const {data, error: productError} = await supabase
                    .from('products')
                    .update({[index === 0 ? 'image_url' : index === 1 ? 'image_url_1' : 'image_url_2']: freshUrl})
                    .eq(`id`, product.id)
                    .select()
                    .single();
                if (productError) {
                    showAlert("Feilmelding fra opplasting av url: " + productError.message)
                } else {
                    showAlert(`La til bildet i produktet ${data.name}`)
                    setProducts(products.map(product =>
                        product.id === data.id ? data : product
                    ))
                    await changeProductInEditSave(data)
                }
            }
        } else{
            showAlert(`Du må lagre produktet en gang før du kan legge til bilder`)
        }
    }

    return(<>
        <AnimatePresence>
            {showSavingPopUp && (
                <motion.div
                initial={{ opacity: 0, y: -50, x: "-50%" }}
                animate={{ opacity: 1, y: 0, x: "-50%" }}
                exit={{ opacity: 0, y: -50, x: "-50%" }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="fixed top-5 left-1/2 z-50 p-6 rounded-2xl bg-brand-secondary text-lg text-brand-light font-heading shadow-lg h-40"
                >
                <h3 className="font-semibold font-heading text-2xl text-center mb-4">Husk å lagre</h3>
                <div className="flex flex-row gap-4">
                    <motion.button className="btn-secondary" onClick={()=>changeProductInEditCancel(currentProductInEditOriginal)} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>Avbryt</motion.button>
                    <motion.button className="btn-primary" onClick={()=>changeProductInEditSave(currentProductInEditOriginal)} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>Lagre</motion.button>
                </div>
                </motion.div>
            )}
        </AnimatePresence>
        <AnimatePresence>
            {showDeleatePopUp[0] && (
                <motion.div
                    initial={{ opacity: 0, y: -50, x: "-50%" }}
                    animate={{ opacity: 1, y: 0, x: "-50%" }}
                    exit={{ opacity: 0, y: -50, x: "-50%" }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="fixed top-5 left-1/2 z-50 p-6 rounded-2xl bg-brand-secondary text-lg text-brand-light font-heading shadow-lg h-40"
                >
                    <h3 className="font-semibold font-heading text-2xl text-center mb-4">Er du sikker på at du vil slette {currentProductInEdit.name}</h3>
                    <div className="flex flex-row gap-4">
                        <motion.button className="btn-secondary" onClick={()=>setShowDeleatePopUp([false, newEmptyProduct])} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>Avbryt</motion.button>
                        <motion.button className="btn-primary" onClick={()=>DeleateProduct(showDeleatePopUp[1])} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>Slett</motion.button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
        <div className="flex min-h-full flex-col overflow-hidden lg:flex-row">
            <aside className="flex max-h-64 w-full shrink-0 flex-col gap-3 border-b border-[#d7d6cc] bg-[#f8f7f2] p-4 lg:h-full lg:max-h-none lg:w-[34%] lg:min-w-80 lg:max-w-[420px] lg:border-b-0 lg:border-r">
                <div className="flex items-end justify-between gap-3"><div><p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#9a654e]">Butikk / Utvalg</p><h1 className="font-heading text-2xl font-medium text-[#344034]">Produkter</h1></div><span className="text-xs text-[#74786b]">{products.length} varer</span></div>
                <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto pr-1">
                    {products.map((product, index)=>(
                        <div key={product.id || index} className={`flex min-h-16 shrink-0 items-center gap-2 border bg-white p-2 transition-colors ${currentProductInEdit.id === product.id && product.id ? "border-[#4e5b49] bg-[#f2f4ef]" : "border-[#e1dfd7] hover:border-[#4e5b49]"}`}>
                            <motion.button type="button" whileTap={{scale: 0.99}} transition={{duration: 0.16}} className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left" onClick={()=>changeProductInEdit(product)}><img alt="" src={product.image_url ?? ""} className="h-12 w-12 shrink-0 object-cover"/><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-[#344034]">{product.name}</span><span className="mt-1 block text-xs tabular-nums text-[#686b61]">{product.price} kr</span></span></motion.button>
                            <motion.button type="button" aria-label={`Slett ${product.name}`} onClick={()=>setShowDeleatePopUp([true, product])} whileHover={{y: -1}} whileTap={{scale: 0.97}} transition={{type: "spring", stiffness: 400, damping: 17}} className="inline-flex h-10 w-10 shrink-0 items-center justify-center text-[#8b4d3f] hover:bg-[#fbf4f1]"><svg aria-hidden="true" className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg></motion.button>
                        </div>
                    ))}
                    {products.length === 0 && <p className="border border-dashed border-[#d8d6cc] px-4 py-6 text-sm leading-6 text-[#74786b]">Ingen produkter ennå. Legg til det første produktet for å begynne.</p>}
                </div>
                <div className="grid shrink-0 grid-cols-2 gap-2 border-t border-[#dedbd2] pt-3">
                    <motion.button type="button" whileTap={{scale: 0.98}} className="min-h-11 border border-[#a9ad9f] px-3 text-xs font-semibold uppercase tracking-[0.07em] text-[#4e5b49] hover:bg-white" onClick={()=>changeProductInEdit(newEmptyProduct)}>Nytt produkt +</motion.button>
                    <motion.button type="button" whileTap={{scale: 0.98}} className="min-h-11 bg-[#4e5b49] px-3 text-xs font-semibold uppercase tracking-[0.07em] text-white hover:bg-[#344034]" onClick={()=>Save()}>Lagre endringer</motion.button>
                </div>
            </aside>
            <div className="flex w-full min-w-0 flex-col gap-4 p-4 sm:p-6">
                <div><p className="mb-1 font-mono text-[10px] uppercase tracking-[0.15em] text-[#9a654e]">Produktdetaljer</p><h2 className="font-heading text-3xl font-medium text-[#344034]">Rediger produkt</h2><p className="mt-1 text-sm text-[#74786b]">Endringene speiles i produktvisningen under.</p></div>
                <div className="min-w-0 overflow-hidden border border-[#e1dfd7] bg-white p-3 sm:p-5">
                    <ProductCard addProductImage={addProductImage} product={currentProductInEdit} setCurrentProductInEdit={setCurrentProductInEdit}/>
                </div>
            </div>
        </div>
    </>)
}

import type {Image} from "../types.ts"
import ImageComp from "./DBImage.tsx"
import { motion } from "motion/react"
import { supabase } from "../supabase.ts"
export default function Main({images, setImages, showAlert}: {images: Image[], setImages: any, showAlert: any}){
    
    async function DeleateImage(image: Image){
        const path = `Nettsiden/${image.name}.png`
        const { error } = await supabase
            .storage
            .from('Veske_Bilder')
            .remove([path])
        if (error?.message) {
            showAlert(error.message)
            return
        }
        const {error: error2} = await supabase
            .from('Images')
            .delete()
            .eq('id', image.id)
        if (error2?.message) {
            showAlert(error2.message)
            return
        }
        setImages(images.filter(img => img.id !== image.id));
        showAlert(`Slettet bildet ${image.name}`)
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
    async function AddImage(image: File){
        const cleanName = image.name.replace(/\.[^/.]+$/, "")
        const path = `Nettsiden/${cleanName}.webp`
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
            const {data, error: imageError} = await supabase
                .from('Images')
                .insert({use : "carousel", url: urlData.publicUrl, name: `${cleanName}.webp`})
                .select()
                .single();
            if (imageError) {
                showAlert("Feilmelding fra opplasting av url: " + imageError.message)
            } else {
                showAlert(`La til bildet ${image.name}`)
                setImages([...images, data])
            }
        }
    }
    async function ChanegImage(id: string, use: string){
        const { error } = await supabase
            .from('Images')
            .update({ use: use })
            .eq('id', id)
        if (error) {
                showAlert(error.message)
        } else{
            showAlert("Endret bruk for bildet")
        }
    }

    return(<>
        <div className="min-w-0 p-4 font-body sm:p-6 lg:p-8">
            <header className="border-b border-[#d8d6cc] pb-5"><p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9a654e]">Butikk / Media</p><h2 className="font-heading text-3xl font-medium text-[#344034] sm:text-4xl">Bilder</h2></header>
            <div className="mt-4 flex flex-row items-center gap-2 text-xs text-[#62665d]">
                <p>Filtrer</p>
                <motion.select whileTap={{scale: 0.99}} className="min-h-10 border border-[#c9c9be] bg-white px-3 text-xs text-[#344034]">
                    <option value={"all"}>Alle</option>
                    <option value={"carousel"}>Karusell</option>
                    <option value={"header"}>Header</option>
                </motion.select>
            </div>
            <div className="mt-6 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {images.map((image, index)=>(
                    <div key={index}><ImageComp image={image} DeleateImage={DeleateImage} ChanegImage={ChanegImage}/></div>
                ))}
                <div className="flex min-h-52 items-stretch border border-dashed border-[#a9ad9f] bg-white p-2">
                    <motion.div className="relative inline-flex min-h-48 w-full items-center justify-center px-3 text-center text-[#4e5b49]" whileHover={{scale: 1.01}} transition={{duration: 0.2}}>
                        <input type="file" accept="image/*" aria-label="Last opp et bilde til karusellen" className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0" onChange={(e)=>{ if(e.target.files?.[0]) {AddImage(e.target.files?.[0])}}}/>
                        <div className="pointer-events-none flex flex-col items-center gap-2"><span aria-hidden="true" className="font-mono text-3xl">+</span><p className="text-xs font-semibold uppercase tracking-[0.1em]">Last opp bilde</p></div>
                    </motion.div>
                </div>
            </div>
            <p className="mt-4 max-w-2xl text-xs leading-5 text-[#71746b]">Karusellen fungerer best når den har minst seks bilder.</p>
        </div>
    </>)
}

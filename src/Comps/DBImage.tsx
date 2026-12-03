import type { Image } from "../types.ts"
import { motion } from "motion/react";

export default function Main({image, DeleateImage, ChanegImage}: {image: Image, DeleateImage: (image: Image) => void, ChanegImage: (id: string, use: string) => void}){
    return(
        <article className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border border-[#dedbd2] bg-white p-3 sm:gap-4">
            <div className="min-w-0">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#eeece5]">
                    <img alt={image.name ?? "Bilde i bildebiblioteket"} className="h-full w-full object-cover" loading="lazy" src={image.url}/>
                </div>
                <p className="mt-2 truncate text-xs text-[#777a70]">{image.name ?? "Uten navn"}</p>
            </div>
            <div className="flex w-28 flex-col items-stretch gap-3 sm:w-32">
                <label className="flex flex-col gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#777a70]">Bruk
                    <motion.select aria-label={`Bruk for ${image.name ?? "bilde"}`} onChange={(e)=> ChanegImage(image.id, e.currentTarget.value)} whileHover={{y: -1}} whileTap={{scale: 0.98}} transition={{type: "spring", stiffness: 400, damping: 24}} defaultValue={image.use} className="min-h-10 w-full cursor-pointer border border-[#d8d6cc] bg-[#f8f7f2] px-2 text-xs font-medium normal-case tracking-normal text-[#344034] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4e5b49]">
                        <option value="carousel">Karusell</option>
                        <option value="header">Header</option>
                    </motion.select>
                </label>
                <motion.button type="button" onClick={()=> DeleateImage(image)} whileHover={{y: -1}} whileTap={{scale: 0.97}} transition={{type: "spring", stiffness: 400, damping: 24}} className="inline-flex min-h-10 w-full items-center justify-center gap-2 border border-[#e3d7d0] text-xs font-semibold text-[#8b4d3f] hover:bg-[#fbf4f1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b4d3f]">
                    <svg aria-hidden="true" className="h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                    Slett bilde
                </motion.button>
            </div>
        </article>
    )
}

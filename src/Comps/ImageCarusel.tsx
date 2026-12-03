import type { Image } from "../types";
import { motion } from "motion/react";

export default function Main({images}: {images: Image[] | undefined}){
    if (!images || images.length === 0) return null;
    const duplicatedImages = [...images, ...images]
    return(
        <div className="w-full overflow-hidden bg-[#eeeae2] py-7 md:py-10"><div className="w-full overflow-hidden"><motion.div className="flex h-72 w-max flex-row gap-4 md:h-96 md:gap-6" style={{willChange: "transform"}} animate={{x: ["0%", "-50%"]}} transition={{repeat: Infinity, ease: "linear", duration: images.length * 2.5}}>{duplicatedImages.map((img, index)=><div key={index} className="my-2 aspect-[11/14] w-56 shrink-0 overflow-hidden rounded-[4px] bg-[#e2ded5] md:w-72"><motion.img loading="lazy" src={img.url} alt={img.name ?? "Håndlaget veske fra Hos Lisa"} className="h-full w-full rounded-[4px] object-cover" whileHover={{scale: 1.04}} transition={{type: "tween", duration: 0.3, ease: "easeInOut"}}/></div>)}</motion.div></div></div>
    )
}

import type { Page } from "../types";
import { motion, AnimatePresence } from "motion/react";
import PageInPrev from "./DBPageInEdit"
import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Main({previewPages, setPreviewPages, showAlert}: {previewPages: Page[], setPreviewPages: any, showAlert: any}){
    const emptyPage: Page = {id: "", Header: "", Section_1: undefined, Section_2: undefined, Section_3: undefined, Link: undefined, Link_Name: undefined}
    const [currentPageInEdit, setCurrentPageInEdit] = useState<Page>(previewPages[0] ?? emptyPage)
    const [currentPageInEditOriginal, setCurrentPageInEditOriginal] = useState<Page>(previewPages[0] ?? emptyPage)
    const [showSavingPopUp, setShowSavingPopUp] = useState<boolean>(false)

    useEffect(()=>{
        if(currentPageInEdit.id === "" && previewPages[0]){
            setCurrentPageInEdit(previewPages[0])
            setCurrentPageInEditOriginal(previewPages[0])
        }
    }, [previewPages, currentPageInEdit.id])

    if(previewPages.length <= 0) return <div className="p-6 text-sm text-[#74786b]">Henter sidene …</div>

    function changePageInEdit(page: Page){
        if(currentPageInEdit == currentPageInEditOriginal){
            setCurrentPageInEdit(page)
            setCurrentPageInEditOriginal(page)
        } else{
            setShowSavingPopUp(true)
            setCurrentPageInEditOriginal(page)
        }
    }
    function changeProductInEditCancel(page: Page){
        setShowSavingPopUp(false)
        setCurrentPageInEdit(page)
        setCurrentPageInEditOriginal(page)
    }
    async function changeProductInEditSave(page: Page){
        setShowSavingPopUp(false)
        await Save()
        setCurrentPageInEdit(page)
        setCurrentPageInEditOriginal(page)
    }
    async function Save(){
        const { data, error } = await supabase
            .from('pages')
            .update({ Section_1: currentPageInEdit.Section_1, Section_2: currentPageInEdit.Section_2, Section_3: currentPageInEdit.Section_3, Link: currentPageInEdit.Link, Link_Name: currentPageInEdit.Link_Name })
            .eq(`id`, currentPageInEdit.id)
            .select()
            .single();
        if(error){
            showAlert(error.message)
        } else{
            showAlert(`Lagret siden ${data.Header}`)
            setPreviewPages(previewPages.map(page => 
                page.id === data.id ? data : page
            ))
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
                    <motion.button className="btn-secondary" onClick={()=>changeProductInEditCancel(currentPageInEditOriginal)} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>Avbryt</motion.button>
                    <motion.button className="btn-primary" onClick={()=>changeProductInEditSave(currentPageInEditOriginal)} whileHover={{scale: 1.05}} whileTap={{scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 17 }}>Lagre</motion.button>
                </div>
                </motion.div>
            )}
        </AnimatePresence>
        <div className="flex min-h-full flex-col">
            <header className="sticky top-0 z-10 border-b border-[#dedbd2] bg-[#f8f7f2] px-4 py-4 sm:px-6">
                <div className="flex items-center justify-between gap-4"><div><p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9a654e]">Innhold</p><h1 className="font-heading text-2xl font-medium text-[#344034] sm:text-3xl">Nettsider</h1></div><motion.button type="button" whileTap={{scale: 0.98}} className="min-h-11 shrink-0 bg-[#4e5b49] px-4 text-xs font-semibold uppercase tracking-[0.08em] text-white hover:bg-[#344034] sm:px-5" onClick={()=>Save()}>Lagre endringer</motion.button></div>
                <nav aria-label="Velg side å redigere" className="mt-4 flex gap-2 overflow-x-auto border-b border-[#dedbd2]">
                    {previewPages.map((page, index)=><motion.button type="button" key={page.id || index} aria-pressed={currentPageInEdit.id === page.id} whileTap={{scale: 0.99}} transition={{duration: 0.16}} className={`min-h-11 shrink-0 border-b-2 px-3 text-sm transition-colors sm:px-4 ${currentPageInEdit.id === page.id ? "border-[#4e5b49] font-semibold text-[#344034]" : "border-transparent text-[#72766c] hover:border-[#bfc3b7] hover:text-[#344034]"}`} onClick={()=>changePageInEdit(page)}>{page.Header}</motion.button>)}
                </nav>
            </header>
            <div className="flex w-full min-w-0 flex-col gap-4 p-4 sm:p-6">
                <h2 className="font-heading text-3xl font-medium text-[#344034]">Rediger side</h2>
                <div className="min-w-0 overflow-hidden border border-[#e1dfd7] bg-white p-3 sm:p-5">
                    <PageInPrev page={currentPageInEdit} setPage={setCurrentPageInEdit}/>
                </div>
            </div>
        </div>
    </>)
}

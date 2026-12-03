import type { Page } from "../types";

export default function Main({page}: {page: Page | undefined}){
    if(!page){
        return
    }
    return(
    <>
        <div className="mx-auto mb-20 flex min-h-[70vh] w-full max-w-4xl flex-col items-center gap-6 px-5 pb-10 pt-10 sm:pt-12 md:pt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a806f]">Hos Lisa</p>
            <h1 className="text-wrap text-center font-heading text-4xl font-medium tracking-wide text-[#344034] lg:text-5xl">{page.Header}</h1>
            <div className="w-full rounded-2xl border border-[#e9e6df] bg-white p-6 leading-7 text-[#50534b] shadow-sm md:p-9" dangerouslySetInnerHTML={{ __html: page.Section_1 ?? <></> }} />
            {page.Section_2 ? <div className="w-full rounded-2xl border border-[#e9e6df] bg-white p-6 leading-7 text-[#50534b] shadow-sm md:p-9" dangerouslySetInnerHTML={{ __html: page.Section_2 ?? <></> }} /> : <></>}
            {page.Section_3 ? <div className="w-full rounded-2xl border border-[#e9e6df] bg-white p-6 leading-7 text-[#50534b] shadow-sm md:p-9" dangerouslySetInnerHTML={{ __html: page.Section_3 ?? <></> }} /> : <></>}
            {page.Link ? <a className="inline-flex min-h-12 items-center rounded-full bg-[#4e5b49] px-6 text-sm text-white transition-colors hover:bg-[#394637]" href={page.Link} download="Angreskjema_HosLisa.pdf">{page.Link_Name ?? page.Link}</a> : <></>}
        </div>
    </>
    )
}

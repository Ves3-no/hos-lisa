import type { Page } from "../types";

export default function Main({page}: {page: Page | undefined}){
    if(!page){
        return
    }
    return(
    <>
        <div className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-center gap-6 px-5 pb-20 pt-10 sm:pt-12 md:pt-16">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a806f]">Hos Lisa</p>
            <h1 className="mb-2 max-w-full text-wrap text-center font-heading text-4xl font-medium tracking-wide text-[#344034] lg:text-5xl">{page.Header}</h1>
            <div className="w-full rounded-2xl border border-[#e9e6df] bg-white p-6 leading-7 text-[#50534b] shadow-sm md:p-9" dangerouslySetInnerHTML={{ __html: page.Section_1 ?? <></> }} />
            {page.Section_2 ? <div className="w-full rounded-2xl border border-[#e9e6df] bg-white p-6 leading-7 text-[#50534b] shadow-sm md:p-9" dangerouslySetInnerHTML={{ __html: page.Section_2 ?? <></> }} /> : <></>}
            {page.Section_3 ? <div className="w-full rounded-2xl border border-[#e9e6df] bg-white p-6 leading-7 text-[#50534b] shadow-sm md:p-9" dangerouslySetInnerHTML={{ __html: page.Section_3 ?? <></> }} /> : <></>}
            {page.Link ? <a className="btn-primary bg-brand-secondary w-auto text-brand-light" href={page.Link}>{page.Link_Name ?? page.Link}</a> : <></>}
        </div>
    </>
    )
}

import { Link } from "react-router-dom"

export default function Main(){
    return(
        <footer className="border-t border-[#d8d6cc] bg-[#eeeae1] text-[#4c5148]">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-10 sm:grid-cols-2 md:grid-cols-4 md:px-12 md:py-14 lg:px-20">
                <div className="sm:col-span-2"><Link to="/" className="font-heading text-3xl tracking-tight text-[#344034]">Hos Lisa</Link><p className="mt-3 max-w-sm text-sm leading-6 text-[#6b6f65]">Små opplag, personlige detaljer og vesker sydd for hånd i Trondheim.</p><a href="https://www.instagram.com/hos.liisa/" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#4e5b49]">Følg @hos.liisa <span aria-hidden="true">↗</span></a></div>
                <div><h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8d7668]">Finn fram</h2><div className="mt-4 flex flex-col items-start gap-3 text-sm"><Link to="/Products" className="hover:text-[#344034]">Alle vesker</Link><Link to="/#About" className="hover:text-[#344034]">Om Lisa</Link><Link to="/auth" className="hover:text-[#344034]">Logg inn</Link></div></div>
                <div><h2 className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8d7668]">Hjelp</h2><div className="mt-4 flex flex-col items-start gap-3 text-sm"><Link to="/Salgsvilkar" className="hover:text-[#344034]">Salgsvilkår</Link><Link to="/AngrerettOgAngreskjema" className="hover:text-[#344034]">Angrerett og angreskjema</Link><Link to="/Personvernerklering" className="hover:text-[#344034]">Personvernerklæring</Link><a href="mailto:info@hoslisa.com" className="pt-1 text-[#4e5b49]">info@hoslisa.com</a></div></div>
            </div>
            <div className="border-t border-[#d8d6cc] px-6 py-4 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-[#85897c]">© 2026 Hos Lisa · Alle rettigheter forbeholdt</div>
        </footer>
    )
}

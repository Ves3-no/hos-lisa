import type { product } from "../types";
import ProductCard from "./ProductCard"

export default function Main({products, addToCart}: {products: product[] | undefined, addToCart: any}){
    if (!products?.length) return <p className="py-12 text-sm text-[#62665d]">Veskene kommer snart.</p>;
    return <div className="grid grid-cols-1 gap-5 pt-2 sm:grid-cols-2 lg:grid-cols-3">{products.slice(0, 3).map((product, index)=><ProductCard key={product.id} product={product} index={index} addToCart={addToCart}/>)}</div>
}

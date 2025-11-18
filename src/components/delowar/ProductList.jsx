import ProductCard from "../homenew/ProductCard"
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar"

export default function ProductList({products, numberOfColumn}){
    return(
        <div className={`col-span-5 grid grid-cols-${numberOfColumn || 5} gap-4`} >
                    {products?.map((product, idx) => (
                      <ProductCard key={idx} product={product} />
                    ))}
                  </div>
    )
    return(
        <div className={`grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-${numberOfColumn || 4} gap-4`} >
            {
                products?.map((product) => {
                    return <SingleProductDelowar key={product.id} product={product} />
                })
            }
        </div>
    )
}
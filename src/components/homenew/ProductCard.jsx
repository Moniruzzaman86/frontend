import { Check, Heart, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { photo, saving, taka } from "../shop/shop";
import { useWishlist } from "../shop/useWishlist";

export default function ProductCard({ product }) {
    const { addItem, cart } = useCart();
    const addToWishlist = useWishlist();
    if (!product) return null;

    const link = `/product/${product.product_slug}`;
    const inCart = cart?.some((item) => item.id === product.id);
    const inStock = Number(product.stock) > 0;
    const saved = saving(product);
    const label = product.is_pre_order ? "Pre-order" : product.is_featured ? "Best seller" : null;
    const wide = "btn w-full px-3 text-[15px]";

    return (
        <article className="flex h-full flex-col overflow-hidden rounded-[20px] bg-white text-ink border border-line">
            <div className="relative bg-mist">
                <Link to={link} className="block aspect-square p-3" tabIndex={-1} aria-hidden="true">
                    <img src={photo(product.product_image)} alt="" loading="lazy" className="photo" />
                </Link>
                <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2 text-[13px] font-semibold leading-4">
                    {saved > 0 ? <span className="rounded-full bg-signal px-2.5 pb-1 pt-1.5 text-white">{taka(saved)} off</span> : <span />}
                    {label && <span className="hidden rounded-full bg-ink px-2.5 pb-1 pt-1.5 text-white min-[560px]:block">{label}</span>}
                </div>
                <button
                    type="button"
                    aria-label={`Save ${product.product_name} to wishlist`}
                    onClick={() => addToWishlist(product)}
                    className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink transition-colors hover:text-signal"
                >
                    <Heart size={18} />
                </button>
            </div>
            <div className="flex flex-1 flex-col p-3 pt-4 md:p-4">
                <h3 className="line-clamp-2 min-h-[44px] text-[17px] font-semibold leading-[22px]">
                    <Link to={link} className="hover:text-signal">
                        {product.product_name}
                    </Link>
                </h3>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-2 leading-6">
                    <span className="text-xl font-bold md:text-[22px]">{taka(product.final_price)}</span>
                    {saved > 0 && <del className="text-[15px] text-slate">{taka(product.product_price)}</del>}
                </p>
                <p className={`mb-4 mt-1 text-sm font-medium ${inStock ? "text-stock" : "text-slate"}`}>{inStock ? "In stock" : "Out of stock"}</p>
                <div className="mt-auto">
                    {product.is_pre_order ? (
                        <Link to={link} className={`${wide} bg-ink text-white hover:bg-black/75`}>
                            Pre-order
                        </Link>
                    ) : inCart ? (
                        <Link to="/cart" className={`${wide} bg-ink text-white hover:bg-black/75`}>
                            <Check size={17} aria-hidden="true" /> In cart
                        </Link>
                    ) : (
                        <button
                            type="button"
                            disabled={!inStock}
                            onClick={() => addItem({ ...product, quantity: 1 })}
                            className={`${wide} border border-ink/20 hover:border-signal hover:bg-signal hover:text-white`}
                        >
                            <ShoppingBag size={17} aria-hidden="true" /> Add to cart
                        </button>
                    )}
                </div>
            </div>
        </article>
    );
}

import DOMPurify from "dompurify";
import { Check, ChevronRight, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Star, Truck, X, ZoomIn } from "lucide-react";
import moment from "moment";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import axo from "../../assets/axios/Axios";
import ProductCard from "../../components/homenew/ProductCard";
import Rail from "../../components/shop/Rail";
import { photo, readRecent, saveRecent, taka } from "../../components/shop/shop";
import { useShopData } from "../../components/shop/useShopData";
import { useWishlist } from "../../components/shop/useWishlist";
import { useAuthContext } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { PhotoViewer, ZoomPhoto } from "./PhotoZoom";

// Colour names that a browser does not know
const SWATCHES = { "blue titanium": "#3d4354", "natural titanium": "#a49c90", starlight: "#f3ece2", blue: "#a5b8cf" };

/** [{ image, price, options: { Color: "Blue", Storage: "128GB" } }] */
const readVariations = (product) =>
    (product?.variations || [])
        .map((variation) => ({ ...variation, options: Object.fromEntries((variation.attribute_values || []).map(({ attribute, value }) => [attribute.name, value])) }))
        .filter((variation) => Object.keys(variation.options).length > 0);

const matches = (variation, picked) => Object.entries(picked).every(([name, value]) => variation.options[name] === value);

function Stars({ value, size = 17 }) {
    return (
        <span className="flex gap-0.5" role="img" aria-label={`${Number(value).toFixed(1)} out of 5`}>
            {[1, 2, 3, 4, 5].map((step) => (
                <Star key={step} size={size} className={value >= step - 0.25 ? "fill-signal text-signal" : "text-ink/25"} />
            ))}
        </span>
    );
}

function Quantity({ value, onChange, max }) {
    const step = "flex h-10 w-10 items-center justify-center rounded-full bg-white disabled:opacity-40";
    return (
        <div className="inline-flex items-center rounded-full bg-mist p-1">
            <button type="button" aria-label="One fewer" disabled={value <= 1} onClick={() => onChange(value - 1)} className={step}>
                <Minus size={16} />
            </button>
            <span aria-live="polite" className="w-12 text-center text-lg font-semibold tabular-nums">
                {value}
            </span>
            <button type="button" aria-label="One more" disabled={value >= max} onClick={() => onChange(value + 1)} className={step}>
                <Plus size={16} />
            </button>
        </div>
    );
}

function Dialog({ title, onClose, children }) {
    const ref = useRef(null);
    useEffect(() => {
        ref.current?.showModal();
    }, []);
    return (
        <dialog ref={ref} onClose={onClose} onClick={(event) => event.target === ref.current && ref.current.close()} aria-label={title} className="w-[calc(100%-32px)] max-w-xl rounded-[24px] p-0 text-ink backdrop:bg-ink/60">
            <div className="p-5 md:p-8">
                <div className="mb-5 flex items-center justify-between gap-4">
                    <h2 className="display text-2xl md:text-3xl">{title}</h2>
                    <button type="button" aria-label="Close" onClick={() => ref.current.close()} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist">
                        <X size={20} />
                    </button>
                </div>
                {children}
            </div>
        </dialog>
    );
}

function EmiDialog({ price, onClose }) {
    const { data: banks = [] } = useShopData("bankemis");
    const [picked, setPicked] = useState(null);
    const bank = picked ?? banks[0]?.id;
    const { data: plans = [], isLoading } = useShopData(`bankemi/${bank}`, Boolean(bank));
    return (
        <Dialog title="EMI plans" onClose={onClose}>
            <p className="mb-4 text-slate">For a price of {taka(price)}. Pick your card's bank.</p>
            <div className="mb-5 flex flex-wrap gap-2">
                {banks.map((item) => (
                    <button key={item.id} type="button" aria-pressed={item.id === bank} onClick={() => setPicked(item.id)} className={`chip ${item.id === bank ? "chip-on" : ""}`}>
                        {item.bank_name}
                    </button>
                ))}
            </div>
            {plans.length > 0 ? (
                <table className="w-full text-left tabular-nums">
                    <thead className="text-sm text-slate">
                        <tr>
                            <th className="py-2 font-medium">Months</th>
                            <th className="py-2 font-medium">Per month</th>
                            <th className="py-2 font-medium">Bank charge</th>
                            <th className="py-2 text-right font-medium">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {[...plans]
                            .sort((a, b) => a.month - b.month)
                            .map((plan) => {
                                const total = price * (1 + plan.rate / 100);
                                return (
                                    <tr key={plan.id} className="border-t border-line text-lg">
                                        <td className="py-3">{plan.month}</td>
                                        <td className="py-3 font-semibold">{taka(Math.ceil(total / plan.month))}</td>
                                        <td className="py-3">{Number(plan.rate) ? `${plan.rate}%` : "None"}</td>
                                        <td className="py-3 text-right">{taka(Math.round(total))}</td>
                                    </tr>
                                );
                            })}
                    </tbody>
                </table>
            ) : (
                <p className="py-4">{isLoading ? "Loading plans" : "This bank has no plans right now."}</p>
            )}
        </Dialog>
    );
}

function ReviewDialog({ product, onClose, onSaved }) {
    const { user } = useAuthContext();
    const [rating, setRating] = useState(0);
    const [review, setReview] = useState("");
    const [busy, setBusy] = useState(false);

    const submit = async (event) => {
        event.preventDefault();
        if (!rating) return toast.error("Choose a star rating first");
        setBusy(true);
        try {
            const { data } = await axo.post("customer/review/rating/add", { product_id: product.id, rating, review }, { headers: { Authorization: `Bearer ${user.token}` } });
            if (data?.success) {
                toast.success(data.message || "Review posted");
                onSaved();
                onClose();
            } else toast.error(data?.message || "That review could not be posted");
        } catch (error) {
            toast.error(error.response?.data?.message || "That review could not be posted. Please try again.");
        }
        setBusy(false);
    };

    return (
        <Dialog title="Write a review" onClose={onClose}>
            <form onSubmit={submit} className="grid gap-5">
                <fieldset>
                    <legend className="mb-2 font-medium">Your rating</legend>
                    <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((step) => (
                            <button key={step} type="button" aria-label={`${step} stars`} aria-pressed={rating === step} onClick={() => setRating(step)} className="p-1">
                                <Star size={30} className={rating >= step ? "fill-signal text-signal" : "text-ink/30"} />
                            </button>
                        ))}
                    </div>
                </fieldset>
                <label className="grid gap-2 font-medium">
                    Your review
                    <textarea required rows={5} value={review} onChange={(event) => setReview(event.target.value)} className="rounded-2xl border border-ink/25 p-4 font-normal" />
                </label>
                <button type="submit" disabled={busy} className="btn-red">
                    {busy ? "Posting" : "Post review"}
                </button>
            </form>
        </Dialog>
    );
}

export default function ProductPage() {
    const { productName } = useParams();
    const { data, isError, refetch } = useShopData(`product/${productName}`);
    const product = data?.[0];

    if (isError)
        return (
            <section className="wrap py-24 text-center">
                <h1 className="display text-4xl">We couldn't find that product</h1>
                <p className="mt-4 text-lg text-slate">It may have been renamed or sold out.</p>
                <Link to="/category" className="btn-red mt-8">
                    Browse all products
                </Link>
            </section>
        );
    if (!product)
        return (
            <div role="status" aria-label="Loading product" className="wrap grid animate-pulse gap-10 py-16 lg:grid-cols-[minmax(0,560px)_1fr]">
                <div className="aspect-square rounded-[28px] bg-mist" />
                <div className="hidden rounded-[28px] bg-mist lg:block" />
            </div>
        );
    return <Product key={product.id} product={product} related={data[3] || []} reload={refetch} />;
}

function Product({ product, related, reload }) {
    const { addItem, addItemForce, cart } = useCart();
    const { user } = useAuthContext();
    const addToWishlist = useWishlist();
    const navigate = useNavigate();

    const variations = readVariations(product);
    const [picked, setPicked] = useState(variations[0]?.options || {});
    const variation = variations.find((item) => matches(item, picked) && Object.keys(item.options).length === Object.keys(picked).length);
    const names = [...new Set(variations.flatMap((item) => Object.keys(item.options)))];

    const [image, setImage] = useState(variation?.image || product.product_image);
    const [count, setCount] = useState(1);
    const [tab, setTab] = useState("Specification");
    const [dialog, setDialog] = useState(null);
    const [barShown, setBarShown] = useState(false);
    const [recent] = useState(() => readRecent().filter((item) => item.id !== product.id).slice(0, 4));
    const buttons = useRef(null);

    const price = Number(variation?.price ?? product.final_price);
    // A dearer option keeps the same taka saving as the base product
    const regular = Number(product.product_price) + (price - Number(product.final_price));
    const saved = regular - price;
    const stock = Number(variation?.stock ?? product.stock) || 0;
    const images = [...new Set([product.product_image, ...(product.gallery || []).map((item) => item.product_image), ...variations.map((item) => item.image)])].filter(Boolean);
    const specs = product.specs || [];
    const reviews = product.reviews || [];
    const rating = Number(product.reviews_avg_rating) || 0;
    const inCart = cart.some((item) => item.id === product.id && item.product_variation?.id === variation?.id);
    const warranty = product.warranty?.warranty_duration;

    useEffect(() => {
        document.title = `${product.product_name} | GadgetHut`;
        saveRecent(product);
        return () => {
            document.title = "GadgetHut: phones, watches and gadgets";
        };
    }, [product]);

    useEffect(() => {
        if (user?.token) axo.post("recently-view", { product_id: product.id }, { headers: { Authorization: `Bearer ${user.token}` } }).catch(() => {});
    }, [product.id, user?.token]);

    // The bottom bar keeps the price and buttons at hand whenever the main ones are off screen
    useEffect(() => {
        const watcher = new IntersectionObserver(([entry]) => setBarShown(!entry.isIntersecting));
        watcher.observe(buttons.current);
        return () => watcher.disconnect();
    }, []);

    const choose = (name, value) => {
        const wanted = { ...picked, [name]: value };
        const next = variations.find((item) => matches(item, wanted)) || variations.find((item) => item.options[name] === value);
        setPicked(next.options);
        if (next.image) setImage(next.image);
        setCount(1);
    };

    const add = () => {
        if (variation) {
            if (!inCart) addItemForce({ ...product, quantity: count, product_variation: variation });
        } else addItem({ ...product, quantity: count });
    };
    const addToCart = () => {
        if (inCart) return navigate("/cart");
        add();
        toast.success("Added to your cart");
    };
    const buyNow = () => {
        if (!inCart) add();
        navigate("/checkout");
    };

    const buyLabel = product.is_pre_order ? "Pre-order now" : "Buy now";
    const cartLabel = inCart ? (
        <>
            <Check size={19} aria-hidden="true" /> Go to cart
        </>
    ) : (
        <>
            <ShoppingBag size={19} aria-hidden="true" /> Add to cart
        </>
    );
    const card = "rounded-[20px] border border-line p-4 md:p-5";

    return (
        <div className="pb-6">
            <nav aria-label="Breadcrumb" className="wrap pt-6">
                <ol className="flex flex-wrap items-center gap-1.5 text-[15px] text-slate">
                    <li>
                        <Link to="/" className="hover:text-ink">
                            Home
                        </Link>
                    </li>
                    <ChevronRight size={15} aria-hidden="true" />
                    <li>
                        <Link to={`/category?catIds=${product.category?.id}`} className="hover:text-ink">
                            {product.category?.category_name}
                        </Link>
                    </li>
                    <ChevronRight size={15} aria-hidden="true" />
                    <li aria-current="page" className="font-medium text-ink">
                        {product.product_name}
                    </li>
                </ol>
            </nav>

            <section className="wrap mt-5 grid gap-8 lg:grid-cols-[minmax(0,560px)_minmax(0,1fr)] lg:gap-12">
                <div className="lg:sticky lg:top-[170px] lg:self-start">
                    <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[24px] bg-mist lg:rounded-[32px]">
                        <ZoomPhoto image={image} alt={product.product_name} onOpen={() => setDialog("photos")} />
                        <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-white">
                            <ZoomIn size={20} />
                        </span>
                        <button type="button" aria-label="Save to wishlist" onClick={() => addToWishlist(product)} className="absolute right-4 top-4 flex h-12 w-12 items-center justify-center rounded-full bg-white transition-colors hover:text-signal">
                            <Heart size={21} />
                        </button>
                    </div>
                    {images.length > 1 && (
                        <ul className="mt-3 flex flex-wrap gap-3">
                            {images.map((name, index) => (
                                <li key={name}>
                                    <button
                                        type="button"
                                        aria-label={`Photo ${index + 1}`}
                                        aria-pressed={name === image}
                                        onClick={() => setImage(name)}
                                        className={`block h-20 w-20 rounded-2xl border-2 bg-mist p-1.5 md:h-24 md:w-24 ${name === image ? "border-signal" : "border-transparent hover:border-ink/25"}`}
                                    >
                                        <img src={photo(name)} alt="" className="photo" />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="min-w-0">
                    <Link to={`/category?brandIds=${product.brand?.id}`} className="font-semibold text-signal hover:underline">
                        {product.brand?.brand_name}
                    </Link>
                    <h1 className="display mt-1 text-[34px] md:text-5xl">{product.product_name}</h1>
                    {product.short_des && <p className="mt-3 max-w-[60ch] text-lg leading-snug text-slate">{product.short_des}</p>}
                    {reviews.length > 0 && (
                        <a href="#details" onClick={() => setTab("Reviews")} className="mt-3 inline-flex items-center gap-2 font-medium">
                            <Stars value={rating} /> <span className="pt-0.5 underline underline-offset-4">{reviews.length === 1 ? "1 review" : `${reviews.length} reviews`}</span>
                        </a>
                    )}

                    <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                        <span className="display text-[38px] tabular-nums md:text-[44px]">{taka(price)}</span>
                        {saved > 0 && (
                            <>
                                <del className="text-xl text-slate">{taka(regular)}</del>
                                <span className="font-semibold text-signal">You save {taka(saved)}</span>
                            </>
                        )}
                    </div>
                    <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-[17px]">
                        <div className="flex gap-1.5">
                            <dt className="text-slate">Availability:</dt>
                            <dd className={`font-semibold ${stock > 0 ? "text-stock" : "text-signal"}`}>{product.is_pre_order ? "Pre-order" : stock > 0 ? "In stock" : "Out of stock"}</dd>
                        </div>
                        <div className="flex gap-1.5">
                            <dt className="text-slate">Code:</dt>
                            <dd className="font-semibold">{product.sku || product.id}</dd>
                        </div>
                    </dl>

                    {names.length > 0 && (
                        <div className="mt-6 grid gap-3 min-[560px]:grid-cols-2">
                            {names.map((name) => (
                                <fieldset key={name} className={card}>
                                    <legend className="float-left mb-3 w-full text-[17px]">
                                        <b className="font-semibold">{name === "Color" ? "Colour" : name}:</b> <span className="text-slate">{picked[name]}</span>
                                    </legend>
                                    <div className="clear-both flex flex-wrap gap-2">
                                        {[...new Set(variations.map((item) => item.options[name]).filter(Boolean))].map((value) => (
                                            <button
                                                key={value}
                                                type="button"
                                                aria-pressed={picked[name] === value}
                                                onClick={() => choose(name, value)}
                                                className={`chip flex items-center gap-2 border-2 ${picked[name] === value ? "border-signal" : ""}`}
                                            >
                                                {name === "Color" && <span className="-mt-0.5 h-4 w-4 rounded-full ring-1 ring-ink/20" style={{ backgroundColor: SWATCHES[value.toLowerCase()] || value }} />}
                                                {value}
                                            </button>
                                        ))}
                                    </div>
                                </fieldset>
                            ))}
                        </div>
                    )}

                    {specs.length > 1 && (
                        <div className="mt-6 rounded-[20px] bg-mist p-4 md:p-6">
                            <h2 className="text-lg font-semibold">Key features</h2>
                            <dl className="mt-2 grid gap-1.5 text-[17px] leading-snug">
                                {specs
                                    .filter((spec) => spec.name !== "Brand")
                                    .slice(0, 4)
                                    .map((spec) => (
                                        <div key={spec.id} className="flex gap-2">
                                            <dt className="shrink-0 text-slate">{spec.name}:</dt>
                                            <dd className="font-medium">{spec.value}</dd>
                                        </div>
                                    ))}
                            </dl>
                        </div>
                    )}

                    <div className="mt-6 flex items-center gap-4">
                        <span className="text-[17px] font-semibold">Quantity</span>
                        <Quantity value={count} onChange={setCount} max={Math.max(1, stock)} />
                    </div>
                    <div ref={buttons} className="mt-5 grid grid-cols-2 gap-3">
                        <button type="button" disabled={!stock} onClick={buyNow} className="btn-red min-h-[56px] text-lg">
                            {buyLabel}
                        </button>
                        <button type="button" disabled={!stock} onClick={addToCart} className="btn-line min-h-[56px] text-lg">
                            {cartLabel}
                        </button>
                    </div>

                    <ul className="mt-4 grid gap-3 min-[560px]:grid-cols-2">
                        <li className="flex items-center justify-between gap-3 rounded-[20px] bg-[#fdeced] p-4 min-[560px]:col-span-2 md:px-5">
                            <span className="leading-snug">
                                <b className="font-semibold">EMI available</b>
                                <span className="block text-[15px] text-ink/70">Split the price over up to 12 months</span>
                            </span>
                            <button type="button" onClick={() => setDialog("emi")} className="shrink-0 font-semibold underline underline-offset-4">
                                View plans
                            </button>
                        </li>
                        <li className={`${card} flex items-center gap-4`}>
                            <Truck size={26} strokeWidth={1.6} className="shrink-0 text-signal" aria-hidden="true" />
                            <span className="leading-snug">
                                <b className="font-semibold">Cash on delivery</b>
                                <span className="block text-[15px] text-slate">৳60 in Dhaka, ৳120 outside</span>
                            </span>
                        </li>
                        <li className={`${card} flex items-center gap-4`}>
                            <ShieldCheck size={26} strokeWidth={1.6} className="shrink-0 text-signal" aria-hidden="true" />
                            <span className="leading-snug">
                                <b className="font-semibold">Warranty</b>
                                <span className="block text-[15px] text-slate">{warranty || "Not included with this product"}</span>
                            </span>
                        </li>
                    </ul>
                </div>
            </section>

            <section id="details" className={`wrap mt-16 grid scroll-mt-44 gap-12 lg:mt-24 ${recent.length ? "lg:grid-cols-[minmax(0,1fr)_380px]" : ""}`}>
                <div className="min-w-0">
                    <div role="tablist" aria-label="Product details" className="rail gap-2 p-1">
                        {["Specification", "Description", "Warranty", ...(product.product_video ? ["Video"] : []), "Reviews"].map((name) => (
                            <button key={name} type="button" role="tab" id={`tab-${name}`} aria-selected={tab === name} aria-controls="tab-panel" onClick={() => setTab(name)} className={`chip px-5 text-[17px] ${tab === name ? "chip-on" : ""}`}>
                                {name}
                                {name === "Reviews" && reviews.length > 0 && ` (${reviews.length})`}
                            </button>
                        ))}
                    </div>
                    <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${tab}`} className="mt-6 text-lg leading-relaxed">
                        {tab === "Specification" &&
                            (specs.length ? (
                                <table className="w-full border-separate border-spacing-0 overflow-hidden rounded-[20px] border border-line text-left leading-snug">
                                    <tbody>
                                        {specs.map((spec, index) => (
                                            <tr key={spec.id} className={index % 2 ? "" : "bg-mist"}>
                                                <th scope="row" className="w-[34%] px-4 pb-3 pt-4 align-top font-medium text-slate md:px-6">
                                                    {spec.name}
                                                </th>
                                                <td className="px-4 pb-3 pt-4 font-medium md:px-6">{spec.value}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            ) : (
                                <p>No specification has been added for this product yet.</p>
                            ))}
                        {tab === "Description" && <div className="max-w-[68ch] [&_p]:mb-4" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(product.product_descriptions || "No description yet.") }} />}
                        {tab === "Warranty" && (
                            <p className="max-w-[68ch]">
                                {warranty ? `This product comes with a ${warranty.toLowerCase().replace(/s$/, "")} warranty from the date on your invoice.` : "This product is sold without a warranty."}{" "}
                                <Link to="/info/warranty" className="font-semibold underline underline-offset-4">
                                    How warranty works
                                </Link>
                            </p>
                        )}
                        {tab === "Video" && <iframe title={`${product.product_name} video`} src={product.product_video} className="aspect-video w-full rounded-[20px]" allowFullScreen />}
                        {tab === "Reviews" && (
                            <>
                                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-mist p-5 md:p-6">
                                    {reviews.length ? (
                                        <p className="flex items-center gap-4">
                                            <b className="display text-4xl">{rating.toFixed(1)}</b>
                                            <span className="text-base leading-snug">
                                                <Stars value={rating} />
                                                From {reviews.length === 1 ? "1 review" : `${reviews.length} reviews`}
                                            </span>
                                        </p>
                                    ) : (
                                        <p>No reviews yet. Be the first to write one.</p>
                                    )}
                                    <button type="button" className="btn-dark" onClick={() => (user?.token ? setDialog("review") : navigate("/user/login"))}>
                                        {user?.token ? "Write a review" : "Sign in to review"}
                                    </button>
                                </div>
                                <ul>
                                    {reviews.map((item) => (
                                        <li key={item.id} className="border-b border-line py-6">
                                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-base">
                                                <Stars value={item.rating} />
                                                {item.user?.name && <b className="pt-0.5 font-semibold">{item.user.name}</b>}
                                                <span className="pt-0.5 text-slate">{moment(item.created_at).fromNow()}</span>
                                            </div>
                                            <p className="mt-2 max-w-[68ch]">{item.review}</p>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </div>
                </div>

                {recent.length > 0 && (
                    <aside>
                        <h2 className="display text-[28px]">Recently viewed</h2>
                        <ul className="mt-5 grid gap-3 min-[560px]:grid-cols-2 lg:grid-cols-1">
                            {recent.map((item) => (
                                <li key={item.id}>
                                    <Link to={`/product/${item.product_slug}`} className="flex items-center gap-4 rounded-[20px] border border-line p-3 transition-colors hover:border-ink">
                                        <span className="h-20 w-20 shrink-0 rounded-2xl bg-mist p-1.5">
                                            <img src={photo(item.product_image)} alt="" className="photo" />
                                        </span>
                                        <span className="leading-snug">
                                            <span className="line-clamp-2 font-medium">{item.product_name}</span>
                                            <b className="text-lg font-bold">{taka(item.final_price)}</b>
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </aside>
                )}
            </section>

            {related.length > 0 && (
                <section className="wrap mt-16 lg:mt-24">
                    <Rail title="You may also like">
                        {related.map((item) => (
                            <div key={item.id} className="w-[47%] shrink-0 snap-start min-[560px]:w-[240px] xl:w-[calc((100%-64px)/5)]">
                                <ProductCard product={item} />
                            </div>
                        ))}
                    </Rail>
                </section>
            )}

            {barShown && (
                <div className="fixed inset-x-0 bottom-[calc(60px+env(safe-area-inset-bottom))] z-40 border-t border-line bg-white lg:bottom-0 lg:shadow-[0_-12px_40px_rgba(11,11,13,0.08)]">
                    <div className="wrap flex items-center gap-3 py-2.5 lg:gap-6 lg:py-3">
                        <span className="hidden h-14 w-14 shrink-0 rounded-xl bg-mist p-1 lg:block">
                            <img src={photo(image)} alt="" className="photo" />
                        </span>
                        <p className="mr-auto min-w-0 leading-tight">
                            <span className="hidden truncate font-medium lg:block">{[product.product_name, ...Object.values(picked)].join(", ")}</span>
                            <b className="text-xl font-bold tabular-nums lg:text-2xl">{taka(price)}</b>
                        </p>
                        <span className="hidden md:block">
                            <Quantity value={count} onChange={setCount} max={Math.max(1, stock)} />
                        </span>
                        <button type="button" aria-label={inCart ? "Go to cart" : "Add to cart"} disabled={!stock} onClick={addToCart} className="btn-line px-4 min-[560px]:px-6">
                            <span className="min-[560px]:hidden">{inCart ? <Check size={20} /> : <ShoppingBag size={20} />}</span>
                            <span className="hidden items-center gap-2 min-[560px]:flex">{cartLabel}</span>
                        </button>
                        <button type="button" disabled={!stock} onClick={buyNow} className="btn-red">
                            {buyLabel}
                        </button>
                    </div>
                </div>
            )}

            {dialog === "photos" && <PhotoViewer images={images} image={image} onPick={setImage} alt={product.product_name} onClose={() => setDialog(null)} />}
            {dialog === "emi" && <EmiDialog price={price} onClose={() => setDialog(null)} />}
            {dialog === "review" && <ReviewDialog product={product} onClose={() => setDialog(null)} onSaved={reload} />}
        </div>
    );
}

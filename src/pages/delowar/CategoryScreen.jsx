import { SlidersHorizontal, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../../components/homenew/ProductCard";
import { useShopData } from "../../components/shop/useShopData";

const SORTS = [
    ["latest", "Newest first"],
    ["price_low_to_high", "Price, low to high"],
    ["price_high_to_low", "Price, high to low"],
];
const OFFERS = { "flash-sale": ["Flash sale", "flashsale"], "pre-order": ["Pre-order", "preorder"] };
const NAMES = { search: "search", catIds: "cat_ids", subcatIds: "subcat_ids", brandIds: "brand_ids", warrantyIds: "warranty_ids", minPrice: "min_price", maxPrice: "max_price", sort: "sort", inStock: "in_stock" };

const ids = (text) => (text ? text.split(",") : []);

function Options({ title, items = [], name, picked, onToggle }) {
    if (!items.length) return null;
    return (
        <details open className="border-b border-line py-4">
            <summary className="cursor-pointer text-lg font-semibold">{title}</summary>
            <ul className="mt-3 grid gap-2.5">
                {items.map((item) => (
                    <li key={item.id}>
                        <label className="flex cursor-pointer items-center gap-3">
                            <input type="checkbox" checked={picked.includes(String(item.id))} onChange={() => onToggle(String(item.id))} className="h-[18px] w-[18px] shrink-0 accent-signal" />
                            <span className="pt-0.5 leading-tight">{item[name]}</span>
                        </label>
                    </li>
                ))}
            </ul>
        </details>
    );
}

export default function CategoryScreen() {
    const [params, setParams] = useSearchParams();
    const get = (name) => params.get(name) || "";
    const [filters, setFilters] = useState(false);
    const [prices, setPrices] = useState({ min: get("minPrice"), max: get("maxPrice") });
    const page = Number(get("page")) || 1;
    const offer = OFFERS[get("show")];

    useEffect(() => setPrices({ min: params.get("minPrice") || "", max: params.get("maxPrice") || "" }), [params]);

    const query = new URLSearchParams({ page });
    Object.entries(NAMES).forEach(([ours, api]) => get(ours) && query.set(api, get(ours)));
    const { data, isLoading, isError, refetch } = useShopData(offer ? offer[1] : `filter-products?${decodeURIComponent(query)}`);
    const products = (offer ? data : data?.data) || [];
    const total = offer ? products.length : data?.total || 0;
    const pages = offer ? 1 : data?.last_page || 1;

    const { data: categories } = useShopData("categories");
    const { data: subcategories } = useShopData("subcategories");
    const { data: brands } = useShopData("brands");
    const { data: warranties } = useShopData("warranties");

    // Any new filter starts again from page 1 and leaves the offer pages
    const update = (changes) => {
        const next = new URLSearchParams(params);
        next.delete("page");
        next.delete("show");
        Object.entries(changes).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
        setParams(next, { preventScrollReset: true });
    };
    const toggle = (name) => (id) => {
        const list = ids(get(name));
        update({ [name]: (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]).join(",") });
    };

    const only = (list, name, key) => (ids(get(name)).length === 1 ? list?.find((item) => String(item.id) === get(name))?.[key] : null);
    const title =
        offer?.[0] ||
        (get("search") && `Results for “${get("search")}”`) ||
        only(subcategories, "subcatIds", "subcategory_name") ||
        only(categories, "catIds", "category_name") ||
        only(brands, "brandIds", "brand_name") ||
        "All products";
    const filtered = [...params.keys()].some((key) => key !== "page" && key !== "sort");
    const typeOf = ids(get("catIds"));
    const types = (subcategories || []).filter((item) => typeOf.includes(String(item.category_id)));

    return (
        <section className="wrap py-8 lg:py-12">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
                <div>
                    <h1 className="display text-4xl md:text-[56px]">{title}</h1>
                    <p role="status" className="mt-2 text-lg text-slate">
                        {isLoading ? "Loading products" : `${total} ${total === 1 ? "product" : "products"}`}
                    </p>
                </div>
                <div className="flex w-full gap-3 min-[560px]:w-auto">
                    <button type="button" aria-expanded={filters} onClick={() => setFilters(!filters)} className="btn-line flex-1 lg:hidden">
                        <SlidersHorizontal size={18} aria-hidden="true" /> Filters
                    </button>
                    {!offer && (
                        <select aria-label="Sort by" value={get("sort") || "latest"} onChange={(event) => update({ sort: event.target.value })} className="h-12 flex-1 rounded-full border border-ink/20 bg-white px-5 pt-0.5 font-medium">
                            {SORTS.map(([value, text]) => (
                                <option key={value} value={value}>
                                    {text}
                                </option>
                            ))}
                        </select>
                    )}
                </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
                <aside aria-label="Filters" className={filters ? "" : "hidden lg:block"}>
                    {filtered && (
                        <button type="button" onClick={() => setParams({}, { preventScrollReset: true })} className="mb-2 flex items-center gap-2 font-semibold text-signal hover:underline">
                            <X size={17} aria-hidden="true" /> Clear all filters
                        </button>
                    )}
                    <Options title="Category" items={categories} name="category_name" picked={typeOf} onToggle={toggle("catIds")} />
                    <form
                        className="border-b border-line py-4"
                        onSubmit={(event) => {
                            event.preventDefault();
                            update({ minPrice: prices.min || (prices.max && "1"), maxPrice: prices.max || (prices.min && "1000000") });
                        }}
                    >
                        <fieldset>
                            <legend className="text-lg font-semibold">Price</legend>
                            <div className="mt-3 flex items-center gap-2">
                                {["min", "max"].map((end) => (
                                    <input
                                        key={end}
                                        type="number"
                                        min="1"
                                        inputMode="numeric"
                                        aria-label={end === "min" ? "Lowest price" : "Highest price"}
                                        placeholder={end === "min" ? "From" : "To"}
                                        value={prices[end]}
                                        onChange={(event) => setPrices({ ...prices, [end]: event.target.value })}
                                        className="h-11 w-full min-w-0 rounded-xl border border-ink/20 px-3 pt-0.5"
                                    />
                                ))}
                                <button type="submit" className="h-11 shrink-0 rounded-xl bg-ink px-4 pt-0.5 font-semibold text-white">
                                    Apply
                                </button>
                            </div>
                        </fieldset>
                    </form>
                    <label className="flex cursor-pointer items-center gap-3 border-b border-line py-4 text-lg font-semibold">
                        <input type="checkbox" checked={get("inStock") === "true"} onChange={(event) => update({ inStock: event.target.checked && "true" })} className="h-[18px] w-[18px] accent-signal" />
                        <span className="pt-0.5">In stock only</span>
                    </label>
                    <Options title="Brand" items={brands} name="brand_name" picked={ids(get("brandIds"))} onToggle={toggle("brandIds")} />
                    <Options title="Warranty" items={warranties} name="warranty_duration" picked={ids(get("warrantyIds"))} onToggle={toggle("warrantyIds")} />
                </aside>

                <div>
                    {types.length > 1 && (
                        <div className="mb-6 flex flex-wrap gap-2">
                            {types.map((type) => (
                                <button key={type.id} type="button" onClick={() => setParams({ subcatIds: type.id })} className="chip">
                                    {type.subcategory_name}
                                </button>
                            ))}
                        </div>
                    )}
                    {isError ? (
                        <div className="rounded-[24px] bg-mist px-6 py-16 text-center">
                            <h2 className="display text-2xl">The shop is still waking up</h2>
                            <p className="mt-3 text-lg text-slate">This can take about a minute after a quiet spell.</p>
                            <button type="button" onClick={() => refetch()} className="btn-red mt-6">
                                Try again
                            </button>
                        </div>
                    ) : !isLoading && !products.length ? (
                        <div className="rounded-[24px] bg-mist px-6 py-16 text-center">
                            <h2 className="display text-2xl">Nothing matches</h2>
                            <p className="mt-3 text-lg text-slate">Try a shorter search or fewer filters.</p>
                            <button type="button" onClick={() => setParams({})} className="btn-red mt-6">
                                Show all products
                            </button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 gap-3 min-[560px]:gap-4 md:grid-cols-3 xl:grid-cols-4">
                            {products.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                    {pages > 1 && (
                        <nav aria-label="Pages" className="mt-10 flex flex-wrap gap-2">
                            {Array.from({ length: pages }, (_, index) => index + 1).map((number) => (
                                <button
                                    key={number}
                                    type="button"
                                    aria-current={number === page ? "page" : undefined}
                                    onClick={() => {
                                        const next = new URLSearchParams(params);
                                        next.set("page", number);
                                        setParams(next);
                                    }}
                                    className={`h-11 w-11 rounded-full border pt-0.5 font-semibold ${number === page ? "border-ink bg-ink text-white" : "border-line hover:border-ink"}`}
                                >
                                    {number}
                                </button>
                            ))}
                        </nav>
                    )}
                </div>
            </div>
        </section>
    );
}

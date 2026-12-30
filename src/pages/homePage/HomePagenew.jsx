import { ArrowRight, BadgeCheck, Banknote, CalendarClock, Truck } from "lucide-react";
import { useContext, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "swiper/css";
import "swiper/css/pagination";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import ProductCard from "../../components/homenew/ProductCard";
import Rail from "../../components/shop/Rail";
import { byDiscount, byNewest, byPopular, photo } from "../../components/shop/shop";
import { useShopData } from "../../components/shop/useShopData";
import { AllBrand } from "../../context/BrandsContext";
import { AllCategorie } from "../../context/CategoriesContext";
import { AllSettings } from "../../context/SettingsContext";
import { AllSliders } from "../../context/SliderContext";

const bannerLink = (banner) => (banner.ref_type === "category" && banner.refer_id ? `/category?catIds=${banner.refer_id}` : "/category");

function Tabs({ options, value, onChange, dark = false, label }) {
    return (
        <div role="group" aria-label={label} className="flex flex-wrap gap-2">
            {options.map(([key, text]) => (
                <button
                    key={key}
                    type="button"
                    aria-pressed={value === key}
                    onClick={() => onChange(key)}
                    className={`chip ${dark ? (value === key ? "border-white" : "border-white/30 bg-transparent text-white hover:border-white") : value === key ? "chip-on" : ""}`}
                >
                    {text}
                </button>
            ))}
        </div>
    );
}

function Hero({ banners }) {
    const sliders = useContext(AllSliders);
    const slides = sliders.filter((slider) => slider.name === "HeroMainSlider").flatMap((slider) => JSON.parse(slider.image || "[]").map((image) => ({ ...slider, image })));
    const sides = ["slider_banner_one", "slider_banner_two"].map((position) => banners.find((banner) => banner.banner_position === position)).filter(Boolean);
    const stillness = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    return (
        <section aria-label="Offers" className="wrap pt-4 lg:pt-6">
            <h1 className="sr-only">Clickmart: phones, watches and gadgets in Bangladesh</h1>
            <div className="grid gap-4 lg:grid-cols-[2.42fr_1fr] lg:gap-5">
                <div className="aspect-[1868/948] min-w-0 overflow-hidden rounded-[20px] bg-mist lg:rounded-[28px]">
                    {slides.length > 0 && (
                        <Swiper
                            modules={[A11y, Autoplay, Pagination]}
                            loop={slides.length > 1}
                            autoplay={stillness ? false : { delay: 6000, pauseOnMouseEnter: true, disableOnInteraction: true }}
                            pagination={{ clickable: true }}
                            className="h-full"
                            style={{ "--swiper-pagination-color": "#e3121b", "--swiper-pagination-bottom": "14px" }}
                        >
                            {slides.map((slide, index) => (
                                <SwiperSlide key={slide.image}>
                                    <Link to={slide.url || "/category"} className="block h-full">
                                        <img src={photo(slide.image)} alt={slide.caption1 || "Offer"} fetchpriority={index ? "low" : "high"} className="h-full w-full object-cover" />
                                    </Link>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                    )}
                </div>
                <div className="grid grid-cols-2 gap-4 lg:grid-cols-1 lg:gap-5">
                    {sides.map((banner) => (
                        <Link key={banner.id} to={bannerLink(banner)} className="block aspect-[920/534] overflow-hidden rounded-[16px] bg-mist lg:aspect-auto lg:rounded-[28px]">
                            <img src={photo(banner.image)} alt={banner.title || "Offer"} className="h-full w-full object-cover" />
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

const PROMISES = [
    [Banknote, "Cash on delivery", "Pay when it arrives"],
    [Truck, "Nationwide delivery", "৳60 in Dhaka, ৳120 outside"],
    [CalendarClock, "Monthly EMI", "Up to 12 months"],
    [BadgeCheck, "Clear warranty", "Listed on every product"],
];

function Promises() {
    return (
        <section aria-label="Why shop here" className="wrap mt-4 lg:mt-5">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-[20px] bg-mist px-4 py-5 md:px-8 lg:grid-cols-4 lg:rounded-[28px] lg:py-6">
                {PROMISES.map(([Icon, title, text]) => (
                    <li key={title} className="flex items-center gap-3 lg:gap-4">
                        <Icon size={28} strokeWidth={1.6} className="shrink-0 text-signal" aria-hidden="true" />
                        <span className="pt-1 leading-tight">
                            <b className="block font-semibold lg:text-lg lg:leading-tight">{title}</b>
                            <span className="text-sm text-slate lg:text-[15px]">{text}</span>
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

function Categories() {
    const categories = useContext(AllCategorie);
    if (!categories.length) return null;
    return (
        <section className="wrap mt-14 lg:mt-20">
            <h2 className="display mb-6 text-3xl md:text-[40px]">Categories</h2>
            <ul className="grid grid-cols-4 gap-x-3 gap-y-6 lg:grid-cols-8 lg:gap-x-5">
                {categories.slice(0, 8).map((category) => (
                    <li key={category.id}>
                        <Link to={`/category?catIds=${category.id}`} className="group block text-center">
                            <span className="block aspect-square overflow-hidden rounded-[18px] bg-mist p-2 lg:rounded-[26px] lg:p-4">
                                <img src={photo(category.category_image)} alt="" className="photo transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none" />
                            </span>
                            <span className="mt-3 block text-sm font-medium leading-tight group-hover:text-signal lg:text-[17px]">{category.category_name}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}

// The API sends "2027-01-02 01:03:52" in Bangladesh time
const endTime = (text) => (text ? new Date(`${text.replace(" ", "T")}+06:00`).getTime() : 0);

function Countdown({ until }) {
    const [now, setNow] = useState(Date.now());
    useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), 1000);
        return () => clearInterval(timer);
    }, []);
    const left = Math.floor((until - now) / 1000);
    if (!until || left <= 0) return null;
    const parts = [
        [Math.floor(left / 86400), "days"],
        [Math.floor(left / 3600) % 24, "hrs"],
        [Math.floor(left / 60) % 60, "min"],
        [left % 60, "sec"],
    ];
    return (
        <div role="timer" aria-label="Sale ends in" className="flex gap-2">
            {parts.map(([value, unit]) => (
                <span key={unit} className="w-[54px] rounded-xl bg-white pb-1 pt-2 text-center text-ink">
                    <b className="block text-[22px] font-bold tabular-nums leading-none">{String(value).padStart(2, "0")}</b>
                    <span className="text-xs text-slate">{unit}</span>
                </span>
            ))}
        </div>
    );
}

const CARD = "w-[47%] shrink-0 snap-start min-[560px]:w-[240px] xl:w-[calc((100%-64px)/5)]";

function FlashSale() {
    const { data = [] } = useShopData("flashsale");
    const settings = useContext(AllSettings);
    const [sort, setSort] = useState("popular");
    const products = useMemo(() => [...data].sort(sort === "popular" ? byPopular : byDiscount), [data, sort]);
    if (!products.length) return null;
    return (
        <section className="on-dark mt-14 bg-garnet py-12 text-white lg:mt-20 lg:py-16">
            <div className="wrap">
                <Rail
                    dark
                    title="Flash sale"
                    aside={
                        <>
                            <Countdown until={endTime(settings?.flash_sale_date)} />
                            <Tabs
                                dark
                                label="Sort the flash sale"
                                value={sort}
                                onChange={setSort}
                                options={[
                                    ["popular", "Popular"],
                                    ["discount", "Biggest saving"],
                                ]}
                            />
                        </>
                    }
                >
                    {products.map((product) => (
                        <div key={product.id} className={CARD}>
                            <ProductCard product={product} />
                        </div>
                    ))}
                </Rail>
            </div>
        </section>
    );
}

const SORTS = { newest: byNewest, sellers: byPopular, value: byDiscount };

function Trending({ products }) {
    const [tab, setTab] = useState("sellers");
    const list = useMemo(() => products.filter((product) => !product.is_pre_order).sort(SORTS[tab]).slice(0, 10), [products, tab]);
    if (!list.length) return null;
    return (
        <section className="wrap mt-14 lg:mt-20">
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <h2 className="display text-3xl md:text-[40px]">Trending now</h2>
                <Tabs
                    label="Sort trending products"
                    value={tab}
                    onChange={setTab}
                    options={[
                        ["sellers", "Best sellers"],
                        ["newest", "Newest"],
                        ["value", "Best value"],
                    ]}
                />
                <Link to="/category" className="ml-auto hidden items-center gap-2 pt-1 font-semibold hover:text-signal md:flex">
                    See all products <ArrowRight size={18} aria-hidden="true" />
                </Link>
            </div>
            <div className="grid grid-cols-2 gap-3 min-[560px]:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {list.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}

function Promos({ banners }) {
    const pair = banners.filter((banner) => banner.banner_position === "banner_two").slice(0, 2);
    return (
        <section aria-label="More offers" className="wrap mt-14 grid gap-4 md:grid-cols-2 lg:mt-20 lg:gap-5">
            {pair.map((banner) => (
                <Link key={banner.id} to={bannerLink(banner)} className="block aspect-[1320/560] overflow-hidden rounded-[20px] bg-mist lg:rounded-[28px]">
                    <img src={photo(banner.image)} alt={banner.title || "Offer"} loading="lazy" className="h-full w-full object-cover" />
                </Link>
            ))}
        </section>
    );
}

function ProductRow({ title, products }) {
    if (!products.length) return null;
    return (
        <section className="wrap mt-14 lg:mt-20">
            <Rail title={title}>
                {products.map((product) => (
                    <div key={product.id} className={CARD}>
                        <ProductCard product={product} />
                    </div>
                ))}
            </Rail>
        </section>
    );
}

function Brands({ products }) {
    const brands = useContext(AllBrand);
    const [picked, setPicked] = useState(null);
    const count = (brand) => products.filter((product) => product.brand_id === brand.id).length;
    const list = (brands || []).filter(count).sort((a, b) => count(b) - count(a));
    const current = picked ?? list[0]?.id;
    if (!list.length) return null;
    return (
        <section className="wrap mt-14 lg:mt-20">
            <Rail title="Shop by brand" aside={<Tabs label="Pick a brand" value={current} onChange={setPicked} options={list.map((brand) => [brand.id, brand.brand_name])} />}>
                {products
                    .filter((product) => product.brand_id === current)
                    .map((product) => (
                        <div key={product.id} className={CARD}>
                            <ProductCard product={product} />
                        </div>
                    ))}
            </Rail>
        </section>
    );
}

export default function Home() {
    const { data: banners = [] } = useShopData("banners");
    const { data: products = [] } = useShopData("products");
    const { data: preorders = [] } = useShopData("preorder");
    return (
        <>
            <Hero banners={banners} />
            <Promises />
            <Categories />
            <FlashSale />
            <Trending products={products} />
            <Promos banners={banners} />
            <ProductRow title="Pre-order" products={preorders} />
            <Brands products={products} />
        </>
    );
}

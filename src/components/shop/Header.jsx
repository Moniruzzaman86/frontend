import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X, Zap } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { AllCategorie } from "../../context/CategoriesContext";
import { photo } from "./shop";

const LINKS = [
    { to: "/category?show=pre-order", text: "Pre-order" },
    { to: "/track-order", text: "Track order" },
];

function FlashSaleLink({ className = "" }) {
    return (
        <Link to="/category?show=flash-sale" className={`flash-fade items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-amber px-4 font-semibold text-ink transition-colors hover:bg-white ${className}`}>
            <Zap size={17} fill="currentColor" aria-hidden="true" /> Flash sale
        </Link>
    );
}

export function Brand({ large = false }) {
    return (
        <span className="flex items-center gap-2.5">
            <img src="/images/logo.png" alt="" className={large ? "h-14 w-auto" : "h-9 w-auto md:h-10"} />
            <span className={`display text-white ${large ? "text-4xl" : "text-[22px] md:text-2xl"}`}>Clickmart</span>
        </span>
    );
}

function SearchBox({ className = "" }) {
    const navigate = useNavigate();
    const { search } = useLocation();
    const current = new URLSearchParams(search).get("search") || "";
    const [text, setText] = useState(current);
    useEffect(() => setText(current), [current]);

    const submit = (event) => {
        event.preventDefault();
        if (text.trim()) navigate(`/category?search=${encodeURIComponent(text.trim())}`);
    };

    return (
        <form role="search" onSubmit={submit} className={`relative ${className}`}>
            <input
                type="search"
                value={text}
                onChange={(event) => setText(event.target.value)}
                aria-label="Search products"
                placeholder="Search products"
                className="h-12 w-full rounded-full bg-white pl-5 pr-20 text-base text-ink placeholder:text-slate"
            />
            <button type="submit" aria-label="Search" className="absolute right-1 top-1 flex h-10 w-14 items-center justify-center rounded-full bg-signal text-white transition-colors hover:bg-[#bb0b13]">
                <Search size={20} />
            </button>
        </form>
    );
}

export default function Header() {
    const categories = useContext(AllCategorie);
    const { totalItems } = useCart();
    const { user } = useAuthContext();
    const location = useLocation();
    const [drawer, setDrawer] = useState(false);
    const [open, setOpen] = useState(null);

    useEffect(() => {
        setDrawer(false);
        setOpen(null);
    }, [location]);

    useEffect(() => {
        if (!drawer) return;
        const close = (event) => event.key === "Escape" && setDrawer(false);
        document.addEventListener("keydown", close);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", close);
            document.body.style.overflow = "";
        };
    }, [drawer]);

    const account = user?.user_name ? "/account/user-information" : "/user/login";
    const round = "relative flex h-11 w-11 items-center justify-center rounded-full border border-white/35 text-white transition-colors hover:bg-white hover:text-navy";

    return (
        <>
            <div className="on-dark bg-navy px-2 py-1.5 text-center text-xs min-[560px]:text-sm text-white/80">
                <p className="wrap">Cash on delivery. ৳60 inside Dhaka, ৳120 everywhere else.</p>
            </div>
            <header className="on-dark sticky top-0 z-50 rounded-b-[24px] bg-navy pb-3 lg:rounded-b-[32px] lg:pb-4">
                <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
                    <button type="button" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)} className="-mr-2 text-white lg:hidden">
                        <Menu size={26} />
                    </button>
                    <Link to="/" aria-label="Clickmart home">
                        <Brand />
                    </Link>
                    <SearchBox className="order-last w-full lg:order-none lg:w-auto lg:flex-1" />
                    <nav aria-label="Shortcuts" className="hidden items-center gap-6 font-medium text-white lg:flex">
                        <FlashSaleLink className="flex h-11" />
                        {LINKS.map((link) => (
                            <Link key={link.to} to={link.to} className="hidden hover:text-white/70 xl:block">
                                {link.text}
                            </Link>
                        ))}
                    </nav>
                    <div className="ml-auto flex gap-2.5 lg:ml-0">
                        <Link to="/account/my-wishlist" aria-label="Wishlist" className={`${round} hidden min-[560px]:flex`}>
                            <Heart size={20} />
                        </Link>
                        <Link to="/cart" aria-label={`Cart, ${totalItems} items`} className={round}>
                            <ShoppingBag size={20} />
                            {totalItems > 0 && (
                                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-signal px-1 pt-0.5 text-xs font-bold text-white">{totalItems}</span>
                            )}
                        </Link>
                        <Link to={account} aria-label={user?.user_name ? `Account, ${user.user_name}` : "Sign in"} className={`${round} hidden min-[560px]:flex`}>
                            <User size={20} />
                        </Link>
                    </div>
                </div>

                <nav aria-label="Categories" className="wrap mt-4 hidden gap-3 lg:flex">
                    <Link to="/category" className="btn-red shrink-0 rounded-[14px] px-5">
                        All products
                    </Link>
                    <ul className="flex flex-1 items-center justify-between rounded-[14px] bg-white px-2" onMouseLeave={() => setOpen(null)}>
                        {categories.slice(0, 8).map((category) => (
                            <li key={category.id} className="relative" onMouseEnter={() => setOpen(category.id)}>
                                <div className="flex items-center">
                                    <Link to={`/category?catIds=${category.id}`} className="whitespace-nowrap px-2 py-3 text-[13px] xl:pl-3 xl:pr-1 xl:text-sm font-medium leading-5 text-ink hover:text-signal">
                                        {category.category_name}
                                    </Link>
                                    {category.sub_categories?.length > 0 && (
                                        <button
                                            type="button"
                                            aria-label={`Show ${category.category_name} types`}
                                            aria-expanded={open === category.id}
                                            onClick={() => setOpen(open === category.id ? null : category.id)}
                                            className="mr-1 hidden rounded p-1 text-slate xl:block"
                                        >
                                            <ChevronDown size={15} />
                                        </button>
                                    )}
                                </div>
                                {open === category.id && category.sub_categories?.length > 0 && (
                                    <ul className="absolute left-0 top-full z-50 min-w-[210px] rounded-[14px] bg-white p-2 text-ink shadow-[0_18px_50px_rgba(11,11,13,0.22)]">
                                        {category.sub_categories.map((sub) => (
                                            <li key={sub.id}>
                                                <Link to={`/category?subcatIds=${sub.id}`} className="block rounded-lg px-3 py-2 text-[15px] hover:bg-mist hover:text-signal">
                                                    {sub.subcategory_name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            {drawer && (
                <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
                    <button type="button" aria-label="Close menu" tabIndex={-1} className="absolute inset-0 h-full w-full bg-ink/60" onClick={() => setDrawer(false)} />
                    <div className="absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-5 text-ink">
                        <div className="mb-4 flex items-center justify-between">
                            <p className="display text-2xl">Shop</p>
                            <button type="button" autoFocus aria-label="Close menu" onClick={() => setDrawer(false)} className="p-2">
                                <X size={24} />
                            </button>
                        </div>
                        <FlashSaleLink className="mb-2 flex h-12 shrink-0 text-lg" />
                        <ul>
                            {categories.map((category) => (
                                <li key={category.id}>
                                    <Link to={`/category?catIds=${category.id}`} className="flex items-center gap-4 border-b border-line py-2.5 text-lg font-medium">
                                        <span className="h-12 w-12 shrink-0 rounded-xl bg-mist p-1">
                                            <img src={photo(category.category_image)} alt="" className="photo" />
                                        </span>
                                        {category.category_name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-5 grid gap-3">
                            {[...LINKS, { to: "/account/my-wishlist", text: "Wishlist" }, { to: account, text: user?.user_name || "Sign in" }].map((link) => (
                                <NavLink key={link.text} to={link.to} className="font-medium text-slate">
                                    {link.text}
                                </NavLink>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

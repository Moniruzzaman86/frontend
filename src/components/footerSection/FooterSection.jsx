import { Mail, MapPin, Phone } from "lucide-react";
import { useContext, useState } from "react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa6";
import { Link } from "react-router-dom";
import axo from "../../assets/axios/Axios";
import { AllBrand } from "../../context/BrandsContext";
import { AllCategorie } from "../../context/CategoriesContext";
import { AllSettings } from "../../context/SettingsContext";
import { Brand } from "../shop/Header";
import { InstallButton } from "../shop/InstallApp";

const HELP = [
    ["Track an order", "/track-order"],
    ["My orders", "/account/my-orders"],
    ["Contact us", "/contact-us"],
    ["Pre-register", "/pre-registration"],
    ["Become a retailer", "/retailer-request"],
];
const POLICIES = [
    ["About GadgetHut", "/info/about"],
    ["Delivery", "/info/delivery"],
    ["Payment and EMI", "/info/payment"],
    ["Warranty", "/info/warranty"],
    ["Returns", "/info/returns"],
    ["Privacy", "/info/privacy"],
];

function Column({ title, links }) {
    if (!links?.length) return null;
    return (
        <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <ul className="mt-4 grid gap-3">
                {links.map(([text, to]) => (
                    <li key={text}>
                        <Link to={to} className="text-white/60 transition-colors hover:text-white">
                            {text}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function LinkLine({ title, links }) {
    if (!links.length) return null;
    return (
        <div>
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
                {links.map(([text, to]) => (
                    <li key={to}>
                        <Link to={to} className="text-white/60 transition-colors hover:text-white">
                            {text}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Newsletter() {
    const [email, setEmail] = useState("");
    const [state, setState] = useState({});

    const submit = async (event) => {
        event.preventDefault();
        setState({ busy: true });
        try {
            await axo.post("subscription", { email });
            setEmail("");
            setState({ message: "You're on the list." });
        } catch (error) {
            setState({ message: error.response?.data?.message || "We couldn't reach the shop. Please try again in a minute.", failed: true });
        }
    };

    return (
        <div className="grid items-center gap-6 on-light rounded-[28px] bg-skycream text-ink p-6 md:p-10 lg:grid-cols-[1fr_minmax(0,520px)] lg:p-12">
            <div>
                <h2 className="display text-3xl md:text-[40px]">Hear about the next flash sale</h2>
                <p className="mt-3 max-w-md text-lg leading-snug text-slate">One email when prices drop. Nothing in between.</p>
            </div>
            <form onSubmit={submit}>
                <div className="flex flex-col gap-3 min-[560px]:flex-row">
                    <input
                        type="email"
                        required
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-label="Email address"
                        placeholder="you@example.com"
                        className="h-[52px] w-full min-w-0 rounded-full min-[560px]:w-auto min-[560px]:flex-1 bg-white px-6 text-ink placeholder:text-slate"
                    />
                    <button type="submit" disabled={state.busy} className="btn h-[52px] bg-signal px-8 text-white hover:bg-[#ff2d36]">
                        {state.busy ? "Subscribing" : "Subscribe"}
                    </button>
                </div>
                <p role="status" className={`mt-2 min-h-6 pl-6 text-sm ${state.failed ? "text-signal" : "text-ink"}`}>
                    {state.message}
                </p>
            </form>
        </div>
    );
}

export default function FooterSection() {
    const categories = useContext(AllCategorie);
    const brands = useContext(AllBrand);
    const settings = useContext(AllSettings);

    const phone = settings?.contact_no;
    const email = settings?.email;
    const socials = [
        ["Facebook", settings?.facebook_link, FaFacebookF],
        ["Instagram", settings?.instagram_link, FaInstagram],
        ["YouTube", settings?.youtube_link, FaYoutube],
    ].filter(([, link]) => link);

    const types = (categories || []).flatMap((category) => category.sub_categories || []).map((sub) => [sub.subcategory_name, `/category?subcatIds=${sub.id}`]);
    const makers = (brands || []).map((brand) => [brand.brand_name, `/category?brandIds=${brand.id}`]);

    return (
        <footer className="on-dark relative mt-20 overflow-hidden rounded-t-[32px] bg-navy pb-[calc(76px+env(safe-area-inset-bottom))] text-base text-white lg:mt-28 lg:rounded-t-[48px] lg:pb-0">
            <div className="wrap relative z-10 pt-6 lg:pt-8">
                <Newsletter />

                <div className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:py-20">
                    <div className="col-span-2 lg:col-span-1">
                        <Link to="/" aria-label="GadgetHut home" className="inline-block">
                            <Brand large />
                        </Link>
                        <p className="mt-5 max-w-sm text-lg leading-snug text-white/70">{settings?.about_site || "Phones, watches and everyday gadgets, delivered across Bangladesh."}</p>
                        <InstallButton />
                        <ul className="mt-8 grid gap-4 text-base empty:hidden min-[560px]:text-lg">
                            {phone && (
                                <li>
                                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-3 font-semibold hover:text-white/75">
                                        <Phone size={19} className="text-signal" aria-hidden="true" /> {phone}
                                    </a>
                                </li>
                            )}
                            {email && (
                                <li>
                                    <a href={`mailto:${email}`} className="flex items-center gap-3 font-semibold hover:text-white/75">
                                        <Mail size={19} className="shrink-0 text-signal" aria-hidden="true" /> <span className="min-w-0 break-words">{email}</span>
                                    </a>
                                </li>
                            )}
                            {settings?.address && (
                                <li className="flex items-center gap-3 font-semibold">
                                    <MapPin size={19} className="shrink-0 text-signal" aria-hidden="true" /> {settings.address}
                                </li>
                            )}
                        </ul>
                    </div>
                    <Column title="Shop" links={(categories || []).slice(0, 8).map((category) => [category.category_name, `/category?catIds=${category.id}`])} />
                    <Column title="Help" links={HELP} />
                    <Column title="About and policies" links={POLICIES} />
                </div>

                <div className="grid gap-10 border-t border-white/15 py-12 lg:grid-cols-2 lg:gap-16">
                    <LinkLine title="Product types" links={types} />
                    <LinkLine title="Brands" links={makers} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pb-10 pt-6">
                    <p className="text-white/60">
                        © {new Date().getFullYear()} GadgetHut
                        {import.meta.env.VITE_DEMO === "true" && ". This is a portfolio demo, so orders are not delivered."}
                    </p>
                    {socials.length > 0 && (
                        <ul className="flex gap-3">
                            {socials.map(([name, link, Icon]) => (
                                <li key={name}>
                                    <a href={link} aria-label={name} target="_blank" rel="noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/35 transition-colors hover:bg-white hover:text-navy">
                                        <Icon size={18} />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                    <p className="ml-auto text-white/60">
                        Developed by <span className="font-semibold text-white">Moniruzzaman</span>
                    </p>
                </div>
            </div>
            <p aria-hidden="true" className="display -mb-[0.26em] select-none whitespace-nowrap text-center text-[17.6vw] leading-[0.8] text-white/[0.07]">
                GadgetHut
            </p>
        </footer>
    );
}

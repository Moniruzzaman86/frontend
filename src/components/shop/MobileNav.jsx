import { Home, LayoutGrid, ShoppingBag, User, Zap } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

/** Bottom menu on phones. */
export default function MobileNav() {
    const { pathname, search } = useLocation();
    const { totalItems } = useCart();
    const { user } = useAuthContext();
    const items = [
        { to: "/", text: "Home", Icon: Home, on: pathname === "/" },
        { to: "/category", text: "Shop", Icon: LayoutGrid, on: pathname === "/category" && !search.includes("flash-sale") },
        { to: "/category?show=flash-sale", text: "Flash sale", Icon: Zap, highlight: true, on: search.includes("flash-sale") },
        { to: "/cart", text: "Cart", Icon: ShoppingBag, on: pathname === "/cart", count: totalItems },
        { to: user?.user_name ? "/account/user-information" : "/user/login", text: "Account", Icon: User, on: pathname.startsWith("/account") || pathname.startsWith("/user") },
    ];
    return (
        <nav aria-label="Quick menu" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
            <ul className="grid grid-cols-5">
                {items.map(({ to, text, Icon, on, count, highlight }) => (
                    <li key={text}>
                        <Link to={to} aria-current={on ? "page" : undefined} className={`relative flex h-[60px] flex-col items-center justify-center gap-1 text-xs font-medium whitespace-nowrap ${on ? "text-signal" : highlight ? "font-semibold text-ink" : "text-slate"}`}>
                            {highlight ? (
                                <span className="flash-fade -my-1 flex h-[30px] w-12 items-center justify-center rounded-full bg-amber text-ink">
                                    <Icon size={18} fill="currentColor" aria-hidden="true" />
                                </span>
                            ) : (
                                <Icon size={21} aria-hidden="true" />
                            )}
                            {text}
                            {count > 0 && <span className="absolute left-1/2 top-1.5 ml-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-signal px-1 pt-px text-[10px] font-bold text-white">{count}</span>}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

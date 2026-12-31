import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";

/** A row that scrolls sideways, with a heading and arrow buttons. */
export default function Rail({ title, aside, dark = false, children }) {
    const rail = useRef(null);
    const move = (direction) => rail.current?.scrollBy({ left: direction * rail.current.clientWidth * 0.8 });
    const arrow = `hidden h-11 w-11 items-center justify-center rounded-full border transition-colors md:flex ${
        dark ? "border-white/40 text-white hover:bg-white hover:text-garnet" : "border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white"
    }`;
    return (
        <>
            <div className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <h2 className="display text-3xl md:text-[40px]">{title}</h2>
                {aside && <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-4 md:max-w-[calc(100%-120px)]">{aside}</div>}
                <div className="ml-auto flex shrink-0 gap-2">
                    <button type="button" aria-label="Scroll back" className={arrow} onClick={() => move(-1)}>
                        <ChevronLeft size={20} />
                    </button>
                    <button type="button" aria-label="Scroll forward" className={arrow} onClick={() => move(1)}>
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
            <div ref={rail} className="rail">
                {children}
            </div>
        </>
    );
}

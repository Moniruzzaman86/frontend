import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { photo } from "../../components/shop/shop";

/** The main product photo: magnifies under a mouse, and opens the full-screen viewer on click or tap. */
export function ZoomPhoto({ image, alt, onOpen }) {
    const [origin, setOrigin] = useState(null);
    const follow = (event) => {
        if (event.pointerType !== "mouse") return;
        const box = event.currentTarget.getBoundingClientRect();
        setOrigin(`${((event.clientX - box.left) / box.width) * 100}% ${((event.clientY - box.top) / box.height) * 100}%`);
    };
    return (
        <button type="button" aria-label={`Zoom in on ${alt}`} onClick={onOpen} onPointerMove={follow} onPointerLeave={() => setOrigin(null)} className="absolute inset-0 cursor-zoom-in p-6 md:p-10">
            <img
                src={photo(image)}
                alt={alt}
                className="photo transition-transform duration-200 ease-out motion-reduce:transition-none"
                style={origin ? { transform: "scale(2.2)", transformOrigin: origin } : undefined}
            />
        </button>
    );
}

/** Full-screen photo viewer. A click or tap magnifies that spot; drag or scroll to look around. */
export function PhotoViewer({ images, image, onPick, alt, onClose }) {
    const dialog = useRef(null);
    const pane = useRef(null);
    const spot = useRef(null);
    const [zoomed, setZoomed] = useState(false);
    const at = Math.max(images.indexOf(image), 0);

    useEffect(() => {
        dialog.current?.showModal();
        const before = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = before;
        };
    }, []);

    // Keep the tapped spot in the middle once the photo has grown
    useEffect(() => {
        const box = pane.current;
        if (!zoomed || !box) return;
        const { x, y } = spot.current || { x: 0.5, y: 0.5 };
        box.scrollTo(box.scrollWidth * x - box.clientWidth / 2, box.scrollHeight * y - box.clientHeight / 2);
    }, [zoomed]);

    const toggle = (event) => {
        const box = event?.currentTarget.getBoundingClientRect();
        spot.current = box ? { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height } : null;
        setZoomed(!zoomed);
    };
    const pan = (event) => {
        if (!zoomed || event.pointerType !== "mouse") return;
        const box = event.currentTarget;
        const area = box.getBoundingClientRect();
        box.scrollTo(((event.clientX - area.left) / area.width) * (box.scrollWidth - box.clientWidth), ((event.clientY - area.top) / area.height) * (box.scrollHeight - box.clientHeight));
    };
    const go = (step) => {
        setZoomed(false);
        onPick(images[(at + step + images.length) % images.length]);
    };
    const keys = (event) => {
        if (images.length < 2) return;
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
    };
    const round = "flex h-12 w-12 items-center justify-center rounded-full bg-mist text-ink transition-colors hover:bg-ink hover:text-white";

    return (
        <dialog ref={dialog} onClose={onClose} onKeyDown={keys} aria-label={`Photos of ${alt}`} className="m-0 h-dvh max-h-none w-screen max-w-none bg-white p-0 text-ink">
            <div className="flex h-full flex-col">
                <div className="flex items-center gap-2.5 p-4">
                    <p className="mr-auto min-w-0 truncate font-semibold">{alt}</p>
                    <button type="button" aria-label={zoomed ? "Zoom out" : "Zoom in"} onClick={() => toggle()} className={round}>
                        {zoomed ? <ZoomOut size={20} /> : <ZoomIn size={20} />}
                    </button>
                    <button type="button" aria-label="Close photos" onClick={() => dialog.current.close()} className={round}>
                        <X size={20} />
                    </button>
                </div>
                <div className="relative min-h-0 flex-1">
                    <div ref={pane} onPointerMove={pan} className="h-full overflow-auto overscroll-contain" style={{ scrollbarWidth: "none" }}>
                        <img
                            src={photo(images[at])}
                            alt={alt}
                            onClick={toggle}
                            className={`object-contain ${zoomed ? "h-[250%] w-[250%] max-w-none cursor-zoom-out md:h-[220%] md:w-auto md:min-w-full" : "h-full w-full cursor-zoom-in p-4 md:p-8"}`}
                        />
                    </div>
                    {images.length > 1 && !zoomed && (
                        <>
                            <button type="button" aria-label="Previous photo" onClick={() => go(-1)} className={`${round} absolute left-4 top-1/2 -translate-y-1/2`}>
                                <ChevronLeft size={22} />
                            </button>
                            <button type="button" aria-label="Next photo" onClick={() => go(1)} className={`${round} absolute right-4 top-1/2 -translate-y-1/2`}>
                                <ChevronRight size={22} />
                            </button>
                        </>
                    )}
                </div>
                <p className="p-4 text-center text-sm text-slate">
                    {zoomed ? "Move or drag to look around. Tap the photo to zoom out." : "Tap the photo to zoom in."}
                    {images.length > 1 && ` Photo ${at + 1} of ${images.length}.`}
                </p>
            </div>
        </dialog>
    );
}

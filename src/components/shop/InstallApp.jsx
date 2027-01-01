import { Download, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { askToInstall, device, useInstalled } from "../../assets/lib/installApp";

const STEPS = {
    apple: ["Open this shop in Safari.", "Tap the Share button. If you don't see it, tap the three dots first.", "Choose Add to Home Screen, then tap Add."],
    android: ["Open this shop in Chrome.", "Tap the three dots at the top right.", "Choose Add to Home screen or Install app, then confirm."],
    computer: ["Open this shop in Chrome or Edge.", "Click the install icon at the right end of the address bar.", "On a phone, open this same address there and use the install button."],
};

function Steps({ onClose }) {
    const ref = useRef(null);
    useEffect(() => {
        ref.current.showModal();
    }, []);
    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onClick={(event) => event.target === ref.current && ref.current.close()}
            aria-labelledby="install-title"
            className="m-auto w-[calc(100%-32px)] max-w-md rounded-[24px] bg-white p-0 text-ink backdrop:bg-ink/60"
        >
            <div className="p-6">
                <div className="flex items-start gap-4">
                    <img src="/images/app/icon-192.png" alt="" width="56" height="56" />
                    <h2 id="install-title" className="display flex-1 self-center text-2xl">
                        Install GadgetHut
                    </h2>
                    <button type="button" aria-label="Close" onClick={() => ref.current.close()} className="-mr-2 -mt-2 p-2 text-slate">
                        <X size={22} />
                    </button>
                </div>
                <ol className="mt-5 grid gap-4">
                    {STEPS[device].map((step, index) => (
                        <li key={step} className="flex gap-3 text-base leading-6">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy text-sm font-semibold text-white">{index + 1}</span>
                            {step}
                        </li>
                    ))}
                </ol>
            </div>
        </dialog>
    );
}

function useInstall() {
    const [steps, setSteps] = useState(false);
    const install = async () => {
        if (!(await askToInstall())) setSteps(true);
    };
    return [install, steps && <Steps onClose={() => setSteps(false)} />];
}

/** Footer button. Hidden inside the installed app. */
export function InstallButton() {
    const installed = useInstalled();
    const [install, steps] = useInstall();
    if (installed) return null;
    return (
        <>
            <button type="button" onClick={install} className="btn mt-8 bg-white text-navy hover:bg-white/85">
                <Download size={19} aria-hidden="true" /> Install the app
            </button>
            {steps}
        </>
    );
}

const HIDDEN = "install-bar-closed";
const wasClosed = () => {
    try {
        return localStorage.getItem(HIDDEN) === "1";
    } catch {
        return false;
    }
};

/** Small offer above the bottom menu, on the home page on phones only, until it is closed once. */
export function InstallBar() {
    const { pathname } = useLocation();
    const installed = useInstalled();
    const [closed, setClosed] = useState(wasClosed);
    const [install, steps] = useInstall();
    if (installed || closed || device === "computer" || pathname !== "/") return null;

    const close = () => {
        setClosed(true);
        try {
            localStorage.setItem(HIDDEN, "1");
        } catch {
            // private browsing: it comes back next time
        }
    };

    return (
        <>
            <aside aria-label="Install the app" className="on-dark fixed inset-x-3 bottom-[calc(68px+env(safe-area-inset-bottom))] z-30 flex items-center gap-3 rounded-[18px] bg-navy p-2.5 pr-1 text-white shadow-[0_10px_30px_rgba(11,11,13,0.3)] lg:hidden">
                <img src="/images/app/icon-192.png" alt="" width="40" height="40" className="rounded-[10px] ring-1 ring-white/20" />
                <p className="min-w-0 flex-1 text-sm font-medium leading-snug">Get GadgetHut on your home screen</p>
                <button type="button" onClick={install} className="h-10 shrink-0 rounded-full bg-signal px-4 text-sm font-semibold">
                    Install
                </button>
                <button type="button" aria-label="Close" onClick={close} className="flex h-10 w-9 shrink-0 items-center justify-center text-white/70">
                    <X size={18} />
                </button>
            </aside>
            {steps}
        </>
    );
}

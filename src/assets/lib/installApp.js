import { useSyncExternalStore } from "react";

// Chrome offers the install prompt once, early on, so it is caught here and kept for the button.
let prompt = null;
let installed = false;
const listeners = new Set();
const changed = () => listeners.forEach((listener) => listener());

const standalone = () => window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

const agent = navigator.userAgent;
export const device = /iphone|ipad|ipod/i.test(agent) || (/macintosh/i.test(agent) && navigator.maxTouchPoints > 1) ? "apple" : /android/i.test(agent) ? "android" : "computer";

export function startInstallable() {
    window.addEventListener("beforeinstallprompt", (event) => {
        event.preventDefault();
        prompt = event;
        changed();
    });
    window.addEventListener("appinstalled", () => {
        prompt = null;
        installed = true;
        changed();
    });
    if (import.meta.env.PROD && "serviceWorker" in navigator) {
        window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch((error) => console.error("Offline mode is off:", error)));
    }
}

/** Shows the browser's own install box. Returns false when the browser has none, so the steps can be shown instead. */
export async function askToInstall() {
    if (!prompt) return false;
    const event = prompt;
    prompt = null; // each one works once
    changed();
    await event.prompt();
    return true;
}

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

/** True inside the installed app, or right after installing it. */
export const useInstalled = () => useSyncExternalStore(subscribe, () => installed || standalone());

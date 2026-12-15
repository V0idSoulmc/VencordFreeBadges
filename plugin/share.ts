import { openUserProfile } from "@utils/discord";
import { showToast, UserStore } from "@webpack/common";

const BAR_ID = "vfb-share-bar";
let timer: ReturnType<typeof setInterval> | undefined;

const findProfile = () => Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"]')).pop();

let current: HTMLButtonElement | undefined;
let busy = false;

// Listen on window in the capture phase so Discord's modal can't swallow the input
function onInput(e: Event) {
    const click = e.type === "pointerdown" && e.target === current;
    const key = e instanceof KeyboardEvent && e.ctrlKey && e.shiftKey && e.code === "KeyS";
    if (!current || (!click && !key)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!busy) void share(current);
}

export function removeShareBar() {
    clearInterval(timer);
    window.removeEventListener("pointerdown", onInput, true);
    window.removeEventListener("keydown", onInput, true);
    current = undefined;
    document.getElementById(BAR_ID)?.remove();
}

async function share(button: HTMLButtonElement) {
    const profile = findProfile();
    if (!profile) return;
    const { x, y, width, height } = profile.getBoundingClientRect();

    busy = true;
    button.style.visibility = "hidden";
    try {
        await new Promise(resolve => setTimeout(resolve, 150));
        await (VencordNative.pluginHelpers.VencordFreeBadges as any).captureProfile({ x, y, width, height });
        showToast({ text: "Screenshot copied and saved in Pictures", variant: "success" });
    } catch (e) {
        console.error("vencordfreebadges: capture failed", e);
        showToast({ text: `Screenshot failed: ${String(e).slice(0, 120)}`, variant: "critical" });
    } finally {
        button.style.visibility = "visible";
        busy = false;
    }
}

export async function showMyProfile() {
    removeShareBar();
    await openUserProfile(UserStore.getCurrentUser().id);

    window.addEventListener("pointerdown", onInput, true);
    window.addEventListener("keydown", onInput, true);

    let tries = 0;
    let seen = false;
    timer = setInterval(() => {
        if (!findProfile()) {
            if (seen || ++tries > 30) removeShareBar();
            return;
        }
        seen = true;
        if (current) return;
        const button = document.createElement("button");
        button.textContent = "📸 Share (Ctrl+Shift+S)";
        button.style.cssText = "position:fixed;top:40px;left:50%;transform:translateX(-50%);z-index:2147483647;pointer-events:auto;-webkit-app-region:no-drag;padding:12px 24px;font-size:16px;font-weight:700;border:2px solid #fff;border-radius:999px;background:#5865f2;color:#fff;cursor:pointer;box-shadow:0 4px 16px #000a;";
        button.id = BAR_ID;
        document.body.appendChild(button);
        current = button;
    }, 200);
}

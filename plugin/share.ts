import { openUserProfile } from "@utils/discord";
import { showToast, UserStore } from "@webpack/common";

const BAR_ID = "vfb-share-bar";
let timer: ReturnType<typeof setInterval> | undefined;

const findProfile = () => Array.from(document.querySelectorAll<HTMLElement>('[role="dialog"]')).pop();

export function removeShareBar() {
    clearInterval(timer);
    document.getElementById(BAR_ID)?.remove();
}

async function share(button: HTMLButtonElement) {
    const profile = findProfile();
    if (!profile) return;
    const { x, y, width, height } = profile.getBoundingClientRect();

    button.style.visibility = "hidden";
    try {
        await new Promise(resolve => setTimeout(resolve, 150));
        await (VencordNative.pluginHelpers.VencordFreeBadges as any).captureProfile({ x, y, width, height });
        showToast("Screenshot copied and saved in Pictures", "success");
    } catch (e) {
        console.error("vencordfreebadges: capture failed", e);
        showToast("Screenshot failed", "failure");
    } finally {
        button.style.visibility = "visible";
    }
}

export async function showMyProfile() {
    removeShareBar();
    await openUserProfile(UserStore.getCurrentUser().id);

    // The button lives inside the dialog so Discord doesn't treat a click as "outside"
    let tries = 0;
    timer = setInterval(() => {
        const profile = findProfile();
        if (!profile) {
            if (++tries > 30) removeShareBar();
            return;
        }
        if (document.getElementById(BAR_ID)) return;
        const button = document.createElement("button");
        button.id = BAR_ID;
        button.textContent = "Share";
        button.style.cssText = "position:absolute;bottom:12px;right:12px;z-index:9999;padding:8px 16px;border:0;border-radius:8px;background:#5865f2;color:#fff;cursor:pointer;";
        button.onclick = () => void share(button);
        profile.appendChild(button);
    }, 200);
}

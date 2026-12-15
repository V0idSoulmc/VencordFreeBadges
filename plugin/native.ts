import { app, clipboard, IpcMainInvokeEvent } from "electron";
import { writeFile } from "fs/promises";
import { join } from "path";

export async function captureProfile(event: IpcMainInvokeEvent, rect: { x: number; y: number; width: number; height: number; }) {
    const zoom = event.sender.getZoomFactor();
    const image = await event.sender.capturePage({
        x: Math.round(rect.x * zoom),
        y: Math.round(rect.y * zoom),
        width: Math.round(rect.width * zoom),
        height: Math.round(rect.height * zoom),
    });
    if (image.isEmpty()) throw new Error("Empty capture");

    clipboard.writeImage(image);
    const file = join(app.getPath("pictures"), `VencordFreeBadges-${Date.now()}.png`);
    await writeFile(file, image.toPNG());
    return file;
}

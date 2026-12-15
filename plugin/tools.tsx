import { Button } from "@components/Button";
import { showToast, TextInput, useState } from "@webpack/common";

import { LANGUAGES, t } from "./i18n";

const DATA_KEYS = "customUsername|customJoinDate|hiddenBadges|addedBadges|connectionOverrides|hiddenConnections|customConnections|vencordFreeBadgesAvatarDecoration|vencordFreeBadgesProfileEffect|vencordFreeBadgesNameplate|hiddenAvatarDecoration|hiddenProfileEffect|hiddenNameplate".split("|");

interface Props {
    store: any;
    apply: (data: any) => void;
    refresh: () => void;
}

export function ToolsSection({ store, apply, refresh }: Props) {
    const [name, setName] = useState("");
    const [text, setText] = useState("");
    const tr = (key: string) => t(store.language, key);
    const snapshot = () => JSON.parse(JSON.stringify(Object.fromEntries(DATA_KEYS.map(k => [k, store[k]]))));
    const presets: { name: string; data: any; }[] = store.presets ?? [];
    const toast = (key: string, variant: "success" | "critical" = "success") => showToast({ text: tr(key), variant });
    const row = { display: "flex", gap: 8, alignItems: "center", marginBottom: 10 };

    const importText = () => {
        try {
            const data = JSON.parse(text);
            if (!data || !DATA_KEYS.some(k => k in data)) throw new Error("not settings");
            apply(data);
            refresh();
            toast("done");
        } catch {
            toast("invalid", "critical");
        }
    };

    return (
        <div style={{ color: "var(--text-default)" }}>
            <h4>{tr("presets")}</h4>
            <div style={row}>
                <TextInput value={name} onChange={setName} placeholder={tr("name")} />
                <Button size="small" onClick={() => {
                    const n = name.trim();
                    if (!n) return;
                    store.presets = [...presets.filter(p => p.name !== n), { name: n, data: snapshot() }];
                    setName("");
                    refresh();
                }}>{tr("save")}</Button>
            </div>
            {presets.map(p => (
                <div key={p.name} style={row}>
                    <span style={{ flex: 1 }}>{p.name}</span>
                    <Button size="small" onClick={() => { apply(JSON.parse(JSON.stringify(p.data))); refresh(); toast("done"); }}>{tr("load")}</Button>
                    <Button size="small" onClick={() => { store.presets = presets.filter(x => x.name !== p.name); refresh(); }}>{tr("delete")}</Button>
                </div>
            ))}
            <div style={row}>
                <Button size="small" onClick={() => navigator.clipboard.writeText(JSON.stringify(snapshot())).then(() => toast("copied"))}>{tr("export")}</Button>
            </div>
            <div style={row}>
                <TextInput value={text} onChange={setText} placeholder={tr("paste")} />
                <Button size="small" onClick={importText}>{tr("import")}</Button>
            </div>
            <div style={row}>
                <Button size="small" onClick={() => { store.enabled = !store.enabled; refresh(); }}>{tr(store.enabled ? "real" : "fake")}</Button>
            </div>
            <div style={row}>
                <span>{tr("key")}</span>
                <TextInput value={(store.shortcut ?? "b").toUpperCase()} onChange={(v: string) => {
                    const letter = v.slice(-1).toLowerCase();
                    if (/^[a-z]$/.test(letter)) { store.shortcut = letter; refresh(); }
                }} />
            </div>
            <div style={row}>
                <span>{tr("language")}</span>
                <select value={store.language ?? "en"} onChange={e => { store.language = e.currentTarget.value; refresh(); }}>
                    {Object.entries(LANGUAGES).map(([id, [label]]) => <option key={id} value={id}>{label}</option>)}
                </select>
            </div>
        </div>
    );
}

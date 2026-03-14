import { useMemo, useState, type CSSProperties } from "react";
import { defineModule, type ModuleManifest } from "./src/module-sdk";

const manifest: ModuleManifest = {
  id: "chittersynapse",
  name: "ChitterSynapse",
  version: "1.0.0",
  description: "A unified command hub for your game libraries, storefront installs, Minecraft instances, and modpack workflows inside ChitterSync.",
  icon: "CS",
  author: "ChitterSync Studios",
  sizeMB: 41,
  tags: ["games", "launcher", "minecraft", "mods", "library-management"],
  official: true,
  recommended: true,
  offlineSupport: true,
  estimatedStorageMB: 382,
  installedStorageMB: {
    app: 41,
    data: 341,
  },
  kind: "app",
  source: "ecosystem",
  publisher: "ChitterSync Studios",
  downloadUrl: "https://cdn.chittersync.com/modules/chittersynapse/latest.zip",
  checksumSha256: "4d1519b3b3d598513fe1c29751efdb7a59b6a7cd8ea5f44f160202f3e7a87316",
};

type StoreKey = "steam" | "epic" | "itch" | "xbox" | "microsoft" | "gog";
type LauncherMode = "launcher" | "direct";

type Storefront = {
  key: StoreKey;
  name: string;
  subtitle: string;
  games: number;
  installed: number;
  cloud: string;
  accent: string;
  enabledByDefault: boolean;
};

type MinecraftSource = {
  name: string;
  type: "mods" | "launcher" | "tools";
  packs: number;
  status: string;
};

const card: CSSProperties = {
  borderRadius: 28,
  border: "1px solid rgba(188, 230, 255, 0.12)",
  background: "linear-gradient(180deg, rgba(7, 16, 25, 0.9), rgba(9, 24, 35, 0.82))",
  boxShadow: "0 30px 80px rgba(0, 0, 0, 0.34)",
  backdropFilter: "blur(18px)",
};

const storefronts: Storefront[] = [
  { key: "steam", name: "Steam", subtitle: "Library, cloud saves, Workshop", games: 248, installed: 73, cloud: "Workshop + playtime", accent: "#6ee7ff", enabledByDefault: true },
  { key: "epic", name: "Epic Games", subtitle: "Store installs and free claims", games: 96, installed: 18, cloud: "Achievements + catalog", accent: "#facc15", enabledByDefault: true },
  { key: "itch", name: "itch.io", subtitle: "Indie bundles and local manifests", games: 143, installed: 29, cloud: "Metadata only", accent: "#fb7185", enabledByDefault: true },
  { key: "xbox", name: "Xbox", subtitle: "Game Pass and console-linked titles", games: 41, installed: 11, cloud: "Entitlements + saves", accent: "#4ade80", enabledByDefault: true },
  { key: "microsoft", name: "Microsoft Store", subtitle: "Desktop store installs and launch args", games: 22, installed: 9, cloud: "Entitlements", accent: "#60a5fa", enabledByDefault: true },
  { key: "gog", name: "GOG Galaxy", subtitle: "DRM-free imports and archive scans", games: 37, installed: 15, cloud: "Offline manifests", accent: "#c084fc", enabledByDefault: false },
];

const minecraftSources: MinecraftSource[] = [
  { name: "CurseForge", type: "mods", packs: 134, status: "Stable feed" },
  { name: "Modrinth", type: "mods", packs: 219, status: "Fast diff sync" },
  { name: "Prism Launcher", type: "launcher", packs: 12, status: "Instance import ready" },
  { name: "Lunar Client", type: "launcher", packs: 4, status: "Profiles available" },
  { name: "Feather", type: "launcher", packs: 3, status: "Overlay mappings found" },
];

const quickActions = [
  "Scan local launchers",
  "Refresh owned games",
  "Build modpack profile",
  "Import Steam Workshop items",
];

const activityFeed = [
  { title: "Steam Workshop diff queued", detail: "12 subscribed items changed across 3 games.", tone: "#6ee7ff" },
  { title: "Minecraft profile linked", detail: "Prism instances resolved into Synapse runtime entries.", tone: "#4ade80" },
  { title: "Epic entitlement refresh complete", detail: "7 newly claimed titles were added to your vault.", tone: "#facc15" },
];

function metricValue(enabledStores: StoreKey[]) {
  return storefronts
    .filter((store) => enabledStores.includes(store.key))
    .reduce(
      (totals, store) => {
        totals.games += store.games;
        totals.installed += store.installed;
        return totals;
      },
      { games: 0, installed: 0 },
    );
}

function ChitterSynapseApp() {
  const [enabledStores, setEnabledStores] = useState<StoreKey[]>(
    storefronts.filter((store) => store.enabledByDefault).map((store) => store.key),
  );
  const [launcherMode, setLauncherMode] = useState<LauncherMode>("launcher");
  const [workshopEnabled, setWorkshopEnabled] = useState(true);
  const [autoMetadata, setAutoMetadata] = useState(true);
  const [modpackName, setModpackName] = useState("Skyline Survival");
  const [modpackVersion, setModpackVersion] = useState("1.20.1 Fabric");

  const totals = useMemo(() => metricValue(enabledStores), [enabledStores]);
  const activeSources = useMemo(
    () => minecraftSources.filter((source) => source.type !== "mods" || autoMetadata).length,
    [autoMetadata],
  );

  const toggleStore = (key: StoreKey) => {
    setEnabledStores((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        color: "#ecfeff",
        background:
          "radial-gradient(circle at top left, rgba(20, 184, 166, 0.28), transparent 28%), radial-gradient(circle at top right, rgba(59, 130, 246, 0.24), transparent 26%), linear-gradient(180deg, #041018 0%, #07131d 38%, #02070d 100%)",
        padding: 20,
        fontFamily: `"Segoe UI", "Trebuchet MS", sans-serif`,
      }}
    >
      <div style={{ maxWidth: 1460, margin: "0 auto", display: "grid", gap: 18 }}>
        <section
          style={{
            ...card,
            padding: 28,
            overflow: "hidden",
            position: "relative",
            background:
              "linear-gradient(125deg, rgba(14, 116, 144, 0.24), rgba(4, 14, 25, 0.92) 40%, rgba(10, 24, 33, 0.9) 100%)",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "auto -120px -120px auto",
              width: 320,
              height: 320,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(34, 211, 238, 0.28), transparent 64%)",
            }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.3fr) minmax(320px, 0.7fr)", gap: 22 }}>
            <div>
              <div style={{ fontSize: 13, letterSpacing: 2.8, textTransform: "uppercase", color: "#67e8f9" }}>ChitterSync App</div>
              <h1 style={{ margin: "12px 0 10px", fontSize: "clamp(2.6rem, 5vw, 4.6rem)", lineHeight: 0.96 }}>
                ChitterSynapse
              </h1>
              <p style={{ margin: 0, maxWidth: 760, color: "#c7f9ff", fontSize: 16, lineHeight: 1.7 }}>
                One surface for owned games, storefront entitlements, Steam Workshop pulls, and Minecraft modpack orchestration.
                Users choose exactly which ecosystems participate, then launch through native clients or directly through Synapse.
              </p>
              <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
                {quickActions.map((label) => (
                  <button
                    key={label}
                    type="button"
                    style={{
                      borderRadius: 999,
                      border: "1px solid rgba(165, 243, 252, 0.22)",
                      background: "rgba(8, 23, 31, 0.7)",
                      color: "#d9fbff",
                      padding: "11px 16px",
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ ...card, padding: 20, background: "linear-gradient(180deg, rgba(8, 27, 37, 0.96), rgba(5, 12, 19, 0.86))" }}>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.8, color: "#99f6e4" }}>Command Pulse</div>
              <div style={{ marginTop: 14, display: "grid", gap: 14 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                  <div style={{ padding: 14, borderRadius: 20, background: "rgba(10, 18, 26, 0.84)", border: "1px solid rgba(165, 243, 252, 0.1)" }}>
                    <div style={{ fontSize: 12, color: "#8dd6df" }}>Owned Games</div>
                    <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800 }}>{totals.games}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 20, background: "rgba(10, 18, 26, 0.84)", border: "1px solid rgba(165, 243, 252, 0.1)" }}>
                    <div style={{ fontSize: 12, color: "#8dd6df" }}>Installed</div>
                    <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800 }}>{totals.installed}</div>
                  </div>
                  <div style={{ padding: 14, borderRadius: 20, background: "rgba(10, 18, 26, 0.84)", border: "1px solid rgba(165, 243, 252, 0.1)" }}>
                    <div style={{ fontSize: 12, color: "#8dd6df" }}>MC Sources</div>
                    <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800 }}>{activeSources}</div>
                  </div>
                </div>
                <div style={{ padding: 16, borderRadius: 22, background: "linear-gradient(135deg, rgba(15, 118, 110, 0.24), rgba(8, 20, 28, 0.8))", border: "1px solid rgba(94, 234, 212, 0.18)" }}>
                  <div style={{ fontSize: 12, color: "#99f6e4", textTransform: "uppercase", letterSpacing: 1.5 }}>Launch Strategy</div>
                  <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
                    {[
                      { key: "launcher" as const, title: "Open launcher", detail: "Uses native launchers for auth and updates." },
                      { key: "direct" as const, title: "Run in Synapse", detail: "Requires Microsoft sign-in to bypass the launcher." },
                    ].map((option) => {
                      const active = launcherMode === option.key;
                      return (
                        <button
                          key={option.key}
                          type="button"
                          onClick={() => setLauncherMode(option.key)}
                          style={{
                            flex: 1,
                            textAlign: "left",
                            padding: 14,
                            borderRadius: 18,
                            border: active ? "1px solid rgba(34, 211, 238, 0.36)" : "1px solid rgba(148, 163, 184, 0.14)",
                            background: active ? "rgba(8, 145, 178, 0.18)" : "rgba(8, 20, 28, 0.74)",
                            color: "#ecfeff",
                            cursor: "pointer",
                          }}
                        >
                          <div style={{ fontWeight: 800 }}>{option.title}</div>
                          <div style={{ marginTop: 6, color: "#b9edf0", fontSize: 13, lineHeight: 1.5 }}>{option.detail}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(360px, 0.8fr)", gap: 18 }}>
          <section style={{ ...card, padding: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.8, color: "#67e8f9" }}>Storefront Mesh</div>
                <div style={{ marginTop: 6, fontSize: 30, fontWeight: 800 }}>Owned library sync</div>
              </div>
              <div style={{ color: "#b7dce4", maxWidth: 340, textAlign: "right", lineHeight: 1.55 }}>
                Every connector can be switched off independently so users control which launchers, metadata sources, and entitlement scans stay active.
              </div>
            </div>

            <div style={{ marginTop: 16, display: "grid", gap: 14 }}>
              {storefronts.map((store) => {
                const enabled = enabledStores.includes(store.key);
                return (
                  <article
                    key={store.key}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto minmax(0, 1fr) auto",
                      gap: 14,
                      alignItems: "center",
                      padding: 16,
                      borderRadius: 24,
                      border: enabled ? `1px solid ${store.accent}44` : "1px solid rgba(148, 163, 184, 0.14)",
                      background: enabled ? `linear-gradient(135deg, ${store.accent}18, rgba(6, 13, 19, 0.84))` : "rgba(6, 13, 19, 0.84)",
                    }}
                  >
                    <div style={{ width: 48, height: 48, borderRadius: 18, display: "grid", placeItems: "center", background: `${store.accent}22`, color: store.accent, fontWeight: 900 }}>
                      {store.name.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
                        <strong style={{ fontSize: 18 }}>{store.name}</strong>
                        <span style={{ padding: "4px 10px", borderRadius: 999, background: "rgba(15, 23, 42, 0.65)", color: "#bae6fd", fontSize: 12 }}>
                          {store.cloud}
                        </span>
                      </div>
                      <div style={{ marginTop: 4, color: "#c1dbe3" }}>{store.subtitle}</div>
                      <div style={{ marginTop: 10, display: "flex", gap: 18, color: "#99bfc9", fontSize: 13 }}>
                        <span>{store.games} owned</span>
                        <span>{store.installed} installed</span>
                        <span>{enabled ? "Connected" : "Paused"}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleStore(store.key)}
                      style={{
                        minWidth: 118,
                        borderRadius: 16,
                        border: 0,
                        background: enabled ? "linear-gradient(135deg, #22d3ee, #14b8a6)" : "rgba(30, 41, 59, 0.86)",
                        color: enabled ? "#03202a" : "#e2e8f0",
                        padding: "12px 14px",
                        fontWeight: 800,
                        cursor: "pointer",
                      }}
                    >
                      {enabled ? "Enabled" : "Enable"}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          <aside style={{ display: "grid", gap: 18 }}>
            <section style={{ ...card, padding: 20 }}>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.8, color: "#99f6e4" }}>Minecraft Control</div>
              <div style={{ marginTop: 6, fontSize: 28, fontWeight: 800 }}>Modpack workstation</div>
              <div style={{ marginTop: 12, display: "grid", gap: 12 }}>
                <label style={{ display: "grid", gap: 6 }}>
                  <span style={{ color: "#b7dce4", fontSize: 13 }}>Pack name</span>
                  <input
                    value={modpackName}
                    onChange={(event) => setModpackName(event.target.value)}
                    style={{
                      borderRadius: 16,
                      border: "1px solid rgba(148, 163, 184, 0.18)",
                      background: "rgba(7, 15, 23, 0.88)",
                      color: "#f0fdff",
                      padding: "12px 14px",
                      font: "inherit",
                    }}
                  />
                </label>
                <label style={{ display: "grid", gap: 6 }}>
                  <span style={{ color: "#b7dce4", fontSize: 13 }}>Runtime target</span>
                  <input
                    value={modpackVersion}
                    onChange={(event) => setModpackVersion(event.target.value)}
                    style={{
                      borderRadius: 16,
                      border: "1px solid rgba(148, 163, 184, 0.18)",
                      background: "rgba(7, 15, 23, 0.88)",
                      color: "#f0fdff",
                      padding: "12px 14px",
                      font: "inherit",
                    }}
                  />
                </label>
                <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 16, background: "rgba(7, 15, 23, 0.78)", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
                  <span>
                    <strong>Auto metadata enrich</strong>
                    <div style={{ color: "#96bbc4", fontSize: 12, marginTop: 4 }}>Pull mod descriptions, versions, and dependency hints.</div>
                  </span>
                  <input type="checkbox" checked={autoMetadata} onChange={() => setAutoMetadata((value) => !value)} />
                </label>
                <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 14px", borderRadius: 16, background: "rgba(7, 15, 23, 0.78)", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
                  <span>
                    <strong>Steam Workshop sync</strong>
                    <div style={{ color: "#96bbc4", fontSize: 12, marginTop: 4 }}>Track subscribed workshop content for supported Steam games.</div>
                  </span>
                  <input type="checkbox" checked={workshopEnabled} onChange={() => setWorkshopEnabled((value) => !value)} />
                </label>
              </div>
            </section>

            <section style={{ ...card, padding: 20 }}>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.8, color: "#67e8f9" }}>Runtime Notes</div>
              <div style={{ marginTop: 12, display: "grid", gap: 12 }}>
                {activityFeed.map((item) => (
                  <div key={item.title} style={{ padding: 14, borderRadius: 18, background: "rgba(6, 13, 19, 0.82)", border: "1px solid rgba(148, 163, 184, 0.12)" }}>
                    <div style={{ fontWeight: 800, color: item.tone }}>{item.title}</div>
                    <div style={{ marginTop: 6, color: "#c1dbe3", lineHeight: 1.5 }}>{item.detail}</div>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <section style={{ ...card, padding: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end", gap: 16, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.8, color: "#99f6e4" }}>Minecraft Sources</div>
              <div style={{ marginTop: 6, fontSize: 30, fontWeight: 800 }}>Import paths and launch surfaces</div>
            </div>
            <div style={{ maxWidth: 460, color: "#b7dce4", lineHeight: 1.55 }}>
              CurseForge and Modrinth feed modpack composition, while Prism, Lunar, and Feather provide launcher-aware profile imports. Direct run mode appears only when the user is prepared to sign in with Microsoft.
            </div>
          </div>

          <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            {minecraftSources.map((source) => (
              <article
                key={source.name}
                style={{
                  padding: 16,
                  borderRadius: 22,
                  background:
                    source.type === "mods"
                      ? "linear-gradient(180deg, rgba(20, 83, 45, 0.36), rgba(5, 12, 19, 0.86))"
                      : "linear-gradient(180deg, rgba(15, 23, 42, 0.66), rgba(5, 12, 19, 0.86))",
                  border: "1px solid rgba(148, 163, 184, 0.12)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "start" }}>
                  <strong style={{ fontSize: 18 }}>{source.name}</strong>
                  <span style={{ padding: "5px 9px", borderRadius: 999, background: "rgba(8, 15, 23, 0.72)", color: "#a7f3d0", fontSize: 12 }}>
                    {source.type}
                  </span>
                </div>
                <div style={{ marginTop: 18, fontSize: 34, fontWeight: 900 }}>{source.packs}</div>
                <div style={{ marginTop: 6, color: "#c1dbe3" }}>{source.status}</div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 18, padding: 18, borderRadius: 24, background: "rgba(6, 13, 19, 0.8)", border: "1px solid rgba(148, 163, 184, 0.12)", display: "flex", justifyContent: "space-between", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18 }}>{modpackName}</div>
              <div style={{ marginTop: 5, color: "#b7dce4" }}>
                Targeting {modpackVersion} with {launcherMode === "direct" ? "direct Synapse launch" : "launcher handoff"} and{" "}
                {workshopEnabled ? "Workshop sync enabled" : "Workshop sync disabled"}.
              </div>
            </div>
            <button
              type="button"
              style={{
                borderRadius: 18,
                border: 0,
                padding: "14px 18px",
                background: "linear-gradient(135deg, #22d3ee, #0f766e)",
                color: "#04161d",
                fontWeight: 900,
                cursor: "pointer",
              }}
            >
              Generate Sync Plan
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

const moduleDefinition = defineModule({
  manifest,
  Component: ChitterSynapseApp,
});

export { manifest };
export default moduleDefinition.Component;

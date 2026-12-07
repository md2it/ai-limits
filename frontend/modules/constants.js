export const updateFrequencyOptions = [
  "Manual only",
  "1 min",
  "5 min",
  "10 min",
  "30 min",
  "1 hour",
];

export const DEFAULT_UPDATE_FREQUENCY = "10 min";
export const SETTINGS_STORAGE_KEY = "ai-limits-settings";
export const THEME_STORAGE_KEY = "ai-limits-theme";
export const PROVIDER_IDS = ["codex", "claude", "cursor"];

// The native bridge sends the Main Window settings snapshot to the Popover.
export const SETTINGS_CHANGED_EVENT = "settings-changed";

// Tauri app-wide event emitted after a *manual* theme change is saved (the
// "Dark theme" toggle in the Main Window's settings), so other open windows
// re-read it — same reason SETTINGS_CHANGED_EVENT exists: each webview window
// keeps its own module-scoped copy of theme.js's `appTheme`, so localStorage
// alone does not update an already-open window. Kept separate from
// SETTINGS_CHANGED_EVENT because the theme lives in its own storage key and
// its own module, and reacting to it means re-applying `data-theme` rather
// than re-rendering anything. System (non-manual) theme changes need no event:
// every window observes the `prefers-color-scheme` media query itself.
// See setManualTheme in theme.js (emitter) and popover.js (listener).
export const THEME_CHANGED_EVENT = "theme-changed";

// Tauri app-wide event emitted by the backend (not by any frontend module)
// after every successful actual provider collection, carrying the same
// `ProviderLimits` shape a direct `get_single_provider_limits` response
// does. Both Main Window and Popover listen so a collection started by
// either surface updates the other's already-mounted card without a second
// collection — see docs/desktop/ui/frontend-state.md and
// docs/desktop/mac-popover.md#cross-window-sync. Forwarded to the Popover by
// `popover_panel::install_event_forwarding` (src-tauri/src/popover_panel.rs)
// the same way SETTINGS_CHANGED_EVENT/THEME_CHANGED_EVENT are.
export const PROVIDER_UPDATED_EVENT = "provider-updated";

// Tauri app-wide event emitted by the backend right as an actual collection
// begins (before the source chain runs), payload `{ id: <provider id> }`.
// `CollectionCoordinator` runs at most one real collection per provider at a
// time, so this fires exactly once per collection no matter which surface
// (or how many) requested it. Both Main Window and Popover listen so a
// refresh started in one surface shows the in-flight animation on the same
// card in the other surface too, without starting a collection of its own.
// Forwarded to the Popover the same way as PROVIDER_UPDATED_EVENT.
export const PROVIDER_REFRESH_STARTED_EVENT = "provider-refresh-started";

// Tauri app-wide event emitted by the backend after a failed actual
// collection, carrying the same `ProviderLimits` shape PROVIDER_UPDATED_EVENT
// does (errorMessage set, limits empty). Lets a surface that did not start
// the collection show the same error state instead of sitting on stale data
// with no explanation. Forwarded to the Popover the same way as
// PROVIDER_UPDATED_EVENT.
export const PROVIDER_REFRESH_FAILED_EVENT = "provider-refresh-failed";

export const EXTERNAL_LINKS = {
  claude: "https://code.claude.com/docs/en/setup",
  codex: "https://developers.openai.com/codex/cli",
  github: "https://github.com/md2it/ai-limits",
  license: "https://github.com/md2it/ai-limits/blob/main/LICENSE",
};

export const DEFAULT_APP_SETTINGS = {
  notifications: true,
  autoUpdate: true,
  cursor: true,
  cloud: true,
  codex: true,
  showLimits: true,
  showPlan: true,
  showSource: false,
  showUpdateTime: false,
  updateFrequency: DEFAULT_UPDATE_FREQUENCY,
};

/// How long the app waits between automatic update checks while it stays open.
/// A check also runs once at startup.
export const APP_UPDATE_CHECK_INTERVAL_MS = 12 * 60 * 60 * 1000;

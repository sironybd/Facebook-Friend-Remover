const SETTINGS_STORAGE_KEY = "ffr_settings";
const HISTORY_STORAGE_KEY = "ffr_removed_history";

const DEFAULT_SETTINGS = {
  dryRun: true,
  mutualMode: "zero",
  lessThan: 5,
  pauseSeconds: 10,
  jitterSeconds: 2,
  cooldownEvery: 10,
  maxRemovals: 50,
  maxConsecutiveErrors: 3,
  skipAlreadyRemoved: true,
  skipFailedOnRetry: true,
  autoScrollOnEmpty: true,
  scrollMode: "until_matches",
  scrollTargetMatches: 50,
  scrollSteps: 10
};

const mainView = document.getElementById("mainView");
const settingsView = document.getElementById("settingsView");
const settingsToggleBtn = document.getElementById("settingsToggleBtn");
const openSettingsLink = document.getElementById("openSettingsLink");
const backToMainBtn = document.getElementById("backToMainBtn");
const settingsSavedMsg = document.getElementById("settingsSavedMsg");

const scrollBtn = document.getElementById("scrollBtn");
const scanBtn = document.getElementById("scanBtn");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

const dryRunToggle = document.getElementById("dryRunToggle");
const dryRunHint = document.getElementById("dryRunHint");
const mutualModeSelect = document.getElementById("mutualMode");
const lessThanRow = document.getElementById("lessThanRow");
const lessThanInput = document.getElementById("lessThanInput");
const lessThanHint = document.getElementById("lessThanHint");
const pauseSecondsInput = document.getElementById("pauseSeconds");
const maxRemovalsInput = document.getElementById("maxRemovals");
const settingsSummaryEl = document.getElementById("settingsSummary");

const settingSkipRemoved = document.getElementById("settingSkipRemoved");
const settingSkipFailed = document.getElementById("settingSkipFailed");
const settingAutoScroll = document.getElementById("settingAutoScroll");
const settingScrollMode = document.getElementById("settingScrollMode");
const scrollTargetRow = document.getElementById("scrollTargetRow");
const settingScrollTarget = document.getElementById("settingScrollTarget");
const scrollStepsRow = document.getElementById("scrollStepsRow");
const settingScrollSteps = document.getElementById("settingScrollSteps");
const settingPauseSeconds = document.getElementById("settingPauseSeconds");
const settingJitterSeconds = document.getElementById("settingJitterSeconds");
const settingCooldownEvery = document.getElementById("settingCooldownEvery");
const settingMaxRemovals = document.getElementById("settingMaxRemovals");
const settingMaxErrors = document.getElementById("settingMaxErrors");
const clearHistoryBtn = document.getElementById("clearHistoryBtn");
const resetDefaultsBtn = document.getElementById("resetDefaultsBtn");

const statusBadge = document.getElementById("statusBadge");
const scannedCountEl = document.getElementById("scannedCount");
const matchedCountEl = document.getElementById("matchedCount");
const targetStatLabel = document.getElementById("targetStatLabel");
const removedCountEl = document.getElementById("removedCount");
const logEl = document.getElementById("log");
const removedListEl = document.getElementById("removedList");
const tabLogBtn = document.getElementById("tabLogBtn");
const tabRemovedBtn = document.getElementById("tabRemovedBtn");
const exportLogBtn = document.getElementById("exportLogBtn");
const clearLogBtn = document.getElementById("clearLogBtn");

let activeTabId = null;
let latestState = null;
let activeTab = "log";
let showingSettings = false;
let currentSettings = { ...DEFAULT_SETTINGS };
let savedHistory = [];
let savedFeedbackTimer = null;

function clampInt(value, min, max, fallback) {
  const n = parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

function normalizeSettings(raw = {}) {
  return {
    dryRun: typeof raw.dryRun === "boolean" ? raw.dryRun : DEFAULT_SETTINGS.dryRun,
    mutualMode: raw.mutualMode === "less_than" ? "less_than" : "zero",
    lessThan: clampInt(raw.lessThan, 1, 5000, DEFAULT_SETTINGS.lessThan),
    pauseSeconds: clampInt(raw.pauseSeconds, 3, 120, DEFAULT_SETTINGS.pauseSeconds),
    jitterSeconds: clampInt(raw.jitterSeconds, 0, 30, DEFAULT_SETTINGS.jitterSeconds),
    cooldownEvery: clampInt(raw.cooldownEvery, 0, 50, DEFAULT_SETTINGS.cooldownEvery),
    maxRemovals: clampInt(raw.maxRemovals, 1, 500, DEFAULT_SETTINGS.maxRemovals),
    maxConsecutiveErrors: clampInt(
      raw.maxConsecutiveErrors,
      1,
      10,
      DEFAULT_SETTINGS.maxConsecutiveErrors
    ),
    skipAlreadyRemoved:
      typeof raw.skipAlreadyRemoved === "boolean"
        ? raw.skipAlreadyRemoved
        : DEFAULT_SETTINGS.skipAlreadyRemoved,
    skipFailedOnRetry:
      typeof raw.skipFailedOnRetry === "boolean"
        ? raw.skipFailedOnRetry
        : DEFAULT_SETTINGS.skipFailedOnRetry,
    autoScrollOnEmpty:
      typeof raw.autoScrollOnEmpty === "boolean"
        ? raw.autoScrollOnEmpty
        : DEFAULT_SETTINGS.autoScrollOnEmpty,
    scrollMode: raw.scrollMode === "fixed_steps" ? "fixed_steps" : "until_matches",
    scrollTargetMatches: clampInt(
      raw.scrollTargetMatches,
      1,
      500,
      DEFAULT_SETTINGS.scrollTargetMatches
    ),
    scrollSteps: clampInt(raw.scrollSteps, 1, 100, DEFAULT_SETTINGS.scrollSteps)
  };
}

function storageGet(keys) {
  return new Promise((resolve) => {
    if (!chrome?.storage?.local) {
      resolve({});
      return;
    }
    chrome.storage.local.get(keys, (res) => resolve(res || {}));
  });
}

function storageSet(values) {
  return new Promise((resolve) => {
    if (!chrome?.storage?.local) {
      resolve();
      return;
    }
    chrome.storage.local.set(values, () => resolve());
  });
}

function flashSavedPill() {
  settingsSavedMsg.classList.add("visible");
  if (savedFeedbackTimer) clearTimeout(savedFeedbackTimer);
  savedFeedbackTimer = setTimeout(() => {
    settingsSavedMsg.classList.remove("visible");
  }, 1400);
}

function applySettingsToInputs(settings) {
  dryRunToggle.checked = settings.dryRun;
  mutualModeSelect.value = settings.mutualMode;
  lessThanInput.value = String(settings.lessThan);
  pauseSecondsInput.value = String(settings.pauseSeconds);
  maxRemovalsInput.value = String(settings.maxRemovals);

  settingSkipRemoved.checked = settings.skipAlreadyRemoved;
  settingSkipFailed.checked = settings.skipFailedOnRetry;
  settingAutoScroll.checked = settings.autoScrollOnEmpty;
  settingScrollMode.value = settings.scrollMode;
  settingScrollTarget.value = String(settings.scrollTargetMatches);
  settingScrollSteps.value = String(settings.scrollSteps);
  settingPauseSeconds.value = String(settings.pauseSeconds);
  settingJitterSeconds.value = String(settings.jitterSeconds);
  settingCooldownEvery.value = String(settings.cooldownEvery);
  settingMaxRemovals.value = String(settings.maxRemovals);
  settingMaxErrors.value = String(settings.maxConsecutiveErrors);
}

function syncSettingsUI() {
  const s = currentSettings;
  const isLessThan = s.mutualMode === "less_than";
  const isFixedScroll = s.scrollMode === "fixed_steps";

  lessThanRow.style.display = isLessThan ? "flex" : "none";
  lessThanHint.textContent = s.lessThan === 1 ? "(0 mutuals only)" : `(0–${s.lessThan - 1} mutuals)`;

  scrollTargetRow.style.display = isFixedScroll ? "none" : "flex";
  scrollStepsRow.style.display = isFixedScroll ? "flex" : "none";

  dryRunHint.style.display = s.dryRun ? "block" : "none";
  targetStatLabel.textContent = isLessThan ? `< ${s.lessThan} Mutuals` : "0 Mutuals";
  startBtn.textContent = s.dryRun ? "Highlight Matches" : "Start Unfriending";
  scrollBtn.textContent = isFixedScroll
    ? `Load More (${s.scrollSteps} Scrolls)`
    : `Load More (Find ${s.scrollTargetMatches})`;

  const scrollSummary = isFixedScroll
    ? `${s.scrollSteps} scrolls`
    : `Find ${s.scrollTargetMatches}`;
  settingsSummaryEl.textContent = `Load: ${scrollSummary} · Skip removed: ${s.skipAlreadyRemoved ? "On" : "Off"}`;
}

function setSettingsView(open) {
  showingSettings = open;
  mainView.style.display = open ? "none" : "block";
  settingsView.style.display = open ? "block" : "none";
  settingsToggleBtn.textContent = open ? "Back" : "Settings";
  settingsToggleBtn.classList.toggle("active", open);
}

function appendLog(message, level = "info") {
  const entry = document.createElement("div");
  entry.className = `log-entry ${level !== "info" ? `log-${level}` : ""}`;
  entry.textContent = message;
  logEl.appendChild(entry);
  logEl.scrollTop = logEl.scrollHeight;
}

function renderLogs(logs = []) {
  logEl.textContent = "";
  for (const item of logs) {
    appendLog(item.text, item.level);
  }
}

function renderRemovedFriends(removedFriends = []) {
  const list = Array.isArray(removedFriends) ? removedFriends : [];
  savedHistory = list;

  removedListEl.textContent = "";
  tabRemovedBtn.textContent = `Removed (${list.length})`;
  clearHistoryBtn.textContent = `Clear History (${list.length})`;

  if (list.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-removed";
    empty.textContent = "No removed friends saved in history yet.";
    removedListEl.appendChild(empty);
    return;
  }

  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const row = document.createElement("div");
    row.className = "log-entry log-success";
    const stamp = item.date ? `${item.date} ${item.time || ""}`.trim() : item.time || "";
    const mutualNote =
      typeof item.mutuals === "number"
        ? ` (${item.mutuals} mutual${item.mutuals === 1 ? "" : "s"})`
        : "";
    row.textContent = `${i + 1}. [${stamp}] Removed: ${item.name}${mutualNote}`;
    removedListEl.appendChild(row);
  }
  removedListEl.scrollTop = removedListEl.scrollHeight;
}

function switchTab(tab) {
  activeTab = tab;
  const showLog = tab === "log";
  logEl.style.display = showLog ? "block" : "none";
  removedListEl.style.display = showLog ? "none" : "block";
  tabLogBtn.classList.toggle("active", showLog);
  tabRemovedBtn.classList.toggle("active", !showLog);
}

function updateUI(state) {
  if (!state) return;
  latestState = state;

  const isBusy = Boolean(state.isRunning || state.isScrolling);
  scannedCountEl.textContent = String(state.scanned ?? 0);
  matchedCountEl.textContent = String(state.matchedCount ?? 0);
  removedCountEl.textContent = String(state.sessionRemoved ?? state.removed ?? 0);
  statusBadge.textContent = state.phase || (isBusy ? "Running" : "Idle");

  scrollBtn.disabled = isBusy;
  scanBtn.disabled = isBusy;
  startBtn.disabled = isBusy;
  dryRunToggle.disabled = isBusy;
  mutualModeSelect.disabled = isBusy;
  lessThanInput.disabled = isBusy;
  pauseSecondsInput.disabled = isBusy;
  maxRemovalsInput.disabled = isBusy;

  settingSkipRemoved.disabled = isBusy;
  settingSkipFailed.disabled = isBusy;
  settingAutoScroll.disabled = isBusy;
  settingScrollMode.disabled = isBusy;
  settingScrollTarget.disabled = isBusy;
  settingScrollSteps.disabled = isBusy;
  settingPauseSeconds.disabled = isBusy;
  settingJitterSeconds.disabled = isBusy;
  settingCooldownEvery.disabled = isBusy;
  settingMaxRemovals.disabled = isBusy;
  settingMaxErrors.disabled = isBusy;
  clearHistoryBtn.disabled = isBusy;
  resetDefaultsBtn.disabled = isBusy;

  stopBtn.disabled = !isBusy;

  if (isBusy && state.settings) {
    currentSettings = normalizeSettings(state.settings);
    applySettingsToInputs(currentSettings);
  }

  syncSettingsUI();

  if (Array.isArray(state.logs)) {
    renderLogs(state.logs);
  }
  if (Array.isArray(state.removedFriends)) {
    renderRemovedFriends(state.removedFriends);
  }
}

async function getFacebookTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab || !tab.id || !tab.url) {
    throw new Error("No active tab detected.");
  }

  let hostname = "";
  try {
    hostname = new URL(tab.url).hostname;
  } catch {
    throw new Error("Invalid tab URL.");
  }

  if (hostname !== "facebook.com" && !hostname.endsWith(".facebook.com")) {
    throw new Error("Open your Facebook Friends page first (facebook.com).");
  }

  return tab.id;
}

async function ensureContentScript(tabId) {
  await chrome.scripting.executeScript({
    target: { tabId },
    files: ["content.js"]
  });
}

async function sendCommand(payload) {
  const tabId = await getFacebookTab();
  activeTabId = tabId;
  await ensureContentScript(tabId);
  return chrome.tabs.sendMessage(tabId, payload);
}

async function persistSettings(patch, showSaved = false) {
  currentSettings = normalizeSettings({ ...currentSettings, ...patch });
  applySettingsToInputs(currentSettings);
  syncSettingsUI();
  await storageSet({ [SETTINGS_STORAGE_KEY]: currentSettings });
  if (showSaved) flashSavedPill();

  if (activeTabId) {
    try {
      await chrome.tabs.sendMessage(activeTabId, {
        type: "UPDATE_SETTINGS",
        settings: currentSettings
      });
    } catch {
      // Ignore if tab not injected yet
    }
  }
}

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== "STATUS_UPDATE") return;
  if (activeTabId && sender.tab?.id && sender.tab.id !== activeTabId) return;
  updateUI(message.state);
});

settingsToggleBtn.addEventListener("click", () => setSettingsView(!showingSettings));
openSettingsLink.addEventListener("click", () => setSettingsView(true));
backToMainBtn.addEventListener("click", () => setSettingsView(false));

dryRunToggle.addEventListener("change", () => {
  persistSettings({ dryRun: dryRunToggle.checked });
});

mutualModeSelect.addEventListener("change", () => {
  const mode = mutualModeSelect.value === "less_than" ? "less_than" : "zero";
  persistSettings({ mutualMode: mode });
  if (mode === "less_than") {
    lessThanInput.focus();
    lessThanInput.select();
  }
});

lessThanInput.addEventListener("input", () => {
  const val = clampInt(lessThanInput.value, 1, 5000, currentSettings.lessThan);
  currentSettings = { ...currentSettings, lessThan: val };
  syncSettingsUI();
});
lessThanInput.addEventListener("change", () => {
  persistSettings({
    lessThan: clampInt(lessThanInput.value, 1, 5000, DEFAULT_SETTINGS.lessThan)
  });
});

pauseSecondsInput.addEventListener("change", () => {
  persistSettings({
    pauseSeconds: clampInt(pauseSecondsInput.value, 3, 120, DEFAULT_SETTINGS.pauseSeconds)
  });
});

maxRemovalsInput.addEventListener("change", () => {
  persistSettings({
    maxRemovals: clampInt(maxRemovalsInput.value, 1, 500, DEFAULT_SETTINGS.maxRemovals)
  });
});

// Detailed Settings panel listeners
settingSkipRemoved.addEventListener("change", () => {
  persistSettings({ skipAlreadyRemoved: settingSkipRemoved.checked }, true);
});
settingSkipFailed.addEventListener("change", () => {
  persistSettings({ skipFailedOnRetry: settingSkipFailed.checked }, true);
});
settingAutoScroll.addEventListener("change", () => {
  persistSettings({ autoScrollOnEmpty: settingAutoScroll.checked }, true);
});
settingScrollMode.addEventListener("change", () => {
  const mode = settingScrollMode.value === "fixed_steps" ? "fixed_steps" : "until_matches";
  persistSettings({ scrollMode: mode }, true);
});
settingScrollTarget.addEventListener("change", () => {
  persistSettings(
    {
      scrollTargetMatches: clampInt(
        settingScrollTarget.value,
        1,
        500,
        DEFAULT_SETTINGS.scrollTargetMatches
      )
    },
    true
  );
});
settingScrollSteps.addEventListener("change", () => {
  persistSettings(
    {
      scrollSteps: clampInt(settingScrollSteps.value, 1, 100, DEFAULT_SETTINGS.scrollSteps)
    },
    true
  );
});
settingPauseSeconds.addEventListener("change", () => {
  persistSettings(
    {
      pauseSeconds: clampInt(settingPauseSeconds.value, 3, 120, DEFAULT_SETTINGS.pauseSeconds)
    },
    true
  );
});
settingJitterSeconds.addEventListener("change", () => {
  persistSettings(
    {
      jitterSeconds: clampInt(settingJitterSeconds.value, 0, 30, DEFAULT_SETTINGS.jitterSeconds)
    },
    true
  );
});
settingCooldownEvery.addEventListener("change", () => {
  persistSettings(
    {
      cooldownEvery: clampInt(settingCooldownEvery.value, 0, 50, DEFAULT_SETTINGS.cooldownEvery)
    },
    true
  );
});
settingMaxRemovals.addEventListener("change", () => {
  persistSettings(
    {
      maxRemovals: clampInt(settingMaxRemovals.value, 1, 500, DEFAULT_SETTINGS.maxRemovals)
    },
    true
  );
});
settingMaxErrors.addEventListener("change", () => {
  persistSettings(
    {
      maxConsecutiveErrors: clampInt(
        settingMaxErrors.value,
        1,
        10,
        DEFAULT_SETTINGS.maxConsecutiveErrors
      )
    },
    true
  );
});

clearHistoryBtn.addEventListener("click", async () => {
  await storageSet({ [HISTORY_STORAGE_KEY]: [] });
  renderRemovedFriends([]);
  if (activeTabId) {
    try {
      const response = await sendCommand({ type: "CLEAR_HISTORY" });
      updateUI(response?.state);
    } catch {
      // Ignore if not on Facebook tab
    }
  }
  flashSavedPill();
});

resetDefaultsBtn.addEventListener("click", async () => {
  await persistSettings({ ...DEFAULT_SETTINGS }, true);
});

tabLogBtn.addEventListener("click", () => switchTab("log"));
tabRemovedBtn.addEventListener("click", () => switchTab("removed"));

scrollBtn.addEventListener("click", async () => {
  try {
    const response = await sendCommand({
      type: "SCROLL_MORE",
      settings: currentSettings
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(`[Error] ${err.message}`, "error");
  }
});

scanBtn.addEventListener("click", async () => {
  try {
    const response = await sendCommand({
      type: "SCAN",
      settings: currentSettings
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(`[Error] ${err.message}`, "error");
  }
});

startBtn.addEventListener("click", async () => {
  try {
    const response = await sendCommand({
      type: "START",
      settings: currentSettings
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(`[Error] ${err.message}`, "error");
  }
});

stopBtn.addEventListener("click", async () => {
  try {
    const response = await sendCommand({ type: "STOP" });
    updateUI(response?.state);
  } catch (err) {
    appendLog(`[Error] ${err.message}`, "error");
  }
});

exportLogBtn.addEventListener("click", () => {
  const logsText = (latestState?.logs || []).map((l) => l.text).join("\n");
  const historyToExport = latestState?.removedFriends || savedHistory || [];
  const removedText = historyToExport
    .map((r, i) => {
      const stamp = r.date ? `${r.date} ${r.time || ""}`.trim() : r.time || "";
      return `${i + 1}. [${stamp}] ${r.name}${r.key ? ` (${r.key})` : ""}`;
    })
    .join("\n");

  const fullText = [
    "=== REMOVED FRIENDS HISTORY ===",
    removedText || "(none)",
    "",
    "=== SESSION LOG ===",
    logsText || "(empty)"
  ].join("\n");

  const blob = new Blob([fullText], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `facebook-friend-remover-log-${new Date().toISOString().slice(0, 10)}.txt`;
  a.click();
  URL.revokeObjectURL(url);
});

clearLogBtn.addEventListener("click", async () => {
  logEl.textContent = "";
  if (activeTabId) {
    try {
      const response = await sendCommand({ type: "CLEAR_LOGS" });
      updateUI(response?.state);
    } catch {
      // Ignore if tab is not ready
    }
  }
});

document.addEventListener("DOMContentLoaded", async () => {
  switchTab(activeTab);

  const stored = await storageGet([SETTINGS_STORAGE_KEY, HISTORY_STORAGE_KEY]);
  if (stored[SETTINGS_STORAGE_KEY]) {
    currentSettings = normalizeSettings(stored[SETTINGS_STORAGE_KEY]);
  }
  applySettingsToInputs(currentSettings);
  syncSettingsUI();

  if (Array.isArray(stored[HISTORY_STORAGE_KEY])) {
    renderRemovedFriends(stored[HISTORY_STORAGE_KEY]);
  } else {
    renderRemovedFriends([]);
  }

  try {
    const response = await sendCommand({
      type: "GET_STATUS",
      settings: currentSettings
    });
    updateUI(response?.state);
    if (!response?.state?.logs?.length) {
      appendLog("Ready. Choose 0 mutuals or Less than N mutuals, then click Scan.");
    }
  } catch (err) {
    scrollBtn.disabled = true;
    scanBtn.disabled = true;
    startBtn.disabled = true;
    stopBtn.disabled = true;
    appendLog(err.message, "warn");
  }
});

const scrollBtn = document.getElementById("scrollBtn");
const scanBtn = document.getElementById("scanBtn");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const dryRunToggle = document.getElementById("dryRunToggle");
const dryRunHint = document.getElementById("dryRunHint");
const mutualPreset = document.getElementById("mutualPreset");
const minMutualInput = document.getElementById("minMutualInput");
const maxMutualInput = document.getElementById("maxMutualInput");
const pauseSecondsInput = document.getElementById("pauseSeconds");
const maxRemovalsInput = document.getElementById("maxRemovals");
const statusBadge = document.getElementById("statusBadge");
const scannedCountEl = document.getElementById("scannedCount");
const zeroMutualCountEl = document.getElementById("zeroMutualCount");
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

const PRESET_MAP = {
  "0-0": [0, 0],
  "1-1": [1, 1],
  "0-1": [0, 1],
  "0-2": [0, 2],
  "0-10": [0, 10]
};

function getSettings() {
  const parsedMin = parseInt(minMutualInput.value, 10);
  const minMutual = Number.isFinite(parsedMin) && parsedMin >= 0 ? Math.min(5000, parsedMin) : 0;

  const parsedMaxMutual = parseInt(maxMutualInput.value, 10);
  const rawMaxMutual =
    Number.isFinite(parsedMaxMutual) && parsedMaxMutual >= 0 ? Math.min(5000, parsedMaxMutual) : 0;
  const maxMutual = Math.max(minMutual, rawMaxMutual);

  const parsedPause = parseInt(pauseSecondsInput.value, 10);
  const pauseSeconds =
    Number.isFinite(parsedPause) ? Math.min(120, Math.max(3, parsedPause)) : 10;

  const parsedMax = parseInt(maxRemovalsInput.value, 10);
  const maxRemovals =
    Number.isFinite(parsedMax) && parsedMax > 0 ? Math.min(500, parsedMax) : 50;

  return {
    dryRun: dryRunToggle.checked,
    minMutual,
    maxMutual,
    pauseSeconds,
    maxRemovals
  };
}

function syncPresetFromInputs() {
  const { minMutual, maxMutual } = getSettings();
  const key = `${minMutual}-${maxMutual}`;
  mutualPreset.value = PRESET_MAP[key] ? key : "custom";
}

function formatMutualLabel(minMutual, maxMutual) {
  if (minMutual === maxMutual) {
    return minMutual === 1 ? "1 Mutual" : `${minMutual} Mutuals`;
  }
  return `${minMutual}–${maxMutual} Mutuals`;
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
  removedListEl.textContent = "";
  tabRemovedBtn.textContent = `Removed (${removedFriends.length})`;

  if (removedFriends.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-removed";
    empty.textContent = "No friends removed yet in this session.";
    removedListEl.appendChild(empty);
    return;
  }

  for (let i = 0; i < removedFriends.length; i++) {
    const item = removedFriends[i];
    const row = document.createElement("div");
    row.className = "log-entry log-success";
    row.textContent = `${i + 1}. [${item.time}] Removed: ${item.name}`;
    removedListEl.appendChild(row);
  }
  removedListEl.scrollTop = removedListEl.scrollHeight;
}

function syncSettingsUI() {
  const isDry = dryRunToggle.checked;
  const { minMutual, maxMutual } = getSettings();
  dryRunHint.style.display = isDry ? "block" : "none";
  targetStatLabel.textContent = formatMutualLabel(minMutual, maxMutual);
  startBtn.textContent = isDry ? "Highlight Matches" : "Start Unfriending";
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
  zeroMutualCountEl.textContent = String(state.matchedCount ?? 0);
  removedCountEl.textContent = String(state.removed ?? 0);
  statusBadge.textContent = state.phase || (isBusy ? "Running" : "Idle");

  scrollBtn.disabled = isBusy;
  scanBtn.disabled = isBusy;
  startBtn.disabled = isBusy;
  dryRunToggle.disabled = isBusy;
  mutualPreset.disabled = isBusy;
  minMutualInput.disabled = isBusy;
  maxMutualInput.disabled = isBusy;
  pauseSecondsInput.disabled = isBusy;
  maxRemovalsInput.disabled = isBusy;
  stopBtn.disabled = !isBusy;

  if (isBusy) {
    if (typeof state.dryRun === "boolean") {
      dryRunToggle.checked = state.dryRun;
    }
    if (typeof state.minMutual === "number") {
      minMutualInput.value = String(state.minMutual);
    }
    if (typeof state.maxMutual === "number") {
      maxMutualInput.value = String(state.maxMutual);
    }
    if (typeof state.pauseSeconds === "number") {
      pauseSecondsInput.value = String(state.pauseSeconds);
    }
    syncPresetFromInputs();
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

chrome.runtime.onMessage.addListener((message, sender) => {
  if (message?.type !== "STATUS_UPDATE") return;
  if (activeTabId && sender.tab?.id && sender.tab.id !== activeTabId) return;
  updateUI(message.state);
});

dryRunToggle.addEventListener("change", syncSettingsUI);

mutualPreset.addEventListener("change", () => {
  const preset = PRESET_MAP[mutualPreset.value];
  if (preset) {
    minMutualInput.value = String(preset[0]);
    maxMutualInput.value = String(preset[1]);
  } else {
    minMutualInput.value = "0";
    if (Number(maxMutualInput.value) < 1) {
      maxMutualInput.value = "5";
    }
    maxMutualInput.focus();
    maxMutualInput.select();
  }
  syncSettingsUI();
});

function handleRangeInputChange() {
  const minVal = Math.max(0, parseInt(minMutualInput.value, 10) || 0);
  const maxVal = Math.max(0, parseInt(maxMutualInput.value, 10) || 0);
  if (maxVal < minVal) {
    maxMutualInput.value = String(minVal);
  }
  syncPresetFromInputs();
  syncSettingsUI();
}

minMutualInput.addEventListener("change", handleRangeInputChange);
maxMutualInput.addEventListener("change", handleRangeInputChange);

tabLogBtn.addEventListener("click", () => switchTab("log"));
tabRemovedBtn.addEventListener("click", () => switchTab("removed"));

scrollBtn.addEventListener("click", async () => {
  const { dryRun, minMutual, maxMutual } = getSettings();
  try {
    const response = await sendCommand({
      type: "SCROLL_MORE",
      dryRun,
      minMutual,
      maxMutual
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(`[Error] ${err.message}`, "error");
  }
});

scanBtn.addEventListener("click", async () => {
  const { dryRun, minMutual, maxMutual } = getSettings();
  minMutualInput.value = String(minMutual);
  maxMutualInput.value = String(maxMutual);

  try {
    const response = await sendCommand({
      type: "SCAN",
      dryRun,
      minMutual,
      maxMutual
    });
    updateUI(response?.state);
  } catch (err) {
    appendLog(`[Error] ${err.message}`, "error");
  }
});

startBtn.addEventListener("click", async () => {
  const { dryRun, minMutual, maxMutual, pauseSeconds, maxRemovals } = getSettings();
  minMutualInput.value = String(minMutual);
  maxMutualInput.value = String(maxMutual);
  pauseSecondsInput.value = String(pauseSeconds);
  maxRemovalsInput.value = String(maxRemovals);

  try {
    const response = await sendCommand({
      type: "START",
      dryRun,
      minMutual,
      maxMutual,
      pauseSeconds,
      maxRemovals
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
  const removedText = (latestState?.removedFriends || [])
    .map((r, i) => `${i + 1}. [${r.time}] ${r.name}`)
    .join("\n");

  const fullText = [
    "=== REMOVED FRIENDS ===",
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
  renderRemovedFriends([]);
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
  syncPresetFromInputs();
  syncSettingsUI();
  switchTab(activeTab);

  try {
    const { dryRun, minMutual, maxMutual } = getSettings();
    const response = await sendCommand({
      type: "GET_STATUS",
      dryRun,
      minMutual,
      maxMutual
    });
    updateUI(response?.state);
    if (!response?.state?.logs?.length) {
      appendLog("Ready. Select mutual range (0, 1-1, 0-2, 0-10, or 0-N) & pause, then Scan.");
    }
  } catch (err) {
    scrollBtn.disabled = true;
    scanBtn.disabled = true;
    startBtn.disabled = true;
    stopBtn.disabled = true;
    appendLog(err.message, "warn");
  }
});

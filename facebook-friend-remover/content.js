(() => {
  if (window.__fbFriendRemoverLoaded) {
    return;
  }
  window.__fbFriendRemoverLoaded = true;

  const MAX_LOGS = 400;
  const MAX_HISTORY = 5000;
  const SETTINGS_STORAGE_KEY = "ffr_settings";
  const HISTORY_STORAGE_KEY = "ffr_removed_history";
  const EXCLUDED_STORAGE_KEY = "ffr_excluded_friends";
  const MUTUAL_REGEX = /mutual friends?/i;
  const HUD_ID = "facebook-friend-remover-hud";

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

  const state = {
    isRunning: false,
    shouldStop: false,
    isScrolling: false,
    settings: { ...DEFAULT_SETTINGS },
    phase: "Idle",
    scanned: 0,
    matchedCount: 0,
    removed: 0,
    sessionRemoved: 0,
    matchedFriends: [],
    excludedFriends: [],
    removedFriends: [],
    logs: []
  };

  let removedKeys = new Set();
  let excludedKeySet = new Set();
  let excludedNameSet = new Set();
  const runUnselectedKeys = new Set();
  const sessionFailedKeys = new Set();
  let storageLoaded = false;
  let sleepResolver = null;

  function clampInt(value, min, max, fallback) {
    const n = parseInt(value, 10);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function normalizeSettings(raw = {}) {
    return {
      dryRun: typeof raw.dryRun === "boolean" ? raw.dryRun : state.settings.dryRun,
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
      try {
        if (typeof chrome !== "undefined" && chrome.storage?.local) {
          chrome.storage.local.get(keys, (res) => resolve(res || {}));
          return;
        }
      } catch {
        // Fallback to empty if unavailable
      }
      resolve({});
    });
  }

  function storageSet(values) {
    return new Promise((resolve) => {
      try {
        if (typeof chrome !== "undefined" && chrome.storage?.local) {
          chrome.storage.local.set(values, () => resolve());
          return;
        }
      } catch {
        // Ignore storage write errors
      }
      resolve();
    });
  }

  function rebuildExcludedSets() {
    excludedKeySet = new Set();
    excludedNameSet = new Set();
    for (const item of state.excludedFriends) {
      if (item && item.key) {
        excludedKeySet.add(item.key);
      }
      if (item && item.name) {
        const norm = item.name.trim().toLowerCase();
        if (norm) excludedNameSet.add(norm);
      }
    }
  }

  function isExcludedFriend(friend) {
    if (!friend) return false;
    if (friend.key && excludedKeySet.has(friend.key)) return true;
    const norm = (friend.name || "").trim().toLowerCase();
    return Boolean(norm && excludedNameSet.has(norm));
  }

  async function ensureStorageLoaded(force = false) {
    if (storageLoaded && !force) return;
    const data = await storageGet([
      SETTINGS_STORAGE_KEY,
      HISTORY_STORAGE_KEY,
      EXCLUDED_STORAGE_KEY
    ]);

    if (data[SETTINGS_STORAGE_KEY]) {
      state.settings = normalizeSettings(data[SETTINGS_STORAGE_KEY]);
    }

    if (Array.isArray(data[HISTORY_STORAGE_KEY])) {
      state.removedFriends = data[HISTORY_STORAGE_KEY];
      removedKeys = new Set(
        state.removedFriends.map((item) => item && item.key).filter(Boolean)
      );
    }

    if (Array.isArray(data[EXCLUDED_STORAGE_KEY])) {
      state.excludedFriends = data[EXCLUDED_STORAGE_KEY];
      rebuildExcludedSets();
    }

    storageLoaded = true;
  }

  async function saveRemovedHistory() {
    if (state.removedFriends.length > MAX_HISTORY) {
      state.removedFriends = state.removedFriends.slice(-MAX_HISTORY);
      removedKeys = new Set(
        state.removedFriends.map((item) => item && item.key).filter(Boolean)
      );
    }
    await storageSet({ [HISTORY_STORAGE_KEY]: state.removedFriends });
  }

  async function saveExcludedFriends() {
    rebuildExcludedSets();
    await storageSet({ [EXCLUDED_STORAGE_KEY]: state.excludedFriends });
  }

  function timestamp() {
    return new Date().toTimeString().slice(0, 8);
  }

  function dateStamp() {
    return new Date().toISOString().slice(0, 10);
  }

  function appendLogSilent(message, level = "info") {
    state.logs.push({
      text: `[${timestamp()}] ${message}`,
      level
    });
    if (state.logs.length > MAX_LOGS) {
      state.logs.shift();
    }
  }

  function pushLog(message, level = "info") {
    appendLogSilent(message, level);
    updateHud();
    broadcastState();
  }

  function getSnapshot() {
    return {
      ...state,
      settings: { ...state.settings },
      matchedFriends: [...state.matchedFriends],
      excludedFriends: [...state.excludedFriends],
      removedFriends: [...state.removedFriends],
      logs: [...state.logs]
    };
  }

  function broadcastState() {
    try {
      chrome.runtime.sendMessage({
        type: "STATUS_UPDATE",
        state: getSnapshot()
      });
    } catch {
      // Popup may be closed; safe to ignore
    }
  }

  function ensureHud() {
    let hud = document.getElementById(HUD_ID);
    if (hud) return hud;

    hud = document.createElement("div");
    hud.id = HUD_ID;
    Object.assign(hud.style, {
      position: "fixed",
      right: "16px",
      bottom: "16px",
      zIndex: "2147483647",
      background: "#0f172a",
      color: "#f8fafc",
      border: "1px solid #334155",
      borderRadius: "10px",
      padding: "10px 14px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      fontSize: "12px",
      lineHeight: "1.4",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.35)",
      display: "none",
      alignItems: "center",
      gap: "12px",
      maxWidth: "360px"
    });

    const textWrap = document.createElement("div");
    textWrap.id = `${HUD_ID}-text`;
    textWrap.style.flex = "1";

    const stopBtn = document.createElement("button");
    stopBtn.id = `${HUD_ID}-stop`;
    stopBtn.type = "button";
    stopBtn.textContent = "Stop";
    Object.assign(stopBtn.style, {
      background: "#dc2626",
      color: "#ffffff",
      border: "none",
      borderRadius: "6px",
      padding: "5px 10px",
      fontSize: "12px",
      fontWeight: "600",
      cursor: "pointer",
      flexShrink: "0"
    });
    stopBtn.addEventListener("click", () => {
      if (state.isRunning || state.isScrolling) {
        state.shouldStop = true;
        if (sleepResolver) sleepResolver();
        pushLog("Stop requested from page overlay.", "warn");
      } else {
        hud.style.display = "none";
      }
    });

    hud.appendChild(textWrap);
    hud.appendChild(stopBtn);
    document.body.appendChild(hud);
    return hud;
  }

  function updateHud() {
    const hud = document.getElementById(HUD_ID);
    if (!hud) return;

    const textEl = document.getElementById(`${HUD_ID}-text`);
    const stopBtn = document.getElementById(`${HUD_ID}-stop`);

    if (!state.isRunning && !state.isScrolling && state.sessionRemoved === 0) {
      hud.style.display = "none";
      return;
    }

    hud.style.display = "flex";
    if (textEl) {
      textEl.textContent = `${state.phase} · Session: ${state.sessionRemoved}`;
    }
    if (stopBtn) {
      stopBtn.textContent = state.isRunning || state.isScrolling ? "Stop" : "Close";
      stopBtn.style.background = state.isRunning || state.isScrolling ? "#dc2626" : "#475569";
    }
  }

  function isVisible(el) {
    if (!el || !el.isConnected) return false;
    const style = window.getComputedStyle(el);
    if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function triggerHumanClick(el) {
    if (!el || !el.isConnected) return;
    try {
      el.focus({ preventScroll: true });
    } catch {
      // Ignore focus errors
    }
    const rect = el.getBoundingClientRect();
    const clientX = rect.left + rect.width / 2;
    const clientY = rect.top + rect.height / 2;
    const common = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX,
      clientY,
      button: 0
    };

    try {
      el.dispatchEvent(new PointerEvent("pointerover", common));
      el.dispatchEvent(new MouseEvent("mouseover", common));
      el.dispatchEvent(new PointerEvent("pointerdown", { ...common, buttons: 1 }));
      el.dispatchEvent(new MouseEvent("mousedown", { ...common, buttons: 1 }));
      el.dispatchEvent(new PointerEvent("pointerup", common));
      el.dispatchEvent(new MouseEvent("mouseup", common));
    } catch {
      // Fallback if PointerEvent constructor fails
    }
    el.click();
  }

  function normalizeProfileUrl(href) {
    if (!href) return null;
    try {
      const url = new URL(href, window.location.origin);
      if (!url.hostname.endsWith("facebook.com")) return null;
      const path = url.pathname.replace(/\/+$/, "");
      if (!path || path === "") return null;

      if (
        /^\/(friends|groups|watch|marketplace|gaming|bookmarks|notifications|messages|events|pages|saved|memories|settings|help|privacy|browse|reel|stories|photo|photos|video|videos)(\/|$)/i.test(
          path
        )
      ) {
        return null;
      }

      if (
        /^\/[^/]+\/(friends|mutual_friends|about|photos|videos|reels|following|followers)(\/|$)/i.test(
          path
        )
      ) {
        return null;
      }

      if (path === "/profile.php") {
        const id = url.searchParams.get("id");
        return id ? `/profile.php?id=${id}` : null;
      }

      if (/^\/[^/]+$/.test(path)) {
        return path.toLowerCase();
      }

      return null;
    } catch {
      return null;
    }
  }

  function getUniqueProfileUrls(root) {
    const urls = new Set();
    const links = root.querySelectorAll("a[href]");
    for (const a of links) {
      const normalized = normalizeProfileUrl(a.getAttribute("href"));
      if (normalized) {
        urls.add(normalized);
      }
    }
    return urls;
  }

  function isFriendCardActionButton(btn) {
    if (!isVisible(btn)) return false;
    if (
      btn.closest(
        `#${HUD_ID}, [role="banner"], [role="navigation"], [role="tablist"], [role="dialog"], [role="alertdialog"], [role="menu"]`
      )
    ) {
      return false;
    }

    const text = (btn.innerText || btn.textContent || "").trim().toLowerCase();
    const aria = (btn.getAttribute("aria-label") || "").trim().toLowerCase();
    const hasMenuPopup = btn.getAttribute("aria-haspopup") === "menu";

    if (
      /mutual|add friend|message|follow|see all|edit|privacy|find friends|friend requests|search|cancel request/i.test(
        aria
      ) ||
      /mutual|add friend|message|follow|see all|cancel request/i.test(text)
    ) {
      return false;
    }

    if (text === "friends" || aria === "friends") return true;
    if (/^(more|more options|actions|manage|friend options|options)\b/i.test(aria)) return true;
    if (
      hasMenuPopup &&
      (text === "" || text === "..." || text === "⋯" || /more|friend|action|option/i.test(aria))
    ) {
      return true;
    }
    if (text === "" && /actions for|options for|more for/i.test(aria)) {
      return true;
    }
    return false;
  }

  function getActionButtonsInRoot(root) {
    const buttons = Array.from(root.querySelectorAll('[role="button"], button'));
    return buttons.filter(isFriendCardActionButton);
  }

  function findCardContainer(actionBtn) {
    let current = actionBtn.parentElement;
    let bestCard = null;

    for (let depth = 0; depth < 9 && current && current !== document.body; depth++) {
      if (
        current.getAttribute("role") === "main" ||
        current.querySelector('[role="tablist"]')
      ) {
        break;
      }

      const rect = current.getBoundingClientRect();
      if (rect.height > 360) {
        break;
      }

      const profileUrls = getUniqueProfileUrls(current);
      if (profileUrls.size > 1) {
        break;
      }

      if (profileUrls.size === 1 && rect.height >= 44 && rect.width >= 150) {
        bestCard = current;
      }

      current = current.parentElement;
    }

    return bestCard;
  }

  function pickPreferredActionButton(card, fallbackBtn) {
    const buttons = getActionButtonsInRoot(card);
    if (buttons.length === 0) return fallbackBtn;

    const moreBtn = buttons.find((b) => {
      const aria = (b.getAttribute("aria-label") || "").toLowerCase();
      return (
        b.getAttribute("aria-haspopup") === "menu" ||
        /more|actions|options|manage/i.test(aria)
      );
    });
    return moreBtn || buttons[0] || fallbackBtn;
  }

  function extractFriendName(card, actionBtn) {
    const links = Array.from(card.querySelectorAll("a[href]")).filter((a) =>
      Boolean(normalizeProfileUrl(a.getAttribute("href")))
    );

    for (const link of links) {
      const txt = (link.innerText || link.textContent || "").trim();
      if (!txt) continue;
      if (MUTUAL_REGEX.test(txt)) continue;
      if (/^friends$/i.test(txt)) continue;
      return txt.split("\n")[0].trim();
    }

    const aria = (actionBtn.getAttribute("aria-label") || "").trim();
    const ariaMatch = aria.match(/(?:more options for|actions for|options for|manage)\s+(.+)/i);
    if (ariaMatch && ariaMatch[1]) {
      return ariaMatch[1].trim();
    }

    const heading = card.querySelector('[role="heading"], h2, h3, strong');
    if (heading) {
      const txt = (heading.innerText || "").trim();
      if (txt) return txt;
    }

    const lines = (card.innerText || "")
      .split("\n")
      .map((l) => l.trim())
      .filter((l) => l && !/^friends$/i.test(l) && !MUTUAL_REGEX.test(l));

    return lines[0] || "Unknown Friend";
  }

  function extractMutualFriendCount(cardText) {
    if (!MUTUAL_REGEX.test(cardText)) {
      return 0;
    }
    const match = cardText.match(/(\d[\d,]*)\s+mutual\s+friends?/i);
    if (match && match[1]) {
      const parsed = parseInt(match[1].replace(/,/g, ""), 10);
      if (Number.isFinite(parsed)) {
        return parsed;
      }
    }
    return /\bmutual\s+friend\b/i.test(cardText) ? 1 : 2;
  }

  function isCardAlreadyUnfriendedInDom(card) {
    if (!card || !card.isConnected) return true;
    if (card.dataset.fbRemoverStatus === "removed") return true;

    const btnEls = Array.from(card.querySelectorAll('[role="button"], button'));
    for (const b of btnEls) {
      const txt = (b.innerText || b.textContent || "").trim().toLowerCase();
      if (txt === "add friend" || txt === "cancel request" || txt === "follow") {
        return true;
      }
    }

    const cardText = (card.innerText || "").toLowerCase();
    if (cardText.includes("friend removed")) {
      return true;
    }
    return false;
  }

  function getCardKey(card, name) {
    const urls = getUniqueProfileUrls(card);
    if (urls.size > 0) {
      return Array.from(urls)[0];
    }
    return `name:${(name || "").trim().toLowerCase()}`;
  }

  function matchesMutualFilter(mutualCount, mode, limit) {
    if (mode === "less_than") {
      return mutualCount < limit;
    }
    return mutualCount === 0;
  }

  function formatRuleLabel(mode, limit) {
    return mode === "less_than" ? `< ${limit} mutuals` : "0 mutuals";
  }

  function clearHighlights() {
    const highlighted = document.querySelectorAll('[data-fb-remover-highlighted="true"]');
    for (const el of highlighted) {
      el.style.border = el.dataset.fbRemoverPrevBorder || "";
      el.style.borderRadius = el.dataset.fbRemoverPrevRadius || "";
      delete el.dataset.fbRemoverHighlighted;
      delete el.dataset.fbRemoverPrevBorder;
      delete el.dataset.fbRemoverPrevRadius;
    }
  }

  function setCardBorder(card, color) {
    if (!card || !card.isConnected) return;
    if (card.dataset.fbRemoverHighlighted !== "true") {
      card.dataset.fbRemoverPrevBorder = card.style.border || "";
      card.dataset.fbRemoverPrevRadius = card.style.borderRadius || "";
      card.dataset.fbRemoverHighlighted = "true";
    }
    card.style.border = `3px solid ${color}`;
    card.style.borderRadius = "8px";
  }

  function scanLoadedFriends() {
    const actionButtons = getActionButtonsInRoot(document.body);
    const seenCards = new Set();
    const seenKeys = new Set();
    const friends = [];

    for (const btn of actionButtons) {
      const card = findCardContainer(btn);
      if (!card || seenCards.has(card)) continue;
      seenCards.add(card);

      if (isCardAlreadyUnfriendedInDom(card)) {
        continue;
      }

      const cardText = (card.innerText || card.textContent || "").trim();
      const mutualCount = extractMutualFriendCount(cardText);
      const preferredBtn = pickPreferredActionButton(card, btn);
      const name = extractFriendName(card, preferredBtn);
      const key = getCardKey(card, name);

      if (seenKeys.has(key)) continue;
      seenKeys.add(key);

      friends.push({
        key,
        card,
        actionBtn: preferredBtn,
        name,
        mutualCount
      });
    }

    return friends;
  }

  function rehydrateCandidate(candidate) {
    if (candidate.card?.isConnected && candidate.actionBtn?.isConnected) {
      return candidate;
    }
    const freshList = scanLoadedFriends();
    const found = freshList.find((f) => f.key === candidate.key);
    return found || null;
  }

  function detectRateLimitDialog() {
    const dialogs = Array.from(
      document.querySelectorAll('[role="dialog"], [role="alertdialog"]')
    ).filter(isVisible);

    for (const dialog of dialogs) {
      const text = (dialog.innerText || dialog.textContent || "").toLowerCase();
      if (
        /you can't use this feature|temporarily blocked|going too fast|slow down|try again later|action blocked/i.test(
          text
        )
      ) {
        return text.slice(0, 140);
      }
    }
    return null;
  }

  function waitForCondition(checkFn, timeoutMs = 5000) {
    return new Promise((resolve) => {
      const initial = checkFn();
      if (initial) {
        resolve(initial);
        return;
      }

      let settled = false;
      let observer = null;
      let pollTimer = null;
      let timeoutTimer = null;

      const finish = (result) => {
        if (settled) return;
        settled = true;
        if (observer) observer.disconnect();
        if (pollTimer) clearInterval(pollTimer);
        if (timeoutTimer) clearTimeout(timeoutTimer);
        resolve(result);
      };

      const check = () => {
        if (state.shouldStop) {
          finish(null);
          return;
        }
        const match = checkFn();
        if (match) finish(match);
      };

      observer = new MutationObserver(check);
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true
      });

      pollTimer = setInterval(check, 150);
      timeoutTimer = setTimeout(() => finish(null), timeoutMs);
    });
  }

  function interruptibleSleep(ms) {
    return new Promise((resolve) => {
      if (state.shouldStop || ms <= 0) {
        resolve();
        return;
      }
      const timer = setTimeout(() => {
        sleepResolver = null;
        resolve();
      }, ms);

      sleepResolver = () => {
        clearTimeout(timer);
        sleepResolver = null;
        resolve();
      };
    });
  }

  async function countdownSleep(totalMs, labelPrefix) {
    const endTime = Date.now() + totalMs;
    while (!state.shouldStop) {
      const remainingMs = endTime - Date.now();
      if (remainingMs <= 0) break;
      const remainingSec = Math.ceil(remainingMs / 1000);
      state.phase = `${labelPrefix} ${remainingSec}s`;
      updateHud();
      await interruptibleSleep(Math.min(1000, remainingMs));
    }
  }

  function randomBetween(minMs, maxMs) {
    return Math.floor(minMs + Math.random() * (maxMs - minMs));
  }

  function hasOpenOverlay() {
    const overlays = document.querySelectorAll('[role="menu"], [role="dialog"], [role="alertdialog"]');
    for (const el of overlays) {
      if (isVisible(el) && !el.closest(`#${HUD_ID}`)) {
        return true;
      }
    }
    return false;
  }

  function dismissOverlays() {
    document.dispatchEvent(
      new KeyboardEvent("keydown", {
        key: "Escape",
        code: "Escape",
        keyCode: 27,
        which: 27,
        bubbles: true,
        cancelable: true
      })
    );
  }

  function findUnfriendMenuItem() {
    const selectors = [
      '[role="menuitem"]',
      '[role="menuitemcheckbox"]',
      '[role="menuitemradio"]',
      '[role="menu"] [role="button"]',
      '[role="menu"] button'
    ].join(", ");

    const candidates = Array.from(document.querySelectorAll(selectors));
    for (const item of candidates) {
      if (!isVisible(item)) continue;
      if (item.closest(`#${HUD_ID}`)) continue;
      const text = (item.innerText || item.textContent || "").trim();
      const aria = (item.getAttribute("aria-label") || "").trim();
      if (/^unfriend\b/i.test(text) || /^unfriend\b/i.test(aria) || /\bunfriend\b/i.test(text)) {
        return item;
      }
    }

    const dialogs = Array.from(document.querySelectorAll('[role="dialog"]')).filter(isVisible);
    for (const dialog of dialogs) {
      const buttons = Array.from(
        dialog.querySelectorAll('[role="button"], button, a[role="link"]')
      ).filter(isVisible);
      for (const btn of buttons) {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        if (/^unfriend\b/i.test(text) || /^unfriend\b/i.test(aria)) {
          return btn;
        }
      }
    }

    return null;
  }

  function findConfirmButton() {
    const dialogs = Array.from(
      document.querySelectorAll('[role="dialog"], [role="alertdialog"]')
    ).filter(isVisible);

    for (const dialog of dialogs) {
      const dialogText = (dialog.innerText || dialog.textContent || "").toLowerCase();
      if (
        !dialogText.includes("unfriend") &&
        !dialogText.includes("remove") &&
        !dialogText.includes("confirm")
      ) {
        continue;
      }

      const buttons = Array.from(dialog.querySelectorAll('[role="button"], button')).filter(
        isVisible
      );

      const confirmBtn = buttons.find((btn) => {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        return /^(confirm|yes)$/i.test(text) || /^(confirm|yes)$/i.test(aria);
      });
      if (confirmBtn) return confirmBtn;

      const unfriendBtn = buttons.find((btn) => {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        return /^(unfriend|remove)$/i.test(text) || /^(unfriend|remove)$/i.test(aria);
      });
      if (unfriendBtn) return unfriendBtn;
    }

    return null;
  }

  async function waitForRemovalVerification(card, actionBtn) {
    const verified = await waitForCondition(() => {
      if (detectRateLimitDialog()) {
        return "RATE_LIMIT";
      }

      const openConfirm = findConfirmButton();
      if (openConfirm) return false;

      if (!card.isConnected || !actionBtn.isConnected) {
        return "REMOVED";
      }

      if (isCardAlreadyUnfriendedInDom(card)) {
        return "REMOVED";
      }

      return false;
    }, 5000);

    if (verified === "RATE_LIMIT") {
      const err = new Error("Facebook temporary action limit detected. Stopping for safety.");
      err.isRateLimit = true;
      throw err;
    }

    return verified === "REMOVED";
  }

  async function recordRemovedFriend(candidate) {
    candidate.card.dataset.fbRemoverStatus = "removed";

    if (!removedKeys.has(candidate.key)) {
      removedKeys.add(candidate.key);
      state.removedFriends.push({
        key: candidate.key,
        name: candidate.name,
        mutuals: candidate.mutualCount,
        time: timestamp(),
        date: dateStamp()
      });
      await saveRemovedHistory();
    }
  }

  async function unfriendOne(rawCandidate) {
    const entry = rehydrateCandidate(rawCandidate);
    if (!entry) {
      throw new Error(`Friend card for ${rawCandidate.name} is no longer on page.`);
    }

    const { card, actionBtn, name } = entry;

    if (isCardAlreadyUnfriendedInDom(card)) {
      await recordRemovedFriend(entry);
      return "ALREADY_REMOVED";
    }

    if (hasOpenOverlay()) {
      dismissOverlays();
      await interruptibleSleep(180);
    }

    setCardBorder(card, "#f59e0b");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    await interruptibleSleep(randomBetween(550, 950));
    if (state.shouldStop) return "STOPPED";

    triggerHumanClick(actionBtn);

    const menuResult = await waitForCondition(() => {
      if (detectRateLimitDialog()) return "RATE_LIMIT";
      const item = findUnfriendMenuItem();
      return item || false;
    }, 5000);

    if (state.shouldStop) {
      dismissOverlays();
      return "STOPPED";
    }
    if (menuResult === "RATE_LIMIT") {
      dismissOverlays();
      const err = new Error("Facebook rate limit dialog detected.");
      err.isRateLimit = true;
      throw err;
    }
    if (!menuResult) {
      dismissOverlays();
      if (isCardAlreadyUnfriendedInDom(card)) {
        await recordRemovedFriend(entry);
        return "ALREADY_REMOVED";
      }
      throw new Error(`"Unfriend" menu option did not appear for ${name}.`);
    }

    await interruptibleSleep(randomBetween(600, 1100));
    if (state.shouldStop) {
      dismissOverlays();
      return "STOPPED";
    }

    triggerHumanClick(menuResult);

    const confirmResult = await waitForCondition(() => {
      if (detectRateLimitDialog()) return "RATE_LIMIT";
      const btn = findConfirmButton();
      if (btn) return btn;
      if (!card.isConnected || isCardAlreadyUnfriendedInDom(card)) {
        return "ALREADY_DISMISSED";
      }
      return false;
    }, 5500);

    if (state.shouldStop) {
      dismissOverlays();
      return "STOPPED";
    }
    if (confirmResult === "RATE_LIMIT") {
      dismissOverlays();
      const err = new Error("Facebook rate limit dialog detected.");
      err.isRateLimit = true;
      throw err;
    }
    if (!confirmResult) {
      dismissOverlays();
      throw new Error(`Confirmation dialog did not appear for ${name}.`);
    }

    if (confirmResult !== "ALREADY_DISMISSED") {
      await interruptibleSleep(randomBetween(700, 1300));
      if (state.shouldStop) {
        dismissOverlays();
        return "STOPPED";
      }
      triggerHumanClick(confirmResult);
    }

    const verified = await waitForRemovalVerification(card, actionBtn);
    if (!verified) {
      const stillConfirming = findConfirmButton();
      if (stillConfirming) {
        dismissOverlays();
        throw new Error(`Confirmation dialog did not close for ${name}.`);
      }
    }

    await recordRemovedFriend(entry);

    if (card.isConnected) {
      setCardBorder(card, "#16a34a");
    }

    return "REMOVED";
  }

  function runScan(highlightMatches, incomingSettings = state.settings, quietLog = false) {
    clearHighlights();
    state.settings = normalizeSettings(incomingSettings);
    const { mutualMode, lessThan, skipAlreadyRemoved, skipFailedOnRetry } = state.settings;

    const allFriends = scanLoadedFriends();
    let skippedExcludedCount = 0;
    let skippedHistoryCount = 0;
    let skippedFailedCount = 0;

    const candidates = allFriends.filter((f) => {
      if (!matchesMutualFilter(f.mutualCount, mutualMode, lessThan)) {
        return false;
      }
      if (isExcludedFriend(f)) {
        skippedExcludedCount += 1;
        return false;
      }
      if (skipAlreadyRemoved && removedKeys.has(f.key)) {
        skippedHistoryCount += 1;
        return false;
      }
      if (skipFailedOnRetry && sessionFailedKeys.has(f.key)) {
        skippedFailedCount += 1;
        return false;
      }
      if (runUnselectedKeys.has(f.key)) {
        return false;
      }
      return true;
    });

    state.scanned = allFriends.length;
    state.matchedFriends = candidates.map(({ key, name, mutualCount }) => ({
      key,
      name,
      mutualCount
    }));
    state.matchedCount = candidates.length;

    const ruleText = formatRuleLabel(mutualMode, lessThan);
    const skippedNotes = [];
    if (skippedExcludedCount > 0) skippedNotes.push(`${skippedExcludedCount} excluded skipped`);
    if (skippedHistoryCount > 0) skippedNotes.push(`${skippedHistoryCount} already removed skipped`);
    if (skippedFailedCount > 0) skippedNotes.push(`${skippedFailedCount} failed earlier skipped`);
    const skipSummary = skippedNotes.length > 0 ? ` (${skippedNotes.join(", ")})` : "";

    if (!quietLog) {
      appendLogSilent(
        `Scan: ${allFriends.length} loaded, ${candidates.length} selected (${ruleText})${skipSummary}.`
      );
    }

    if (allFriends.length === 0) {
      appendLogSilent(
        "No friend cards detected. Open facebook.com/<your-name>/friends and make sure cards are visible.",
        "warn"
      );
      updateHud();
      broadcastState();
      return candidates;
    }

    for (const c of candidates) {
      if (highlightMatches) {
        setCardBorder(c.card, "#ef4444");
      }
      if (!quietLog) {
        const countText = `${c.mutualCount} mutual${c.mutualCount === 1 ? "" : "s"}`;
        const reason = mutualMode === "less_than" ? `< ${lessThan}` : "= 0";
        appendLogSilent(
          `✓ Selected: ${c.name} (${countText}, ${reason})`,
          highlightMatches ? "warn" : "info"
        );
      }
    }

    if (candidates.length === 0 && !quietLog) {
      appendLogSilent(
        `No new matching friends (${ruleText})${skipSummary}. Scroll down to load more.`,
        "warn"
      );
    }

    updateHud();
    broadcastState();
    return candidates;
  }

  async function scrollDownBatch(steps = 3) {
    for (let i = 0; i < steps; i++) {
      if (state.shouldStop) return false;
      window.scrollBy({ top: Math.round(window.innerHeight * 0.9), behavior: "smooth" });
      await interruptibleSleep(randomBetween(1300, 1900));
    }
    return !state.shouldStop;
  }

  async function autoScrollFriends(incomingSettings) {
    if (state.isRunning || state.isScrolling) return;
    await ensureStorageLoaded();
    if (incomingSettings) {
      state.settings = normalizeSettings(incomingSettings);
    }
    const s = state.settings;

    state.isScrolling = true;
    state.shouldStop = false;
    ensureHud();

    try {
      if (s.scrollMode === "fixed_steps") {
        state.phase = `Scrolling 0/${s.scrollSteps}`;
        updateHud();
        pushLog(`Scrolling down ${s.scrollSteps} time(s) to load more friends...`);

        for (let step = 1; step <= s.scrollSteps; step++) {
          if (state.shouldStop) break;
          window.scrollBy({ top: Math.round(window.innerHeight * 0.95), behavior: "smooth" });
          await interruptibleSleep(randomBetween(1200, 1750));
          if (state.shouldStop) break;
          state.phase = `Scrolling ${step}/${s.scrollSteps}`;
          runScan(s.dryRun, s, true);
        }

        if (state.shouldStop) {
          pushLog("Scroll stopped by user.", "warn");
        }
        runScan(s.dryRun, s, false);
        return;
      }

      const target = s.scrollTargetMatches;
      const MAX_SAFE_SCROLLS = 80;
      let candidates = runScan(s.dryRun, s, true);

      if (candidates.length >= target) {
        pushLog(
          `Already found ${candidates.length} matching friend(s) (target: ${target}).`,
          "success"
        );
        runScan(s.dryRun, s, false);
        return;
      }

      state.phase = `Scrolling (${candidates.length}/${target})`;
      updateHud();
      pushLog(`Scrolling to find up to ${target} matching friend(s)...`);

      let lastLoadedCount = state.scanned;
      let stallCount = 0;

      for (let step = 1; step <= MAX_SAFE_SCROLLS; step++) {
        if (state.shouldStop) break;

        window.scrollBy({ top: Math.round(window.innerHeight * 0.95), behavior: "smooth" });
        await interruptibleSleep(randomBetween(1150, 1700));
        if (state.shouldStop) break;

        candidates = runScan(s.dryRun, s, true);
        state.phase = `Scrolling (${candidates.length}/${target})`;
        updateHud();
        broadcastState();

        if (candidates.length >= target) {
          runScan(s.dryRun, s, false);
          pushLog(
            `Scroll complete: found ${candidates.length} matching friend(s) (target: ${target}).`,
            "success"
          );
          return;
        }

        if (state.scanned <= lastLoadedCount) {
          stallCount += 1;
          if (stallCount === 2) {
            await interruptibleSleep(1500);
            if (state.shouldStop) break;
            candidates = runScan(s.dryRun, s, true);
          }
          if (state.scanned > lastLoadedCount) {
            stallCount = 0;
            lastLoadedCount = state.scanned;
            continue;
          }
          if (stallCount >= 4) {
            runScan(s.dryRun, s, false);
            pushLog(
              `Reached end of friends list (${candidates.length} match(es) found).`,
              "warn"
            );
            return;
          }
        } else {
          stallCount = 0;
          lastLoadedCount = state.scanned;
        }

        if (step === MAX_SAFE_SCROLLS) {
          runScan(s.dryRun, s, false);
          pushLog(
            `Paused after ${MAX_SAFE_SCROLLS} scrolls (${candidates.length}/${target} matches). Click Load More again to keep searching.`,
            "warn"
          );
          return;
        }
      }

      if (state.shouldStop) {
        pushLog("Scroll stopped by user.", "warn");
        runScan(s.dryRun, s, false);
      }
    } finally {
      state.isScrolling = false;
      state.shouldStop = false;
      state.phase = "Idle";
      updateHud();
      broadcastState();
    }
  }

  async function runAutomation(incomingSettings, selectedKeys = null, unselectedKeys = null) {
    if (state.isRunning || state.isScrolling) return;
    await ensureStorageLoaded(true);

    state.settings = normalizeSettings(incomingSettings);
    const s = state.settings;

    runUnselectedKeys.clear();
    if (!s.dryRun && Array.isArray(unselectedKeys)) {
      for (const k of unselectedKeys) {
        if (k) runUnselectedKeys.add(k);
      }
    }

    ensureHud();
    state.isRunning = true;
    state.shouldStop = false;
    state.sessionRemoved = 0;
    state.removed = 0;
    state.phase = s.dryRun ? "Dry Run" : "Scanning";
    updateHud();
    broadcastState();

    try {
      if (s.dryRun) {
        pushLog(
          "Dry Run is ON — highlighting selected friends only. Turn OFF Dry Run to remove friends.",
          "warn"
        );
        const found = runScan(false, s);
        const hasExplicitChoice =
          (Array.isArray(selectedKeys) && selectedKeys.length > 0) ||
          (Array.isArray(unselectedKeys) && unselectedKeys.length > 0);
        const selectedSet = hasExplicitChoice ? new Set(selectedKeys || []) : null;
        for (const c of found) {
          if (!selectedSet || selectedSet.has(c.key)) {
            setCardBorder(c.card, "#ef4444");
          }
        }
        return;
      }

      clearHighlights();

      const ruleText = formatRuleLabel(s.mutualMode, s.lessThan);
      pushLog(
        `Starting live removal (rule: ${ruleText}, max ${s.maxRemovals}, pause ${s.pauseSeconds}–${s.pauseSeconds + s.jitterSeconds}s, skip removed: ${s.skipAlreadyRemoved ? "on" : "off"}).`
      );

      let consecutiveFailures = 0;
      let rateLimited = false;
      let emptyScrollRounds = 0;
      let prevLoadedCount = -1;

      while (!state.shouldStop && state.sessionRemoved < s.maxRemovals) {
        const candidates = runScan(false, s, emptyScrollRounds > 0);

        if (candidates.length === 0) {
          if (!s.autoScrollOnEmpty) {
            pushLog("No remaining matching friends visible on page.", "warn");
            break;
          }

          if (prevLoadedCount !== -1 && state.scanned <= prevLoadedCount) {
            emptyScrollRounds += 1;
          } else {
            emptyScrollRounds = 0;
          }

          if (emptyScrollRounds >= 2) {
            pushLog("No new friends loaded after scrolling. Reached end of list.", "warn");
            break;
          }

          prevLoadedCount = state.scanned;
          state.phase = "Scrolling for more";
          updateHud();
          pushLog("Auto-scrolling down to check for more matching friends...");
          await scrollDownBatch(3);
          continue;
        }

        emptyScrollRounds = 0;
        prevLoadedCount = state.scanned;

        const remainingQuota = s.maxRemovals - state.sessionRemoved;
        const batch = candidates.slice(0, remainingQuota);

        for (let i = 0; i < batch.length; i++) {
          if (state.shouldStop || state.sessionRemoved >= s.maxRemovals) {
            break;
          }

          const candidate = batch[i];
          const countText = `${candidate.mutualCount} mutual${candidate.mutualCount === 1 ? "" : "s"}`;
          const ruleNote = s.mutualMode === "less_than" ? `< ${s.lessThan}` : "= 0";

          state.phase = `Removing ${state.sessionRemoved + 1}/${s.maxRemovals}`;
          updateHud();
          pushLog(
            `Processing (${state.sessionRemoved + 1}/${s.maxRemovals}): ${candidate.name} (${countText}, ${ruleNote})...`
          );

          try {
            const outcome = await unfriendOne(candidate);
            if (outcome === "STOPPED" || state.shouldStop) {
              pushLog("Stopped by user.", "warn");
              break;
            }
            if (outcome === "ALREADY_REMOVED") {
              pushLog(`Already removed earlier — skipped ${candidate.name}.`, "warn");
              continue;
            }

            consecutiveFailures = 0;
            state.sessionRemoved += 1;
            state.removed = state.sessionRemoved;
            state.matchedFriends = state.matchedFriends.filter((f) => f.key !== candidate.key);
            state.matchedCount = state.matchedFriends.length;
            pushLog(
              `✓ Removed: ${candidate.name} (${countText}) — ${state.sessionRemoved}/${s.maxRemovals}`,
              "success"
            );
          } catch (err) {
            sessionFailedKeys.add(candidate.key);
            if (candidate.card?.isConnected) {
              setCardBorder(candidate.card, "#ef4444");
            }
            pushLog(`Failed for ${candidate.name}: ${err.message}`, "error");

            if (err.isRateLimit) {
              rateLimited = true;
              break;
            }

            consecutiveFailures += 1;
            if (consecutiveFailures >= s.maxConsecutiveErrors) {
              pushLog(
                `${s.maxConsecutiveErrors} consecutive failures detected. Halting automatically for safety.`,
                "error"
              );
              break;
            }
          }

          const needsMore = state.sessionRemoved < s.maxRemovals && !state.shouldStop && !rateLimited && consecutiveFailures < s.maxConsecutiveErrors;
          const hasNextInBatch = i < batch.length - 1;

          if (needsMore && (hasNextInBatch || s.autoScrollOnEmpty)) {
            const isBatchCooldown =
              s.cooldownEvery > 0 &&
              state.sessionRemoved > 0 &&
              state.sessionRemoved % s.cooldownEvery === 0;
            const jitterMs = randomBetween(0, s.jitterSeconds * 1000);
            const basePauseMs = s.pauseSeconds * 1000 + jitterMs;
            const delayMs = isBatchCooldown
              ? Math.max(basePauseMs, randomBetween(25000, 35000))
              : basePauseMs;
            const totalSec = Math.round(delayMs / 1000);

            pushLog(
              isBatchCooldown
                ? `Safety cooldown: pausing ${totalSec}s after ${state.sessionRemoved} removals...`
                : `Pausing ${totalSec}s before next unfriend...`
            );

            await countdownSleep(delayMs, "Waiting");
          }
        }

        if (rateLimited || consecutiveFailures >= s.maxConsecutiveErrors || state.shouldStop) {
          break;
        }

        if (state.sessionRemoved >= s.maxRemovals) {
          pushLog(`Max removals limit (${s.maxRemovals}) reached. Halting safely.`, "warn");
          break;
        }
      }

      if (
        !state.shouldStop &&
        !rateLimited &&
        consecutiveFailures < s.maxConsecutiveErrors &&
        state.sessionRemoved < s.maxRemovals
      ) {
        pushLog(`Finished. Removed ${state.sessionRemoved} friend(s) this session.`, "success");
      }
    } finally {
      state.isRunning = false;
      state.shouldStop = false;
      state.phase = "Idle";
      updateHud();
      broadcastState();
    }
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    (async () => {
      await ensureStorageLoaded();

      switch (message?.type) {
        case "GET_STATUS": {
          if (!state.isRunning && !state.isScrolling && message.settings) {
            state.settings = normalizeSettings(message.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "UPDATE_SETTINGS": {
          if (!state.isRunning && !state.isScrolling && message.settings) {
            state.settings = normalizeSettings(message.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "SCAN": {
          if (!state.isRunning && !state.isScrolling) {
            runUnselectedKeys.clear();
            await ensureStorageLoaded(true);
            runScan(Boolean(message.settings?.dryRun ?? state.settings.dryRun), message.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "SCROLL_MORE": {
          if (!state.isRunning && !state.isScrolling) {
            runUnselectedKeys.clear();
            await ensureStorageLoaded(true);
            autoScrollFriends(message.settings || state.settings);
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "START": {
          if (!state.isRunning && !state.isScrolling) {
            runAutomation(
              message.settings || state.settings,
              message.selectedKeys || null,
              message.unselectedKeys || null
            );
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "EXCLUDE_FRIEND": {
          const friend = message.friend;
          if (friend && (friend.key || friend.name)) {
            const normName = (friend.name || "").trim().toLowerCase();
            const exists = state.excludedFriends.some(
              (ex) =>
                (ex.key && friend.key && ex.key === friend.key) ||
                (normName && ex.name.trim().toLowerCase() === normName)
            );
            if (!exists) {
              state.excludedFriends.push({
                key: friend.key || null,
                name: friend.name || "Unknown Friend",
                mutuals: friend.mutualCount,
                addedAt: dateStamp()
              });
              await saveExcludedFriends();
            } else {
              rebuildExcludedSets();
            }

            state.matchedFriends = state.matchedFriends.filter((f) => !isExcludedFriend(f));
            state.matchedCount = state.matchedFriends.length;

            if (friend.key) {
              const all = scanLoadedFriends();
              const target = all.find((x) => x.key === friend.key);
              if (target?.card?.dataset?.fbRemoverHighlighted === "true") {
                target.card.style.border = target.card.dataset.fbRemoverPrevBorder || "";
                target.card.style.borderRadius = target.card.dataset.fbRemoverPrevRadius || "";
                delete target.card.dataset.fbRemoverHighlighted;
              }
            }
            pushLog(`Protected (Excluded): ${friend.name || friend.key}`, "warn");
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "SYNC_EXCLUDED": {
          if (Array.isArray(message.excludedFriends)) {
            state.excludedFriends = message.excludedFriends;
            await saveExcludedFriends();
            state.matchedFriends = state.matchedFriends.filter((f) => !isExcludedFriend(f));
            state.matchedCount = state.matchedFriends.length;
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "STOP": {
          if (state.isRunning || state.isScrolling) {
            state.shouldStop = true;
            if (sleepResolver) sleepResolver();
            pushLog("Stop requested...", "warn");
          }
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "CLEAR_LOGS": {
          state.logs = [];
          runUnselectedKeys.clear();
          sessionFailedKeys.clear();
          sendResponse({ state: getSnapshot() });
          break;
        }

        case "CLEAR_HISTORY": {
          state.removedFriends = [];
          removedKeys = new Set();
          sessionFailedKeys.clear();
          const marked = document.querySelectorAll('[data-fb-remover-status="removed"]');
          for (const el of marked) {
            delete el.dataset.fbRemoverStatus;
          }
          await saveRemovedHistory();
          sendResponse({ state: getSnapshot() });
          break;
        }

        default:
          sendResponse({ state: getSnapshot() });
      }
    })();

    return true;
  });
})();

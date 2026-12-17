(() => {
  if (window.__fbFriendRemoverLoaded) {
    return;
  }
  window.__fbFriendRemoverLoaded = true;

  const MAX_LOGS = 500;
  const MUTUAL_REGEX = /mutual friends?/i;
  const HUD_ID = "facebook-friend-remover-hud";

  const state = {
    isRunning: false,
    shouldStop: false,
    isScrolling: false,
    dryRun: true,
    mutualMode: "zero",
    lessThan: 5,
    pauseSeconds: 10,
    phase: "Idle",
    scanned: 0,
    matchedCount: 0,
    removed: 0,
    removedFriends: [],
    logs: []
  };

  let sleepResolver = null;

  function timestamp() {
    return new Date().toTimeString().slice(0, 8);
  }

  function pushLog(message, level = "info") {
    state.logs.push({
      text: `[${timestamp()}] ${message}`,
      level
    });
    if (state.logs.length > MAX_LOGS) {
      state.logs.shift();
    }
    updateHud();
    broadcastState();
  }

  function getSnapshot() {
    return {
      ...state,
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

    if (!state.isRunning && !state.isScrolling && state.removed === 0) {
      hud.style.display = "none";
      return;
    }

    hud.style.display = "flex";
    if (textEl) {
      textEl.textContent = `${state.phase} · Removed: ${state.removed}`;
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

      if (/^\/[^/]+\/(friends|mutual_friends|about|photos|videos|reels|following|followers)(\/|$)/i.test(path)) {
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
      /mutual|add friend|message|follow|see all|edit|privacy|find friends|friend requests|search/i.test(aria) ||
      /mutual|add friend|message|follow|see all/i.test(text)
    ) {
      return false;
    }

    if (text === "friends" || aria === "friends") return true;
    if (/^(more|more options|actions|manage|friend options|options)\b/i.test(aria)) return true;
    if (hasMenuPopup && (text === "" || text === "..." || text === "⋯" || /more|friend|action|option/i.test(aria))) {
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
      return b.getAttribute("aria-haspopup") === "menu" || /more|actions|options|manage/i.test(aria);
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

  function normalizeFilter(mutualMode, lessThan) {
    const mode = mutualMode === "less_than" ? "less_than" : "zero";
    const parsedLess = parseInt(lessThan, 10);
    const limit = Number.isFinite(parsedLess) && parsedLess >= 1 ? Math.min(5000, parsedLess) : 5;
    return { mode, limit };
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
    const friends = [];

    for (const btn of actionButtons) {
      const card = findCardContainer(btn);
      if (!card || seenCards.has(card)) continue;
      seenCards.add(card);

      const cardText = (card.innerText || card.textContent || "").trim();
      const mutualCount = extractMutualFriendCount(cardText);
      const preferredBtn = pickPreferredActionButton(card, btn);
      const name = extractFriendName(card, preferredBtn);

      friends.push({
        card,
        actionBtn: preferredBtn,
        name,
        mutualCount
      });
    }

    return friends;
  }

  function waitForCondition(checkFn, timeoutMs = 4500) {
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
      if (state.shouldStop) {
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

  function randomBetween(minMs, maxMs) {
    return Math.floor(minMs + Math.random() * (maxMs - minMs));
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
      const buttons = Array.from(dialog.querySelectorAll('[role="button"], button, a[role="link"]')).filter(isVisible);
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
    const dialogs = Array.from(document.querySelectorAll('[role="dialog"], [role="alertdialog"]')).filter(isVisible);

    for (const dialog of dialogs) {
      const dialogText = (dialog.innerText || dialog.textContent || "").toLowerCase();
      if (!dialogText.includes("unfriend") && !dialogText.includes("remove") && !dialogText.includes("confirm")) {
        continue;
      }

      const buttons = Array.from(dialog.querySelectorAll('[role="button"], button')).filter(isVisible);

      const confirmBtn = buttons.find((btn) => {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        return /^confirm$/i.test(text) || /^confirm$/i.test(aria);
      });
      if (confirmBtn) return confirmBtn;

      const unfriendBtn = buttons.find((btn) => {
        const text = (btn.innerText || btn.textContent || "").trim();
        const aria = (btn.getAttribute("aria-label") || "").trim();
        return /^unfriend$/i.test(text) || /^unfriend$/i.test(aria);
      });
      if (unfriendBtn) return unfriendBtn;
    }

    return null;
  }

  async function waitForRemovalVerification(card, actionBtn) {
    const verified = await waitForCondition(() => {
      const openConfirm = findConfirmButton();
      if (openConfirm) return false;

      if (!card.isConnected || !actionBtn.isConnected) {
        return true;
      }

      const cardText = (card.innerText || card.textContent || "").toLowerCase();
      if (cardText.includes("add friend") || cardText.includes("friend removed")) {
        return true;
      }

      return false;
    }, 4000);

    return Boolean(verified);
  }

  async function unfriendOne(entry) {
    const { card, actionBtn, name } = entry;

    if (!card.isConnected || !actionBtn.isConnected) {
      throw new Error("Friend card is no longer attached to the page.");
    }

    setCardBorder(card, "#f59e0b");
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    await interruptibleSleep(randomBetween(600, 1000));
    if (state.shouldStop) return false;

    triggerHumanClick(actionBtn);

    const unfriendItem = await waitForCondition(findUnfriendMenuItem, 4500);
    if (state.shouldStop) {
      dismissOverlays();
      return false;
    }
    if (!unfriendItem) {
      dismissOverlays();
      throw new Error(`"Unfriend" menu option did not appear for ${name}.`);
    }

    await interruptibleSleep(randomBetween(650, 1200));
    if (state.shouldStop) {
      dismissOverlays();
      return false;
    }

    triggerHumanClick(unfriendItem);

    const confirmBtn = await waitForCondition(findConfirmButton, 5000);
    if (state.shouldStop) {
      dismissOverlays();
      return false;
    }
    if (!confirmBtn) {
      dismissOverlays();
      throw new Error(`Confirmation dialog did not appear for ${name}.`);
    }

    await interruptibleSleep(randomBetween(750, 1400));
    if (state.shouldStop) {
      dismissOverlays();
      return false;
    }

    triggerHumanClick(confirmBtn);

    const verified = await waitForRemovalVerification(card, actionBtn);
    if (!verified) {
      const stillConfirming = findConfirmButton();
      if (stillConfirming) {
        dismissOverlays();
        throw new Error(`Confirmation dialog did not close for ${name}.`);
      }
    }

    if (card.isConnected) {
      setCardBorder(card, "#16a34a");
    }

    return true;
  }

  function runScan(highlightMatches, mutualMode = state.mutualMode, lessThan = state.lessThan) {
    clearHighlights();
    const { mode, limit } = normalizeFilter(mutualMode, lessThan);
    state.mutualMode = mode;
    state.lessThan = limit;

    const friends = scanLoadedFriends();
    const candidates = friends.filter((f) => matchesMutualFilter(f.mutualCount, mode, limit));

    state.scanned = friends.length;
    state.matchedCount = candidates.length;

    const ruleText = formatRuleLabel(mode, limit);
    pushLog(`Scan complete: ${friends.length} loaded, ${candidates.length} matched (${ruleText}).`);

    if (friends.length === 0) {
      pushLog(
        "No friend cards detected. Open facebook.com/<your-name>/friends and make sure friend cards are visible.",
        "warn"
      );
      return candidates;
    }

    for (const f of friends) {
      const isMatch = matchesMutualFilter(f.mutualCount, mode, limit);
      const countText = `${f.mutualCount} mutual${f.mutualCount === 1 ? "" : "s"}`;

      if (isMatch) {
        if (highlightMatches) {
          setCardBorder(f.card, "#ef4444");
        }
        const reason = mode === "less_than" ? `< ${limit}` : "= 0";
        pushLog(`✓ Selected: ${f.name} (${countText}, ${reason})`, highlightMatches ? "warn" : "info");
      } else {
        const skipReason = mode === "less_than" ? `>= ${limit}` : "> 0";
        pushLog(`Skip: ${f.name} (${countText}, ${skipReason})`, "muted");
      }
    }

    if (candidates.length === 0) {
      pushLog(`No loaded friends matched (${ruleText}). Scroll down to load more.`, "warn");
    }

    return candidates;
  }

  async function autoScrollFriends(steps = 4) {
    if (state.isRunning || state.isScrolling) return;
    state.isScrolling = true;
    state.shouldStop = false;
    ensureHud();
    state.phase = "Scrolling to load friends";
    updateHud();
    pushLog(`Scrolling down ${steps} times to load more friends...`);

    try {
      for (let i = 0; i < steps; i++) {
        if (state.shouldStop) {
          pushLog("Scroll stopped.", "warn");
          break;
        }
        window.scrollBy({ top: Math.round(window.innerHeight * 0.9), behavior: "smooth" });
        await interruptibleSleep(randomBetween(1400, 2100));
      }
      if (!state.shouldStop) {
        runScan(state.dryRun, state.mutualMode, state.lessThan);
      }
    } finally {
      state.isScrolling = false;
      state.shouldStop = false;
      state.phase = "Idle";
      updateHud();
      broadcastState();
    }
  }

  async function runAutomation(dryRun, mutualMode, lessThan, pauseSeconds, maxRemovals) {
    if (state.isRunning || state.isScrolling) return;

    const { mode, limit } = normalizeFilter(mutualMode, lessThan);

    ensureHud();
    state.isRunning = true;
    state.shouldStop = false;
    state.dryRun = dryRun;
    state.mutualMode = mode;
    state.lessThan = limit;
    state.pauseSeconds = Math.min(120, Math.max(3, Number(pauseSeconds) || 10));
    state.phase = dryRun ? "Dry Run" : "Scanning";
    updateHud();
    broadcastState();

    try {
      if (dryRun) {
        pushLog(
          "Dry Run is ON — highlighting matching friends only. Turn OFF Dry Run to remove friends.",
          "warn"
        );
        runScan(true, mode, limit);
        return;
      }

      clearHighlights();
      const candidates = runScan(false, mode, limit);

      if (candidates.length === 0) {
        pushLog("No matching friends found to remove.", "warn");
        return;
      }

      const targetList = candidates.slice(0, maxRemovals);
      const ruleText = formatRuleLabel(mode, limit);
      pushLog(
        `Starting live removal (${targetList.length} selected, rule: ${ruleText}, max ${maxRemovals}, ~${state.pauseSeconds}s pause).`,
        "info"
      );

      let consecutiveFailures = 0;
      let sessionRemoved = 0;

      for (let i = 0; i < targetList.length; i++) {
        if (state.shouldStop) {
          pushLog("Stopped by user.", "warn");
          break;
        }

        if (sessionRemoved >= maxRemovals) {
          pushLog(`Max removals limit (${maxRemovals}) reached. Halting.`, "warn");
          break;
        }

        const candidate = targetList[i];
        const countText = `${candidate.mutualCount} mutual${candidate.mutualCount === 1 ? "" : "s"}`;
        const ruleNote = mode === "less_than" ? `< ${limit}` : "= 0";

        state.phase = `Removing ${candidate.name} (${i + 1}/${targetList.length})`;
        updateHud();
        pushLog(`Processing (${i + 1}/${targetList.length}): ${candidate.name} (${countText}, ${ruleNote})...`);

        try {
          const ok = await unfriendOne(candidate);
          if (state.shouldStop) {
            pushLog("Stopped by user.", "warn");
            break;
          }
          if (ok) {
            consecutiveFailures = 0;
            sessionRemoved += 1;
            state.removed += 1;
            state.removedFriends.push({
              name: candidate.name,
              time: timestamp()
            });
            pushLog(
              `✓ Removed: ${candidate.name} (${countText}) — ${sessionRemoved}/${maxRemovals}`,
              "success"
            );
          }
        } catch (err) {
          consecutiveFailures += 1;
          setCardBorder(candidate.card, "#ef4444");
          pushLog(`Failed for ${candidate.name}: ${err.message}`, "error");

          if (consecutiveFailures >= 2) {
            pushLog("2 consecutive failures detected. Halting automatically for safety.", "error");
            break;
          }
        }

        const hasMore =
          i < targetList.length - 1 && sessionRemoved < maxRemovals && !state.shouldStop;

        if (hasMore) {
          const isBatchCooldown = sessionRemoved > 0 && sessionRemoved % 10 === 0;
          const jitterMs = randomBetween(0, 2000);
          const basePauseMs = state.pauseSeconds * 1000 + jitterMs;
          const delayMs = isBatchCooldown
            ? Math.max(basePauseMs, randomBetween(24000, 36000))
            : basePauseMs;
          const totalSec = Math.round(delayMs / 1000);

          pushLog(
            isBatchCooldown
              ? `Safety cooldown: pausing ${totalSec}s after ${sessionRemoved} removals...`
              : `Pausing ${totalSec}s before next unfriend...`
          );

          for (let remaining = totalSec; remaining > 0; remaining--) {
            if (state.shouldStop) break;
            state.phase = `Waiting ${remaining}s`;
            updateHud();
            await interruptibleSleep(1000);
          }
        }
      }

      if (!state.shouldStop && sessionRemoved < maxRemovals && consecutiveFailures < 2) {
        pushLog(`Finished. Total removed this session: ${sessionRemoved}.`, "success");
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
    switch (message?.type) {
      case "GET_STATUS": {
        if (!state.isRunning && !state.isScrolling) {
          if (typeof message.dryRun === "boolean") state.dryRun = message.dryRun;
          if (message.mutualMode !== undefined || message.lessThan !== undefined) {
            const { mode, limit } = normalizeFilter(message.mutualMode, message.lessThan);
            state.mutualMode = mode;
            state.lessThan = limit;
          }
        }
        sendResponse({ state: getSnapshot() });
        break;
      }

      case "SCAN": {
        if (!state.isRunning && !state.isScrolling) {
          state.dryRun = Boolean(message.dryRun);
          runScan(state.dryRun, message.mutualMode, message.lessThan);
        }
        sendResponse({ state: getSnapshot() });
        break;
      }

      case "SCROLL_MORE": {
        if (!state.isRunning && !state.isScrolling) {
          state.dryRun = Boolean(message.dryRun);
          const { mode, limit } = normalizeFilter(message.mutualMode, message.lessThan);
          state.mutualMode = mode;
          state.lessThan = limit;
          autoScrollFriends(4);
        }
        sendResponse({ state: getSnapshot() });
        break;
      }

      case "START": {
        if (!state.isRunning && !state.isScrolling) {
          const pauseSeconds = Math.min(120, Math.max(3, Number(message.pauseSeconds) || 10));
          const maxRemovals = Math.max(1, Number(message.maxRemovals) || 50);
          runAutomation(
            Boolean(message.dryRun),
            message.mutualMode,
            message.lessThan,
            pauseSeconds,
            maxRemovals
          );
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
        state.removedFriends = [];
        state.removed = 0;
        sendResponse({ state: getSnapshot() });
        break;
      }

      default:
        sendResponse({ state: getSnapshot() });
    }
    return true;
  });
})();

# Facebook Friend Remover

A lightweight **Manifest V3** Chrome Extension that scans your loaded Facebook Friends list, highlights friends matching your chosen mutual friend range (**0**, **1 to 1**, **0 to 1**, **0 to 2**, **0 to 10**, or custom **0 to N**), and safely removes them one by one using configurable human-like pauses and session limits.

## Features

- **Zero Fragile Selectors**: Identifies friend cards, menus, and confirmation dialogs using semantic ARIA roles (`role="button"`, `role="menuitem"`, `role="dialog"`), `aria-label`, and relative DOM traversal instead of Facebook's obfuscated CSS classes.
- **Flexible Mutual Friend Filter**: Pick presets (**0 only**, **1 to 1**, **0 to 1**, **0 to 2**, **0 to 10**) or enter any custom **Min to Max** (`0 to N`) mutual friend range.
- **Dry Run Mode (Default ON)**: Safely highlights matching friend cards in red and logs their names without clicking anything.
- **Human-Like Pacing & Rate Limiting**:
  - Configurable **Pause Between Removals (sec)** setting (defaults to `10` seconds, with a small 0–2s natural jitter).
  - Extra **24–36 second** safety cooldown every 10 removals.
  - Randomized short pauses between opening the menu, clicking **Unfriend**, and clicking **Confirm**.
  - Enforces a configurable **Max Removals per Session** cap (defaults to `50`).
  - Automatically halts if two consecutive failures occur.
- **Live Logging & Export**:
  - View the live action log and a dedicated **Removed** list tab inside the popup.
  - Export session logs and removed friend names to a `.txt` file with **Save Log**.
  - Includes an on-page status overlay with a **Stop** button so you can monitor progress or halt even if the popup closes.
- **Minimal Permissions**: Requests only `activeTab` and `scripting`, scoped to `https://*.facebook.com/*`. Runs 100% locally in your browser with no external servers or tracking.

## Project Structure

```text
facebook-friend-remover/
├── icons/
│   ├── icon16.png   # Toolbar icon (16x16)
│   ├── icon48.png   # Extensions page & popup icon (48x48)
│   └── icon128.png  # Extension store / detail icon (128x128)
├── manifest.json    # Manifest V3 config (activeTab + scripting permissions)
├── popup.html       # Extension popup layout and controls
├── popup.js         # Popup controller, tab sync, and log exporter
├── content.js       # DOM scanner, Dry Run highlighter, and paced automation
└── README.md        # Documentation
```

## Installation (Load Unpacked in Chrome)

1. Download or clone this repository so you have the `facebook-friend-remover` folder on your computer.
2. Open Google Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** using the toggle in the top-right corner.
4. Click **Load unpacked** in the top-left corner and select the `facebook-friend-remover` folder.

## Usage

1. Open your Facebook Friends page (for example, `https://www.facebook.com/<your-username>/friends` or `https://www.facebook.com/friends/list`).
2. Click the **Facebook Friend Remover** icon in your Chrome toolbar.
3. Click **Load More (Scroll)** or manually scroll down the page to load friend cards into the DOM.
4. Choose your **Mutual Friends Filter** preset (`0 only`, `1 to 1`, `0 to 1`, `0 to 2`, `0 to 10`, or `Custom 0 to N`) or enter a custom Min–Max range, plus your **Pause Between Removals (sec)**.
5. Click **Scan Loaded Friends** with **Dry Run** enabled to highlight matching friends in red and verify the detected list.
6. When ready to remove them, toggle **Dry Run** **OFF**, verify **Max Removals per Session**, and click **Start Unfriending**.
7. Use the **Stop** button in either the popup or the bottom-right page overlay at any time to halt immediately.

## Disclaimer

Automated interactions on third-party websites carry inherent risk of temporary rate limits or UI changes. Always test with **Dry Run** first, keep session limits conservative, and use at your own discretion.

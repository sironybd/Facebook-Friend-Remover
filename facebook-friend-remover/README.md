# Facebook Friend Remover

A lightweight **Manifest V3** Chrome Extension that scans your loaded Facebook Friends list, filters friends with **0 mutual friends** or **less than N mutual friends**, and safely removes them one by one using configurable pauses, persistent history tracking, and session limits.

## Features

- **Zero Fragile Selectors**: Identifies friend cards, menus, and confirmation dialogs using semantic ARIA roles (`role="button"`, `role="menuitem"`, `role="dialog"`), `aria-label`, and relative DOM traversal instead of Facebook's obfuscated CSS classes.
- **Simple 2-Option Mutual Filter**: Choose between **0 mutual friends** or **Less than N mutuals...** (revealing an input to match any friend with fewer than `N` mutual friends).
- **Dry Run Mode (Default ON)**: Safely highlights matching friend cards in red and logs their names without clicking anything.
- **Interactive Friend Picker & Permanent Exclude List**: Review matched friends in the **Matches** tab with checkboxes, **Select All** / **Unselect All**, and one-click **Exclude**. Any friend excluded or added by name in the **Excluded** tab is saved in `chrome.storage.local` and always skipped in future scans and sessions.
- **Persistent Removed History & Idle Resume**: Saves every removed profile in `chrome.storage.local` so going Idle, pausing, stopping, or refreshing never retries friends you already unfriended.
- **Smart Load More (Scroll)**: By default, **Load More** scrolls automatically until it finds up to `50` matching friends (or reaches the end of your list). You can customize the target count or switch to a fixed number of scroll steps in **Settings**.
- **Configurable Settings Panel**: Customize **Load More Behavior**, **Pause Between Removals**, **Random Extra Delay (jitter)**, **Safety Cooldown Every N Removals**, **Max Removals per Session**, **Stop After Consecutive Errors**, **Skip Already-Removed Friends**, **Skip Failed Cards on Retry**, and **Auto-Scroll When Batch Ends**.
- **Rate-Limit & Background-Tab Protection**: Detects Facebook action-block dialogs to halt immediately and uses wall-clock timers so background tab throttling does not freeze countdowns.
- **Live Logging & Export**:
  - View the live action log and a dedicated **Removed** history tab inside the popup.
  - Export session logs and removed friend names to a `.txt` file with **Save Log**.
  - Includes an on-page status overlay with a **Stop** button so you can monitor progress or halt even if the popup closes.
- **Minimal Permissions**: Requests only `activeTab`, `scripting`, and `storage`, scoped to `https://*.facebook.com/*`. Runs 100% locally in your browser with no external servers or tracking.

## Project Structure

```text
facebook-friend-remover/
├── icons/
│   ├── icon16.png   # Toolbar icon (16x16)
│   ├── icon48.png   # Extensions page & popup icon (48x48)
│   └── icon128.png  # Extension store / detail icon (128x128)
├── manifest.json    # Manifest V3 config (activeTab, scripting, storage permissions)
├── popup.html       # Extension popup layout, live runner, and Settings panel
├── popup.js         # Popup controller, persistent settings storage, and log exporter
├── content.js       # DOM scanner, duplicate-safe history guard, and paced automation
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
4. Choose **0 mutual friends** or **Less than N mutuals...** (and enter `N`), plus your **Pause Between Removals (sec)**.
5. Click **Scan Loaded Friends** with **Dry Run** enabled to highlight matching friends in red and verify the detected list.
6. When ready to remove them, toggle **Dry Run** **OFF**, verify **Max Removals per Session**, and click **Start Unfriending**.
7. Use the **Stop** button in either the popup or the bottom-right page overlay at any time to halt immediately.

## Disclaimer

Automated interactions on third-party websites carry inherent risk of temporary rate limits or UI changes. Always test with **Dry Run** first, keep session limits conservative, and use at your own discretion.

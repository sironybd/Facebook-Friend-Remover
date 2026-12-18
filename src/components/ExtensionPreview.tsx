import { type FormEvent, useEffect, useRef, useState } from 'react';
import icon48Url from '../../facebook-friend-remover/icons/icon48.png';

interface PreviewLog {
  text: string;
  level: 'info' | 'muted' | 'warn' | 'success';
}

interface RemovedEntry {
  key: string;
  name: string;
  mutuals: number;
  time: string;
}

interface ExcludedEntry {
  key: string | null;
  name: string;
  mutuals?: number;
  addedAt: string;
}

interface SampleFriend {
  key: string;
  name: string;
  mutuals: number;
}

const INITIAL_SAMPLE_FRIENDS: SampleFriend[] = [
  { key: '/alex.rivera', name: 'Alex Rivera', mutuals: 0 },
  { key: '/samira.patel', name: 'Samira Patel', mutuals: 1 },
  { key: '/jordan.kim', name: 'Jordan Kim', mutuals: 3 },
  { key: '/chris.taylor', name: 'Chris Taylor', mutuals: 0 },
  { key: '/maya.lin', name: 'Maya Lin', mutuals: 14 },
  { key: '/devon.brooks', name: 'Devon Brooks', mutuals: 4 },
];

const EXTRA_SAMPLE_FRIENDS: SampleFriend[] = [
  { key: '/nadia.hassan', name: 'Nadia Hassan', mutuals: 0 },
  { key: '/liam.carter', name: 'Liam Carter', mutuals: 2 },
  { key: '/priya.nair', name: 'Priya Nair', mutuals: 9 },
];

function nowTime(): string {
  return new Date().toTimeString().slice(0, 8);
}

function todayStamp(): string {
  return new Date().toISOString().slice(0, 10);
}

export default function ExtensionPreview() {
  const [dryRun, setDryRun] = useState(true);
  const [mutualMode, setMutualMode] = useState<'zero' | 'less_than'>('zero');
  const [lessThan, setLessThan] = useState(5);
  const [pauseSeconds, setPauseSeconds] = useState(10);
  const [jitterSeconds, setJitterSeconds] = useState(2);
  const [cooldownEvery, setCooldownEvery] = useState(10);
  const [maxRemovals, setMaxRemovals] = useState(50);
  const [maxConsecutiveErrors, setMaxConsecutiveErrors] = useState(3);
  const [skipAlreadyRemoved, setSkipAlreadyRemoved] = useState(true);
  const [skipFailedOnRetry, setSkipFailedOnRetry] = useState(true);
  const [autoScrollOnEmpty, setAutoScrollOnEmpty] = useState(true);
  const [scrollMode, setScrollMode] = useState<'until_matches' | 'fixed_steps'>('until_matches');
  const [scrollTargetMatches, setScrollTargetMatches] = useState(50);
  const [scrollSteps, setScrollSteps] = useState(10);

  const [showingSettings, setShowingSettings] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const [samplePool, setSamplePool] = useState<SampleFriend[]>(INITIAL_SAMPLE_FRIENDS);
  const [matchedFriends, setMatchedFriends] = useState<SampleFriend[]>([]);
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());
  const [excludedFriends, setExcludedFriends] = useState<ExcludedEntry[]>([
    { key: '/maya.lin', name: 'Maya Lin', mutuals: 14, addedAt: todayStamp() },
  ]);
  const [excludeInput, setExcludeInput] = useState('');
  const [sessionRemoved, setSessionRemoved] = useState(0);
  const [removedFriends, setRemovedFriends] = useState<RemovedEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState('Idle');
  const [activeTab, setActiveTab] = useState<'matches' | 'excluded' | 'log' | 'removed'>('log');
  const [logs, setLogs] = useState<PreviewLog[]>([
    {
      text: `[${nowTime()}] Preview ready. Scan friends, choose who to remove or exclude, then Start.`,
      level: 'info',
    },
  ]);

  const stopRef = useRef(false);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logContainerRef.current && (activeTab === 'log' || activeTab === 'removed')) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, removedFriends, activeTab]);

  function flashSaved() {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1200);
  }

  function addLog(message: string, level: PreviewLog['level'] = 'info') {
    setLogs((prev) => [...prev.slice(-120), { text: `[${nowTime()}] ${message}`, level }]);
  }

  function isMatch(mutuals: number): boolean {
    if (mutualMode === 'less_than') {
      return mutuals < lessThan;
    }
    return mutuals === 0;
  }

  function isFriendExcluded(friend: SampleFriend, excludedList: ExcludedEntry[]): boolean {
    const norm = friend.name.trim().toLowerCase();
    return excludedList.some(
      (ex) => (ex.key && ex.key === friend.key) || ex.name.trim().toLowerCase() === norm
    );
  }

  function handleScan(
    pool: SampleFriend[] = samplePool,
    removedSnapshot: RemovedEntry[] = removedFriends,
    excludedSnapshot: ExcludedEntry[] = excludedFriends
  ): SampleFriend[] {
    const removedKeys = new Set(removedSnapshot.map((r) => r.key));
    let skippedRemoved = 0;
    let skippedExcluded = 0;

    const matches = pool.filter((f) => {
      if (!isMatch(f.mutuals)) return false;
      if (isFriendExcluded(f, excludedSnapshot)) {
        skippedExcluded += 1;
        return false;
      }
      if (skipAlreadyRemoved && removedKeys.has(f.key)) {
        skippedRemoved += 1;
        return false;
      }
      return true;
    });

    setMatchedFriends(matches);
    setSelectedKeys(new Set(matches.map((m) => m.key)));

    const ruleText = mutualMode === 'less_than' ? `< ${lessThan} mutuals` : '0 mutuals';
    const notes: string[] = [];
    if (skippedExcluded > 0) notes.push(`${skippedExcluded} excluded skipped`);
    if (skippedRemoved > 0) notes.push(`${skippedRemoved} already removed skipped`);
    const skipNote = notes.length > 0 ? ` (${notes.join(', ')})` : '';
    addLog(`Scan: ${pool.length} loaded, ${matches.length} selected (${ruleText})${skipNote}.`);

    for (const friend of matches) {
      const countText = `${friend.mutuals} mutual${friend.mutuals === 1 ? '' : 's'}`;
      const reason = mutualMode === 'less_than' ? `< ${lessThan}` : '= 0';
      addLog(`✓ Selected: ${friend.name} (${countText}, ${reason})`, dryRun ? 'warn' : 'info');
    }

    return matches;
  }

  function handleScanClick() {
    const matches = handleScan();
    if (matches.length > 0) {
      setActiveTab('matches');
    }
  }

  function handleLoadMore() {
    if (isRunning) return;
    const nextPool =
      samplePool.length === INITIAL_SAMPLE_FRIENDS.length
        ? [...samplePool, ...EXTRA_SAMPLE_FRIENDS]
        : samplePool;
    setSamplePool(nextPool);
    if (scrollMode === 'fixed_steps') {
      addLog(`Scrolled ${scrollSteps} time(s) to load sample friends...`);
    } else {
      addLog(
        `Scrolling to find up to ${scrollTargetMatches} matching friend(s) in sample list...`
      );
    }
    handleScan(nextPool);
  }

  function toggleMatchKey(key: string) {
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }

  function handleSelectAll() {
    setSelectedKeys(new Set(matchedFriends.map((f) => f.key)));
  }

  function handleUnselectAll() {
    setSelectedKeys(new Set());
  }

  function handleExcludeMatch(friend: SampleFriend) {
    const norm = friend.name.trim().toLowerCase();
    const exists = excludedFriends.some(
      (ex) => (ex.key && ex.key === friend.key) || ex.name.trim().toLowerCase() === norm
    );
    const nextExcluded = exists
      ? excludedFriends
      : [
          ...excludedFriends,
          { key: friend.key, name: friend.name, mutuals: friend.mutuals, addedAt: todayStamp() },
        ];
    setExcludedFriends(nextExcluded);
    setMatchedFriends((prev) => prev.filter((f) => f.key !== friend.key));
    setSelectedKeys((prev) => {
      const next = new Set(prev);
      next.delete(friend.key);
      return next;
    });
    addLog(`Protected (Excluded): ${friend.name}`, 'warn');
  }

  function handleAddExcludeByName(e: FormEvent) {
    e.preventDefault();
    const raw = excludeInput.trim();
    if (!raw) return;
    const norm = raw.toLowerCase();
    const exists = excludedFriends.some((ex) => ex.name.trim().toLowerCase() === norm);
    if (!exists) {
      const nextExcluded = [
        ...excludedFriends,
        { key: null, name: raw, addedAt: todayStamp() },
      ];
      setExcludedFriends(nextExcluded);
      setMatchedFriends((prev) =>
        prev.filter((f) => f.name.trim().toLowerCase() !== norm)
      );
      addLog(`Protected (Excluded): ${raw}`, 'warn');
    }
    setExcludeInput('');
  }

  function handleRemoveExcluded(index: number) {
    setExcludedFriends((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleStart() {
    if (isRunning) return;
    stopRef.current = false;

    if (!dryRun && matchedFriends.length > 0 && selectedKeys.size === 0) {
      setActiveTab('matches');
      addLog('No friends checked in Matches. Check at least one friend or click Select All.', 'warn');
      return;
    }

    if (dryRun) {
      addLog('Dry Run is ON — highlighting selected friends only.', 'warn');
      if (matchedFriends.length === 0) {
        handleScan();
      }
      return;
    }

    const sourceList = matchedFriends.length > 0 ? matchedFriends : handleScan();
    const candidates = sourceList.filter((f) => selectedKeys.has(f.key)).slice(0, maxRemovals);

    if (candidates.length === 0) {
      addLog('No new matching friends found to remove.', 'warn');
      return;
    }

    setActiveTab('log');
    setIsRunning(true);
    setSessionRemoved(0);
    setPhase('Running');
    addLog(
      `Preview live run (${candidates.length} selected, pause ${pauseSeconds}–${
        pauseSeconds + jitterSeconds
      }s, excluded: ${excludedFriends.length}).`
    );

    for (let i = 0; i < candidates.length; i++) {
      if (stopRef.current) {
        addLog('Stopped by user.', 'warn');
        break;
      }

      const target = candidates[i];
      const countText = `${target.mutuals} mutual${target.mutuals === 1 ? '' : 's'}`;
      setPhase(`Removing ${i + 1}/${candidates.length}`);
      addLog(`Processing (${i + 1}/${candidates.length}): ${target.name} (${countText})...`);

      await new Promise((r) => window.setTimeout(r, 550));
      if (stopRef.current) {
        addLog('Stopped by user.', 'warn');
        break;
      }

      setRemovedFriends((prev) => [
        ...prev,
        { key: target.key, name: target.name, mutuals: target.mutuals, time: nowTime() },
      ]);
      setMatchedFriends((prev) => prev.filter((f) => f.key !== target.key));
      setSelectedKeys((prev) => {
        const next = new Set(prev);
        next.delete(target.key);
        return next;
      });
      setSessionRemoved((prev) => prev + 1);
      addLog(`✓ Removed: ${target.name} (${countText})`, 'success');

      if (i < candidates.length - 1 && !stopRef.current) {
        addLog(`Pausing ${pauseSeconds}s before next unfriend (simulated in preview)...`);
        await new Promise((r) => window.setTimeout(r, 650));
      }
    }

    setIsRunning(false);
    setPhase('Idle');
  }

  function handleStop() {
    stopRef.current = true;
    addLog('Stop requested...', 'warn');
  }

  function handleClearLog() {
    setLogs([]);
  }

  function handleClearHistory() {
    setRemovedFriends([]);
    setSessionRemoved(0);
    setSamplePool(INITIAL_SAMPLE_FRIENDS);
    flashSaved();
  }

  function handleResetDefaults() {
    setDryRun(true);
    setMutualMode('zero');
    setLessThan(5);
    setPauseSeconds(10);
    setJitterSeconds(2);
    setCooldownEvery(10);
    setMaxRemovals(50);
    setMaxConsecutiveErrors(3);
    setSkipAlreadyRemoved(true);
    setSkipFailedOnRetry(true);
    setAutoScrollOnEmpty(true);
    setScrollMode('until_matches');
    setScrollTargetMatches(50);
    setScrollSteps(10);
    flashSaved();
  }

  const targetStatLabel = mutualMode === 'less_than' ? `< ${lessThan} Mutuals` : '0 Mutuals';
  const startLabel = dryRun
    ? 'Highlight Matches'
    : matchedFriends.length > 0
      ? `Unfriend (${selectedKeys.size})`
      : 'Start Unfriending';

  return (
    <div className="w-full max-w-[380px] mx-auto bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-[13px] text-slate-900 shadow-sm">
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={icon48Url}
            alt="Facebook Friend Remover icon"
            className="w-[22px] h-[22px] rounded-[5px] shrink-0"
          />
          <span className="text-[14px] font-bold tracking-tight truncate">
            Facebook Friend Remover
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[11px] font-semibold text-slate-500 tabular-nums">{phase}</span>
          <button
            type="button"
            onClick={() => setShowingSettings((prev) => !prev)}
            className={`px-2 py-1 text-[11px] font-semibold rounded-md border cursor-pointer whitespace-nowrap ${
              showingSettings
                ? 'bg-[#1877F2] text-white border-[#1877F2]'
                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {showingSettings ? 'Back' : 'Settings'}
          </button>
        </div>
      </div>

      {!showingSettings ? (
        <>
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            <div className="bg-white border border-slate-200 rounded-lg p-2 text-center">
              <span className="block text-base font-bold tabular-nums">{samplePool.length}</span>
              <span className="text-[11px] text-slate-500">Loaded</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-2 text-center">
              <span className="block text-base font-bold tabular-nums">
                {matchedFriends.length}
              </span>
              <span className="text-[11px] text-slate-500">{targetStatLabel}</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-2 text-center">
              <span className="block text-base font-bold tabular-nums">{sessionRemoved}</span>
              <span className="text-[11px] text-slate-500">Session</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg px-3 py-2.5 mb-2.5 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="preview-dry-run" className="text-[13px] text-slate-800">
                Dry Run (Highlight Only)
              </label>
              <input
                id="preview-dry-run"
                type="checkbox"
                checked={dryRun}
                disabled={isRunning}
                onChange={(e) => setDryRun(e.target.checked)}
                className="w-4 h-4 accent-[#1877F2] cursor-pointer"
              />
            </div>

            {dryRun && (
              <div className="text-[11px] px-2 py-1.5 rounded-md bg-amber-100 text-amber-900 leading-snug">
                Dry Run is ON (safe preview). Turn this OFF to actually unfriend.
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <label htmlFor="preview-mutual-mode" className="text-[13px] text-slate-800">
                Mutual Friends
              </label>
              <select
                id="preview-mutual-mode"
                value={mutualMode}
                disabled={isRunning}
                onChange={(e) =>
                  setMutualMode(e.target.value === 'less_than' ? 'less_than' : 'zero')
                }
                className="px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs"
              >
                <option value="zero">0 mutual friends</option>
                <option value="less_than">Less than N mutuals...</option>
              </select>
            </div>

            {mutualMode === 'less_than' && (
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="preview-less-than" className="text-[13px] text-slate-800">
                  Less than (&lt;)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="preview-less-than"
                    type="number"
                    min={1}
                    max={5000}
                    value={lessThan}
                    disabled={isRunning}
                    onChange={(e) =>
                      setLessThan(Math.max(1, parseInt(e.target.value, 10) || 1))
                    }
                    className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
                  />
                  <span className="text-[11px] text-slate-500">
                    {lessThan === 1 ? '(0 only)' : `(0–${lessThan - 1})`}
                  </span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-2">
              <label htmlFor="preview-pause" className="text-[13px] text-slate-800">
                Pause Between Removals (sec)
              </label>
              <input
                id="preview-pause"
                type="number"
                min={3}
                max={120}
                value={pauseSeconds}
                disabled={isRunning}
                onChange={(e) =>
                  setPauseSeconds(Math.min(120, Math.max(3, parseInt(e.target.value, 10) || 3)))
                }
                className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <label htmlFor="preview-max" className="text-[13px] text-slate-800">
                Max Removals per Session
              </label>
              <input
                id="preview-max"
                type="number"
                min={1}
                max={500}
                value={maxRemovals}
                disabled={isRunning}
                onChange={(e) =>
                  setMaxRemovals(Math.min(500, Math.max(1, parseInt(e.target.value, 10) || 1)))
                }
                className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
              />
            </div>

            <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-100 text-[11px] text-slate-500">
              <span className="truncate">
                Load:{' '}
                {scrollMode === 'fixed_steps'
                  ? `${scrollSteps} scrolls`
                  : `Find ${scrollTargetMatches}`}{' '}
                · Excluded: {excludedFriends.length}
              </span>
              <button
                type="button"
                onClick={() => setShowingSettings(true)}
                className="text-[#1877F2] font-semibold hover:underline cursor-pointer shrink-0"
              >
                Edit Settings
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mb-2.5">
            <button
              type="button"
              onClick={handleLoadMore}
              disabled={isRunning}
              className="px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              {scrollMode === 'fixed_steps'
                ? `Load More (${scrollSteps} Scrolls)`
                : `Load More (Find ${scrollTargetMatches})`}
            </button>
            <button
              type="button"
              onClick={handleScanClick}
              disabled={isRunning}
              className="px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              Scan Loaded Friends
            </button>
            <button
              type="button"
              onClick={handleStart}
              disabled={isRunning}
              className="px-2.5 py-2 text-xs font-semibold rounded-md bg-[#1877F2] hover:bg-[#166FE5] text-white disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              {startLabel}
            </button>
            <button
              type="button"
              onClick={handleStop}
              disabled={!isRunning}
              className="px-2.5 py-2 text-xs font-semibold rounded-md bg-red-600 hover:bg-red-700 text-white disabled:opacity-45 cursor-pointer whitespace-nowrap"
            >
              Stop
            </button>
          </div>

          <div className="grid grid-cols-4 gap-1 mb-1.5">
            <button
              type="button"
              onClick={() => setActiveTab('matches')}
              className={`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${
                activeTab === 'matches'
                  ? 'bg-white text-slate-900 border-slate-200'
                  : 'text-slate-500 border-transparent'
              }`}
            >
              Matches ({matchedFriends.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('excluded')}
              className={`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${
                activeTab === 'excluded'
                  ? 'bg-white text-slate-900 border-slate-200'
                  : 'text-slate-500 border-transparent'
              }`}
            >
              Excluded ({excludedFriends.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('log')}
              className={`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${
                activeTab === 'log'
                  ? 'bg-white text-slate-900 border-slate-200'
                  : 'text-slate-500 border-transparent'
              }`}
            >
              Live Log
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('removed')}
              className={`px-1 py-1 text-[10.5px] font-semibold rounded-md truncate cursor-pointer border ${
                activeTab === 'removed'
                  ? 'bg-white text-slate-900 border-slate-200'
                  : 'text-slate-500 border-transparent'
              }`}
            >
              Removed ({removedFriends.length})
            </button>
          </div>

          {activeTab === 'matches' && (
            <div>
              <div className="flex items-center justify-between mb-1.5 min-h-[24px] text-[11px]">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isRunning || matchedFriends.length === 0}
                    onClick={handleSelectAll}
                    className="font-semibold text-[#1877F2] hover:underline disabled:opacity-45 cursor-pointer"
                  >
                    Select All
                  </button>
                  <button
                    type="button"
                    disabled={isRunning || selectedKeys.size === 0}
                    onClick={handleUnselectAll}
                    className="font-semibold text-[#1877F2] hover:underline disabled:opacity-45 cursor-pointer"
                  >
                    Unselect All
                  </button>
                </div>
                <span className="text-slate-500 tabular-nums">
                  {selectedKeys.size} of {matchedFriends.length} selected
                </span>
              </div>
              <div className="h-[152px] overflow-y-auto bg-white border border-slate-200 rounded-lg">
                {matchedFriends.length === 0 ? (
                  <div className="p-4 text-center text-[11.5px] text-slate-500">
                    Click Scan Loaded Friends to choose which friends to remove or exclude.
                  </div>
                ) : (
                  matchedFriends.map((friend) => (
                    <div
                      key={friend.key}
                      className="flex items-center justify-between gap-2 px-2 py-1.5 border-b last:border-b-0 border-slate-100"
                    >
                      <label className="flex items-center gap-2 min-w-0 flex-1 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedKeys.has(friend.key)}
                          disabled={isRunning}
                          onChange={() => toggleMatchKey(friend.key)}
                          className="accent-[#1877F2] cursor-pointer shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 truncate">
                            {friend.name}
                          </div>
                          <div className="text-[10.5px] text-slate-500">
                            {friend.mutuals} mutual friend{friend.mutuals === 1 ? '' : 's'}
                          </div>
                        </div>
                      </label>
                      <button
                        type="button"
                        disabled={isRunning}
                        onClick={() => handleExcludeMatch(friend)}
                        className="px-2 py-0.5 text-[10.5px] font-semibold bg-slate-50 border border-slate-200 rounded hover:border-[#1877F2] hover:text-[#1877F2] cursor-pointer shrink-0"
                      >
                        Exclude
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === 'excluded' && (
            <div>
              <form
                onSubmit={handleAddExcludeByName}
                className="flex items-center gap-1.5 mb-1.5 min-h-[24px]"
              >
                <input
                  type="text"
                  value={excludeInput}
                  disabled={isRunning}
                  onChange={(e) => setExcludeInput(e.target.value)}
                  placeholder="Add friend name to always exclude..."
                  className="flex-1 min-w-0 px-2 py-1 text-[11.5px] bg-white border border-slate-200 rounded-md"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1 text-[11px] font-semibold bg-[#1877F2] text-white rounded-md cursor-pointer"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setExcludedFriends([])}
                  disabled={isRunning || excludedFriends.length === 0}
                  className="text-[11px] font-semibold text-red-600 hover:underline disabled:opacity-45 cursor-pointer px-1"
                >
                  Clear
                </button>
              </form>
              <div className="h-[152px] overflow-y-auto bg-white border border-slate-200 rounded-lg">
                {excludedFriends.length === 0 ? (
                  <div className="p-4 text-center text-[11.5px] text-slate-500">
                    No excluded friends saved. Add a name above or click Exclude on any match.
                  </div>
                ) : (
                  excludedFriends.map((item, idx) => (
                    <div
                      key={`${item.name}-${idx}`}
                      className="flex items-center justify-between gap-2 px-2 py-1.5 border-b last:border-b-0 border-slate-100"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-slate-900 truncate">
                          {item.name}
                        </div>
                        <div className="text-[10.5px] text-slate-500">
                          {item.key ? 'Profile & name saved' : 'Name saved'} · {item.addedAt}
                        </div>
                      </div>
                      <button
                        type="button"
                        disabled={isRunning}
                        onClick={() => handleRemoveExcluded(idx)}
                        className="px-2 py-0.5 text-[10.5px] font-semibold bg-slate-50 border border-slate-200 rounded hover:border-[#1877F2] hover:text-[#1877F2] cursor-pointer shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {(activeTab === 'log' || activeTab === 'removed') && (
            <div>
              <div className="flex items-center justify-between mb-1.5 min-h-[24px] text-[11px]">
                <span className="text-slate-500">
                  {activeTab === 'log' ? 'Session Console' : 'Saved in memory (auto-skipped)'}
                </span>
                {activeTab === 'log' ? (
                  <button
                    type="button"
                    onClick={handleClearLog}
                    className="font-semibold text-[#1877F2] hover:underline cursor-pointer"
                  >
                    Clear Log
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="font-semibold text-red-600 hover:underline cursor-pointer"
                  >
                    Clear History
                  </button>
                )}
              </div>
              <div
                ref={logContainerRef}
                className="h-[152px] overflow-y-auto bg-slate-950 text-slate-200 rounded-lg p-2.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words"
              >
                {activeTab === 'log' ? (
                  logs.map((entry, idx) => (
                    <div
                      key={idx}
                      className={`mb-1 ${
                        entry.level === 'warn'
                          ? 'text-amber-400'
                          : entry.level === 'success'
                            ? 'text-emerald-400'
                            : entry.level === 'muted'
                              ? 'text-slate-400'
                              : 'text-slate-200'
                      }`}
                    >
                      {entry.text}
                    </div>
                  ))
                ) : removedFriends.length === 0 ? (
                  <div className="text-slate-400">No removed friends saved in history yet.</div>
                ) : (
                  removedFriends.map((item, idx) => (
                    <div key={idx} className="mb-1 text-emerald-400">
                      {idx + 1}. [{item.time}] Removed: {item.name} ({item.mutuals} mutual
                      {item.mutuals === 1 ? '' : 's'})
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </>
      ) : (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[13px] font-bold text-slate-900">Extension Settings</span>
            {savedNotice && (
              <span className="text-[11px] font-semibold text-emerald-600">Saved</span>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-medium text-slate-800">
                  Skip Already-Removed Friends
                </div>
                <div className="text-[10.5px] text-slate-500">
                  Checks Removed History so Idle restarts never repeat
                </div>
              </div>
              <input
                type="checkbox"
                checked={skipAlreadyRemoved}
                disabled={isRunning}
                onChange={(e) => {
                  setSkipAlreadyRemoved(e.target.checked);
                  flashSaved();
                }}
                className="w-4 h-4 accent-[#1877F2] cursor-pointer shrink-0"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-medium text-slate-800">
                  Skip Failed Cards on Retry
                </div>
                <div className="text-[10.5px] text-slate-500">
                  Skips broken profiles when restarting a session
                </div>
              </div>
              <input
                type="checkbox"
                checked={skipFailedOnRetry}
                disabled={isRunning}
                onChange={(e) => {
                  setSkipFailedOnRetry(e.target.checked);
                  flashSaved();
                }}
                className="w-4 h-4 accent-[#1877F2] cursor-pointer shrink-0"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-xs font-medium text-slate-800">
                  Auto-Scroll When Batch Ends
                </div>
                <div className="text-[10.5px] text-slate-500">
                  Scrolls down automatically until Max Removals
                </div>
              </div>
              <input
                type="checkbox"
                checked={autoScrollOnEmpty}
                disabled={isRunning}
                onChange={(e) => {
                  setAutoScrollOnEmpty(e.target.checked);
                  flashSaved();
                }}
                className="w-4 h-4 accent-[#1877F2] cursor-pointer shrink-0"
              />
            </div>

            <div className="border-t border-slate-100 pt-2 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-800">Load More Behavior</span>
                <select
                  value={scrollMode}
                  disabled={isRunning}
                  onChange={(e) => {
                    setScrollMode(
                      e.target.value === 'fixed_steps' ? 'fixed_steps' : 'until_matches'
                    );
                    flashSaved();
                  }}
                  className="px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs"
                >
                  <option value="until_matches">Find up to N matches</option>
                  <option value="fixed_steps">Fixed number of scrolls</option>
                </select>
              </div>

              {scrollMode === 'until_matches' ? (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-800">Target Matches Before Stop</div>
                    <div className="text-[10.5px] text-slate-500">
                      Stops scrolling once this many matches load
                    </div>
                  </div>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={scrollTargetMatches}
                    disabled={isRunning}
                    onChange={(e) => {
                      setScrollTargetMatches(
                        Math.min(500, Math.max(1, parseInt(e.target.value, 10) || 1))
                      );
                      flashSaved();
                    }}
                    className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
                  />
                </div>
              ) : (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-800">Scrolls per Click</div>
                    <div className="text-[10.5px] text-slate-500">
                      How many scroll steps each click runs
                    </div>
                  </div>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={scrollSteps}
                    disabled={isRunning}
                    onChange={(e) => {
                      setScrollSteps(
                        Math.min(100, Math.max(1, parseInt(e.target.value, 10) || 1))
                      );
                      flashSaved();
                    }}
                    className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
                  />
                </div>
              )}
            </div>

            <div className="border-t border-slate-100 pt-2 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-800">Random Extra Delay (0–N sec)</span>
                <input
                  type="number"
                  min={0}
                  max={30}
                  value={jitterSeconds}
                  disabled={isRunning}
                  onChange={(e) => {
                    setJitterSeconds(
                      Math.min(30, Math.max(0, parseInt(e.target.value, 10) || 0))
                    );
                    flashSaved();
                  }}
                  className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-800">Safety Cooldown Every N</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={cooldownEvery}
                  disabled={isRunning}
                  onChange={(e) => {
                    setCooldownEvery(
                      Math.min(50, Math.max(0, parseInt(e.target.value, 10) || 0))
                    );
                    flashSaved();
                  }}
                  className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-slate-800">Stop After Consecutive Errors</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={maxConsecutiveErrors}
                  disabled={isRunning}
                  onChange={(e) => {
                    setMaxConsecutiveErrors(
                      Math.min(10, Math.max(1, parseInt(e.target.value, 10) || 1))
                    );
                    flashSaved();
                  }}
                  className="w-16 px-2 py-1 border border-slate-200 rounded-md bg-slate-50 text-slate-900 text-xs text-right tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleClearHistory}
              className="px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              Clear History ({removedFriends.length})
            </button>
            <button
              type="button"
              onClick={handleResetDefaults}
              className="px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 cursor-pointer"
            >
              Reset Defaults
            </button>
            <button
              type="button"
              onClick={() => setShowingSettings(false)}
              className="col-span-2 px-2.5 py-2 text-xs font-semibold rounded-md bg-[#1877F2] hover:bg-[#166FE5] text-white cursor-pointer"
            >
              Done &amp; Return
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

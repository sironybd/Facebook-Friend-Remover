import { useEffect, useRef, useState } from 'react';
import icon48Url from '../../facebook-friend-remover/icons/icon48.png';

interface PreviewLog {
  text: string;
  level: 'info' | 'muted' | 'warn' | 'success';
}

interface RemovedEntry {
  name: string;
  time: string;
}

interface SampleFriend {
  name: string;
  mutuals: number;
}

const INITIAL_SAMPLE_FRIENDS: SampleFriend[] = [
  { name: 'Alex Rivera', mutuals: 0 },
  { name: 'Samira Patel', mutuals: 1 },
  { name: 'Jordan Kim', mutuals: 3 },
  { name: 'Chris Taylor', mutuals: 0 },
  { name: 'Maya Lin', mutuals: 14 },
  { name: 'Devon Brooks', mutuals: 4 },
];

const EXTRA_SAMPLE_FRIENDS: SampleFriend[] = [
  { name: 'Nadia Hassan', mutuals: 0 },
  { name: 'Liam Carter', mutuals: 2 },
  { name: 'Priya Nair', mutuals: 9 },
];

function nowTime(): string {
  return new Date().toTimeString().slice(0, 8);
}

export default function ExtensionPreview() {
  const [dryRun, setDryRun] = useState(true);
  const [mutualMode, setMutualMode] = useState<'zero' | 'less_than'>('zero');
  const [lessThan, setLessThan] = useState(5);
  const [pauseSeconds, setPauseSeconds] = useState(10);
  const [maxRemovals, setMaxRemovals] = useState(50);

  const [samplePool, setSamplePool] = useState<SampleFriend[]>(INITIAL_SAMPLE_FRIENDS);
  const [matchedCount, setMatchedCount] = useState(0);
  const [removedFriends, setRemovedFriends] = useState<RemovedEntry[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [phase, setPhase] = useState('Idle');
  const [activeTab, setActiveTab] = useState<'log' | 'removed'>('log');
  const [logs, setLogs] = useState<PreviewLog[]>([
    {
      text: `[${nowTime()}] Preview ready. Click Scan Loaded Friends to test the filter.`,
      level: 'info',
    },
  ]);

  const stopRef = useRef(false);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, removedFriends, activeTab]);

  function addLog(message: string, level: PreviewLog['level'] = 'info') {
    setLogs((prev) => [...prev.slice(-120), { text: `[${nowTime()}] ${message}`, level }]);
  }

  function isMatch(mutuals: number): boolean {
    if (mutualMode === 'less_than') {
      return mutuals < lessThan;
    }
    return mutuals === 0;
  }

  function handleScan(pool: SampleFriend[] = samplePool): SampleFriend[] {
    const matches = pool.filter((f) => isMatch(f.mutuals));
    setMatchedCount(matches.length);

    const ruleText = mutualMode === 'less_than' ? `< ${lessThan} mutuals` : '0 mutuals';
    addLog(`Scan complete: ${pool.length} loaded, ${matches.length} matched (${ruleText}).`);

    for (const friend of pool) {
      const countText = `${friend.mutuals} mutual${friend.mutuals === 1 ? '' : 's'}`;
      if (isMatch(friend.mutuals)) {
        const reason = mutualMode === 'less_than' ? `< ${lessThan}` : '= 0';
        addLog(`✓ Selected: ${friend.name} (${countText}, ${reason})`, dryRun ? 'warn' : 'info');
      } else {
        const skipReason = mutualMode === 'less_than' ? `>= ${lessThan}` : '> 0';
        addLog(`Skip: ${friend.name} (${countText}, ${skipReason})`, 'muted');
      }
    }

    return matches;
  }

  function handleLoadMore() {
    if (isRunning) return;
    const nextPool =
      samplePool.length === INITIAL_SAMPLE_FRIENDS.length
        ? [...samplePool, ...EXTRA_SAMPLE_FRIENDS]
        : samplePool;
    setSamplePool(nextPool);
    addLog('Scrolled to load additional sample friends...');
    handleScan(nextPool);
  }

  async function handleStart() {
    if (isRunning) return;
    stopRef.current = false;

    if (dryRun) {
      addLog('Dry Run is ON — highlighting matching friends only.', 'warn');
      handleScan();
      return;
    }

    const candidates = handleScan().slice(0, maxRemovals);
    if (candidates.length === 0) {
      addLog('No matching friends found to remove.', 'warn');
      return;
    }

    setIsRunning(true);
    setPhase('Running');
    addLog(
      `Preview live run (${candidates.length} selected, configured pause: ${pauseSeconds}s).`
    );

    for (let i = 0; i < candidates.length; i++) {
      if (stopRef.current) {
        addLog('Stopped by user.', 'warn');
        break;
      }

      const target = candidates[i];
      const countText = `${target.mutuals} mutual${target.mutuals === 1 ? '' : 's'}`;
      setPhase(`Removing ${i + 1}/${candidates.length}`);
      addLog(`Processing: ${target.name} (${countText})...`);

      await new Promise((r) => window.setTimeout(r, 550));
      if (stopRef.current) {
        addLog('Stopped by user.', 'warn');
        break;
      }

      setRemovedFriends((prev) => [...prev, { name: target.name, time: nowTime() }]);
      setSamplePool((prev) => prev.filter((f) => f.name !== target.name));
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

  function handleClear() {
    setLogs([]);
    setRemovedFriends([]);
    setSamplePool(INITIAL_SAMPLE_FRIENDS);
    setMatchedCount(0);
  }

  const targetStatLabel = mutualMode === 'less_than' ? `< ${lessThan} Mutuals` : '0 Mutuals';

  return (
    <div className="w-full max-w-[380px] mx-auto bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-[13px] text-slate-900 shadow-sm">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={icon48Url}
            alt="Facebook Friend Remover icon"
            className="w-[22px] h-[22px] rounded-[5px] shrink-0"
          />
          <span className="text-[14.5px] font-bold tracking-tight truncate">
            Facebook Friend Remover
          </span>
        </div>
        <span className="text-[11px] font-semibold text-slate-500 shrink-0 tabular-nums">
          {phase}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-2.5">
        <div className="bg-white border border-slate-200 rounded-lg p-2 text-center">
          <span className="block text-base font-bold tabular-nums">{samplePool.length}</span>
          <span className="text-[11px] text-slate-500">Loaded</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-2 text-center">
          <span className="block text-base font-bold tabular-nums">{matchedCount}</span>
          <span className="text-[11px] text-slate-500">{targetStatLabel}</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-lg p-2 text-center">
          <span className="block text-base font-bold tabular-nums">
            {removedFriends.length}
          </span>
          <span className="text-[11px] text-slate-500">Removed</span>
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
      </div>

      <div className="grid grid-cols-2 gap-2 mb-2.5">
        <button
          type="button"
          onClick={handleLoadMore}
          disabled={isRunning}
          className="px-2.5 py-2 text-xs font-semibold rounded-md bg-white border border-slate-200 text-slate-800 hover:bg-slate-100 disabled:opacity-45 cursor-pointer whitespace-nowrap"
        >
          Load More (Scroll)
        </button>
        <button
          type="button"
          onClick={() => handleScan()}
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
          {dryRun ? 'Highlight Matches' : 'Start Unfriending'}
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

      <div className="flex items-center justify-between mb-1.5 gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setActiveTab('log')}
            className={`px-2 py-0.5 text-[11.5px] font-semibold rounded cursor-pointer ${
              activeTab === 'log'
                ? 'bg-white text-slate-900 border border-slate-200'
                : 'text-slate-500'
            }`}
          >
            Live Log
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('removed')}
            className={`px-2 py-0.5 text-[11.5px] font-semibold rounded cursor-pointer ${
              activeTab === 'removed'
                ? 'bg-white text-slate-900 border border-slate-200'
                : 'text-slate-500'
            }`}
          >
            Removed ({removedFriends.length})
          </button>
        </div>

        <button
          type="button"
          onClick={handleClear}
          className="text-[11px] font-medium text-[#1877F2] hover:underline cursor-pointer"
        >
          Clear
        </button>
      </div>

      <div
        ref={logContainerRef}
        className="h-40 overflow-y-auto bg-slate-950 text-slate-200 rounded-lg p-2.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap break-words"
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
          <div className="text-slate-400">No friends removed yet in this session.</div>
        ) : (
          removedFriends.map((item, idx) => (
            <div key={idx} className="mb-1 text-emerald-400">
              {idx + 1}. [{item.time}] Removed: {item.name}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

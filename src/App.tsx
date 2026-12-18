/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import JSZip from 'jszip';
import { Check, Download, FolderArchive } from 'lucide-react';

import ExtensionPreview from './components/ExtensionPreview';

import manifestRaw from '../facebook-friend-remover/manifest.json?raw';
import popupHtmlRaw from '../facebook-friend-remover/popup.html?raw';
import popupJsRaw from '../facebook-friend-remover/popup.js?raw';
import contentJsRaw from '../facebook-friend-remover/content.js?raw';
import readmeRaw from '../facebook-friend-remover/README.md?raw';

import icon16Url from '../facebook-friend-remover/icons/icon16.png';
import icon48Url from '../facebook-friend-remover/icons/icon48.png';
import icon128Url from '../facebook-friend-remover/icons/icon128.png';

const EXTENSION_FILES = [
  { name: 'manifest.json', content: manifestRaw },
  { name: 'popup.html', content: popupHtmlRaw },
  { name: 'popup.js', content: popupJsRaw },
  { name: 'content.js', content: contentJsRaw },
  { name: 'README.md', content: readmeRaw },
];

const ICON_ASSETS = [
  { path: 'icons/icon16.png', url: icon16Url },
  { path: 'icons/icon48.png', url: icon48Url },
  { path: 'icons/icon128.png', url: icon128Url },
];

const INSTALL_STEPS = [
  {
    step: '01',
    title: 'Download and extract the folder',
    detail:
      'Click Download Extension (.zip) above, then extract facebook-friend-remover.zip so you have the facebook-friend-remover folder with all code files and icons.',
  },
  {
    step: '02',
    title: 'Open Chrome Extensions',
    detail:
      'Navigate to chrome://extensions in Google Chrome and turn on Developer mode in the top-right corner.',
  },
  {
    step: '03',
    title: 'Load the unpacked folder',
    detail:
      'Click Load unpacked in the top-left corner and select the extracted facebook-friend-remover folder.',
  },
  {
    step: '04',
    title: 'Configure and run on Facebook',
    detail:
      'Open your Facebook Friends page, choose 0 mutual friends or Less than N mutuals, set your pause delay, and click Scan Loaded Friends first.',
  },
];

export default function App() {
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [downloadSuccess, setDownloadSuccess] = useState<boolean>(false);
  const [zipError, setZipError] = useState<string | null>(null);

  const totalCodeBytes = EXTENSION_FILES.reduce(
    (sum, file) => sum + new Blob([file.content]).size,
    0
  );

  async function handleDownloadZip() {
    setIsZipping(true);
    setZipError(null);
    try {
      const zip = new JSZip();
      const folder = zip.folder('facebook-friend-remover');
      if (!folder) {
        throw new Error('Could not create extension folder inside archive.');
      }

      for (const file of EXTENSION_FILES) {
        folder.file(file.name, file.content);
      }

      for (const icon of ICON_ASSETS) {
        const res = await fetch(icon.url);
        if (!res.ok) {
          throw new Error(`Could not load ${icon.path} asset.`);
        }
        const buffer = await res.arrayBuffer();
        folder.file(icon.path, buffer);
      }

      const blob = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'facebook-friend-remover.zip';
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);

      setDownloadSuccess(true);
      window.setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      setZipError(
        err instanceof Error ? err.message : 'Failed to build zip archive.'
      );
    } finally {
      setIsZipping(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Facebook Friend Remover
          </span>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#preview"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Popup Preview
            </a>
            <a
              href="#install"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Install Guide
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#166FE5] rounded-lg transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1877F2]"
            >
              {downloadSuccess ? (
                <Check className="w-4 h-4 shrink-0" />
              ) : (
                <FolderArchive className="w-4 h-4 shrink-0" />
              )}
              <span>
                {isZipping
                  ? 'Packaging Folder...'
                  : downloadSuccess
                    ? 'Downloaded .zip'
                    : 'Download Extension (.zip)'}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-6 py-8 flex-1 space-y-10">
        <section
          id="preview"
          className="bg-white border border-slate-200 rounded-xl p-6 md:p-8 grid grid-cols-1 lg:grid-cols-[1fr_390px] items-center gap-8"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <img
                src={icon128Url}
                alt="Facebook Friend Remover logo"
                className="w-14 h-14 rounded-xl shrink-0"
              />
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 font-medium tabular-nums">
                  <span>Manifest V3</span>
                  <span aria-hidden="true">·</span>
                  <span>facebook-friend-remover/</span>
                  <span aria-hidden="true">·</span>
                  <span>{(totalCodeBytes / 1024).toFixed(1)} KB code</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 text-balance">
                  Preview &amp; download Facebook Friend Remover
                </h1>
              </div>
            </div>

            <p className="text-sm md:text-base text-slate-600 leading-relaxed max-w-xl">
              Test the interactive extension popup on the right before downloading. Choose
              between <strong>0 mutual friends</strong> or{' '}
              <strong>Less than N mutuals</strong>, configure your pause delay, and preview
              how selected friends and removal logs appear.
            </p>

            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <strong>Simple 2-option filter:</strong> Target 0 mutual friends only, or
                reveal the custom threshold to match fewer than N mutuals.
              </li>
              <li>
                <strong>Smart resume &amp; history protection:</strong> Remembers everyone in
                your Removed log so restarting after Idle never repeats unfriended profiles.
              </li>
              <li>
                <strong>Full Settings panel:</strong> Customize pause timing, random delay,
                safety cooldowns, consecutive error limits, and automatic scrolling.
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadZip}
                disabled={isZipping}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#1877F2] hover:bg-[#166FE5] rounded-lg transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1877F2]"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download Folder (.zip)</span>
              </button>
            </div>

            {zipError && (
              <p className="text-sm text-red-600 font-medium" role="alert">
                Error: {zipError}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="text-xs font-medium text-slate-500 text-center">
              Interactive Extension Popup Preview (sample data)
            </div>
            <ExtensionPreview />
          </div>
        </section>

        <section id="install" className="space-y-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              How to load the folder in Chrome
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Chrome requires an extracted folder when loading unpacked Manifest V3 extensions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {INSTALL_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-5 space-y-2"
              >
                <div className="text-xs font-mono font-semibold text-[#1877F2] tabular-nums">
                  {item.step}.
                </div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

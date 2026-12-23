'use client';

import { useState } from 'react';
import { ui } from '@/lib/i18n';
import { heroName } from '@/lib/hero';
import { addName, checkText, type Result } from '@/lib/check';
import type { Issue } from '@/lib/sentence';
import { useApp } from '../AppContext';

export function Umlauts({ disabled, onPick }: { disabled?: boolean; onPick: (ch: string) => void }) {
  return (
    <div className="row start">
      {['ä', 'ö', 'ü', 'ß'].map((ch) => (
        <button key={ch} type="button" className="tile" disabled={disabled} onClick={() => onPick(ch)}>
          {ch}
        </button>
      ))}
    </div>
  );
}

export function IssueList({ issues, onName }: { issues: Issue[]; onName?: (name: string) => void }) {
  const { tr } = useApp();
  return (
    <ul className="issues">
      {issues.map((i, n) => (
        <li key={n} className={i.hint ? 'hint-issue' : ''}>
          {i.wrong && (
            <p lang="de">
              <s>{i.wrong}</s>
              {i.better?.length ? (
                <>
                  {' → '}
                  <b>{i.better.join(' / ')}</b>
                </>
              ) : null}
            </p>
          )}
          <p>
            {i.hint ? `💡 ${tr(ui.hintLabel)}: ` : ''}
            {tr(i.message)}
          </p>
          {i.maybeName && onName && (
            <button type="button" className="link" onClick={() => onName(i.wrong!)}>
              {tr(ui.isName)}
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export function CheckCredit() {
  const { tr } = useApp();
  return (
    <p className="muted small">
      {tr(ui.checkedBy)}{' '}
      <a href="https://languagetool.org" target="_blank">
        languagetool.org
      </a>
    </p>
  );
}

/** "Check my sentences" under a text field. */
export function TextCheck({ text }: { text: string }) {
  const { tr } = useApp();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<(Result & { for: string }) | null>(null);
  async function run() {
    setBusy(true);
    setResult({ ...(await checkText(text, {}, [heroName()])), for: text });
    setBusy(false);
  }
  const current = result?.for === text ? result : null;
  return (
    <div className="stack">
      <button type="button" className="button check-btn" disabled={busy || text.trim().length < 3} onClick={run}>
        🔎 {tr(busy ? ui.checking : ui.checkText)}
      </button>
      {current && (
        <div role="status" className={`check-box ${current.issues.some((i) => !i.hint) ? 'no' : 'ok'}`}>
          {!current.reached && <p>⚠️ {tr(ui.checkOffline)}</p>}
          {current.reached && !current.issues.some((i) => !i.hint) && <p>🎉 {tr(ui.noMistakes)}</p>}
          <IssueList
            issues={current.issues}
            onName={(name) => {
              addName(name);
              void run();
            }}
          />
        </div>
      )}
      <CheckCredit />
    </div>
  );
}

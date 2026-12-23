'use client';

import { useState } from 'react';
import { TextCheck } from '@/components/lesson/check';
import { useApp } from '@/components/AppContext';
import { ui } from '@/lib/i18n';

export default function CheckPage() {
  const { tr } = useApp();
  const [text, setText] = useState('');
  return (
    <main className="page">
      <h1>🔎 {tr(ui.sentenceCheck)}</h1>
      <p className="muted">{tr(ui.sentenceCheckSub)}</p>
      <textarea lang="de" rows={6} value={text} placeholder={tr(ui.yourText)} onChange={(e) => setText(e.target.value)} />
      <TextCheck text={text} />
    </main>
  );
}

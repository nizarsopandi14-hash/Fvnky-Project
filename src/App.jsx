import React, { useMemo, useState, useEffect, useRef } from 'react';
import { Analytics } from "@vercel/analytics/react";

const MODES = [
  { key: 'smart', label: 'Smart Assistant' },
  { key: 'coding', label: 'Coding Expert' },
  { key: 'website', label: 'Website Builder' },
  { key: 'debug', label: 'Debug' },
  { key: 'agent', label: 'AI Agent Mode' }
];

export default function App() {
  const [mode, setMode] = useState('smart');
  const [provider, setProvider] = useState('auto');
  const [task, setTask] = useState(
    'Buatkan AI Web Agent Multi-Model System yang menggabungkan ChatGPT, Gemini, Coding Assistant, dan Replit runtime mindset.'
  );
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState('');
  const [plan, setPlan] = useState(null);
  const [notification, setNotification] = useState(null);

  const apiBase = useMemo(() => '/api', []);
  const abortRef = useRef(null);

  useEffect(() => {
    if (!notification) return;
    const t = setTimeout(() => setNotification(null), 2500);
    return () => clearTimeout(t);
  }, [notification]);

  const notify = (text, type = 'success') => setNotification({ text, type });

  const copy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      notify('Copied to clipboard');
    } catch {
      notify('Copy failed', 'error');
    }
  };

  const download = (text, ext = 'txt') => {
    try {
      const blob = new Blob([text], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `file-${Date.now()}.${ext}`;
      a.click();
      URL.revokeObjectURL(url);
      notify('Downloaded');
    } catch {
      notify('Download failed', 'error');
    }
  };

  const formatBoldText = (txt) => {
    const parts = txt.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} style={{ fontSize: '1.2em', color: '#fff', fontWeight: '800', display: 'inline-block', margin: '4px 0', borderBottom: '1px solid rgba(59, 130, 246, 0.3)' }}>{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  const parseBlocks = (text) => {
    if (!text) return null;
    const parts = text.split(/(```[\s\S]*?```)/g);

    return parts.map((part, i) => {
      const trimmed = part.trim();
      if (trimmed.startsWith('```')) {
        const m = trimmed.match(/```([\w-]*)\s*([\s\S]*?)```/);
        const lang = (m?.[1] || 'txt').toLowerCase();
        const code = (m?.[2] || '').trim().replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

        return (
          <div key={i} className="code-container" style={{ border: '2px solid rgba(59, 130, 246, 0.4)', borderRadius: '12px', overflow: 'hidden', margin: '20px 0', background: '#000' }}>
            <div className="code-header" style={{ padding: '10px 15px', background: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
              <span>{lang}</span>
              <div className="row">
                <button style={{ fontSize: '11px', fontWeight: 'bold' }} onClick={() => copy(code)}>COPY</button>
                <button style={{ fontSize: '11px', fontWeight: 'bold', marginLeft: '10px' }} onClick={() => download(code, lang)}>SAVE</button>
              </div>
            </div>
            <pre style={{ padding: '20px', overflowX: 'auto', color: '#e2e8f0', fontSize: '14px' }}><code>{code}</code></pre>
          </div>
        );
      }

      return (
        <div key={i} style={{ whiteSpace: 'pre-wrap', marginBottom: 15, lineHeight: '1.6' }}>
          {formatBoldText(part)}
        </div>
      );
    });
  };

  const runChat = async () => {
    setBusy(true);
    setOutput('');
    setPlan(null);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch(`${apiBase}/chat`, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, provider, task })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Request failed');

      // simple typing effect upgrade
      let i = 0;
      const txt = data.output || '';
      const interval = setInterval(() => {
        i += 6; // Optimized typing speed
        setOutput(txt.slice(0, i));
        if (i >= txt.length) clearInterval(interval);
      }, 10);
    } catch (e) {
      setOutput('❌ ' + e.message);
    } finally {
      setBusy(false);
    }
  };

  const runAgent = async () => {
    setBusy(true);
    setOutput('');
    setPlan(null);

    try {
      const res = await fetch(`${apiBase}/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'agent', task })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Request failed');

      setPlan(data);
      setOutput('Agent plan generated successfully');
    } catch (e) {
      setOutput('❌ ' + e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="app">
      {notification && (
        <div className={`notif ${notification.type}`}>{notification.text}</div>
      )}

      <header>
        <h1>AI Web Agent</h1>
      </header>

      <div className="grid">
        <div className="card">
          <label>Mode</label>
          <select value={mode} onChange={(e) => setMode(e.target.value)} disabled={busy}>
            {MODES.map((m) => (
              <option key={m.key} value={m.key}>{m.label}</option>
            ))}
          </select>

          <label>Provider</label>
          <select value={provider} onChange={(e) => setProvider(e.target.value)} disabled={busy}>
            <option value="auto">auto</option>
            <option value="grok">Groq (LPU)</option>
            <option value="gemini">gemini</option>
          </select>

          <label>Task</label>
          <textarea value={task} onChange={(e) => setTask(e.target.value)} rows={6} />

          <button onClick={mode === 'agent' ? runAgent : runChat} disabled={busy || !task.trim()}>
            {busy ? 'Processing...' : 'Run'}
          </button>
        </div>

        <div className="card">
          <h3>Output</h3>
          <div>{parseBlocks(output)}</div>

          {plan && (
            <pre style={{ marginTop: 10 }}>
              {JSON.stringify(plan, null, 2)}
            </pre>
          )}
        </div>
      </div>
      <Analytics />
    </div>
  );
}

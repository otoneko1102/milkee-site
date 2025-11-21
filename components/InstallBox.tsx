'use client';

import { useState } from 'react';

export default function InstallBox() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  const commands = [
    { id: 'global', label: '# Global installation', cmd: 'npm install -g milkee@latest' },
    { id: 'local', label: '# Local installation (Dev)', cmd: 'npm install -D milkee@latest' },
  ];

  return (
    <div className="w-full max-w-2xl mb-10">
      <div className="bg-coffee-dark text-milk rounded-lg p-6 shadow-inner text-left font-mono text-sm border border-coffee relative">
        
        <div className="space-y-6">
          {commands.map((item) => (
            <div key={item.id}>
              <p className="text-gray-400 mb-2 text-xs uppercase tracking-wider">{item.label}</p>
              <div className="flex items-center justify-between gap-4 bg-black/20 p-3 rounded-md border border-white/10">
                <div className="flex items-center gap-3 overflow-x-auto">
                  <span className="text-green-400 select-none">$</span>
                  <code className="whitespace-nowrap">{item.cmd}</code>
                </div>
                
                {/* コピーボタン */}
                <button
                  onClick={() => handleCopy(item.cmd, item.id)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs transition-colors shrink-0"
                  title="Copy to clipboard"
                >
                  {copiedId === item.id ? (
                    <>
                      <span className="text-green-400 font-bold">✓</span> Copied
                    </>
                  ) : (
                    <>
                      <span>📋</span> Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

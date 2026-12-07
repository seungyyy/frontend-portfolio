'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';

export function CopyEmailButton({ email, variant = 'pill' }: { email: string; variant?: 'pill' | 'link' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  if (variant === 'link') {
    return (
      <button type="button" onClick={copy} className="underline underline-offset-4 hover:text-accent cursor-pointer">
        {copied ? '복사됨 ✓' : email}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="px-3.5 py-2 rounded-xl border font-medium inline-flex items-center gap-2 cursor-pointer transition bg-pill border-pill-line text-pill-ink"
    >
      <Mail className="w-3.5 h-3.5 opacity-70" />
      <span>{email}</span>
      {copied ? (
        <span className="text-emerald-500 font-semibold inline-flex items-center gap-1">
          <Check className="w-3.5 h-3.5" /> 복사됨
        </span>
      ) : (
        <Copy className="w-3 h-3 opacity-50" />
      )}
    </button>
  );
}

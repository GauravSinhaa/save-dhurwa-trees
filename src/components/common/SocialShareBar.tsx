"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import {
  Share2,
  MessageCircle,
  Copy,
  Check,
} from "lucide-react";

const BASE_ORIGIN = "https://save-dhurwa-trees.vercel.app";

interface SocialShareBarProps {
  url?: string;
  title?: string;
  text?: string;
  variant?: "light" | "dark";
  labelEn?: string;
  labelHi?: string;
  compact?: boolean;
}

export const SocialShareBar: React.FC<SocialShareBarProps> = ({
  url,
  title = "Ranchi Civic & Lifestyle Hub",
  text = "Explore verified Ranchi civic updates, blood bank data, protected trees & Ranchi Lifestyle (including Nine Ponds opening soon in Chuttu):",
  variant = "light",
  labelEn = "Share:",
  labelHi = "शेयर करें:",
  compact = false,
}) => {
  const pathname = usePathname();
  const { language } = useLanguage();
  const isHi = language === "hi";
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);

  const shareUrl = url || `${BASE_ORIGIN}${pathname || "/"}`;

  useEffect(() => {
    setCanNativeShare(
      typeof navigator !== "undefined" && typeof navigator.share === "function"
    );
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${text} ${shareUrl}`.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    }
  };

  const handleNativeShare = async () => {
    if (!canNativeShare) return;
    try {
      await navigator.share({
        title,
        text,
        url: shareUrl,
      });
    } catch {
      // User cancelled native share sheet
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(text);
  const encodedFullWhatsapp = encodeURIComponent(`${text}\n\n${shareUrl}`);

  const isDark = variant === "dark";

  const pillClass = isDark
    ? "bg-white/10 hover:bg-white/20 text-white border border-white/20"
    : "bg-white hover:bg-emerald-50 text-gray-800 border border-gray-200 hover:border-emerald-300 shadow-xs";

  const sizeClass = compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs";

  const channels = [
    {
      name: "WhatsApp",
      href: `https://api.whatsapp.com/send?text=${encodedFullWhatsapp}`,
      accent: isDark
        ? "bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/40"
        : "bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200",
      icon: <MessageCircle className="w-3.5 h-3.5 shrink-0" />,
    },
    {
      name: "X",
      href: `https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`,
      accent: pillClass,
      icon: (
        <svg className="w-3.5 h-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      accent: isDark
        ? "bg-sky-500/20 hover:bg-sky-500/35 text-sky-200 border border-sky-400/35"
        : "bg-sky-50 hover:bg-sky-100 text-sky-800 border border-sky-200",
      icon: (
        <svg className="w-3.5 h-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.7V5c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2V11H7.5v3h2.7v8h3.3z" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      accent: pillClass,
      icon: (
        <svg className="w-3.5 h-3.5 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
          isDark ? "text-amber-200" : "text-gray-700"
        }`}
      >
        <Share2 className="w-3.5 h-3.5 shrink-0" />
        <span>{isHi ? labelHi : labelEn}</span>
      </span>

      {channels.map((ch) => (
        <a
          key={ch.name}
          href={ch.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${ch.name}`}
          className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors ${sizeClass} ${ch.accent}`}
        >
          {ch.icon}
          <span>{ch.name}</span>
        </a>
      ))}

      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors ${sizeClass} ${
          copied
            ? "bg-emerald-600 text-white border border-emerald-500"
            : pillClass
        }`}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 shrink-0" />
            <span>{isHi ? "लिंक कॉपी हुआ!" : "Copied!"}</span>
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5 shrink-0" />
            <span>{isHi ? "लिंक कॉपी करें" : "Copy Link"}</span>
          </>
        )}
      </button>

      {canNativeShare && (
        <button
          type="button"
          onClick={handleNativeShare}
          className={`inline-flex items-center gap-1.5 rounded-lg font-semibold transition-colors ${sizeClass} ${
            isDark
              ? "bg-amber-400/20 hover:bg-amber-400/35 text-amber-200 border border-amber-300/40"
              : "bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200"
          }`}
        >
          <Share2 className="w-3.5 h-3.5 shrink-0" />
          <span>{isHi ? "अन्य ऐप (Instagram/SMS)" : "More Apps"}</span>
        </button>
      )}
    </div>
  );
};

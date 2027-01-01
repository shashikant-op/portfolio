import React, { useState } from "react";
import { Check, Copy } from "lucide-react";

function renderInline(text, keyPrefix = "inline") {
  // Parses inline **bold**, *italic*, `code`, and [label](url) safely as React nodes.
  const regex =
    /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  const parts = String(text).split(regex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return (
        <em key={key} className="italic text-gray-200">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={key}
          className="px-1.5 py-0.5 mx-0.5 rounded-md bg-white/[0.08] border border-white/[0.1] text-blue-300 text-[0.9em] font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, label, rawUrl] = linkMatch;
      const safeUrl = /^(https?:\/\/|\/|#)/.test(rawUrl) ? rawUrl : "#";
      return (
        <a
          key={key}
          href={safeUrl}
          target={safeUrl.startsWith("http") ? "_blank" : undefined}
          rel={safeUrl.startsWith("http") ? "noreferrer" : undefined}
          className="text-blue-400 underline underline-offset-4 hover:text-purple-400 transition-colors"
        >
          {label}
        </a>
      );
    }
    return part;
  });
}

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be blocked in some contexts
    }
  };

  return (
    <div className="my-6 rounded-2xl border border-[#2b2b2b] bg-[#0a0a0d] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-[#2b2b2b] bg-white/[0.03]">
        <span className="text-[11px] uppercase tracking-widest text-gray-400 font-medium">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-400" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
      <pre className="p-4 overflow-x-auto text-sm leading-relaxed text-gray-200 font-mono">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default function MarkdownRenderer({ content = "" }) {
  const lines = String(content).replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith("```")) {
      const language = line.trim().slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push(
        <CodeBlock
          key={`code-${i}`}
          language={language}
          code={codeLines.join("\n")}
        />
      );
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      blocks.push(
        <hr key={`hr-${i}`} className="my-8 border-t border-[#2b2b2b]" />
      );
      i++;
      continue;
    }

    // Image ![alt](url)
    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch) {
      const [, alt, url] = imgMatch;
      blocks.push(
        <figure key={`img-${i}`} className="my-7">
          <img
            src={url}
            alt={alt}
            className="w-full rounded-2xl border border-[#2b2b2b] object-cover max-h-[480px]"
          />
          {alt && (
            <figcaption className="mt-2 text-xs text-gray-500 text-center">
              {alt}
            </figcaption>
          )}
        </figure>
      );
      i++;
      continue;
    }

    // Headings
    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${i}`}
          className="oswald-400 text-2xl sm:text-3xl tracking-wide text-white mt-9 mb-4 leading-tight"
        >
          {renderInline(line.slice(3), `h2-${i}`)}
        </h2>
      );
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push(
        <h3
          key={`h3-${i}`}
          className="text-lg sm:text-xl font-semibold text-gray-100 mt-7 mb-3"
        >
          {renderInline(line.slice(4), `h3-${i}`)}
        </h3>
      );
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(
        <h2
          key={`h1-${i}`}
          className="oswald-400 text-3xl sm:text-4xl tracking-wide text-white mt-10 mb-4 leading-tight"
        >
          {renderInline(line.slice(2), `h1-${i}`)}
        </h2>
      );
      i++;
      continue;
    }

    // Blockquote
    if (line.trim().startsWith("> ")) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith("> ")) {
        quoteLines.push(lines[i].trim().slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={`quote-${i}`}
          className="my-6 pl-5 py-3 border-l-2 border-purple-500 bg-white/[0.03] rounded-r-xl text-base sm:text-lg italic text-gray-200 leading-relaxed"
        >
          {renderInline(quoteLines.join(" "), `quote-${i}`)}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (/^[-*]\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ""));
        i++;
      }
      blocks.push(
        <ul
          key={`ul-${i}`}
          className="my-5 space-y-2.5 pl-5 list-disc marker:text-blue-400 text-gray-300 text-[15px] sm:text-base leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={`ul-${i}-${idx}`}>{renderInline(item, `uli-${i}-${idx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
        i++;
      }
      blocks.push(
        <ol
          key={`ol-${i}`}
          className="my-5 space-y-2.5 pl-5 list-decimal marker:text-purple-400 text-gray-300 text-[15px] sm:text-base leading-relaxed"
        >
          {items.map((item, idx) => (
            <li key={`ol-${i}-${idx}`}>{renderInline(item, `oli-${i}-${idx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Empty line
    if (!line.trim()) {
      i++;
      continue;
    }

    // Paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith("#") &&
      !lines[i].trim().startsWith("```") &&
      !lines[i].trim().startsWith("> ") &&
      !/^[-*]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^!\[([^\]]*)\]\(([^)]+)\)$/.test(lines[i].trim())
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    blocks.push(
      <p
        key={`p-${i}`}
        className="my-4 text-[15px] sm:text-[17px] text-gray-300 leading-[1.8] font-light"
      >
        {renderInline(paraLines.join(" "), `p-${i}`)}
      </p>
    );
  }

  return <div className="text-left max-w-none">{blocks}</div>;
}

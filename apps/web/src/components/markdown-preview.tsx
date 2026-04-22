"use client";

import { createElement, type ReactNode } from "react";
import { refractor } from "refractor/core";
import bash from "refractor/bash";
import clike from "refractor/clike";
import css from "refractor/css";
import javascript from "refractor/javascript";
import json from "refractor/json";
import jsx from "refractor/jsx";
import markup from "refractor/markup";
import tsx from "refractor/tsx";
import typescript from "refractor/typescript";

import {
  renderMarkdown,
  type MarkdownCodeBlock,
  type MarkdownBlock,
} from "@/lib/markdown";

const registeredLanguages = new Set<string>();

function registerLanguage(name: string, grammar: Parameters<typeof refractor.register>[0]) {
  if (registeredLanguages.has(name)) {
    return;
  }

  refractor.register(grammar);
  registeredLanguages.add(name);
}

registerLanguage("markup", markup);
registerLanguage("css", css);
registerLanguage("clike", clike);
registerLanguage("javascript", javascript);
registerLanguage("jsx", jsx);
registerLanguage("typescript", typescript);
registerLanguage("tsx", tsx);
registerLanguage("json", json);
registerLanguage("bash", bash);

type MarkdownPreviewProps = {
  content: string;
  className?: string;
};

type RefractorTextNode = {
  type: "text";
  value: string;
};

type RefractorElementNode = {
  type: "element";
  tagName: string;
  properties?: Record<string, unknown>;
  children?: RefractorNode[];
};

type RefractorRootNode = {
  type: "root";
  children?: RefractorNode[];
};

type RefractorNode = RefractorTextNode | RefractorElementNode | RefractorRootNode;

function getNodeProps(properties?: Record<string, unknown>) {
  if (!properties) {
    return undefined;
  }

  const props: Record<string, string | number | boolean> = {};

  for (const [key, value] of Object.entries(properties)) {
    if (key === "className") {
      if (Array.isArray(value)) {
        props.className = value.filter((item): item is string => typeof item === "string").join(" ");
      } else if (typeof value === "string") {
        props.className = value;
      }

      continue;
    }

    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      props[key] = value;
    }
  }

  return props;
}

function renderHighlightedNode(node: RefractorNode, key: string): ReactNode {
  if (node.type === "text") {
    return node.value;
  }

  const children = (node.children ?? []).map((child, index) =>
    renderHighlightedNode(child, `${key}-${index}`),
  );

  if (node.type === "root") {
    return children;
  }

  return createElement(node.tagName, { key, ...getNodeProps(node.properties) }, ...children);
}

function highlightCode(block: MarkdownCodeBlock) {
  if (!block.language) {
    return null;
  }

  try {
    const tree = refractor.highlight(block.rawCode, block.language) as RefractorRootNode;
    return tree.children ?? [];
  } catch {
    return null;
  }
}

function CodeBlockPreview({ block }: { block: MarkdownCodeBlock }) {
  const highlightedNodes = highlightCode(block);
  const languageLabel = block.rawLanguage ?? block.language;

  return (
    <div className="markdown-code-block">
      {languageLabel ? (
        <div className="markdown-code-block__header">{languageLabel}</div>
      ) : null}
      <pre className="markdown-code-block__pre">
        <code className={block.language ? `language-${block.language}` : undefined}>
          {highlightedNodes
            ? highlightedNodes.map((node, index) =>
                renderHighlightedNode(node, `code-${index}`),
              )
            : block.rawCode}
        </code>
      </pre>
    </div>
  );
}

function HtmlBlockPreview({ block }: { block: Extract<MarkdownBlock, { type: "html" }> }) {
  return <div className="contents" dangerouslySetInnerHTML={{ __html: block.html }} />;
}

export function MarkdownPreview({
  content,
  className,
}: MarkdownPreviewProps) {
  const blocks = renderMarkdown(content);
  const previewClasses = [
    "markdown-preview text-[var(--text-main)]",
    "[&_a]:font-medium [&_a]:text-[var(--accent)] [&_a]:underline [&_a]:underline-offset-4",
    "[&_blockquote]:rounded-[24px] [&_blockquote]:border-l-4 [&_blockquote]:border-[var(--accent)] [&_blockquote]:bg-[var(--accent-soft)] [&_blockquote]:px-5 [&_blockquote]:py-4",
    "[&_blockquote_p:last-child]:mb-0",
    "[&_code]:rounded-xl [&_code]:bg-[var(--surface-2)] [&_code]:px-2 [&_code]:py-1 [&_code]:font-[ui-monospace,SFMono-Regular,monospace] [&_code]:text-[0.92em]",
    "[&_details]:rounded-[24px] [&_details]:border [&_details]:border-[var(--border-soft)] [&_details]:bg-[var(--surface-1)] [&_details]:px-5 [&_details]:py-4",
    "[&_details>summary]:cursor-pointer [&_details>summary]:font-semibold",
    "[&_em]:italic",
    "[&_h1]:mb-4 [&_h1]:text-3xl [&_h1]:font-semibold [&_h1]:tracking-[-0.03em]",
    "[&_h2]:mb-4 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:tracking-[-0.03em]",
    "[&_h3]:mb-3 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:tracking-[-0.02em]",
    "[&_h4]:mb-3 [&_h4]:mt-5 [&_h4]:text-lg [&_h4]:font-semibold",
    "[&_hr]:my-6 [&_hr]:border-0 [&_hr]:border-t [&_hr]:border-[var(--border-soft)]",
    "[&_img]:max-h-[420px] [&_img]:rounded-[24px] [&_img]:border [&_img]:border-[var(--border-soft)] [&_img]:object-cover",
    "[&_kbd]:rounded-lg [&_kbd]:border [&_kbd]:border-[var(--border-strong)] [&_kbd]:bg-[var(--surface-0)] [&_kbd]:px-2 [&_kbd]:py-1 [&_kbd]:font-[ui-monospace,SFMono-Regular,monospace] [&_kbd]:text-xs [&_kbd]:font-semibold",
    "[&_li]:text-sm [&_li]:leading-7 [&_li]:text-[var(--text-main)]",
    "[&_mark]:rounded-md [&_mark]:bg-[color:rgba(250,204,21,0.3)] [&_mark]:px-1 [&_mark]:text-[inherit]",
    "[&_ol]:mb-5 [&_ol]:ml-6 [&_ol]:list-decimal [&_ol]:space-y-2",
    "[&_p]:mb-5 [&_p]:text-sm [&_p]:leading-7 [&_p]:text-[var(--text-main)]",
    "[&_pre]:mb-5 [&_pre]:overflow-x-auto [&_pre]:rounded-[24px] [&_pre]:border [&_pre]:border-[var(--border-soft)] [&_pre]:bg-[var(--surface-0)] [&_pre]:p-5",
    "[&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-sm [&_pre_code]:leading-7",
    "[&_strong]:font-semibold",
    "[&_sub]:text-[0.75em] [&_sub]:align-sub",
    "[&_sup]:text-[0.75em] [&_sup]:align-super",
    "[&_ul]:mb-5 [&_ul]:ml-6 [&_ul]:list-disc [&_ul]:space-y-2",
    className ?? "",
  ].join(" ");

  return (
    <div className={previewClasses}>
      {blocks.map((block, index) =>
        block.type === "code" ? (
          <CodeBlockPreview key={`code-${index}`} block={block} />
        ) : (
          <HtmlBlockPreview key={`html-${index}`} block={block} />
        ),
      )}
    </div>
  );
}

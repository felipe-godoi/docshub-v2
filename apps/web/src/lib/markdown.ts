const SUPPORTED_INLINE_TAGS = ["mark", "kbd", "sup", "sub", "summary", "a"] as const;

const CODE_LANGUAGE_ALIASES = {
  bash: "bash",
  css: "css",
  html: "markup",
  js: "javascript",
  jsx: "jsx",
  json: "json",
  shell: "bash",
  sh: "bash",
  ts: "typescript",
  tsx: "tsx",
  typescript: "typescript",
  javascript: "javascript",
  zsh: "bash",
} as const;

export type MarkdownHtmlBlock = {
  type: "html";
  html: string;
};

export type MarkdownCodeBlock = {
  type: "code";
  language: RegisteredCodeLanguage | null;
  rawCode: string;
  rawLanguage: string | null;
};

export type MarkdownBlock = MarkdownHtmlBlock | MarkdownCodeBlock;

export type RegisteredCodeLanguage =
  | "bash"
  | "css"
  | "javascript"
  | "json"
  | "jsx"
  | "markup"
  | "tsx"
  | "typescript";

function createSupportedInlineHtmlPattern() {
  return /<br\s*\/?>|<img\b[^>]*\/?>|<(mark|kbd|sup|sub|summary|a)\b[^>]*>[\s\S]*?<\/\1>/gi;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeHtmlAttribute(value: string) {
  return escapeHtml(value).replaceAll("`", "&#96;");
}

function buildToken(prefix: string, index: number) {
  return `@@${prefix}_${index}@@`;
}

function restoreTokens(value: string, tokens: Map<string, string>) {
  let restored = value;

  for (const [token, html] of tokens.entries()) {
    restored = restored.split(token).join(html);
  }

  return restored;
}

function parseAttributes(segment: string) {
  const attributes: Record<string, string | boolean> = {};
  const openTagMatch = segment.match(/^<([a-z0-9]+)\b([^>]*)>/i);

  if (!openTagMatch) {
    return attributes;
  }

  const attributeSource = openTagMatch[2];
  const attributePattern =
    /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

  for (const match of attributeSource.matchAll(attributePattern)) {
    const [, key, doubleQuoted, singleQuoted, bare] = match;

    if (!key || key === openTagMatch[1]) {
      continue;
    }

    const normalizedKey = key.toLowerCase();
    const value = doubleQuoted ?? singleQuoted ?? bare;

    attributes[normalizedKey] = value ?? true;
  }

  return attributes;
}

function sanitizeUrl(value: string, type: "link" | "image") {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (type === "link" && /^(mailto:|tel:)/i.test(trimmed)) {
    return trimmed;
  }

  if (/^(\/|\.\/|\.\.\/|#)/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

function sanitizeTextWithLineBreaks(value: string) {
  return escapeHtml(value).replace(/\n/g, "<br />");
}

function sanitizeInlineHtmlSegment(segment: string): string {
  const trimmed = segment.trim();

  if (!trimmed) {
    return "";
  }

  if (/^<br\s*\/?>$/i.test(trimmed)) {
    return "<br />";
  }

  if (/^<img\b/i.test(trimmed)) {
    const attributes = parseAttributes(trimmed);
    const source =
      typeof attributes.src === "string"
        ? sanitizeUrl(attributes.src, "image")
        : null;

    if (!source) {
      return escapeHtml(trimmed);
    }

    const alt = typeof attributes.alt === "string" ? attributes.alt : "";
    const title =
      typeof attributes.title === "string"
        ? ` title="${escapeHtmlAttribute(attributes.title)}"`
        : "";

    return `<img src="${escapeHtmlAttribute(source)}" alt="${escapeHtmlAttribute(alt)}"${title} />`;
  }

  const pairTagMatch = trimmed.match(
    /^<(mark|kbd|sup|sub|summary|a)\b[^>]*>([\s\S]*)<\/\1>$/i,
  );

  if (!pairTagMatch) {
    return escapeHtml(trimmed);
  }

  const tagName = pairTagMatch[1].toLowerCase();
  const inner = pairTagMatch[2];

  if (!SUPPORTED_INLINE_TAGS.includes(tagName as (typeof SUPPORTED_INLINE_TAGS)[number])) {
    return escapeHtml(trimmed);
  }

  if (tagName === "a") {
    const attributes = parseAttributes(trimmed);
    const href =
      typeof attributes.href === "string"
        ? sanitizeUrl(attributes.href, "link")
        : null;

    if (!href) {
      return escapeHtml(trimmed);
    }

    const title =
      typeof attributes.title === "string"
        ? ` title="${escapeHtmlAttribute(attributes.title)}"`
        : "";

    return `<a href="${escapeHtmlAttribute(href)}"${title} target="_blank" rel="noreferrer">${sanitizeSupportedInlineHtml(inner)}</a>`;
  }

  return `<${tagName}>${sanitizeSupportedInlineHtml(inner)}</${tagName}>`;
}

function sanitizeSupportedInlineHtml(value: string) {
  let result = "";
  let lastIndex = 0;

  for (const match of value.matchAll(createSupportedInlineHtmlPattern())) {
    const startIndex = match.index ?? 0;

    result += sanitizeTextWithLineBreaks(value.slice(lastIndex, startIndex));
    result += sanitizeInlineHtmlSegment(match[0]);
    lastIndex = startIndex + match[0].length;
  }

  result += sanitizeTextWithLineBreaks(value.slice(lastIndex));
  return result;
}

function normalizeCodeLanguage(language: string | null | undefined): RegisteredCodeLanguage | null {
  if (!language) {
    return null;
  }

  const normalizedKey = language.trim().toLowerCase();

  if (!normalizedKey) {
    return null;
  }

  return CODE_LANGUAGE_ALIASES[normalizedKey as keyof typeof CODE_LANGUAGE_ALIASES] ?? null;
}

function renderCodeBlockToHtml(block: MarkdownCodeBlock) {
  const languageAttribute = block.rawLanguage
    ? ` data-lang="${escapeHtmlAttribute(block.rawLanguage)}"`
    : "";

  return `<pre><code${languageAttribute}>${escapeHtml(block.rawCode)}</code></pre>`;
}

function renderBlocksToHtml(blocks: MarkdownBlock[]) {
  return blocks
    .map((block) =>
      block.type === "html" ? block.html : renderCodeBlockToHtml(block),
    )
    .join("\n");
}

function isCodeFence(line: string) {
  return /^```/.test(line.trim());
}

function isHorizontalRule(line: string) {
  return /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line);
}

function isHeading(line: string) {
  return /^#{1,6}\s+/.test(line.trim());
}

function isBlockquote(line: string) {
  return /^>\s?/.test(line.trim());
}

function isListLine(line: string) {
  return /^(\s*)([-+*]|\d+\.)\s+/.test(line);
}

function isDetailsStart(line: string) {
  return /^<details\b/i.test(line.trim());
}

function isStandaloneSupportedHtml(line: string) {
  const trimmed = line.trim();

  if (!trimmed) {
    return false;
  }

  return (
    /^<img\b[^>]*\/?>$/i.test(trimmed) ||
    /^<br\s*\/?>$/i.test(trimmed) ||
    /^<(mark|kbd|sup|sub|summary|a)\b[^>]*>[\s\S]*<\/\1>$/i.test(trimmed)
  );
}

function shouldStopParagraph(line: string) {
  return (
    !line.trim() ||
    isCodeFence(line) ||
    isHeading(line) ||
    isHorizontalRule(line) ||
    isBlockquote(line) ||
    isListLine(line) ||
    isDetailsStart(line) ||
    isStandaloneSupportedHtml(line)
  );
}

function sanitizeLinkToken(
  label: string,
  href: string,
  title?: string,
  image = false,
) {
  const safeUrl = sanitizeUrl(href, image ? "image" : "link");

  if (!safeUrl) {
    return image
      ? escapeHtml(`![${label}](${href})`)
      : escapeHtml(`[${label}](${href})`);
  }

  const safeTitle = title
    ? ` title="${escapeHtmlAttribute(title)}"`
    : "";

  if (image) {
    return `<img src="${escapeHtmlAttribute(safeUrl)}" alt="${escapeHtmlAttribute(label)}"${safeTitle} />`;
  }

  return `<a href="${escapeHtmlAttribute(safeUrl)}"${safeTitle} target="_blank" rel="noreferrer">${escapeHtml(label)}</a>`;
}

function transformInlineMarkdown(content: string) {
  const htmlTokens = new Map<string, string>();
  let nextContent = content;
  let htmlIndex = 0;

  nextContent = nextContent.replace(
    createSupportedInlineHtmlPattern(),
    (segment) => {
      const token = buildToken("HTML", htmlIndex);
      htmlTokens.set(token, sanitizeInlineHtmlSegment(segment));
      htmlIndex += 1;
      return token;
    },
  );

  const codeTokens = new Map<string, string>();
  let codeIndex = 0;

  nextContent = nextContent.replace(/`([^`\n]+)`/g, (_, codeContent: string) => {
    const token = buildToken("CODE", codeIndex);
    codeTokens.set(token, `<code>${escapeHtml(codeContent)}</code>`);
    codeIndex += 1;
    return token;
  });

  const mediaTokens = new Map<string, string>();
  let mediaIndex = 0;

  nextContent = nextContent.replace(
    /!\[([^\]]*)\]\((\S+?)(?:\s+"([^"]*)")?\)/g,
    (_, alt: string, src: string, title?: string) => {
      const token = buildToken("MEDIA", mediaIndex);
      mediaTokens.set(token, sanitizeLinkToken(alt, src, title, true));
      mediaIndex += 1;
      return token;
    },
  );

  nextContent = nextContent.replace(
    /\[([^\]]+)\]\((\S+?)(?:\s+"([^"]*)")?\)/g,
    (_, label: string, href: string, title?: string) => {
      const token = buildToken("MEDIA", mediaIndex);
      mediaTokens.set(token, sanitizeLinkToken(label, href, title));
      mediaIndex += 1;
      return token;
    },
  );

  let html = escapeHtml(nextContent);

  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/__([^_]+)__/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^\*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
  html = html.replace(/(^|[^_])_([^_\n]+)_(?!_)/g, "$1<em>$2</em>");
  html = html.replace(/\n/g, "<br />");

  html = restoreTokens(html, htmlTokens);
  html = restoreTokens(html, codeTokens);
  html = restoreTokens(html, mediaTokens);

  return html;
}

function stripSingleParagraph(html: string) {
  const trimmed = html.trim();

  if (
    trimmed.startsWith("<p>") &&
    trimmed.endsWith("</p>") &&
    !trimmed.slice(3, -4).includes("</p>")
  ) {
    return trimmed.slice(3, -4);
  }

  return trimmed;
}

function renderList(lines: string[], startIndex: number) {
  const startLine = lines[startIndex];
  const ordered = /^\s*\d+\.\s+/.test(startLine);
  const listTag = ordered ? "ol" : "ul";
  const items: string[] = [];
  const itemPattern = ordered ? /^\s*\d+\.\s+(.*)$/ : /^\s*[-+*]\s+(.*)$/;
  let index = startIndex;

  while (index < lines.length) {
    const line = lines[index];
    const itemMatch = line.match(itemPattern);

    if (!itemMatch) {
      break;
    }

    const itemLines = [itemMatch[1]];
    index += 1;

    while (index < lines.length) {
      const nextLine = lines[index];

      if (!nextLine.trim()) {
        break;
      }

      if (itemPattern.test(nextLine) || shouldStopParagraph(nextLine)) {
        break;
      }

      if (/^\s{2,}\S/.test(nextLine)) {
        itemLines.push(nextLine.trim());
        index += 1;
        continue;
      }

      break;
    }

    const itemHtml = renderMarkdownToHtml(itemLines.join("\n"));
    items.push(`<li>${stripSingleParagraph(itemHtml)}</li>`);
  }

  return {
    block: {
      type: "html",
      html: `<${listTag}>${items.join("")}</${listTag}>`,
    } satisfies MarkdownHtmlBlock,
    nextIndex: index,
  };
}

function renderBlockquote(lines: string[], startIndex: number) {
  const quoteLines: string[] = [];
  let index = startIndex;

  while (index < lines.length) {
    const line = lines[index];

    if (!line.trim()) {
      quoteLines.push("");
      index += 1;
      continue;
    }

    const match = line.match(/^>\s?(.*)$/);

    if (!match) {
      break;
    }

    quoteLines.push(match[1]);
    index += 1;
  }

  return {
    block: {
      type: "html",
      html: `<blockquote>${renderMarkdownToHtml(quoteLines.join("\n"))}</blockquote>`,
    } satisfies MarkdownHtmlBlock,
    nextIndex: index,
  };
}

function renderDetailsBlock(lines: string[], startIndex: number) {
  const collectedLines: string[] = [];
  let index = startIndex;
  let depth = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (/<details\b/i.test(line)) {
      depth += (line.match(/<details\b/gi) ?? []).length;
    }

    if (/<\/details>/i.test(line)) {
      depth -= (line.match(/<\/details>/gi) ?? []).length;
    }

    collectedLines.push(line);
    index += 1;

    if (depth <= 0 && collectedLines.length > 0) {
      break;
    }
  }

  return {
    block: {
      type: "html",
      html: sanitizeDetailsBlock(collectedLines.join("\n")),
    } satisfies MarkdownHtmlBlock,
    nextIndex: index,
  };
}

function sanitizeDetailsBlock(block: string) {
  const trimmed = block.trim();
  const match = trimmed.match(/^<details\b([^>]*)>([\s\S]*)<\/details>$/i);

  if (!match) {
    return escapeHtml(trimmed);
  }

  const attributes = parseAttributes(trimmed);
  const openAttribute = attributes.open === true ? " open" : "";
  let inner = match[2].trim();
  let summaryHtml = "";
  const summaryMatch = inner.match(/^<summary\b[^>]*>[\s\S]*?<\/summary>/i);

  if (summaryMatch) {
    summaryHtml = sanitizeInlineHtmlSegment(summaryMatch[0]);
    inner = inner.slice(summaryMatch[0].length).trim();
  }

  const contentHtml = inner ? renderMarkdownToHtml(inner) : "";

  return `<details${openAttribute}>${summaryHtml}${contentHtml}</details>`;
}

export function renderMarkdown(markdown: string): MarkdownBlock[] {
  const normalized = markdown.replace(/\r\n?/g, "\n");
  const lines = normalized.split("\n");
  const blocks: MarkdownBlock[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    if (isCodeFence(line)) {
      const fenceMatch = trimmed.match(/^```([^\s`]+)?/);
      const rawLanguage = fenceMatch?.[1]?.trim() || null;
      const codeLines: string[] = [];
      index += 1;

      while (index < lines.length && !isCodeFence(lines[index])) {
        codeLines.push(lines[index]);
        index += 1;
      }

      if (index < lines.length) {
        index += 1;
      }

      blocks.push({
        type: "code",
        language: normalizeCodeLanguage(rawLanguage),
        rawCode: codeLines.join("\n"),
        rawLanguage,
      });
      continue;
    }

    if (isDetailsStart(line)) {
      const detailsBlock = renderDetailsBlock(lines, index);
      blocks.push(detailsBlock.block);
      index = detailsBlock.nextIndex;
      continue;
    }

    if (isHeading(line)) {
      const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);

      if (headingMatch) {
        const level = headingMatch[1].length;
        blocks.push({
          type: "html",
          html: `<h${level}>${transformInlineMarkdown(headingMatch[2])}</h${level}>`,
        });
      }

      index += 1;
      continue;
    }

    if (isHorizontalRule(line)) {
      blocks.push({
        type: "html",
        html: "<hr />",
      });
      index += 1;
      continue;
    }

    if (isBlockquote(line)) {
      const blockquote = renderBlockquote(lines, index);
      blocks.push(blockquote.block);
      index = blockquote.nextIndex;
      continue;
    }

    if (isListLine(line)) {
      const list = renderList(lines, index);
      blocks.push(list.block);
      index = list.nextIndex;
      continue;
    }

    if (isStandaloneSupportedHtml(line)) {
      blocks.push({
        type: "html",
        html: sanitizeSupportedInlineHtml(trimmed),
      });
      index += 1;
      continue;
    }

    const paragraphLines = [line];
    index += 1;

    while (index < lines.length && !shouldStopParagraph(lines[index])) {
      paragraphLines.push(lines[index]);
      index += 1;
    }

    blocks.push({
      type: "html",
      html: `<p>${transformInlineMarkdown(paragraphLines.join("\n"))}</p>`,
    });
  }

  return blocks;
}

export function renderMarkdownToHtml(markdown: string) {
  return renderBlocksToHtml(renderMarkdown(markdown));
}

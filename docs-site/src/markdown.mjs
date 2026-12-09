/**
 * Minimal Markdown-to-HTML renderer for the docs site.
 * Zero-dependency, and only handles the constructs used by the docs content:
 * headings, paragraphs, unordered lists, pipe tables, `inline code`, links,
 * fenced code blocks, <strong> and <em>.
 * Escapes HTML in source text so pattern content cannot inject markup.
 */

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escape first, then turn `code`, [text](href), **strong** and *em* back into markup.
 * A single pass so `*` inside inline code is not mistaken for emphasis. */
const inline = (text) =>
  escapeHtml(text).replace(
    /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g,
    (_, code, linkText, linkHref, strong, em) =>
      code !== undefined
        ? `<code>${code}</code>`
        : linkText !== undefined
          ? `<a href="${/^(https?:|mailto:|\/|#|\.)/i.test(linkHref) ? linkHref : '#'}">${linkText}</a>`
          : strong !== undefined
            ? `<strong>${strong}</strong>`
            : `<em>${em}</em>`,
  );

const cells = (line) => line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function markdownToHtml(markdown) {
  const blocks = [];
  let list = null;
  let paragraph = [];
  let table = null;
  let code = null;

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const flushTable = () => {
    if (table) {
      const [head, , ...rows] = table;
      blocks.push(
        `<div class="table-scroll"><table><thead><tr>${cells(head).map((c) => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${cells(r).map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table></div>`,
      );
      table = null;
    }
  };
  const flushList = () => {
    if (list) {
      blocks.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join('\n')}</ul>`);
      list = null;
    }
  };

  for (const rawLine of markdown.split('\n')) {
    const line = rawLine.trim();
    if (code) {
      if (line === '```') {
        blocks.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
        code = null;
      } else {
        code.push(rawLine);
      }
      continue;
    }
    if (line.startsWith('```')) {
      flushParagraph();
      flushList();
      flushTable();
      code = [];
      continue;
    }
    if (line.startsWith('|')) {
      flushParagraph();
      flushList();
      (table ??= []).push(line);
      continue;
    }
    flushTable();
    if (!line) {
      flushParagraph();
      flushList();
    } else if (line.startsWith('### ')) {
      flushParagraph();
      flushList();
      blocks.push(`<h3>${inline(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      flushParagraph();
      flushList();
      blocks.push(`<h2>${inline(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      flushParagraph();
      flushList();
      blocks.push(`<h1>${inline(line.slice(2))}</h1>`);
    } else if (line.startsWith('- ')) {
      flushParagraph();
      (list ??= []).push(line.slice(2));
    } else {
      flushList();
      paragraph.push(line);
    }
  }
  flushParagraph();
  flushList();
  flushTable();
  if (code?.length) blocks.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
  return blocks.join('\n');
}

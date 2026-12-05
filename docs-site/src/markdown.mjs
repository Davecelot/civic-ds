/**
 * Minimal Markdown-to-HTML renderer for the docs site.
 * Zero-dependency, and only handles the constructs used by the pattern READMEs:
 * h1/h2 headings, paragraphs, unordered lists, `inline code`, links, and <em>.
 * Escapes HTML in source text so pattern content cannot inject markup.
 */

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Escape first, then turn `code`, [text](href) and *em* back into markup.
 * A single pass so `*` inside inline code is not mistaken for emphasis. */
const inline = (text) =>
  escapeHtml(text).replace(
    /`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)|\*([^*]+)\*/g,
    (_, code, linkText, linkHref, em) =>
      code !== undefined
        ? `<code>${code}</code>`
        : linkText !== undefined
          ? `<a href="${linkHref}">${linkText}</a>`
          : `<em>${em}</em>`,
  );

export function markdownToHtml(markdown) {
  const blocks = [];
  let list = null;
  let paragraph = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      blocks.push(`<p>${inline(paragraph.join(' '))}</p>`);
      paragraph = [];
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
  return blocks.join('\n');
}

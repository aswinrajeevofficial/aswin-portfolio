import { marked } from 'marked';

const escapeHtml = (value: string) =>
  value.replace(/[&<>]/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[char] ?? char);

const renderer = new marked.Renderer();
// Descriptions are trusted config today, but raw HTML in Markdown is escaped so
// the output stays safe if that content ever comes from outside the repo.
renderer.html = ({ text }) => escapeHtml(text);

export function renderMarkdown(value: string) {
  return marked.parse(value, { async: false, renderer });
}

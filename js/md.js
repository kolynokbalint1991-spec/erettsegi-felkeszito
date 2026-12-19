// Egyszerű Markdown-megjelenítő a tananyagokhoz (címek, listák, táblázatok, kiemelt dobozok, ábrák).
import { esc } from './util.js';
import { DIAGRAMS } from './diagrams.js';

const BOX_TITLES = { tip: '💡 Jó tudni', info: 'ℹ️ Fontos', ok: '✅ Összefoglalva', warn: '⚠️ Gyakori hiba', ex: '✏️ Kidolgozott példa', exam: '🎓 Így jöhet az érettségin', mem: '🧠 Így jegyezd meg' };

export function inline(s) {
  if (s == null) return '';
  // Előbb a kódrészleteket védjük le (pl. Excel: `=$A$1`), csak utána keressük a képleteket.
  const codes = [];
  let t = String(s).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0001${codes.length - 1}\u0001`; });
  const math = [];
  t = t.replace(/\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g, m => { math.push(m); return `\u0000${math.length - 1}\u0000`; });
  t = esc(t);
  t = t.replace(/\[\[en:([^\]]+)\]\]/g, (_, en) => `<span class="en" lang="en">${en}</span><button type="button" class="speak" data-speak="${en.replace(/"/g, '&quot;')}" aria-label="Felolvasás angolul">🔊</button>`);
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, '$1<em>$2</em>');
  t = t.replace(/\[([^\]]+)\]\((https?:[^)\s]+|#[^)\s]*|assets\/[^)\s]+)\)/g, (_, txt, url) => {
    const ext = url.startsWith('http');
    return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ''}${url.startsWith('assets/') ? ' download' : ''}>${txt}</a>`;
  });
  t = t.replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${esc(codes[+i])}</code>`);
  t = t.replace(/\u0000(\d+)\u0000/g, (_, i) => esc(math[+i]));
  return t;
}

export function md(src) {
  if (!src) return '';
  const lines = String(src).replace(/\r/g, '').split('\n');
  let out = '', i = 0;
  const para = [];
  const flush = () => { if (para.length) { out += `<p>${inline(para.join(' '))}</p>`; para.length = 0; } };
  while (i < lines.length) {
    const line = lines[i];
    const tr = line.trim();
    if (!tr) { flush(); i++; continue; }
    // kódblokk
    if (tr.startsWith('```')) {
      flush(); const lang = tr.slice(3).trim(); const buf = []; i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) buf.push(lines[i++]);
      i++; out += `<pre${lang ? ` data-lang="${esc(lang)}"` : ''}><code>${esc(buf.join('\n'))}</code></pre>`; continue;
    }
    // ábra
    let m = tr.match(/^@@(\w+)\s*(\{.*\})?\s*$/);
    if (m) {
      flush();
      try { const fn = DIAGRAMS[m[1]]; const arg = m[2] ? JSON.parse(m[2]) : {}; out += fn ? fn(arg) : ''; }
      catch (e) { console.warn('Ábra hiba', m[1], e); }
      i++; continue;
    }
    // dobozok
    m = tr.match(/^:::(\w+)\s*(.*)$/);
    if (m) {
      flush(); const kind = m[1]; const title = m[2]; const buf = []; i++;
      let depth = 0;
      while (i < lines.length) {
        const l = lines[i].trim();
        if (/^:::\w+/.test(l)) depth++;
        else if (l === ':::') { if (depth === 0) break; depth--; }
        buf.push(lines[i]); i++;
      }
      i++;
      if (kind === 'poem') out += `<div class="poem">${inline(buf.join('\n'))}${title ? `<div class="tiny muted" style="font-style:normal;margin-top:6px">${inline(title)}</div>` : ''}</div>`;
      else {
        const cls = kind === 'exam' ? 'info' : kind === 'mem' ? 'ok' : kind;
        const ttl = title || BOX_TITLES[kind] || '';
        out += `<div class="box ${esc(cls)}">${ttl ? `<span class="box-title">${inline(ttl)}</span>` : ''}${md(buf.join('\n'))}</div>`;
      }
      continue;
    }
    m = tr.match(/^(#{1,4})\s+(.*)$/);
    if (m) { flush(); const n = Math.min(4, m[1].length + 1); out += `<h${n}>${inline(m[2])}</h${n}>`; i++; continue; }
    if (tr.startsWith('|')) {
      flush(); const rows = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++].trim());
      const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim());
      let html = '<div class="tblwrap"><table>';
      let body = rows;
      if (rows.length > 1 && /^\|?\s*:?-{2,}/.test(rows[1])) {
        html += '<thead><tr>' + cells(rows[0]).map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead>';
        body = rows.slice(2);
      }
      html += '<tbody>' + body.map(r => '<tr>' + cells(r).map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
      out += html; continue;
    }
    if (/^[-*]\s+/.test(tr)) {
      flush(); let html = '<ul>';
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { html += `<li>${inline(lines[i].trim().replace(/^[-*]\s+/, ''))}</li>`; i++; }
      out += html + '</ul>'; continue;
    }
    if (/^\d+[.)]\s+/.test(tr)) {
      flush(); let html = '<ol>';
      while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) { html += `<li>${inline(lines[i].trim().replace(/^\d+[.)]\s+/, ''))}</li>`; i++; }
      out += html + '</ol>'; continue;
    }
    if (tr.startsWith('>')) {
      flush(); const buf = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) buf.push(lines[i++].trim().replace(/^>\s?/, ''));
      out += `<blockquote>${inline(buf.join(' '))}</blockquote>`; continue;
    }
    para.push(tr); i++;
  }
  flush();
  return out;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderInline(text: string): string {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
}

export function renderGuideMarkdown(markdown: string): string {
  const lines = markdown.trim().split('\n')
  const html: string[] = []
  let i = 0

  while (i < lines.length) {
    const line = lines[i]!.trim()

    if (!line) {
      i++
      continue
    }

    // Markdown table block
    if (line.startsWith('|') && i + 1 < lines.length && lines[i + 1]!.trim().startsWith('|---')) {
      const headers = line
        .split('|')
        .slice(1, -1)
        .map(cell => `<th>${renderInline(cell.trim())}</th>`)
        .join('')
      i += 2

      const rows: string[] = []
      while (i < lines.length && lines[i]!.trim().startsWith('|')) {
        const cols = lines[i]!
          .trim()
          .split('|')
          .slice(1, -1)
          .map(cell => `<td>${renderInline(cell.trim())}</td>`)
          .join('')
        rows.push(`<tr>${cols}</tr>`)
        i++
      }

      html.push(
        `<div class="spec-table-wrap"><table class="spec-table"><thead><tr>${headers}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`
      )
      continue
    }

    // Headings
    if (line.startsWith('### ')) {
      html.push(`<h3>${renderInline(line.slice(4))}</h3>`)
      i++
      continue
    }
    if (line.startsWith('## ')) {
      html.push(`<h2>${renderInline(line.slice(3))}</h2>`)
      i++
      continue
    }

    // Unordered list
    if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i]!.trim().startsWith('- ')) {
        items.push(`<li>${renderInline(lines[i]!.trim().slice(2))}</li>`)
        i++
      }
      html.push(`<ul>${items.join('')}</ul>`)
      continue
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = []
      while (i < lines.length && /^\d+\.\s+/.test(lines[i]!.trim())) {
        items.push(`<li>${renderInline(lines[i]!.trim().replace(/^\d+\.\s+/, ''))}</li>`)
        i++
      }
      html.push(`<ol>${items.join('')}</ol>`)
      continue
    }

    // Paragraph
    html.push(`<p>${renderInline(line)}</p>`)
    i++
  }

  return html.join('\n')
}

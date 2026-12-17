function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function decodeEntities(str) {
  return str
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'");
}

function cleanArtifacts(raw) {
  return raw
    // Strip rich-text editor copy/paste metadata attributes
    .replace(/\sdata-(?:lfile-[a-z-]+|pm-[a-z-]+)="[^"]*"/gi, '')
    // Remove PDF page-break headers accidentally pasted into the document
    .replace(/(?:&nbsp;|\s)*Page\s+\d+\s+ANGEL\s+PARTNER(?:\s|&nbsp;|•|&#8226;)*PRIVACY\s+POLICY(?:\s|&nbsp;)*/gi, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/&nbsp;/gi, ' ');
}

function splitIntoParagraphs(text) {
  const sentences = text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  if (!sentences || sentences.length <= 3) {
    return `<p>${escapeHtml(text.trim())}</p>`;
  }
  const chunks = [];
  for (let i = 0; i < sentences.length; i += 3) {
    const chunk = sentences.slice(i, i + 3).join('').trim();
    if (chunk) chunks.push(`<p>${escapeHtml(chunk)}</p>`);
  }
  return chunks.join('');
}

function formatSectionBody(bodyText) {
  const text = bodyText.replace(/\s+/g, ' ').trim();
  if (!text) return '';

  // Detect multiple "Label: details..." entries (e.g. Section 2 & Section 3)
  const labelPattern = /(?:^|\.\s+|\s)(?=(?:Legal entity \/ proprietor name|Registered or principal address|Privacy \/ support email|Telephone|Grievance Officer \/ privacy contact|Account and identity data|Professional and business data|CRM and prospect data|Reward and transaction data|Technical and usage data|Support and communication data):)/g;
  const parts = text.split(labelPattern).map((p) => p.trim()).filter(Boolean);

  if (parts.length >= 2) {
    const items = [];
    const trailing = [];

    for (const part of parts) {
      const colonIdx = part.indexOf(':');
      if (colonIdx > 0 && colonIdx < 60) {
        const label = part.slice(0, colonIdx + 1).trim();
        const rest = part.slice(colonIdx + 1).trim();
        items.push(`<li><strong>${escapeHtml(label)}</strong> ${escapeHtml(rest)}</li>`);
      } else {
        trailing.push(splitIntoParagraphs(part));
      }
    }

    if (items.length >= 2) {
      return `<ul>${items.join('')}</ul>${trailing.join('')}`;
    }
  }

  return splitIntoParagraphs(text);
}

function formatPlainLegalText(rawText) {
  const normalized = decodeEntities(rawText.replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

  // Split on numbered headings: "1. Title ...", "2. Title ...", etc.
  const headingRegex = /(?:^|\s)(\d{1,2}\.\s+[A-Z][^.!?\n]{1,65}?)\s+(?=(?:This|We|The|Some|Subject|Please|Angel|Legal|Account|If|You|Our|In|To|For|Where|When|All|Any|No|Users)\b|[A-Z][A-Za-z /\-]{2,45}:)/g;

  const matches = [];
  let m;
  while ((m = headingRegex.exec(normalized)) !== null) {
    matches.push({
      start: m.index,
      bodyStart: headingRegex.lastIndex,
      heading: m[1].trim(),
    });
  }

  if (matches.length < 2) {
    return splitIntoParagraphs(normalized);
  }

  const out = [];
  const preamble = normalized.slice(0, matches[0].start).trim();
  if (preamble) {
    const metaParts = preamble.split('|').map((s) => s.trim()).filter(Boolean);
    if (metaParts.length > 1) {
      out.push(
        `<div class="legal-meta">${metaParts
          .map((p) => `<span>${escapeHtml(p)}</span>`)
          .join('')}</div>`
      );
    } else {
      out.push(`<p>${escapeHtml(preamble)}</p>`);
    }
  }

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const nextStart = i + 1 < matches.length ? matches[i + 1].start : normalized.length;
    const body = normalized.slice(cur.bodyStart, nextStart).trim();

    out.push('<section class="legal-section">');
    out.push(`<h2>${escapeHtml(cur.heading)}</h2>`);
    out.push(formatSectionBody(body));
    out.push('</section>');
  }

  return out.join('');
}

export function formatLegalHtml(rawHtml = '') {
  if (!rawHtml || typeof rawHtml !== 'string') return '';

  let html = cleanArtifacts(rawHtml).trim();

  // Case 1: Rich HTML already has <p>, <h2>, <ul>, <ol> (e.g. Terms & Conditions or edited pages)
  const hasStructuredTags = /<(?:p|h2|h3|ul|ol|blockquote)\b/i.test(html);
  if (hasStructuredTags) {
    return html.replace(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi, (match, inner) => {
      if (/<(?:p|ul|ol|blockquote|hr|div)\b/i.test(inner)) {
        return `<div class="legal-block">${inner}</div>`;
      }
      return `<h2 class="legal-doc-title">${inner}</h2>`;
    });
  }

  // Case 2: Entire policy was pasted into a single <h1>...</h1> or plain text blob
  return formatPlainLegalText(html);
}

(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
  if (root) {
    root.AllWinChatLinks = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeChatUrl(raw) {
    const s = String(raw || '').trim();
    if (!s) return null;
    const candidate = /^https?:\/\//i.test(s) ? s : /^www\./i.test(s) ? 'https://' + s : '';
    if (!candidate) return null;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
      if (!parsed.hostname || (parsed.hostname.indexOf('.') === -1 && parsed.hostname !== 'localhost')) {
        return null;
      }
      return parsed.href;
    } catch {
      return null;
    }
  }

  const URL_TOKEN_RE = /(?:https?:\/\/|www\.)[^\s<>"'`]+/gi;

  function splitTrailingPunctuation(token) {
    let urlPart = token;
    let trailing = '';
    while (urlPart.length > 0 && /[.,!?;:)\]]$/.test(urlPart)) {
      if (
        urlPart.endsWith(')') &&
        (urlPart.match(/\(/g) || []).length >= (urlPart.match(/\)/g) || []).length
      ) {
        break;
      }
      trailing = urlPart.slice(-1) + trailing;
      urlPart = urlPart.slice(0, -1);
    }
    return { urlPart, trailing };
  }

  function formatChatMessageHtml(text, variant) {
    const raw = String(text == null ? '' : text);
    if (!raw) return '';

    const tokens = [];
    let lastIdx = 0;
    let validLinkCount = 0;
    URL_TOKEN_RE.lastIndex = 0;
    let match;

    while ((match = URL_TOKEN_RE.exec(raw)) !== null) {
      const idx = match.index;
      const prevChar = idx > 0 ? raw[idx - 1] : '';
      if (/^www\./i.test(match[0]) && prevChar && !/[\s(\[{:,]/.test(prevChar)) {
        continue;
      }
      const { urlPart, trailing } = splitTrailingPunctuation(match[0]);
      const normalized = normalizeChatUrl(urlPart);
      if (!normalized) continue;

      if (idx > lastIdx) {
        tokens.push({ type: 'text', value: raw.slice(lastIdx, idx) });
      }
      validLinkCount += 1;
      tokens.push({ type: 'link', href: normalized });
      if (trailing) {
        tokens.push({ type: 'text', value: trailing });
      }
      lastIdx = idx + match[0].length;
    }

    if (lastIdx < raw.length) {
      tokens.push({ type: 'text', value: raw.slice(lastIdx) });
    }

    const themeCls =
      variant === 'on-dark'
        ? 'chat-click-link chat-click-link--dark'
        : variant === 'system'
          ? 'chat-click-link chat-click-link--system'
          : 'chat-click-link';

    let linkIndex = 0;
    return tokens
      .map((tok) => {
        if (tok.type === 'text') {
          return escapeHtml(tok.value).replace(/\r?\n/g, '<br>');
        }
        linkIndex += 1;
        const label = validLinkCount > 1 ? `Click Link ${linkIndex}` : 'Click Link';
        return (
          `<a href="${escapeHtml(tok.href)}" target="_blank" rel="noopener noreferrer" ` +
          `class="${themeCls}" title="Open Link">` +
          `<span aria-hidden="true">&#128279;</span><span>${label}</span><span aria-hidden="true">&#8599;</span></a>`
        );
      })
      .join('');
  }

  return {
    escapeHtml,
    normalizeChatUrl,
    formatChatMessageHtml,
  };
});

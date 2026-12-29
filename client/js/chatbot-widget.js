(function () {
  'use strict';

  const script = document.currentScript;
  const apiBase = (script && script.dataset.apiBase) || '';
  const apiUrl = `${apiBase.replace(/\/$/, '')}/api/chat`;
  const root = document.getElementById('kdk-chat-root');
  if (!root) return;

  const welcomeText = 'Hello! Welcome to KDKCE College.\n\nI\'m your KDKCE DCA AI Assistant. I can help you explore our faculty, academics, placements, recruiting companies, student projects, facilities and other information available on this website.\n\nWhat would you like to know?';
  const suggestions = [
    'Who is the Principal?',
    'Who is the HOD of Computer Applications?',
    'Who are the MCA faculty members?',
    'What is the highest placement package?',
    'Which companies recruit our students?',
    'Tell me about student projects.',
    'What courses are available?',
    'What facilities does the college provide?'
  ];
  const history = [];
  let busy = false;
  let lastFailedMessage = '';
  let activeAnimation = null;
  let activeRequest = null;

  root.innerHTML = `
    <button class="kdk-chat-launcher" type="button" aria-label="Open KDKCE DCA AI Assistant" aria-expanded="false" aria-controls="kdk-chat-window">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8h-5.1L7 20v-4H6.8A2.8 2.8 0 0 1 4 13.2V5.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 8h8M8 11.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
    </button>
    <section class="kdk-chat-window" id="kdk-chat-window" aria-label="KDKCE DCA AI Assistant" aria-live="polite" hidden>
      <header class="kdk-chat-header">
        <span class="kdk-chat-avatar"><img src="./assets/images/kdk_logo.png" alt="KDK College logo"></span>
        <span class="kdk-chat-heading"><strong>KDKCE DCA AI Assistant</strong><span class="kdk-chat-status">Website assistant</span></span>
        <span class="kdk-chat-head-actions">
          <button class="kdk-chat-icon-button kdk-chat-minimize" type="button" aria-label="Minimize chat"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
          <button class="kdk-chat-icon-button kdk-chat-close" type="button" aria-label="Close chat"><svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
        </span>
      </header>
      <div class="kdk-chat-toolbar"><button class="kdk-chat-clear" type="button">Clear conversation</button></div>
      <div class="kdk-chat-messages" role="log" aria-label="Conversation messages"></div>
      <form class="kdk-chat-form">
        <input class="kdk-chat-input" type="text" maxlength="1200" autocomplete="off" placeholder="Ask about KDK College…" aria-label="Your message" required>
        <button class="kdk-chat-send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none"><path d="m4 11 16-7-6 16-3.4-7.1L4 11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m10.6 12.9 4.2-4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
      </form>
      <div class="kdk-chat-notice">Answers are grounded in information available on this website.</div>
    </section>`;

  const launcher = root.querySelector('.kdk-chat-launcher');
  const panel = root.querySelector('.kdk-chat-window');
  const messageList = root.querySelector('.kdk-chat-messages');
  const form = root.querySelector('.kdk-chat-form');
  const input = root.querySelector('.kdk-chat-input');
  const sendButton = root.querySelector('.kdk-chat-send');
  const status = root.querySelector('.kdk-chat-status');

  fetch(`${apiBase.replace(/\/$/, '')}/health`, { signal: AbortSignal.timeout(2500) })
    .then((response) => {
      if (!response.ok) throw new Error('offline');
      status.textContent = 'Online';
    })
    .catch(() => {
      status.textContent = 'Temporarily offline';
      status.classList.add('is-offline');
    });

  function scrollToLatest() { messageList.scrollTop = messageList.scrollHeight; }

  function finishActiveAnimation() {
    if (!activeAnimation) return;
    activeAnimation.finish();
  }

  function renderMarkdown(bubble, markdown) {
    if (!window.marked || !window.DOMPurify) {
      bubble.textContent = markdown;
      return;
    }
    const rendered = window.marked.parse(markdown, { breaks: true, gfm: true });
    bubble.innerHTML = window.DOMPurify.sanitize(rendered, { USE_PROFILES: { html: true } });

    bubble.querySelectorAll('a').forEach((link) => {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
    bubble.querySelectorAll('table').forEach((table) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'kdk-chat-table-wrap';
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });
    bubble.querySelectorAll('pre').forEach((pre) => {
      const code = pre.querySelector('code');
      const wrap = document.createElement('div');
      wrap.className = 'kdk-chat-code-wrap';
      const copy = document.createElement('button');
      copy.className = 'kdk-chat-code-copy';
      copy.type = 'button';
      copy.textContent = 'Copy code';
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(code ? code.textContent : pre.textContent); copy.textContent = 'Copied'; }
        catch { copy.textContent = 'Copy unavailable'; }
      });
      pre.parentNode.insertBefore(wrap, pre);
      wrap.append(copy, pre);
    });
  }

  function animateMarkdown(bubble) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const walker = document.createTreeWalker(bubble, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.textContent && !node.parentElement.closest('.kdk-chat-code-copy')) {
        textNodes.push({ node, text: Array.from(node.textContent), index: 0 });
        node.textContent = '';
      }
    }
    if (!textNodes.length) return;
    let nodeIndex = 0;
    const animation = { timer: null, finish: null, onFinish: null };
    animation.finish = () => {
      window.clearTimeout(animation.timer);
      textNodes.forEach((item) => { item.node.textContent = item.text.join(''); });
      if (activeAnimation === animation) activeAnimation = null;
      if (animation.onFinish) animation.onFinish();
      scrollToLatest();
    };
    activeAnimation = animation;
    const tick = () => {
      let chunks = 3;
      while (chunks > 0 && nodeIndex < textNodes.length) {
        const item = textNodes[nodeIndex];
        const take = Math.min(chunks, item.text.length - item.index);
        item.node.textContent += item.text.slice(item.index, item.index + take).join('');
        item.index += take;
        chunks -= take;
        if (item.index >= item.text.length) nodeIndex += 1;
      }
      scrollToLatest();
      if (nodeIndex >= textNodes.length) animation.finish();
      else animation.timer = window.setTimeout(tick, 18);
    };
    tick();
  }

  function appendMessage(role, text, sources = [], options = {}) {
    const bubble = document.createElement('article');
    bubble.className = `kdk-chat-message kdk-chat-message-${role}`;
    if (role === 'assistant' && !options.error) renderMarkdown(bubble, text);
    else bubble.textContent = text;
    if (options.error) bubble.classList.add('kdk-chat-error');
    messageList.appendChild(bubble);

    if (role === 'assistant' && options.animate) animateMarkdown(bubble);

    if (role === 'assistant' && sources.length) {
      const sourceList = document.createElement('div');
      sourceList.className = 'kdk-chat-sources';
      sources.forEach((source) => {
        const link = document.createElement('a');
        link.className = 'kdk-chat-source';
        link.textContent = source.title;
        link.href = `${source.page}${source.sectionId ? `#${encodeURIComponent(source.sectionId)}` : ''}`;
        sourceList.appendChild(link);
      });
      messageList.appendChild(sourceList);
    }

    if (role === 'assistant' && !options.error) {
      const actions = document.createElement('div');
      actions.className = 'kdk-chat-response-actions';
      const copy = document.createElement('button');
      copy.className = 'kdk-chat-copy';
      copy.type = 'button';
      copy.textContent = 'Copy response';
      copy.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(text); copy.textContent = 'Copied'; }
        catch { copy.textContent = 'Copy unavailable'; }
      });
      actions.appendChild(copy);
      if (options.animate && activeAnimation) {
        const finish = document.createElement('button');
        finish.className = 'kdk-chat-copy';
        finish.type = 'button';
        finish.textContent = 'Show full response';
        const animation = activeAnimation;
        animation.onFinish = () => finish.remove();
        finish.addEventListener('click', () => animation.finish());
        actions.appendChild(finish);
      }
      messageList.appendChild(actions);
    }
    scrollToLatest();
    return bubble;
  }

  function renderWelcome() {
    messageList.replaceChildren();
    const welcome = document.createElement('div');
    welcome.className = 'kdk-chat-welcome';
    welcome.textContent = welcomeText;
    messageList.appendChild(welcome);
    const suggestionBox = document.createElement('div');
    suggestionBox.className = 'kdk-chat-suggestions';
    suggestions.forEach((question) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'kdk-chat-suggestion';
      button.textContent = question;
      button.addEventListener('click', () => submitMessage(question));
      suggestionBox.appendChild(button);
    });
    messageList.appendChild(suggestionBox);
  }

  function setOpen(open) {
    if (!open) finishActiveAnimation();
    panel.hidden = !open;
    launcher.setAttribute('aria-expanded', String(open));
    launcher.setAttribute('aria-label', open ? 'Hide KDKCE DCA AI Assistant' : 'Open KDKCE DCA AI Assistant');
    if (open) input.focus();
  }

  function setBusy(value) {
    busy = value;
    sendButton.disabled = value;
    input.disabled = value;
  }

  async function submitMessage(rawMessage, isRetry = false) {
    const message = String(rawMessage || '').trim();
    if (busy || !message) return;
    if (message.length > 1200) return;
    finishActiveAnimation();
    lastFailedMessage = message;
    if (!isRetry) appendMessage('user', message);
    const priorHistory = history.slice(-8);
    history.push({ role: 'user', content: message });
    input.value = '';
    setBusy(true);
    const typing = document.createElement('div');
    typing.className = 'kdk-chat-typing';
    typing.setAttribute('role', 'status');
    typing.setAttribute('aria-label', 'KDK Assistant is typing');
    typing.innerHTML = '<span class="kdk-chat-typing-label">KDK Assistant is typing</span><span class="kdk-chat-typing-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
    messageList.appendChild(typing);
    scrollToLatest();
    const request = new AbortController();
    activeRequest = request;
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        cache: 'no-store',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, history: priorHistory }),
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(25_000)])
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || data.success !== true || typeof data.answer !== 'string') {
        throw new Error(data.error || 'The assistant is temporarily unavailable. Please try again.');
      }
      typing.remove();
      history.push({ role: 'assistant', content: data.answer });
      appendMessage('assistant', data.answer, Array.isArray(data.sources) ? data.sources : [], { animate: true });
      lastFailedMessage = '';
    } catch (error) {
      typing.remove();
      if (error.name === 'AbortError') return;
      if (history.at(-1)?.role === 'user') history.pop();
      const errorBubble = appendMessage('assistant', error.message || 'Network error. Please try again.', [], { error: true });
      const retry = document.createElement('button');
      retry.className = 'kdk-chat-retry';
      retry.type = 'button';
      retry.textContent = 'Retry';
      retry.addEventListener('click', () => { errorBubble.remove(); submitMessage(lastFailedMessage, true); });
      errorBubble.appendChild(retry);
    } finally {
      if (activeRequest === request) activeRequest = null;
      setBusy(false);
      if (!panel.hidden) input.focus();
    }
  }

  launcher.addEventListener('click', () => setOpen(panel.hidden));
  root.querySelector('.kdk-chat-close').addEventListener('click', () => setOpen(false));
  root.querySelector('.kdk-chat-minimize').addEventListener('click', () => setOpen(false));
  root.querySelector('.kdk-chat-clear').addEventListener('click', () => {
    if (activeRequest) activeRequest.abort();
    activeRequest = null;
    busy = false;
    finishActiveAnimation();
    history.length = 0;
    lastFailedMessage = '';
    renderWelcome();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    submitMessage(input.value);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false);
  });
  renderWelcome();
})();

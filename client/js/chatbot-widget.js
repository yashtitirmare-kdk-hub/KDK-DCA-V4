(function () {
  'use strict';

  const script = document.currentScript;
  const apiBase = (script && script.dataset.apiBase) || '';
  const apiUrl = `${apiBase.replace(/\/$/, '')}/api/chat`;
  const root = document.getElementById('kdk-chat-root');
  if (!root) return;

  const welcomeText = 'Hello! \n\n Welcome to <b> KDK College of Engineering, Nagpur </b>.\n\n I\'m your <b>Department of Computer Application AI Assistant</b>. \n\n I can help you explore our faculty, academics, placements, recruiting companies, student projects, facilities and other information available on this website.\n\nWhat would you like to know?';
  const suggestions = [
    'Who is the Principal?',
    'Who is the Vice-Principal?',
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

  // root.innerHTML = `
  //   <button class="kdk-chat-launcher" type="button" aria-label="Open KDKCE DCA AI Assistant" aria-expanded="false" aria-controls="kdk-chat-window">
  //     <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.8A2.8 2.8 0 0 1 6.8 3h10.4A2.8 2.8 0 0 1 20 5.8v7.4a2.8 2.8 0 0 1-2.8 2.8h-5.1L7 20v-4H6.8A2.8 2.8 0 0 1 4 13.2V5.8Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 8h8M8 11.5h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
  //   </button>
  //   <section class="kdk-chat-window" id="kdk-chat-window" aria-label="KDKCE DCA AI Assistant" aria-live="polite" hidden>
  //     <header class="kdk-chat-header">
  //       <span class="kdk-chat-avatar"><img src="./assets/images/kdk_logo.png" alt="KDK College logo"></span>
  //       <span class="kdk-chat-heading"><strong>KDKCE DCA AI Assistant</strong><span class="kdk-chat-status">Website assistant</span></span>
  //       <span class="kdk-chat-head-actions">
  //         <button class="kdk-chat-icon-button kdk-chat-minimize" type="button" aria-label="Minimize chat"><svg viewBox="0 0 24 24" fill="none"><path d="M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  //         <button class="kdk-chat-icon-button kdk-chat-close" type="button" aria-label="Close chat"><svg viewBox="0 0 24 24" fill="none"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
  //       </span>
  //     </header>
  //     <div class="kdk-chat-toolbar"><button class="kdk-chat-clear" type="button">Clear conversation</button></div>
  //     <div class="kdk-chat-messages" role="log" aria-label="Conversation messages"></div>
  //     <form class="kdk-chat-form">
  //       <input class="kdk-chat-input" type="text" maxlength="1200" autocomplete="off" placeholder="Ask about KDK College…" aria-label="Your message" required>
  //       <button class="kdk-chat-send" type="submit" aria-label="Send message"><svg viewBox="0 0 24 24" fill="none"><path d="m4 11 16-7-6 16-3.4-7.1L4 11Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m10.6 12.9 4.2-4.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>
  //     </form>
  //     <div class="kdk-chat-notice">Answers are grounded in information available on this website.</div>
  //   </section>`;
  root.innerHTML = `
  


<button class="kdk-chat-launcher"
        type="button"
        aria-label="Ask me"
        aria-expanded="false"
        aria-controls="kdk-chat-window">

  <span class="kdk-robot">
    <svg viewBox="0 0 160 180"
         xmlns="http://www.w3.org/2000/svg"
         aria-hidden="true">

      <defs>
        <!-- Premium ceramic shell -->
        <linearGradient id="kdkShell" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FFFFFF"/>
          <stop offset="55%" stop-color="#EAF4FC"/>
          <stop offset="100%" stop-color="#A9C9E5"/>
        </linearGradient>

        <!-- Navy glass visor -->
        <linearGradient id="kdkVisor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#214D7B"/>
          <stop offset="100%" stop-color="#091B32"/>
        </linearGradient>

        <!-- Blue metallic accents -->
        <linearGradient id="kdkMetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#79C9FF"/>
          <stop offset="100%" stop-color="#1769C2"/>
        </linearGradient>

        <filter id="kdkEyeGlow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      <!-- Antenna -->
      <path d="M80 15 V24"
            stroke="#1769C2"
            stroke-width="5"
            stroke-linecap="round"/>

      <circle cx="80" cy="11" r="5"
              fill="#79C9FF"
              class="kdk-antenna"/>

      <!-- Headset arc -->
      <path d="M25 77 Q20 19 80 19 Q140 19 135 77"
            fill="none"
            stroke="#1769C2"
            stroke-width="8"
            stroke-linecap="round"/>

      <!-- Main ceramic head -->
      <path d="M80 29
               C43 29 23 48 23 83
               L23 103
               C23 121 40 134 80 134
               C120 134 137 121 137 103
               L137 83
               C137 48 117 29 80 29Z"
            fill="url(#kdkShell)"
            stroke="#A9C9E5"
            stroke-width="1.5"/>

      <!-- Side headset pieces -->
      <rect x="14" y="72" width="17" height="34"
            rx="8" fill="url(#kdkMetal)"/>

      <rect x="129" y="72" width="17" height="34"
            rx="8" fill="url(#kdkMetal)"/>

      <!-- Visor -->
      <path d="M35 69
               Q35 56 49 56
               H111
               Q125 56 125 69
               V99
               Q125 116 108 116
               H52
               Q35 116 35 99Z"
            fill="url(#kdkVisor)"/>

      <!-- Visor reflection -->
      <path d="M48 65 Q66 59 91 61"
            stroke="#79C9FF"
            stroke-width="2"
            opacity=".25"
            fill="none"
            stroke-linecap="round"/>

      <!-- Eyes -->
      <g class="kdk-robot-eyes" filter="url(#kdkEyeGlow)">
        <ellipse cx="62" cy="84" rx="5" ry="8"
                 fill="#79C9FF"/>
        <ellipse cx="98" cy="84" rx="5" ry="8"
                 fill="#79C9FF"/>
      </g>

      <!-- Digital smile -->
      <path d="M70 101 Q80 110 90 101"
            fill="none"
            stroke="#79C9FF"
            stroke-width="3"
            stroke-linecap="round"/>

      <!-- Neck -->
      <path d="M67 133 H93 V143 H67Z"
            fill="#1769C2"/>

      <!-- Shoulder body -->
      <path d="M35 169
               Q38 143 65 140
               H95
               Q122 143 125 169
               L125 177
               H35Z"
            fill="url(#kdkShell)"
            stroke="#A9C9E5"
            stroke-width="1.5"/>

      <!-- Chest detail -->
      <rect x="70" y="150" width="20" height="4"
            rx="2" fill="#1769C2"/>

      <circle cx="80" cy="163" r="4"
              fill="#79C9FF"/>

    </svg>
  </span>

  <span class="kdk-ask-bubble">ASK ME</span>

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
        <input class="kdk-chat-input" type="text" maxlength="1200" autocomplete="off" placeholder="Ask about Department of Computer Application…" aria-label="Your message" required>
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
    welcome.innerHTML = welcomeText;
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
      launcher.classList.toggle('kdk-launcher-hidden', open);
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

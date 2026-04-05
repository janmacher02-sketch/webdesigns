/* ═══════════════════════════════════════════════════
   CINEMATIC SITES CONSOLE — App Logic
   Replicates RUBRIC Console flow + Telegram-style chat
   ═══════════════════════════════════════════════════ */

const App = (() => {
  // ── State ──
  const state = {
    view: 'flow',      // flow | skill | modules | designsystem
    currentStep: 0,    // 0 = not started, 1-4 = steps
    steps: [
      { id: 1, name: 'Brand Analysis',    icon: '🔍', status: 'idle', skillFile: 'skills/step1-brand-analysis.md' },
      { id: 2, name: 'Scene Generation',  icon: '◇',  status: 'idle', skillFile: 'skills/step2-scene-generation.md' },
      { id: 3, name: 'Website Build',     icon: '⚡',  status: 'idle', skillFile: 'skills/step3-website-build.md' },
      { id: 4, name: 'Deploy to Vercel',  icon: '⚡',  status: 'idle', skillFile: 'skills/step4-deploy.md' }
    ],
    project: null,
    designSystem: null,
    chatOpen: false,
    chatMaximized: false,
    isPlaying: false,
    selectedModules: [],
    skillExpanded: false,
  };

  // ── Agents (Pixel-art styled) ──
  const agents = [
    { name: 'Robo',  emoji: '👾', status: 'idle',    statusText: 'Idle',                color: '#c97b1a' },
    { name: 'Devo',  emoji: '❄️', status: 'idle',    statusText: 'Idle',                color: '#4fc3f7' },
    { name: 'Eddo',  emoji: '🐙', status: 'idle',    statusText: 'Idle',                color: '#ffa726' },
    { name: 'Bizo',  emoji: '👻', status: 'idle',    statusText: 'Idle',                color: '#ab47bc' },
    { name: 'Como',  emoji: '👽', status: 'idle',    statusText: 'Idle',                color: '#66bb6a' },
    { name: 'Asto',  emoji: '🐛', status: 'idle',    statusText: 'Idle',                color: '#ef5350' },
  ];

  // Activity phrases for agents
  const activities = {
    brand: ['stewing config', 'analyzing brand', 'pulling site data', 'extracting colors'],
    scene: ['vibing videos', 'marinating knowledge', 'generating scenes', 'composing visuals'],
    build: ['assembling modules', 'compiling CSS', 'wiring components', 'optimizing assets'],
    deploy: ['deploying to edge', 'pushing to Vercel', 'configuring DNS', 'running checks'],
    idle: ['Idle']
  };

  // ── Cinematic Modules ──
  const modules = [
    { id: 'hero-text-scramble', name: 'Text Scramble Hero', emoji: '🔤', desc: 'Cyberpunk text decode hero', tags: ['hero','tech'] },
    { id: 'hero-parallax', name: 'Parallax Hero', emoji: '🏔️', desc: 'Layered depth parallax scroll', tags: ['hero','premium'] },
    { id: 'hero-split-reveal', name: 'Split Reveal Hero', emoji: '📐', desc: 'Diagonal split with reveal', tags: ['hero','agency'] },
    { id: 'hero-video-bg', name: 'Video BG Hero', emoji: '🎥', desc: 'Cinematic looping video hero', tags: ['hero','restaurant'] },
    { id: 'hero-particle', name: 'Particle Hero', emoji: '✨', desc: 'Floating particle animation', tags: ['hero','tech'] },
    { id: 'hero-morph-bg', name: 'Morph BG Hero', emoji: '🌊', desc: 'Morphing gradient background', tags: ['hero','salon'] },
    { id: 'nav-glass', name: 'Glass Navigation', emoji: '🧊', desc: 'Frosted glass sticky nav', tags: ['nav','premium'] },
    { id: 'nav-sidebar', name: 'Sidebar Navigation', emoji: '📋', desc: 'Full-height sidebar nav', tags: ['nav','agency'] },
    { id: 'cards-tilt', name: 'Tilt Cards', emoji: '🃏', desc: '3D tilt on hover group', tags: ['cards','ecommerce'] },
    { id: 'cards-flip', name: 'Flip Cards', emoji: '🔄', desc: 'Click to flip card grid', tags: ['cards','services'] },
    { id: 'gallery-masonry', name: 'Masonry Gallery', emoji: '🖼️', desc: 'Pinterest-style image grid', tags: ['gallery','salon'] },
    { id: 'gallery-lightbox', name: 'Lightbox Gallery', emoji: '💡', desc: 'Fullscreen image viewer', tags: ['gallery','real-estate'] },
    { id: 'scroll-counter', name: 'Scroll Counter', emoji: '🔢', desc: 'Animated stat counter', tags: ['stats','fitness'] },
    { id: 'scroll-reveal', name: 'Scroll Reveal', emoji: '👁️', desc: 'Elements fade on scroll', tags: ['scroll','all'] },
    { id: 'scroll-progress', name: 'Progress Bar', emoji: '📊', desc: 'Reading progress indicator', tags: ['scroll','all'] },
    { id: 'section-testimonial', name: 'Testimonials', emoji: '💬', desc: 'Auto-rotating reviews', tags: ['social','restaurant'] },
    { id: 'section-pricing', name: 'Pricing Table', emoji: '💰', desc: 'Animated pricing cards', tags: ['pricing','ecommerce'] },
    { id: 'section-timeline', name: 'Timeline', emoji: '📅', desc: 'Vertical stepped timeline', tags: ['about','agency'] },
    { id: 'section-team', name: 'Team Section', emoji: '👥', desc: 'Hover reveal team cards', tags: ['about','agency'] },
    { id: 'section-faq', name: 'FAQ Accordion', emoji: '❓', desc: 'Expandable Q&A section', tags: ['faq','all'] },
    { id: 'section-cta', name: 'CTA Section', emoji: '🎯', desc: 'Bold call-to-action block', tags: ['cta','all'] },
    { id: 'form-contact', name: 'Contact Form', emoji: '📧', desc: 'Animated contact form', tags: ['form','all'] },
    { id: 'form-booking', name: 'Booking Form', emoji: '📆', desc: 'Date-time booking widget', tags: ['form','restaurant'] },
    { id: 'footer-mega', name: 'Mega Footer', emoji: '📌', desc: 'Multi-column rich footer', tags: ['footer','all'] },
    { id: 'footer-minimal', name: 'Minimal Footer', emoji: '—', desc: 'Clean single-line footer', tags: ['footer','all'] },
    { id: 'effect-cursor', name: 'Cursor Trail', emoji: '🖱️', desc: 'Custom cursor with trail', tags: ['effect','premium'] },
    { id: 'effect-magnet', name: 'Magnet Buttons', emoji: '🧲', desc: 'Buttons follow cursor', tags: ['effect','agency'] },
    { id: 'effect-noise', name: 'Film Grain', emoji: '📺', desc: 'Subtle grain overlay', tags: ['effect','restaurant'] },
    { id: 'loader-logo', name: 'Logo Loader', emoji: '⏳', desc: 'Branded loading screen', tags: ['loader','premium'] },
    { id: 'loader-progress', name: 'Progress Loader', emoji: '🔄', desc: 'Percentage loading bar', tags: ['loader','all'] },
  ];

  // Industry → module recommendations
  const recommendations = {
    'restaurant': ['hero-video-bg','section-testimonial','gallery-masonry','form-booking','effect-noise','footer-mega'],
    'salon': ['hero-morph-bg','gallery-lightbox','section-pricing','form-booking','scroll-reveal','footer-mega'],
    'fitness': ['hero-parallax','scroll-counter','section-testimonial','section-pricing','section-cta','footer-mega'],
    'real-estate': ['hero-split-reveal','gallery-lightbox','cards-tilt','section-testimonial','form-contact','footer-mega'],
    'ecommerce': ['hero-text-scramble','cards-tilt','section-pricing','scroll-reveal','section-cta','footer-mega'],
    'agency': ['hero-parallax','nav-glass','section-timeline','section-team','effect-magnet','footer-mega'],
    'other': ['hero-parallax','nav-glass','scroll-reveal','section-cta','form-contact','footer-mega'],
  };

  // ════════════════════════════════════════
  // INIT
  // ════════════════════════════════════════
  function init() {
    renderAgents();
    renderFlowGraph();
    renderKitFlowPreview();
    setupChatInput();
    setupRadioCards();
    addWelcomeMessage();
  }

  // ════════════════════════════════════════
  // AGENTS (SIDEBAR)
  // ════════════════════════════════════════
  function renderAgents() {
    const list = document.getElementById('agent-list');
    list.innerHTML = agents.map((a, i) => `
      <div class="agent-item ${i === 0 ? 'active' : ''}" data-agent="${i}" onclick="App.selectAgent(${i})">
        <div class="agent-pixel-icon">${a.emoji}</div>
        <div class="agent-dot ${i === 0 ? 'active' : 'idle'}"></div>
        <div class="agent-info">
          <span class="agent-name">${a.name}</span>
          <span class="agent-status">${a.statusText}</span>
        </div>
      </div>
    `).join('');
  }

  function selectAgent(idx) {
    document.querySelectorAll('.agent-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`[data-agent="${idx}"]`)?.classList.add('active');
  }

  function setAgentActivity(phase) {
    const acts = activities[phase] || activities.idle;
    agents.forEach((a, i) => {
      const items = document.querySelectorAll('.agent-item');
      if (i < items.length) {
        const statusEl = items[i].querySelector('.agent-status');
        const dotEl = items[i].querySelector('.agent-dot');
        if (phase !== 'idle' && i < 3) {
          a.statusText = acts[i % acts.length] + ' · Just now';
          dotEl.className = 'agent-dot active';
        } else {
          a.statusText = 'Idle';
          dotEl.className = 'agent-dot idle';
        }
        statusEl.textContent = a.statusText;
      }
    });
  }

  // ════════════════════════════════════════
  // FLOW GRAPH
  // ════════════════════════════════════════
  function renderFlowGraph() {
    const graph = document.getElementById('flow-graph');
    let html = '';

    // Agent Node
    html += `
      <div class="flow-agent-node" onclick="App.toggleChat()">
        <div class="flow-agent-circle ${state.isPlaying ? 'running' : ''}" id="agent-circle">
          👾
        </div>
        <span class="flow-agent-label">Agent</span>
      </div>
    `;

    // Steps with connectors
    state.steps.forEach((step, i) => {
      // Connector before each step
      let connClass = '';
      if (step.status === 'completed') connClass = 'completed';
      else if (step.status === 'active') connClass = 'active';

      html += `<div class="flow-connector ${connClass}"></div>`;

      // Step node
      html += `
        <div class="flow-node ${step.status}" data-step="${step.id}" onclick="App.onStepClick(${step.id})">
          <span class="flow-node-label-top">Step ${step.id}</span>
          <div class="flow-node-circle">${step.icon}</div>
          <span class="flow-node-label">${step.name}</span>
          <span class="flow-node-status-text" id="step-status-${step.id}">
            ${step.status === 'active' ? '~ Working...' : step.status === 'completed' ? '✓ Done' : ''}
          </span>
        </div>
      `;
    });

    graph.innerHTML = html;
  }

  // ════════════════════════════════════════
  // KIT FLOW PREVIEW (Right Panel)
  // ════════════════════════════════════════
  function renderKitFlowPreview() {
    const el = document.getElementById('kit-flow-preview');
    let html = '';
    state.steps.forEach((step, i) => {
      html += `
        <div class="kit-flow-item ${step.status}" onclick="App.onStepClick(${step.id})">
          <div class="kit-flow-item-icon">${step.icon}</div>
          <span>Step ${step.id}: ${step.name}</span>
        </div>
      `;
      if (i < state.steps.length - 1) {
        html += `<div class="kit-flow-connector-mini"></div>`;
      }
    });
    el.innerHTML = html;
  }

  // ════════════════════════════════════════
  // VIEWS
  // ════════════════════════════════════════
  function setView(view) {
    state.view = view;
    const quest = document.getElementById('questionnaire');
    const skillV = document.querySelector('.skill-viewer');
    const modBrowser = document.getElementById('module-browser');
    const flowGraphC = document.querySelector('.flow-graph-container');
    const dsPanel = document.getElementById('design-system-panel');

    // Hide all panels first
    quest.classList.add('hidden');
    skillV.classList.add('hidden');
    modBrowser.classList.remove('visible');
    dsPanel.classList.add('hidden');
    flowGraphC.style.display = '';

    // Show specific panel
    if (view === 'flow') {
      if (!state.project) quest.classList.remove('hidden');
      flowGraphC.style.display = '';
    } else if (view === 'skill') {
      skillV.classList.remove('hidden');
    } else if (view === 'modules') {
      modBrowser.classList.add('visible');
      flowGraphC.style.display = 'none';
      renderModuleBrowser();
    } else if (view === 'designsystem') {
      dsPanel.classList.remove('hidden');
      flowGraphC.style.display = 'none';
      renderDesignSystem();
    }
  }

  // ════════════════════════════════════════
  // QUESTIONNAIRE
  // ════════════════════════════════════════
  function setupRadioCards() {
    document.querySelectorAll('.form-radio-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.form-radio-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        card.querySelector('input').checked = true;
      });
    });
  }

  function submitQuestionnaire() {
    const name = document.getElementById('q-business-name').value.trim();
    const url = document.getElementById('q-business-url').value.trim();
    const industry = document.getElementById('q-industry').value;
    const mood = document.querySelector('input[name="mood"]:checked')?.value || 'dark';

    if (!name || !industry) {
      alert('Please fill in Business Name and Industry.');
      return;
    }

    state.project = { name, url, industry, mood };

    // Generate Design System via UI/UX Pro Max engine
    state.designSystem = DesignEngine.generate({
      businessName: name,
      industry: industry,
      mood: mood,
      url: url || null,
    });
    DesignEngine.setLastCSS(state.designSystem.cssVariables);

    // Hide questionnaire, show skill viewer
    document.getElementById('questionnaire').classList.add('hidden');

    // Activate step 1
    activateStep(1);

    // Open chat with welcome from ROBO
    if (!state.chatOpen) toggleChat();

    const greeting = url
      ? `🎬 Starting cinematic-sites run on <strong style="color:var(--accent)">${url}</strong> — going step by step for ${name}.\n\nStep 1 first: Brand Analysis. Pulling the site now.`
      : `🎬 Starting cinematic-sites run for <strong style="color:var(--accent)">${name}</strong> (${industry}).\n\nStep 1 first: Brand Analysis. Let me analyze the brand identity.`;
    
    addChatMessage('bot', greeting);

    // Send design system summary to chat
    setTimeout(() => {
      addChatMessage('bot', DesignEngine.formatAsChatMessage(state.designSystem));
    }, 1500);

    // Show SKILL.md for step 1
    setView('skill');
    loadSkillContent(1);

    // Agent activity
    setAgentActivity('brand');

    // Simulate step 1 completion after delay
    setTimeout(() => completeStep(1), 6000);
  }

  // ════════════════════════════════════════
  // STEP MANAGEMENT
  // ════════════════════════════════════════
  function activateStep(stepId) {
    state.currentStep = stepId;
    state.steps.forEach(s => {
      if (s.id === stepId) s.status = 'active';
    });
    renderFlowGraph();
    renderKitFlowPreview();
  }

  function completeStep(stepId) {
    const step = state.steps.find(s => s.id === stepId);
    if (!step) return;
    step.status = 'completed';

    // Status text update
    const statusEl = document.getElementById(`step-status-${stepId}`);
    if (statusEl) statusEl.textContent = '✓ Done';

    renderFlowGraph();
    renderKitFlowPreview();

    // Chat message
    const msgs = {
      1: `✅ Step 1: Brand Analysis complete.\n\nExtracted: colors, typography, copy, logo.\nGenerated brand-card.html.\n\nMoving to Step 2: Scene Generation.`,
      2: `✅ Step 2: Scene Generation complete.\n\n3 cinematic scene concepts ready.\nImages generated with Nano Banana Pro.\n\nMoving to Step 3: Website Build.`,
      3: `✅ Step 3: Website Build complete.\n\nAll modules assembled. Site structure ready.\n\nMoving to Step 4: Deploy to Vercel.`,
      4: `🎉 Step 4: Deploy to Vercel complete!\n\nSite is LIVE. All 4 steps finished.\nYour cinematic website is now deployed.`
    };

    addChatMessage('bot', msgs[stepId] || '✅ Step complete.');

    // Auto-advance
    const nextId = stepId + 1;
    if (nextId <= 4) {
      const phases = { 2: 'scene', 3: 'build', 4: 'deploy' };
      setAgentActivity(phases[nextId] || 'idle');
      activateStep(nextId);
      loadSkillContent(nextId);

      // Show module recommendations on step 3
      if (nextId === 3 && state.project) {
        renderRecommendations();
      }

      setTimeout(() => completeStep(nextId), 5000 + Math.random() * 3000);
    } else {
      setAgentActivity('idle');
      state.isPlaying = false;
      updatePlayButton();

      // Update agent circle
      const ac = document.getElementById('agent-circle');
      if (ac) ac.classList.remove('running');
    }
  }

  function onStepClick(stepId) {
    setView('skill');
    loadSkillContent(stepId);
  }

  // ════════════════════════════════════════
  // SKILL.md VIEWER
  // ════════════════════════════════════════
  async function loadSkillContent(stepId) {
    const step = state.steps.find(s => s.id === stepId);
    if (!step) return;

    document.getElementById('skill-title').textContent = `Step ${stepId}: ${step.name}`;

    const descriptions = {
      1: 'Fetch the target website and extract brand identity — colors, typography, copy, logo.',
      2: 'Generate 3 cinematic scene concepts using AI, pick the best, render with Nano Banana Pro + Kling 3.0.',
      3: 'Assemble the website using cinematic modules, brand data, and generated media.',
      4: 'Deploy the finished site to Vercel with performance optimization.'
    };
    document.getElementById('skill-description').textContent = descriptions[stepId] || '';
    document.getElementById('skill-meta').textContent = `Step ${stepId} of 4`;

    // Load actual SKILL.md file
    const contentEl = document.getElementById('skill-content');
    try {
      const res = await fetch(step.skillFile);
      if (res.ok) {
        const md = await res.text();
        contentEl.innerHTML = renderMarkdown(md);
      } else {
        contentEl.innerHTML = '<p style="color:var(--text-muted)">SKILL.md file not found.</p>';
      }
    } catch (e) {
      contentEl.innerHTML = '<p style="color:var(--text-muted)">Error loading SKILL.md</p>';
    }
  }

  function toggleSkill() {
    state.skillExpanded = !state.skillExpanded;
    const wrapper = document.getElementById('skill-content-wrapper');
    const btn = document.querySelector('.skill-toggle-btn');
    if (state.skillExpanded) {
      wrapper.classList.add('expanded');
      btn.textContent = 'Hide SKILL.md';
    } else {
      wrapper.classList.remove('expanded');
      btn.textContent = 'Show SKILL.md';
    }
  }

  function renderMarkdown(md) {
    return md
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      .replace(/^## (.+)$/gm, '<h2>$1</h2>')
      .replace(/^# (.+)$/gm, '<h2>$1</h2>')
      .replace(/```(\w+)?\n([\s\S]*?)```/gm, '<pre><code>$2</code></pre>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/^\* (.+)$/gm, '<li>$1</li>')
      .replace(/^- (.+)$/gm, '<li>$1</li>')
      .replace(/(<li>[\s\S]*?<\/li>)/gm, (match) => `<ul>${match}</ul>`)
      .replace(/<\/ul>\s*<ul>/g, '')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n\n/g, '<br><br>')
      .replace(/^---$/gm, '<hr style="border:none;border-top:1px solid var(--border);margin:12px 0">');
  }

  // ════════════════════════════════════════
  // RECOMMENDATIONS
  // ════════════════════════════════════════
  function renderRecommendations() {
    const panel = document.getElementById('recommendation-panel');
    if (!state.project) { panel.innerHTML = ''; return; }

    const recIds = recommendations[state.project.industry] || recommendations['other'];
    const recModules = recIds.map(id => modules.find(m => m.id === id)).filter(Boolean);

    panel.innerHTML = `
      <div class="rec-card animate-in">
        <h3>🎯 Recommended Modules for "${state.project.name}" (${state.project.industry})</h3>
        <div class="rec-module-list">
          ${recModules.map(m => `
            <div class="rec-module-item ${state.selectedModules.includes(m.id) ? 'selected' : ''}"
                 onclick="App.toggleModule('${m.id}')">
              <span class="rec-module-icon">${m.emoji}</span>
              <div class="rec-module-info">
                <span class="rec-module-name">${m.name}</span>
                <span class="rec-module-desc">${m.desc}</span>
              </div>
              <span class="rec-module-badge">REC</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // ════════════════════════════════════════
  // DESIGN SYSTEM PANEL (UI/UX Pro Max)
  // ════════════════════════════════════════
  function renderDesignSystem() {
    const content = document.getElementById('design-system-content');
    if (!state.designSystem) {
      content.innerHTML = `
        <div class="ds-empty">
          <div class="ds-empty-icon">🎨</div>
          <h3>No Design System Yet</h3>
          <p>Fill in the project form to generate a complete design system with colors, typography, and style recommendations powered by UI/UX Pro Max.</p>
          <button class="flow-nav-btn" onclick="App.setView('flow')">← Back to Start</button>
        </div>`;
      return;
    }
    content.innerHTML = DesignEngine.formatAsCard(state.designSystem);
  }

  // ════════════════════════════════════════
  // MODULE BROWSER
  // ════════════════════════════════════════
  function renderModuleBrowser() {
    const content = document.getElementById('module-browser-content');
    content.innerHTML = `
      <div class="module-grid">
        ${modules.map(m => `
          <div class="module-card ${state.selectedModules.includes(m.id) ? 'selected' : ''}"
               onclick="App.toggleModule('${m.id}')">
            <div class="module-card-emoji">${m.emoji}</div>
            <div class="module-card-name">${m.name}</div>
            <div class="module-card-desc">${m.desc}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  function toggleModule(id) {
    const idx = state.selectedModules.indexOf(id);
    if (idx === -1) {
      if (state.selectedModules.length >= 4) {
        addChatMessage('bot', '⚠️ Maximum 4 modules can be selected. Deselect one first.');
        return;
      }
      state.selectedModules.push(id);
    } else {
      state.selectedModules.splice(idx, 1);
    }

    // Re-render
    renderRecommendations();
    if (state.view === 'modules') renderModuleBrowser();

    // Chat feedback
    const mod = modules.find(m => m.id === id);
    if (mod && idx === -1) {
      addChatMessage('bot', `✅ Added <strong>${mod.name}</strong> to your site. (${state.selectedModules.length}/4 selected)`);
    }
  }

  // ════════════════════════════════════════
  // PLAY / PAUSE
  // ════════════════════════════════════════
  function togglePlay() {
    if (!state.project) {
      if (!state.chatOpen) toggleChat();
      addChatMessage('bot', '⚠️ Fill in the project form first, then I can run the pipeline.');
      return;
    }

    state.isPlaying = !state.isPlaying;
    updatePlayButton();

    if (state.isPlaying) {
      const ac = document.getElementById('agent-circle');
      if (ac) ac.classList.add('running');
      addChatMessage('bot', '▶️ Pipeline resumed. Processing...');
    } else {
      const ac = document.getElementById('agent-circle');
      if (ac) ac.classList.remove('running');
      addChatMessage('bot', '⏸️ Pipeline paused.');
    }
  }

  function updatePlayButton() {
    const btn = document.getElementById('play-btn');
    if (state.isPlaying) {
      btn.textContent = '❚❚ Pause';
      btn.classList.add('paused');
    } else {
      btn.textContent = '▶ Play';
      btn.classList.remove('paused');
    }
  }

  // ════════════════════════════════════════
  // FLOATING CHAT (Telegram-style)
  // ════════════════════════════════════════
  function toggleChat() {
    state.chatOpen = !state.chatOpen;
    const win = document.getElementById('chat-window');
    const fab = document.getElementById('chat-fab');

    if (state.chatOpen) {
      win.classList.add('visible');
      fab.classList.add('hidden');
      document.getElementById('chat-input').focus();
    } else {
      win.classList.remove('visible');
      fab.classList.remove('hidden');
      state.chatMaximized = false;
      win.classList.remove('maximized');
    }
  }

  function minimizeChat() {
    toggleChat(); // same as closing for now
  }

  function maximizeChat() {
    state.chatMaximized = !state.chatMaximized;
    const win = document.getElementById('chat-window');
    win.classList.toggle('maximized', state.chatMaximized);
  }

  function addWelcomeMessage() {
    addChatMessage('bot', `👋 Hey! I'm <strong>ROBO</strong> — your cinematic sites agent.\n\nJust fill in the project form and I'll walk you through all 4 steps to build a premium website.\n\nOpen — just chat. What's up?`);
  }

  function addChatMessage(type, text) {
    const container = document.getElementById('chat-messages');
    const now = new Date();
    const time = now.toLocaleTimeString('cs-CZ', { hour: '2-digit', minute: '2-digit' });

    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${type} animate-in`;

    const ticks = type === 'user' ? '<span class="read-ticks">✓✓</span>' : '';

    msgDiv.innerHTML = `
      <div class="chat-msg-bubble">${text.replace(/\n/g, '<br>')}</div>
      <span class="chat-msg-time">${time} ${ticks}</span>
    `;

    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
  }

  function setupChatInput() {
    const input = document.getElementById('chat-input');
    const sendBtn = document.querySelector('.chat-send-btn');

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });

    input.addEventListener('input', () => {
      sendBtn.classList.toggle('visible', input.value.trim().length > 0);
    });
  }

  function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    addChatMessage('user', text);
    input.value = '';
    document.querySelector('.chat-send-btn').classList.remove('visible');

    // Simple bot response
    setTimeout(() => {
      handleBotResponse(text);
    }, 800 + Math.random() * 1200);
  }

  function handleBotResponse(userText) {
    const lower = userText.toLowerCase();

    if (lower.includes('design system') || lower.includes('colors') || lower.includes('palette') || lower.includes('barvy')) {
      if (state.designSystem) {
        addChatMessage('bot', DesignEngine.formatAsChatMessage(state.designSystem) + `\n\n👆 Click <strong style="color:var(--accent)">🎨 Design System</strong> in the top nav to see the full panel with CSS variables and checklist.`);
      } else {
        addChatMessage('bot', `No design system generated yet. Fill in the project form first — I'll use <strong>UI/UX Pro Max</strong> to generate a complete color palette, typography pairing, style recommendation, and CSS variables for your project.`);
      }
    } else if (lower.includes('font') || lower.includes('typography') || lower.includes('písmo')) {
      if (state.designSystem) {
        const t = state.designSystem.typography;
        addChatMessage('bot', `🔤 <strong>Typography: ${t.pairingName}</strong>\n\n• Heading: <strong>${t.heading}</strong>\n• Body: <strong>${t.body}</strong>\n• Mood: ${t.mood}\n• Best for: ${t.bestFor}\n\n<a href="${t.googleUrl}" style="color:var(--accent)" target="_blank">→ Google Fonts Link</a>`);
      } else {
        const results = DesignEngine.searchTypography(userText);
        if (results.length) {
          const t = results[0];
          addChatMessage('bot', `Found: <strong>${t.name}</strong>\n• ${t.heading} + ${t.body}\n• ${t.mood}\n• Best for: ${t.bestFor}`);
        } else {
          addChatMessage('bot', `I can recommend typography once you start a project. Fill out the form to get full design system.`);
        }
      }
    } else if (lower.includes('style') || lower.includes('styl') || lower.includes('effect')) {
      if (state.designSystem) {
        const s = state.designSystem.style;
        addChatMessage('bot', `✨ <strong>Style: ${s.name}</strong>\n\n• ${s.effects}\n• ${s.performance} | ${s.accessibility}\n• Keywords: ${s.keywords.split(',').slice(0,5).join(', ')}\n\nAlternatives: ${state.designSystem.alternatives.styles.join(', ')}`);
      } else {
        addChatMessage('bot', `Start a project first to get AI-powered style recommendations from UI/UX Pro Max.`);
      }
    } else if (lower.includes('css') || lower.includes('variable') || lower.includes('proměn')) {
      if (state.designSystem) {
        addChatMessage('bot', `📄 CSS variables are ready! Click <strong style="color:var(--accent)">🎨 Design System</strong> in the top nav, then hit "Copy" on the CSS block. Or I can show them here:\n\n<code>${state.designSystem.colors.primary}</code> primary\n<code>${state.designSystem.colors.accent}</code> accent\n<code>${state.designSystem.colors.background}</code> background`);
      } else {
        addChatMessage('bot', `CSS variables will be generated once you start a project. Fill in the form to begin!`);
      }
    } else if (lower.includes('skill') || lower.includes('cinematic')) {
      addChatMessage('bot', `Yeah, the cinematic-sites skill is in the skills folder:\n\n- <strong style="color:var(--accent)">SKILL.md</strong> — the full skill definition (brand analysis, AI hero animations with NB Pro + Kling 3.0, scroll-driven modules, Vercel deploy)\n\nPowered by <strong>UI/UX Pro Max</strong> design intelligence.`);
    } else if (lower.includes('module') || lower.includes('component')) {
      addChatMessage('bot', `We have 30 cinematic modules ready. Click "Browse Modules" to see them all, or tell me your industry and I'll recommend the best 3-4 for your project.`);
    } else if (lower.includes('deploy') || lower.includes('vercel')) {
      addChatMessage('bot', `🚀 For deployment, I'll use Vercel CLI:\n\n<code>npx vercel --prod</code>\n\nI'll optimize all assets first, run Lighthouse checks, and handle DNS. Step 4 covers this.`);
    } else if (lower.includes('url') || lower.includes('http')) {
      const urlMatch = userText.match(/(https?:\/\/[^\s]+)/);
      if (urlMatch) {
        addChatMessage('bot', `🔗 Got it — <strong style="color:var(--accent)">${urlMatch[1]}</strong>\n\nLet me pull the site and analyze the brand. Starting Step 1: Brand Analysis now.`);
        if (state.project) {
          state.project.url = urlMatch[1];
        }
      } else {
        addChatMessage('bot', `Alright, send me the URL and I'll use the cinematic sites skill to transform it.`);
      }
    } else if (lower.includes('help') || lower.includes('how') || lower.includes('pomoc')) {
      addChatMessage('bot', `Here's how it works:\n\n1️⃣ <strong>Brand Analysis</strong> — I scrape your site, extract colors/fonts/copy\n2️⃣ <strong>Scene Generation</strong> — I suggest 3 cinematic hero concepts\n3️⃣ <strong>Website Build</strong> — I assemble modules into a production site\n4️⃣ <strong>Deploy</strong> — Push to Vercel with performance checks\n\n🎨 <strong>UI/UX Pro Max</strong> generates your Design System automatically!\n\nFill in the form to start, or just paste a URL!`);
    } else {
      const responses = [
        `Got it. Let me know if you need anything specific about the build process.`,
        `Understood. I'm here whenever you're ready to proceed.`,
        `Roger. The pipeline is standing by — just say the word.`,
        `All right. Need me to generate scenes, pick modules, or deploy?`,
      ];
      addChatMessage('bot', responses[Math.floor(Math.random() * responses.length)]);
    }
  }

  // ════════════════════════════════════════
  // DRAGGABLE CHAT WINDOW
  // ════════════════════════════════════════
  (function initDrag() {
    document.addEventListener('DOMContentLoaded', () => {
      const titlebar = document.getElementById('chat-titlebar');
      const chatWin = document.getElementById('chat-window');
      if (!titlebar || !chatWin) return;

      let isDragging = false;
      let startX, startY, startRight, startBottom;

      titlebar.addEventListener('mousedown', (e) => {
        if (e.target.closest('button')) return;
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
        startRight = parseInt(getComputedStyle(chatWin).right) || 20;
        startBottom = parseInt(getComputedStyle(chatWin).bottom) || 80;
        titlebar.style.cursor = 'grabbing';
        e.preventDefault();
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const dx = startX - e.clientX;
        const dy = startY - e.clientY;
        chatWin.style.right = Math.max(0, startRight + dx) + 'px';
        chatWin.style.bottom = Math.max(0, startBottom + dy) + 'px';
      });

      document.addEventListener('mouseup', () => {
        isDragging = false;
        if (titlebar) titlebar.style.cursor = 'grab';
      });
    });
  })();

  // ════════════════════════════════════════
  // PUBLIC API
  // ════════════════════════════════════════
  document.addEventListener('DOMContentLoaded', init);

  return {
    setView,
    submitQuestionnaire,
    onStepClick,
    toggleSkill,
    toggleModule,
    togglePlay,
    toggleChat,
    minimizeChat,
    maximizeChat,
    sendMessage,
    selectAgent,
    renderDesignSystem,
  };
})();

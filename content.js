/**
 * Technical SEO Analyzer - Content Script
 * Injects and manages the header bar UI with tabbed analysis panels
 */

(function() {
  'use strict';

  // Phosphor Icons (Regular weight, 256x256 viewBox)
  const ICONS = {
    sun: 'M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z',
    moon: 'M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z',
    eye: 'M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z',
    eyeClosed: 'M228,175a8,8,0,0,1-10.92-3l-19-33.2A123.23,123.23,0,0,1,162,155.46l5.87,35.22a8,8,0,0,1-6.58,9.21A8.4,8.4,0,0,1,160,200a8,8,0,0,1-7.88-6.69l-5.77-34.58a133.06,133.06,0,0,1-36.68,0l-5.77,34.58A8,8,0,0,1,96,200a8.4,8.4,0,0,1-1.32-.11,8,8,0,0,1-6.58-9.21L94,155.46a123.23,123.23,0,0,1-36.06-16.69L39,172A8,8,0,1,1,25.06,164l20-35a153.47,153.47,0,0,1-19.3-20A8,8,0,1,1,38.22,99c16.6,20.54,45.64,45,89.78,45s73.18-24.49,89.78-45A8,8,0,1,1,230.22,109a153.47,153.47,0,0,1-19.3,20l20,35A8,8,0,0,1,228,175Z',
    info: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z',
    coffee: 'M80,56V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,120,64Zm32,0a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,152,64Zm96,56v8a40,40,0,0,1-37.51,39.91,96.59,96.59,0,0,1-27,40.09H208a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H56.54A96.3,96.3,0,0,1,24,136V88a8,8,0,0,1,8-8H208A40,40,0,0,1,248,120ZM200,96H40v40a80.27,80.27,0,0,0,45.12,72h69.76A80.27,80.27,0,0,0,200,136Zm32,24a24,24,0,0,0-16-22.62V136a95.78,95.78,0,0,1-1.2,15A24,24,0,0,0,232,128Z',
    gear: 'M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm88-29.84q.06-2.16,0-4.32l14.92-18.64a8,8,0,0,0,1.48-7.06,107.21,107.21,0,0,0-10.88-26.25,8,8,0,0,0-6-3.93l-23.72-2.64q-1.48-1.56-3-3L186,40.54a8,8,0,0,0-3.94-6,107.71,107.71,0,0,0-26.25-10.87,8,8,0,0,0-7.06,1.49L130.16,40Q128,40,125.84,40L107.2,25.11a8,8,0,0,0-7.06-1.48A107.6,107.6,0,0,0,73.89,34.51a8,8,0,0,0-3.93,6L67.32,64.27q-1.56,1.49-3,3L40.54,70a8,8,0,0,0-6,3.94,107.71,107.71,0,0,0-10.87,26.25,8,8,0,0,0,1.49,7.06L40,125.84Q40,128,40,130.16L25.11,148.8a8,8,0,0,0-1.48,7.06,107.21,107.21,0,0,0,10.88,26.25,8,8,0,0,0,6,3.93l23.72,2.64q1.49,1.56,3,3L70,215.46a8,8,0,0,0,3.94,6,107.71,107.71,0,0,0,26.25,10.87,8,8,0,0,0,7.06-1.49L125.84,216q2.16.06,4.32,0l18.64,14.92a8,8,0,0,0,7.06,1.48,107.21,107.21,0,0,0,26.25-10.88,8,8,0,0,0,3.93-6l2.64-23.72q1.56-1.48,3-3L215.46,186a8,8,0,0,0,6-3.94,107.71,107.71,0,0,0,10.87-26.25,8,8,0,0,0-1.49-7.06Zm-16.1-6.5a73.93,73.93,0,0,1,0,8.68,8,8,0,0,0,1.74,5.48l14.19,17.73a91.57,91.57,0,0,1-6.23,15L187,173.11a8,8,0,0,0-5.1,2.64,74.11,74.11,0,0,1-6.14,6.14,8,8,0,0,0-2.64,5.1l-2.51,22.58a91.32,91.32,0,0,1-15,6.23l-17.74-14.19a8,8,0,0,0-5-1.75h-.48a73.93,73.93,0,0,1-8.68,0,8,8,0,0,0-5.48,1.74L100.45,215.8a91.57,91.57,0,0,1-15-6.23L82.89,187a8,8,0,0,0-2.64-5.1,74.11,74.11,0,0,1-6.14-6.14,8,8,0,0,0-5.1-2.64L46.43,170.6a91.32,91.32,0,0,1-6.23-15l14.19-17.74a8,8,0,0,0,1.74-5.48,73.93,73.93,0,0,1,0-8.68,8,8,0,0,0-1.74-5.48L40.2,100.45a91.57,91.57,0,0,1,6.23-15L69,82.89a8,8,0,0,0,5.1-2.64,74.11,74.11,0,0,1,6.14-6.14A8,8,0,0,0,82.89,69L85.4,46.43a91.32,91.32,0,0,1,15-6.23l17.74,14.19a8,8,0,0,0,5.48,1.74,73.93,73.93,0,0,1,8.68,0,8,8,0,0,0,5.48-1.74L155.55,40.2a91.57,91.57,0,0,1,15,6.23L173.11,69a8,8,0,0,0,2.64,5.1,74.11,74.11,0,0,1,6.14,6.14,8,8,0,0,0,5.1,2.64l22.58,2.51a91.32,91.32,0,0,1,6.23,15l-14.19,17.74A8,8,0,0,0,199.87,123.66Z'
  };

  /**
   * Render a Phosphor icon as inline SVG.
   *
   * @param {string} name Icon key from ICONS object.
   * @param {number} [size=16] Display size in pixels.
   * @returns {string} SVG markup string.
   */
  function icon(name, size = 16) {
    const path = ICONS[name];
    if (!path) return '';
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 256 256" fill="currentColor" class="tseo-icon"><path d="${path}"/></svg>`;
  }

  // ========================================
  // State
  // ========================================

  let isExpanded = false;
  let isOptionsOpen = false;
  let barElement = null;
  let activeTab = 'headings';
  let settings = {
    theme: 'dark',
    hidden: false,
    defaultHidden: false
  };

  // Tab definitions
  const TABS = [
    { id: 'headings', label: 'Headings', summaryLabel: 'H' },
    { id: 'meta', label: 'Meta', summaryLabel: 'Meta' },
    { id: 'links', label: 'Links', summaryLabel: 'Links' },
    { id: 'images', label: 'Images', summaryLabel: 'Images' },
    { id: 'schema', label: 'Schema', summaryLabel: 'Schema' },
    { id: 'performance', label: 'Performance', summaryLabel: 'Perf' }
  ];

  // Get current site hostname for storage key
  const siteKey = window.location.hostname;

  // ========================================
  // Settings Management
  // ========================================

  /**
   * Load settings from chrome.storage.local.
   */
  async function loadSettings() {
    try {
      const result = await chrome.storage.local.get(['tseoGlobal', `tseoSite_${siteKey}`]);
      const globalSettings = result.tseoGlobal || {};
      const siteSettings = result[`tseoSite_${siteKey}`] || {};

      settings.theme = globalSettings.theme || 'dark';
      settings.defaultHidden = globalSettings.defaultHidden || false;
      // Per-site override, or fall back to global default
      settings.hidden = siteSettings.hidden !== undefined ? siteSettings.hidden : settings.defaultHidden;

      applySettings();
    } catch (e) {
      console.error('TSEO: Failed to load settings', e);
    }
  }

  /**
   * Save settings to chrome.storage.local.
   *
   * @param {boolean} global Whether to save global settings too.
   */
  async function saveSettings(global = false) {
    try {
      if (global) {
        await chrome.storage.local.set({ tseoGlobal: { theme: settings.theme, defaultHidden: settings.defaultHidden } });
      }
      await chrome.storage.local.set({ [`tseoSite_${siteKey}`]: { hidden: settings.hidden } });
    } catch (e) {
      console.error('TSEO: Failed to save settings', e);
    }
  }

  /**
   * Apply current settings to the bar UI.
   */
  function applySettings() {
    if (!barElement) return;

    // Apply theme
    barElement.setAttribute('data-theme', settings.theme);
    document.documentElement.setAttribute('data-tseo-theme', settings.theme);

    // Apply visibility
    if (settings.hidden) {
      barElement.classList.add('tseo-hidden');
      document.body?.classList.remove('tseo-analyzer-active', 'tseo-analyzer-expanded');
      document.documentElement.classList.remove('tseo-analyzer-active', 'tseo-analyzer-expanded');
    } else {
      barElement.classList.remove('tseo-hidden');
      if (isExpanded) {
        document.body?.classList.add('tseo-analyzer-expanded');
        document.documentElement.classList.add('tseo-analyzer-expanded');
      } else {
        document.body?.classList.add('tseo-analyzer-active');
        document.documentElement.classList.add('tseo-analyzer-active');
      }
    }
  }

  // ========================================
  // Theme & Visibility Toggles
  // ========================================

  function toggleTheme() {
    settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
    applySettings();
    saveSettings(true);
    updateOptionsMenu();
  }

  function toggleVisibility() {
    settings.hidden = !settings.hidden;
    applySettings();
    saveSettings();
    closeOptionsMenu();
  }

  function toggleDefaultVisibility() {
    settings.defaultHidden = !settings.defaultHidden;
    saveSettings(true);
    updateOptionsMenu();
  }

  // ========================================
  // Options Menu
  // ========================================

  function closeOptionsMenu() {
    isOptionsOpen = false;
    const menu = barElement?.querySelector('.tseo-options-menu');
    if (menu) menu.classList.remove('tseo-open');
  }

  function toggleOptionsMenu(e) {
    e.stopPropagation();
    isOptionsOpen = !isOptionsOpen;
    const menu = barElement.querySelector('.tseo-options-menu');
    if (isOptionsOpen) {
      menu.classList.add('tseo-open');
      updateOptionsMenu();
    } else {
      menu.classList.remove('tseo-open');
    }
  }

  function updateOptionsMenu() {
    const menu = barElement?.querySelector('.tseo-options-menu');
    if (!menu) return;

    menu.innerHTML = `
      <div class="tseo-option-item" data-action="toggle-theme">
        <span class="tseo-option-icon">${settings.theme === 'dark' ? icon('sun') : icon('moon')}</span>
        <span class="tseo-option-label">${settings.theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
      </div>
      <div class="tseo-option-item" data-action="toggle-visibility">
        <span class="tseo-option-icon">${icon('eyeClosed')}</span>
        <span class="tseo-option-label">Hide on this site</span>
      </div>
      <div class="tseo-option-item" data-action="toggle-default-visibility">
        <span class="tseo-option-icon">${settings.defaultHidden ? icon('eye') : icon('eyeClosed')}</span>
        <span class="tseo-option-label">${settings.defaultHidden ? 'Show by default' : 'Hide by default'}</span>
      </div>
      <div class="tseo-option-divider"></div>
      <a href="https://buymeacoffee.com/wasim.alhafez" target="_blank" rel="noopener" class="tseo-option-item tseo-option-coffee">
        <span class="tseo-option-icon">${icon('coffee')}</span>
        <span class="tseo-option-label">Buy me a coffee</span>
      </a>
      <div class="tseo-option-divider"></div>
      <div class="tseo-option-item tseo-option-info">
        <span class="tseo-option-icon">${icon('info')}</span>
        <span class="tseo-option-label">Technical SEO Analyzer v1.0.0</span>
      </div>
    `;

    // Add event listeners
    menu.querySelector('[data-action="toggle-theme"]').addEventListener('click', toggleTheme);
    menu.querySelector('[data-action="toggle-visibility"]').addEventListener('click', toggleVisibility);
    menu.querySelector('[data-action="toggle-default-visibility"]').addEventListener('click', toggleDefaultVisibility);
  }

  // ========================================
  // Tab Switching
  // ========================================

  /**
   * Switch to a specific tab.
   *
   * @param {string} tabName The tab ID to switch to.
   */
  function switchTab(tabName) {
    activeTab = tabName;

    // Update tab navigation
    const tabs = barElement.querySelectorAll('.tseo-tab');
    tabs.forEach(tab => {
      if (tab.dataset.tab === tabName) {
        tab.classList.add('tseo-active');
      } else {
        tab.classList.remove('tseo-active');
      }
    });

    // Update tab content
    const contents = barElement.querySelectorAll('.tseo-tab-content');
    contents.forEach(content => {
      if (content.dataset.tab === tabName) {
        content.classList.add('tseo-active');
      } else {
        content.classList.remove('tseo-active');
      }
    });
  }

  // ========================================
  // Toggle Details Panel
  // ========================================

  function toggleDetails() {
    isExpanded = !isExpanded;
    const panel = barElement.querySelector('.tseo-details-panel');
    const toggleBtn = barElement.querySelector('.tseo-toggle-btn');

    if (isExpanded) {
      panel.classList.add('tseo-open');
      toggleBtn.textContent = '\u2715';
      toggleBtn.title = 'Close details panel';
      document.body?.classList.add('tseo-analyzer-expanded');
      document.body?.classList.remove('tseo-analyzer-active');
      document.documentElement.classList.add('tseo-analyzer-expanded');
      document.documentElement.classList.remove('tseo-analyzer-active');
    } else {
      panel.classList.remove('tseo-open');
      toggleBtn.textContent = '\u24D8';
      toggleBtn.title = 'Show detailed breakdown';
      document.body?.classList.remove('tseo-analyzer-expanded');
      document.body?.classList.add('tseo-analyzer-active');
      document.documentElement.classList.remove('tseo-analyzer-expanded');
      document.documentElement.classList.add('tseo-analyzer-active');
    }
  }

  // ========================================
  // Create Bar
  // ========================================

  function createBar() {
    const bar = document.createElement('div');
    bar.id = 'tseo-bar';
    bar.setAttribute('data-theme', settings.theme);

    // Build summary items HTML
    let summaryItemsHtml = '';
    for (const tab of TABS) {
      summaryItemsHtml += `
        <div class="tseo-summary-item" data-tab="${tab.id}" title="${tab.label}: analyzing...">
          <span class="tseo-summary-label">${tab.summaryLabel}:</span>
          <span class="tseo-summary-count" data-summary="${tab.id}">0</span>
          <span class="tseo-summary-dot tseo-dot-pass" data-dot="${tab.id}"></span>
        </div>
      `;
    }

    // Build tab navigation HTML
    let tabNavHtml = '';
    for (const tab of TABS) {
      const activeClass = tab.id === activeTab ? ' tseo-active' : '';
      tabNavHtml += `<button class="tseo-tab${activeClass}" data-tab="${tab.id}">${tab.label}</button>`;
    }

    // Build tab content HTML
    let tabContentHtml = '';
    for (const tab of TABS) {
      const activeClass = tab.id === activeTab ? ' tseo-active' : '';
      tabContentHtml += `
        <div class="tseo-tab-content${activeClass}" data-tab="${tab.id}">
          <div class="tseo-loading">Analysis running...</div>
        </div>
      `;
    }

    bar.innerHTML = `
      <div class="tseo-bar-compact">
        <div class="tseo-logo-wrapper">
          <span class="tseo-logo" title="Click for options"><img src="${chrome.runtime.getURL('icons/tseo-logo.svg')}" alt="TSEO" class="tseo-logo-img"></span>
          <div class="tseo-options-menu"></div>
        </div>
        <div class="tseo-summary-items">
          ${summaryItemsHtml}
        </div>
        <div class="tseo-separator"></div>
        <button class="tseo-toggle-btn" title="Show detailed breakdown">\u24D8</button>
      </div>
      <div class="tseo-details-panel">
        <div class="tseo-tabs">
          ${tabNavHtml}
        </div>
        ${tabContentHtml}
      </div>
    `;

    // Event listeners: Logo / options menu
    const logo = bar.querySelector('.tseo-logo');
    logo.addEventListener('click', toggleOptionsMenu);

    // Event listeners: Toggle details
    const toggleBtn = bar.querySelector('.tseo-toggle-btn');
    toggleBtn.addEventListener('click', toggleDetails);

    // Event listeners: Tab navigation buttons
    const tabButtons = bar.querySelectorAll('.tseo-tab');
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        switchTab(btn.dataset.tab);
      });
    });

    // Event listeners: Summary item clicks (expand + switch tab)
    const summaryItems = bar.querySelectorAll('.tseo-summary-item');
    summaryItems.forEach(item => {
      item.addEventListener('click', () => {
        const tabId = item.dataset.tab;
        if (!isExpanded) {
          toggleDetails();
        }
        switchTab(tabId);
      });
    });

    // Close options menu when clicking outside
    document.addEventListener('click', (e) => {
      if (isOptionsOpen && !e.target.closest('.tseo-logo-wrapper')) {
        closeOptionsMenu();
      }
    });

    return bar;
  }

  // ========================================
  // Summary Badge Updates
  // ========================================

  /**
   * Update a summary badge in the compact bar.
   *
   * @param {string} category Tab ID (headings, meta, links, images, schema, performance).
   * @param {object} issues Object with { count: number, status: 'pass'|'warn'|'error'|'info' }.
   */
  function updateSummaryBadge(category, issues) {
    if (!barElement) return;

    const countEl = barElement.querySelector(`[data-summary="${category}"]`);
    const dotEl = barElement.querySelector(`[data-dot="${category}"]`);

    if (countEl) {
      countEl.textContent = String(issues.count);
    }

    if (dotEl) {
      dotEl.className = 'tseo-summary-dot';
      switch (issues.status) {
        case 'pass': dotEl.classList.add('tseo-dot-pass'); break;
        case 'warn': dotEl.classList.add('tseo-dot-warn'); break;
        case 'error': dotEl.classList.add('tseo-dot-error'); break;
        case 'info': dotEl.classList.add('tseo-dot-info'); break;
        default: dotEl.classList.add('tseo-dot-neutral'); break;
      }
    }

    // Update summary item tooltip
    const summaryItem = barElement.querySelector(`.tseo-summary-item[data-tab="${category}"]`);
    if (summaryItem) {
      const tabDef = TABS.find(t => t.id === category);
      const label = tabDef ? tabDef.label : category;
      summaryItem.title = `${label}: ${issues.count} issue${issues.count !== 1 ? 's' : ''} (${issues.status})`;
    }
  }

  // ========================================
  // Placeholder Render Functions (to be filled by analysis modules)
  // ========================================

  function renderHeadingsTab(data) { /* TODO: Task 4 */ }
  function renderMetaTab(data) { /* TODO: Task 5 */ }
  function renderLinksTab(data) { /* TODO: Task 6 */ }
  function renderImagesTab(data) { /* TODO: Task 7 */ }
  function renderSchemaTab(data) { /* TODO: Task 8 */ }
  function renderPerformanceTab(data) { /* TODO: Task 9 */ }

  // ========================================
  // Message Listeners
  // ========================================

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === 'TSEO_APPLY_SETTINGS') {
      // Direct settings from popup - no storage read needed
      settings.theme = message.settings.theme;
      settings.defaultHidden = message.settings.defaultHidden;
      settings.hidden = message.settings.hidden;
      applySettings();
    } else if (message.type === 'TSEO_TOGGLE_VISIBILITY') {
      settings.hidden = !settings.hidden;
      applySettings();
      saveSettings();
    } else if (message.type === 'TSEO_RELOAD_SETTINGS') {
      loadSettings();
    }
  });

  // ========================================
  // Initialize
  // ========================================

  async function init() {
    // Don't inject in iframes
    if (window.self !== window.top) return;

    // Don't inject if already exists
    if (document.getElementById('tseo-bar')) return;

    // Load settings first
    await loadSettings();

    // Create and inject the bar
    barElement = createBar();

    // Insert bar after <head>, before <body> - inside <html>
    if (document.body) {
      document.documentElement.insertBefore(barElement, document.body);
    } else if (document.head) {
      document.head.insertAdjacentElement('afterend', barElement);
    } else {
      document.documentElement.prepend(barElement);
    }

    applySettings();

    // Analysis modules will be called here
  }

  // Run init
  init();
})();

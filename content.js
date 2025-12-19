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

  /**
   * Format byte values into human-readable units.
   *
   * @param {number} bytes Raw byte count.
   * @returns {string} Formatted string (e.g. "1.5 MB").
   */
  function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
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
        <button class="tseo-reanalyze-btn" title="Re-analyze page">\u21BB</button>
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

    // Event listeners: Re-analyze button
    const reanalyzeBtn = bar.querySelector('.tseo-reanalyze-btn');
    reanalyzeBtn.addEventListener('click', () => {
      reanalyzeBtn.style.transform = 'rotate(360deg)';
      reanalyzeBtn.style.transition = 'transform 0.5s';
      setTimeout(() => { reanalyzeBtn.style.transform = ''; reanalyzeBtn.style.transition = ''; }, 500);
      runAnalysis();
    });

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
  // Helper: Render Issues List
  // ========================================

  /**
   * Build HTML for an array of issue objects.
   *
   * @param {Array<{type: string, message: string}>} issues
   * @returns {string} HTML string
   */
  function renderIssues(issues) {
    if (!issues || issues.length === 0) return '';
    return issues.map(issue => {
      const typeClass = issue.type === 'error' ? 'tseo-issue-error'
        : issue.type === 'warning' ? 'tseo-issue-warning'
        : issue.type === 'pass' ? 'tseo-issue-pass'
        : 'tseo-issue-info';
      const iconChar = issue.type === 'error' ? '\u2717'
        : issue.type === 'warning' ? '\u26A0'
        : issue.type === 'pass' ? '\u2713'
        : '\u2139';
      return `<div class="tseo-issue ${typeClass}">
        <span class="tseo-issue-icon">${iconChar}</span>
        <span class="tseo-issue-text">${issue.message}</span>
      </div>`;
    }).join('');
  }

  // ========================================
  // Task 4: Headings Analysis
  // ========================================

  /**
   * Analyse all heading elements on the page.
   *
   * @returns {{ headings: Array, issues: Array, counts: Object }}
   */
  function analyzeHeadings() {
    const headingEls = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    const headings = [];
    const issues = [];
    const counts = { h1: 0, h2: 0, h3: 0, h4: 0, h5: 0, h6: 0, total: 0 };

    headingEls.forEach(el => {
      // Skip headings inside our own bar
      if (el.closest('#tseo-bar')) return;

      const level = parseInt(el.tagName.charAt(1), 10);
      const text = (el.textContent || '').trim();
      const isEmpty = text.length === 0;
      const isTooLong = text.length > 70;

      counts[`h${level}`]++;
      counts.total++;

      headings.push({ level, text, element: el, isEmpty, isTooLong });
    });

    // Missing H1
    if (counts.h1 === 0) {
      issues.push({ type: 'error', message: 'No <code>&lt;h1&gt;</code> tag found on this page.' });
    }

    // Multiple H1s
    if (counts.h1 > 1) {
      issues.push({ type: 'warning', message: `Multiple <code>&lt;h1&gt;</code> tags found (${counts.h1}). Best practice is to have exactly one.` });
    }

    // Skipped levels
    let prevLevel = 0;
    for (const h of headings) {
      if (prevLevel > 0 && h.level > prevLevel + 1) {
        issues.push({ type: 'warning', message: `Heading level skipped: <code>&lt;h${prevLevel}&gt;</code> \u2192 <code>&lt;h${h.level}&gt;</code> (missing <code>&lt;h${prevLevel + 1}&gt;</code>).` });
      }
      prevLevel = h.level;
    }

    // Empty headings
    const emptyCount = headings.filter(h => h.isEmpty).length;
    if (emptyCount > 0) {
      issues.push({ type: 'error', message: `${emptyCount} empty heading${emptyCount > 1 ? 's' : ''} found.` });
    }

    // Too-long headings
    const longCount = headings.filter(h => h.isTooLong).length;
    if (longCount > 0) {
      issues.push({ type: 'warning', message: `${longCount} heading${longCount > 1 ? 's' : ''} longer than 70 characters.` });
    }

    // All good
    if (issues.length === 0 && counts.total > 0) {
      issues.push({ type: 'pass', message: 'Heading structure looks good.' });
    }

    return { headings, issues, counts };
  }

  /**
   * Render the Headings tab content.
   *
   * @param {{ headings: Array, issues: Array, counts: Object }} data
   */
  function renderHeadingsTab(data) {
    const container = barElement.querySelector('.tseo-tab-content[data-tab="headings"]');
    if (!container) return;

    let html = '';

    // Issues
    html += renderIssues(data.issues);

    // Highlight toggle
    html += `<div class="tseo-section-header">
      <span class="tseo-section-title">Heading Structure</span>
      <label class="tseo-highlight-toggle"><input type="checkbox" id="tseo-highlight-headings"> Highlight headings on page</label>
    </div>`;

    // Heading tree
    if (data.headings.length === 0) {
      html += '<div class="tseo-empty">No headings found on this page.</div>';
    } else {
      html += '<ul class="tseo-heading-tree">';
      data.headings.forEach((h, idx) => {
        const issueClass = h.isEmpty ? ' tseo-heading-error' : h.isTooLong ? ' tseo-heading-warning' : '';
        const issueIndicator = h.isEmpty ? ' <span style="color:#ff4444;font-size:10px;">(empty)</span>'
          : h.isTooLong ? ' <span style="color:#ffcc00;font-size:10px;">(too long)</span>' : '';
        html += `<li class="tseo-heading-item tseo-heading-indent-${h.level}${issueClass}" data-heading-idx="${idx}" style="padding-left:${h.level * 16}px;">
          <span class="tseo-heading-level tseo-h${h.level}">H${h.level}</span>
          <span class="tseo-heading-text">${h.text ? escapeHtml(h.text) : '<em style="color:#ff4444;">empty</em>'}</span>
          ${issueIndicator}
        </li>`;
      });
      html += '</ul>';
    }

    container.innerHTML = html;

    // Click to scroll to heading
    container.querySelectorAll('.tseo-heading-item').forEach(item => {
      item.style.cursor = 'pointer';
      item.addEventListener('click', () => {
        const idx = parseInt(item.dataset.headingIdx, 10);
        const heading = data.headings[idx];
        if (heading && heading.element) {
          heading.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          heading.element.style.transition = 'outline 0.2s';
          heading.element.style.outline = '3px solid #f48120';
          setTimeout(() => { heading.element.style.outline = ''; }, 2000);
        }
      });
    });

    // Highlight toggle handler
    const checkbox = container.querySelector('#tseo-highlight-headings');
    if (checkbox) {
      checkbox.addEventListener('change', () => {
        // Remove existing badges
        document.querySelectorAll('.tseo-highlight-badge').forEach(b => b.remove());

        if (checkbox.checked) {
          data.headings.forEach(h => {
            if (!h.element) return;
            // Position badge relative to heading element
            const computedPos = window.getComputedStyle(h.element).position;
            if (computedPos === 'static') {
              h.element.style.position = 'relative';
              h.element.dataset.tseoWasStatic = 'true';
            }
            const badge = document.createElement('div');
            badge.className = `tseo-highlight-badge tseo-badge-h${h.level}`;
            badge.textContent = `H${h.level}`;
            h.element.appendChild(badge);
          });
        } else {
          // Restore original positioning
          document.querySelectorAll('[data-tseo-was-static]').forEach(el => {
            el.style.position = '';
            delete el.dataset.tseoWasStatic;
          });
        }
      });
    }
  }

  // ========================================
  // Task 5: Meta Tags Analysis
  // ========================================

  /**
   * Analyse meta tags, title, canonical, OG, Twitter cards, hreflang.
   *
   * @returns {{ results: Object, issues: Array }}
   */
  function analyzeMeta() {
    const issues = [];
    const results = {};

    // Title
    const titleEl = document.querySelector('title');
    const titleValue = titleEl ? titleEl.textContent.trim() : '';
    results.title = { value: titleValue, length: titleValue.length };
    if (!titleValue) {
      issues.push({ type: 'error', message: 'Missing <code>&lt;title&gt;</code> tag.' });
    } else if (titleValue.length < 10) {
      issues.push({ type: 'warning', message: `Title is too short (${titleValue.length} chars). Recommended: 10-60 characters.` });
    } else if (titleValue.length > 60) {
      issues.push({ type: 'warning', message: `Title is too long (${titleValue.length} chars). Recommended: max 60 characters.` });
    }

    // Meta Description
    const descEl = document.querySelector('meta[name="description"]');
    const descValue = descEl ? (descEl.getAttribute('content') || '').trim() : '';
    results.description = { value: descValue, length: descValue.length };
    if (!descValue) {
      issues.push({ type: 'error', message: 'Missing meta description.' });
    } else if (descValue.length > 160) {
      issues.push({ type: 'warning', message: `Meta description is too long (${descValue.length} chars). Recommended: max 160 characters.` });
    }

    // Canonical
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const canonicalValue = canonicalEl ? (canonicalEl.getAttribute('href') || '').trim() : '';
    results.canonical = { value: canonicalValue };
    if (!canonicalValue) {
      issues.push({ type: 'warning', message: 'No canonical URL specified.' });
    }

    // Robots
    const robotsEl = document.querySelector('meta[name="robots"]');
    const robotsValue = robotsEl ? (robotsEl.getAttribute('content') || '').trim() : '';
    results.robots = { value: robotsValue };
    if (robotsValue.toLowerCase().includes('noindex')) {
      issues.push({ type: 'error', message: 'Page is set to <code>noindex</code>. Search engines will not index this page.' });
    }

    // Viewport
    const viewportEl = document.querySelector('meta[name="viewport"]');
    const viewportValue = viewportEl ? (viewportEl.getAttribute('content') || '').trim() : '';
    results.viewport = { value: viewportValue };
    if (!viewportValue) {
      issues.push({ type: 'error', message: 'Missing viewport meta tag. Page may not be mobile-friendly.' });
    }

    // Charset
    const charsetEl = document.querySelector('meta[charset]') || document.querySelector('meta[http-equiv="Content-Type"]');
    const charsetValue = charsetEl ? (charsetEl.getAttribute('charset') || charsetEl.getAttribute('content') || '').trim() : '';
    results.charset = { value: charsetValue };
    if (!charsetValue) {
      issues.push({ type: 'warning', message: 'No charset declaration found.' });
    }

    // Open Graph
    const ogTags = ['og:title', 'og:description', 'og:image', 'og:url', 'og:type'];
    results.openGraph = {};
    const missingOG = [];
    ogTags.forEach(tag => {
      const el = document.querySelector(`meta[property="${tag}"]`);
      const val = el ? (el.getAttribute('content') || '').trim() : '';
      results.openGraph[tag] = val;
      if (!val) missingOG.push(tag);
    });
    if (missingOG.length > 0) {
      issues.push({ type: 'warning', message: `Missing Open Graph tags: <code>${missingOG.join('</code>, <code>')}</code>` });
    }

    // Twitter Card
    const twitterTags = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image'];
    results.twitterCard = {};
    const missingTwitter = [];
    twitterTags.forEach(tag => {
      const el = document.querySelector(`meta[name="${tag}"]`) || document.querySelector(`meta[property="${tag}"]`);
      const val = el ? (el.getAttribute('content') || '').trim() : '';
      results.twitterCard[tag] = val;
      if (!val) missingTwitter.push(tag);
    });
    if (missingTwitter.length > 0) {
      issues.push({ type: 'info', message: `Missing Twitter Card tags: <code>${missingTwitter.join('</code>, <code>')}</code>` });
    }

    // Hreflang
    const hreflangEls = document.querySelectorAll('link[rel="alternate"][hreflang]');
    results.hreflang = [];
    hreflangEls.forEach(el => {
      results.hreflang.push({ lang: el.getAttribute('hreflang'), href: el.getAttribute('href') });
    });

    // All good
    if (issues.length === 0) {
      issues.push({ type: 'pass', message: 'All meta tags look good.' });
    }

    return { results, issues };
  }

  /**
   * Render the Meta tab content.
   *
   * @param {{ results: Object, issues: Array }} data
   */
  function renderMetaTab(data) {
    const container = barElement.querySelector('.tseo-tab-content[data-tab="meta"]');
    if (!container) return;

    const r = data.results;
    let html = '';

    // Issues
    html += renderIssues(data.issues);

    html += '<div class="tseo-section-header"><span class="tseo-section-title">Meta Tags</span></div>';

    // Helper for char count coloring
    function charCountHtml(length, good, warn) {
      const cls = length === 0 ? 'tseo-char-bad'
        : length <= good ? 'tseo-char-good'
        : length <= warn ? 'tseo-char-warn'
        : 'tseo-char-bad';
      return `<span class="tseo-meta-char-count ${cls}">${length} characters</span>`;
    }

    // Title
    html += `<div class="tseo-meta-item">
      <div class="tseo-meta-label">Title</div>
      ${r.title.value ? `<div class="tseo-meta-value">${escapeHtml(r.title.value)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
      ${charCountHtml(r.title.length, 60, 70)}
    </div>`;

    // Description
    html += `<div class="tseo-meta-item">
      <div class="tseo-meta-label">Meta Description</div>
      ${r.description.value ? `<div class="tseo-meta-value">${escapeHtml(r.description.value)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
      ${charCountHtml(r.description.length, 160, 200)}
    </div>`;

    // Canonical
    html += `<div class="tseo-meta-item">
      <div class="tseo-meta-label">Canonical URL</div>
      ${r.canonical.value ? `<div class="tseo-meta-value">${escapeHtml(r.canonical.value)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
    </div>`;

    // Robots
    html += `<div class="tseo-meta-item">
      <div class="tseo-meta-label">Robots</div>
      ${r.robots.value ? `<div class="tseo-meta-value">${escapeHtml(r.robots.value)}</div>` : '<div class="tseo-meta-value" style="color:var(--tseo-text-muted);">Not set (defaults to index, follow)</div>'}
    </div>`;

    // Viewport
    html += `<div class="tseo-meta-item">
      <div class="tseo-meta-label">Viewport</div>
      ${r.viewport.value ? `<div class="tseo-meta-value">${escapeHtml(r.viewport.value)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
    </div>`;

    // Charset
    html += `<div class="tseo-meta-item">
      <div class="tseo-meta-label">Charset</div>
      ${r.charset.value ? `<div class="tseo-meta-value">${escapeHtml(r.charset.value)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
    </div>`;

    // Open Graph
    html += '<div class="tseo-section-header"><span class="tseo-section-title">Open Graph</span></div>';
    for (const [tag, val] of Object.entries(r.openGraph)) {
      html += `<div class="tseo-meta-item">
        <div class="tseo-meta-label">${escapeHtml(tag)}</div>
        ${val ? `<div class="tseo-meta-value">${escapeHtml(val)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
      </div>`;
    }

    // Twitter Card
    html += '<div class="tseo-section-header"><span class="tseo-section-title">Twitter Card</span></div>';
    for (const [tag, val] of Object.entries(r.twitterCard)) {
      html += `<div class="tseo-meta-item">
        <div class="tseo-meta-label">${escapeHtml(tag)}</div>
        ${val ? `<div class="tseo-meta-value">${escapeHtml(val)}</div>` : '<div class="tseo-meta-missing">Not set</div>'}
      </div>`;
    }

    // Hreflang
    if (r.hreflang.length > 0) {
      html += '<div class="tseo-section-header"><span class="tseo-section-title">Hreflang</span></div>';
      r.hreflang.forEach(h => {
        html += `<div class="tseo-meta-item">
          <div class="tseo-meta-label">${escapeHtml(h.lang)}</div>
          <div class="tseo-meta-value">${escapeHtml(h.href)}</div>
        </div>`;
      });
    }

    container.innerHTML = html;
  }

  /**
   * Escape HTML special characters to prevent XSS.
   *
   * @param {string} str
   * @returns {string}
   */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  // ========================================
  // Task 6: Links Analysis
  // ========================================

  /**
   * Analyse all links on the page.
   *
   * @returns {{ results: Object, problemLinks: Array }}
   */
  function analyzeLinks() {
    const allLinks = document.querySelectorAll('a');
    const currentHost = window.location.hostname;
    const issues = [];
    const problemLinks = [];
    let total = 0, internal = 0, external = 0, nofollow = 0, dofollow = 0;

    allLinks.forEach(link => {
      // Skip links inside our bar
      if (link.closest('#tseo-bar')) return;

      total++;
      const href = (link.getAttribute('href') || '').trim();
      const rel = (link.getAttribute('rel') || '').toLowerCase();
      const target = (link.getAttribute('target') || '').trim();
      const text = (link.textContent || '').trim();
      const hasImg = link.querySelector('img') !== null;
      const ariaLabel = (link.getAttribute('aria-label') || '').trim();
      const linkProblems = [];

      // Determine internal vs external
      let isExternal = false;
      try {
        if (href && !href.startsWith('#') && !href.startsWith('javascript:') && !href.startsWith('mailto:') && !href.startsWith('tel:')) {
          const url = new URL(href, window.location.href);
          isExternal = url.hostname !== currentHost;
        }
      } catch (e) {
        // Invalid URL
      }

      if (isExternal) {
        external++;
      } else {
        internal++;
      }

      // Nofollow check
      if (rel.includes('nofollow')) {
        nofollow++;
      } else {
        dofollow++;
      }

      // Problem: empty/invalid href
      if (!href || href === '#' || href === 'javascript:void(0)' || href === 'javascript:;' || href === 'javascript:void(0);') {
        linkProblems.push('Empty or invalid href');
      }

      // Problem: missing anchor text
      if (!text && !hasImg && !ariaLabel) {
        linkProblems.push('Missing anchor text');
      }

      // Problem: external link with target="_blank" without rel="noopener"
      if (isExternal && target === '_blank' && !rel.includes('noopener')) {
        linkProblems.push('Missing rel="noopener" on target="_blank"');
      }

      if (linkProblems.length > 0) {
        problemLinks.push({
          element: link,
          text: text || ariaLabel || '[no text]',
          href: href || '[none]',
          isExternal,
          issues: linkProblems
        });
      }
    });

    // Generate issues
    if (problemLinks.length > 0) {
      const emptyHrefCount = problemLinks.filter(l => l.issues.includes('Empty or invalid href')).length;
      const missingTextCount = problemLinks.filter(l => l.issues.includes('Missing anchor text')).length;
      const missingNoopenerCount = problemLinks.filter(l => l.issues.includes('Missing rel="noopener" on target="_blank"')).length;

      if (emptyHrefCount > 0) {
        issues.push({ type: 'error', message: `${emptyHrefCount} link${emptyHrefCount > 1 ? 's' : ''} with empty or invalid href.` });
      }
      if (missingTextCount > 0) {
        issues.push({ type: 'warning', message: `${missingTextCount} link${missingTextCount > 1 ? 's' : ''} missing anchor text.` });
      }
      if (missingNoopenerCount > 0) {
        issues.push({ type: 'warning', message: `${missingNoopenerCount} external link${missingNoopenerCount > 1 ? 's' : ''} with <code>target="_blank"</code> missing <code>rel="noopener"</code>.` });
      }
    }

    if (issues.length === 0 && total > 0) {
      issues.push({ type: 'pass', message: 'All links look good.' });
    }

    return {
      results: { total, internal, external, nofollow, dofollow, issues },
      problemLinks
    };
  }

  /**
   * Render the Links tab content.
   *
   * @param {{ results: Object, problemLinks: Array }} data
   */
  function renderLinksTab(data) {
    const container = barElement.querySelector('.tseo-tab-content[data-tab="links"]');
    if (!container) return;

    const r = data.results;
    let html = '';

    // Summary stats
    html += `<div class="tseo-section-header">
      <span class="tseo-section-title">Link Summary</span>
      <span class="tseo-section-count">Total: ${r.total} | Internal: ${r.internal} | External: ${r.external} | Dofollow: ${r.dofollow} | Nofollow: ${r.nofollow}</span>
    </div>`;

    // Issues
    html += renderIssues(r.issues);

    // Problem links table
    if (data.problemLinks.length > 0) {
      html += '<div class="tseo-section-header"><span class="tseo-section-title">Problem Links</span></div>';
      html += `<div class="tseo-table-header tseo-links-header">
        <span>Link Text</span><span>Type</span><span>Issues</span><span>URL</span>
      </div>`;
      data.problemLinks.forEach((link, idx) => {
        const typeLabel = link.isExternal ? '<span class="tseo-status-external">ext</span>' : '<span class="tseo-status-ok">int</span>';
        html += `<div class="tseo-table-row tseo-links-row" data-link-idx="${idx}" style="cursor:pointer;">
          <span class="tseo-table-url" title="${escapeHtml(link.text)}">${escapeHtml(link.text)}</span>
          <span>${typeLabel}</span>
          <span style="color:#ff4444;font-size:10px;">${link.issues.join(', ')}</span>
          <span class="tseo-table-url" title="${escapeHtml(link.href)}">${escapeHtml(link.href)}</span>
        </div>`;
      });
    }

    if (r.total === 0) {
      html += '<div class="tseo-empty">No links found on this page.</div>';
    }

    container.innerHTML = html;

    // Click to scroll
    container.querySelectorAll('.tseo-table-row[data-link-idx]').forEach(row => {
      row.addEventListener('click', () => {
        const idx = parseInt(row.dataset.linkIdx, 10);
        const link = data.problemLinks[idx];
        if (link && link.element) {
          link.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          link.element.style.transition = 'outline 0.2s';
          link.element.style.outline = '3px solid #f48120';
          setTimeout(() => { link.element.style.outline = ''; }, 2000);
        }
      });
    });
  }

  // ========================================
  // Task 7: Images Analysis
  // ========================================

  /**
   * Analyse all images on the page.
   *
   * @returns {{ images: Array, issues: Array, stats: Object }}
   */
  function analyzeImages() {
    const imgEls = document.querySelectorAll('img');
    const issues = [];
    const images = [];
    let total = 0, missingAlt = 0, missingDimensions = 0, notLazy = 0, oversized = 0;

    // Approximate fold position
    const foldY = window.innerHeight;

    imgEls.forEach(img => {
      // Skip images inside our bar
      if (img.closest('#tseo-bar')) return;

      total++;
      const problems = [];
      const src = img.getAttribute('src') || img.getAttribute('data-src') || '';
      const alt = img.getAttribute('alt');
      const hasWidth = img.hasAttribute('width') || (img.style.width && img.style.width !== 'auto');
      const hasHeight = img.hasAttribute('height') || (img.style.height && img.style.height !== 'auto');
      const loading = (img.getAttribute('loading') || '').toLowerCase();
      const rect = img.getBoundingClientRect();

      // Missing alt
      if (alt === null) {
        missingAlt++;
        problems.push('Missing alt attribute');
      } else if (alt.trim() === '' && !img.getAttribute('role')) {
        // Empty alt is ok for decorative images with role="presentation"
        // but flag if no role is set
        problems.push('Empty alt text (ok if decorative)');
      }

      // Missing width/height (CLS risk)
      if (!hasWidth || !hasHeight) {
        missingDimensions++;
        problems.push('Missing width/height (CLS risk)');
      }

      // Not lazy loaded below fold
      if (rect.top > foldY && loading !== 'lazy') {
        notLazy++;
        problems.push('Below fold, not lazy-loaded');
      }

      // Oversized: natural dimensions > 2x displayed
      if (img.naturalWidth > 0 && img.width > 0 && img.naturalWidth > img.width * 2) {
        oversized++;
        problems.push(`Oversized: ${img.naturalWidth}x${img.naturalHeight} displayed at ${img.width}x${img.height}`);
      }

      if (problems.length > 0) {
        images.push({
          element: img,
          src,
          problems,
          naturalWidth: img.naturalWidth,
          naturalHeight: img.naturalHeight,
          displayWidth: img.width,
          displayHeight: img.height
        });
      }
    });

    // Build issues
    if (missingAlt > 0) {
      issues.push({ type: 'error', message: `${missingAlt} image${missingAlt > 1 ? 's' : ''} missing alt attribute.` });
    }
    if (missingDimensions > 0) {
      issues.push({ type: 'warning', message: `${missingDimensions} image${missingDimensions > 1 ? 's' : ''} missing explicit width/height (CLS risk).` });
    }
    if (notLazy > 0) {
      issues.push({ type: 'warning', message: `${notLazy} below-fold image${notLazy > 1 ? 's' : ''} not using lazy loading.` });
    }
    if (oversized > 0) {
      issues.push({ type: 'warning', message: `${oversized} image${oversized > 1 ? 's' : ''} significantly oversized for display dimensions.` });
    }
    if (issues.length === 0 && total > 0) {
      issues.push({ type: 'pass', message: 'All images look good.' });
    }

    return {
      images,
      issues,
      stats: { total, missingAlt, missingDimensions, notLazy, oversized }
    };
  }

  /**
   * Render the Images tab content.
   *
   * @param {{ images: Array, issues: Array, stats: Object }} data
   */
  function renderImagesTab(data) {
    const container = barElement.querySelector('.tseo-tab-content[data-tab="images"]');
    if (!container) return;

    const s = data.stats;
    let html = '';

    // Stats summary
    html += `<div class="tseo-section-header">
      <span class="tseo-section-title">Image Summary</span>
      <span class="tseo-section-count">Total: ${s.total} | Missing Alt: ${s.missingAlt} | Missing Dimensions: ${s.missingDimensions} | Not Lazy: ${s.notLazy}</span>
    </div>`;

    // Issues
    html += renderIssues(data.issues);

    // Problem images
    if (data.images.length > 0) {
      html += '<div class="tseo-section-header"><span class="tseo-section-title">Problem Images</span></div>';
      html += `<div class="tseo-table-header tseo-images-header">
        <span>Thumb</span><span>Source</span><span>Dimensions</span><span>Issues</span>
      </div>`;
      data.images.forEach((img, idx) => {
        const thumbSrc = img.src ? escapeHtml(img.src) : '';
        const dims = img.naturalWidth > 0 ? `${img.naturalWidth}x${img.naturalHeight}` : 'unknown';
        html += `<div class="tseo-table-row tseo-images-row" data-img-idx="${idx}" style="cursor:pointer;">
          <span>${thumbSrc ? `<img class="tseo-img-thumb" src="${thumbSrc}" alt="">` : '<span style="color:var(--tseo-text-muted);">N/A</span>'}</span>
          <span class="tseo-table-url" title="${escapeHtml(img.src)}">${escapeHtml(img.src.split('/').pop() || img.src)}</span>
          <span>${dims}</span>
          <span style="color:#ff4444;font-size:10px;">${img.problems.join(', ')}</span>
        </div>`;
      });
    }

    if (s.total === 0) {
      html += '<div class="tseo-empty">No images found on this page.</div>';
    }

    container.innerHTML = html;

    // Click to scroll
    container.querySelectorAll('.tseo-table-row[data-img-idx]').forEach(row => {
      row.addEventListener('click', () => {
        const idx = parseInt(row.dataset.imgIdx, 10);
        const img = data.images[idx];
        if (img && img.element) {
          img.element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          img.element.style.transition = 'outline 0.2s';
          img.element.style.outline = '3px solid #f48120';
          setTimeout(() => { img.element.style.outline = ''; }, 2000);
        }
      });
    });
  }

  // ========================================
  // Task 8: Schema/Structured Data Analysis
  // ========================================

  /**
   * Analyse structured data (JSON-LD, Microdata, RDFa).
   *
   * @returns {{ schemas: Array, issues: Array }}
   */
  function analyzeSchema() {
    const schemas = [];
    const issues = [];

    // JSON-LD
    const jsonLdScripts = document.querySelectorAll('script[type="application/ld+json"]');
    jsonLdScripts.forEach((script, idx) => {
      const raw = script.textContent.trim();
      try {
        const parsed = JSON.parse(raw);
        const types = [];
        if (parsed['@type']) {
          types.push(parsed['@type']);
        }
        if (parsed['@graph'] && Array.isArray(parsed['@graph'])) {
          parsed['@graph'].forEach(item => {
            if (item['@type']) types.push(item['@type']);
          });
        }
        schemas.push({
          format: 'JSON-LD',
          type: types.join(', ') || 'Unknown',
          raw: JSON.stringify(parsed, null, 2)
        });
      } catch (e) {
        issues.push({ type: 'error', message: `JSON-LD parse error in script #${idx + 1}: ${e.message}` });
        schemas.push({
          format: 'JSON-LD',
          type: 'Parse Error',
          raw: raw
        });
      }
    });

    // Microdata
    const microdataEls = document.querySelectorAll('[itemscope]');
    microdataEls.forEach(el => {
      if (el.closest('#tseo-bar')) return;
      const itemType = el.getAttribute('itemtype') || 'Unknown';
      const typeName = itemType.split('/').pop();
      schemas.push({
        format: 'Microdata',
        type: typeName,
        raw: `itemtype: ${itemType}\nitemscope element: <${el.tagName.toLowerCase()}>`
      });
    });

    // RDFa
    const rdfaEls = document.querySelectorAll('[typeof]');
    rdfaEls.forEach(el => {
      if (el.closest('#tseo-bar')) return;
      const typeOf = el.getAttribute('typeof') || 'Unknown';
      schemas.push({
        format: 'RDFa',
        type: typeOf,
        raw: `typeof: ${typeOf}\nelement: <${el.tagName.toLowerCase()}>`
      });
    });

    // No structured data
    if (schemas.length === 0) {
      issues.push({ type: 'warning', message: 'No structured data found on this page. Consider adding JSON-LD schema markup.' });
    }

    if (issues.length === 0 && schemas.length > 0) {
      issues.push({ type: 'pass', message: `Found ${schemas.length} structured data block${schemas.length > 1 ? 's' : ''}.` });
    }

    return { schemas, issues };
  }

  /**
   * Render the Schema tab content.
   *
   * @param {{ schemas: Array, issues: Array }} data
   */
  function renderSchemaTab(data) {
    const container = barElement.querySelector('.tseo-tab-content[data-tab="schema"]');
    if (!container) return;

    let html = '';

    // Issues
    html += renderIssues(data.issues);

    // Schema blocks
    if (data.schemas.length > 0) {
      html += '<div class="tseo-section-header"><span class="tseo-section-title">Structured Data</span></div>';
      data.schemas.forEach(schema => {
        html += `<div class="tseo-schema-block">
          <div class="tseo-schema-header">
            <span class="tseo-schema-type">${escapeHtml(schema.type)}</span>
            <span class="tseo-schema-format">${escapeHtml(schema.format)}</span>
          </div>
          <pre class="tseo-schema-json">${escapeHtml(schema.raw)}</pre>
        </div>`;
      });
    } else {
      html += '<div class="tseo-empty">No structured data found.</div>';
    }

    container.innerHTML = html;
  }

  // ========================================
  // Task 9: Performance Analysis
  // ========================================

  /**
   * Analyse page performance metrics.
   *
   * @returns {{ metrics: Object, issues: Array }}
   */
  function analyzePerformance() {
    const issues = [];
    const metrics = {};

    // DOM node count
    const domNodes = document.querySelectorAll('*').length;
    metrics.domNodes = domNodes;
    if (domNodes > 3000) {
      issues.push({ type: 'error', message: `Very high DOM node count: ${domNodes.toLocaleString()} (recommended: under 1,500).` });
    } else if (domNodes > 1500) {
      issues.push({ type: 'warning', message: `High DOM node count: ${domNodes.toLocaleString()} (recommended: under 1,500).` });
    }

    // Scripts and stylesheets
    const scripts = document.querySelectorAll('script[src]');
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"]');
    metrics.scriptCount = scripts.length;
    metrics.stylesheetCount = stylesheets.length;

    // Render-blocking resources
    let renderBlocking = 0;
    stylesheets.forEach(ss => {
      const media = (ss.getAttribute('media') || '').toLowerCase();
      if (media !== 'print' && media !== 'none') {
        renderBlocking++;
      }
    });
    scripts.forEach(s => {
      if (s.closest('#tseo-bar')) return;
      const hasAsync = s.hasAttribute('async');
      const hasDefer = s.hasAttribute('defer');
      const isModule = (s.getAttribute('type') || '').toLowerCase() === 'module';
      if (!hasAsync && !hasDefer && !isModule) {
        renderBlocking++;
      }
    });
    metrics.renderBlocking = renderBlocking;
    if (renderBlocking > 0) {
      issues.push({ type: 'warning', message: `${renderBlocking} potentially render-blocking resource${renderBlocking > 1 ? 's' : ''} detected.` });
    }

    // Performance API - resource timing
    let totalTransferSize = 0;
    let totalRequests = 0;
    try {
      const resources = performance.getEntriesByType('resource');
      totalRequests = resources.length;
      resources.forEach(r => {
        totalTransferSize += r.transferSize || 0;
      });
    } catch (e) {
      // Performance API not available
    }
    metrics.totalTransferSize = totalTransferSize;
    metrics.totalRequests = totalRequests;

    // Navigation timing
    try {
      const nav = performance.getEntriesByType('navigation')[0];
      if (nav) {
        metrics.ttfb = Math.round(nav.responseStart - nav.requestStart);
        metrics.domContentLoaded = Math.round(nav.domContentLoadedEventEnd - nav.startTime);
        metrics.loadTime = Math.round(nav.loadEventEnd - nav.startTime);
        metrics.domInteractive = Math.round(nav.domInteractive - nav.startTime);
        metrics.protocol = nav.nextHopProtocol || 'unknown';

        // TTFB thresholds
        if (metrics.ttfb > 600) {
          issues.push({ type: 'error', message: `Slow TTFB: ${metrics.ttfb}ms (recommended: under 200ms).` });
        } else if (metrics.ttfb > 200) {
          issues.push({ type: 'warning', message: `TTFB could be improved: ${metrics.ttfb}ms (recommended: under 200ms).` });
        }

        // Protocol check
        if (metrics.protocol && !metrics.protocol.includes('h2') && !metrics.protocol.includes('h3')) {
          issues.push({ type: 'warning', message: `Using HTTP/1.1 protocol (<code>${escapeHtml(metrics.protocol)}</code>). Consider upgrading to HTTP/2 or HTTP/3.` });
        }

        // Load time
        if (metrics.loadTime > 5000) {
          issues.push({ type: 'error', message: `Slow page load: ${(metrics.loadTime / 1000).toFixed(1)}s.` });
        } else if (metrics.loadTime > 3000) {
          issues.push({ type: 'warning', message: `Page load time: ${(metrics.loadTime / 1000).toFixed(1)}s. Consider optimization.` });
        }
      }
    } catch (e) {
      // Navigation timing not available
    }

    if (issues.length === 0) {
      issues.push({ type: 'pass', message: 'Performance metrics look good.' });
    }

    return { metrics, issues };
  }

  /**
   * Render the Performance tab content.
   *
   * @param {{ metrics: Object, issues: Array }} data
   */
  function renderPerformanceTab(data) {
    const container = barElement.querySelector('.tseo-tab-content[data-tab="performance"]');
    if (!container) return;

    const m = data.metrics;
    let html = '';

    // Issues
    html += renderIssues(data.issues);

    html += '<div class="tseo-section-header"><span class="tseo-section-title">Metrics</span></div>';

    // Metric cards
    html += '<div class="tseo-perf-grid">';

    // DOM Nodes
    const domClass = m.domNodes > 3000 ? 'tseo-perf-poor' : m.domNodes > 1500 ? 'tseo-perf-average' : 'tseo-perf-good';
    html += `<div class="tseo-perf-card">
      <div class="tseo-perf-value ${domClass}">${m.domNodes.toLocaleString()}</div>
      <div class="tseo-perf-label">DOM Nodes</div>
    </div>`;

    // Scripts
    html += `<div class="tseo-perf-card">
      <div class="tseo-perf-value tseo-perf-good">${m.scriptCount}</div>
      <div class="tseo-perf-label">Scripts</div>
    </div>`;

    // Stylesheets
    html += `<div class="tseo-perf-card">
      <div class="tseo-perf-value tseo-perf-good">${m.stylesheetCount}</div>
      <div class="tseo-perf-label">Stylesheets</div>
    </div>`;

    // Render-blocking
    const rbClass = m.renderBlocking > 5 ? 'tseo-perf-poor' : m.renderBlocking > 0 ? 'tseo-perf-average' : 'tseo-perf-good';
    html += `<div class="tseo-perf-card">
      <div class="tseo-perf-value ${rbClass}">${m.renderBlocking}</div>
      <div class="tseo-perf-label">Render-Blocking</div>
    </div>`;

    // Total Requests
    html += `<div class="tseo-perf-card">
      <div class="tseo-perf-value tseo-perf-good">${m.totalRequests}</div>
      <div class="tseo-perf-label">Total Requests</div>
    </div>`;

    // Transfer Size
    html += `<div class="tseo-perf-card">
      <div class="tseo-perf-value tseo-perf-good">${formatBytes(m.totalTransferSize)}</div>
      <div class="tseo-perf-label">Transfer Size</div>
    </div>`;

    // TTFB
    if (m.ttfb !== undefined) {
      const ttfbClass = m.ttfb > 600 ? 'tseo-perf-poor' : m.ttfb > 200 ? 'tseo-perf-average' : 'tseo-perf-good';
      html += `<div class="tseo-perf-card">
        <div class="tseo-perf-value ${ttfbClass}">${m.ttfb}ms</div>
        <div class="tseo-perf-label">TTFB</div>
      </div>`;
    }

    // DOM Content Loaded
    if (m.domContentLoaded !== undefined) {
      const dclClass = m.domContentLoaded > 3000 ? 'tseo-perf-poor' : m.domContentLoaded > 1500 ? 'tseo-perf-average' : 'tseo-perf-good';
      html += `<div class="tseo-perf-card">
        <div class="tseo-perf-value ${dclClass}">${m.domContentLoaded > 1000 ? (m.domContentLoaded / 1000).toFixed(1) + 's' : m.domContentLoaded + 'ms'}</div>
        <div class="tseo-perf-label">DOM Content Loaded</div>
      </div>`;
    }

    // DOM Interactive
    if (m.domInteractive !== undefined) {
      const diClass = m.domInteractive > 3000 ? 'tseo-perf-poor' : m.domInteractive > 1500 ? 'tseo-perf-average' : 'tseo-perf-good';
      html += `<div class="tseo-perf-card">
        <div class="tseo-perf-value ${diClass}">${m.domInteractive > 1000 ? (m.domInteractive / 1000).toFixed(1) + 's' : m.domInteractive + 'ms'}</div>
        <div class="tseo-perf-label">DOM Interactive</div>
      </div>`;
    }

    // Load Time
    if (m.loadTime !== undefined && m.loadTime > 0) {
      const ltClass = m.loadTime > 5000 ? 'tseo-perf-poor' : m.loadTime > 3000 ? 'tseo-perf-average' : 'tseo-perf-good';
      html += `<div class="tseo-perf-card">
        <div class="tseo-perf-value ${ltClass}">${(m.loadTime / 1000).toFixed(1)}s</div>
        <div class="tseo-perf-label">Load Time</div>
      </div>`;
    }

    // Protocol
    if (m.protocol) {
      const protoClass = m.protocol.includes('h2') || m.protocol.includes('h3') ? 'tseo-perf-good' : 'tseo-perf-average';
      html += `<div class="tseo-perf-card">
        <div class="tseo-perf-value ${protoClass}">${escapeHtml(m.protocol)}</div>
        <div class="tseo-perf-label">Protocol</div>
      </div>`;
    }

    html += '</div>'; // close perf-grid

    container.innerHTML = html;
  }

  // ========================================
  // Task 10: Run All Analysis
  // ========================================

  /**
   * Run all analysis modules and update the UI.
   */
  function runAnalysis() {
    if (!barElement) return;

    try {
    // 1. Headings
    const headingsData = analyzeHeadings();
    const headingsErrors = headingsData.issues.filter(i => i.type === 'error').length;
    const headingsWarnings = headingsData.issues.filter(i => i.type === 'warning').length;
    const headingsIssueCount = headingsErrors + headingsWarnings;
    updateSummaryBadge('headings', {
      count: headingsIssueCount,
      status: headingsErrors > 0 ? 'error' : headingsWarnings > 0 ? 'warn' : 'pass'
    });
    renderHeadingsTab(headingsData);

    // 2. Meta
    const metaData = analyzeMeta();
    const metaErrors = metaData.issues.filter(i => i.type === 'error').length;
    const metaWarnings = metaData.issues.filter(i => i.type === 'warning').length;
    const metaIssueCount = metaErrors + metaWarnings;
    updateSummaryBadge('meta', {
      count: metaIssueCount,
      status: metaErrors > 0 ? 'error' : metaWarnings > 0 ? 'warn' : 'pass'
    });
    renderMetaTab(metaData);

    // 3. Links
    const linksData = analyzeLinks();
    const linksErrors = linksData.results.issues.filter(i => i.type === 'error').length;
    const linksWarnings = linksData.results.issues.filter(i => i.type === 'warning').length;
    const linksIssueCount = linksErrors + linksWarnings;
    updateSummaryBadge('links', {
      count: linksIssueCount,
      status: linksErrors > 0 ? 'error' : linksWarnings > 0 ? 'warn' : 'pass'
    });
    renderLinksTab(linksData);

    // 4. Images
    const imagesData = analyzeImages();
    const imagesErrors = imagesData.issues.filter(i => i.type === 'error').length;
    const imagesWarnings = imagesData.issues.filter(i => i.type === 'warning').length;
    const imagesIssueCount = imagesErrors + imagesWarnings;
    updateSummaryBadge('images', {
      count: imagesIssueCount,
      status: imagesErrors > 0 ? 'error' : imagesWarnings > 0 ? 'warn' : 'pass'
    });
    renderImagesTab(imagesData);

    // 5. Schema
    const schemaData = analyzeSchema();
    const schemaErrors = schemaData.issues.filter(i => i.type === 'error').length;
    const schemaWarnings = schemaData.issues.filter(i => i.type === 'warning').length;
    const schemaIssueCount = schemaErrors + schemaWarnings;
    updateSummaryBadge('schema', {
      count: schemaIssueCount,
      status: schemaErrors > 0 ? 'error' : schemaWarnings > 0 ? 'warn' : 'pass'
    });
    renderSchemaTab(schemaData);

    // 6. Performance
    const perfData = analyzePerformance();
    const perfErrors = perfData.issues.filter(i => i.type === 'error').length;
    const perfWarnings = perfData.issues.filter(i => i.type === 'warning').length;
    const perfIssueCount = perfErrors + perfWarnings;
    updateSummaryBadge('performance', {
      count: perfIssueCount,
      status: perfErrors > 0 ? 'error' : perfWarnings > 0 ? 'warn' : 'pass'
    });
    renderPerformanceTab(perfData);

    // Total issues for badge
    const totalIssues = headingsIssueCount + metaIssueCount + linksIssueCount + imagesIssueCount + schemaIssueCount + perfIssueCount;
    try {
      chrome.runtime.sendMessage({ type: 'TSEO_UPDATE_BADGE', issueCount: totalIssues });
    } catch (e) {
      // Extension context may be invalidated
    }

    } catch (err) {
      console.error('TSEO: Analysis failed', err);
    }
  }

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

    // Skip non-HTTP pages (chrome://, about:, edge://, file:// etc.)
    const protocol = window.location.protocol;
    if (!protocol.startsWith('http')) return;

    // Don't inject if already exists
    if (document.getElementById('tseo-bar')) return;

    // Guard against missing document.body (e.g. XML pages, about:blank)
    if (!document.body) return;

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

    // Run initial analysis after DOM is ready
    runAnalysis();

    // Re-analyse after all resources (images, styles) have loaded
    // for accurate image and performance data
    window.addEventListener('load', () => {
      const scheduleReanalysis = window.requestIdleCallback || ((cb) => setTimeout(cb, 100));
      scheduleReanalysis(() => runAnalysis(), { timeout: 1000 });
    });
  }

  // Run init
  init();
})();

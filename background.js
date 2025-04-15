/**
 * Technical SEO Analyzer - Background Service Worker
 * Handles badge updates from content script
 */

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'TSEO_UPDATE_BADGE' && sender.tab) {
    const tabId = sender.tab.id;
    const { issueCount } = message;
    const text = issueCount > 0 ? String(issueCount) : '';
    const color = issueCount > 0 ? '#ff4444' : '#00ff88';
    chrome.action.setBadgeText({ text, tabId });
    chrome.action.setBadgeBackgroundColor({ color, tabId });
  }
});

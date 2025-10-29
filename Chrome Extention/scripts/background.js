// Kanishk AI Assistant - Background Service Worker

// Priority keywords
const PRIORITY_KEYWORDS = {
	high: [
		"github",
		"gmail",
		"calendar",
		"drive",
		"docs",
		"sheets",
		"meet",
		"zoom",
		"work",
		"documentation",
		"tutorial"
	],
	medium: [
		"youtube",
		"notion",
		"figma",
		"slack",
		"teams"
	],
	low: [
		"reddit",
		"twitter",
		"stackoverflow",
		"facebook",
		"medium",
		"instagram",
		"dev.to",
		"news"
	]
};

function calculatePriority(tab) {
	const url = (tab.url || "").toLowerCase();
	const title = (tab.title || "").toLowerCase();
	if (tab.pinned) return 1000;
	if (tab.active) return 900;
	for (const keyword of PRIORITY_KEYWORDS.high) {
		if (url.includes(keyword) || title.includes(keyword)) return 800;
	}
	for (const keyword of PRIORITY_KEYWORDS.medium) {
		if (url.includes(keyword) || title.includes(keyword)) return 500;
	}
	for (const keyword of PRIORITY_KEYWORDS.low) {
		if (url.includes(keyword) || title.includes(keyword)) return 200;
	}
	return 300;
}

async function prioritizeTabs() {
	const tabs = await chrome.tabs.query({ currentWindow: true });
	const tabsWithPriority = tabs.map(tab => ({ tab, priority: calculatePriority(tab) }));
	tabsWithPriority.sort((a, b) => b.priority - a.priority);
	for (let i = 0; i < tabsWithPriority.length; i++) {
		try {
			await chrome.tabs.move(tabsWithPriority[i].tab.id, { index: i });
		} catch (e) {
			// Ignore move failures (e.g., pinned tabs)
		}
	}
	return tabsWithPriority.length;
}

async function closeDuplicates() {
	const tabs = await chrome.tabs.query({ currentWindow: true });
	const urlMap = new Map();
	const duplicates = [];
	tabs.forEach(tab => {
		const key = tab.url || "";
		if (!key) return;
		if (urlMap.has(key)) {
			duplicates.push(tab.id);
		} else {
			urlMap.set(key, tab.id);
		}
	});
	if (duplicates.length > 0) {
		await chrome.tabs.remove(duplicates);
	}
	return duplicates.length;
}

async function groupSimilarTabs() {
	const tabs = await chrome.tabs.query({ currentWindow: true });
	const domainGroups = new Map();
	tabs.forEach(tab => {
		try {
			const url = new URL(tab.url);
			const domain = (url.hostname || "").replace("www.", "");
			if (!domain) return;
			if (!domainGroups.has(domain)) domainGroups.set(domain, []);
			domainGroups.get(domain).push(tab);
		} catch (e) {
			// Ignore invalid URLs like chrome:// URLs
		}
	});
	let groupCount = 0;
	for (const [domain, groupTabs] of domainGroups) {
		if (groupTabs.length > 1) {
			const tabIds = groupTabs.map(t => t.id);
			const groupId = await chrome.tabs.group({ tabIds });
			await chrome.tabGroups.update(groupId, { title: domain, collapsed: false });
			groupCount++;
		}
	}
	return groupCount;
}

async function sortTabs() {
	const tabs = await chrome.tabs.query({ currentWindow: true });
	const pinnedTabs = tabs.filter(t => t.pinned);
	const unpinnedTabs = tabs.filter(t => !t.pinned);
	unpinnedTabs.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
	let index = pinnedTabs.length;
	for (const tab of unpinnedTabs) {
		try {
			await chrome.tabs.move(tab.id, { index: index++ });
		} catch (e) {}
	}
	return unpinnedTabs.length;
}

async function searchWeb(query) {
	const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(query || "")}`;
	await chrome.tabs.create({ url: searchUrl, active: true });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
	(async () => {
		try {
			switch (request.action) {
				case "prioritizeTabs": {
					const prioritized = await prioritizeTabs();
					chrome.runtime.sendMessage({ action: "updateStatus", message: `✅ Prioritized ${prioritized} tabs!` });
					break;
				}
				case "closeDuplicates": {
					const closed = await closeDuplicates();
					chrome.runtime.sendMessage({ action: "updateStatus", message: closed > 0 ? `✅ Closed ${closed} duplicate tabs!` : "No duplicates found." });
					break;
				}
				case "groupSimilar": {
					const groups = await groupSimilarTabs();
					chrome.runtime.sendMessage({ action: "updateStatus", message: `✅ Created ${groups} tab groups!` });
					break;
				}
				case "sortTabs": {
					const sorted = await sortTabs();
					chrome.runtime.sendMessage({ action: "updateStatus", message: `✅ Sorted ${sorted} tabs alphabetically!` });
					break;
				}
				case "searchWeb": {
					await searchWeb(request.query);
					chrome.runtime.sendMessage({ action: "updateStatus", message: `🔎 Searching for: ${request.query}` });
					break;
				}
				default:
					break;
			}
		} catch (error) {
			console.error("Background error:", error);
			chrome.runtime.sendMessage({ action: "updateStatus", message: "❌ Error: " + (error && error.message ? error.message : String(error)) });
		}
	})();
	return true;
});

console.log("Kanishk AI Assistant background service worker loaded!");

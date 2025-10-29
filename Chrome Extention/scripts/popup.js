const statusEl = document.getElementById("status");
const btnPrioritize = document.getElementById("btnPrioritize");
const btnCloseDuplicates = document.getElementById("btnCloseDuplicates");
const btnGroupSimilar = document.getElementById("btnGroupSimilar");
const btnSort = document.getElementById("btnSort");
const searchInput = document.getElementById("searchInput");
const btnSearch = document.getElementById("btnSearch");
const workspaceName = document.getElementById("workspaceName");
const btnSaveWorkspace = document.getElementById("btnSaveWorkspace");
const btnOpenWorkspace = document.getElementById("btnOpenWorkspace");
const btnDeleteWorkspace = document.getElementById("btnDeleteWorkspace");
const workspaceList = document.getElementById("workspaceList");

function setStatus(message) {
	statusEl.textContent = message;
}

// simplified UI: no chat or voice

function normalize(text) {
	return (text || "").trim().toLowerCase();
}

async function loadWorkspaces() {
	const { workspaces = {} } = await chrome.storage.local.get("workspaces");
	workspaceList.innerHTML = "";
	Object.keys(workspaces).sort().forEach(name => {
		const opt = document.createElement("option");
		opt.value = name;
		opt.textContent = name;
		workspaceList.appendChild(opt);
	});
}

async function saveWorkspace(name) {
	if (!name) throw new Error("Workspace name required");
	const tabs = await chrome.tabs.query({ currentWindow: true });
	const data = tabs.map(t => ({ url: t.url, pinned: t.pinned }));
	const store = await chrome.storage.local.get("workspaces");
	const workspaces = store.workspaces || {};
	workspaces[name] = data;
	await chrome.storage.local.set({ workspaces });
	await loadWorkspaces();
}

async function openWorkspace(name) {
	if (!name) throw new Error("Select a workspace");
	const { workspaces = {} } = await chrome.storage.local.get("workspaces");
	const data = workspaces[name];
	if (!data) throw new Error("Workspace not found");
	const win = await chrome.windows.create({});
	for (const entry of data) {
		await chrome.tabs.create({ windowId: win.id, url: entry.url, pinned: !!entry.pinned, active: false });
	}
}

async function deleteWorkspace(name) {
	if (!name) throw new Error("Select a workspace");
	const { workspaces = {} } = await chrome.storage.local.get("workspaces");
	delete workspaces[name];
	await chrome.storage.local.set({ workspaces });
	await loadWorkspaces();
}

function sendAction(action, extra = {}) {
	chrome.runtime.sendMessage({ action, ...extra });
}

chrome.runtime.onMessage.addListener((req) => {
	if (req && req.action === "updateStatus") {
		setStatus(req.message);
	}
});

btnPrioritize.addEventListener("click", () => sendAction("prioritizeTabs"));
btnCloseDuplicates.addEventListener("click", () => sendAction("closeDuplicates"));
btnGroupSimilar.addEventListener("click", () => sendAction("groupSimilar"));
btnSort.addEventListener("click", () => sendAction("sortTabs"));
btnSearch.addEventListener("click", () => {
	const q = searchInput.value.trim();
	if (!q) return;
	sendAction("searchWeb", { query: q });
});

btnSaveWorkspace.addEventListener("click", async () => {
	try {
		const name = (workspaceName.value || "").trim();
		await saveWorkspace(name);
    	const msg = `Saved workspace: ${name}`;
		setStatus(msg);
	} catch (e) {
		setStatus(`Error: ${e.message}`);
	}
});

btnOpenWorkspace.addEventListener("click", async () => {
	try {
		const name = workspaceList.value;
		await openWorkspace(name);
    	const msg = `Opened workspace: ${name}`;
		setStatus(msg);
	} catch (e) {
		setStatus(`Error: ${e.message}`);
	}
});

btnDeleteWorkspace.addEventListener("click", async () => {
	try {
		const name = workspaceList.value;
		await deleteWorkspace(name);
    	const msg = `Deleted workspace: ${name}`;
		setStatus(msg);
	} catch (e) {
		setStatus(`Error: ${e.message}`);
	}
});

// Init
loadWorkspaces();
setStatus("Ready");

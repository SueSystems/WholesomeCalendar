(() => {
  const APP_PREFIX = "wholesomeCalendar:";
  const SNAPSHOT_KEY = "wholesomeCalendar:__backupSnapshot";
  const META_KEY = "wholesomeCalendar:__backupMeta";

  const backupDialog = document.getElementById("backup-dialog");
  const openBackupBtn = document.getElementById("open-backup-btn");
  const closeBackupBtn = document.getElementById("close-backup-btn");
  const snapshotBtn = document.getElementById("snapshot-btn");
  const restoreSnapshotBtn = document.getElementById("restore-snapshot-btn");
  const exportJsonBtn = document.getElementById("export-json-btn");
  const importJsonInput = document.getElementById("import-json-input");
  const backupStatusEl = document.getElementById("backup-status");

  if (!backupDialog || !openBackupBtn) return;

  function collectAppData() {
    const result = {};
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (
        key &&
        key.startsWith(APP_PREFIX) &&
        key !== SNAPSHOT_KEY &&
        key !== META_KEY
      ) {
        result[key] = localStorage.getItem(key);
      }
    }
    return result;
  }

  function writeAppData(entries) {
    const existingKeys = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (
        key &&
        key.startsWith(APP_PREFIX) &&
        key !== SNAPSHOT_KEY &&
        key !== META_KEY
      ) {
        existingKeys.push(key);
      }
    }
    existingKeys.forEach((key) => localStorage.removeItem(key));

    Object.entries(entries).forEach(([key, value]) => {
      if (key.startsWith(APP_PREFIX) && typeof value === "string") {
        localStorage.setItem(key, value);
      }
    });
  }

  function updateBackupStatus(message) {
    if (!backupStatusEl) return;
    if (message) {
      backupStatusEl.textContent = message;
      return;
    }
    const rawMeta = localStorage.getItem(META_KEY);
    if (!rawMeta) {
      backupStatusEl.textContent = "Last backup: Never";
      return;
    }
    try {
      const meta = JSON.parse(rawMeta);
      const formatted = new Date(meta.updatedAt).toLocaleString();
      backupStatusEl.textContent = `Last backup (${meta.type}): ${formatted}`;
    } catch {
      backupStatusEl.textContent = "Last backup: Recorded";
    }
  }

  function recordBackupMeta(type) {
    localStorage.setItem(
      META_KEY,
      JSON.stringify({ type, updatedAt: new Date().toISOString() })
    );
    updateBackupStatus();
  }

  openBackupBtn.addEventListener("click", () => {
    updateBackupStatus();
    backupDialog.showModal();
  });

  closeBackupBtn?.addEventListener("click", () => {
    backupDialog.close();
  });

  snapshotBtn?.addEventListener("click", () => {
    const data = collectAppData();
    localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(data));
    recordBackupMeta("snapshot");
  });

  restoreSnapshotBtn?.addEventListener("click", () => {
    const raw = localStorage.getItem(SNAPSHOT_KEY);
    if (!raw) {
      updateBackupStatus("No saved snapshot found in localStorage.");
      return;
    }
    try {
      const snapshot = JSON.parse(raw);
      if (!snapshot || typeof snapshot !== "object") {
        throw new Error("Invalid snapshot data.");
      }
      writeAppData(snapshot);
      updateBackupStatus("Snapshot restored. Reloading view...");
      window.location.reload();
    } catch (err) {
      updateBackupStatus(`Restore failed: ${err.message}`);
    }
  });

  exportJsonBtn?.addEventListener("click", () => {
    const payload = {
      app: "Wholesome Calendar",
      exportedAt: new Date().toISOString(),
      entries: collectAppData(),
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `wholesome-calendar-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
    recordBackupMeta("JSON export");
  });

  importJsonInput?.addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const entries =
        parsed && typeof parsed === "object" && parsed.entries && typeof parsed.entries === "object"
          ? parsed.entries
          : parsed;

      if (!entries || typeof entries !== "object" || Array.isArray(entries)) {
        throw new Error("Backup file does not contain valid calendar entries.");
      }

      localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(collectAppData()));
      writeAppData(entries);
      recordBackupMeta("JSON import");
      window.location.reload();
    } catch (err) {
      updateBackupStatus(`Import failed: ${err.message}`);
    } finally {
      event.target.value = "";
    }
  });
})();

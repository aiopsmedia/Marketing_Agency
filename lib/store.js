import { genAllData } from './data';

const STORAGE_KEY = 'ozoneeducation-data-v2';

function loadData() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return null;
}

function saveData(data) {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch { /* ignore */ }
}

function initData() {
  let data = loadData();
  if (!data) {
    data = genAllData();
    saveData(data);
  }
  return data;
}

function updateData(updater) {
  const data = loadData() || genAllData();
  const updated = updater(data);
  saveData(updated);
  return updated;
}

function resetData() {
  const data = genAllData();
  saveData(data);
  return data;
}

export { loadData, saveData, initData, updateData, resetData };

const fs = require('fs');
const fsp = require('fs/promises');
const path = require('path');

const queues = new Map();

function enqueue(filePath, task) {
  const previous = queues.get(filePath) || Promise.resolve();
  let release;
  const current = new Promise((resolve) => {
    release = resolve;
  });
  const queued = previous.then(() => current).catch(() => current);
  queues.set(filePath, queued);

  return previous
    .catch(() => undefined)
    .then(task)
    .finally(() => {
      release();
      if (queues.get(filePath) === queued) {
        queues.delete(filePath);
      }
    });
}

async function ensureDir(filePath) {
  await fsp.mkdir(path.dirname(filePath), { recursive: true });
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

async function writeAtomic(filePath, data) {
  await ensureDir(filePath);
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  const payload = `${JSON.stringify(data, null, 2)}\n`;
  await fsp.writeFile(tempPath, payload, 'utf8');
  await fsp.rename(tempPath, filePath);
}

async function backupCorruptFile(filePath) {
  const backupPath = `${filePath}.corrupt.json`;
  try {
    await fsp.copyFile(filePath, backupPath);
  } catch (error) {
    console.error(`Unable to backup malformed JSON at ${filePath}:`, error.message);
  }
}

async function readJsonUnlocked(filePath, defaultValue, validator) {
  await ensureDir(filePath);

  if (!fs.existsSync(filePath)) {
    const initial = clone(defaultValue);
    if (validator) validator(initial);
    await writeAtomic(filePath, initial);
    return initial;
  }

  try {
    const raw = await fsp.readFile(filePath, 'utf8');
    if (!raw.trim()) {
      const initial = clone(defaultValue);
      if (validator) validator(initial);
      await writeAtomic(filePath, initial);
      return initial;
    }
    const parsed = JSON.parse(raw);
    if (validator) validator(parsed);
    return parsed;
  } catch (error) {
    console.error(`Malformed or invalid JSON in ${filePath}:`, error.message);
    await backupCorruptFile(filePath);
    const initial = clone(defaultValue);
    if (validator) validator(initial);
    await writeAtomic(filePath, initial);
    return initial;
  }
}

async function readJson(filePath, defaultValue, validator) {
  return enqueue(filePath, () => readJsonUnlocked(filePath, defaultValue, validator));
}

async function writeJson(filePath, data, validator) {
  return enqueue(filePath, async () => {
    if (validator) validator(data);
    await writeAtomic(filePath, data);
    return data;
  });
}

async function updateJson(filePath, defaultValue, updater, validator) {
  return enqueue(filePath, async () => {
    const current = await readJsonUnlocked(filePath, defaultValue, validator);
    const next = await updater(clone(current));
    if (validator) validator(next);
    await writeAtomic(filePath, next);
    return next;
  });
}

module.exports = {
  readJson,
  writeJson,
  updateJson,
};

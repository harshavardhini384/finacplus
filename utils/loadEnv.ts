import fs from "node:fs";
import path from "node:path";

function decodeEnvFile(filePath: string): string {
  const raw = fs.readFileSync(filePath);
  const utf8Text = raw.toString("utf8");
  if (utf8Text.includes("\u0000")) {
    return raw.toString("utf16le");
  }
  return utf8Text;
}

export function loadEnvFromFile(fileName = ".env"): void {
  const parsed = readEnvFile(fileName);
  for (const [key, value] of Object.entries(parsed)) {
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

export function readEnvFile(fileName = ".env"): Record<string, string> {
  const envPath = path.isAbsolute(fileName) ? fileName : path.resolve(process.cwd(), fileName);
  if (!fs.existsSync(envPath)) {
    return {};
  }

  const text = decodeEnvFile(envPath);
  const parsed: Record<string, string> = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) {
      continue;
    }

    const eqIndex = line.indexOf("=");
    if (eqIndex <= 0) {
      continue;
    }

    const key = line.slice(0, eqIndex).trim().replace(/^\uFEFF/, "");
    const value = line.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, "");
    parsed[key] = value;
  }
  return parsed;
}

#!/usr/bin/env bun
/**
 * Setup script for Odyssey Monorepo
 *
 * Automates:
 * 1. Generate CONVEX_ADMIN_KEY and save to .env.local
 * 2. Prompt for admin email
 * 3. Push env vars to Convex dashboard automatically
 */

import { $ } from "bun";
import { existsSync } from "fs";
import { join } from "path";
import * as readline from "readline";

const ROOT_DIR = join(import.meta.dirname, "..");
const ENV_FILE = join(ROOT_DIR, ".env.local");

function generateAdminKey(): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let key = "";
  for (let i = 0; i < 32; i++) {
    key += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return key;
}

async function prompt(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

async function readEnvFile(): Promise<Record<string, string>> {
  const env: Record<string, string> = {};
  if (!existsSync(ENV_FILE)) return env;

  const content = await Bun.file(ENV_FILE).text();
  for (const line of content.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const [key, ...valueParts] = trimmed.split("=");
    if (key) {
      env[key] = valueParts.join("=");
    }
  }
  return env;
}

async function writeEnvFile(env: Record<string, string>): Promise<void> {
  const lines = Object.entries(env).map(([key, value]) => `${key}=${value}`);
  await Bun.write(ENV_FILE, lines.join("\n") + "\n");
}

async function setConvexEnv(key: string, value: string): Promise<boolean> {
  try {
    await $`bunx convex env set ${key} ${value}`.quiet();
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log("\n🚀 Odyssey Setup\n");

  // Read existing env
  const env = await readEnvFile();

  // 1. Generate or keep CONVEX_ADMIN_KEY
  if (env.CONVEX_ADMIN_KEY) {
    console.log("✓ CONVEX_ADMIN_KEY already exists in .env.local");
  } else {
    env.CONVEX_ADMIN_KEY = generateAdminKey();
    console.log("✓ Generated new CONVEX_ADMIN_KEY");
  }

  // 2. Prompt for admin email
  const existingEmail = env.ADMIN_EMAILS;
  const emailPrompt = existingEmail
    ? `Admin email [${existingEmail}]: `
    : "Admin email: ";

  const inputEmail = await prompt(emailPrompt);
  const adminEmail = inputEmail || existingEmail;

  if (!adminEmail) {
    console.error("❌ Admin email is required");
    process.exit(1);
  }

  env.ADMIN_EMAILS = adminEmail;

  // 3. Save to .env.local
  await writeEnvFile(env);
  console.log("✓ Saved to .env.local");

  // 4. Push to Convex
  console.log("\nPushing environment variables to Convex...");

  const adminKeySet = await setConvexEnv("CONVEX_ADMIN_KEY", env.CONVEX_ADMIN_KEY);
  if (adminKeySet) {
    console.log("✓ Set CONVEX_ADMIN_KEY in Convex");
  } else {
    console.log("⚠ Failed to set CONVEX_ADMIN_KEY - run 'bunx convex dev' first to link project");
  }

  const adminEmailSet = await setConvexEnv("ADMIN_EMAILS", adminEmail);
  if (adminEmailSet) {
    console.log("✓ Set ADMIN_EMAILS in Convex");
  } else {
    console.log("⚠ Failed to set ADMIN_EMAILS - run 'bunx convex dev' first to link project");
  }

  console.log("\n✅ Setup complete!\n");
  console.log("Next steps:");
  console.log("  1. Run: bun run dev");
  console.log("  2. Open: http://localhost:3001/admin");
  console.log(`  3. Sign up with: ${adminEmail}\n`);
}

main().catch((err) => {
  console.error("Setup failed:", err);
  process.exit(1);
});

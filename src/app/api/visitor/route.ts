import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { connection, NextResponse } from "next/server";

const REDIS_KEY = "thehsina:portfolio:visitors";
const LOCAL_STORE_PATH = path.join(
  os.tmpdir(),
  "thehsina-portfolio-visitors.json",
);
const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, max-age=0",
};

interface LocalVisitorStore {
  visitorIds: string[];
}

interface VisitorResult {
  count: number;
  persistent: boolean;
}

const memoryVisitors = new Set<string>();
let memoryHydrated = false;

function getBaseOffset(): number {
  const raw = Number.parseInt(process.env.VISITOR_BASE_OFFSET ?? "0", 10);
  return Number.isFinite(raw) && raw > 0 ? raw : 0;
}

function getRedisConfig(): { url: string; token: string } | null {
  const url =
    process.env.UPSTASH_REDIS_REST_URL ??
    process.env.KV_REST_API_URL ??
    process.env.STORAGE_KV_REST_API_URL ??
    process.env.STORAGE_REDIS_REST_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.KV_REST_API_TOKEN ??
    process.env.STORAGE_KV_REST_API_TOKEN ??
    process.env.STORAGE_REDIS_REST_TOKEN;

  if (!url || !token) {
    return null;
  }

  return { url: url.replace(/\/+$/, ""), token };
}

async function runRedisCommand(
  command: Array<string>,
): Promise<number | null> {
  const config = getRedisConfig();
  if (!config) return null;

  const response = await fetch(config.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Redis command failed with ${response.status}`);
  }

  const data = (await response.json()) as { result?: unknown };
  return typeof data.result === "number" ? data.result : null;
}

async function hydrateLocalVisitors(): Promise<void> {
  if (memoryHydrated) return;
  memoryHydrated = true;

  try {
    const raw = await readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalVisitorStore>;
    if (Array.isArray(parsed.visitorIds)) {
      for (const id of parsed.visitorIds) {
        if (typeof id === "string" && id.length > 0) {
          memoryVisitors.add(id);
        }
      }
    }
  } catch {
    // Store file does not exist yet; starts fresh.
  }
}

async function persistLocalVisitors(): Promise<void> {
  const payload: LocalVisitorStore = {
    visitorIds: Array.from(memoryVisitors),
  };
  try {
    await writeFile(LOCAL_STORE_PATH, JSON.stringify(payload), "utf8");
  } catch {
    // Ignore read-only filesystem errors in ephemeral serverless environments.
  }
}

/**
 * Produces a deterministic anonymous visitor hash from request network/UA
 * metadata so reloads and Incognito sessions from the same browser yield the
 * exact same visitor count without generating random UUIDs.
 */
function deriveDeterministicVisitorKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip =
    forwarded?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim() ||
    "localhost";
  const userAgent = request.headers.get("user-agent")?.trim() || "browser";
  return createHash("sha256")
    .update(`thehsina-visitor:${ip}|${userAgent}`)
    .digest("hex")
    .slice(0, 32);
}

async function getVisitorCount(): Promise<VisitorResult> {
  const offset = getBaseOffset();
  const redis = getRedisConfig();

  if (redis) {
    try {
      const count = await runRedisCommand(["SCARD", REDIS_KEY]);
      if (count !== null) {
        return { count: offset + count, persistent: true };
      }
    } catch {
      // Fall back to local store if Redis is unreachable.
    }
  }

  await hydrateLocalVisitors();
  return { count: offset + memoryVisitors.size, persistent: false };
}

async function recordVisitor(visitorId: string): Promise<VisitorResult> {
  const offset = getBaseOffset();
  const redis = getRedisConfig();

  if (redis) {
    try {
      await runRedisCommand(["SADD", REDIS_KEY, visitorId]);
      const count = await runRedisCommand(["SCARD", REDIS_KEY]);
      if (count !== null) {
        return { count: offset + count, persistent: true };
      }
    } catch {
      // Fall back to local store if Redis is unreachable.
    }
  }

  await hydrateLocalVisitors();
  if (!memoryVisitors.has(visitorId)) {
    memoryVisitors.add(visitorId);
    await persistLocalVisitors();
  }
  return { count: offset + memoryVisitors.size, persistent: false };
}

export async function GET() {
  await connection();
  const result = await getVisitorCount();
  return NextResponse.json(result, { headers: NO_STORE_HEADERS });
}

export async function POST(request: Request) {
  await connection();
  const visitorId = deriveDeterministicVisitorKey(request);
  const result = await recordVisitor(visitorId);
  return NextResponse.json(result, { headers: NO_STORE_HEADERS });
}

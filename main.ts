// Boost-X entry runner — make.fun bounty boost-x-daily-20261209-2000.
//
// Node 22, standard library only, no network access. The program reads
// POSTS.json from the repository root and mirrors it into the output
// directory, together with a small deterministic manifest (posts.manifest.json)
// that records the bounty slug and the list it shipped. It exits 0 and
// produces byte-identical output on every run.
//
// The entry itself is the posts on X: up to 4 of my own posts from @WrJoey,
// each quoting or replying directly to a different one of make.fun's newest
// posts in the pool, each carrying my play code makefun-north-towel-lattice
// in its own words, and a like on each answered make.fun post from the same
// account. This program only carries the list of those posts' addresses;
// nothing it writes is scored — the house reads POSTS.json from the
// repository and the counts from X.
//
// Local rehearsal (outside the grader's container):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SLUG = 'boost-x-daily-20261209-2000';
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LIST_NAME = 'POSTS.json';
const MANIFEST_NAME = 'posts.manifest.json';

// A real post address, as X's Share button gives it.
const STATUS_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
// The placeholder POSTS.json ships with until the real posts are live on X.
const PLACEHOLDER = 'https://x.com/WrJoey/status/PLACEHOLDER';

function abort(reason: string): never {
  console.error(`boost-x [${SLUG}]: ${reason}`);
  process.exit(1);
}

function loadList(): { raw: string; urls: string[] } {
  const path = join(BOT_DIR, LIST_NAME);
  let raw: string;
  try {
    raw = readFileSync(path, 'utf8');
  } catch (error) {
    abort(`cannot read ${path}: ${(error as Error).message}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(raw!);
  } catch (error) {
    abort(`${LIST_NAME} is not valid JSON: ${(error as Error).message}`);
  }

  const posts = (data as { posts?: unknown } | null)?.posts;
  if (!data || typeof data !== 'object' || !Array.isArray(posts)) {
    abort(`${LIST_NAME} must be an object like {"posts": ["https://x.com/..."]}`);
  }
  if (posts.length < 1 || posts.length > 4) {
    abort(`${LIST_NAME} must name 1 to 4 posts, found ${posts.length}`);
  }

  const urls: string[] = [];
  const seen = new Set<string>();
  for (const item of posts) {
    if (typeof item !== 'string') {
      abort(`post address must be a string, got ${JSON.stringify(item)}`);
    }
    const ok = item === PLACEHOLDER || STATUS_URL.test(item);
    if (!ok) {
      abort(`not a post address: ${JSON.stringify(item)}`);
    }
    if (seen.has(item)) {
      abort(`post address listed twice: ${item}`);
    }
    seen.add(item);
    urls.push(item);
  }
  // A half-filled list is a mistake, not an entry: the placeholder must
  // stand alone until all four real post addresses replace it at once.
  if (urls.includes(PLACEHOLDER) && urls.length > 1) {
    abort(`${LIST_NAME} mixes the placeholder with real post addresses`);
  }
  return { raw: raw!, urls };
}

function run(): void {
  const { raw, urls } = loadList();

  mkdirSync(OUT_DIR, { recursive: true });

  // The list itself, byte for byte as it sits in the repository.
  writeFileSync(join(OUT_DIR, LIST_NAME), raw, 'utf8');

  // Deterministic manifest: fixed key order, 2-space indent, one trailing newline.
  const manifest = { bounty: SLUG, total: urls.length, urls };
  writeFileSync(
    join(OUT_DIR, MANIFEST_NAME),
    `${JSON.stringify(manifest, null, 2)}\n`,
    'utf8',
  );

  console.log(`boost-x [${SLUG}]: wrote ${urls.length} post(s) to ${OUT_DIR}`);
}

run();

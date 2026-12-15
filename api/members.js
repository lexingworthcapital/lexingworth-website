// Members portal API. Runs as a Vercel function, and locally through
// dev/membersApi.js. Needs two private settings:
//   MEMBERS_PASSCODE  the shared passcode (changing it signs everyone out)
//   MEMBERS_SECRET    a long random string used to sign the login cookie
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { get, list } from "@vercel/blob";

const COOKIE = "lex_members";
const SESSION_SECONDS = 60 * 60 * 24 * 30;
const FOLDERS = ["pitches", "educationals"];

// --- Storage -------------------------------------------------------------
// PDFs and calendar.json are never in the repo. On Vercel they come from the
// project's private Blob store; locally, from the git-ignored members-files/
// folder. `npm run members:upload` copies that folder to the store.
const FILES_DIR = path.join(process.cwd(), "members-files");
const onVercel = Boolean(process.env.VERCEL);

// Vercel's free plan allows 2,000 listings a month, so each running copy of this
// function reuses its listing for a while. New PDFs can take that long to show.
const LISTING_MS = 10 * 60 * 1000;
let listing = { names: [], expires: 0 };

async function listNames() {
  if (!onVercel) {
    const lists = await Promise.all(
      FOLDERS.map(async (folder) => {
        try {
          const names = await readdir(path.join(FILES_DIR, folder));
          return names.map((name) => `${folder}/${name}`);
        } catch (error) {
          if (error.code === "ENOENT") return [];
          throw error;
        }
      })
    );
    return lists.flat();
  }
  if (listing.expires < Date.now()) {
    const { blobs } = await list();
    listing = {
      names: blobs.map((blob) => blob.pathname),
      expires: Date.now() + LISTING_MS,
    };
  }
  return listing.names;
}

async function listFiles() {
  return (await listNames())
    .filter(
      (name) =>
        name.endsWith(".pdf") &&
        FOLDERS.some((folder) => name.startsWith(`${folder}/`))
    )
    .map((name) => name.slice(0, -4));
}

// Returns the file's contents as a Response body, or null if it doesn't exist.
async function readStored(name) {
  if (onVercel) {
    const result = await get(name, { access: "private", useCache: false });
    return result?.stream ?? null;
  }
  try {
    return await readFile(path.join(FILES_DIR, name));
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

// Returns null if the calendar can't be read, e.g. a typo in the file.
async function readEvents() {
  try {
    const body = await readStored("calendar.json");
    if (!body) return [];
    const events = await new Response(body).json();
    const valid =
      Array.isArray(events) &&
      events.every(
        (event) =>
          typeof event?.title === "string" &&
          /^\d{4}-\d{2}-\d{2}$/.test(event.date) &&
          (event.endDate === undefined ||
            /^\d{4}-\d{2}-\d{2}$/.test(event.endDate))
      );
    if (!valid) throw new Error("every event needs a title and YYYY-MM-DD date");
    return events;
  } catch (error) {
    console.error("calendar.json:", error.message);
    return null;
  }
}

// --- Sessions ------------------------------------------------------------
function settings() {
  const passcode = process.env.MEMBERS_PASSCODE;
  const secret = process.env.MEMBERS_SECRET;
  return passcode && secret ? { passcode, secret } : null;
}

function safeEqual(a, b) {
  const hash = (value) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
}

function sign(expires, { passcode, secret }) {
  return createHmac("sha256", `${secret}:${passcode}`)
    .update(String(expires))
    .digest("hex");
}

function isSignedIn(request, config) {
  const cookie = (request.headers.get("cookie") ?? "")
    .split(/;\s*/)
    .find((part) => part.startsWith(`${COOKIE}=`));
  if (!cookie) return false;
  const [expires, signature] = cookie.slice(COOKIE.length + 1).split(".");
  if (!signature || !(Number(expires) > Date.now())) return false;
  return safeEqual(signature, sign(expires, config));
}

function cookieHeader(request, value, maxAge) {
  const secure = new URL(request.url).protocol === "https:" ? "; Secure" : "";
  return `${COOKIE}=${value}; Path=/; Max-Age=${maxAge}; HttpOnly; SameSite=Lax${secure}`;
}

function json(body, status = 200, headers = {}) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store", ...headers },
  });
}

const notConfigured = () =>
  json({ error: "The members portal isn't set up yet." }, 503);

// --- Routes --------------------------------------------------------------
// GET /api/members            -> calendar events and ids of available PDFs
// GET /api/members?file=<id>  -> one PDF
export async function GET(request) {
  const config = settings();
  if (!config) return notConfigured();

  const file = new URL(request.url).searchParams.get("file");

  if (!isSignedIn(request, config)) {
    return file
      ? new Response(null, { status: 302, headers: { Location: "/members" } })
      : json({ error: "Please enter the passcode." }, 401);
  }

  const files = await listFiles();
  if (!file) return json({ files, events: await readEvents() });

  // Only ids from the listing are served, so paths can't be tampered with.
  if (!files.includes(file)) return json({ error: "File not found." }, 404);

  return new Response(await readStored(`${file}.pdf`), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${file.split("/")[1]}.pdf"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

// POST { passcode } -> signs in
export async function POST(request) {
  const config = settings();
  if (!config) return notConfigured();

  const body = await request.json().catch(() => null);
  const passcode =
    typeof body?.passcode === "string" ? body.passcode.trim() : "";

  if (!safeEqual(passcode, config.passcode)) {
    // Slows down guessing a little; a long passcode is the real protection.
    await new Promise((resolve) => setTimeout(resolve, 750));
    return json({ error: "That passcode isn't right. Please try again." }, 401);
  }

  const expires = Date.now() + SESSION_SECONDS * 1000;
  const library = { files: await listFiles(), events: await readEvents() };
  return json(library, 200, {
    "Set-Cookie": cookieHeader(
      request,
      `${expires}.${sign(expires, config)}`,
      SESSION_SECONDS
    ),
  });
}

// DELETE -> signs out
export async function DELETE(request) {
  return json({ ok: true }, 200, {
    "Set-Cookie": cookieHeader(request, "", 0),
  });
}

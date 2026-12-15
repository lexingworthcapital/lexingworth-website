// Copies members-files/ to the private Blob store: npm run members:upload
// Needs BLOB_READ_WRITE_TOKEN in .env.local. Files already there are replaced.
import { readdir, readFile } from "node:fs/promises";
import { put } from "@vercel/blob";

const names = (await readdir("members-files", { recursive: true }))
  .map((name) => name.replaceAll("\\", "/"))
  .filter(
    (name) =>
      name === "calendar.json" ||
      /^(pitches|educationals)\/[^/]+\.pdf$/.test(name)
  );

for (const name of names) {
  await put(name, await readFile(`members-files/${name}`), {
    access: "private",
    allowOverwrite: true,
  });
  console.log("Uploaded", name);
}

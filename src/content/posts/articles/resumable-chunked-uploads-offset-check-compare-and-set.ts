import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "resumable-chunked-uploads-offset-check-compare-and-set",
  title: "Resumable Uploads in a Self-Hosted Drive: One Offset and a Compare-and-Set",
  description:
    "How Neks Cloud uploads files of up to 20 GB through a tunnel with a 100 MB request limit: 8 MB chunks, an offset the server owns, a compare-and-set update, and a finish step that cannot orphan a file.",
  date: "2026-12-03",
  category: "Full-Stack Development",
  tags: ["Next.js", "PostgreSQL", "File Uploads", "Self-Hosting", "Concurrency", "Node.js"],
  contentType: "Case Study",
  searchIntent: "problem-aware",
  seoTitle: "Resumable Chunked Uploads With Next.js and PostgreSQL",
  relatedProjects: ["neks-cloud"],
  relatedPosts: [
    "seekable-on-demand-video-transcoding-fixed-segment-grid",
    "hardening-a-public-photo-upload-exif-magic-bytes-and-re-encoding",
    "optimistic-concurrency-postgres-upsert-revision-409",
    "self-hosting-node-postgresql-nginx-systemd-ubuntu",
  ],
  sections: [
    {
      heading: "The problem: big files through a small door",
      body: [
        "[Neks Cloud](/work/neks-cloud) is the personal cloud drive I run on my own server. It is reached from outside through a Cloudflare Tunnel, and a tunnel on the standard plan refuses any request body larger than 100 MB. A personal drive has to take files much larger than that: phone videos, disk images, full-length films.",
        "A single multipart POST was therefore never an option. Two more constraints shaped the design. The app container is small, so a file must never be held in memory. And a home connection drops, so an upload that reaches 90% and then loses the network must carry on from 90%, not from zero.",
      ],
    },
    {
      heading: "The protocol: four requests and one number",
      body: [
        "The whole protocol is four route handlers, and the state they share is one number: how many bytes the server has safely received.",
        {
          type: "flow",
          steps: [
            "POST /api/uploads with name, size and folder: checks limits and returns an upload id and the chunk size",
            "PUT /api/uploads/:id?offset=N with up to 8 MB of raw bytes: appends and returns the new receivedBytes",
            "GET /api/uploads/:id at any time: returns receivedBytes, which is how a client resumes",
            "POST /api/uploads/:id/complete: checksums the file and turns it into a file row",
          ],
          caption: "The upload protocol. The server, not the browser, owns the offset.",
        },
        "Chunks are 8 MB by default, far under the tunnel's limit, and the configuration refuses a chunk size above 95 MB so nobody can set a value the tunnel would reject. The maximum file size defaults to 20 GB. An unfinished upload expires after 24 hours and its partial data is removed the next time anyone starts an upload.",
      ],
    },
    {
      heading: "Why does the server reject a chunk at the wrong offset?",
      body: [
        "A chunk is accepted only if its offset equals the bytes already received. Anything else gets a 409 that includes the real number:",
        {
          type: "code",
          lang: "ts",
          code: `const received = Number(s.receivedBytes);
if (offset !== received) {
  throw new AppError("conflict", "Chunk offset does not match the upload state.", {
    receivedBytes: received,
  });
}`,
          caption: "From the chunk handler in the uploads service.",
        },
        "That one rule makes retries safe. If a chunk was written but its response was lost, the browser retries with the old offset, the server answers 409 with the new one, and the browser skips ahead. If the chunk was not written, the retry is accepted. In neither case can the same bytes land twice or a gap appear.",
        "The client is correspondingly simple. On a 409 that carries `receivedBytes` it resyncs and continues. On a network error, a 5xx or a 429 it waits (1 s, doubling, capped at 15 s), asks the server where it stands, and carries on from there. It gives up after six failures in a row, and a successful chunk resets the count. Three files upload at a time.",
      ],
    },
    {
      heading: "Two writers, one upload",
      body: [
        "The offset check reads a row and then writes a file, so two requests for the same upload could both pass the check before either finishes. There are two guards, one cheap and one that would still hold with several app instances.",
        "The cheap one is an in-process set of upload ids with a chunk in flight; a second chunk for the same id is refused immediately. The durable one is the update that advances the counter, which only matches the row if nobody else has moved it:",
        {
          type: "code",
          lang: "ts",
          code: `const [updated] = await getDb()
  .update(uploadSessions)
  .set({ receivedBytes: offset + written, updatedAt: new Date() })
  .where(and(eq(uploadSessions.id, id), eq(uploadSessions.receivedBytes, offset)))
  .returning();
if (!updated) throw new AppError("conflict", "Upload state changed concurrently. Please retry.");`,
          caption: "A compare-and-set in SQL: the WHERE clause is the lock.",
        },
        "The bytes themselves are streamed from the request straight into the staging file at that offset, through a small counting stream that aborts the write if the chunk runs past its allowed size. Nothing is buffered. The project's architecture notes record a 200 MB upload moving the app's memory from 78 MiB to 119 MiB; I have not re-measured that figure for this article.",
      ],
    },
    {
      heading: "Limits are checked before the first byte and again at the end",
      body: [
        "Starting an upload checks three things: the file is under the maximum size, the disk has room for it plus a 256 MB margin, and the user's quota allows it. The quota check runs inside a transaction that first locks the user's own row with `SELECT ... FOR UPDATE`. Every operation that changes what a user stores takes that same lock, so two uploads started in the same instant cannot both squeeze under a quota that only has room for one.",
        "The quota is checked a second time when the upload completes, because an upload can take an hour and the account may have filled up in the meantime.",
      ],
    },
    {
      heading: "Finishing without orphans",
      body: [
        "Completion is where a file on disk and a row in the database have to agree, and they are not in the same transaction. The order of work is chosen so that a failure at any point leaves nothing behind.",
        {
          type: "list",
          ordered: true,
          items: [
            "The staging file is flushed to disk, read once to compute its SHA-256 and true size, and moved to its final place with a rename. A rename within one filesystem is atomic, so a reader never sees half a file.",
            "The stored size must equal the size declared at the start, or the upload is refused.",
            "The file type is detected from the first bytes of the content, not from the name the browser sent.",
            "One transaction, under the user lock, deletes the upload session, re-checks the folder and the quota, resolves a duplicate name (`photo.jpg` becomes `photo (1).jpg`) and inserts the file row with its checksum.",
            "If that transaction does not commit, a `finally` block deletes the stored object and the session.",
          ],
        },
        "Deleting the session inside the same transaction that creates the file is what makes a double click on Finish harmless: the second request finds no session to delete and stops.",
        "Final files are stored under opaque keys (a user id, a two-character shard and a UUID), and names live only in the database. Rename and move are therefore a single row update and never touch the disk.",
      ],
    },
    {
      heading: "What this does not do",
      body: [
        {
          type: "list",
          items: [
            "Chunks are not uploaded in parallel within one file. A single offset rules that out by design; the parallelism is across files.",
            "There is no checksum per chunk. Integrity is verified once, over the whole file, at completion.",
            "The in-process guard only covers one app instance. The compare-and-set would still hold with several, but the rate limiter in the same app is in-memory too, so running more than one instance is not supported yet.",
            "A browser that is closed loses its place in the queue. The server still holds the partial upload for 24 hours, but the page does not persist the upload id across a reload.",
            "Whole-folder upload is not implemented; dropped directories are skipped.",
          ],
        },
      ],
    },
    {
      heading: "What I took from it",
      body: [
        "The part I would reuse is the decision to let the server own the offset. Most of the retry, resume and duplicate-request cases stop being special once the client's only job is to ask \"where are you?\" and send the next bytes from there. The rest is ordinary care about ordering: check limits early, check them again late, and write the database row last.",
        "The video side of the same project, which plays those large files in a browser without converting them first, is described in [seekable on-demand transcoding](/blog/seekable-on-demand-video-transcoding-fixed-segment-grid).",
      ],
    },
  ],
  related: [{ label: "Neks Cloud", href: "/work/neks-cloud" }],
};

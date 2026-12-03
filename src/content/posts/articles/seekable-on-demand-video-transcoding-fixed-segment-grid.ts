import type { BlogPost } from "../types";

export const post: BlogPost = {
  slug: "seekable-on-demand-video-transcoding-fixed-segment-grid",
  title: "Seekable On-Demand Video Transcoding: A Fixed Segment Grid and a Restartable FFmpeg",
  description:
    "How the video player in Neks Cloud lets a browser seek anywhere in a film it cannot decode, without converting the file first: a playlist written up front, six-second segments on a fixed grid, and an encoder that restarts where the viewer is.",
  date: "2026-12-03",
  category: "Building Real Systems",
  tags: ["FFmpeg", "HLS", "Video", "Node.js", "TypeScript", "Self-Hosting"],
  contentType: "Case Study",
  searchIntent: "problem-aware",
  seoTitle: "Seekable On-Demand HLS Transcoding With FFmpeg",
  relatedProjects: ["neks-cloud"],
  relatedPosts: [
    "resumable-chunked-uploads-offset-check-compare-and-set",
    "previewing-a-hosted-storefront-liquid-theme-locally-with-liquidjs",
    "self-hosting-node-postgresql-nginx-systemd-ubuntu",
  ],
  sections: [
    {
      heading: "The problem: a file the browser cannot play, and a viewer who will not wait",
      body: [
        "[Neks Cloud](/work/neks-cloud) stores whatever I upload to it, and a lot of that is video in formats a browser will not decode: HEVC in an MKV container, 10-bit H.264, old MPEG-2 recordings. The server has to convert those to H.264 for the browser.",
        "The obvious ways to do that both fail the same test. Converting the whole file before playback means waiting minutes to watch the first second. Streaming the encoder's output as it is produced starts quickly, but the playlist only grows as fast as the encoder runs, so the viewer cannot jump to the middle of a two-hour film until the encoder gets there.",
        "What I wanted was the behaviour of a file that already exists: open it, drag the timeline anywhere, and have it play from there within a few seconds.",
      ],
    },
    {
      heading: "First decide whether to transcode at all",
      body: [
        "Transcoding is the expensive path, so it is the last resort. A pure function takes what FFprobe found in the file and what the browser says it can play, and picks one of three answers:",
        {
          type: "table",
          head: ["Decision", "When", "Cost"],
          rows: [
            ["Direct play", "Container, video and audio are all playable as they are", "None: the original file is served with HTTP Range"],
            ["Remux", "The video codec is playable but the container or the audio is not", "Low: video is copied into fragmented-MP4 HLS, no quality loss"],
            ["Transcode", "The codec is not playable, or a lower quality, burned-in subtitles or deinterlacing was asked for", "High: video is re-encoded to H.264"],
          ],
        },
        "The browser measures its own capabilities with `canPlayType` and `MediaSource.isTypeSupported` and sends them as a compact list; the server accepts only ids it knows. Because the decision is a pure function with no I/O, it is covered by plain unit tests, sixteen of them at the time of writing.",
      ],
    },
    {
      heading: "Publish the whole playlist before encoding anything",
      body: [
        "The key move is that the playlist does not come from FFmpeg. The server knows the duration from FFprobe, so it writes a complete VOD playlist itself, immediately: every segment exactly six seconds long, numbered from zero, with the last one holding the remainder. To the player this looks like a finished video. The timeline is full length from the first moment and every position is a valid request.",
        "None of those segments exists yet. Each one is produced when somebody asks for it.",
      ],
    },
    {
      heading: "What happens when the player asks for segment n?",
      body: [
        "Every segment request goes through one method, and it has three outcomes:",
        {
          type: "code",
          lang: "ts",
          code: `const p = this.segPath(n);
if (await exists(p)) {
  this.throttle();
  return p;                                   // already encoded
}
await this.refreshProduced();
const soon = this.running && n >= this.startSeg && n <= this.produced + 4;
if (!soon) await this.restart(n);             // a seek: start the encoder here
else this.resume();                           // nearly there: just wait
// ...then poll every 150 ms until the file exists or two minutes pass`,
          caption: "The core of the transcode session, lightly trimmed.",
        },
        "During normal playback the player asks for segments in order and the encoder is always a little ahead, so requests are answered from disk. After a seek, the requested segment is far outside what the running encoder will reach soon, so the encoder is killed and started again at that segment. Segments already encoded stay valid and are reused if the viewer seeks back.",
      ],
    },
    {
      heading: "Making every run land on the same grid",
      body: [
        "Restarting an encoder in the middle of a file is only safe if the segment it writes is byte-for-byte the segment the playlist promised: same start time, same length, same timestamps. Otherwise the picture stutters or the audio drifts at every seek. Three FFmpeg arguments do that work:",
        {
          type: "code",
          lang: "text",
          code: `-ss <n * 6>                               start reading at the segment boundary
-force_key_frames expr:gte(t,n_forced*6)  a keyframe exactly every 6 seconds
-output_ts_offset <n * 6>                 timestamps continue from the boundary
-f hls -hls_time 6 -start_number <n>      number the output from segment n
-hls_flags temp_file+independent_segments write each segment to a .tmp, then rename`,
          caption: "The arguments that pin a restarted encode to the playlist's grid.",
        },
        "The forced keyframes are what make a segment exactly six seconds: HLS can only cut at a keyframe, and without them the encoder would choose its own. The timestamp offset means segment 400 carries timestamps starting at 2,400 seconds whether it was produced by an encoder that began at zero or one that began at 400. Audio is always re-encoded to AAC on this path, so a restart never has to splice copied audio frames.",
        "The `temp_file` flag matters for the check at the top of the request path. A segment only appears under its real name once it is complete, so \"the file exists\" means \"the file is finished\". Before a restart, the session waits for the old process to exit so it cannot overwrite anything, then removes leftover `.tmp` files.",
      ],
    },
    {
      heading: "Not encoding a film nobody is watching",
      body: [
        "An encoder left alone will convert the whole file as fast as the hardware allows, which is wasted work if the viewer stops after ten minutes. Two rules keep it proportionate:",
        {
          type: "list",
          items: [
            "When the encoder is more than 40 segments (four minutes) ahead of the last segment the viewer asked for, the process is paused with SIGSTOP. When the lead drops below 20 segments it is resumed with SIGCONT. A paused process costs no CPU and resumes instantly, which a kill and restart would not.",
            "When nobody has requested a segment for 90 seconds, the session stops the encoder altogether.",
          ],
        },
        "Transcodes run through a small job queue with a limit of two at once by default, and generated segments live in a cache with a byte budget that evicts the least recently used media first. The originals are only ever read.",
      ],
    },
    {
      heading: "Only use the GPU after proving it works",
      body: [
        "The server has an Intel GPU, and hardware encoding is the difference between comfortable and marginal for a 4K source. But FFmpeg listing `h264_vaapi` among its encoders says nothing about whether the device, driver and container permissions on this machine can actually run it.",
        "So at start-up the server runs a one-second test encode of a generated test pattern through each candidate (VAAPI first, then Quick Sync) and records which succeed. Only a verified encoder is used. VAAPI is preferred because decode, scaling and encode can all stay on the GPU. If a hardware encode fails later on a real file, that session falls back to software for the rest of its life and logs why.",
      ],
    },
    {
      heading: "Limits I know about",
      body: [
        {
          type: "list",
          items: [
            "The player is version 0.1.0 and its only user is Neks Cloud. It is packaged as three libraries and consumed as built tarballs; it is not published to a registry.",
            "SIGSTOP and SIGCONT are POSIX signals. The server side runs on Linux in a container and I have not tried it elsewhere.",
            "The pipeline tests run a real FFmpeg against small synthetic clips. The project notes use a 3.7 GB HEVC film as the reference case, but there is no recorded timing for seek latency to quote.",
            "The interface has far fewer tests than the pipeline: six for the React player against forty-nine for the decision engine, the queue, subtitles and the pipeline.",
            "Behaviour across browsers and on phones is described in the player's notes rather than verified by an automated run.",
          ],
        },
      ],
    },
    {
      heading: "What I took from it",
      body: [
        "The lesson that carries beyond video is to separate the promise from the work. The playlist is a promise about where every piece will be; once that promise is fixed and deterministic, the work can happen in any order, be abandoned, and be resumed, and the client never has to know. The same idea is behind the upload side of the project, where the server owns one offset and the client just asks where it stands: [resumable uploads with an offset check](/blog/resumable-chunked-uploads-offset-check-compare-and-set).",
      ],
    },
  ],
  related: [{ label: "Neks Cloud", href: "/work/neks-cloud" }],
};

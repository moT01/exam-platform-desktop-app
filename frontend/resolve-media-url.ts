import type { Media } from "./exercise-types";

// Dev/mock-only: maps a Media object_id to the local placeholder file in public/media/fixtures.
// Once exams-api has a real candidate-facing media-resolving endpoint, this is the one place
// that needs to change — components should keep calling resolveMediaUrl rather than building
// paths themselves.
export function resolveMediaUrl(media: Extract<Media, { type: "image" | "audio" }>): string {
  const ext = media.type === "image" ? "svg" : "m4a";
  return `/media/fixtures/${media.object_id}.${ext}`;
}

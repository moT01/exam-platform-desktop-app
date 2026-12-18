import type { Media as MediaData } from "../exercise-types";
import { resolveMediaUrl } from "../resolve-media-url";

export function Media({ media }: { media: MediaData }) {
  switch (media.type) {
    case "text":
      return <p>{media.text}</p>;
    case "image":
      return <img src={resolveMediaUrl(media)} alt={media.alt_text} />;
    case "audio":
      return (
        <figure>
          <audio controls src={resolveMediaUrl(media)} />
          <figcaption>{media.alt_text}</figcaption>
        </figure>
      );
  }
}

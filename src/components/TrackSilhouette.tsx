import { TRACK_PATHS, TRACK_VIEWBOX } from "@/data/trackPaths";

export function TrackSilhouette({ trackId }: { trackId: string }) {
  const d = TRACK_PATHS[trackId];
  if (!d) return null;
  return (
    <svg className="silueta" viewBox={TRACK_VIEWBOX} fill="none" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  );
}

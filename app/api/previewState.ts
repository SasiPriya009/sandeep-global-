import type { PreviewDataState } from "./types";

export function getPreviewState(): PreviewDataState {
  if (typeof window === "undefined") return "data";
  const fromQuery = new URLSearchParams(window.location.search).get("previewState");
  if (fromQuery === "data" || fromQuery === "loading" || fromQuery === "empty" || fromQuery === "error") return fromQuery;
  const stored = window.localStorage.getItem("previewState");
  if (stored === "data" || stored === "loading" || stored === "empty" || stored === "error") return stored;
  return "data";
}

export function setPreviewState(state: PreviewDataState): void {
  window.localStorage.setItem("previewState", state);
  window.location.search = `?previewState=${state}`;
}

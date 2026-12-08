import { useContext } from "react";
import { ContentContext } from "./context";
import type { ContentRepository } from "./repository";

export function useContentRepository(): ContentRepository {
  const repo = useContext(ContentContext);
  if (!repo) {
    throw new Error("useContentRepository must be used inside a ContentProvider");
  }
  return repo;
}

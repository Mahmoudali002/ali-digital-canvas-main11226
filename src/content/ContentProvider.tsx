import type { ReactNode } from "react";
import { ContentContext } from "./context";
import type { ContentRepository } from "./repository";
import { defaultContentRepository } from "./default-repository";

interface ContentProviderProps {
  repository?: ContentRepository;
  children: ReactNode;
}

export function ContentProvider({
  repository = defaultContentRepository,
  children,
}: ContentProviderProps) {
  return <ContentContext.Provider value={repository}>{children}</ContentContext.Provider>;
}

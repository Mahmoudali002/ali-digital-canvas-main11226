import { arContent } from "./ar";
import { enContent } from "./en";
import { LocalContentRepository } from "./repository";

export const defaultContentRepository = new LocalContentRepository({
  en: enContent,
  ar: arContent,
});

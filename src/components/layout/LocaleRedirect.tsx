import { Navigate, useLocation, useParams } from "react-router-dom";
import { localizePath, resolvePreferredLocale } from "@/i18n/utils";

interface LocaleRedirectProps {
  targetPath?: string;
  useSlugParam?: boolean;
}

export function LocaleRedirect({ targetPath = "/", useSlugParam = false }: LocaleRedirectProps) {
  const location = useLocation();
  const { slug } = useParams<{ slug?: string }>();
  const locale = resolvePreferredLocale();

  const resolvedSubPath =
    useSlugParam && slug ? `${targetPath}/${encodeURIComponent(slug)}` : targetPath;
  const destination = `${localizePath(locale, resolvedSubPath)}${location.search}${location.hash}`;

  return <Navigate to={destination} replace />;
}

export default LocaleRedirect;

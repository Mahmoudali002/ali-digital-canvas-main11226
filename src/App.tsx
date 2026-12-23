import { BASE_PATH } from "@/lib/asset-url";
import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import LocaleLayout from "@/components/layout/LocaleLayout";
import LocaleRedirect from "@/components/layout/LocaleRedirect";
import PageLoader from "@/components/layout/PageLoader";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ContentProvider } from "@/content/ContentProvider";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { resolvePreferredLocale } from "@/i18n/utils";
import ThemeProvider from "@/theme/ThemeProvider";

const HomePage = lazy(() => import("@/pages/HomePage"));
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));
const ArticlesPage = lazy(() => import("@/pages/ArticlesPage"));
const ArticlePage = lazy(() => import("@/pages/ArticlePage"));
const CreativePage = lazy(() => import("@/pages/CreativePage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ServicesPage = lazy(() => import("@/pages/ServicesPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function FallbackNotFound() {
  return (
    <LocaleProvider locale={resolvePreferredLocale()}>
      <NotFound />
    </LocaleProvider>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        {/* Canonical locale normalization redirects for unprefixed routes */}
        <Route path="/" element={<LocaleRedirect targetPath="/" />} />
        <Route path="/projects" element={<LocaleRedirect targetPath="/projects" />} />
        <Route path="/projects/:slug" element={<LocaleRedirect targetPath="/projects" useSlugParam />} />
        <Route path="/articles" element={<LocaleRedirect targetPath="/articles" />} />
        <Route path="/articles/:slug" element={<LocaleRedirect targetPath="/articles" useSlugParam />} />
        <Route path="/creative" element={<LocaleRedirect targetPath="/creative" />} />
        <Route path="/about" element={<LocaleRedirect targetPath="/about" />} />
        <Route path="/services" element={<LocaleRedirect targetPath="/services" />} />
        <Route path="/contact" element={<LocaleRedirect targetPath="/contact" />} />

        {/* Canonical localized routes: /en/* and /ar/* */}
        <Route path="/:locale" element={<LocaleLayout />}>
          <Route index element={<HomePage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:slug" element={<ProjectDetailPage />} />
          <Route path="articles" element={<ArticlesPage />} />
          <Route path="articles/:slug" element={<ArticlePage />} />
          <Route path="creative" element={<CreativePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="*" element={<FallbackNotFound />} />
      </Routes>
    </Suspense>
  );
}

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <ContentProvider>
        <Sonner />
        <BrowserRouter basename={BASE_PATH || undefined}>
          <AppRoutes />
        </BrowserRouter>
      </ContentProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;

import { BrowserRouter, Route, Routes } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import LocaleLayout from "@/components/layout/LocaleLayout";
import LocaleRedirect from "@/components/layout/LocaleRedirect";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { ContentProvider } from "@/content/ContentProvider";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { resolvePreferredLocale } from "@/i18n/utils";
import ThemeProvider from "@/theme/ThemeProvider";
import AboutPage from "@/pages/AboutPage";
import ContactPage from "@/pages/ContactPage";
import CreativePage from "@/pages/CreativePage";
import HomePage from "@/pages/HomePage";
import NotFound from "@/pages/NotFound";
import ProjectDetailPage from "@/pages/ProjectDetailPage";
import ProjectsPage from "@/pages/ProjectsPage";

function FallbackNotFound() {
  return (
    <LocaleProvider locale={resolvePreferredLocale()}>
      <NotFound />
    </LocaleProvider>
  );
}

export function AppRoutes() {
  return (
    <Routes>
      {/* Canonical locale normalization redirects for unprefixed routes */}
      <Route path="/" element={<LocaleRedirect targetPath="/" />} />
      <Route path="/projects" element={<LocaleRedirect targetPath="/projects" />} />
      <Route path="/projects/:slug" element={<LocaleRedirect targetPath="/projects" useSlugParam />} />
      <Route path="/creative" element={<LocaleRedirect targetPath="/creative" />} />
      <Route path="/about" element={<LocaleRedirect targetPath="/about" />} />
      <Route path="/contact" element={<LocaleRedirect targetPath="/contact" />} />

      {/* Canonical localized routes: /en/* and /ar/* */}
      <Route path="/:locale" element={<LocaleLayout />}>
        <Route index element={<HomePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="projects/:slug" element={<ProjectDetailPage />} />
        <Route path="creative" element={<CreativePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="*" element={<FallbackNotFound />} />
    </Routes>
  );
}

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <ContentProvider>
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </ContentProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;

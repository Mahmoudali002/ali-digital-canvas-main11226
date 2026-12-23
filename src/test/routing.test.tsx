import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import { AppRoutes } from "@/App";
import { ContentProvider } from "@/content/ContentProvider";
import { LOCALE_STORAGE_KEY } from "@/i18n/types";

function LocationSpy() {
  const loc = useLocation();
  return <output data-testid="loc">{`${loc.pathname}${loc.search}`}</output>;
}

function renderAt(path: string) {
  return render(
    <ContentProvider>
      <MemoryRouter initialEntries={[path]}>
        <AppRoutes />
        <LocationSpy />
      </MemoryRouter>
    </ContentProvider>,
  );
}

describe("Multi-page routing, canonical redirects, SEO metadata, and 404 handling", () => {
  beforeEach(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    document.head.querySelectorAll('link[rel="canonical"], link[rel="alternate"]').forEach((n) => n.remove());
  });

  it("normalizes unprefixed routes to canonical localized routes preserving slugs and query params", async () => {
    const { unmount } = renderAt("/projects?category=ai-agents");
    assert.ok(await screen.findByRole("heading", { level: 1 }));
    assert.equal(screen.getByTestId("loc").textContent, "/en/projects?category=ai-agents");
    unmount();

    window.localStorage.setItem(LOCALE_STORAGE_KEY, "ar");
    renderAt("/contact");
    assert.ok(await screen.findByRole("heading", { level: 1 }));
    assert.equal(screen.getByTestId("loc").textContent, "/ar/contact");
    // The document direction is applied in an effect, so wait for the commit.
    await waitFor(() => assert.equal(document.documentElement.dir, "rtl"));
  });

  // Page titles follow the page language; the Open Graph locale is always
  // English because link previews are English on every page.
  it("supports direct route loading across all localized routes with per-route SEO metadata and hreflang", async () => {
    const routes: Array<{ path: string; expectedTitlePart: string; expectedLocale: string }> = [
      { path: "/en/", expectedTitlePart: "Mahmoud Ali", expectedLocale: "en_US" },
      { path: "/en/projects", expectedTitlePart: "Projects", expectedLocale: "en_US" },
      { path: "/en/creative", expectedTitlePart: "Creative Lab & AI Media", expectedLocale: "en_US" },
      { path: "/en/about", expectedTitlePart: "About Mahmoud Ali", expectedLocale: "en_US" },
      { path: "/en/contact", expectedTitlePart: "Contact Mahmoud Ali", expectedLocale: "en_US" },
      { path: "/ar/projects", expectedTitlePart: "المشاريع", expectedLocale: "en_US" },
      { path: "/ar/contact", expectedTitlePart: "تواصل مع محمود علي", expectedLocale: "en_US" },
    ];

    for (const r of routes) {
      const { unmount } = renderAt(r.path);
      assert.ok(await screen.findByRole("heading", { level: 1 }));
      assert.ok(
        document.title.includes(r.expectedTitlePart),
        `Expected title "${document.title}" to include "${r.expectedTitlePart}" for ${r.path}`,
      );
      const ogLocale = document.head.querySelector('meta[property="og:locale"]')?.getAttribute("content");
      assert.equal(ogLocale, r.expectedLocale);

      const canonical = document.head.querySelector('link[rel="canonical"]')?.getAttribute("href");
      assert.ok(canonical?.endsWith(r.path), `Expected canonical "${canonical}" to end with "${r.path}"`);

      const altEn = document.head.querySelector('link[rel="alternate"][hreflang="en"]')?.getAttribute("href");
      const altAr = document.head.querySelector('link[rel="alternate"][hreflang="ar"]')?.getAttribute("href");
      assert.ok(altEn?.includes("/en/"));
      assert.ok(altAr?.includes("/ar/"));
      unmount();
    }
  });

  it("navigates between localized pages through the primary navbar", async () => {
    const user = userEvent.setup();
    renderAt("/en/");

    const nav = await screen.findByRole("navigation", { name: /Primary navigation/i });
    const creativeLink = Array.from(nav.querySelectorAll("a")).find((a) => a.textContent === "Creative Lab");
    assert.ok(creativeLink);
    await user.click(creativeLink);

    assert.equal(screen.getByTestId("loc").textContent, "/en/creative");
    assert.ok(await screen.findByRole("heading", { level: 1, name: /AI visuals, advertising campaigns/i }));
  });

  it("renders missing case study view for unknown or draft project slugs", async () => {
    const { unmount } = renderAt("/en/projects/mobile-magic");
    assert.ok(await screen.findByRole("heading", { level: 1, name: /Case study not found/i }));
    unmount();

    renderAt("/ar/projects/unknown-slug");
    assert.ok(await screen.findByRole("heading", { level: 1, name: /دراسة الحالة غير متوفرة/i }));
  });

  it("renders localized 404 page for invalid locales and unknown paths", async () => {
    const { unmount } = renderAt("/fr/projects");
    assert.ok(await screen.findByText("404"));
    unmount();

    renderAt("/ar/nonexistent-section");
    assert.ok(await screen.findByText("404"));
    assert.ok(screen.getByRole("heading", { level: 1, name: /الصفحة غير موجودة/i }));
  });
});

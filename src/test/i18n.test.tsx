import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, useLocation } from "react-router-dom";
import { AppRoutes } from "@/App";
import { ContentProvider } from "@/content/ContentProvider";
import { LOCALE_STORAGE_KEY } from "@/i18n/types";
import { detectBrowserLocale, getDirection, swapLocaleInPath } from "@/i18n/utils";

function LocationProbe() {
  const loc = useLocation();
  return <output data-testid="current-url">{`${loc.pathname}${loc.search}${loc.hash}`}</output>;
}

describe("Internationalization (EN/AR) and RTL/LTR direction", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    document.documentElement.dir = "ltr";
  });

  it("maps direction accurately and swaps locale prefixes without losing current sub-path or query", () => {
    assert.equal(getDirection("en"), "ltr");
    assert.equal(getDirection("ar"), "rtl");
    assert.equal(swapLocaleInPath("/en/projects/mobile-magic", "ar", "?tab=overview", "#arch"), "/ar/projects/mobile-magic?tab=overview#arch");
    assert.equal(swapLocaleInPath("/ar/about", "en"), "/en/about");
    assert.equal(swapLocaleInPath("/en/", "ar"), "/ar/");
  });

  it("switches from EN to AR while preserving current route, updating html lang/dir and localStorage", async () => {
    const user = userEvent.setup();
    render(
      <ContentProvider>
        <MemoryRouter initialEntries={["/en/about"]}>
          <AppRoutes />
          <LocationProbe />
        </MemoryRouter>
      </ContentProvider>,
    );

    assert.ok(await screen.findByRole("heading", { level: 1, name: /AI consulting for small and medium businesses/i }));
    assert.equal(document.documentElement.lang, "en");
    assert.equal(document.documentElement.dir, "ltr");

    const switchBtn = screen.getByRole("button", { name: /Switch language to Arabic/i });
    await user.click(switchBtn);

    assert.equal(screen.getByTestId("current-url").textContent, "/ar/about");
    assert.equal(document.documentElement.lang, "ar");
    assert.equal(document.documentElement.dir, "rtl");
    assert.equal(window.localStorage.getItem(LOCALE_STORAGE_KEY), "ar");
    assert.ok(screen.getByRole("heading", { level: 1, name: /استشارات ذكاء اصطناعي للشركات الصغيرة والمتوسطة/i }));

    // Switch back to English without losing /about
    const switchBackBtn = screen.getByRole("button", { name: /التبديل إلى اللغة الإنجليزية/i });
    await user.click(switchBackBtn);

    assert.equal(screen.getByTestId("current-url").textContent, "/en/about");
    assert.equal(document.documentElement.lang, "en");
    assert.equal(document.documentElement.dir, "ltr");
    assert.equal(window.localStorage.getItem(LOCALE_STORAGE_KEY), "en");
  });

  it("detects Arabic browser language when no saved preference exists", () => {
    const originalLanguages = navigator.languages;
    Object.defineProperty(navigator, "languages", {
      configurable: true,
      value: ["ar-EG", "en-US"],
    });
    try {
      assert.equal(detectBrowserLocale(), "ar");
    } finally {
      Object.defineProperty(navigator, "languages", {
        configurable: true,
        value: originalLanguages,
      });
    }
  });
});

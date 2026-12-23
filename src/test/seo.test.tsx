import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "@/App";
import { ContentProvider } from "@/content/ContentProvider";
import { LOCALE_STORAGE_KEY } from "@/i18n/types";
import ThemeProvider from "@/theme/ThemeProvider";

function renderRoute(path: string) {
  return render(
    <ThemeProvider>
      <ContentProvider>
        <MemoryRouter initialEntries={[path]}>
          <AppRoutes />
        </MemoryRouter>
      </ContentProvider>
    </ThemeProvider>,
  );
}

describe("SEO Open Graph, JSON-LD Structured Data, and Creative Lab filtering", () => {
  beforeEach(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    document.head
      .querySelectorAll('script[type="application/ld+json"], link[rel="canonical"], link[rel="alternate"]')
      .forEach((node) => node.remove());
  });

  it("injects English OG cards on every locale and truthful Person/WebSite JSON-LD without fabricated claims", async () => {
    const enView = renderRoute("/en/");
    await screen.findByRole("heading", { level: 1, name: /Mahmoud Ali/i });

    const enOgImage = document.head.querySelector('meta[property="og:image"]')?.getAttribute("content");
    const enOgWidth = document.head.querySelector('meta[property="og:image:width"]')?.getAttribute("content");
    const enOgHeight = document.head.querySelector('meta[property="og:image:height"]')?.getAttribute("content");
    assert.ok(enOgImage?.endsWith("/og/og-en.png"));
    assert.equal(enOgWidth, "1200");
    assert.equal(enOgHeight, "630");

    const scriptEn = document.head.querySelector('script[type="application/ld+json"]');
    assert.ok(scriptEn?.textContent);
    const parsedEn = JSON.parse(scriptEn.textContent) as {
      "@context": string;
      "@graph": Array<Record<string, unknown>>;
    };
    assert.equal(parsedEn["@context"], "https://schema.org");

    const person = parsedEn["@graph"].find((item) => item["@type"] === "Person");
    const website = parsedEn["@graph"].find((item) => item["@type"] === "WebSite");
    assert.ok(person);
    assert.ok(website);
    assert.equal(person.name, "Mahmoud Ali");
    assert.equal(website.inLanguage, "en");
    // Must never contain fabricated awards or aggregate ratings
    assert.equal("award" in person, false);
    assert.equal("aggregateRating" in person, false);
    enView.unmount();

    const arView = renderRoute("/ar/");
    await screen.findByRole("heading", { level: 1, name: /محمود علي/i });
    // Link previews stay English on Arabic pages too, and the page itself keeps
    // its Arabic title and description.
    const arOgImage = document.head.querySelector('meta[property="og:image"]')?.getAttribute("content");
    assert.ok(arOgImage?.endsWith("/og/og-en.png"));
    const arOgTitle = document.head.querySelector('meta[property="og:title"]')?.getAttribute("content");
    assert.match(arOgTitle ?? "", /Mahmoud Ali/);
    assert.equal(document.head.querySelector('meta[property="og:locale"]')?.getAttribute("content"), "en_US");
    assert.match(document.title, /محمود علي/);

    const scriptAr = document.head.querySelector('script[type="application/ld+json"]');
    assert.ok(scriptAr?.textContent);
    const parsedAr = JSON.parse(scriptAr.textContent) as {
      "@graph": Array<Record<string, unknown>>;
    };
    const websiteAr = parsedAr["@graph"].find((item) => item["@type"] === "WebSite");
    assert.equal(websiteAr?.inLanguage, "ar");
    arView.unmount();
  });

  it("renders all 5 Creative Lab discipline filters with accessible aria-pressed states and keeps drafts hidden", async () => {
    const user = userEvent.setup();
    renderRoute("/en/creative");

    const filterGroup = await screen.findByRole("group", { name: /Filter Creative Lab by category/i });
    const buttons = within(filterGroup).getAllByRole("button");
    // All + 5 creative categories = 6 filter pills
    assert.equal(buttons.length, 6);

    const allBtn = within(filterGroup).getByRole("button", { name: "All Disciplines" });
    const adsBtn = within(filterGroup).getByRole("button", { name: "AI Advertising Campaigns" });
    assert.equal(allBtn.getAttribute("aria-pressed"), "true");
    assert.equal(adsBtn.getAttribute("aria-pressed"), "false");

    await user.click(adsBtn);
    assert.equal(allBtn.getAttribute("aria-pressed"), "false");
    assert.equal(adsBtn.getAttribute("aria-pressed"), "true");

    // Draft Creative Lab entries must never appear publicly
    assert.equal(screen.queryByRole("heading", { name: "RentalMarks" }), null);
    assert.equal(screen.queryByRole("heading", { name: "Panda Beauty" }), null);
  });
});

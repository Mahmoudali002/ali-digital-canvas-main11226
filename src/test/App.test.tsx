import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { LOCALE_STORAGE_KEY } from "@/i18n/types";

describe("App smoke, functional, and accessibility tests", () => {
  beforeEach(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    window.history.pushState({}, "", "/en/");
  });

  it("renders homepage with local portrait, skip link, and no fabricated sections", async () => {
    render(<App />);

    assert.ok(await screen.findByRole("heading", { level: 1, name: /Mahmoud Ali/i }));
    const skipLink = screen.getByRole("link", { name: /Skip to main content/i });
    assert.equal(skipLink.getAttribute("href"), "#main-content");

    const portrait = screen.getByRole("img", { name: /Portrait of Mahmoud Ali/i });
    assert.equal(portrait.getAttribute("src"), "/images/portrait/mahmoud-about.jpg");
    const webpSource = portrait.parentElement?.querySelector('source[type="image/webp"]');
    assert.ok(webpSource?.getAttribute("srcset")?.includes("mahmoud-about-896.webp"));

    // Fabricated OpenSource heatmap/stars and anonymous testimonials must not render
    assert.equal(screen.queryByText(/Contribution activity/i), null);
    assert.equal(screen.queryByText(/Product Lead/i), null);
    assert.equal(screen.queryByText(/SaaS Startup/i), null);
  });

  it("navigates to projects, updates category aria-pressed states, and keeps unverified projects hidden", async () => {
    const user = userEvent.setup();
    window.history.pushState({}, "", "/en/projects");
    render(<App />);

    const filterGroup = await screen.findByRole("group", { name: /Filter projects by category/i });
    const allBtn = within(filterGroup).getByRole("button", { name: "All" });
    // Only categories that have published work get a filter.
    const marketingBtn = within(filterGroup).getByRole("button", { name: "Digital Marketing" });
    assert.equal(within(filterGroup).queryByRole("button", { name: "AI Agents" }), null);

    assert.equal(allBtn.getAttribute("aria-pressed"), "true");
    assert.equal(marketingBtn.getAttribute("aria-pressed"), "false");

    await user.click(marketingBtn);

    assert.equal(allBtn.getAttribute("aria-pressed"), "false");
    assert.equal(marketingBtn.getAttribute("aria-pressed"), "true");
    // Unverified drafts/concepts must remain hidden on public production routes
    assert.equal(screen.queryByRole("heading", { name: "Brand Assistant" }), null);
  });

  it("toggles mobile navigation with aria-expanded and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = await screen.findByRole("button", { name: /Toggle navigation menu/i });
    expectAria(toggle, "aria-expanded", "false");
    assert.equal(document.getElementById("mobile-nav-menu"), null);

    await user.click(toggle);
    expectAria(toggle, "aria-expanded", "true");
    assert.ok(document.getElementById("mobile-nav-menu"));

    await user.keyboard("{Escape}");
    expectAria(toggle, "aria-expanded", "false");
    assert.equal(document.getElementById("mobile-nav-menu"), null);
  });

  it("opens an accessible YouTube dialog using youtube-nocookie.com and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    const videoButton = await screen.findByRole("button", {
      name: /Play video: A Full AI Ad Made Without a Film Crew/i,
    });
    await user.click(videoButton);

    const dialog = await screen.findByRole("dialog");
    assert.ok(dialog);

    const iframe = within(dialog).getByTitle("A Full AI Ad Made Without a Film Crew (Arabic)");
    assert.equal(
      iframe.getAttribute("src"),
      "https://www.youtube-nocookie.com/embed/AizSmaWC2Qk?autoplay=1",
    );

    await user.keyboard("{Escape}");
    assert.equal(screen.queryByRole("dialog"), null);
  });

  it("has no workflow section, shows WhatsApp link, and avoids target=_blank on mailto in Footer", async () => {
    render(<App />);
    await screen.findByRole("heading", { level: 1, name: /Mahmoud Ali/i });

    assert.equal(document.querySelectorAll("#workflow").length, 0);
    const wa = document.querySelector('a[href="https://wa.me/201064010060"]');
    assert.ok(wa, "phone number is a WhatsApp link, not a tel: link");
    assert.equal(document.querySelectorAll('a[href^="tel:"]').length, 0);

    const footer = document.querySelector("footer");
    assert.ok(footer);
    const emailLink = within(footer).getByRole("link", { name: "Email" });
    expectAria(emailLink, "href", "mailto:mahmoudali002@gmail.com");
    assert.equal(emailLink.getAttribute("target"), null);
  });
});

function expectAria(el: Element, attr: string, expected: string) {
  assert.equal(el.getAttribute(attr), expected);
}

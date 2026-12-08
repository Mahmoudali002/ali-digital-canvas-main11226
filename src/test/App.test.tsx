import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";

describe("App smoke, functional, and accessibility tests", () => {
  it("renders homepage with local portrait, skip link, and no fabricated sections", () => {
    render(<App />);

    assert.ok(screen.getByRole("heading", { level: 1, name: /Mahmoud Ali/i }));
    const skipLink = screen.getByRole("link", { name: /Skip to main content/i });
    assert.equal(skipLink.getAttribute("href"), "#main-content");

    const portrait = screen.getByRole("img", { name: /Portrait of Mahmoud Ali/i });
    assert.equal(portrait.getAttribute("src"), "/images/portrait/mahmoud-about.jpg");

    // Fabricated OpenSource heatmap/stars and anonymous testimonials must not render
    assert.equal(screen.queryByText(/Contribution activity/i), null);
    assert.equal(screen.queryByText(/Product Lead/i), null);
    assert.equal(screen.queryByText(/SaaS Startup/i), null);
  });

  it("filters projects by category and updates aria-pressed states", async () => {
    const user = userEvent.setup();
    render(<App />);

    const filterGroup = screen.getByRole("group", { name: /Filter projects by category/i });
    const allBtn = within(filterGroup).getByRole("button", { name: "All" });
    const agentsBtn = within(filterGroup).getByRole("button", { name: "AI Agents" });

    assert.equal(allBtn.getAttribute("aria-pressed"), "true");
    assert.equal(agentsBtn.getAttribute("aria-pressed"), "false");

    await user.click(agentsBtn);

    assert.equal(allBtn.getAttribute("aria-pressed"), "false");
    assert.equal(agentsBtn.getAttribute("aria-pressed"), "true");
    assert.ok(screen.getByRole("heading", { name: "Brand Assistant" }));
    assert.equal(screen.queryByRole("heading", { name: "CaptionCraft AI" }), null);
  });

  it("toggles mobile navigation with aria-expanded and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    const toggle = screen.getByRole("button", { name: /Toggle menu/i });
    assert.equal(toggle.getAttribute("aria-expanded"), "false");
    assert.equal(document.getElementById("mobile-nav-menu"), null);

    await user.click(toggle);
    assert.equal(toggle.getAttribute("aria-expanded"), "true");
    assert.ok(document.getElementById("mobile-nav-menu"));

    await user.keyboard("{Escape}");
    assert.equal(toggle.getAttribute("aria-expanded"), "false");
    assert.equal(document.getElementById("mobile-nav-menu"), null);
  });

  it("opens an accessible YouTube dialog using youtube-nocookie.com and closes on Escape", async () => {
    const user = userEvent.setup();
    render(<App />);

    const videoButton = screen.getByRole("button", {
      name: /Play video: AI for Creative Professionals/i,
    });
    await user.click(videoButton);

    const dialog = await screen.findByRole("dialog");
    assert.ok(dialog);

    const iframe = within(dialog).getByTitle("AI for Creative Professionals");
    assert.equal(
      iframe.getAttribute("src"),
      "https://www.youtube-nocookie.com/embed/9jLoij3DZXQ?autoplay=1",
    );

    await user.keyboard("{Escape}");
    assert.equal(screen.queryByRole("dialog"), null);
  });

  it("renders valid ordered list semantics in Workflow and avoids target=_blank on mailto in Footer", () => {
    render(<App />);

    const orderedLists = document.querySelectorAll("#workflow ol");
    assert.equal(orderedLists.length, 2);
    orderedLists.forEach((ol) => {
      Array.from(ol.children).forEach((child) => {
        assert.equal(child.tagName, "LI");
      });
    });

    const footer = document.querySelector("footer");
    assert.ok(footer);
    const emailLink = within(footer).getByRole("link", { name: "Email" });
    assert.equal(emailLink.getAttribute("href"), "mailto:mahmoudali002@gmail.com");
    assert.equal(emailLink.getAttribute("target"), null);
  });
});

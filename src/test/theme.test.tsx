import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "@/App";
import { LOCALE_STORAGE_KEY } from "@/i18n/types";
import { THEME_STORAGE_KEY } from "@/theme/context";

describe("Light and Dark Theme System", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "en");
    window.history.pushState({}, "", "/en/");
    document.documentElement.className = "";
    document.documentElement.style.colorScheme = "";
  });

  it("defaults to dark theme, toggles cleanly between dark and light, and persists to localStorage", async () => {
    const user = userEvent.setup();
    render(<App />);

    await screen.findByRole("heading", { level: 1, name: /Mahmoud Ali/i });
    assert.equal(document.documentElement.classList.contains("dark"), true);
    assert.equal(window.localStorage.getItem(THEME_STORAGE_KEY), "dark");

    const toLightBtn = screen.getByRole("button", { name: /Switch to light theme/i });
    await user.click(toLightBtn);

    assert.equal(document.documentElement.classList.contains("light"), true);
    assert.equal(document.documentElement.classList.contains("dark"), false);
    assert.equal(window.localStorage.getItem(THEME_STORAGE_KEY), "light");

    const toDarkBtn = screen.getByRole("button", { name: /Switch to dark theme/i });
    await user.click(toDarkBtn);

    assert.equal(document.documentElement.classList.contains("dark"), true);
    assert.equal(window.localStorage.getItem(THEME_STORAGE_KEY), "dark");
  });

  it("restores saved light theme preference from localStorage on initial load", async () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    render(<App />);

    await screen.findByRole("heading", { level: 1, name: /Mahmoud Ali/i });
    assert.equal(document.documentElement.classList.contains("light"), true);
    assert.ok(screen.getByRole("button", { name: /Switch to dark theme/i }));
  });
});

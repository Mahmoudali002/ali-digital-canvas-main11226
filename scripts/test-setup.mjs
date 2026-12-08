import { JSDOM } from "jsdom";
import { afterEach } from "node:test";

const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost:8080/",
});

const { window } = dom;

function defineGlobal(key, value) {
  Object.defineProperty(globalThis, key, {
    value,
    configurable: true,
    writable: true,
  });
}

defineGlobal("window", window);
defineGlobal("document", window.document);
defineGlobal("navigator", window.navigator);
defineGlobal("HTMLElement", window.HTMLElement);
defineGlobal("HTMLCanvasElement", window.HTMLCanvasElement);
defineGlobal("Element", window.Element);
defineGlobal("Node", window.Node);
defineGlobal("NodeFilter", window.NodeFilter);
defineGlobal("HTMLInputElement", window.HTMLInputElement);
defineGlobal("HTMLButtonElement", window.HTMLButtonElement);
defineGlobal("HTMLAnchorElement", window.HTMLAnchorElement);
defineGlobal("HTMLIFrameElement", window.HTMLIFrameElement);
defineGlobal("SVGElement", window.SVGElement);
defineGlobal("Event", window.Event);
defineGlobal("CustomEvent", window.CustomEvent);
defineGlobal("KeyboardEvent", window.KeyboardEvent);
defineGlobal("MouseEvent", window.MouseEvent);
defineGlobal("PointerEvent", window.MouseEvent);
defineGlobal("MutationObserver", window.MutationObserver);
defineGlobal("DocumentFragment", window.DocumentFragment);
defineGlobal("getComputedStyle", window.getComputedStyle.bind(window));
defineGlobal("requestAnimationFrame", (cb) => setTimeout(() => cb(Date.now()), 16));
defineGlobal("cancelAnimationFrame", (id) => clearTimeout(id));
window.scrollTo = () => {};
defineGlobal("scrollTo", () => {});

const defaultMatchMedia = (query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: () => {},
  removeListener: () => {},
  addEventListener: () => {},
  removeEventListener: () => {},
  dispatchEvent: () => false,
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  configurable: true,
  value: defaultMatchMedia,
});
defineGlobal("matchMedia", defaultMatchMedia);

class MockIntersectionObserver {
  constructor(callback) {
    this.root = null;
    this.rootMargin = "";
    this.thresholds = [];
    this.callback = callback;
  }
  observe(target) {
    this.callback([{ isIntersecting: true, target }], this);
  }
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

defineGlobal("IntersectionObserver", MockIntersectionObserver);
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  configurable: true,
  value: MockIntersectionObserver,
});

class MockResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

defineGlobal("ResizeObserver", MockResizeObserver);
Object.defineProperty(window, "ResizeObserver", {
  writable: true,
  configurable: true,
  value: MockResizeObserver,
});

Object.defineProperty(window.HTMLCanvasElement.prototype, "getContext", {
  writable: true,
  configurable: true,
  value: () => null,
});

const { cleanup } = await import("@testing-library/react");
afterEach(() => {
  cleanup();
});

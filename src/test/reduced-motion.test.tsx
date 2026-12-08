import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import CountUp from "@/components/portfolio/CountUp";
import Particles from "@/components/portfolio/Particles";
import Reveal from "@/components/portfolio/Reveal";
import { mockMatchMedia } from "./setup";

describe("prefers-reduced-motion behavior", () => {
  afterEach(() => {
    mockMatchMedia(false);
  });

  it("renders Reveal immediately visible without transform when reduced motion is preferred", () => {
    mockMatchMedia(true);
    render(
      <Reveal>
        <span>Immediate Content</span>
      </Reveal>,
    );

    const wrapper = screen.getByText("Immediate Content").parentElement;
    assert.ok(wrapper);
    assert.equal(wrapper.style.opacity, "1");
    assert.equal(wrapper.style.transform, "none");
  });

  it("renders CountUp immediately at the target end value when reduced motion is preferred", () => {
    mockMatchMedia(true);
    render(<CountUp end={42} />);
    assert.ok(screen.getByText("42"));
  });

  it("skips rendering the animated Particles canvas when reduced motion is preferred", () => {
    mockMatchMedia(true);
    const { container } = render(<Particles />);
    assert.equal(container.querySelector("canvas"), null);
  });
});

import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorBoundary from "@/components/ErrorBoundary";

function Boom({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Simulated render crash");
  }
  return <div>Recovered content</div>;
}

describe("ErrorBoundary", () => {
  it("catches child rendering errors and displays an accessible recovery UI", async () => {
    const origError = console.error;
    console.error = () => {};
    try {
      const user = userEvent.setup();
      const { rerender } = render(
        <ErrorBoundary>
          <Boom shouldThrow={true} />
        </ErrorBoundary>,
      );

      assert.ok(screen.getByRole("alert"));
      assert.ok(screen.getByText(/Something went wrong/i));

      rerender(
        <ErrorBoundary>
          <Boom shouldThrow={false} />
        </ErrorBoundary>,
      );

      await user.click(screen.getByRole("button", { name: /Try Again/i }));
      assert.ok(screen.getByText("Recovered content"));
    } finally {
      console.error = origError;
    }
  });
});

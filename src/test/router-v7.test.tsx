import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Link,
  MemoryRouter,
  Outlet,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import NotFound from "@/pages/NotFound";

function LayoutShell() {
  const navigate = useNavigate();
  return (
    <div>
      <nav aria-label="Test Navigation">
        <Link to="/en/projects">Projects</Link>
        <Link to="/en/projects/mobile-magic">Mobile Magic</Link>
        <button type="button" onClick={() => navigate(-1)}>
          Go Back
        </button>
        <button type="button" onClick={() => navigate(1)}>
          Go Forward
        </button>
      </nav>
      <Outlet />
    </div>
  );
}

function ProjectListStub() {
  const { locale } = useParams();
  return <h1>Projects List ({locale})</h1>;
}

function ProjectDetailStub() {
  const { locale, slug } = useParams();
  return (
    <div>
      <h1>Project Detail</h1>
      <p data-testid="route-params">
        {locale}:{slug}
      </p>
    </div>
  );
}

function TestApp({ initialEntries }: { initialEntries: string[] }) {
  return (
    <MemoryRouter initialEntries={initialEntries}>
      <Routes>
        <Route path="/:locale" element={<LayoutShell />}>
          <Route path="projects" element={<ProjectListStub />} />
          <Route path="projects/:slug" element={<ProjectDetailStub />} />
        </Route>
        <Route path="/" element={<h1>Root Home</h1>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("React Router 7.18.7 Declarative Mode verification", () => {
  it("resolves nested routes and dynamic route parameters on direct URL access", () => {
    render(<TestApp initialEntries={["/ar/projects/mobile-magic"]} />);

    assert.ok(screen.getByRole("heading", { name: "Project Detail" }));
    assert.equal(screen.getByTestId("route-params").textContent, "ar:mobile-magic");
  });

  it("supports browser back and forward history navigation across nested routes", async () => {
    const user = userEvent.setup();
    render(<TestApp initialEntries={["/en/projects"]} />);

    assert.ok(screen.getByRole("heading", { name: "Projects List (en)" }));

    await user.click(screen.getByRole("link", { name: "Mobile Magic" }));
    assert.equal(screen.getByTestId("route-params").textContent, "en:mobile-magic");

    await user.click(screen.getByRole("button", { name: "Go Back" }));
    assert.ok(screen.getByRole("heading", { name: "Projects List (en)" }));

    await user.click(screen.getByRole("button", { name: "Go Forward" }));
    assert.equal(screen.getByTestId("route-params").textContent, "en:mobile-magic");
  });

  it("renders NotFound on unknown routes and navigates back home cleanly", async () => {
    const origError = console.error;
    console.error = () => {};
    try {
      const user = userEvent.setup();
      render(<TestApp initialEntries={["/does/not/exist"]} />);

      assert.ok(screen.getByText("404"));
      await user.click(screen.getByRole("link", { name: /Back to home/i }));
      assert.ok(screen.getByRole("heading", { name: "Root Home" }));
    } finally {
      console.error = origError;
    }
  });
});

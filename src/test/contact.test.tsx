import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ContactForm from "@/components/contact/ContactForm";
import { ContentProvider } from "@/content/ContentProvider";
import { LocaleProvider } from "@/i18n/LocaleContext";

function renderForm() {
  return render(
    <MemoryRouter>
      <ContentProvider>
        <LocaleProvider locale="en">
          <ContactForm
            emailAddress="mahmoudali002@gmail.com"
            whatsappNumber="+201064010060"
          />
        </LocaleProvider>
      </ContentProvider>
    </MemoryRouter>,
  );
}

describe("Contact form (direct send + WhatsApp + email fallback)", () => {
  it("renders the four fields and both actions", () => {
    renderForm();
    assert.ok(screen.getByLabelText(/full name/i));
    assert.ok(screen.getByLabelText(/email address/i));
    assert.ok(screen.getByLabelText(/subject/i));
    assert.ok(screen.getByLabelText(/message/i));
    assert.ok(screen.getByRole("button", { name: /send message/i }));
    assert.ok(screen.getByRole("button", { name: /open it in your email app/i }));
    assert.ok(screen.getByRole("link", { name: /send on whatsapp/i }));
  });

  it("builds a WhatsApp link with the message pre-filled", async () => {
    renderForm();
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/subject/i), "AI consulting");
    const link = screen.getByRole("link", { name: /send on whatsapp/i });
    assert.match(link.getAttribute("href") ?? "", /^https:\/\/wa\.me\/201064010060\?text=/);
    assert.match(decodeURIComponent(link.getAttribute("href") ?? ""), /AI consulting/);
  });

  it("blocks the mail handoff when the message is too short", async () => {
    renderForm();
    const user = userEvent.setup();
    await user.type(screen.getByLabelText(/full name/i), "Mahmoud Ali");
    await user.type(screen.getByLabelText(/email address/i), "someone@example.com");
    await user.type(screen.getByLabelText(/subject/i), "Hello");
    await user.type(screen.getByLabelText(/message/i), "short");
    await user.click(screen.getByRole("button", { name: /send message/i }));
    assert.ok(screen.getByText(/message must be between/i));
  });
});
